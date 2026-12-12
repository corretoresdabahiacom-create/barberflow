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

/** Administração da plataforma (você, operador do SaaS): planos e assinaturas. Lista de e-mails por variável de ambiente. */
export const platformRoutes = new Hono<AppEnv>();
platformRoutes.use("*", requireAuth);

/** Desenvolvedor/proprietário da plataforma: sempre administrador (acesso total), além dos e-mails em PLATFORM_ADMIN_EMAILS. Exige e-mail verificado. */
export const OWNER_ADMIN_EMAILS = ["nalmdpro@gmail.com"];

export function isPlatformAdmin(env: { PLATFORM_ADMIN_EMAILS?: string }, user: { email_norm: string | null; email_verified: number }): boolean {
  if (user.email_verified !== 1 || !user.email_norm) return false;
  const list = [...OWNER_ADMIN_EMAILS, ...String(env.PLATFORM_ADMIN_EMAILS ?? "").split(",")].map((s) => normalizeEmail(s.trim())).filter(Boolean);
  return list.includes(user.email_norm);
}

// Quem não é administrador recebe 404 (não revela que a área existe).
platformRoutes.use("*", createMiddleware<AppEnv>(async (c, next) => {
  if (!isPlatformAdmin(c.env, c.get("user"))) throw notFound();
  await next();
}));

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
  const user = c.get("user"); const org = await loadOrg(c); const now = isoNow(c.get("deps").now());
  const b = await parseBody(c, z.object({ confirmName: z.string().max(200) }).strict());
  if (b.confirmName.trim() !== org.name) throw new HttpError(400, "confirm_mismatch", "Digite o nome exato da barbearia para confirmar a exclusão");
  const { results } = await c.env.DB.prepare(
    "SELECT DISTINCT m.name AS name FROM sqlite_master m JOIN pragma_table_info(m.name) p WHERE m.type = 'table' AND p.name = 'organization_id' AND m.name NOT IN ('audit_logs', 'platform_payments', 'organizations')",
  ).all<{ name: string }>(); // tenant-ok: lista as tabelas que têm organization_id para apagar os dados da conta excluída
  const tables = results.map((r) => r.name).filter((n) => /^[a-z_]+$/.test(n));
  const del = (t: string) => c.env.DB.prepare("DELETE FROM " + t + " WHERE organization_id = ?").bind(org.id); // tenant-ok: tabela vem de sqlite_master (validada) e o filtro é organization_id
  await c.env.DB.batch([
    c.env.DB.prepare("PRAGMA defer_foreign_keys = ON"),
    c.env.DB.prepare("DELETE FROM network_members WHERE network_id IN (SELECT id FROM networks WHERE admin_organization_id = ?)").bind(org.id), // tenant-ok: redes administradas pela conta excluída (organization_id da rede = admin_organization_id)
    c.env.DB.prepare("DELETE FROM networks WHERE admin_organization_id = ?").bind(org.id), // tenant-ok: redes administradas pela conta excluída
    ...tables.map(del),
    c.env.DB.prepare("DELETE FROM organizations WHERE id = ?").bind(org.id), // tenant-ok: linha-alvo da exclusão
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: user.id, action: "org.deleted", entity: "organization", entityId: org.id, details: { name: org.name, tables: tables.length }, now }),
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
  const actor = c.get("user"); const u = await loadTargetUser(c); const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE memberships SET status = 'suspended' WHERE user_id = ?").bind(u.id), // tenant-ok: vínculos do usuário excluído (todas as organizações)
    c.env.DB.prepare("DELETE FROM customer_accounts WHERE user_id = ?").bind(u.id), // tenant-ok: vínculos de cliente do usuário excluído
    c.env.DB.prepare("DELETE FROM push_subscriptions WHERE user_id = ?").bind(u.id),
    c.env.DB.prepare("DELETE FROM notifications WHERE user_id = ?").bind(u.id),
    c.env.DB.prepare("DELETE FROM user_appearance WHERE user_id = ?").bind(u.id),
    c.env.DB.prepare("UPDATE users SET status = 'suspended', email = NULL, email_norm = NULL, email_verified = 0, display_name = NULL, sessions_valid_after = ?, updated_at = ? WHERE id = ?").bind(Math.floor(c.get("deps").now().getTime() / 1000) + 1, now, u.id), // tenant-ok: users é escopo global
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
  const user = c.get("user"); const b = await parseBody(c, settingsBody); const now = isoNow(c.get("deps").now());
  const entries: [string, string][] = [["pix_key", b.pixKey], ["pix_name", b.pixName], ["pix_city", b.pixCity], ["pix_link", b.pixLink], ["support_whatsapp", b.supportWhatsapp]];
  await c.env.DB.batch([
    ...entries.map(([k, v]) => v === ""
      ? c.env.DB.prepare("DELETE FROM platform_settings WHERE key = ?").bind(k)
      : c.env.DB.prepare("INSERT INTO platform_settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at").bind(k, v, now)),
    auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "platform.settings_updated", entity: "platform_settings", now }),
  ]);
  const s = await loadSettings(c.env.DB);
  return c.json({ ok: true, preview: paymentInfo(s, 25000, "preview") });
});

// pré-visualização do PIX com um valor (usada pela tela para conferir o "copia e cola")
platformRoutes.get("/pix-preview", async (c) => {
  const s = await loadSettings(c.env.DB);
  if (!s.pix_key || !s.pix_name || !s.pix_city) return c.json({ pix: null });
  return c.json({ pix: pixPayload({ key: s.pix_key, name: s.pix_name, city: s.pix_city, amountCents: 25000 }) });
});
