import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { E, addStaff, api, clock, createShop, platformToken, reset, signToken, uniq, type Shop } from "./helpers";

beforeEach(reset);

const putPlan = (token: string, id: string, body: Record<string, unknown>) =>
  api("PUT", `/api/platform/plans/${id}`, { token, body: { name: "Plano", priceCents: null, maxUnits: null, maxProfessionals: null, aiDailyQuota: 10, allowNetwork: false, active: true, sort: 0, ...body } });

const setSub = (token: string, orgId: string, body: Record<string, unknown>) =>
  api("PUT", `/api/platform/orgs/${orgId}/subscription`, { token, body: { planId: "profissional", status: "active", validUntil: null, note: null, ...body } });

const BASICO = { name: "Básico", priceCents: 25000, maxUnits: 1, maxProfessionals: 5, aiDailyQuota: 10, allowNetwork: false, active: true, sort: 1 };
afterEach(async () => {
  // restaura os valores dos planos comerciais (o banco persiste entre testes do arquivo)
  await E.DB.prepare("UPDATE plans SET name='Básico', price_cents=25000, max_units=1, max_professionals=5, ai_daily_quota=10, allow_network=0, active=1, sort=1 WHERE id='basico'").run();
  await E.DB.prepare("UPDATE plans SET name='Profissional', price_cents=35000, max_units=2, max_professionals=10, ai_daily_quota=20, allow_network=0, active=1, sort=2 WHERE id='profissional'").run();
  await E.DB.prepare("UPDATE plans SET name='Premium', price_cents=50000, max_units=5, max_professionals=20, ai_daily_quota=30, allow_network=0, active=1, sort=3 WHERE id='premium'").run();
});

describe("administração da plataforma", () => {
  it("quem não é administrador recebe 404 (não revela a área); e-mail não verificado também", async () => {
    const S = await createShop("plat");
    expect((await api("GET", "/api/platform/plans", { token: S.ownerToken })).status).toBe(404);
    const unverified = await signToken({ uid: "plat-fake", email: "dona@plataforma.test", verified: false });
    expect((await api("GET", "/api/platform/plans", { token: unverified })).status).toBe(404);
    expect((await api("GET", "/api/platform/plans")).status).toBe(401);
    // dono da loja não consegue mexer na própria assinatura
    expect((await setSub(S.ownerToken, S.orgId, { planId: "premium" })).status).toBe(404);
    const t = await platformToken();
    expect((await api("GET", "/api/platform/plans", { token: t })).status).toBe(200);
  });

  it("vitrine pública mostra os 3 planos comerciais com os valores e limites combinados; sem rede", async () => {
    const pub = await api("GET", "/api/public/plans");
    expect(pub.status).toBe(200);
    const by = (id: string) => pub.body.plans.find((p: any) => p.id === id);
    expect(pub.body.plans.map((p: any) => p.id)).toEqual(["basico", "profissional", "premium"]);
    expect(by("basico")).toMatchObject({ price_cents: 25000, max_units: 1, max_professionals: 5, ai_daily_quota: 10, allow_network: 0 });
    expect(by("profissional")).toMatchObject({ price_cents: 35000, max_units: 2, max_professionals: 10, ai_daily_quota: 20, allow_network: 0 });
    expect(by("premium")).toMatchObject({ price_cents: 50000, max_units: 5, max_professionals: 20, ai_daily_quota: 30, allow_network: 0 });
  });

  it("editar preço/limites reflete na vitrine; Básico (base) não pode ser desativado; plano inativo some da vitrine", async () => {
    const t = await platformToken();
    expect((await putPlan(t, "profissional", { name: "Profissional", priceCents: 39900, maxUnits: 2, maxProfessionals: 10, aiDailyQuota: 20 })).status).toBe(200);
    expect((await api("GET", "/api/public/plans")).body.plans.find((p: any) => p.id === "profissional").price_cents).toBe(39900);
    expect((await putPlan(t, "basico", { ...BASICO, active: false })).status).toBe(409);
    expect((await putPlan(t, "inexistente", {})).status).toBe(404);
    expect((await putPlan(t, "profissional", { maxUnits: 0 })).status).toBe(400);
    await api("POST", "/api/platform/plans", { token: t, body: { id: "teste-x", name: "Teste", priceCents: 1, maxUnits: 1, maxProfessionals: 1, aiDailyQuota: 0, allowNetwork: false, active: false, sort: 9 } });
    expect((await api("GET", "/api/public/plans")).body.plans.some((p: any) => p.id === "teste-x")).toBe(false);
  });

  it("assinatura: plano inexistente = 400; organização inexistente = 404; fica na auditoria da organização", async () => {
    const S = await createShop("sub");
    const t = await platformToken();
    expect((await setSub(t, S.orgId, { planId: "nao-existe" })).status).toBe(400);
    expect((await setSub(t, "00000000-0000-0000-0000-000000000000", {})).status).toBe(404);
    expect((await setSub(t, S.orgId, { planId: "profissional", note: "pago via Pix manual" })).status).toBe(200);
    const row = await E.DB.prepare("SELECT action FROM audit_logs WHERE organization_id = ? AND action = 'subscription.updated'").bind(S.orgId).first();
    expect(row).toBeTruthy();
    const list = await api("GET", "/api/platform/orgs?q=sub", { token: t });
    expect(list.body.organizations.find((o: any) => o.id === S.orgId).plan_id).toBe("profissional");
  });
});

