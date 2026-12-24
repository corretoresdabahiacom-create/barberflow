import { beforeEach, describe, expect, it } from "vitest";
import { THEME_IDS } from "@naregua/shared";
import { E, addStaff, api, app, createShop, reset, type Shop } from "./helpers";

beforeEach(reset);
// JPEG mínimo válido para o teste (só o cabeçalho importa para a verificação de assinatura)
const JPG = "/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAAIAAgDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAAABQIHAAAAAAAAAAAAAAAAAQIFEQMTBAYUISIygf/EABUBAQEAAAAAAAAAAAAAAAAAAAQH/8QAIBEAAgICAgIDAAAAAAAAAAAAAQIDIQQRIjEABRQyQv/aAAwDAQACEQMRAD8Amm3C5iZHeoyuytMytEX6MU1xdSak8kyruZHsZ+EAAJbgYkfsIVmkokD61slQxJ7vZN+NibMyJJG+QVsfiI2VVieUbasniulA6UXv/9k="; // JPEG 8×8 de verdade, gerado pelo canvas do Chrome

describe("aparência (6 layouts) por barbearia", () => {
  it("persiste o layout, devolve na página pública, restaura o padrão e preserva logo/slogan", async () => {
    const S = await createShop("tema");
    const o = `/api/orgs/${S.orgId}`;
    expect((await api("GET", `${o}/branding`, { token: S.ownerToken })).body.theme).toBe("premium-dark");
    for (const t of [...THEME_IDS].reverse()) {
      expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { theme: t } })).status).toBe(200);
      expect((await api("GET", `/api/public/units/${S.slug}`)).body.branding.theme).toBe(t);
    }
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { theme: "neon" } })).status).toBe(400);
    await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { tagline: "Minha frase" } });
    await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { theme: "modern-blue", custom: { primary: "#ff7a00", cards: "solid", buttons: "pill" } } });
    const b = (await api("GET", `${o}/branding`, { token: S.ownerToken })).body;
    expect(b).toMatchObject({ theme: "modern-blue", tagline: "Minha frase", custom: { primary: "#ff7a00", cards: "solid", buttons: "pill" } });
    await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { theme: "premium-dark", custom: null } });
    expect((await api("GET", `${o}/branding`, { token: S.ownerToken })).body).toMatchObject({ theme: "premium-dark", custom: null, tagline: "Minha frase" });
  });

  it("recusa cor sem contraste com o fundo e valores fora do limite", async () => {
    const S = await createShop("contr");
    const o = `/api/orgs/${S.orgId}`;
    const low = await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { theme: "premium-dark", custom: { primary: "#15120f" } } });
    expect(low.status).toBe(400);
    expect(low.body.error.code).toBe("low_contrast");
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { custom: { primary: "vermelho" } } })).status).toBe(400);
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { custom: { cards: "neon" } } })).status).toBe(400);
  });

  it("isolamento e permissão: equipe não altera; outra barbearia não vê nem altera", async () => {
    const A = await createShop("ta");
    const B = await createShop("tb");
    await api("PUT", `/api/orgs/${A.orgId}/branding`, { token: A.ownerToken, body: { theme: "black-red" } });
    const m = await addStaff(A, "manager");
    expect((await api("PUT", `/api/orgs/${A.orgId}/branding`, { token: m.token, body: { theme: "modern-light" } })).status).toBe(403);
    expect((await api("PUT", `/api/orgs/${A.orgId}/branding`, { token: B.ownerToken, body: { theme: "modern-light" } })).status).toBe(404);
    expect((await api("GET", `/api/orgs/${B.orgId}/branding`, { token: B.ownerToken })).body.theme).toBe("premium-dark");
    expect((await api("GET", `/api/orgs/${A.orgId}/branding`, { token: m.token })).body.theme).toBe("black-red");
  });
});

