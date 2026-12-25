import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv, UserRow } from "../auth/middleware";
import {
  alertAdmins, anonymizeCustomerStmts, anonymizeUserStmts, checkSecondFactor, mfaSecret, newRecoveryCodes, protocolNumber,
  purgeOrganizationStmts, recoveryHash, sealMfa,
} from "../domain/privacy";
import { audit, auditStmt, notifyStmt } from "../lib/audit";
import { HttpError, notFound, parseBody, rateLimit } from "../lib/http";
import { clearSessionCookie } from "../lib/session";
import { newTotpSecret, otpauthUri } from "../lib/totp";
import { isoNow, newId } from "../lib/util";
import type { Context } from "hono";

/** Privacidade e segurança da própria conta (montado em /api/me): aparelhos, 2FA, exportar dados, excluir conta e pedidos LGPD. */
export const securityRoutes = new Hono<AppEnv>();

const REAUTH_MAX_SEC = 10 * 60;
/**
 * Ações sensíveis (excluir conta/barbearia) exigem login RECENTE: o app pede a senha (ou o Google) de novo e
 * manda o ID token novo em `X-Reauth-Token`. Quem tem 2FA também precisa do código.
 */
export async function requireRecentLogin(c: Context<AppEnv>, user: UserRow): Promise<void> {
  const t = c.req.header("x-reauth-token");
  if (!t) throw new HttpError(401, "reauth_required", "Confirme sua senha para continuar");
  const claims = await c.get("deps").verifyToken(t, c.env);
  const nowSec = Math.floor(c.get("deps").now().getTime() / 1000);
  if (!claims || claims.uid !== user.firebase_uid || typeof claims.authTime !== "number" || nowSec - claims.authTime > REAUTH_MAX_SEC) {
    throw new HttpError(401, "reauth_required", "Confirme sua senha para continuar");
  }
}

// ---------- Aparelhos e sessões ----------
securityRoutes.get("/security", async (c) => {
  const user = c.get("user");
  const current = c.get("session")?.id ?? null;
  const nowIso = isoNow(c.get("deps").now());
  const { results } = await c.env.DB.prepare(
    `SELECT id, device_label, created_at, last_seen_at, expires_at, mfa_verified_at FROM auth_sessions
      WHERE user_id = ? AND revoked_at IS NULL AND expires_at > ? AND mfa_pending = 0 ORDER BY last_seen_at DESC LIMIT 30`,
  ).bind(user.id, nowIso).all<{ id: string; device_label: string | null; created_at: string; last_seen_at: string; expires_at: string; mfa_verified_at: string | null }>();
  const mfa = await c.env.DB.prepare("SELECT enabled_at FROM user_mfa WHERE user_id = ?").bind(user.id).first<{ enabled_at: string | null }>();
  const codesLeft = mfa?.enabled_at ? (await c.env.DB.prepare("SELECT COUNT(*) AS n FROM mfa_recovery_codes WHERE user_id = ? AND used_at IS NULL").bind(user.id).first<{ n: number }>())?.n ?? 0 : 0;
  c.header("Cache-Control", "no-store");
  return c.json({
    mfa: { available: !!mfaSecret(c.env), enabled: !!mfa?.enabled_at, enabledAt: mfa?.enabled_at ?? null, recoveryCodesLeft: codesLeft },
    sessions: results.filter((s) => Date.parse(s.last_seen_at) + 3 * 24 * 3600_000 > Date.parse(nowIso)).map((s) => ({ id: s.id, device: s.device_label ?? "Aparelho", createdAt: s.created_at, lastSeenAt: s.last_seen_at, current: s.id === current })),
    viaCookie: !!current,
  });
});

securityRoutes.delete("/sessions/:id", async (c) => {
  const user = c.get("user"); const now = isoNow(c.get("deps").now());
  const r = await c.env.DB.prepare("UPDATE auth_sessions SET revoked_at = ? WHERE id = ? AND user_id = ? AND revoked_at IS NULL").bind(now, c.req.param("id"), user.id).run();
  if (!r.meta.changes) throw notFound();
  await audit(c.env.DB, { orgId: null, actorUserId: user.id, action: "session.revoked", entity: "session", entityId: c.req.param("id"), now });
  if (c.req.param("id") === c.get("session")?.id) c.header("Set-Cookie", clearSessionCookie());
  return c.json({ ok: true });
});

