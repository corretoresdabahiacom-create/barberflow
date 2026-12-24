import { Hono, type Context } from "hono";
import { z } from "zod";
import type { AppEnv } from "../auth/middleware";
import { requirePerm } from "../auth/rbac";
import type { OrgAiKind, OrgAiProvider } from "../env";
import { auditStmt } from "../lib/audit";
import { HttpError, notFound, parseBody, rateLimit } from "../lib/http";
import { open, seal, secretUsable } from "../lib/secretbox";
import { isoNow, newId } from "../lib/util";

/**
 * Provedores de IA cadastrados pelo proprietário (quantos quiser, até MAX_PROVIDERS). A ordem é o fallback:
 * se um falhar (cota, chave inválida, fora do ar), o próximo assume. Chaves ficam cifradas (AES-GCM) e nunca voltam pela API.
 */
export const aiProviderRoutes = new Hono<AppEnv>();
export const MAX_PROVIDERS = 20;

const DEFAULT_MODEL: Partial<Record<OrgAiKind, string>> = {
  gemini: "gemini-2.5-flash",
  groq: "llama-3.3-70b-versatile",
  openrouter: "openrouter/free",
};

interface Row {
  id: string; kind: OrgAiKind; label: string; model: string; base_url: string | null; api_key_enc: string; key_hint: string;
  position: number; enabled: number; last_status: string | null; last_used_at: string | null;
}
const COLS = "id, kind, label, model, base_url, api_key_enc, key_hint, position, enabled, last_status, last_used_at";

const view = (r: Row) => ({
  id: r.id, kind: r.kind, label: r.label, model: r.model, baseUrl: r.base_url, keyHint: r.key_hint,
  position: r.position, enabled: r.enabled === 1, lastStatus: r.last_status, lastUsedAt: r.last_used_at,
});

/** Só https, host com nome (nada de IP, localhost, domínios internos nem DNS curinga que aponta para IP interno), sem credenciais/porta/consulta. Não impede "DNS rebinding"; a Cloudflare não deixa o Worker alcançar rede privada. */
export function validateBaseUrl(raw: string): string {
  let u: URL;
  try { u = new URL(raw.trim()); } catch { throw new HttpError(422, "validation_error", "Endereço inválido."); }
  const h = u.hostname.toLowerCase().replace(/\.+$/, ""); // "localhost." e "x.internal." valem como sem o ponto final
  const bad =
    u.protocol !== "https:" || u.username || u.password || u.port || u.search || u.hash ||
    !h.includes(".") || /^[\d.]+$/.test(h) || h.includes(":") || h.startsWith("[") ||
    /(^|\.)(localhost|local|internal|intranet|lan|home|corp|test|invalid|example)$/.test(h) ||
    // DNS "curinga" que aponta para 127.0.0.1/rede interna e hospedagens de terceiros/da própria plataforma (laço e vazamento de chave)
    /(^|\.)(nip\.io|sslip\.io|xip\.io|traefik\.me|localtest\.me|lvh\.me|vcap\.me|workers\.dev|pages\.dev|corretoresdabahia-com\.workers\.dev)$/.test(h);
  if (bad) throw new HttpError(422, "validation_error", "Use um endereço https público (ex.: https://api.provedor.com/v1), sem IP, porta ou credenciais.");
  const out = `${u.origin}${u.pathname}`.replace(/\/+$/, "");
  if (out.length > 200) throw new HttpError(422, "validation_error", "Endereço longo demais.");
  return out;
}

const keySchema = z.string().trim().min(8).max(400).regex(/^[\x21-\x7e]+$/, "A chave não pode ter espaços ou caracteres especiais.");
const modelSchema = z.string().trim().regex(/^[A-Za-z0-9._:/@+-]{2,100}$/, "Nome de modelo inválido.");
const labelSchema = z.string().trim().min(2).max(40);

const aad = (orgId: string, id: string) => `${orgId}:${id}`;

function needSecret(c: Context<AppEnv>): string {
  const s = c.env.AI_KEY_SECRET;
  if (!secretUsable(s)) throw new HttpError(409, "ai_key_secret_missing", "O servidor ainda não tem o segredo AI_KEY_SECRET (mín. 32 caracteres) para guardar chaves com segurança. Cadastre-o como Secret no Cloudflare.");
  return s;
}

const cache = new WeakMap<object, OrgAiProvider[]>();

