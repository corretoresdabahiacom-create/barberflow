import type { Context } from "hono";
import { HttpError } from "./http";
import { isoNow, newId, randomToken, sha256Hex } from "./util";

/**
 * Sessão do app em cookie: `__Host-` (só HTTPS, só este domínio, caminho "/"), HttpOnly (JavaScript não lê),
 * Secure e SameSite=Strict (outro site não consegue usar). O banco guarda só o hash SHA-256 do valor.
 */
export const SESSION_COOKIE = "__Host-nr_sid";
/** Duração máxima de uma sessão, mesmo em uso contínuo. */
export const SESSION_MAX_MS = 14 * 24 * 3600_000;
/** Sem uso por este tempo, a sessão expira. */
export const SESSION_IDLE_MS = 3 * 24 * 3600_000;
/** Para não escrever no banco a cada requisição, o "visto por último" só é atualizado de 5 em 5 minutos. */
const TOUCH_MS = 5 * 60_000;

export interface SessionRow {
  id: string;
  user_id: string;
  device_label: string | null;
  created_at: string;
  last_seen_at: string;
  expires_at: string;
  mfa_pending: number;
  mfa_verified_at: string | null;
  revoked_at: string | null;
}

export function readCookie(header: string | undefined, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i < 0) continue;
    if (part.slice(0, i).trim() === name) {
      const v = part.slice(i + 1).trim();
      return /^[A-Za-z0-9_-]{20,100}$/.test(v) ? v : null;
    }
  }
  return null;
}

export function sessionCookie(value: string, maxAgeSec: number): string {
  return `${SESSION_COOKIE}=${value}; Path=/; Max-Age=${maxAgeSec}; HttpOnly; Secure; SameSite=Strict`;
}
export const clearSessionCookie = (): string => `${SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`;

/** Rótulo do aparelho só com família do navegador e do sistema ("Chrome no Android"). Sem fingerprinting. */
export function deviceLabel(ua: string | undefined): string {
  const u = ua ?? "";
  const os = /Android/i.test(u) ? "Android" : /iPhone|iPad|iPod/i.test(u) ? "iPhone/iPad" : /Windows/i.test(u) ? "Windows" : /Mac OS X|Macintosh/i.test(u) ? "Mac" : /CrOS/i.test(u) ? "Chromebook" : /Linux/i.test(u) ? "Linux" : "outro sistema";
  const br = /Edg\//.test(u) ? "Edge" : /OPR\/|Opera/.test(u) ? "Opera" : /SamsungBrowser/.test(u) ? "Samsung Internet" : /Firefox\//.test(u) ? "Firefox" : /Chrome\/|CriOS/.test(u) ? "Chrome" : /Safari\//.test(u) ? "Safari" : "navegador";
  return `${br} no ${os}`;
}

/**
 * Proteção CSRF para requisições autenticadas por cookie que mudam dados: a origem precisa ser o próprio app
 * (ou uma origem da lista ALLOWED_ORIGINS). Somada ao SameSite=Strict, impede que outro site dispare ações.
 */
export function assertSameOrigin(c: Context): void {
  const origin = c.req.header("origin");
  const own = new URL(c.req.url).origin;
  const allowed = String((c.env as { ALLOWED_ORIGINS?: string }).ALLOWED_ORIGINS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!origin || (origin !== own && !allowed.includes(origin))) throw new HttpError(403, "bad_origin", "Requisição de origem não permitida");
}
export const isUnsafe = (method: string): boolean => !["GET", "HEAD", "OPTIONS"].includes(method.toUpperCase());

export async function createSession(db: D1Database, userId: string, label: string, nowMs: number, mfaPending: boolean): Promise<{ token: string; id: string }> {
  const token = randomToken(32);
  const id = newId();
  const now = isoNow(new Date(nowMs));
  await db.prepare(
    `INSERT INTO auth_sessions (id, user_id, token_hash, device_label, created_at, last_seen_at, expires_at, mfa_pending, mfa_verified_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL)`,
  ).bind(id, userId, await sha256Hex(token), label, now, now, isoNow(new Date(nowMs + SESSION_MAX_MS)), mfaPending ? 1 : 0).run();
  return { token, id };
}

/** Sessão válida pelo valor do cookie (ou `null`). Atualiza "visto por último" sem escrever a cada requisição. */
export async function loadSession(db: D1Database, token: string, nowMs: number): Promise<SessionRow | null> {
  const s = await db.prepare(
    "SELECT id, user_id, device_label, created_at, last_seen_at, expires_at, mfa_pending, mfa_verified_at, revoked_at FROM auth_sessions WHERE token_hash = ?",
  ).bind(await sha256Hex(token)).first<SessionRow>();
  if (!s || s.revoked_at) return null;
  if (Date.parse(s.expires_at) <= nowMs) return null;
  if (Date.parse(s.last_seen_at) + SESSION_IDLE_MS <= nowMs) return null;
  if (nowMs - Date.parse(s.last_seen_at) > TOUCH_MS) {
    await db.prepare("UPDATE auth_sessions SET last_seen_at = ? WHERE id = ?").bind(isoNow(new Date(nowMs)), s.id).run();
  }
  return s;
}
