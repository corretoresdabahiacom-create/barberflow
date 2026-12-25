import { beforeEach, describe, expect, it } from "vitest";
import { crc16, pixPayload } from "../src/domain/pix";
import { runScheduled } from "../src/domain/outbox";
import { E, api, clock, createShop, platformToken, reauthFor, reset, signToken, testDeps, type Shop } from "./helpers";

beforeEach(async () => {
  reset();
  await E.DB.prepare("DELETE FROM platform_payments").run(); // o banco persiste entre testes do arquivo
});
const DAY = 86_400_000;
const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");

const setSub = async (orgId: string, planId: string, validUntilMs: number | null) =>
  E.DB.prepare(
    `INSERT INTO org_subscriptions (organization_id, plan_id, status, valid_until, note, updated_by_user_id, updated_at) VALUES (?, ?, 'active', ?, NULL, NULL, ?)
     ON CONFLICT(organization_id) DO UPDATE SET plan_id = excluded.plan_id, status = 'active', valid_until = excluded.valid_until`,
  ).bind(orgId, planId, validUntilMs === null ? null : iso(validUntilMs), iso(clock.ms)).run();

const orgStatus = async (orgId: string) => (await E.DB.prepare("SELECT status, suspended_reason AS reason FROM organizations WHERE id = ?").bind(orgId).first()) as { status: string; reason: string | null };

describe("PIX copia e cola", () => {
  it("CRC16-CCITT confere com o vetor padrão e o payload fecha com o próprio CRC", () => {
    expect(crc16("123456789")).toBe("29B1");
    const p = pixPayload({ key: "naregua@exemplo.com", name: "João da Silva", city: "São Paulo", amountCents: 25000 });
    expect(p.startsWith("000201010212")).toBe(true);
    expect(p).toContain("br.gov.bcb.pix");
    expect(p).toContain("5406250.00"); // valor
    expect(p).toContain("5913JOAO DA SILVA"); // sem acento, maiúsculo
    expect(p.slice(-4)).toBe(crc16(p.slice(0, -4)));
  });
});