describe("aparência pessoal do painel x identidade pública (escopos independentes)", () => {
  it("tema pessoal não altera a identidade pública da barbearia e vice-versa; persiste e restaura", async () => {
    const S = await createShop("esc");
    const o = `/api/orgs/${S.orgId}`;
    const m = await addStaff(S, "manager");
    expect((await api("GET", "/api/me/appearance", { token: S.ownerToken })).body).toMatchObject({ saved: false, theme: "premium-dark", custom: null });
    // administrador escolhe um tema pessoal
    expect((await api("PUT", "/api/me/appearance", { token: S.ownerToken, body: { theme: "modern-white", custom: { radius: "lg", font: "serif" } } })).status).toBe(200);
    expect((await api("GET", "/api/me/appearance", { token: S.ownerToken })).body).toMatchObject({ saved: true, theme: "modern-white", custom: { radius: "lg", font: "serif" } });
    // a página pública e o branding da barbearia seguem intactos
    expect((await api("GET", `/api/public/units/${S.slug}`)).body.branding.theme).toBe("premium-dark");
    expect((await api("GET", `${o}/branding`, { token: S.ownerToken })).body.theme).toBe("premium-dark");
    // outro usuário não herda o tema pessoal
    expect((await api("GET", "/api/me/appearance", { token: m.token })).body).toMatchObject({ saved: false, theme: "premium-dark" });
    // identidade pública: só o proprietário; não muda o tema pessoal
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { theme: "elegant-wood" } })).status).toBe(200);
    expect((await api("PUT", `${o}/branding`, { token: m.token, body: { theme: "black-red" } })).status).toBe(403);
    expect((await api("GET", `/api/public/units/${S.slug}`)).body.branding.theme).toBe("elegant-wood");
    expect((await api("GET", "/api/me/appearance", { token: S.ownerToken })).body.theme).toBe("modern-white");
    // qualquer usuário pode alterar o próprio tema sem permissão administrativa
    expect((await api("PUT", "/api/me/appearance", { token: m.token, body: { theme: "black-red" } })).status).toBe(200);
    expect((await api("GET", `/api/public/units/${S.slug}`)).body.branding.theme).toBe("elegant-wood");
    // restaurar padrão
    expect((await api("DELETE", "/api/me/appearance", { token: m.token })).status).toBe(200);
    expect((await api("GET", "/api/me/appearance", { token: m.token })).body).toMatchObject({ saved: false, theme: "premium-dark" });
    expect((await api("GET", "/api/me/appearance")).status).toBe(401);
  });

  it("personalização avançada: aceita campos novos e recusa ilegíveis, desconhecidos e temas inválidos", async () => {
    const S = await createShop("adv");
    const o = `/api/orgs/${S.orgId}`;
    const ok = { primary: "#e07a1f", mode: "dark", shadow: "strong", radius: "sm", density: "compact", transparency: "low", font: "system", fontSize: "lg", titleWeight: "bold", textWeight: "medium", cardBg: "#222222", link: "#8ab4ff" };
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { theme: "modern-blue", custom: ok } })).status).toBe(200);
    expect((await api("GET", `${o}/branding`, { token: S.ownerToken })).body.custom).toMatchObject(ok);
    // texto ilegível sobre o fundo (cinza escuro sobre quase preto) e botão sem contraste são recusados no painel e na página pública
    for (const [path, tok] of [[`${o}/branding`, S.ownerToken], ["/api/me/appearance", S.ownerToken]] as const) {
      const bad = await api("PUT", path, { token: tok, body: { theme: "premium-dark", custom: { text: "#1a1a1a" } } });
      expect(bad.status).toBe(400); expect(bad.body.error.code).toBe("low_contrast");
      expect((await api("PUT", path, { token: tok, body: { theme: "modern-white", custom: { background: "#ffffff", text: "#f0f0f0" } } })).status).toBe(400);
      expect((await api("PUT", path, { token: tok, body: { theme: "modern-white", custom: { button: "#f2f2f2" } } })).status).toBe(400);
      expect((await api("PUT", path, { token: tok, body: { theme: "neon" } })).status).toBe(400);
      expect((await api("PUT", path, { token: tok, body: { theme: "modern-white", custom: { sombra: "x" } } })).status).toBe(400);
    }
    // as 6 paletas padrão são legíveis por si
    for (const t of ["premium-dark", "modern-white", "modern-light", "black-red", "elegant-wood", "modern-blue"])
      expect((await api("PUT", "/api/me/appearance", { token: S.ownerToken, body: { theme: t } })).status).toBe(200);
  });

  it("isolamento: tema pessoal é por usuário e a identidade pública é por barbearia", async () => {
    const A = await createShop("isa"); const B = await createShop("isb");
    await api("PUT", "/api/me/appearance", { token: A.ownerToken, body: { theme: "black-red" } });
    await api("PUT", `/api/orgs/${A.orgId}/branding`, { token: A.ownerToken, body: { theme: "elegant-wood" } });
    expect((await api("GET", "/api/me/appearance", { token: B.ownerToken })).body.theme).toBe("premium-dark");
    expect((await api("GET", `/api/public/units/${B.slug}`)).body.branding.theme).toBe("premium-dark");
    expect((await api("GET", `/api/orgs/${A.orgId}/branding`, { token: B.ownerToken })).status).toBe(404);
  });
});

