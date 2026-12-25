import { Hono } from "hono";
import { z } from "zod";
import { normalizeEmail } from "@naregua/shared";
import { createMiddleware } from "hono/factory";
import { requireAuth, type AppEnv } from "../auth/middleware";
import { auditStmt } from "../lib/audit";
import { HttpError, notFound, parseBody, parseQuery } from "../lib/http";
import { isoNow } from "../lib/util";
import { loadSettings, paymentInfo, registerPayment, suspendOverdue, GRACE_DAYS } from "../domain/billing";
import { pixPayload } from "../domain/pix";
import { OWNER_ADMIN_EMAILS, adminEmails, alertAdmins, anonymizeUserStmts, mfaSecret, purgeOrganizationStmts } from "../domain/privacy";
import { notifyStmt } from "../lib/audit";
import { newId } from "../lib/util";
import { requireRecentLogin } from "./security";

/** Administração da plataforma (você, operador do SaaS): planos e assinaturas. Lista de e-mails por variável de ambiente. */
export const platformRoutes = new Hono<AppEnv>();
platformRoutes.use("*", requireAuth);

export { OWNER_ADMIN_EMAILS };

/** Desenvolvedor/proprietário da plataforma: sempre administrador (acesso total), além dos e-mails em PLATFORM_ADMIN_EMAILS. Exige e-mail verificado. */
export function isPlatformAdmin(env: { PLATFORM_ADMIN_EMAILS?: string }, user: { email_norm: string | null; email_verified: number }): boolean {
  if (user.email_verified !== 1 || !user.email_norm) return false;
  return adminEmails(env).includes(normalizeEmail(user.email_norm) ?? "");
}

// Quem não é administrador recebe 404 (não revela que a área existe).
platformRoutes.use("*", createMiddleware<AppEnv>(async (c, next) => {
  if (!isPlatformAdmin(c.env, c.get("user"))) throw notFound();
  await next();
}));

/**
 * O painel da plataforma vê dados de TODAS as barbearias: exige verificação em duas etapas (2FA) ativa e provada nesta sessão.
 * Só deixa de exigir se o servidor ainda não tiver o segredo da 2FA (MFA_SECRET), para não trancar o administrador fora;
 * nesse caso a tela mostra o aviso para configurar.
 */
platformRoutes.use("*", createMiddleware<AppEnv>(async (c, next) => {
  if (mfaSecret(c.env)) {
    const enabled = await c.env.DB.prepare("SELECT 1 AS x FROM user_mfa WHERE user_id = ? AND enabled_at IS NOT NULL").bind(c.get("user").id).first();
    if (!enabled) throw new HttpError(403, "mfa_enrollment_required", "Ative a verificação em duas etapas (Privacidade e segurança) para usar o painel da plataforma");
    if (!c.get("session")?.mfa_verified_at) throw new HttpError(403, "mfa_required", "Entre de novo pelo app com o código do autenticador");
  }
  await next();
}));

platformRoutes.get("/security-status", (c) => c.json({ mfaConfigured: !!mfaSecret(c.env), dedicatedMfaSecret: !!c.env.MFA_SECRET }));

const planBody = z
  .object({
    name: z.string().trim().min(2).max(60),
    priceCents: z.number().int().min(0).max(100_000_00).nullable(),
    maxUnits: z.number().int().min(1).max(10_000).nullable(),
    maxProfessionals: z.number().int().min(1).max(100_000).nullable(),
    aiDailyQuota: z.number().int().min(0).max(1000),
    allowNetwork: z.boolean(),
    active: z.boolean(),
    sort: z.number().int().min(0).max(1000).default(0),
  })
  .strict();

const PLAN_COLS = "id, name, price_cents, max_units, max_professionals, ai_daily_quota, allow_network, active, sort, updated_at";

platformRoutes.get("/plans", async (c) => {
  const { results } = await c.env.DB.prepare(`SELECT ${PLAN_COLS} FROM plans ORDER BY sort, id`).all();
  return c.json({ plans: results });
});

platformRoutes.post("/plans", async (c) => {
  const user = c.get("user");
  const b = await parseBody(c, planBody.extend({ id: z.string().regex(/^[a-z0-9][a-z0-9_-]{1,29}$/) }).strict());
  const now = isoNow(c.get("deps").now());
  try {
    await c.env.DB.batch([
      c.env.DB.prepare("INSERT INTO plans (id, name, price_cents, max_units, max_professionals, ai_daily_quota, allow_network, active, sort, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(b.id, b.name, b.priceCents, b.maxUnits, b.maxProfessionals, b.aiDailyQuota, b.allowNetwork ? 1 : 0, b.active ? 1 : 0, b.sort, now),
      auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "plan.created", entity: "plan", entityId: b.id, now }),
    ]);
  } catch (e) {
    if (e instanceof Error && e.message.includes("UNIQUE")) throw new HttpError(409, "plan_exists", "Já existe um plano com este id");
    throw e;
  }
  return c.json({ id: b.id }, 201);
});

