import { beforeEach, describe, expect, it } from "vitest";
import { E, addStaff, adminBook, api, apptCustomerId, createShop, reset, tue, type Shop } from "./helpers";

beforeEach(reset);

describe("personalização (branding) e serviço em alta", () => {
  it("dono define cor e frase; a página pública devolve; manager não altera; cor inválida é recusada", async () => {
    const S = await createShop("brand");
    const o = `/api/orgs/${S.orgId}`;
    expect((await api("GET", `${o}/branding`, { token: S.ownerToken })).body).toMatchObject({ accent: "amber", tagline: null, logo: null });
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { accent: "blue", tagline: "Corte e barba" } })).status).toBe(200);
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { accent: "#ff0000" } })).status).toBe(400);
    const m = await addStaff(S, "manager");
    expect((await api("PUT", `${o}/branding`, { token: m.token, body: { accent: "rose" } })).status).toBe(403);
    expect((await api("GET", `${o}/branding`, { token: m.token })).body.accent).toBe("blue");
    await api("PATCH", `${o}/services/${S.serviceId}`, { token: S.ownerToken, body: { featured: true } });
    const pub = await api("GET", `/api/public/units/${S.slug}`);
    expect(pub.body.branding).toMatchObject({ accent: "blue", tagline: "Corte e barba", logo: null });
    expect(pub.body.professionals[0].services[0].featured).toBe(true);
  });

  it("logo: aceita imagem pequena, preserva ao salvar sem logo, recusa formato inválido e remove com null", async () => {
    const S = await createShop("logo");
    const o = `/api/orgs/${S.orgId}`;
    const logo = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { accent: "amber", logo } })).status).toBe(200);
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { accent: "rose" } })).status).toBe(200);
    expect((await api("GET", `/api/public/units/${S.slug}`)).body.branding.logo).toBe(logo);
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { accent: "amber", logo: "data:text/html;base64,PHNjcmlwdD4=" } })).status).toBe(400);
    expect((await api("PUT", `${o}/branding`, { token: S.ownerToken, body: { accent: "amber", logo: null } })).status).toBe(200);
    expect((await api("GET", `${o}/branding`, { token: S.ownerToken })).body.logo).toBeNull();
  });

  it("outra barbearia não enxerga a marca", async () => {
    const A = await createShop("ba");
    const B = await createShop("bb");
    await api("PUT", `/api/orgs/${A.orgId}/branding`, { token: A.ownerToken, body: { accent: "violet" } });
    expect((await api("GET", `/api/orgs/${A.orgId}/branding`, { token: B.ownerToken })).status).toBe(404);
    expect((await api("GET", `/api/orgs/${B.orgId}/branding`, { token: B.ownerToken })).body.accent).toBe("amber");
  });
});