/** Provedores ativos da organização, na ordem do fallback, com a chave decifrada (só em memória). */
export async function loadOrgProviders(c: Context<AppEnv>, orgId: string): Promise<OrgAiProvider[]> {
  const hit = cache.get(c.req.raw);
  if (hit) return hit;
  const secret = c.env.AI_KEY_SECRET;
  const out: OrgAiProvider[] = [];
  if (secretUsable(secret)) {
    const { results } = await c.env.DB.prepare(`SELECT ${COLS} FROM ai_providers WHERE organization_id = ? AND enabled = 1 ORDER BY position, created_at`).bind(orgId).all<Row>();
    for (const r of results) {
      const key = await open(r.api_key_enc, secret, aad(orgId, r.id));
      if (key) out.push({ id: r.id, kind: r.kind, label: r.label, model: r.model, baseUrl: r.base_url, apiKey: key });
      else console.error("ai_provider_key_unreadable", r.id);
    }
  }
  cache.set(c.req.raw, out);
  return out;
}

/** Guarda só metadados do resultado (ok / código curto) para a pessoa ver qual provedor está falhando. */
export async function recordProviderResults(c: Context<AppEnv>, orgId: string, okId: string | null, failures: { id: string; error: string }[], now: string): Promise<void> {
  const stmts: D1PreparedStatement[] = failures.map((f) =>
    c.env.DB.prepare("UPDATE ai_providers SET last_status = ?, last_used_at = ? WHERE organization_id = ? AND id = ?").bind(f.error.slice(0, 20), now, orgId, f.id));
  if (okId) stmts.push(c.env.DB.prepare("UPDATE ai_providers SET last_status = 'ok', last_used_at = ? WHERE organization_id = ? AND id = ?").bind(now, orgId, okId));
  if (stmts.length) await c.env.DB.batch(stmts).catch(() => undefined);
}

aiProviderRoutes.get("/ai/providers", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const { results } = await c.env.DB.prepare(`SELECT ${COLS} FROM ai_providers WHERE organization_id = ? ORDER BY position, created_at`).bind(org.id).all<Row>();
  return c.json({ providers: results.map(view), canStoreKeys: secretUsable(c.env.AI_KEY_SECRET), max: MAX_PROVIDERS });
});

const createSchema = z.object({
  kind: z.enum(["gemini", "groq", "openrouter", "xai", "openai_compatible"]),
  label: labelSchema,
  model: modelSchema.optional(),
  baseUrl: z.string().trim().max(200).optional(),
  apiKey: keySchema,
}).strict();

aiProviderRoutes.post("/ai/providers", async (c) => {
  const org = c.get("org");
  const user = c.get("user");
  requirePerm(org, "org.manage");
  const secret = needSecret(c);
  const b = await parseBody(c, createSchema);
  const model = b.model ?? DEFAULT_MODEL[b.kind];
  if (!model) throw new HttpError(422, "validation_error", "Informe o nome do modelo para este provedor.");
  let baseUrl: string | null = null;
  if (b.kind === "openai_compatible") {
    if (!b.baseUrl) throw new HttpError(422, "validation_error", "Informe o endereço (https) do provedor.");
    baseUrl = validateBaseUrl(b.baseUrl);
  } else if (b.baseUrl) throw new HttpError(422, "validation_error", "Endereço só vale para provedores 'compatível com OpenAI'.");

  const id = newId();
  const now = isoNow(c.get("deps").now());
  const sealed = await seal(b.apiKey, secret, aad(org.id, id));
  // Limite atômico: o INSERT só acontece se a organização ainda não chegou ao máximo.
  const r = await c.env.DB.prepare(
    `INSERT INTO ai_providers (id, organization_id, kind, label, model, base_url, api_key_enc, key_hint, position, enabled, created_by_user_id, created_at, updated_at)
     SELECT ?, ?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(position), -1) + 1 FROM ai_providers WHERE organization_id = ?), 1, ?, ?, ?
      WHERE (SELECT COUNT(*) FROM ai_providers WHERE organization_id = ?) < ?`,
  ).bind(id, org.id, b.kind, b.label, model, baseUrl, sealed, b.apiKey.slice(-4), org.id, user.id, now, now, org.id, MAX_PROVIDERS).run();
  if ((r.meta.changes ?? 0) === 0) throw new HttpError(409, "limit_reached", `Limite de ${MAX_PROVIDERS} provedores por organização.`);
  await auditStmt(c.env.DB, { orgId: org.id, actorUserId: user.id, action: "ai.provider_added", entity: "ai_provider", entityId: id, details: { kind: b.kind, label: b.label }, now }).run();
  return c.json({ id }, 201);
});

const patchSchema = z.object({
  label: labelSchema.optional(),
  model: modelSchema.optional(),
  baseUrl: z.string().trim().max(200).optional(),
  enabled: z.boolean().optional(),
  apiKey: keySchema.optional(),
}).strict();

async function find(c: Context<AppEnv>, orgId: string, id: string): Promise<Row> {
  const r = await c.env.DB.prepare(`SELECT ${COLS} FROM ai_providers WHERE organization_id = ? AND id = ?`).bind(orgId, id).first<Row>();
  if (!r) throw notFound();
  return r;
}