platformRoutes.put("/plans/:id", async (c) => {
  const user = c.get("user");
  const id = c.req.param("id");
  const b = await parseBody(c, planBody);
  if (id === "basico" && !b.active) throw new HttpError(409, "free_required", "O plano Básico (base) não pode ser desativado");
  const now = isoNow(c.get("deps").now());
  const r = await c.env.DB.prepare("UPDATE plans SET name = ?, price_cents = ?, max_units = ?, max_professionals = ?, ai_daily_quota = ?, allow_network = ?, active = ?, sort = ?, updated_at = ? WHERE id = ?")
    .bind(b.name, b.priceCents, b.maxUnits, b.maxProfessionals, b.aiDailyQuota, b.allowNetwork ? 1 : 0, b.active ? 1 : 0, b.sort, now, id).run();
  if ((r.meta.changes ?? 0) === 0) throw notFound();
  await auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "plan.updated", entity: "plan", entityId: id, details: { priceCents: b.priceCents, maxUnits: b.maxUnits, maxProfessionals: b.maxProfessionals }, now }).run();
  return c.json({ ok: true });
});

platformRoutes.get("/orgs", async (c) => {
  const q = parseQuery(c, z.object({ q: z.string().trim().max(60).optional() }));
  const like = `%${(q.q ?? "").replace(/[%_\\]/g, "")}%`;
  const { results } = await c.env.DB.prepare(
    `SELECT o.id AS id, o.name AS name, o.status AS status, COALESCE(s.plan_id, 'free') AS plan_id, s.status AS subscription_status, s.valid_until AS valid_until
       FROM organizations o LEFT JOIN org_subscriptions s ON s.organization_id = o.id
      WHERE o.name LIKE ? ORDER BY o.created_at DESC LIMIT 50`,
  ).bind(like).all();
  return c.json({ organizations: results });
});

platformRoutes.put("/orgs/:orgId/subscription", async (c) => {
  const user = c.get("user");
  const orgId = c.req.param("orgId");
  const b = await parseBody(
    c,
    z.object({ planId: z.string().min(2).max(30), status: z.enum(["active", "suspended"]), validUntil: z.string().max(40).nullable(), note: z.string().trim().max(300).nullable() }).strict(),
  );
  let validUntil: string | null = null;
  if (b.validUntil !== null) {
    const ms = Date.parse(b.validUntil);
    if (Number.isNaN(ms)) throw new HttpError(400, "validation_error", "validUntil inválido");
    validUntil = isoNow(new Date(ms));
  }
  const now = isoNow(c.get("deps").now());
  const org = await c.env.DB.prepare("SELECT id FROM organizations WHERE id = ?").bind(orgId).first(); // tenant-ok: organizations é a própria linha-alvo da administração da plataforma
  if (!org) throw notFound();
  const plan = await c.env.DB.prepare("SELECT id FROM plans WHERE id = ?").bind(b.planId).first();
  if (!plan) throw new HttpError(400, "unknown_plan", "Plano inexistente");
  await c.env.DB.batch([
    c.env.DB.prepare(
      `INSERT INTO org_subscriptions (organization_id, plan_id, status, valid_until, note, updated_by_user_id, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(organization_id) DO UPDATE SET plan_id = excluded.plan_id, status = excluded.status, valid_until = excluded.valid_until, note = excluded.note, updated_by_user_id = excluded.updated_by_user_id, updated_at = excluded.updated_at`,
    ).bind(orgId, b.planId, b.status, validUntil, b.note, user.id, now),
    auditStmt(c.env.DB, { orgId, actorUserId: user.id, action: "subscription.updated", entity: "subscription", entityId: orgId, details: { planId: b.planId, status: b.status, validUntil }, now }),
  ]);
  return c.json({ ok: true });
});

// ====================== Painel do desenvolvedor: assinaturas, financeiro, contas e acessos ======================
const DAY = 86_400_000;
type BillingState = "none" | "ok" | "due_soon" | "overdue" | "suspended";

