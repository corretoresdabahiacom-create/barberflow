import { createAiClient } from "../src/lib/ai";
import { env } from "cloudflare:workers";
import { createApp } from "../src/app";
import { verifyIdTokenWith } from "../src/auth/firebase";
import type { AppDeps, Env } from "../src/env";
import { resetRateLimits } from "../src/lib/http";

const PROJECT = "naregua-test";
const KID = "test-key-1";

const b64u = (buf: ArrayBuffer | Uint8Array): string => {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const b64uJson = (o: unknown) => b64u(new TextEncoder().encode(JSON.stringify(o)));

const genPair = async (): Promise<CryptoKeyPair> =>
  (await crypto.subtle.generateKey(
    { name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
const keyPair = await genPair();
const publicJwk = (await crypto.subtle.exportKey("jwk", keyPair.publicKey)) as JsonWebKey;
// Segunda chave, desconhecida do verificador: simula token assinado por terceiro.
const rogue = await genPair();

/** Relógio controlável: sexta-feira 2026-11-06 15:00Z (12:00 em São Paulo). */
export const clock = { ms: Date.UTC(2026, 10, 6, 15, 0, 0) };

export interface TokenOpts {
  uid: string;
  email?: string | null;
  verified?: boolean;
  name?: string;
  iat?: number;
  exp?: number;
  aud?: string;
  iss?: string;
  rogue?: boolean;
  /** Momento do login (auth_time), em segundos; padrão = agora. */
  authTime?: number;
}

export async function signToken(o: TokenOpts): Promise<string> {
  const nowSec = Math.floor(clock.ms / 1000);
  const header = { alg: "RS256", kid: KID, typ: "JWT" };
  const payload = {
    iss: o.iss ?? `https://securetoken.google.com/${PROJECT}`,
    aud: o.aud ?? PROJECT,
    sub: o.uid,
    iat: o.iat ?? nowSec,
    exp: o.exp ?? nowSec + 3600,
    auth_time: o.authTime ?? nowSec,
    ...(o.email !== null ? { email: o.email ?? `${o.uid}@teste.local`, email_verified: o.verified ?? true } : {}),
    ...(o.name ? { name: o.name } : {}),
  };
  const data = `${b64uJson(header)}.${b64uJson(payload)}`;
  const sig = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    (o.rogue ? rogue.privateKey : keyPair.privateKey),
    new TextEncoder().encode(data),
  );
  return `${data}.${b64u(sig)}`;
}

/** Remetente falso controlável: registra envios e falha sob demanda. */
export const mailer = {
  enabled: true,
  sent: [] as { to: string; subject: string; body: string; unsubscribeUrl?: string | null }[],
  failWith: null as string | null,
};

/** Web Push falso: registra envios; `gone` simula assinatura expirada. */
export const pusher = {
  enabled: true,
  sent: [] as { endpoint: string; payload: string }[],
  goneEndpoints: new Set<string>(),
  failWith: null as string | null,
};

/** IA falsa: registra os prompts recebidos (para provar que não há dados pessoais) e falha sob demanda. */
export const fakeAi = {
  providers: ["fake"] as string[],
  calls: [] as { system: string; user: string; images?: number }[],
  reply: '{"subject":"Volte para a régua, {{nome}}","body":"Olá {{nome}}, sentimos sua falta!"}',
  fail: false,
  hold: null as Promise<void> | null,
  /** Se definido, usa o cliente de IA REAL (cadeia com fallback) com este `fetch` falso. */
  realFetch: null as ((url: string, init: RequestInit) => Promise<Response>) | null,
};

/** Troca de senha simulada (uid do Firebase → instante em ms): o que o Google informaria no login. */
export const passwordChange = new Map<string, number>();
/** Cabeçalho da confirmação de identidade (senha digitada agora) para ações sensíveis. */
export const reauthFor = async (uid: string, email?: string): Promise<Record<string, string>> => ({ "x-reauth-token": await signToken({ uid, ...(email ? { email } : {}) }) });

export const testDeps: AppDeps = {
  passwordChangedAt: async (token) => passwordChange.get(JSON.parse(atob(token.split(".")[1]!.replace(/-/g, "+").replace(/_/g, "/"))).sub as string) ?? null,
  ai: {
    available: (env, extra) => (fakeAi.realFetch ? createAiClient(fakeAi.realFetch).available(env, extra) : fakeAi.providers),
    generate: async (req, env, extra, opts) => {
      if (fakeAi.realFetch) return createAiClient(fakeAi.realFetch).generate(req, env, extra, opts);
      fakeAi.calls.push({ system: req.system, user: req.user, images: req.images?.length ?? 0 });
      if (fakeAi.hold) await fakeAi.hold;
      if (fakeAi.fail) throw new Error("ai_unavailable");
      return { text: fakeAi.reply, provider: "fake" };
    },
  },
  // MESMO código de verificação de produção; só a fonte das chaves públicas muda.
  verifyToken: async (token) =>
    verifyIdTokenWith(token, PROJECT, async (kid) => (kid === KID ? publicJwk : null), Math.floor(clock.ms / 1000)),
  verifyTurnstile: async (token) => token === "turnstile-ok",
  now: () => new Date(clock.ms),
  push: {
    enabled: () => pusher.enabled,
    send: async (sub, payload) => {
      if (pusher.failWith) throw new Error(pusher.failWith);
      if (pusher.goneEndpoints.has(sub.endpoint)) return "gone";
      pusher.sent.push({ endpoint: sub.endpoint, payload });
      return "ok";
    },
  },
  email: {
    enabled: () => mailer.enabled,
    send: async (m) => {
      if (mailer.failWith) throw new Error(mailer.failWith);
      mailer.sent.push(m);
    },
  },
};

export const app = createApp(testDeps);
export const E = env as unknown as Env;

export function reset(): void {
  resetRateLimits();
  passwordChange.clear();
  mailer.enabled = true;
  mailer.sent = [];
  mailer.failWith = null;
  pusher.enabled = true;
  pusher.sent = [];
  pusher.goneEndpoints = new Set();
  pusher.failWith = null;
  fakeAi.providers = ["fake"];
  fakeAi.calls = [];
  fakeAi.reply = '{"subject":"Volte para a régua, {{nome}}","body":"Olá {{nome}}, sentimos sua falta!"}';
  fakeAi.fail = false;
  fakeAi.hold = null;
  fakeAi.realFetch = null;
  clock.ms = Date.UTC(2026, 10, 6, 15, 0, 0);
}

export interface Res<T = any> {
  status: number;
  body: T;
}

export async function api<T = any>(
  method: string,
  path: string,
  opts: { token?: string; body?: unknown; headers?: Record<string, string> } = {},
): Promise<Res<T>> {
  const headers: Record<string, string> = { ...(opts.headers ?? {}) };
  // "cookie:<valor>" = sessão do app em cookie (com a origem do próprio app, como faz o navegador)
  if (opts.token?.startsWith("cookie:")) {
    headers.cookie = `__Host-nr_sid=${opts.token.slice(7)}`;
    if (!headers.origin) headers.origin = "https://naregua.test";
  } else if (opts.token) headers.authorization = `Bearer ${opts.token}`;
  if (opts.body !== undefined) headers["content-type"] = "application/json";
  const res = await app.fetch(
    new Request(`https://naregua.test${path}`, { method, headers, body: opts.body === undefined ? undefined : JSON.stringify(opts.body) }),
    E,
  );
  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }
  return { status: res.status, body: body as T };
}

let counter = 0;
export const uniq = (p: string): string => `${p}${Date.now().toString(36)}${(counter++).toString(36)}`;

export interface Shop {
  ownerToken: string;
  ownerUid: string;
  orgId: string;
  unitId: string;
  slug: string;
  serviceId: string;
  proId: string;
}

/** Cria dono + organização + unidade + serviço (R$ 50, 30 min) + profissional com agenda seg-sáb 09:00–18:00. */
export async function createShop(label = "loja", opts: { plan?: string | null } = {}): Promise<Shop> {
  const ownerUid = uniq(`own-${label}-`);
  const ownerToken = await signToken({ uid: ownerUid });
  const slug = uniq(`${label}-`).toLowerCase().replace(/[^a-z0-9-]/g, "");
  const org = await api("POST", "/api/orgs", { token: ownerToken, body: { name: `Barbearia ${label}`, unit: { name: "Matriz", slug } } });
  if (org.status !== 201) throw new Error(`createShop org: ${org.status} ${JSON.stringify(org.body)}`);
  const orgId: string = org.body.organizationId;
  const unitId: string = org.body.unitId;
  // Por padrão a loja de teste usa o Premium (evita bloqueios de limite em testes que não tratam de plano); `plan: null` = sem assinatura (Básico).
  const plan = opts.plan === undefined ? "premium" : opts.plan;
  if (plan) await E.DB.prepare("INSERT INTO org_subscriptions (organization_id, plan_id, status, valid_until, note, updated_by_user_id, updated_at) VALUES (?, ?, 'active', NULL, NULL, NULL, '2026-11-06T15:00:00Z')").bind(orgId, plan).run();
  const svc = await api("POST", `/api/orgs/${orgId}/services`, { token: ownerToken, body: { name: "Corte", priceCents: 5000, durationMin: 30 } });
  const pro = await api("POST", `/api/orgs/${orgId}/professionals`, { token: ownerToken, body: { name: "João", unitIds: [unitId] } });
  const serviceId: string = svc.body.id;
  const proId: string = pro.body.id;
  await api("PUT", `/api/orgs/${orgId}/professionals/${proId}/services`, { token: ownerToken, body: { services: [{ serviceId }] } });
  const days = [1, 2, 3, 4, 5, 6].map((weekday) => ({ weekday, startMin: 540, endMin: 1080 }));
  const sch = await api("PUT", `/api/orgs/${orgId}/professionals/${proId}/schedules`, { token: ownerToken, body: { unitId, days } });
  if (sch.status !== 200) throw new Error(`createShop schedule: ${sch.status} ${JSON.stringify(sch.body)}`);
  return { ownerToken, ownerUid, orgId, unitId, slug, serviceId, proId };
}

/** 2026-11-10 (terça) às HH:MM em São Paulo (UTC-3) → ISO UTC. */
export const tue = (hh: number, mm = 0): string => new Date(Date.UTC(2026, 10, 10, hh + 3, mm)).toISOString();

export interface Staff {
  token: string;
  uid: string;
  email: string;
  membershipId: string;
}

/** Cria usuário (login) e o vincula à unidade com o papel dado, via API do dono. */
export async function addStaff(shop: Shop, role: "unit_admin" | "manager" | "barber", opts: { unitId?: string; canReceivePayments?: boolean } = {}): Promise<Staff> {
  const uid = uniq(`${role}-`);
  const email = `${uid}@teste.local`;
  const token = await signToken({ uid, email });
  await api("GET", "/api/me", { token }); // cria o usuário local
  const r = await api("POST", `/api/orgs/${shop.orgId}/members`, {
    token: shop.ownerToken,
    body: { email, role, unitId: opts.unitId ?? shop.unitId, canReceivePayments: opts.canReceivePayments },
  });
  if (r.status !== 201) throw new Error(`addStaff ${role}: ${r.status} ${JSON.stringify(r.body)}`);
  return { token, uid, email, membershipId: r.body.id };
}

export async function adminBook(shop: Shop, startsAt: string, extra: Record<string, unknown> = {}, token = shop.ownerToken, phone = "71988887777") {
  return api("POST", `/api/orgs/${shop.orgId}/appointments`, {
    token,
    body: {
      unitId: shop.unitId, professionalId: shop.proId, serviceIds: [shop.serviceId], startsAt,
      customer: { name: "Cliente Teste", phone }, ...extra,
    },
  });
}

/** Move o relógio para depois do início do atendimento, renova o token do dono e conclui (confirma antes, se preciso). */
export async function completeAppt(shop: Shop, apptId: string): Promise<Res> {
  const row = await E.DB.prepare("SELECT starts_at FROM appointments WHERE id = ?").bind(apptId).first<{ starts_at: string }>();
  clock.ms = Date.parse(row!.starts_at) + 60 * 60_000;
  shop.ownerToken = await signToken({ uid: shop.ownerUid });
  await api("POST", `/api/orgs/${shop.orgId}/appointments/${apptId}/confirm`, { token: shop.ownerToken });
  return api("POST", `/api/orgs/${shop.orgId}/appointments/${apptId}/complete`, { token: shop.ownerToken });
}

export const apptCustomerId = async (apptId: string): Promise<string> =>
  (await E.DB.prepare("SELECT customer_id AS c FROM appointments WHERE id = ?").bind(apptId).first<{ c: string }>())!.c;

/** Cliente com login (e-mail verificado) vinculado ao cadastro criado por um agendamento administrativo. */
export async function bookedCustomer(shop: Shop, opts: { hour?: number; phone?: string; name?: string } = {}) {
  const uid = uniq("cli-");
  const email = `${uid}@teste.local`;
  const token = await signToken({ uid, email });
  const appt = await adminBook(shop, tue(opts.hour ?? 10), { customer: { name: opts.name ?? "Cliente Chat", phone: opts.phone ?? "71955554444", email } });
  if (appt.status !== 201) throw new Error(`bookedCustomer: ${appt.status} ${JSON.stringify(appt.body)}`);
  await api("GET", "/api/me", { token }); // vincula por e-mail verificado
  return { token, uid, email, apptId: appt.body.appointment.id as string, customerId: await apptCustomerId(appt.body.appointment.id) };
}

/** Troca um ID token por uma sessão em cookie (como o app faz depois do login). Devolve "cookie:<valor>" para usar em `api()`. */
export async function sessionFor(idToken: string, opts: { ua?: string; code?: () => Promise<string> } = {}): Promise<{ token: string; mfaRequired: boolean; status: number }> {
  const res = await app.fetch(new Request("https://naregua.test/api/auth/session", { method: "POST", headers: { authorization: `Bearer ${idToken}`, origin: "https://naregua.test", "user-agent": opts.ua ?? "Mozilla/5.0 (Linux; Android 14) Chrome/130.0" } }), E);
  const set = res.headers.get("set-cookie") ?? "";
  const body = (await res.json().catch(() => ({}))) as { mfaRequired?: boolean };
  const v = /__Host-nr_sid=([^;]+)/.exec(set)?.[1] ?? "";
  const token = `cookie:${v}`;
  if (body.mfaRequired && opts.code) {
    const r = await api("POST", "/api/auth/mfa", { token, body: { code: await opts.code() } });
    if (r.status !== 200) throw new Error(`sessionFor mfa: ${r.status} ${JSON.stringify(r.body)}`);
    return { token, mfaRequired: false, status: res.status };
  }
  return { token, mfaRequired: !!body.mfaRequired, status: res.status };
}

/** Código TOTP atual do usuário (o teste lê o segredo cifrado no banco com o mesmo segredo do servidor). */
export async function currentTotp(userId: string, step = 0): Promise<string> {
  const { open } = await import("../src/lib/secretbox");
  const { totpAt, stepAt } = await import("../src/lib/totp");
  const row = await E.DB.prepare("SELECT secret_sealed FROM user_mfa WHERE user_id = ?").bind(userId).first<{ secret_sealed: string }>();
  const plain = await open(row!.secret_sealed, (E as unknown as { AI_KEY_SECRET: string }).AI_KEY_SECRET, `mfa:${userId}`);
  return totpAt(plain!, stepAt(clock.ms) + step);
}

/** Ativa a 2FA para a sessão dada (cadastro completo pelo app). Devolve os códigos de recuperação. */
export async function enableMfa(token: string): Promise<string[]> {
  const who = (await api("GET", "/api/me", { token })).body.user as { id: string; email: string };
  const { uid } = (await E.DB.prepare("SELECT firebase_uid AS uid FROM users WHERE id = ?").bind(who.id).first<{ uid: string }>())!;
  const setup = await api("POST", "/api/me/mfa/setup", { token, headers: await reauthFor(uid, who.email) });
  if (setup.status !== 200) throw new Error(`enableMfa setup: ${setup.status} ${JSON.stringify(setup.body)}`);
  const { totpAt, stepAt } = await import("../src/lib/totp");
  const r = await api("POST", "/api/me/mfa/enable", { token, body: { code: await totpAt(setup.body.secret, stepAt(clock.ms)) } });
  if (r.status !== 200) throw new Error(`enableMfa: ${r.status} ${JSON.stringify(r.body)}`);
  return r.body.recoveryCodes;
}

let platformCookie: string | null = null;
/**
 * Administrador da plataforma: e-mail verificado listado em PLATFORM_ADMIN_EMAILS (wrangler.test.jsonc).
 * O painel exige 2FA: devolve uma sessão em cookie com a 2FA ativa e provada (reaproveitada enquanto for válida).
 */
export async function platformToken(who: { uid: string; email: string } = { uid: "plat-admin", email: "dona@plataforma.test" }): Promise<string> {
  const main = who.uid === "plat-admin";
  if (main && platformCookie && (await api("GET", "/api/platform/security-status", { token: platformCookie })).status === 200) return platformCookie;
  const id = await signToken({ uid: who.uid, email: who.email, verified: true });
  const s = await sessionFor(id);
  if (s.mfaRequired) {
    const uid = (await E.DB.prepare("SELECT id FROM users WHERE firebase_uid = ?").bind(who.uid).first<{ id: string }>())!.id;
    // passo seguinte ao último usado (o relógio de teste é fixo)
    const last = (await E.DB.prepare("SELECT last_step FROM user_mfa WHERE user_id = ?").bind(uid).first<{ last_step: number }>())!.last_step;
    const { stepAt } = await import("../src/lib/totp");
    const r = await api("POST", "/api/auth/mfa", { token: s.token, body: { code: await currentTotp(uid, last - stepAt(clock.ms) + 1) } });
    if (r.status !== 200) throw new Error(`platformToken mfa: ${r.status} ${JSON.stringify(r.body)}`);
  } else {
    await enableMfa(s.token);
  }
  if (main) platformCookie = s.token;
  return s.token;
}

/** Põe a organização num plano com rede/franquia (nenhum plano comercial inclui rede; o plano de teste é criado pela plataforma). */
export async function giveNetworkPlan(orgId: string): Promise<void> {
  const token = await platformToken();
  await api("POST", "/api/platform/plans", { token, body: { id: "rede-teste", name: "Rede (teste)", priceCents: 0, maxUnits: null, maxProfessionals: null, aiDailyQuota: 200, allowNetwork: true, active: true, sort: 99 } }); // 409 se já existe: ok
  const r = await api("PUT", `/api/platform/orgs/${orgId}/subscription`, { token, body: { planId: "rede-teste", status: "active", validUntil: null, note: null } });
  if (r.status !== 200) throw new Error(`giveNetworkPlan: ${r.status} ${JSON.stringify(r.body)}`);
}
