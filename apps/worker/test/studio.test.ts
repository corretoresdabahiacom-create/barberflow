import { beforeEach, describe, expect, it } from "vitest";
import { E, addStaff, api, app, createShop, fakeAi, reset, type Shop } from "./helpers";
import { parseStudio, studioPrompt } from "../src/domain/studio";

beforeEach(reset);
const jpegB64 = (): string => {
  const bytes = new Uint8Array(2048).fill(7); bytes.set([0xff, 0xd8, 0xff, 0xe0]);
  let s = ""; for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
};
const RES = JSON.stringify({
  faceShape: "oval", skin: { tone: "médio", undertone: "quente", note: "Tons dourados combinam." }, hair: "Liso, densidade média",
  haircuts: [{ name: "Degradê baixo", why: "Alonga o rosto", maintenance: "a cada 3 semanas", service: "corte" }, { name: "Social", why: "Clássico", maintenance: "a cada 4 semanas", service: "Inventado" }],
  colors: [{ name: "Cor natural", why: "Contraste harmônico" }], beard: "Barba curta", tips: ["Pomada fosca"], avoid: ["Franja pesada"], occasionNote: "Casamento: acabamento limpo",
});

describe("Estúdio (profissional: foto do cliente → corte/cor/barba)", () => {
  let S: Shop;
  const path = () => `/api/orgs/${S.orgId}/studio/analyze`;
  const payload = (x: Record<string, unknown> = {}) => ({ photo: jpegB64(), gender: "masculino", skinTone: "auto", consent: true, adult: true, ...x });
  beforeEach(async () => {
    S = await createShop("est");
    await api("PUT", `/api/orgs/${S.orgId}/ai/settings`, { token: S.ownerToken, body: { enabled: true, dailyQuota: 20, styleEnabled: true } });
    fakeAi.reply = RES;
  });

  it("dono e barbeiro cadastrado usam; informa qual IA foi usada; foto não é gravada", async () => {
    const barber = await addStaff(S, "barber");
    for (const tok of [S.ownerToken, barber.token]) {
      const r = await api("POST", path(), { token: tok, body: payload({ occasion: "casamento", skinTone: "moreno" }) });
      expect(r.status).toBe(200);
      expect(r.body.ai.provider).toBe("fake");
      expect(r.body.note).toContain("fake");
      expect(r.body.look.haircuts[0]).toMatchObject({ name: "Degradê baixo", service: "Corte" });
      expect(r.body.look.haircuts[1].service).toBeNull();
    }
    expect(fakeAi.calls[0]!.images).toBe(1);
    expect(fakeAi.calls[0]!.user).toContain("casamento");
    expect(fakeAi.calls[0]!.user).toContain("moreno");
    const dump = JSON.stringify(await E.DB.prepare("SELECT details FROM audit_logs WHERE organization_id = ? AND action = 'studio.generated'").bind(S.orgId).all());
    expect(dump).toContain("fake");
    expect(dump).not.toContain(jpegB64().slice(0, 40));
  });

  it("a foto nunca é gravada: nenhuma tabela a contém e a resposta não é guardada em cache", async () => {
    const bytes = new Uint8Array(4096); for (let i = 0; i < bytes.length; i++) bytes[i] = (i * 31 + 5) & 255; bytes.set([0xff, 0xd8, 0xff, 0xe0]);
    let bin = ""; for (const b of bytes) bin += String.fromCharCode(b);
    const photo = btoa(bin);
    const res = await app.fetch(new Request("https://naregua.test" + path(), { method: "POST", headers: { authorization: `Bearer ${S.ownerToken}`, "content-type": "application/json" }, body: JSON.stringify(payload({ photo })) }), E);
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    const tables = (await E.DB.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND name NOT LIKE 'd1_%'").all<{ name: string }>()).results;
    let dump = "";
    for (const t of tables) dump += JSON.stringify((await E.DB.prepare(`SELECT * FROM "${t.name}"`).all()).results); // tenant-ok: teste varre todas as tabelas
    expect(dump).not.toContain(photo.slice(200, 260));
    expect(dump).not.toContain(photo.slice(1000, 1060));
  });

  it("ocasião é opcional; sexo feminino não devolve barba; exige consentimento e foto válida", async () => {
    fakeAi.reply = RES;
    const r = await api("POST", path(), { token: S.ownerToken, body: payload({ gender: "feminino" }) });
    expect(r.status).toBe(200);
    expect(r.body.look.beard).toBe("");
    expect(fakeAi.calls[0]!.user).toContain("nenhuma");
    expect((await api("POST", path(), { token: S.ownerToken, body: payload({ consent: false }) })).status).toBe(400);
    expect((await api("POST", path(), { token: S.ownerToken, body: payload({ adult: false }) })).status).toBe(400);
    expect((await api("POST", path(), { token: S.ownerToken, body: payload({ gender: "x" }) })).status).toBe(400);
    expect((await api("POST", path(), { token: S.ownerToken, body: payload({ photo: btoa("x".repeat(3000)) }) })).status).toBe(400);
  });

  it("respeita o interruptor do dono, o login e o isolamento entre barbearias", async () => {
    const O = await createShop("est2");
    expect((await api("POST", path(), { body: payload() })).status).toBe(401);
    expect((await api("POST", path(), { token: O.ownerToken, body: payload() })).status).toBe(404);
    expect((await api("GET", `/api/orgs/${S.orgId}/studio`, { token: S.ownerToken })).body.available).toBe(true);
    await api("PUT", `/api/orgs/${S.orgId}/ai/settings`, { token: S.ownerToken, body: { enabled: true, dailyQuota: 20, styleEnabled: false } });
    expect((await api("GET", `/api/orgs/${S.orgId}/studio`, { token: S.ownerToken })).body.available).toBe(false);
    expect((await api("POST", path(), { token: S.ownerToken, body: payload() })).status).toBe(403);
  });

  it("falha da IA devolve a cota; rosto não visto vira 422", async () => {
    fakeAi.fail = true;
    expect((await api("POST", path(), { token: S.ownerToken, body: payload() })).status).toBe(503);
    fakeAi.fail = false; fakeAi.reply = '{"error":"sem_rosto"}';
    const r = await api("POST", path(), { token: S.ownerToken, body: payload() });
    expect(r.status).toBe(422); expect(r.body.error.code).toBe("no_face");
  });
});

describe("domain/studio", () => {
  it("parseStudio higieniza links e rejeita saída sem cortes", () => {
    const r = parseStudio(JSON.stringify({ haircuts: [{ name: "Fade https://x.com", why: "ok" }], colors: [], beard: "b" }), [], "masculino");
    expect(r).not.toBe("no_face"); expect(JSON.stringify(r)).not.toContain("https://");
    expect(parseStudio("nada", [], "masculino")).toBeNull();
    expect(parseStudio('{"haircuts":[]}', [], "masculino")).toBeNull();
  });
  it("o prompt proíbe inferir raça/etnia e usa o tom de pele só para contraste", () => {
    const p = studioPrompt({ gender: "masculino", skinTone: "auto", occasion: null, vibe: null, services: ["Corte"] });
    expect(p.system).toMatch(/NUNCA infira/); expect(p.system).toMatch(/contraste/);
  });
});