interface SubRow {
  id: string; name: string; org_status: string; suspended_reason: string | null; suspended_at: string | null; created_at: string;
  plan_id: string; plan_name: string; price_cents: number | null; sub_status: string | null; valid_until: string | null;
  owner_email: string | null; units: number; professionals: number;
}

const billingState = (r: SubRow, nowMs: number): BillingState => {
  if (r.org_status === "suspended") return "suspended";
  if (!r.valid_until || r.sub_status !== "active") return "none";
  const due = Date.parse(r.valid_until);
  if (due < nowMs) return "overdue";
  return due - nowMs <= 7 * DAY ? "due_soon" : "ok";
};

const SUB_SQL = `SELECT o.id AS id, o.name AS name, o.status AS org_status, o.suspended_reason AS suspended_reason, o.suspended_at AS suspended_at, o.created_at AS created_at,
    COALESCE(p.id, 'basico') AS plan_id, COALESCE(p.name, 'Básico') AS plan_name, COALESCE(p.price_cents, 25000) AS price_cents,
    s.status AS sub_status, s.valid_until AS valid_until,
    (SELECT u.email FROM memberships m JOIN users u ON u.id = m.user_id WHERE m.organization_id = o.id AND m.unit_id IS NULL AND m.role = 'owner' AND m.status = 'active' ORDER BY m.id LIMIT 1) AS owner_email,
    (SELECT COUNT(*) FROM units x WHERE x.organization_id = o.id) AS units,
    (SELECT COUNT(*) FROM professionals x WHERE x.organization_id = o.id AND x.status = 'active') AS professionals
  FROM organizations o
  LEFT JOIN org_subscriptions s ON s.organization_id = o.id
  LEFT JOIN plans p ON p.id = s.plan_id`;

platformRoutes.get("/subscriptions", async (c) => {
  const q = parseQuery(c, z.object({ q: z.string().trim().max(60).optional() }));
  const now = c.get("deps").now();
  await suspendOverdue(c.env.DB, now);
  const like = `%${(q.q ?? "").replace(/[%_\\]/g, "")}%`;
  const { results } = await c.env.DB.prepare(`${SUB_SQL} WHERE o.name LIKE ? ORDER BY o.created_at DESC LIMIT 200`).bind(like).all<SubRow>();
  return c.json({ graceDays: GRACE_DAYS, subscriptions: results.map((r) => ({ ...r, billing_state: billingState(r, now.getTime()) })) });
});

platformRoutes.get("/dashboard", async (c) => {
  const now = c.get("deps").now();
  const nowMs = now.getTime();
  const suspendedNow = await suspendOverdue(c.env.DB, now);
  const { results: subs } = await c.env.DB.prepare(`${SUB_SQL} WHERE o.status <> 'closed'`).all<SubRow>();
  const states = subs.map((r) => ({ r, st: billingState(r, nowMs) }));
  const count = (st: BillingState) => states.filter((x) => x.st === st).length;
  const paying = states.filter((x) => x.st === "ok" || x.st === "due_soon" || x.st === "overdue");
  const mrr = paying.reduce((a, x) => a + (x.r.price_cents ?? 0), 0);
  const atRisk = states.filter((x) => x.st === "overdue").reduce((a, x) => a + (x.r.price_cents ?? 0), 0);
  const byPlan = new Map<string, { plan_id: string; plan_name: string; accounts: number; mrr_cents: number }>();
  for (const x of states) {
    const e = byPlan.get(x.r.plan_id) ?? { plan_id: x.r.plan_id, plan_name: x.r.plan_name, accounts: 0, mrr_cents: 0 };
    e.accounts += 1;
    if (x.st === "ok" || x.st === "due_soon" || x.st === "overdue") e.mrr_cents += x.r.price_cents ?? 0;
    byPlan.set(x.r.plan_id, e);
  }
  const month = isoNow(now).slice(0, 7);
  const prev = isoNow(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1))).slice(0, 7);
  const { results: series } = await c.env.DB.prepare(
    `SELECT substr(paid_at, 1, 7) AS month, COUNT(*) AS payments, SUM(amount_cents) AS total_cents FROM platform_payments
      WHERE status = 'confirmed' AND paid_at >= ? GROUP BY substr(paid_at, 1, 7) ORDER BY month`,
  ).bind(isoNow(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11, 1)))).all<{ month: string; payments: number; total_cents: number }>();
  const { results: byMethod } = await c.env.DB.prepare("SELECT method, COUNT(*) AS payments, SUM(amount_cents) AS total_cents FROM platform_payments WHERE status = 'confirmed' GROUP BY method").all();
  const tot = await c.env.DB.prepare("SELECT COUNT(*) AS payments, COALESCE(SUM(amount_cents), 0) AS total_cents FROM platform_payments WHERE status = 'confirmed'").first<{ payments: number; total_cents: number }>();
  const sum = (m: string) => series.find((x) => x.month === m)?.total_cents ?? 0;
  const list = (st: BillingState) => states.filter((x) => x.st === st).sort((a, b) => (a.r.valid_until ?? "").localeCompare(b.r.valid_until ?? "")).slice(0, 50).map((x) => ({ id: x.r.id, name: x.r.name, plan_name: x.r.plan_name, price_cents: x.r.price_cents, valid_until: x.r.valid_until, owner_email: x.r.owner_email }));
  return c.json({
    graceDays: GRACE_DAYS, suspendedNow,
    accounts: { total: subs.length, ok: count("ok"), due_soon: count("due_soon"), overdue: count("overdue"), suspended: count("suspended"), none: count("none") },
    mrrCents: mrr, atRiskCents: atRisk, receivedThisMonthCents: sum(month), receivedLastMonthCents: sum(prev),
    receivedTotalCents: tot?.total_cents ?? 0, paymentsTotal: tot?.payments ?? 0,
    series, byMethod, byPlan: [...byPlan.values()],
    overdue: list("overdue"), dueSoon: list("due_soon"), suspended: list("suspended"),
  });
});

