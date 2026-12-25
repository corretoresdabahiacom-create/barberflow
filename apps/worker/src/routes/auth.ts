import { Hono } from "hono";
import { z } from "zod";
import { mfaEnabled, upsertUserFromClaims, type AppEnv } from "../auth/middleware";
import { checkSecondFactor } from "../domain/privacy";
import { auditStmt, notifyStmt } from "../lib/audit";
import { HttpError, parseBody, rateLimit } from "../lib/http";
import { SESSION_COOKIE, SESSION_MAX_MS, assertSameOrigin, clearSessionCookie, createSession, deviceLabel, readCookie, sessionCookie } from "../lib/session";
import { isoNow, sha256Hex } from "../lib/util";

/**
 * Troca do login do Firebase por uma sessão em cookie HttpOnly.
 * O navegador entrega o ID token UMA vez (logo após digitar a senha / entrar com Google); daí em diante só o cookie é usado.
 */
export const authRoutes = new Hono<AppEnv>();

const fmtBr = (iso: string) => new Date(iso).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

authRoutes.post("/session", async (c) => {
  assertSameOrigin(c); // impede "login CSRF" (outro site logando você numa conta dele)
  const deps = c.get("deps");
  const nowMs = deps.now().getTime();
  const ip = c.req.header("cf-connecting-ip") ?? "local";
  rateLimit(`session:${ip}`, 30, 10 * 60_000, nowMs);
  const m = /^Bearer (.+)$/.exec(c.req.header("authorization") ?? "");
  if (!m) throw new HttpError(401, "unauthenticated", "Login necessário");
  const claims = await deps.verifyToken(m[1] as string, c.env);
  if (!claims) throw new HttpError(401, "invalid_token", "Não foi possível realizar o acesso. Entre de novo.");
  const now = isoNow(new Date(nowMs));
  const user = await upsertUserFromClaims(c.env.DB, claims, now);
  if (claims.iat < user.sessions_valid_after) throw new HttpError(401, "session_revoked", "Sessão revogada. Entre de novo.");
  if (user.status === "suspended") throw new HttpError(403, "account_suspended", "Conta suspensa");

  // Senha trocada: as sessões abertas antes disso (inclusive as de quem roubou o acesso) deixam de valer.
  const changedAt = await deps.passwordChangedAt(m[1] as string, c.env);
  if (changedAt !== null) {
    const r = await c.env.DB.prepare("UPDATE auth_sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL AND created_at < ?").bind(now, user.id, isoNow(new Date(changedAt))).run();
    if (r.meta.changes) {
      await c.env.DB.batch([
        auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "session.revoked_password_change", entity: "user", entityId: user.id, now }),
        notifyStmt(c.env.DB, { userId: user.id, orgId: null, kind: "security", title: "Senha alterada", body: `A senha ou os dados de acesso mudaram em ${fmtBr(isoNow(new Date(changedAt)))} e os aparelhos conectados antes foram desconectados. Se não foi você, use "Esqueci a senha" agora.`, now }),
      ]);
    }
  }

  const label = deviceLabel(c.req.header("user-agent"));
  const needMfa = await mfaEnabled(c.env.DB, user.id);
  // encerra a sessão anterior deste navegador, se houver (troca de conta / novo login)
  const old = readCookie(c.req.header("cookie"), SESSION_COOKIE);
  if (old) await c.env.DB.prepare("UPDATE auth_sessions SET revoked_at = ? WHERE token_hash = ? AND revoked_at IS NULL").bind(now, await sha256Hex(old)).run();

  const known = await c.env.DB.prepare(
    "SELECT COUNT(*) AS total, SUM(CASE WHEN device_label = ? THEN 1 ELSE 0 END) AS same FROM auth_sessions WHERE user_id = ? AND created_at >= ?",
  ).bind(label, user.id, isoNow(new Date(nowMs - 90 * 24 * 3600_000))).first<{ total: number; same: number | null }>();
  const { token, id } = await createSession(c.env.DB, user.id, label, nowMs, needMfa);
  const stmts = [auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "session.created", entity: "session", entityId: id, details: { device: label, mfa: needMfa }, ip: c.req.header("cf-connecting-ip") ?? null, now })];
  // aviso de acesso em aparelho/navegador novo (não no primeiro acesso da conta)
  if ((known?.total ?? 0) > 0 && !(known?.same ?? 0)) {
    stmts.push(notifyStmt(c.env.DB, { userId: user.id, orgId: null, kind: "security", title: "Novo acesso à sua conta", body: `${label}, em ${fmtBr(now)}. Se não foi você, troque a senha e encerre as sessões em Privacidade e segurança.`, now }));
  }
  await c.env.DB.batch(stmts);
  c.header("Set-Cookie", sessionCookie(token, Math.floor(SESSION_MAX_MS / 1000)));
  c.header("Cache-Control", "no-store");
  return c.json({ ok: true, mfaRequired: needMfa });
});

/** Segundo passo do login para quem ativou a 2FA: código do autenticador ou de recuperação. */
authRoutes.post("/mfa", async (c) => {
  assertSameOrigin(c);
  const nowMs = c.get("deps").now().getTime();
  const tok = readCookie(c.req.header("cookie"), SESSION_COOKIE);
  if (!tok) throw new HttpError(401, "session_expired", "Sua sessão expirou. Entre de novo.");
  const s = await c.env.DB.prepare("SELECT id, user_id, mfa_pending, expires_at, revoked_at, created_at FROM auth_sessions WHERE token_hash = ?").bind(await sha256Hex(tok))
    .first<{ id: string; user_id: string; mfa_pending: number; expires_at: string; revoked_at: string | null; created_at: string }>();
  // o código precisa ser digitado em até 10 minutos depois da senha
  if (!s || s.revoked_at || Date.parse(s.expires_at) <= nowMs || nowMs - Date.parse(s.created_at) > 10 * 60_000) throw new HttpError(401, "session_expired", "Sua sessão expirou. Entre de novo.");
  if (!s.mfa_pending) return c.json({ ok: true });
  const { code } = await parseBody(c, z.object({ code: z.string().trim().min(6).max(16) }).strict());
  const used = await checkSecondFactor(c.env.DB, c.env, s.user_id, code, nowMs);
  const now = isoNow(new Date(nowMs));
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE auth_sessions SET mfa_pending = 0, mfa_verified_at = ?, last_seen_at = ? WHERE id = ?").bind(now, now, s.id),
    auditStmt(c.env.DB, { orgId: null, actorUserId: s.user_id, action: used === "recovery" ? "mfa.recovery_used" : "mfa.verified", entity: "session", entityId: s.id, now }),
    ...(used === "recovery" ? [notifyStmt(c.env.DB, { userId: s.user_id, orgId: null, kind: "security", title: "Código de recuperação usado", body: "Um código de recuperação da verificação em duas etapas foi usado para entrar. Se não foi você, troque a senha e gere novos códigos.", now })] : []),
  ]);
  return c.json({ ok: true });
});

/** Sair: encerra a sessão deste aparelho no servidor e apaga o cookie. */
authRoutes.delete("/session", async (c) => {
  assertSameOrigin(c);
  const tok = readCookie(c.req.header("cookie"), SESSION_COOKIE);
  if (tok) await c.env.DB.prepare("UPDATE auth_sessions SET revoked_at = ? WHERE token_hash = ? AND revoked_at IS NULL").bind(isoNow(c.get("deps").now()), await sha256Hex(tok)).run();
  c.header("Set-Cookie", clearSessionCookie());
  return c.json({ ok: true });
});
