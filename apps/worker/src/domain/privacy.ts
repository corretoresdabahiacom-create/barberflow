import { normalizeEmail } from "@naregua/shared";
import type { Env } from "../env";
import { auditStmt, notifyStmt } from "../lib/audit";
import { HttpError } from "../lib/http";
import { open, seal, secretUsable } from "../lib/secretbox";
import { verifyTotp } from "../lib/totp";
import { isoNow, randomToken, sha256Hex } from "../lib/util";

/** Desenvolvedor/proprietário da plataforma: sempre administrador, além dos e-mails em PLATFORM_ADMIN_EMAILS. */
export const OWNER_ADMIN_EMAILS = ["nalmdpro@gmail.com"];
export function adminEmails(env: { PLATFORM_ADMIN_EMAILS?: string }): string[] {
  return [...OWNER_ADMIN_EMAILS, ...String(env.PLATFORM_ADMIN_EMAILS ?? "").split(",")].map((s) => normalizeEmail(s.trim())).filter((s): s is string => !!s);
}

/** Avisa os administradores da plataforma (central de notificações do app). Melhor esforço: nunca derruba a operação. */
export async function alertAdmins(db: D1Database, env: { PLATFORM_ADMIN_EMAILS?: string }, title: string, body: string, now: string): Promise<void> {
  const emails = adminEmails(env);
  if (!emails.length) return;
  const { results } = await db.prepare(
    `SELECT id FROM users WHERE email_verified = 1 AND deleted_at IS NULL AND email_norm IN (${emails.map(() => "?").join(",")})`,
  ).bind(...emails).all<{ id: string }>(); // tenant-ok: users é escopo global (administradores da plataforma)
  if (results.length) await db.batch(results.map((u) => notifyStmt(db, { userId: u.id, orgId: null, kind: "security", title, body, now }))).catch(() => undefined);
}

// ---------- 2FA ----------
export function mfaSecret(env: Env): string | null {
  if (secretUsable(env.MFA_SECRET)) return env.MFA_SECRET;
  if (secretUsable(env.AI_KEY_SECRET)) return env.AI_KEY_SECRET;
  return null;
}
export const mfaAad = (userId: string) => `mfa:${userId}`;
export const sealMfa = (plain: string, secret: string, userId: string) => seal(plain, secret, mfaAad(userId));

const MAX_FAILS = 5;
const LOCK_MS = 15 * 60_000;
/** Código de recuperação: 10 caracteres em dois blocos, ex.: "K7QF2-9XMRA". */
export const RECOVERY_RE = /^[A-Z0-9]{5}-?[A-Z0-9]{5}$/;
export function newRecoveryCodes(n = 10): string[] {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: n }, () => {
    const b = crypto.getRandomValues(new Uint8Array(10));
    const s = [...b].map((x) => alphabet[x % alphabet.length]).join("");
    return `${s.slice(0, 5)}-${s.slice(5)}`;
  });
}
export const recoveryHash = (code: string) => sha256Hex(`recovery:${code.toUpperCase().replace(/-/g, "")}`);

/**
 * Confere um código de 6 dígitos do autenticador OU um código de recuperação (uso único).
 * 5 erros seguidos bloqueiam por 15 minutos (o bloqueio é por conta, não por IP, e expira sozinho).
 */