aiProviderRoutes.patch("/ai/providers/:id", async (c) => {
  const org = c.get("org");
  const user = c.get("user");
  requirePerm(org, "org.manage");
  const row = await find(c, org.id, c.req.param("id")!);
  const b = await parseBody(c, patchSchema);
  const sets: string[] = [];
  const binds: (string | number)[] = [];
  if (b.label !== undefined) { sets.push("label = ?"); binds.push(b.label); }
  if (b.model !== undefined) { sets.push("model = ?"); binds.push(b.model); }
  if (b.enabled !== undefined) { sets.push("enabled = ?"); binds.push(b.enabled ? 1 : 0); }
  if (b.baseUrl !== undefined) {
    if (row.kind !== "openai_compatible") throw new HttpError(422, "validation_error", "Endereço só vale para provedores 'compatível com OpenAI'.");
    sets.push("base_url = ?"); binds.push(validateBaseUrl(b.baseUrl));
  }
  if (b.apiKey !== undefined) {
    const secret = needSecret(c);
    sets.push("api_key_enc = ?", "key_hint = ?", "last_status = NULL");
    binds.push(await seal(b.apiKey, secret, aad(org.id, row.id)), b.apiKey.slice(-4));
  }
  if (sets.length === 0) throw new HttpError(422, "validation_error", "Nada para alterar.");
  const now = isoNow(c.get("deps").now());
  sets.push("updated_at = ?"); binds.push(now);
  await c.env.DB.batch([
    c.env.DB.prepare(`UPDATE ai_providers SET ${sets.join(", ")} WHERE organization_id = ? AND id = ?`).bind(...binds, org.id, row.id),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: user.id, action: "ai.provider_changed", entity: "ai_provider", entityId: row.id, details: { fields: Object.keys(b).filter((k) => k !== "apiKey"), keyRotated: b.apiKey !== undefined }, now }),
  ]);
  return c.json({ ok: true });
});

aiProviderRoutes.delete("/ai/providers/:id", async (c) => {
  const org = c.get("org");
  const user = c.get("user");
  requirePerm(org, "org.manage");
  const row = await find(c, org.id, c.req.param("id")!);
  const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    c.env.DB.prepare("DELETE FROM ai_providers WHERE organization_id = ? AND id = ?").bind(org.id, row.id),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: user.id, action: "ai.provider_removed", entity: "ai_provider", entityId: row.id, details: { kind: row.kind, label: row.label }, now }),
  ]);
  return c.json({ ok: true });
});

// Define a ordem do fallback: a lista precisa conter exatamente os provedores da organização.
aiProviderRoutes.put("/ai/providers/order", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, z.object({ ids: z.array(z.string().min(1).max(40)).min(1).max(MAX_PROVIDERS) }).strict());
  const { results } = await c.env.DB.prepare("SELECT id FROM ai_providers WHERE organization_id = ?").bind(org.id).all<{ id: string }>();
  const have = new Set(results.map((r) => r.id));
  if (new Set(b.ids).size !== b.ids.length || b.ids.length !== have.size || !b.ids.every((i) => have.has(i))) throw new HttpError(422, "validation_error", "A lista precisa ter exatamente os seus provedores, sem repetir.");
  await c.env.DB.batch(b.ids.map((id, i) => c.env.DB.prepare("UPDATE ai_providers SET position = ? WHERE organization_id = ? AND id = ?").bind(i, org.id, id)));
  return c.json({ ok: true });
});

// Testa UM provedor (não consome a cota diária da organização; tem freio próprio).
aiProviderRoutes.post("/ai/providers/:id/test", async (c) => {
  const org = c.get("org");
  const user = c.get("user");
  requirePerm(org, "org.manage");
  const deps = c.get("deps");
  const nowMs = deps.now().getTime();
  rateLimit(`aitest:${user.id}`, 6, 60_000, nowMs);
  const secret = needSecret(c);
  const row = await find(c, org.id, c.req.param("id")!);
  const key = await open(row.api_key_enc, secret, aad(org.id, row.id));
  const now = isoNow(deps.now());
  if (!key) {
    await recordProviderResults(c, org.id, null, [{ id: row.id, error: "key_unreadable" }], now);
    return c.json({ ok: false, error: "key_unreadable" });
  }
  const p: OrgAiProvider = { id: row.id, kind: row.kind, label: row.label, model: row.model, baseUrl: row.base_url, apiKey: key };
  try {
    const res = await deps.ai.generate({ system: "Responda apenas com a palavra: ok", user: "ok", maxTokens: 8 }, c.env, [p], { only: true });
    await recordProviderResults(c, org.id, row.id, [], now);
    return c.json({ ok: true, provider: res.provider });
  } catch (e) {
    const fail = (e as { failures?: { id: string; error: string }[] }).failures?.find((f) => f.id === row.id)?.error ?? "error";
    await recordProviderResults(c, org.id, null, [{ id: row.id, error: fail }], now);
    return c.json({ ok: false, error: fail });
  }
});