describe("cobrança manual e suspensão por atraso", () => {
  let S: Shop;
  let t: string;
  beforeEach(async () => { S = await createShop("cob", { plan: null }); t = await platformToken(); });

  it("até 2 dias de atraso nada acontece; depois de 2 dias a conta é suspensa (e some do app do dono)", async () => {
    await setSub(S.orgId, "basico", clock.ms - 2 * DAY + 60_000); // venceu há quase 2 dias → ainda em carência
    await runScheduled(E, testDeps);
    expect((await orgStatus(S.orgId)).status).toBe("active");
    expect((await api("GET", `/api/orgs/${S.orgId}/plan`, { token: S.ownerToken })).status).toBe(200);

    await setSub(S.orgId, "basico", clock.ms - 2 * DAY - 60_000); // passou de 2 dias
    await runScheduled(E, testDeps);
    expect(await orgStatus(S.orgId)).toEqual({ status: "suspended", reason: "overdue" });
    expect((await api("GET", `/api/orgs/${S.orgId}/plan`, { token: S.ownerToken })).status).toBe(404);
    expect((await api("GET", `/api/public/units/${S.slug}`)).status).toBe(404); // página pública também sai do ar
    const audit = await E.DB.prepare("SELECT action FROM audit_logs WHERE organization_id = ? AND action = 'org.suspended_overdue'").bind(S.orgId).first();
    expect(audit).toBeTruthy();
  });

  it("sem assinatura (ou sem vencimento) nunca é suspensa por atraso", async () => {
    await runScheduled(E, testDeps);
    expect((await orgStatus(S.orgId)).status).toBe("active");
    await setSub(S.orgId, "basico", null);
    await runScheduled(E, testDeps);
    expect((await orgStatus(S.orgId)).status).toBe("active");
  });

  it("dono de conta suspensa recebe como regularizar: WhatsApp, PIX com o valor do plano e link", async () => {
    await api("PUT", "/api/platform/settings", { token: t, body: { pixKey: "naregua@exemplo.com", pixName: "NaRegua Pagamentos", pixCity: "Salvador", pixLink: "https://pix.exemplo.com/pagar", supportWhatsapp: "5575999660733" }, headers: await reauthFor("plat-admin", "dona@plataforma.test") });
    await setSub(S.orgId, "profissional", clock.ms - 5 * DAY);
    await runScheduled(E, testDeps);
    const me = await api("GET", "/api/me", { token: S.ownerToken });
    expect(me.body.memberships).toHaveLength(0);
    const s = me.body.suspendedOrganizations[0];
    expect(s).toMatchObject({ id: S.orgId, reason: "overdue", planName: "Profissional", priceCents: 35000 });
    expect(s.billing.whatsappUrl).toContain("https://wa.me/5575999660733");
    expect(s.billing.pixLink).toBe("https://pix.exemplo.com/pagar");
    expect(s.billing.pixCopyPaste).toContain("5406350.00");
    expect(s.billing.pixCopyPaste.slice(-4)).toBe(crc16(s.billing.pixCopyPaste.slice(0, -4)));
  });

  it("registrar pagamento: +30 dias, reativa conta suspensa por atraso e entra no financeiro", async () => {
    await setSub(S.orgId, "basico", clock.ms - 5 * DAY);
    await runScheduled(E, testDeps);
    expect((await orgStatus(S.orgId)).status).toBe("suspended");
    const r = await api("POST", `/api/platform/orgs/${S.orgId}/payments`, { token: t, body: { planId: "basico", amountCents: null, method: "pix", paidAt: null, note: "comprovante no WhatsApp" } });
    expect(r.status).toBe(201);
    expect(r.body.validUntil).toBe(iso(clock.ms + 30 * DAY)); // vencido há 5 dias: conta 30 dias a partir de hoje
    expect((await orgStatus(S.orgId)).status).toBe("active");
    expect((await api("GET", `/api/orgs/${S.orgId}/plan`, { token: S.ownerToken })).status).toBe(200);
    // pagar adiantado soma ao vencimento atual
    const r2 = await api("POST", `/api/platform/orgs/${S.orgId}/payments`, { token: t, body: { planId: "basico", amountCents: 25000, method: "dinheiro", paidAt: null, note: null } });
    expect(r2.body.validUntil).toBe(iso(clock.ms + 60 * DAY));
    const list = await api("GET", `/api/platform/payments?orgId=${S.orgId}`, { token: t });
    expect(list.body.payments).toHaveLength(2);
    expect(list.body.payments[0].amount_cents).toBe(25000);
  });

  it("pagamento: plano inexistente 400; data futura 400; organização inexistente 404; só administrador", async () => {
    const body = { planId: "basico", amountCents: null, method: "pix", paidAt: null, note: null };
    expect((await api("POST", `/api/platform/orgs/${S.orgId}/payments`, { token: t, body: { ...body, planId: "nada" } })).status).toBe(400);
    expect((await api("POST", `/api/platform/orgs/${S.orgId}/payments`, { token: t, body: { ...body, paidAt: iso(clock.ms + 10 * DAY) } })).status).toBe(400);
    expect((await api("POST", "/api/platform/orgs/00000000-0000-0000-0000-000000000000/payments", { token: t, body })).status).toBe(404);
    expect((await api("POST", `/api/platform/orgs/${S.orgId}/payments`, { token: S.ownerToken, body })).status).toBe(404);
  });

  it("suspender e ativar manualmente; ativar com atraso > 2 dias exige pagamento (409)", async () => {
    expect((await api("POST", `/api/platform/orgs/${S.orgId}/suspend`, { token: t })).status).toBe(200);
    expect(await orgStatus(S.orgId)).toEqual({ status: "suspended", reason: "manual" });
    expect((await api("GET", `/api/orgs/${S.orgId}/plan`, { token: S.ownerToken })).status).toBe(404);
    expect((await api("POST", `/api/platform/orgs/${S.orgId}/activate`, { token: t })).status).toBe(200);
    expect((await orgStatus(S.orgId)).status).toBe("active");
    await setSub(S.orgId, "basico", clock.ms - 9 * DAY);
    await api("POST", `/api/platform/orgs/${S.orgId}/suspend`, { token: t });
    const blocked = await api("POST", `/api/platform/orgs/${S.orgId}/activate`, { token: t });
    expect(blocked.status).toBe(409);
    expect(blocked.body.error.code).toBe("payment_required");
  });

  it("estornar pagamento tira do financeiro", async () => {
    const r = await api("POST", `/api/platform/orgs/${S.orgId}/payments`, { token: t, body: { planId: "premium", amountCents: null, method: "pix", paidAt: null, note: null } });
    expect((await api("GET", "/api/platform/dashboard", { token: t })).body.receivedThisMonthCents).toBe(50000);
    const list = await api("GET", `/api/platform/payments?orgId=${S.orgId}`, { token: t });
    expect((await api("POST", `/api/platform/payments/${list.body.payments[0].id}/void`, { token: t, headers: await reauthFor("plat-admin", "dona@plataforma.test") })).status).toBe(200);
    expect((await api("GET", "/api/platform/dashboard", { token: t })).body.receivedThisMonthCents).toBe(0);
    expect(r.status).toBe(201);
  });
});