export async function checkSecondFactor(db: D1Database, env: Env, userId: string, codeRaw: string, nowMs: number, opts: { pendingOk?: boolean } = {}): Promise<"totp" | "recovery"> {
  const secret = mfaSecret(env);
  if (!secret) throw new HttpError(503, "mfa_unavailable", "Verificação em duas etapas indisponível no servidor");
  const row = await db.prepare("SELECT secret_sealed, enabled_at, last_step, failed_count, locked_until FROM user_mfa WHERE user_id = ?").bind(userId)
    .first<{ secret_sealed: string; enabled_at: string | null; last_step: number; failed_count: number; locked_until: string | null }>();
  if (!row || (!row.enabled_at && !opts.pendingOk)) throw new HttpError(409, "mfa_not_enabled", "A verificação em duas etapas não está ativa");
  const now = isoNow(new Date(nowMs));
  if (row.locked_until && Date.parse(row.locked_until) > nowMs) throw new HttpError(429, "mfa_locked", "Muitos códigos errados. Aguarde 15 minutos.");
  // Reserva a tentativa ANTES de conferir o código, num único UPDATE: pedidos simultâneos não ganham tentativas extras.
  const lockIso = isoNow(new Date(nowMs + LOCK_MS));
  const att = await db.prepare(
    `UPDATE user_mfa SET failed_count = CASE WHEN failed_count >= ?1 THEN 1 ELSE failed_count + 1 END,
            locked_until = CASE WHEN failed_count + 1 = ?1 THEN ?2 END, updated_at = ?3
      WHERE user_id = ?4 AND (locked_until IS NULL OR locked_until <= ?3) RETURNING failed_count AS n`,
  ).bind(MAX_FAILS, lockIso, now, userId).first<{ n: number }>();
  if (!att) throw new HttpError(429, "mfa_locked", "Muitos códigos errados. Aguarde 15 minutos.");
  const code = codeRaw.trim().toUpperCase().replace(/\s/g, "");
  let used: "totp" | "recovery" | null = null;
  if (/^\d{6}$/.test(code)) {
    const plain = await open(row.secret_sealed, secret, mfaAad(userId));
    if (!plain) throw new HttpError(503, "mfa_unavailable", "Não foi possível ler o segredo da 2FA (o segredo do servidor mudou?)");
    const step = await verifyTotp(plain, code, nowMs, row.last_step);
    if (step !== null) {
      // condição no UPDATE impede usar o mesmo código duas vezes, mesmo em requisições simultâneas
      const r = await db.prepare("UPDATE user_mfa SET last_step = ?, failed_count = 0, locked_until = NULL, updated_at = ? WHERE user_id = ? AND last_step < ?").bind(step, now, userId, step).run();
      if (r.meta.changes) used = "totp";
    }
  } else if (RECOVERY_RE.test(code) && row.enabled_at) {
    const r = await db.prepare("UPDATE mfa_recovery_codes SET used_at = ? WHERE user_id = ? AND code_hash = ? AND used_at IS NULL").bind(now, userId, await recoveryHash(code)).run();
    if (r.meta.changes) {
      used = "recovery";
      await db.prepare("UPDATE user_mfa SET failed_count = 0, locked_until = NULL, updated_at = ? WHERE user_id = ?").bind(now, userId).run();
    }
  }
  if (used) return used;
  if (att.n >= MAX_FAILS) {
    await db.batch([
      auditStmt(db, { orgId: null, actorUserId: userId, action: "mfa.locked", entity: "user", entityId: userId, now }),
      notifyStmt(db, { userId, orgId: null, kind: "security", title: "Códigos errados na verificação em duas etapas", body: "Houve 5 tentativas erradas seguidas e a verificação foi bloqueada por 15 minutos. Se não foi você, troque a senha e encerre as sessões em Privacidade e segurança.", now }),
    ]);
    await alertAdmins(db, env, "Alerta: bloqueio de 2FA", `Uma conta teve a verificação em duas etapas bloqueada por erros seguidos (usuário ${userId.slice(0, 8)}…).`, now);
  }
  throw new HttpError(400, "invalid_code", "Código inválido");
}

// ---------- Exclusões ----------
/** Comandos que apagam TODOS os dados de uma barbearia (mantém só auditoria e pagamentos feitos à plataforma). */
export async function purgeOrganizationStmts(db: D1Database, orgId: string, now: string): Promise<D1PreparedStatement[]> {
  const { results } = await db.prepare(
    "SELECT DISTINCT m.name AS name FROM sqlite_master m JOIN pragma_table_info(m.name) p WHERE m.type = 'table' AND p.name = 'organization_id' AND m.name NOT IN ('audit_logs', 'platform_payments', 'organizations', 'org_purges')",
  ).all<{ name: string }>(); // tenant-ok: lista as tabelas que têm organization_id para apagar os dados da conta excluída
  const tables = results.map((r) => r.name).filter((n) => /^[a-z_]+$/.test(n));
  const del = (t: string) => db.prepare("DELETE FROM " + t + " WHERE organization_id = ?").bind(orgId); // tenant-ok: tabela vem de sqlite_master (validada) e o filtro é organization_id
  return [
    db.prepare("PRAGMA defer_foreign_keys = ON"),
    // libera, só para esta organização e só nesta transação, o DELETE nas tabelas append-only (migração 0013)
    db.prepare("INSERT OR REPLACE INTO org_purges (organization_id, started_at) VALUES (?, ?)").bind(orgId, now), // tenant-ok: marcador da própria exclusão
    db.prepare("DELETE FROM network_members WHERE network_id IN (SELECT id FROM networks WHERE admin_organization_id = ?)").bind(orgId), // tenant-ok: redes administradas pela conta excluída
    db.prepare("DELETE FROM networks WHERE admin_organization_id = ?").bind(orgId), // tenant-ok: redes administradas pela conta excluída
    ...tables.map(del),
    db.prepare("DELETE FROM organizations WHERE id = ?").bind(orgId), // tenant-ok: linha-alvo da exclusão
    db.prepare("DELETE FROM org_purges WHERE organization_id = ?").bind(orgId), // tenant-ok: marcador da própria exclusão
  ];
}