const payBody = z.object({
  planId: z.string().min(2).max(30),
  amountCents: z.number().int().min(0).max(100_000_00).nullable(),
  method: z.enum(["pix", "dinheiro", "transferencia", "outro"]).default("pix"),
  paidAt: z.string().max(40).nullable().default(null),
  note: z.string().trim().max(300).nullable().default(null),
}).strict();

platformRoutes.post("/orgs/:orgId/payments", async (c) => {
  const user = c.get("user");
  const orgId = c.req.param("orgId");
  const b = await parseBody(c, payBody);
  const now = c.get("deps").now();
  const org = await c.env.DB.prepare("SELECT id FROM organizations WHERE id = ? AND status <> 'closed'").bind(orgId).first(); // tenant-ok: organizations é a própria linha-alvo da administração da plataforma
  if (!org) throw notFound();
  const plan = await c.env.DB.prepare("SELECT id, price_cents FROM plans WHERE id = ?").bind(b.planId).first<{ id: string; price_cents: number | null }>();
  if (!plan) throw new HttpError(400, "unknown_plan", "Plano inexistente");
  const amount = b.amountCents ?? plan.price_cents;
  if (amount === null) throw new HttpError(400, "amount_required", "Informe o valor recebido (o plano não tem preço)");
  let paidAt = isoNow(now);
  if (b.paidAt) { const ms = Date.parse(b.paidAt); if (Number.isNaN(ms) || ms > now.getTime() + DAY) throw new HttpError(400, "validation_error", "Data do pagamento inválida"); paidAt = isoNow(new Date(ms)); }
  const r = await registerPayment(c.env.DB, now, { orgId, planId: b.planId, amountCents: amount, method: b.method, paidAt, note: b.note, actorUserId: user.id });
  return c.json(r, 201);
});

platformRoutes.get("/payments", async (c) => {
  const q = parseQuery(c, z.object({ orgId: z.string().max(60).optional(), limit: z.coerce.number().int().min(1).max(200).default(50) }));
  const { results } = q.orgId
    ? await c.env.DB.prepare("SELECT * FROM platform_payments WHERE organization_id = ? ORDER BY paid_at DESC LIMIT ?").bind(q.orgId, q.limit).all()
    : await c.env.DB.prepare("SELECT * FROM platform_payments ORDER BY paid_at DESC LIMIT ?").bind(q.limit).all();
  return c.json({ payments: results });
});

platformRoutes.post("/payments/:id/void", async (c) => {
  await requireRecentLogin(c, c.get("user")); // ação crítica: senha de novo
  const user = c.get("user");
  const now = isoNow(c.get("deps").now());
  const r = await c.env.DB.prepare("UPDATE platform_payments SET status = 'voided' WHERE id = ? AND status = 'confirmed'").bind(c.req.param("id")).run();
  if ((r.meta.changes ?? 0) === 0) throw notFound();
  await auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "platform.payment_voided", entity: "platform_payment", entityId: c.req.param("id"), now }).run();
  return c.json({ ok: true });
});