describe("clube de assinaturas", () => {
  let S: Shop;
  let o: string;
  beforeEach(async () => { S = await createShop("clube"); o = `/api/orgs/${S.orgId}`; });
  const mkPlan = async () => (await api("POST", `${o}/club/plans`, { token: S.ownerToken, body: { name: "Podium", priceCents: 9900, periodDays: 30 } })).body.id as string;

  it("cria plano, adiciona assinante (cobrança pendente), paga uma vez e gera a próxima", async () => {
    const plan = await mkPlan();
    const a = (await adminBook(S, tue(10))).body.appointment.id;
    const cid = await apptCustomerId(a);
    const add = await api("POST", `${o}/club/members`, { token: S.ownerToken, body: { planId: plan, customerId: cid } });
    expect(add.status).toBe(201);
    expect((await api("POST", `${o}/club/members`, { token: S.ownerToken, body: { planId: plan, customerId: cid } })).status).toBe(409);
    let ch = (await api("GET", `${o}/club/charges`, { token: S.ownerToken })).body.charges;
    expect(ch).toHaveLength(1);
    expect(ch[0].status).toBe("pending");
    expect((await api("GET", `${o}/club/active-customers`, { token: S.ownerToken })).body.customerIds).toEqual([cid]);
    const pay = await api("POST", `${o}/club/charges/${ch[0].id}/pay`, { token: S.ownerToken, body: { method: "pix" } });
    expect(pay.status).toBe(200);
    expect((await api("POST", `${o}/club/charges/${ch[0].id}/pay`, { token: S.ownerToken, body: { method: "pix" } })).status).toBe(409);
    ch = (await api("GET", `${o}/club/charges`, { token: S.ownerToken })).body.charges;
    expect(ch).toHaveLength(2);
    expect(ch.filter((x: { status: string }) => x.status === "paid")).toHaveLength(1);
  });

  it("cobrança com vencimento passado aparece como Vencido", async () => {
    const plan = await mkPlan();
    const a = (await adminBook(S, tue(10))).body.appointment.id;
    await api("POST", `${o}/club/members`, { token: S.ownerToken, body: { planId: plan, customerId: await apptCustomerId(a), firstDueDate: "2020-01-01" } });
    expect((await api("GET", `${o}/club/charges?status=overdue`, { token: S.ownerToken })).body.charges).toHaveLength(1);
    expect((await api("GET", `${o}/club/members`, { token: S.ownerToken })).body.members[0].charge_status).toBe("overdue");
  });

  it("isolamento: outra barbearia não usa o plano nem a cobrança; barbeiro não acessa o clube", async () => {
    const plan = await mkPlan();
    const B = await createShop("clubeb");
    const ob = `/api/orgs/${B.orgId}`;
    const a = (await adminBook(B, tue(10))).body.appointment.id;
    const cidB = await apptCustomerId(a);
    expect((await api("POST", `${ob}/club/members`, { token: B.ownerToken, body: { planId: plan, customerId: cidB } })).status).toBe(404);
    expect((await api("GET", `${o}/club/plans`, { token: B.ownerToken })).status).toBe(404);
    const barber = await addStaff(S, "barber");
    expect((await api("GET", `${o}/club/plans`, { token: barber.token })).status).toBe(403);
  });
});

describe("indicadores", () => {
  it("devolve a estrutura esperada; só quem tem report.read acessa; isolamento entre barbearias", async () => {
    const S = await createShop("ind");
    const o = `/api/orgs/${S.orgId}`;
    const r = await api("GET", `${o}/indicators`, { token: S.ownerToken });
    expect(r.status).toBe(200);
    expect(r.body.daily).toHaveLength(14);
    expect(r.body.completed).toBe(0);
    expect(r.body.retentionPct).toBeNull();
    const barber = await addStaff(S, "barber");
    expect((await api("GET", `${o}/indicators`, { token: barber.token })).status).toBe(403);
    const B = await createShop("indb");
    const rb = await api("GET", `/api/orgs/${B.orgId}/indicators`, { token: B.ownerToken });
    expect(rb.status).toBe(200);
    expect(rb.body.completed).toBe(0);
    expect((await api("GET", `/api/orgs/${S.orgId}/indicators`, { token: B.ownerToken })).status).toBe(404);
  });

  it("cliente com visitas regulares e ausente há muito tempo entra em 'sumindo'", async () => {
    const S = await createShop("ind2");
    const o = `/api/orgs/${S.orgId}`;
    const a = (await adminBook(S, tue(10))).body.appointment.id;
    const cid = await apptCustomerId(a);
    await E.DB.prepare("UPDATE appointments SET status = 'cancelled', cancelled_by = 'staff' WHERE id = ?").bind(a).run();
    const base = Date.UTC(2026, 10, 6, 15, 0, 0);
    const day = 86400_000;
    for (const [i, d] of [120, 90, 60].entries()) {
      const st = new Date(base - d * day).toISOString();
      await E.DB.prepare(
        `INSERT INTO appointments (id, organization_id, unit_id, professional_id, customer_id, starts_at, ends_at, status, source, total_cents, duration_min, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'completed', 'admin', 4000, 30, ?, ?)`,
      ).bind(`oldb-${i}-${S.orgId}`, S.orgId, S.unitId, S.proId, cid, st, new Date(base - d * day + 1800_000).toISOString(), st, st).run();
    }
    const r = await api("GET", `${o}/indicators`, { token: S.ownerToken });
    const risk = r.body.atRisk.find((x: { customerId: string }) => x.customerId === cid);
    expect(risk).toBeTruthy();
    expect(risk.visits).toBe(3);
    expect(risk.daysSince).toBeGreaterThanOrEqual(59);
    expect(r.body.topCustomers[0].spentCents).toBe(12000);
  });
});
