import { beforeEach, describe, expect, it, vi } from "vitest";
import { open, seal } from "../src/lib/secretbox";
import { E, addStaff, api, createShop, fakeAi, reset, type Shop } from "./helpers";

beforeEach(reset);

const SECRET = "chave-de-teste-ia-0123456789-abcdefghijklmnop";
const KEY_A = "gsk_AAAA1111bbbb2222cccc3333";
const KEY_B = "AIzaBBBB4444dddd5555eeee6666";

const jsonRes = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
const openAiOk = (t: string) => jsonRes({ choices: [{ message: { content: t } }] });
const geminiOk = (t: string) => jsonRes({ candidates: [{ content: { parts: [{ text: t }] } }] });

describe("secretbox (AES-GCM)", () => {
  it("cifra e decifra; texto cifrado não contém a chave; aad e segredo errados não abrem", async () => {
    const sealed = await seal(KEY_A, SECRET, "org1:prov1");
    expect(sealed.startsWith("v1.")).toBe(true);
    expect(sealed).not.toContain(KEY_A);
    expect(await open(sealed, SECRET, "org1:prov1")).toBe(KEY_A);
    expect(await open(sealed, SECRET, "org2:prov1")).toBeNull(); // outra organização
    expect(await open(sealed, SECRET, "org1:prov2")).toBeNull(); // outro registro
    expect(await open(sealed, SECRET + "x", "org1:prov1")).toBeNull();
    expect(await open("lixo", SECRET, "org1:prov1")).toBeNull();
    expect(await seal(KEY_A, SECRET, "a")).not.toBe(await seal(KEY_A, SECRET, "a")); // IV aleatório
  });
});

