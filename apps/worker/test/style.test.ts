import { beforeEach, describe, expect, it } from "vitest";
import { E, api, createShop, fakeAi, reset, signToken, uniq, type Shop } from "./helpers";
import { parseStyle, sniffImage } from "../src/domain/style";

beforeEach(reset);

/** JPEG mínimo (cabeçalho FF D8 FF) preenchido até ~2 KB; basta para a checagem de magic bytes. */
const jpegB64 = (): string => {
  const bytes = new Uint8Array(2048).fill(7);
  bytes.set([0xff, 0xd8, 0xff, 0xe0]);
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
};

const LOOK = JSON.stringify({
  faceShape: "oval",
  haircuts: [
    { name: "Degradê baixo", why: "Valoriza o formato do rosto", service: "corte" },
    { name: "Social", why: "Clássico", service: "Servico Inventado" },
    { name: "Textura", why: "Moderno", service: null },
  ],
  beard: "Barba curta alinhada",
  outfit: { title: "Casual elegante", pieces: ["Camisa polo", "Calça chino", "Tênis branco"], colors: ["azul marinho", "bege"] },
  tips: ["Use pomada fosca"],
  avoid: ["Franja pesada"],
});

describe("Monte seu visual (foto → corte/roupa/ocasião)", () => {
  let S: Shop;
  let tok: string;
  const path = () => `/api/me/units/${S.slug}/style`;
  const payload = (extra: Record<string, unknown> = {}) => ({ photo: jpegB64(), occasion: "casamento", vibe: "classico", consent: true, adult: true, ...extra });
  const post = (extra: Record<string, unknown> = {}, token = tok) => api("POST", path(), { token, body: payload(extra) });

  beforeEach(async () => {
    S = await createShop("sty");
    tok = await signToken({ uid: uniq("cli-"), email: "cliente@teste.com", verified: true });
    await api("PUT", `/api/orgs/${S.orgId}/ai/settings`, { token: S.ownerToken, body: { enabled: true, dailyQuota: 20, styleEnabled: true } });
    fakeAi.reply = LOOK;
  });

  it("GET informa disponibilidade; fica indisponível se o dono não ligou", async () => {
    expect((await api("GET", path(), { token: tok })).body.available).toBe(true);
    await api("PUT", `/api/orgs/${S.orgId}/ai/settings`, { token: S.ownerToken, body: { enabled: true, dailyQuota: 20, styleEnabled: false } });
    expect((await api("GET", path(), { token: tok })).body.available).toBe(false);
    expect((await post()).status).toBe(403);
  });

  it("gera o look, casa o serviço só com nomes reais e manda a imagem ao provedor sem gravá-la", async () => {
    const r = await post();
    expect(r.status).toBe(200);
    expect(r.body.look.haircuts[0]).toMatchObject({ name: "Degradê baixo", service: "Corte" });
    expect(r.body.look.haircuts[1].service).toBeNull();
    expect(fakeAi.calls[0]!.images).toBe(1);
    expect(fakeAi.calls[0]!.user).toContain("casamento");
    const dump = JSON.stringify(await E.DB.prepare("SELECT details FROM audit_logs WHERE organization_id = ? AND action = 'style.generated'").bind(S.orgId).all());
    expect(dump).toContain("consent");
    expect(dump).not.toContain(jpegB64().slice(0, 40));
    const u = await E.DB.prepare("SELECT feature, status FROM ai_usage WHERE organization_id = ?").bind(S.orgId).first<{ feature: string; status: string }>();
    expect(u).toMatchObject({ feature: "style_advice", status: "ok" });
  });

  it("exige login, e-mail verificado, consentimento, maioridade e imagem de verdade", async () => {
    expect((await api("POST", path(), { body: payload() })).status).toBe(401);
    const unverified = await signToken({ uid: uniq("nv-"), email: "nv@teste.com", verified: false });
    expect((await post({}, unverified)).status).toBe(403);
    expect((await post({ consent: false })).status).toBe(400);
    expect((await post({ adult: false })).status).toBe(400);
    expect((await post({ photo: btoa("x".repeat(3000)) })).status).toBe(400); // sem magic bytes de imagem
    expect((await post({ occasion: "x" })).status).toBe(400);
    expect(fakeAi.calls).toHaveLength(0);
  });

  it("falha do provedor devolve a cota; rosto não visto vira 422", async () => {
    fakeAi.fail = true;
    expect((await post()).status).toBe(503);
    expect((await E.DB.prepare("SELECT status FROM ai_usage WHERE organization_id = ?").bind(S.orgId).first<{ status: string }>())!.status).toBe("error");
    fakeAi.fail = false;
    fakeAi.reply = '{"error":"sem_rosto"}';
    const r = await post();
    expect(r.status).toBe(422);
    expect(r.body.error.code).toBe("no_face");
  });

  it("slug inexistente → 404", async () => {
    expect((await api("POST", "/api/me/units/nao-existe/style", { token: tok, body: payload() })).status).toBe(404);
  });
});

describe("domain/style", () => {
  it("sniffImage reconhece JPEG/PNG/WebP e recusa o resto", () => {
    expect(sniffImage(jpegB64())?.mime).toBe("image/jpeg");
    expect(sniffImage("%%%")).toBeNull();
    expect(sniffImage("QUJD")).toBeNull(); // pequeno demais
  });
  it("parseStyle higieniza links e rejeita saída sem cortes", () => {
    const r = parseStyle(JSON.stringify({ haircuts: [{ name: "Fade https://x.com", why: "ok" }], outfit: { title: "t", pieces: ["a"], colors: [] } }), []);
    expect(r).not.toBe(null);
    expect(JSON.stringify(r)).not.toContain("https://");
    expect(parseStyle("nada", [])).toBeNull();
    expect(parseStyle('{"haircuts":[],"outfit":{"pieces":[]}}', [])).toBeNull();
  });
});