// ---- Contas (barbearias): suspender / ativar / excluir ----
async function loadOrg(c: { env: { DB: D1Database }; req: { param: (n: string) => string } }): Promise<{ id: string; name: string; status: string }> {
  const org = await c.env.DB.prepare("SELECT id, name, status FROM organizations WHERE id = ?").bind(c.req.param("orgId")).first<{ id: string; name: string; status: string }>(); // tenant-ok: organizations é a própria linha-alvo da administração da plataforma
  if (!org || org.status === "closed") throw notFound();
  return org;
}

platformRoutes.post("/orgs/:orgId/suspend", async (c) => {
  const user = c.get("user"); const org = await loadOrg(c); const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE organizations SET status = 'suspended', suspended_reason = 'manual', suspended_at = ?, updated_at = ? WHERE id = ?").bind(now, now, org.id),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: user.id, action: "org.suspended", entity: "organization", entityId: org.id, now }),
  ]);
  return c.json({ ok: true });
});

platformRoutes.post("/orgs/:orgId/activate", async (c) => {
  const user = c.get("user"); const org = await loadOrg(c); const now = isoNow(c.get("deps").now());
  // Reativar manualmente com a assinatura vencida há mais de 2 dias seria suspendido de novo pelo agendador: avisa em vez de enganar.
  const sub = await c.env.DB.prepare("SELECT valid_until FROM org_subscriptions WHERE organization_id = ? AND status = 'active'").bind(org.id).first<{ valid_until: string | null }>();
  const overdue = !!sub?.valid_until && Date.parse(sub.valid_until) < c.get("deps").now().getTime() - GRACE_DAYS * DAY;
  if (overdue) throw new HttpError(409, "payment_required", "A assinatura está vencida há mais de 2 dias. Registre o pagamento (ou ajuste o vencimento) para reativar.");
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE organizations SET status = 'active', suspended_reason = NULL, suspended_at = NULL, updated_at = ? WHERE id = ?").bind(now, org.id),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: user.id, action: "org.activated", entity: "organization", entityId: org.id, now }),
  ]);
  return c.json({ ok: true });
});

/** Exclusão definitiva da conta e de TODOS os dados da barbearia. Exige digitar o nome da conta. Mantém: histórico financeiro da plataforma e trilha de auditoria. */
platformRoutes.delete("/orgs/:orgId", async (c) => {
  await requireRecentLogin(c, c.get("user")); // ação crítica: senha de novo
  const user = c.get("user"); const org = await loadOrg(c); const now = isoNow(c.get("deps").now());
  const b = await parseBody(c, z.object({ confirmName: z.string().max(200) }).strict());
  if (b.confirmName.trim() !== org.name) throw new HttpError(400, "confirm_mismatch", "Digite o nome exato da barbearia para confirmar a exclusão");
  await c.env.DB.batch([
    ...(await purgeOrganizationStmts(c.env.DB, org.id, now)),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: user.id, action: "org.deleted", entity: "organization", entityId: org.id, details: { name: org.name }, now }),
  ]);
  return c.json({ ok: true });
});

// ---- Acessos (logins): suspender / ativar / excluir ----
interface UserRowP { id: string; email: string | null; display_name: string | null; status: string; created_at: string; orgs: string | null }

platformRoutes.get("/users", async (c) => {
  const q = parseQuery(c, z.object({ q: z.string().trim().max(80).optional() }));
  const like = `%${(q.q ?? "").replace(/[%_\\]/g, "")}%`;
  const { results } = await c.env.DB.prepare(
    `SELECT u.id AS id, u.email AS email, u.display_name AS display_name, u.status AS status, u.created_at AS created_at,
            (SELECT group_concat(o.name || ' (' || m.role || ')', ', ') FROM memberships m JOIN organizations o ON o.id = m.organization_id WHERE m.user_id = u.id AND m.status = 'active') AS orgs
       FROM users u WHERE u.email LIKE ? OR u.display_name LIKE ? ORDER BY u.created_at DESC LIMIT 50`,
  ).bind(like, like).all<UserRowP>(); // tenant-ok: users é escopo global (login), sem organização
  return c.json({ users: results });
});

async function loadTargetUser(c: { env: { DB: D1Database; PLATFORM_ADMIN_EMAILS?: string }; req: { param: (n: string) => string }; get: (k: "user") => { id: string } }): Promise<{ id: string; email: string | null; email_norm: string | null; email_verified: number }> {
  const id = c.req.param("userId");
  if (id === c.get("user").id) throw new HttpError(409, "self_action", "Você não pode alterar o seu próprio acesso por aqui");
  const u = await c.env.DB.prepare("SELECT id, email, email_norm, email_verified FROM users WHERE id = ?").bind(id).first<{ id: string; email: string | null; email_norm: string | null; email_verified: number }>(); // tenant-ok: users é escopo global
  if (!u) throw notFound();
  if (isPlatformAdmin(c.env, u)) throw new HttpError(409, "platform_admin", "Este acesso é de administrador da plataforma");
  return u;
}