describe("painel financeiro", () => {
  it("MRR, recebido no mês, em atraso, a vencer e distribuição por plano", async () => {
    const t = await platformToken();
    await E.DB.prepare("UPDATE organizations SET status = 'closed'").run(); // isola o painel das contas de outros testes
    const [a, b, c, d] = [await createShop("f1", { plan: null }), await createShop("f2", { plan: null }), await createShop("f3", { plan: null }), await createShop("f4", { plan: null })];
    await setSub(a.orgId, "basico", clock.ms + 20 * DAY); // ok  R$250
    await setSub(b.orgId, "profissional", clock.ms + 3 * DAY); // vence em breve R$350
    await setSub(c.orgId, "premium", clock.ms - 1 * DAY); // atrasada (carência) R$500
    await api("POST", `/api/platform/orgs/${a.orgId}/payments`, { token: t, body: { planId: "basico", amountCents: null, method: "pix", paidAt: null, note: null } });
    await api("POST", `/api/platform/orgs/${d.orgId}/suspend`, { token: t });
    const r = await api("GET", "/api/platform/dashboard", { token: t });
    expect(r.status).toBe(200);
    const o = r.body;
    expect(o.accounts).toMatchObject({ ok: 1, due_soon: 1, overdue: 1, suspended: 1 });
    expect(o.mrrCents).toBe(25000 + 35000 + 50000);
    expect(o.atRiskCents).toBe(50000);
    expect(o.receivedThisMonthCents).toBe(25000);
    expect(o.paymentsTotal).toBe(1);
    expect(o.overdue.map((x: any) => x.name)).toEqual(["Barbearia f3"]);
    expect(o.suspended.map((x: any) => x.name)).toEqual(["Barbearia f4"]);
    expect(o.byPlan.find((p: any) => p.plan_id === "premium").mrr_cents).toBe(50000);
    expect(o.series.at(-1)).toMatchObject({ month: "2026-11", payments: 1, total_cents: 25000 });
    expect((await api("GET", "/api/platform/dashboard", { token: a.ownerToken })).status).toBe(404);
    const subs = await api("GET", "/api/platform/subscriptions?q=f2", { token: t });
    expect(subs.body.subscriptions[0]).toMatchObject({ name: "Barbearia f2", plan_id: "profissional", billing_state: "due_soon", units: 1, professionals: 1 });
    expect(subs.body.subscriptions[0].owner_email).toContain("@");
  });
});

describe("excluir conta (barbearia)", () => {
  it("exige o nome exato; apaga todos os dados da conta; não toca em outra conta; mantém financeiro e auditoria", async () => {
    const t = await platformToken();
    const A = await createShop("del-a", { plan: null });
    const B = await createShop("del-b", { plan: null });
    await api("POST", `/api/platform/orgs/${A.orgId}/payments`, { token: t, body: { planId: "basico", amountCents: null, method: "pix", paidAt: null, note: null } });
    expect((await api("DELETE", `/api/platform/orgs/${A.orgId}`, { token: t, body: { confirmName: "errado" }, headers: await reauthFor("plat-admin", "dona@plataforma.test") })).status).toBe(400);
    expect((await api("DELETE", `/api/platform/orgs/${A.orgId}`, { token: B.ownerToken, body: { confirmName: "Barbearia del-a" } })).status).toBe(404);
    expect((await api("DELETE", `/api/platform/orgs/${A.orgId}`, { token: t, body: { confirmName: "Barbearia del-a" }, headers: await reauthFor("plat-admin", "dona@plataforma.test") })).status).toBe(200);
    for (const table of ["organizations", "units", "services", "professionals", "memberships", "org_subscriptions"]) {
      const col = table === "organizations" ? "id" : "organization_id";
      expect(await E.DB.prepare(`SELECT 1 AS x FROM ${table} WHERE ${col} = ?`).bind(A.orgId).first(), table).toBeNull();
    }
    expect(await E.DB.prepare("SELECT 1 AS x FROM platform_payments WHERE organization_id = ?").bind(A.orgId).first()).toBeTruthy();
    expect(await E.DB.prepare("SELECT 1 AS x FROM audit_logs WHERE organization_id = ? AND action = 'org.deleted'").bind(A.orgId).first()).toBeTruthy();
    // B intacta
    expect((await api("GET", `/api/orgs/${B.orgId}/units`, { token: B.ownerToken })).body.units).toHaveLength(1);
    expect((await api("GET", `/api/public/units/${B.slug}`)).status).toBe(200);
    expect((await api("GET", `/api/public/units/${A.slug}`)).status).toBe(404);
    expect((await api("GET", `/api/orgs/${A.orgId}/units`, { token: A.ownerToken })).status).toBe(404);
  });
});