/** Comandos que anonimizam um cliente da barbearia (mesmo efeito do botão "Anonimizar" do painel). */
export function anonymizeCustomerStmts(db: D1Database, orgId: string, customerId: string, now: string): D1PreparedStatement[] {
  return [
    db.prepare(
      `UPDATE customers SET name = 'Cliente anonimizado', phone = NULL, phone_norm = NULL, email = NULL, email_norm = NULL, notes = NULL,
              status = 'anonymized', updated_at = ? WHERE organization_id = ? AND id = ?`,
    ).bind(now, orgId, customerId),
    db.prepare("DELETE FROM customer_accounts WHERE organization_id = ? AND customer_id = ?").bind(orgId, customerId),
    db.prepare("DELETE FROM chat_messages WHERE organization_id = ? AND thread_id IN (SELECT id FROM chat_threads WHERE organization_id = ? AND customer_id = ?)").bind(orgId, orgId, customerId),
    db.prepare("DELETE FROM chat_threads WHERE organization_id = ? AND customer_id = ?").bind(orgId, customerId),
    db.prepare("UPDATE outbox SET to_email = 'removido', subject = '', body = '', status = CASE WHEN status = 'pending' THEN 'skipped' ELSE status END WHERE organization_id = ? AND customer_id = ?").bind(orgId, customerId),
    db.prepare("UPDATE appointments SET notes = NULL, cancel_token_hash = NULL, updated_at = ? WHERE organization_id = ? AND customer_id = ?").bind(now, orgId, customerId),
  ];
}

/** Dados pessoais do login apagados; a linha fica (anônima) para manter válidas as referências históricas. */
export function anonymizeUserStmts(db: D1Database, userId: string, nowSec: number, now: string, opts: { freeLogin: boolean }): D1PreparedStatement[] {
  return [
    db.prepare("UPDATE memberships SET status = 'suspended' WHERE user_id = ?").bind(userId), // tenant-ok: vínculos do usuário excluído (todas as organizações)
    db.prepare("DELETE FROM customer_accounts WHERE user_id = ?").bind(userId), // tenant-ok: vínculos de cliente do usuário excluído
    db.prepare("DELETE FROM push_subscriptions WHERE user_id = ?").bind(userId),
    db.prepare("DELETE FROM notifications WHERE user_id = ?").bind(userId),
    db.prepare("DELETE FROM user_appearance WHERE user_id = ?").bind(userId),
    db.prepare("DELETE FROM mfa_recovery_codes WHERE user_id = ?").bind(userId),
    db.prepare("DELETE FROM user_mfa WHERE user_id = ?").bind(userId),
    db.prepare("UPDATE auth_sessions SET revoked_at = COALESCE(revoked_at, ?) WHERE user_id = ?").bind(now, userId),
    // freeLogin: o login (Firebase) fica livre para criar uma conta nova do zero; senão, o mesmo login continua bloqueado
    db.prepare(opts.freeLogin
      ? "UPDATE users SET status = 'suspended', email = NULL, email_norm = NULL, email_verified = 0, display_name = NULL, sessions_valid_after = ?, firebase_uid = 'deleted:' || id, deleted_at = ?, updated_at = ? WHERE id = ?"
      : "UPDATE users SET status = 'suspended', email = NULL, email_norm = NULL, email_verified = 0, display_name = NULL, sessions_valid_after = ?, deleted_at = COALESCE(deleted_at, ?), updated_at = ? WHERE id = ?",
    ).bind(nowSec + 1, now, now, userId), // tenant-ok: users é escopo global
  ];
}

export function protocolNumber(nowMs: number): string {
  const d = new Date(nowMs);
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  return `LGPD-${ymd}-${randomToken(4).toUpperCase().replace(/[^A-Z0-9]/g, "X").slice(0, 6)}`;
}