describe("limites do plano", () => {
  let S: Shop;
  let o: string;
  beforeEach(async () => {
    S = await createShop("lim", { plan: null });
    o = `/api/orgs/${S.orgId}`;
  });
  const unit = (n: string) => api("POST", `${o}/units`, { token: S.ownerToken, body: { name: `Filial ${n}`, slug: uniq("fl-").toLowerCase().replace(/[^a-z0-9-]/g, "") } });
  const pro = (n: string) => api("POST", `${o}/professionals`, { token: S.ownerToken, body: { name: `Pro ${n}`, unitIds: [S.unitId] } });

  it("unidades: o Básico permite 1; Profissional 2; Premium 5 (409 plan_limit acima disso)", async () => {
    const blocked = await unit("2");
    expect(blocked.status).toBe(409);
    expect(blocked.body.error.code).toBe("plan_limit");
    const t = await platformToken();
    await setSub(t, S.orgId, { planId: "profissional" });
    expect((await unit("2")).status).toBe(201); // 2 de 2
    expect((await unit("3")).body.error.code).toBe("plan_limit");
    await setSub(t, S.orgId, { planId: "premium" });
    for (const n of ["3", "4", "5"]) expect((await unit(n)).status).toBe(201); // 5 de 5
    expect((await unit("6")).body.error.code).toBe("plan_limit");
  });

  it("profissionais ativos: Básico 5, Profissional 10, Premium 20", async () => {
    for (let i = 2; i <= 5; i++) expect((await pro(String(i))).status).toBe(201);
    expect((await pro("6")).body.error.code).toBe("plan_limit");
    const t = await platformToken();
    await setSub(t, S.orgId, { planId: "profissional" });
    for (let i = 6; i <= 10; i++) expect((await pro(String(i))).status).toBe(201);
    expect((await pro("11")).body.error.code).toBe("plan_limit");
    await setSub(t, S.orgId, { planId: "premium" });
    for (let i = 11; i <= 20; i++) expect((await pro(String(i))).status).toBe(201);
    expect((await pro("21")).body.error.code).toBe("plan_limit");
  });

  it("profissional INATIVO não conta para o limite", async () => {
    const ids: string[] = [];
    for (let i = 2; i <= 5; i++) ids.push((await pro(String(i))).body.id);
    expect((await pro("x")).status).toBe(409);
    expect((await api("PATCH", `${o}/professionals/${ids[0]}`, { token: S.ownerToken, body: { status: "inactive" } })).status).toBe(200);
    expect((await pro("x")).status).toBe(201);
  });

  it("plano desativado pela plataforma deixa de valer para quem o assinou (volta ao Básico)", async () => {
    const t = await platformToken();
    await setSub(t, S.orgId, { planId: "profissional" });
    expect((await api("GET", `${o}/plan`, { token: S.ownerToken })).body.plan.id).toBe("profissional");
    await putPlan(t, "profissional", { name: "Profissional", maxUnits: 2, maxProfessionals: 10, aiDailyQuota: 20, active: false });
    expect((await api("GET", `${o}/plan`, { token: S.ownerToken })).body.plan.id).toBe("basico");
  });

  it("GET /plan: uso atual; só proprietário", async () => {
    const r = await api("GET", `${o}/plan`, { token: S.ownerToken });
    expect(r.status).toBe(200);
    expect(r.body.plan).toMatchObject({ id: "basico", priceCents: 25000, maxUnits: 1, maxProfessionals: 5, aiDailyQuota: 10, allowNetwork: false });
    expect(r.body.usage).toEqual({ units: 1, professionals: 1 });
    const admin = await addStaff(S, "unit_admin");
    expect((await api("GET", `${o}/plan`, { token: admin.token })).status).toBe(403);
  });

  it("plano de outra organização não vaza: dono de A não lê /plan de B", async () => {
    const B = await createShop("lim-b", { plan: null });
    expect((await api("GET", `/api/orgs/${B.orgId}/plan`, { token: S.ownerToken })).status).toBe(404);
  });
});