describe("site da barbearia", () => {
  let S: Shop; let o: string;
  beforeEach(async () => { S = await createShop("site"); o = `/api/orgs/${S.orgId}`; });
  const slug = () => `site-${S.slug}`.slice(0, 50);

  it("cria com dados já cadastrados, edita rascunho, publica, despublica; público só vê o publicado", async () => {
    expect((await api("GET", `${o}/site`, { token: S.ownerToken })).body.site).toBeNull();
    const created = await api("POST", `${o}/site`, { token: S.ownerToken, body: { slug: slug() } });
    expect(created.status).toBe(201);
    const st = (await api("GET", `${o}/site`, { token: S.ownerToken })).body;
    expect(st.site.status).toBe("draft");
    expect(st.site.draft.headline).toContain("Barbearia site");
    expect(st.data.services.length).toBe(1);
    expect(st.data.team.length).toBe(1);
    expect(st.data.hours[0].days.length).toBeGreaterThan(0);
    // rascunho não aparece
    expect((await api("GET", `/api/public/sites/${slug()}`)).status).toBe(404);
    const draft = { ...st.site.draft, headline: "Corte de respeito", about: "Desde 2020", instagram: "minhabarbearia", sections: st.site.draft.sections.map((s: { key: string; visible: boolean }) => (s.key === "gallery" ? { ...s, visible: false } : s)) };
    expect((await api("PUT", `${o}/site/draft`, { token: S.ownerToken, body: draft })).status).toBe(200);
    expect((await api("GET", `/api/public/sites/${slug()}`)).status).toBe(404);
    expect((await api("POST", `${o}/site/publish`, { token: S.ownerToken })).status).toBe(200);
    const pub = (await api("GET", `/api/public/sites/${slug()}`)).body;
    expect(pub.content.headline).toBe("Corte de respeito");
    expect(pub.bookingSlug).toBe(S.slug);
    expect(pub.services[0].priceCents).toBe(5000);
    // edição posterior não vaza até publicar de novo
    await api("PUT", `${o}/site/draft`, { token: S.ownerToken, body: { ...draft, headline: "Novo título" } });
    expect((await api("GET", `/api/public/sites/${slug()}`)).body.content.headline).toBe("Corte de respeito");
    expect((await api("GET", `${o}/site`, { token: S.ownerToken })).body.site.hasChanges).toBe(true);
    expect((await api("POST", `${o}/site/unpublish`, { token: S.ownerToken })).status).toBe(200);
    expect((await api("GET", `/api/public/sites/${slug()}`)).status).toBe(404);
  });

  it("endereço único e válido; conteúdo inválido (XSS em campos) é recusado", async () => {
    await api("POST", `${o}/site`, { token: S.ownerToken, body: { slug: slug() } });
    const B = await createShop("siteb");
    expect((await api("POST", `/api/orgs/${B.orgId}/site`, { token: B.ownerToken, body: { slug: slug() } })).status).toBe(409);
    expect((await api("POST", `/api/orgs/${B.orgId}/site`, { token: B.ownerToken, body: { slug: "api" } })).status).toBe(400);
    expect((await api("POST", `/api/orgs/${B.orgId}/site`, { token: B.ownerToken, body: { slug: "Nome Inválido" } })).status).toBe(400);
    const st = (await api("GET", `${o}/site`, { token: S.ownerToken })).body.site.draft;
    expect((await api("PUT", `${o}/site/draft`, { token: S.ownerToken, body: { ...st, instagram: "<script>" } })).status).toBe(400);
    expect((await api("PUT", `${o}/site/draft`, { token: S.ownerToken, body: { ...st, extra: 1 } })).status).toBe(400);
  });

  it("isolamento e permissão: outra barbearia e a equipe não editam; só o dono", async () => {
    await api("POST", `${o}/site`, { token: S.ownerToken, body: { slug: slug() } });
    const B = await createShop("sitec");
    expect((await api("GET", `${o}/site`, { token: B.ownerToken })).status).toBe(404);
    expect((await api("POST", `${o}/site/publish`, { token: B.ownerToken })).status).toBe(404);
    const m = await addStaff(S, "manager");
    expect((await api("GET", `${o}/site`, { token: m.token })).status).toBe(403);
    expect((await api("POST", `${o}/site/publish`, { token: m.token })).status).toBe(403);
  });

  it("imagens: valida assinatura do arquivo, limita a galeria, serve só do site publicado e apaga", async () => {
    await api("POST", `${o}/site`, { token: S.ownerToken, body: { slug: slug() } });
    expect((await api("POST", `${o}/site/images`, { token: S.ownerToken, body: { kind: "banner", mime: "image/png", data: JPG } })).status).toBe(400); // mime ≠ conteúdo
    expect((await api("POST", `${o}/site/images`, { token: S.ownerToken, body: { kind: "banner", mime: "image/jpeg", data: "PHNjcmlwdD4=" } })).status).toBe(400);
    const ban = await api("POST", `${o}/site/images`, { token: S.ownerToken, body: { kind: "banner", mime: "image/jpeg", data: JPG } });
    expect(ban.status).toBe(201);
    expect((await api("GET", `${o}/site`, { token: S.ownerToken })).body.site.draft.bannerImageId).toBe(ban.body.id);
    const g = await api("POST", `${o}/site/images`, { token: S.ownerToken, body: { kind: "gallery", mime: "image/jpeg", data: JPG } });
    for (let i = 0; i < 7; i++) await api("POST", `${o}/site/images`, { token: S.ownerToken, body: { kind: "gallery", mime: "image/jpeg", data: JPG } });
    expect((await api("POST", `${o}/site/images`, { token: S.ownerToken, body: { kind: "gallery", mime: "image/jpeg", data: JPG } })).status).toBe(409);
    const res0 = await app.fetch(new Request(`https://naregua.test/api/public/sites/${slug()}/images/${g.body.id}`), E);
    expect(res0.status).toBe(404); // site ainda é rascunho
    await api("POST", `${o}/site/publish`, { token: S.ownerToken });
    const res = await app.fetch(new Request(`https://naregua.test/api/public/sites/${slug()}/images/${g.body.id}`), E);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("image/jpeg");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    const B = await createShop("sited");
    await api("POST", `/api/orgs/${B.orgId}/site`, { token: B.ownerToken, body: { slug: `outro-${S.slug}`.slice(0, 50) } });
    await api("POST", `/api/orgs/${B.orgId}/site/publish`, { token: B.ownerToken });
    expect((await app.fetch(new Request(`https://naregua.test/api/public/sites/outro-${S.slug}`.slice(0, 70) + `/images/${g.body.id}`), E)).status).toBe(404); // imagem de outra barbearia
    expect((await api("DELETE", `${o}/site/images/${g.body.id}`, { token: B.ownerToken })).status).toBe(404);
    expect((await api("DELETE", `${o}/site/images/${g.body.id}`, { token: S.ownerToken })).status).toBe(200);
  });

  it("/s/:slug devolve o app com SEO (título, Open Graph, JSON-LD) e escapa o conteúdo", async () => {
    await api("POST", `${o}/site`, { token: S.ownerToken, body: { slug: slug() } });
    const d = (await api("GET", `${o}/site`, { token: S.ownerToken })).body.site.draft;
    await api("PUT", `${o}/site/draft`, { token: S.ownerToken, body: { ...d, headline: 'Corte "premium" <b>', seoDescription: "Descrição para busca" } });
    const env2 = { ...E, ASSETS: { fetch: async () => new Response("<html><head><title>x</title><meta name=\"description\" content=\"velho\"></head><body></body></html>", { headers: { "content-type": "text/html" } }) } } as unknown as typeof E;
    const before = await app.fetch(new Request(`https://naregua.test/s/${slug()}`), env2);
    expect(await before.text()).not.toContain("og:title"); // não publicado: devolve o shell puro
    await api("POST", `${o}/site/publish`, { token: S.ownerToken });
    const html = await (await app.fetch(new Request(`https://naregua.test/s/${slug()}`), env2)).text();
    expect(html).toContain("<title>Corte");
    expect(html).toContain('property="og:title"');
    expect(html).toContain("Descrição para busca");
    expect(html).toContain("application/ld+json");
    expect(html).not.toContain("velho");
    expect(html).not.toContain("<b>\"");
    expect(html).toContain("&lt;b&gt;");
  });
});