platformRoutes.post("/users/:userId/suspend", async (c) => {
  const actor = c.get("user"); const u = await loadTargetUser(c); const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE users SET status = 'suspended', sessions_valid_after = ?, updated_at = ? WHERE id = ?").bind(Math.floor(c.get("deps").now().getTime() / 1000), now, u.id), // tenant-ok: users é escopo global
    auditStmt(c.env.DB, { orgId: null, actorUserId: actor.id, action: "user.suspended", entity: "user", entityId: u.id, now }),
  ]);
  return c.json({ ok: true });
});

platformRoutes.post("/users/:userId/activate", async (c) => {
  const actor = c.get("user"); const u = await loadTargetUser(c); const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE users SET status = 'active', updated_at = ? WHERE id = ?").bind(now, u.id), // tenant-ok: users é escopo global
    auditStmt(c.env.DB, { orgId: null, actorUserId: actor.id, action: "user.activated", entity: "user", entityId: u.id, now }),
  ]);
  return c.json({ ok: true });
});

/** "Excluir acesso": remove os vínculos com barbearias e dados pessoais do login e o bloqueia. A linha do usuário fica anonimizada (referências históricas continuam válidas). */
platformRoutes.delete("/users/:userId", async (c) => {
  await requireRecentLogin(c, c.get("user")); // ação crítica: senha de novo
  const actor = c.get("user"); const u = await loadTargetUser(c); const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    ...anonymizeUserStmts(c.env.DB, u.id, Math.floor(c.get("deps").now().getTime() / 1000), now, { freeLogin: false }),
    auditStmt(c.env.DB, { orgId: null, actorUserId: actor.id, action: "user.deleted", entity: "user", entityId: u.id, now }),
  ]);
  return c.json({ ok: true });
});

// ---- Configurações (PIX do desenvolvedor, WhatsApp do suporte) ----
const settingsBody = z.object({
  pixKey: z.string().trim().max(120).default(""),
  pixName: z.string().trim().max(25).default(""),
  pixCity: z.string().trim().max(15).default(""),
  pixLink: z.string().trim().max(400).default("").refine((v) => v === "" || /^https:\/\//.test(v), "O link do PIX deve começar com https://"),
  supportWhatsapp: z.string().trim().regex(/^(\d{10,15})?$/, "WhatsApp: só números com DDI e DDD (ex.: 5575999660733)").default(""),
}).strict();

platformRoutes.get("/settings", async (c) => {
  const s = await loadSettings(c.env.DB);
  return c.json({ pixKey: s.pix_key ?? "", pixName: s.pix_name ?? "", pixCity: s.pix_city ?? "", pixLink: s.pix_link ?? "", supportWhatsapp: s.support_whatsapp ?? "" });
});

platformRoutes.put("/settings", async (c) => {
  await requireRecentLogin(c, c.get("user")); // ação crítica: senha de novo
  const user = c.get("user"); const b = await parseBody(c, settingsBody); const now = isoNow(c.get("deps").now());
  const entries: [string, string][] = [["pix_key", b.pixKey], ["pix_name", b.pixName], ["pix_city", b.pixCity], ["pix_link", b.pixLink], ["support_whatsapp", b.supportWhatsapp]];
  await c.env.DB.batch([
    ...entries.map(([k, v]) => v === ""
      ? c.env.DB.prepare("DELETE FROM platform_settings WHERE key = ?").bind(k)
      : c.env.DB.prepare("INSERT INTO platform_settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at").bind(k, v, now)),
    auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "platform.settings_updated", entity: "platform_settings", now }),
  ]);
  await alertAdmins(c.env.DB, c.env, "Dados do PIX/suporte alterados", `As configurações de recebimento da plataforma foram alteradas por ${user.email ?? "um administrador"}. Confira em Painel do desenvolvedor › PIX e suporte.`, now);
  const s = await loadSettings(c.env.DB);
  return c.json({ ok: true, preview: paymentInfo(s, 25000, "preview") });
});

