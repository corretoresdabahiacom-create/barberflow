import { createMiddleware } from "hono/factory";
import { normalizeEmail } from "@naregua/shared";
import type { AppDeps, Env, TokenClaims } from "../env";
import { HttpError, notFound } from "../lib/http";
import { isoNow, newId } from "../lib/util";
import { SESSION_COOKIE, assertSameOrigin, isUnsafe, loadSession, readCookie, type SessionRow } from "../lib/session";
import type { MembershipCtx, OrgContext } from "./rbac";

export interface UserRow {
  id: string;
  firebase_uid: string;
  email: string | null;
  email_norm: string | null;
  email_verified: number;
  display_name: string | null;
  status: "active" | "suspended";
  sessions_valid_after: number;
  /** Versão dos Termos/Privacidade aceita no cadastro (migração 0012). */
  terms_version?: string | null;
  terms_accepted_at?: string | null;
  /** Conta excluída pelo próprio titular (migração 0013). */
  deleted_at?: string | null;
}

export type AppEnv = {
  Bindings: Env;
  Variables: {
    deps: AppDeps;
    user: UserRow;
    claims: TokenClaims;
    session: SessionRow;
    org: OrgContext;
  };
};

export const withDeps = (deps: AppDeps) =>
  createMiddleware<AppEnv>(async (c, next) => {
    c.set("deps", deps);
    await next();
  });

/** Cria ou atualiza o usuário local a partir das claims verificadas do Firebase. */
export async function upsertUserFromClaims(db: D1Database, claims: TokenClaims, now: string): Promise<UserRow> {
  const emailNorm = normalizeEmail(claims.email);
  let user = await db.prepare("SELECT * FROM users WHERE firebase_uid = ?").bind(claims.uid).first<UserRow>();
  if (!user) {
    await db
      .prepare(
        `INSERT OR IGNORE INTO users (id, firebase_uid, email, email_norm, email_verified, display_name, status, sessions_valid_after, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, 'active', 0, ?, ?)`,
      )
      .bind(newId(), claims.uid, claims.email, emailNorm, claims.emailVerified ? 1 : 0, claims.name, now, now)
      .run();
    user = await db.prepare("SELECT * FROM users WHERE firebase_uid = ?").bind(claims.uid).first<UserRow>();
  } else if (
    user.email !== claims.email ||
    user.email_verified !== (claims.emailVerified ? 1 : 0) ||
    (claims.name && user.display_name !== claims.name)
  ) {
    await db
      .prepare("UPDATE users SET email = ?, email_norm = ?, email_verified = ?, display_name = COALESCE(?, display_name), updated_at = ? WHERE id = ?")
      .bind(claims.email, emailNorm, claims.emailVerified ? 1 : 0, claims.name, now, user.id)
      .run();
    user = await db.prepare("SELECT * FROM users WHERE id = ?").bind(user.id).first<UserRow>();
  }
  if (!user) throw new HttpError(500, "user_unavailable", "Falha ao carregar usuário");
  return user;
}

export async function mfaEnabled(db: D1Database, userId: string): Promise<boolean> {
  return !!(await db.prepare("SELECT 1 AS x FROM user_mfa WHERE user_id = ? AND enabled_at IS NOT NULL").bind(userId).first());
}

/**
 * Autenticação de toda rota privada. Dois caminhos:
 * 1) Cookie de sessão (o app web): HttpOnly, com prazo, revogável por aparelho, 2FA e checagem de origem (CSRF) em escrita.
 * 2) `Authorization: Bearer <ID token do Firebase>` (integrações e testes): só para quem NÃO ativou a 2FA,
 *    porque o token sozinho não prova o segundo fator.
 */
export const requireAuth = createMiddleware<AppEnv>(async (c, next) => {
  const deps = c.get("deps");
  const db = c.env.DB;
  const nowMs = deps.now().getTime();
  const m = /^Bearer (.+)$/.exec(c.req.header("authorization") ?? "");
  const cookie = m ? null : readCookie(c.req.header("cookie"), SESSION_COOKIE);
  let user: UserRow | null;

  if (cookie) {
    const s = await loadSession(db, cookie, nowMs);
    if (!s) throw new HttpError(401, "session_expired", "Sua sessão expirou. Entre de novo.");
    if (s.mfa_pending) throw new HttpError(401, "mfa_required", "Digite o código do aplicativo autenticador");
    if (isUnsafe(c.req.method)) assertSameOrigin(c);
    user = await db.prepare("SELECT * FROM users WHERE id = ?").bind(s.user_id).first<UserRow>();
    if (!user || user.deleted_at) throw new HttpError(401, "session_expired", "Sua sessão expirou. Entre de novo.");
    // "Sair de todos os aparelhos": sessões criadas antes do corte deixam de valer.
    if (Math.floor(Date.parse(s.created_at) / 1000) < user.sessions_valid_after) throw new HttpError(401, "session_revoked", "Sessão revogada");
    c.set("session", s);
  } else {
    if (!m) throw new HttpError(401, "unauthenticated", "Login necessário");
    const claims = await deps.verifyToken(m[1] as string, c.env);
    if (!claims) throw new HttpError(401, "invalid_token", "Sessão inválida ou expirada");
    user = await upsertUserFromClaims(db, claims, isoNow(deps.now()));
    if (user.status === "suspended") throw new HttpError(403, "account_suspended", "Conta suspensa");
    // Revogação de sessões: tokens emitidos antes do corte são recusados.
    if (claims.iat < user.sessions_valid_after) throw new HttpError(401, "session_revoked", "Sessão revogada");
    if (await mfaEnabled(db, user.id)) throw new HttpError(401, "mfa_session_required", "Esta conta usa verificação em duas etapas: entre pelo app");
    c.set("claims", claims);
  }

  if (user.status === "suspended") throw new HttpError(403, "account_suspended", "Conta suspensa");
  c.set("user", user);
  await next();
});

/** Resolve o contexto de organização a partir dos VÍNCULOS do usuário; o ID da URL nunca autoriza por si. */
export const requireOrg = createMiddleware<AppEnv>(async (c, next) => {
  const orgId = c.req.param("orgId");
  const user = c.get("user");
  if (!orgId) throw notFound();

  const { results } = await c.env.DB.prepare(
    `SELECT m.id, m.unit_id, m.role, m.can_receive_payments
       FROM memberships m
       JOIN organizations o ON o.id = m.organization_id
      WHERE m.organization_id = ? AND m.user_id = ? AND m.status = 'active' AND o.status = 'active'`,
  )
    .bind(orgId, user.id)
    .all<MembershipCtx>();

  // Sem vínculo (ou organização de outro tenant): 404, sem revelar que o ID existe.
  if (results.length === 0) throw notFound();
  c.set("org", { id: orgId, memberships: results });
  await next();
});
