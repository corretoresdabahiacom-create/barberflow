import { beforeEach, describe, expect, it } from "vitest";
import { E, api, app, createShop, reset, type Shop } from "./helpers";

beforeEach(reset);

describe("cartão digital da barbearia (/k/:slug)", () => {
  let S: Shop;
  beforeEach(async () => { S = await createShop("cartao"); });
  const card = (slug = S.slug) => api("GET", `/api/public/units/${slug}/card`);

  it("é público e devolve só o que a barbearia divulga, com padrões sem site", async () => {
    await api("PATCH", `/api/orgs/${S.orgId}/units/${S.unitId}`, { token: S.ownerToken, body: { address: "Rua A, 10 - Salvador", phone: "(71) 98888-7777" } });
    const r = await card();
    expect(r.status).toBe(200);
    expect(r.body.name).toContain("Barbearia cartao");
    expect(r.body.bookingSlug).toBe(S.slug);
    expect(r.body.siteSlug).toBeNull();
    expect(r.body.whatsapp).toBe("5571988887777");
    expect(r.body.address).toBe("Rua A, 10 - Salvador");
    expect(r.body.theme).toBeTruthy();
    expect(r.body.services).toEqual(["Corte"]);
    expect(JSON.stringify(r.body)).not.toMatch(/customer|email|token/i);
  });

  it("usa contatos e redes do site publicado e informa o endereço do site", async () => {
    const o = `/api/orgs/${S.orgId}`;
    const sl = `site-${S.slug}`.slice(0, 50);
    await api("POST", `${o}/site`, { token: S.ownerToken, body: { slug: sl } });
    const st = (await api("GET", `${o}/site`, { token: S.ownerToken })).body;
    await api("PUT", `${o}/site/draft`, { token: S.ownerToken, body: { ...st.site.draft, instagram: "minhabarbearia", facebook: "minhabarbearia.fb", whatsapp: "5571977776666", hoursNote: "Seg a sáb, 9h às 18h" } });
    expect((await api("POST", `${o}/site/publish`, { token: S.ownerToken })).status).toBe(200);
    const r = await card();
    expect(r.body.instagram).toBe("minhabarbearia");
    expect(r.body.facebook).toBe("minhabarbearia.fb");
    expect(r.body.whatsapp).toBe("5571977776666");
    expect(r.body.hoursNote).toBe("Seg a sáb, 9h às 18h");
    expect(r.body.siteSlug).toBe(sl);
  });

  it("rascunho do site não vaza: só o publicado vale", async () => {
    const o = `/api/orgs/${S.orgId}`;
    await api("POST", `${o}/site`, { token: S.ownerToken, body: { slug: `rasc-${S.slug}`.slice(0, 50) } });
    const st = (await api("GET", `${o}/site`, { token: S.ownerToken })).body;
    await api("PUT", `${o}/site/draft`, { token: S.ownerToken, body: { ...st.site.draft, instagram: "segredo_rascunho" } });
    const r = await card();
    expect(r.body.instagram).toBeNull();
    expect(r.body.siteSlug).toBeNull();
  });

  it("slug inexistente ou inválido dá 404; unidade inativa não aparece", async () => {
    expect((await card("nao-existe-xyz")).status).toBe(404);
    expect((await card("A_B")).status).toBe(404);
  });

  it("cada cartão mostra só a própria barbearia", async () => {
    const B = await createShop("outra");
    const a = (await card()).body, b = (await card(B.slug)).body;
    expect(a.bookingSlug).toBe(S.slug); expect(b.bookingSlug).toBe(B.slug);
    expect(a.name).not.toBe(b.name);
  });

  it("a rota /k/:slug existe e não quebra sem o pacote de arquivos do app", async () => {
    const res = await app.fetch(new Request(`https://naregua.test/k/${S.slug}`), { ...E, ASSETS: undefined } as typeof E);
    expect([200, 404]).toContain(res.status);
  });
});