// pré-visualização do PIX com um valor (usada pela tela para conferir o "copia e cola")
platformRoutes.get("/pix-preview", async (c) => {
  const s = await loadSettings(c.env.DB);
  if (!s.pix_key || !s.pix_name || !s.pix_city) return c.json({ pix: null });
  return c.json({ pix: pixPayload({ key: s.pix_key, name: s.pix_name, city: s.pix_city, amountCents: 25000 }) });
});

// ---- LGPD: pedidos dos titulares ----
platformRoutes.get("/privacy-requests", async (c) => {
  const { results } = await c.env.DB.prepare(
    "SELECT id, protocol, contact_email, kind, message, status, response, due_at, created_at, updated_at FROM privacy_requests ORDER BY (status IN ('open','in_progress')) DESC, due_at LIMIT 200",
  ).all();
  return c.json({ requests: results });
});
platformRoutes.patch("/privacy-requests/:id", async (c) => {
  const actor = c.get("user"); const now = isoNow(c.get("deps").now());
  const b = await parseBody(c, z.object({ status: z.enum(["open", "in_progress", "done", "rejected"]), response: z.string().trim().max(2000).nullable().optional() }).strict());
  const r = await c.env.DB.prepare("SELECT id, protocol, user_id FROM privacy_requests WHERE id = ?").bind(c.req.param("id")).first<{ id: string; protocol: string; user_id: string | null }>();
  if (!r) throw notFound();
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE privacy_requests SET status = ?, response = COALESCE(?, response), updated_at = ? WHERE id = ?").bind(b.status, b.response ?? null, now, r.id),
    auditStmt(c.env.DB, { orgId: null, actorUserId: actor.id, action: "privacy_request.updated", entity: "privacy_request", entityId: r.protocol, details: { status: b.status }, now }),
    ...(r.user_id ? [notifyStmt(c.env.DB, { userId: r.user_id, orgId: null, kind: "privacy", title: `Pedido ${r.protocol}: ${({ open: "aberto", in_progress: "em análise", done: "concluído", rejected: "não atendido" } as const)[b.status]}`, body: b.response ?? undefined, now })] : []),
  ]);
  return c.json({ ok: true });
});

// ---- Incidentes de segurança (registro por 5 anos; aviso aos afetados) ----
const incidentBody = z.object({
  title: z.string().trim().min(3).max(160),
  severity: z.enum(["low", "medium", "high", "critical"]),
  status: z.enum(["open", "contained", "closed"]).default("open"),
  detectedAt: z.string().max(40),
  description: z.string().trim().min(3).max(4000),
  dataCategories: z.string().trim().max(1000).nullable().optional(),
  affectedOrgIds: z.array(z.string().min(10).max(64)).max(5000).nullable().optional(),
  measures: z.string().trim().max(4000).nullable().optional(),
  anpdNotifiedAt: z.string().max(40).nullable().optional(),
}).strict();
const isoOk = (v: string | null | undefined) => v == null || !Number.isNaN(Date.parse(v));

platformRoutes.get("/incidents", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT * FROM security_incidents ORDER BY detected_at DESC LIMIT 200").all();
  return c.json({ incidents: results });
});
platformRoutes.post("/incidents", async (c) => {
  const actor = c.get("user"); const now = isoNow(c.get("deps").now());
  const b = await parseBody(c, incidentBody);
  if (!isoOk(b.detectedAt) || !isoOk(b.anpdNotifiedAt)) throw new HttpError(400, "validation_error", "Data inválida");
  const id = newId();
  await c.env.DB.batch([
    c.env.DB.prepare(
      `INSERT INTO security_incidents (id, title, severity, status, detected_at, description, data_categories, affected_org_ids, measures, anpd_notified_at, holders_notified_at, created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?)`,
    ).bind(id, b.title, b.severity, b.status, b.detectedAt, b.description, b.dataCategories ?? null, b.affectedOrgIds ? JSON.stringify(b.affectedOrgIds) : null, b.measures ?? null, b.anpdNotifiedAt ?? null, actor.id, now, now),
    auditStmt(c.env.DB, { orgId: null, actorUserId: actor.id, action: "incident.created", entity: "security_incident", entityId: id, details: { severity: b.severity }, now }),
  ]);
  return c.json({ id }, 201);
});
platformRoutes.patch("/incidents/:id", async (c) => {
  const actor = c.get("user"); const now = isoNow(c.get("deps").now());
  const b = await parseBody(c, incidentBody.partial().strict());
  if (!isoOk(b.detectedAt) || !isoOk(b.anpdNotifiedAt)) throw new HttpError(400, "validation_error", "Data inválida");
  const cur = await c.env.DB.prepare("SELECT id FROM security_incidents WHERE id = ?").bind(c.req.param("id")).first();
  if (!cur) throw notFound();
  await c.env.DB.batch([
    c.env.DB.prepare(
      `UPDATE security_incidents SET title = COALESCE(?, title), severity = COALESCE(?, severity), status = COALESCE(?, status), detected_at = COALESCE(?, detected_at),
              description = COALESCE(?, description), data_categories = COALESCE(?, data_categories), affected_org_ids = COALESCE(?, affected_org_ids),
              measures = COALESCE(?, measures), anpd_notified_at = COALESCE(?, anpd_notified_at), updated_at = ? WHERE id = ?`,
    ).bind(b.title ?? null, b.severity ?? null, b.status ?? null, b.detectedAt ?? null, b.description ?? null, b.dataCategories ?? null,
      b.affectedOrgIds ? JSON.stringify(b.affectedOrgIds) : null, b.measures ?? null, b.anpdNotifiedAt ?? null, now, c.req.param("id")),
    auditStmt(c.env.DB, { orgId: null, actorUserId: actor.id, action: "incident.updated", entity: "security_incident", entityId: c.req.param("id"), now }),
  ]);
  return c.json({ ok: true });
});
/**
 * Avisa no app os afetados por um incidente: os donos e a equipe das barbearias atingidas (ou de todas, se o incidente não
 * listar barbearias). Envio só com confirmação explícita, depois de o texto ter sido revisado (por quem responde pela LGPD).
 */