securityRoutes.post("/sessions/revoke-others", async (c) => {
  const user = c.get("user"); const now = isoNow(c.get("deps").now());
  const cur = c.get("session")?.id ?? "";
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE auth_sessions SET revoked_at = ? WHERE user_id = ? AND id <> ? AND revoked_at IS NULL").bind(now, user.id, cur),
    auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "session.revoked_others", entity: "user", entityId: user.id, now }),
  ]);
  return c.json({ ok: true });
});

// ---------- Verificação em duas etapas (TOTP) ----------
const codeBody = z.object({ code: z.string().trim().min(6).max(16) }).strict();

securityRoutes.post("/mfa/setup", async (c) => {
  const user = c.get("user"); const now = isoNow(c.get("deps").now());
  const secret = mfaSecret(c.env);
  if (!secret) throw new HttpError(503, "mfa_unavailable", "A verificação em duas etapas ainda não foi configurada no servidor (segredo MFA_SECRET)");
  if (!c.get("session")) throw new HttpError(409, "use_app", "Ative a verificação em duas etapas pelo app");
  const existing = await c.env.DB.prepare("SELECT enabled_at FROM user_mfa WHERE user_id = ?").bind(user.id).first<{ enabled_at: string | null }>();
  if (existing?.enabled_at) throw new HttpError(409, "mfa_already_enabled", "A verificação em duas etapas já está ativa");
  await requireRecentLogin(c, user); // cookie roubado não pode ativar a 2FA e trancar o titular do lado de fora
  rateLimit(`mfa-setup:${user.id}`, 10, 60 * 60_000, c.get("deps").now().getTime());
  const plain = newTotpSecret();
  await c.env.DB.prepare(
    `INSERT INTO user_mfa (user_id, secret_sealed, enabled_at, last_step, failed_count, locked_until, created_at, updated_at) VALUES (?, ?, NULL, 0, 0, NULL, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET secret_sealed = excluded.secret_sealed, last_step = 0, failed_count = 0, locked_until = NULL, updated_at = excluded.updated_at WHERE user_mfa.enabled_at IS NULL`,
  ).bind(user.id, await sealMfa(plain, secret, user.id), now, now).run();
  c.header("Cache-Control", "no-store");
  return c.json({ secret: plain, uri: otpauthUri(plain, user.email ?? "conta", c.env.APP_NAME || "NaRégua") });
});

securityRoutes.post("/mfa/enable", async (c) => {
  const user = c.get("user"); const nowMs = c.get("deps").now().getTime(); const now = isoNow(new Date(nowMs));
  const { code } = await parseBody(c, codeBody);
  if (!/^\d{6}$/.test(code)) throw new HttpError(400, "invalid_code", "Digite os 6 números do aplicativo");
  await checkSecondFactor(c.env.DB, c.env, user.id, code, nowMs, { pendingOk: true });
  const codes = newRecoveryCodes();
  const hashes = await Promise.all(codes.map(recoveryHash));
  const sid = c.get("session")?.id ?? "";
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE user_mfa SET enabled_at = ?, updated_at = ? WHERE user_id = ? AND enabled_at IS NULL").bind(now, now, user.id),
    c.env.DB.prepare("DELETE FROM mfa_recovery_codes WHERE user_id = ?").bind(user.id),
    ...hashes.map((h) => c.env.DB.prepare("INSERT INTO mfa_recovery_codes (user_id, code_hash, used_at) VALUES (?, ?, NULL)").bind(user.id, h)),
    // esta sessão já provou o segundo fator; as outras precisam entrar de novo com o código
    c.env.DB.prepare("UPDATE auth_sessions SET mfa_verified_at = ? WHERE id = ?").bind(now, sid),
    c.env.DB.prepare("UPDATE auth_sessions SET revoked_at = ? WHERE user_id = ? AND id <> ? AND revoked_at IS NULL").bind(now, user.id, sid),
    auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "mfa.enabled", entity: "user", entityId: user.id, now }),
    notifyStmt(c.env.DB, { userId: user.id, orgId: null, kind: "security", title: "Verificação em duas etapas ativada", body: "A partir de agora, além da senha, vamos pedir o código do aplicativo autenticador. Os outros aparelhos foram desconectados.", now }),
  ]);
  c.header("Cache-Control", "no-store");
  return c.json({ ok: true, recoveryCodes: codes });
});