describe("subdomínio próprio do site (slug.domínio)", () => {
  it("siteSubdomain só aceita um rótulo válido sob o domínio configurado", async () => {
    const { siteSubdomain } = await import("../src/app");
    expect(siteSubdomain("joao-barbearia.exemplo.com.br", "exemplo.com.br")).toBe("joao-barbearia");
    expect(siteSubdomain("JOAO.exemplo.com.br:443", "exemplo.com.br")).toBe("joao");
    expect(siteSubdomain("www.exemplo.com.br", "exemplo.com.br")).toBeNull(); // reservado
    expect(siteSubdomain("app.exemplo.com.br", "exemplo.com.br")).toBeNull();
    expect(siteSubdomain("exemplo.com.br", "exemplo.com.br")).toBeNull(); // raiz
    expect(siteSubdomain("a.b.exemplo.com.br", "exemplo.com.br")).toBeNull(); // só 1 nível
    expect(siteSubdomain("x.outro.com", "exemplo.com.br")).toBeNull();
    expect(siteSubdomain("joao.exemplo.com.br", "")).toBeNull(); // recurso desligado
    expect(siteSubdomain("joao.exemplo.com.br", undefined)).toBeNull();
  });
  it("GET /site informa o domínio base (nulo enquanto não configurado)", async () => {
    const S = await createShop("sd");
    expect((await api("GET", `/api/orgs/${S.orgId}/site`, { token: S.ownerToken })).body.siteBaseDomain).toBeNull();
  });
});