describe("acessos (logins)", () => {
  it("suspender bloqueia o login; ativar libera; excluir remove vínculos e dados pessoais; não age em si mesmo nem em administrador", async () => {
    const t = await platformToken();
    const S = await createShop("acc", { plan: null });
    const me = await api("GET", "/api/me", { token: S.ownerToken });
    const uid: string = me.body.user.id;
    const found = await api("GET", "/api/platform/users?q=" + encodeURIComponent(me.body.user.email ?? "@"), { token: t });
    expect(found.body.users.some((u: any) => u.id === uid && String(u.orgs).includes("owner"))).toBe(true);

    expect((await api("POST", `/api/platform/users/${uid}/suspend`, { token: t })).status).toBe(200);
    expect((await api("GET", "/api/me", { token: S.ownerToken })).status).toBe(403);
    expect((await api("POST", `/api/platform/users/${uid}/activate`, { token: t })).status).toBe(200);
    S.ownerToken = await signToken({ uid: S.ownerUid });
    expect((await api("GET", "/api/me", { token: S.ownerToken })).status).toBe(200);

    expect((await api("DELETE", `/api/platform/users/${uid}`, { token: t, headers: await reauthFor("plat-admin", "dona@plataforma.test") })).status).toBe(200);
    const row = (await E.DB.prepare("SELECT status, email, display_name FROM users WHERE id = ?").bind(uid).first()) as any;
    expect(row).toEqual({ status: "suspended", email: null, display_name: null });
    expect(await E.DB.prepare("SELECT 1 AS x FROM memberships WHERE user_id = ? AND status = 'active'").bind(uid).first()).toBeNull();
    expect((await api("GET", "/api/me", { token: S.ownerToken })).status).toBe(403);

    // não age em si mesmo / em administrador da plataforma
    const self = await api("GET", "/api/platform/users?q=plataforma", { token: t });
    const adminId = self.body.users.find((u: any) => u.email === "dona@plataforma.test").id;
    expect((await api("POST", `/api/platform/users/${adminId}/suspend`, { token: t })).status).toBe(409);
    const other = await platformToken({ uid: "plat-2", email: "dona@plataforma.test" });
    expect((await api("DELETE", `/api/platform/users/${adminId}`, { token: other, headers: await reauthFor("plat-2", "dona@plataforma.test") })).status).toBe(409);
  });
});

describe("configurações de pagamento", () => {
  it("valida e salva PIX/WhatsApp; link precisa ser https; só administrador", async () => {
    const t = await platformToken();
    const S = await createShop("cfg", { plan: null });
    const ok = { pixKey: "chave@pix.com", pixName: "Dev", pixCity: "Salvador", pixLink: "", supportWhatsapp: "5575999660733" };
    expect((await api("PUT", "/api/platform/settings", { token: S.ownerToken, body: ok })).status).toBe(404);
    expect((await api("PUT", "/api/platform/settings", { token: t, body: { ...ok, pixLink: "http://inseguro" }, headers: await reauthFor("plat-admin", "dona@plataforma.test") })).status).toBe(400);
    expect((await api("PUT", "/api/platform/settings", { token: t, body: { ...ok, supportWhatsapp: "(75) 99966-0733" }, headers: await reauthFor("plat-admin", "dona@plataforma.test") })).status).toBe(400);
    expect((await api("PUT", "/api/platform/settings", { token: t, body: ok, headers: await reauthFor("plat-admin", "dona@plataforma.test") })).status).toBe(200);
    const g = await api("GET", "/api/platform/settings", { token: t });
    expect(g.body).toMatchObject({ pixKey: "chave@pix.com", supportWhatsapp: "5575999660733", pixLink: "" });
    // o dono vê os dados de pagamento no próprio plano
    const plan = await api("GET", `/api/orgs/${S.orgId}/plan`, { token: S.ownerToken });
    expect(plan.body.billing.whatsappUrl).toContain("wa.me/5575999660733");
    expect(plan.body.billing.pixCopyPaste).toContain("5406250.00");
  });
});

describe("administrador da plataforma", () => {
  it("o e-mail do desenvolvedor tem acesso total ao painel; mesmo e-mail sem verificação não", async () => {
    // o painel exige 2FA: o desenvolvedor entra pelo app (sessão em cookie) e ativa/prova o código
    const devId = await signToken({ uid: "dev-owner", email: "NalmdPro@Gmail.com", verified: true });
    expect((await api("GET", "/api/platform/dashboard", { token: devId })).status).toBe(403); // sem 2FA: bloqueado
    const dev = await platformToken({ uid: "dev-owner", email: "NalmdPro@Gmail.com" });
    expect((await api("GET", "/api/platform/dashboard", { token: dev })).status).toBe(200);
    expect((await api("GET", "/api/platform/subscriptions", { token: dev })).status).toBe(200);
    expect((await api("GET", "/api/platform/users", { token: dev })).status).toBe(200);
    expect((await api("GET", "/api/platform/settings", { token: dev })).status).toBe(200);
    const fake = await signToken({ uid: "dev-fake", email: "nalmdpro@gmail.com", verified: false });
    expect((await api("GET", "/api/platform/dashboard", { token: fake })).status).toBe(404);
  });
});