securityRoutes.post("/mfa/recovery-codes", async (c) => {
  const user = c.get("user"); const nowMs = c.get("deps").now().getTime(); const now = isoNow(new Date(nowMs));
  const { code } = await parseBody(c, codeBody);
  await checkSecondFactor(c.env.DB, c.env, user.id, code, nowMs);
  const codes = newRecoveryCodes();
  const hashes = await Promise.all(codes.map(recoveryHash));
  await c.env.DB.batch([
    c.env.DB.prepare("DELETE FROM mfa_recovery_codes WHERE user_id = ?").bind(user.id),
    ...hashes.map((h) => c.env.DB.prepare("INSERT INTO mfa_recovery_codes (user_id, code_hash, used_at) VALUES (?, ?, NULL)").bind(user.id, h)),
    auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "mfa.recovery_regenerated", entity: "user", entityId: user.id, now }),
  ]);
  c.header("Cache-Control", "no-store");
  return c.json({ recoveryCodes: codes });
});

securityRoutes.post("/mfa/disable", async (c) => {
  const user = c.get("user"); const nowMs = c.get("deps").now().getTime(); const now = isoNow(new Date(nowMs));
  const { code } = await parseBody(c, codeBody);
  await checkSecondFactor(c.env.DB, c.env, user.id, code, nowMs);
  await c.env.DB.batch([
    c.env.DB.prepare("DELETE FROM mfa_recovery_codes WHERE user_id = ?").bind(user.id),
    c.env.DB.prepare("DELETE FROM user_mfa WHERE user_id = ?").bind(user.id),
    auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "mfa.disabled", entity: "user", entityId: user.id, now }),
    notifyStmt(c.env.DB, { userId: user.id, orgId: null, kind: "security", title: "Verificação em duas etapas desativada", body: "Sua conta voltou a pedir só a senha. Se não foi você, troque a senha e encerre as sessões.", now }),
  ]);
  return c.json({ ok: true });
});

// ---------- LGPD: baixar meus dados ----------
securityRoutes.get("/export", async (c) => {
  const user = c.get("user"); const db = c.env.DB; const now = isoNow(c.get("deps").now());
  rateLimit(`export:${user.id}`, 5, 60 * 60_000, c.get("deps").now().getTime());
  const all = async (sql: string, ...b: unknown[]) => (await db.prepare(sql).bind(...b).all()).results;
  const [memberships, customers, appointments, consents, notifications, sessions, requests, actions] = await Promise.all([
    all(`SELECT o.name AS organization, u.name AS unit, m.role, m.status, m.created_at FROM memberships m JOIN organizations o ON o.id = m.organization_id
          LEFT JOIN units u ON u.organization_id = m.organization_id AND u.id = m.unit_id WHERE m.user_id = ?`, user.id), // tenant-ok: vínculos do próprio titular
    all(`SELECT o.name AS organization, c.name, c.phone, c.email, c.status, c.no_show_count, c.created_at FROM customer_accounts ca
          JOIN customers c ON c.organization_id = ca.organization_id AND c.id = ca.customer_id JOIN organizations o ON o.id = c.organization_id WHERE ca.user_id = ?`, user.id),
    all(`SELECT o.name AS organization, a.starts_at, a.ends_at, a.status, a.total_cents FROM customer_accounts ca
          JOIN appointments a ON a.organization_id = ca.organization_id AND a.customer_id = ca.customer_id JOIN organizations o ON o.id = a.organization_id
         WHERE ca.user_id = ? ORDER BY a.starts_at`, user.id),
    all(`SELECT o.name AS organization, k.purpose, k.channel, k.granted, k.source, k.created_at FROM customer_accounts ca
          JOIN customer_consents k ON k.organization_id = ca.organization_id AND k.customer_id = ca.customer_id JOIN organizations o ON o.id = k.organization_id
         WHERE ca.user_id = ? ORDER BY k.created_at`, user.id),
    all("SELECT kind, title, body, read_at, created_at FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 200", user.id),
    all("SELECT device_label, created_at, last_seen_at, revoked_at FROM auth_sessions WHERE user_id = ? ORDER BY created_at DESC LIMIT 100", user.id),
    all("SELECT protocol, kind, status, created_at, due_at, response FROM privacy_requests WHERE user_id = ? ORDER BY created_at", user.id),
    all("SELECT action, entity, created_at FROM audit_logs WHERE actor_user_id = ? ORDER BY created_at DESC LIMIT 500", user.id), // tenant-ok: só as ações feitas pelo próprio titular
  ]);
  await audit(db, { orgId: null, actorUserId: user.id, action: "user.exported", entity: "user", entityId: user.id, now });
  c.header("Cache-Control", "no-store");
  c.header("Content-Disposition", `attachment; filename="meus-dados-${now.slice(0, 10)}.json"`);
  return c.json({
    exportedAt: now,
    about: "Cópia dos seus dados pessoais guardados pelo NaRégua (LGPD, art. 18, II e V). Dados que cada barbearia guarda sobre você podem ser pedidos também diretamente a ela.",
    account: { id: user.id, email: user.email, emailVerified: user.email_verified === 1, name: user.display_name, termsVersion: user.terms_version ?? null, termsAcceptedAt: user.terms_accepted_at ?? null },
    memberships, customerRecords: customers, appointments, consents, notifications, sessions, privacyRequests: requests, actions,
  });
});