platformRoutes.post("/incidents/:id/notify", async (c) => {
  const actor = c.get("user"); const now = isoNow(c.get("deps").now());
  const b = await parseBody(c, z.object({ confirm: z.literal(true), message: z.string().trim().min(20).max(1500) }).strict());
  const inc = await c.env.DB.prepare("SELECT id, title, affected_org_ids FROM security_incidents WHERE id = ?").bind(c.req.param("id")).first<{ id: string; title: string; affected_org_ids: string | null }>();
  if (!inc) throw notFound();
  const orgIds = inc.affected_org_ids ? (JSON.parse(inc.affected_org_ids) as string[]) : null;
  const { results } = orgIds
    ? await c.env.DB.prepare(`SELECT DISTINCT m.user_id AS id FROM memberships m WHERE m.status = 'active' AND m.user_id IS NOT NULL AND m.organization_id IN (SELECT value FROM json_each(?))`).bind(JSON.stringify(orgIds)).all<{ id: string }>() // tenant-ok: aviso de incidente às barbearias listadas (json_each sobre organization_id)
    : await c.env.DB.prepare("SELECT DISTINCT user_id AS id FROM memberships WHERE status = 'active' AND user_id IS NOT NULL").all<{ id: string }>(); // tenant-ok: incidente geral, aviso a todas as equipes
  const stmts = results.map((u) => notifyStmt(c.env.DB, { userId: u.id, orgId: null, kind: "security_incident", title: "Aviso de segurança", body: b.message, now }));
  for (let i = 0; i < stmts.length; i += 90) await c.env.DB.batch(stmts.slice(i, i + 90));
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE security_incidents SET holders_notified_at = ?, updated_at = ? WHERE id = ?").bind(now, now, inc.id),
    auditStmt(c.env.DB, { orgId: null, actorUserId: actor.id, action: "incident.holders_notified", entity: "security_incident", entityId: inc.id, details: { recipients: results.length }, now }),
  ]);
  return c.json({ ok: true, recipients: results.length });
});

/** Eventos de segurança recentes (para o administrador acompanhar): ações sensíveis da trilha de auditoria. */
platformRoutes.get("/security-events", async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT a.action, a.entity, a.entity_id, a.created_at, a.organization_id, u.email AS actor_email FROM audit_logs a LEFT JOIN users u ON u.id = a.actor_user_id
      WHERE a.action IN ('mfa.locked','mfa.disabled','mfa.enabled','mfa.recovery_used','session.revoked_all','user.deleted','user.deleted_by_holder','user.suspended',
                         'org.deleted','org.deleted_by_owner','customer.exported','user.exported','incident.created','incident.holders_notified','privacy_request.created','member.added','member.updated','member.removed',
                         'customer.bulk_read','session.revoked_password_change','platform.settings_updated','platform.payment_voided')
      ORDER BY a.created_at DESC LIMIT 200`,
  ).all(); // tenant-ok: visão da plataforma sobre a trilha de auditoria (administrador com 2FA)
  return c.json({ events: results });
});