describe("provedores de IA da organização", () => {
  let S: Shop;
  let o: string;
  beforeEach(async () => {
    S = await createShop("ia2");
    o = `/api/orgs/${S.orgId}`;
    await api("PUT", `${o}/ai/settings`, { token: S.ownerToken, body: { enabled: true, dailyQuota: 20 } });
  });
  const add = (body: Record<string, unknown>, token = S.ownerToken, path = o) => api("POST", `${path}/ai/providers`, { token, body });
  const groq = (extra: Record<string, unknown> = {}) => add({ kind: "groq", label: "Groq 1", apiKey: KEY_A, ...extra });
  const gemini = (extra: Record<string, unknown> = {}) => add({ kind: "gemini", label: "Gemini 1", apiKey: KEY_B, ...extra });
  const desc = () => api("POST", `${o}/ai/service-description`, { token: S.ownerToken, body: { serviceName: "Barba" } });

  it("cadastra, lista sem expor a chave e guarda cifrado no banco", async () => {
    const r = await groq();
    expect(r.status).toBe(201);
    const list = await api("GET", `${o}/ai/providers`, { token: S.ownerToken });
    expect(list.body.canStoreKeys).toBe(true);
    expect(list.body.providers).toHaveLength(1);
    expect(list.body.providers[0]).toMatchObject({ kind: "groq", label: "Groq 1", model: "llama-3.3-70b-versatile", keyHint: "3333", enabled: true });
    expect(JSON.stringify(list.body)).not.toContain(KEY_A);
    const row = await E.DB.prepare("SELECT api_key_enc, key_hint FROM ai_providers WHERE organization_id = ?").bind(S.orgId).first<{ api_key_enc: string; key_hint: string }>();
    expect(row!.api_key_enc).not.toContain(KEY_A);
    expect(row!.api_key_enc.startsWith("v1.")).toBe(true);
    const audit = await E.DB.prepare("SELECT details FROM audit_logs WHERE organization_id = ? AND action = 'ai.provider_added'").bind(S.orgId).first<{ details: string }>();
    expect(audit).toBeTruthy();
    expect(audit!.details).not.toContain(KEY_A);
    fakeAi.realFetch = async () => openAiOk("x");
    const info = await api("GET", `${o}/ai`, { token: S.ownerToken });
    expect(info.body.providers).toContain("Groq 1");
  });

  it("sem AI_KEY_SECRET no servidor, recusa guardar chaves (409)", async () => {
    const saved = (E as { AI_KEY_SECRET?: string }).AI_KEY_SECRET;
    (E as { AI_KEY_SECRET?: string }).AI_KEY_SECRET = undefined;
    try {
      const r = await groq();
      expect(r.status).toBe(409);
      expect(r.body.error.code).toBe("ai_key_secret_missing");
      expect((await api("GET", `${o}/ai/providers`, { token: S.ownerToken })).body.canStoreKeys).toBe(false);
    } finally {
      (E as { AI_KEY_SECRET?: string }).AI_KEY_SECRET = saved;
    }
  });

  it("só o proprietário gerencia provedores", async () => {
    const id = (await groq()).body.id as string;
    for (const role of ["unit_admin", "manager", "barber"] as const) {
      const u = await addStaff(S, role);
      expect((await api("GET", `${o}/ai/providers`, { token: u.token })).status).toBe(403);
      expect((await groq({}) && await add({ kind: "groq", label: "X1", apiKey: KEY_A }, u.token)).status).toBe(403);
      expect((await api("PATCH", `${o}/ai/providers/${id}`, { token: u.token, body: { enabled: false } })).status).toBe(403);
      expect((await api("DELETE", `${o}/ai/providers/${id}`, { token: u.token })).status).toBe(403);
      expect((await api("POST", `${o}/ai/providers/${id}/test`, { token: u.token })).status).toBe(403);
    }
  });

  it("valida o endereço (SSRF): só https público; aceita provedor compatível legítimo", async () => {
    const compat = (baseUrl?: string, extra: Record<string, unknown> = {}) => add({ kind: "openai_compatible", label: "Outro", model: "mistral-small-latest", apiKey: KEY_A, baseUrl, ...extra });
    for (const bad of ["http://api.mistral.ai/v1", "https://127.0.0.1/v1", "https://10.0.0.5/v1", "https://localhost/v1", "https://api.mistral.ai:8443/v1", "https://user:pass@api.mistral.ai/v1", "https://servico.internal/v1", "https://[::1]/v1", "https://api.mistral.ai/v1?x=1", "nao-e-url", "https://intranet/v1"]) {
      expect((await compat(bad)).status, bad).toBe(422);
    }
    expect((await compat(undefined)).status).toBe(422);
    expect((await compat("https://api.mistral.ai/v1/")).status).toBe(201);
    const row = await E.DB.prepare("SELECT base_url FROM ai_providers WHERE organization_id = ?").bind(S.orgId).first<{ base_url: string }>();
    expect(row!.base_url).toBe("https://api.mistral.ai/v1");
    expect((await groq({ baseUrl: "https://api.mistral.ai/v1" })).status).toBe(422); // endereço só para 'compatível'
    expect((await add({ kind: "xai", label: "Grok", apiKey: KEY_A })).status).toBe(422); // xAI exige modelo
    expect((await groq({ apiKey: "curta" })).status).toBe(400);
    expect((await groq({ apiKey: "tem espaco na chave" })).status).toBe(400);
    expect((await groq({ model: "modelo com espaço" })).status).toBe(400);
  });

  it("FALLBACK: se o primeiro falha, o segundo assume; status por provedor e ordem editável", async () => {
    const a = (await groq()).body.id as string;
    const b = (await gemini()).body.id as string;
    const calls: { url: string; auth: string | null; gkey: string | null }[] = [];
    fakeAi.realFetch = async (url, init) => {
      const h = new Headers(init.headers);
      calls.push({ url, auth: h.get("authorization"), gkey: h.get("x-goog-api-key") });
      return url.includes("groq.com") ? new Response("erro", { status: 500 }) : geminiOk("Barba na navalha com toalha quente.");
    };
    const r = await desc();
    expect(r.status).toBe(200);
    expect(r.body.description).toContain("navalha");
    expect(calls.map((c) => new URL(c.url).hostname)).toEqual(["api.groq.com", "generativelanguage.googleapis.com"]);
    expect(calls[0]!.auth).toBe(`Bearer ${KEY_A}`);
    expect(calls[1]!.gkey).toBe(KEY_B);
    const st = async (id: string) => (await E.DB.prepare("SELECT last_status FROM ai_providers WHERE id = ?").bind(id).first<{ last_status: string }>())!.last_status;
    expect(await st(a)).toBe("http_500");
    expect(await st(b)).toBe("ok");
    const usage = await E.DB.prepare("SELECT provider, status FROM ai_usage WHERE organization_id = ?").bind(S.orgId).first<{ provider: string; status: string }>();
    expect(usage).toEqual({ provider: "Gemini 1", status: "ok" });

    // inverte a ordem: o Gemini passa a ser o primeiro e o Groq nem é chamado
    expect((await api("PUT", `${o}/ai/providers/order`, { token: S.ownerToken, body: { ids: [b, a] } })).status).toBe(200);
    calls.length = 0;
    expect((await desc()).status).toBe(200);
    expect(calls.map((c) => new URL(c.url).hostname)).toEqual(["generativelanguage.googleapis.com"]);
  });

  it("provedor desativado é ignorado; qualquer quantidade em cadeia; todos falhando → 503 e a cota volta", async () => {
    const ids: string[] = [];
    for (let i = 0; i < 4; i++) ids.push((await add({ kind: "openai_compatible", label: `Provedor ${i + 1}`, model: "m-" + i, baseUrl: `https://api${i + 1}.exemplo.com/v1`, apiKey: KEY_A + i })).body.id as string);
    await api("PATCH", `${o}/ai/providers/${ids[0]}`, { token: S.ownerToken, body: { enabled: false } });
    const hosts: string[] = [];
    fakeAi.realFetch = async (url) => {
      hosts.push(new URL(url).hostname);
      return hosts.length < 3 ? new Response("x", { status: 429 }) : openAiOk("Corte clássico com acabamento na régua.");
    };
    const r = await desc();
    expect(r.status).toBe(200);
    expect(hosts).toEqual(["api2.exemplo.com", "api3.exemplo.com", "api4.exemplo.com"]); // o desativado (api1) não entra
    expect(new URL("https://x.com").hostname).toBe("x.com");

    hosts.length = 0;
    fakeAi.realFetch = async (url) => { hosts.push(url); return new Response("x", { status: 503 }); };
    const f = await desc();
    expect(f.status).toBe(503);
    expect(hosts).toHaveLength(3);
    const counted = await E.DB.prepare("SELECT COUNT(*) AS n FROM ai_usage WHERE organization_id = ? AND status IN ('reserved','ok')").bind(S.orgId).first<{ n: number }>();
    expect(counted!.n).toBe(1); // só a chamada que deu certo conta
  });

  it("chaves nunca vão para logs; trocar a chave passa a valer e atualiza a dica", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    try {
      const id = (await groq()).body.id as string;
      fakeAi.realFetch = async () => new Response("segredo " + KEY_A, { status: 401 });
      expect((await desc()).status).toBe(503);
      expect(JSON.stringify(spy.mock.calls)).not.toContain(KEY_A);
      const NEW = "gsk_NOVA9999zzzz8888yyyy7777";
      expect((await api("PATCH", `${o}/ai/providers/${id}`, { token: S.ownerToken, body: { apiKey: NEW } })).status).toBe(200);
      const seen: (string | null)[] = [];
      fakeAi.realFetch = async (_u, init) => { seen.push(new Headers(init.headers).get("authorization")); return openAiOk("Texto ok para o serviço."); };
      expect((await desc()).status).toBe(200);
      expect(seen).toEqual([`Bearer ${NEW}`]);
      const l = await api("GET", `${o}/ai/providers`, { token: S.ownerToken });
      expect(l.body.providers[0].keyHint).toBe("7777");
      expect(JSON.stringify(l.body)).not.toContain(NEW);
    } finally {
      spy.mockRestore();
    }
  });

  it("teste de um provedor: mostra ok/erro e NÃO consome a cota diária", async () => {
    const id = (await groq()).body.id as string;
    fakeAi.realFetch = async () => new Response("no", { status: 401 });
    const bad = await api("POST", `${o}/ai/providers/${id}/test`, { token: S.ownerToken });
    expect(bad.body).toEqual({ ok: false, error: "http_401" });
    fakeAi.realFetch = async () => openAiOk("ok");
    const good = await api("POST", `${o}/ai/providers/${id}/test`, { token: S.ownerToken });
    expect(good.body.ok).toBe(true);
    const used = await E.DB.prepare("SELECT COUNT(*) AS n FROM ai_usage WHERE organization_id = ?").bind(S.orgId).first<{ n: number }>();
    expect(used!.n).toBe(0);
    const row = await E.DB.prepare("SELECT last_status FROM ai_providers WHERE id = ?").bind(id).first<{ last_status: string }>();
    expect(row!.last_status).toBe("ok");
  });

  it("isolamento: outra organização não vê, altera, remove, testa nem reordena", async () => {
    const id = (await groq()).body.id as string;
    const B = await createShop("ia3");
    const ob = `/api/orgs/${B.orgId}`;
    expect((await api("GET", `${ob}/ai/providers`, { token: B.ownerToken })).body.providers).toEqual([]);
    expect((await api("PATCH", `${ob}/ai/providers/${id}`, { token: B.ownerToken, body: { enabled: false } })).status).toBe(404);
    expect((await api("DELETE", `${ob}/ai/providers/${id}`, { token: B.ownerToken })).status).toBe(404);
    expect((await api("POST", `${ob}/ai/providers/${id}/test`, { token: B.ownerToken })).status).toBe(404);
    expect((await add({ kind: "groq", label: "B1", apiKey: KEY_B }, B.ownerToken, ob)).status).toBe(201);
    expect((await api("PUT", `${ob}/ai/providers/order`, { token: B.ownerToken, body: { ids: [id] } })).status).toBe(422);
    // dono da A tentando usar o caminho da B
    expect((await api("GET", `${ob}/ai/providers`, { token: S.ownerToken })).status).toBe(404);
    const still = await E.DB.prepare("SELECT enabled FROM ai_providers WHERE id = ?").bind(id).first<{ enabled: number }>();
    expect(still!.enabled).toBe(1);
    // a chave de A não decifra no contexto de B (aad inclui a organização)
    const enc = (await E.DB.prepare("SELECT api_key_enc FROM ai_providers WHERE id = ?").bind(id).first<{ api_key_enc: string }>())!.api_key_enc;
    expect(await open(enc, SECRET, `${B.orgId}:${id}`)).toBeNull();
  });

  it("limite de 20 provedores por organização; remover libera vaga; remoção vai para auditoria", async () => {
    let last = "";
    for (let i = 0; i < 20; i++) last = (await add({ kind: "groq", label: `Groq ${i + 10}`, apiKey: KEY_A + i })).body.id as string;
    const over = await add({ kind: "groq", label: "Groq 99", apiKey: KEY_A });
    expect(over.status).toBe(409);
    expect(over.body.error.code).toBe("limit_reached");
    expect((await api("DELETE", `${o}/ai/providers/${last}`, { token: S.ownerToken })).status).toBe(200);
    expect((await add({ kind: "groq", label: "Groq 98", apiKey: KEY_A })).status).toBe(201);
    const a = await E.DB.prepare("SELECT 1 AS x FROM audit_logs WHERE organization_id = ? AND action = 'ai.provider_removed'").bind(S.orgId).first();
    expect(a).toBeTruthy();
  });

  it("sem nenhum provedor (da organização ou do servidor) responde 409 ai_not_configured", async () => {
    fakeAi.realFetch = async () => openAiOk("nunca chamado");
    const r = await desc();
    expect(r.status).toBe(409);
    expect(r.body.error.code).toBe("ai_not_configured");
  });
});