// ---------- LGPD: revogar consentimento de marketing (por barbearia) ----------
securityRoutes.post("/consents/marketing", async (c) => {
  const user = c.get("user"); const now = isoNow(c.get("deps").now());
  const b = await parseBody(c, z.object({ organizationId: z.string().min(10).max(64), granted: z.literal(false) }).strict());
  const { results } = await c.env.DB.prepare("SELECT customer_id FROM customer_accounts WHERE user_id = ? AND organization_id = ?").bind(user.id, b.organizationId).all<{ customer_id: string }>();
  if (!results.length) throw notFound();
  await c.env.DB.batch(results.flatMap((r) => ["email", "whatsapp"].map((channel) => c.env.DB.prepare(
    "INSERT INTO customer_consents (id, organization_id, customer_id, purpose, channel, granted, source, created_at) VALUES (?, ?, ?, 'marketing', ?, 0, 'portal', ?)",
  ).bind(newId(), b.organizationId, r.customer_id, channel, now))));
  return c.json({ ok: true });
});

// ---------- LGPD: pedidos do titular ----------
const KINDS = ["access", "correction", "deletion", "portability", "sharing_info", "revoke_consent", "other"] as const;
securityRoutes.get("/privacy-requests", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT protocol, kind, message, status, response, due_at, created_at, updated_at FROM privacy_requests WHERE user_id = ? ORDER BY created_at DESC LIMIT 50").bind(c.get("user").id).all();
  c.header("Cache-Control", "no-store");
  return c.json({ requests: results });
});
securityRoutes.post("/privacy-requests", async (c) => {
  const user = c.get("user"); const nowMs = c.get("deps").now().getTime(); const now = isoNow(new Date(nowMs));
  rateLimit(`privacy-req:${user.id}`, 5, 24 * 3600_000, nowMs);
  const b = await parseBody(c, z.object({ kind: z.enum(KINDS), message: z.string().trim().max(2000).optional() }).strict());
  const protocol = protocolNumber(nowMs);
  const due = isoNow(new Date(nowMs + 15 * 24 * 3600_000)); // LGPD art. 19, II: até 15 dias
  await c.env.DB.batch([
    c.env.DB.prepare("INSERT INTO privacy_requests (id, protocol, user_id, contact_email, kind, message, status, response, due_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 'open', NULL, ?, ?, ?)")
      .bind(newId(), protocol, user.id, user.email, b.kind, b.message || null, due, now, now),
    auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "privacy_request.created", entity: "privacy_request", entityId: protocol, details: { kind: b.kind }, now }),
    notifyStmt(c.env.DB, { userId: user.id, orgId: null, kind: "privacy", title: `Pedido registrado: ${protocol}`, body: "Recebemos seu pedido sobre seus dados pessoais. O prazo de resposta é de até 15 dias.", now }),
  ]);
  await alertAdmins(c.env.DB, c.env, "Novo pedido LGPD", `Protocolo ${protocol} (${b.kind}). Prazo: 15 dias.`, now);
  return c.json({ protocol, dueAt: due }, 201);
});

// ---------- LGPD: excluir minha conta ----------
securityRoutes.delete("/account", async (c) => {
  const user = c.get("user"); const db = c.env.DB; const nowMs = c.get("deps").now().getTime(); const now = isoNow(new Date(nowMs));
  const b = await parseBody(c, z.object({
    confirm: z.literal("EXCLUIR"),
    /** também anonimizar os cadastros de cliente ligados a esta conta nas barbearias */
    customerData: z.boolean().default(true),
    /** excluir as barbearias das quais sou o único dono (com todos os dados delas) */
    ownedOrganizations: z.boolean().default(false),
    code: z.string().trim().min(6).max(16).optional(),
  }).strict());
  await requireRecentLogin(c, user);
  const hasMfa = await db.prepare("SELECT 1 AS x FROM user_mfa WHERE user_id = ? AND enabled_at IS NOT NULL").bind(user.id).first();
  if (hasMfa) {
    if (!b.code) throw new HttpError(401, "mfa_code_required", "Digite o código do aplicativo autenticador");
    await checkSecondFactor(db, c.env, user.id, b.code, nowMs);
  }
  // barbearias em que esta pessoa é a ÚNICA dona: sem confirmação explícita, nada é apagado
  const { results: owned } = await db.prepare(
    `SELECT o.id, o.name FROM memberships m JOIN organizations o ON o.id = m.organization_id
      WHERE m.user_id = ? AND m.role = 'owner' AND m.status = 'active'
        AND NOT EXISTS (SELECT 1 FROM memberships m2 WHERE m2.organization_id = m.organization_id AND m2.role = 'owner' AND m2.status = 'active' AND m2.user_id <> m.user_id)`,
  ).bind(user.id).all<{ id: string; name: string }>(); // tenant-ok: barbearias do próprio titular
  if (owned.length && !b.ownedOrganizations) {
    throw new HttpError(409, "owns_organizations", `Você é o único dono de: ${owned.map((o) => o.name).join(", ")}. Marque a opção de excluir também a barbearia (com todos os dados dela) ou adicione outro dono antes.`);
  }
  const stmts: D1PreparedStatement[] = [];
  for (const o of owned) {
    stmts.push(...(await purgeOrganizationStmts(db, o.id, now)));
    stmts.push(auditStmt(db, { orgId: o.id, actorUserId: user.id, action: "org.deleted_by_owner", entity: "organization", entityId: o.id, details: { name: o.name, reason: "account_deletion" }, now }));
  }
  if (b.customerData) {
    const { results: links } = await db.prepare("SELECT organization_id, customer_id FROM customer_accounts WHERE user_id = ?").bind(user.id).all<{ organization_id: string; customer_id: string }>(); // tenant-ok: vínculos do próprio titular
    for (const l of links) {
      if (owned.some((o) => o.id === l.organization_id)) continue;
      stmts.push(...anonymizeCustomerStmts(db, l.organization_id, l.customer_id, now));
      stmts.push(auditStmt(db, { orgId: l.organization_id, actorUserId: user.id, action: "customer.anonymized_by_holder", entity: "customer", entityId: l.customer_id, now }));
    }
  }
  stmts.push(...anonymizeUserStmts(db, user.id, Math.floor(nowMs / 1000), now, { freeLogin: true }));
  stmts.push(db.prepare("UPDATE privacy_requests SET contact_email = NULL, updated_at = ? WHERE user_id = ?").bind(now, user.id));
  stmts.push(auditStmt(db, { orgId: null, actorUserId: user.id, action: "user.deleted_by_holder", entity: "user", entityId: user.id, details: { organizations: owned.length, customerData: b.customerData }, now }));
  await db.batch(stmts);
  c.header("Set-Cookie", clearSessionCookie());
  return c.json({ ok: true, deletedOrganizations: owned.length });
});
