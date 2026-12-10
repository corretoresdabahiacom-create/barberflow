import { Hono } from "hono";
import { z } from "zod";
import { PAYMENT_METHODS } from "@naregua/shared";
import type { AppEnv } from "../auth/middleware";
import { requirePerm } from "../auth/rbac";
import { auditStmt } from "../lib/audit";
import { HttpError, notFound, parseBody, parseQuery } from "../lib/http";
import { isoNow, newId } from "../lib/util";

export const clubRoutes = new Hono<AppEnv>();

const DAY = 86400_000;
const dateStr = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const addDays = (d: string, n: number): string => new Date(Date.parse(`${d}T12:00:00Z`) + n * DAY).toISOString().slice(0, 10);
const todayStr = (now: Date): string => new Date(now.getTime() - 3 * 3600_000).toISOString().slice(0, 10); // fuso do Brasil (UTC-3), suficiente para vencimentos por dia

/** Pendente / Vencido / Pago, como no concorrente. */
function chargeStatus(paidAt: string | null, due: string, today: string): "paid" | "overdue" | "pending" {
  if (paidAt) return "paid";
  return due < today ? "overdue" : "pending";
}

const planBody = z.object({
  name: z.string().trim().min(2).max(80),
  priceCents: z.number().int().min(0).max(100_000_000),
  periodDays: z.number().int().min(7).max(366).default(30),
  benefits: z.string().trim().max(500).nullable().optional(),
}).strict();

clubRoutes.get("/club/plans", async (c) => {
  requirePerm(c.get("org"), "org.manage");
  const { results } = await c.env.DB.prepare(
    `SELECT p.id, p.name, p.price_cents, p.period_days, p.benefits, p.status,
            (SELECT COUNT(*) FROM club_members m WHERE m.organization_id = p.organization_id AND m.plan_id = p.id AND m.status = 'active') AS members
       FROM club_plans p WHERE p.organization_id = ? ORDER BY p.status, p.name`,
  ).bind(c.get("org").id).all();
  return c.json({ plans: results });
});

clubRoutes.post("/club/plans", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, planBody);
  const now = isoNow(c.get("deps").now());
  const id = newId();
  await c.env.DB.batch([
    c.env.DB.prepare("INSERT INTO club_plans (id, organization_id, name, price_cents, period_days, benefits, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, org.id, b.name, b.priceCents, b.periodDays, b.benefits ?? null, now, now),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: c.get("user").id, action: "club.plan_created", entity: "club_plan", entityId: id, now }),
  ]);
  return c.json({ id }, 201);
});

clubRoutes.patch("/club/plans/:id", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, planBody.partial().extend({ status: z.enum(["active", "archived"]).optional() }).strict());
  const cols: Record<string, string | number | null | undefined> = { name: b.name, price_cents: b.priceCents, period_days: b.periodDays, benefits: b.benefits, status: b.status };
  const entries = Object.entries(cols).filter(([, v]) => v !== undefined) as [string, string | number | null][];
  if (!entries.length) throw new HttpError(400, "validation_error", "Nada para atualizar");
  const now = isoNow(c.get("deps").now());
  const set = entries.map(([k]) => `${k} = ?`).join(", ");
  const r = await c.env.DB.prepare(`UPDATE club_plans SET ${set}, updated_at = ? WHERE organization_id = ? AND id = ?`)
    .bind(...entries.map(([, v]) => v), now, org.id, c.req.param("id")).run();
  if (!r.meta.changes) throw notFound();
  return c.json({ ok: true });
});

// Assinantes com a cobrança em aberto mais antiga.
clubRoutes.get("/club/members", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const today = todayStr(c.get("deps").now());
  const { results } = await c.env.DB.prepare(
    `SELECT m.id, m.status, m.started_at, m.customer_id, cu.name AS customer_name, cu.phone AS customer_phone,
            p.id AS plan_id, p.name AS plan_name, p.price_cents,
            (SELECT ch.id FROM club_charges ch WHERE ch.organization_id = m.organization_id AND ch.member_id = m.id AND ch.paid_at IS NULL ORDER BY ch.due_date LIMIT 1) AS charge_id,
            (SELECT ch.due_date FROM club_charges ch WHERE ch.organization_id = m.organization_id AND ch.member_id = m.id AND ch.paid_at IS NULL ORDER BY ch.due_date LIMIT 1) AS due_date
       FROM club_members m
       JOIN club_plans p ON p.organization_id = m.organization_id AND p.id = m.plan_id
       JOIN customers cu ON cu.organization_id = m.organization_id AND cu.id = m.customer_id
      WHERE m.organization_id = ? ORDER BY m.status, cu.name`,
  ).bind(org.id).all<{ due_date: string | null; [k: string]: unknown }>();
  return c.json({ members: results.map((m) => ({ ...m, charge_status: m.due_date ? chargeStatus(null, m.due_date, today) : "paid" })) });
});

clubRoutes.post("/club/members", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, z.object({ planId: z.string().min(10).max(64), customerId: z.string().min(10).max(64), firstDueDate: dateStr.optional() }).strict());
  const now = c.get("deps").now();
  const plan = await c.env.DB.prepare("SELECT price_cents, status FROM club_plans WHERE organization_id = ? AND id = ?").bind(org.id, b.planId).first<{ price_cents: number; status: string }>();
  if (!plan || plan.status !== "active") throw notFound();
  const cust = await c.env.DB.prepare("SELECT id FROM customers WHERE organization_id = ? AND id = ?").bind(org.id, b.customerId).first();
  if (!cust) throw notFound();
  const dup = await c.env.DB.prepare("SELECT id FROM club_members WHERE organization_id = ? AND customer_id = ? AND status <> 'cancelled'").bind(org.id, b.customerId).first();
  if (dup) throw new HttpError(409, "already_member", "Este cliente já participa do clube");
  const id = newId();
  const iso = isoNow(now);
  await c.env.DB.batch([
    c.env.DB.prepare("INSERT INTO club_members (id, organization_id, plan_id, customer_id, started_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(id, org.id, b.planId, b.customerId, iso, iso, iso),
    c.env.DB.prepare("INSERT INTO club_charges (id, organization_id, member_id, amount_cents, due_date, created_at) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(newId(), org.id, id, plan.price_cents, b.firstDueDate ?? todayStr(now), iso),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: c.get("user").id, action: "club.member_added", entity: "club_member", entityId: id, now: iso }),
  ]);
  return c.json({ id }, 201);
});

clubRoutes.patch("/club/members/:id", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, z.object({ status: z.enum(["active", "paused", "cancelled"]) }).strict());
  const r = await c.env.DB.prepare("UPDATE club_members SET status = ?, updated_at = ? WHERE organization_id = ? AND id = ?").bind(b.status, isoNow(c.get("deps").now()), org.id, c.req.param("id")).run();
  if (!r.meta.changes) throw notFound();
  return c.json({ ok: true });
});

// Tabela de cobranças (Pendente / Vencido / Pago).
clubRoutes.get("/club/charges", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const q = parseQuery(c, z.object({ status: z.enum(["pending", "overdue", "paid"]).optional() }));
  const today = todayStr(c.get("deps").now());
  const { results } = await c.env.DB.prepare(
    `SELECT ch.id, ch.amount_cents, ch.due_date, ch.paid_at, ch.method, m.id AS member_id, cu.name AS customer_name, cu.phone AS customer_phone, p.name AS plan_name
       FROM club_charges ch
       JOIN club_members m ON m.organization_id = ch.organization_id AND m.id = ch.member_id
       JOIN customers cu ON cu.organization_id = m.organization_id AND cu.id = m.customer_id
       JOIN club_plans p ON p.organization_id = m.organization_id AND p.id = m.plan_id
      WHERE ch.organization_id = ? ORDER BY ch.due_date DESC LIMIT 300`,
  ).bind(org.id).all<{ paid_at: string | null; due_date: string; [k: string]: unknown }>();
  const rows = results.map((r) => ({ ...r, status: chargeStatus(r.paid_at, r.due_date, today) })).filter((r) => !q.status || r.status === q.status);
  return c.json({ charges: rows });
});

// Marca como paga e gera a próxima cobrança (uma única vez: repetir devolve 409).
clubRoutes.post("/club/charges/:id/pay", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, z.object({ method: z.enum(PAYMENT_METHODS) }).strict());
  const now = c.get("deps").now();
  const iso = isoNow(now);
  const ch = await c.env.DB.prepare(
    `SELECT ch.id, ch.member_id, ch.due_date, ch.paid_at, m.status AS member_status, p.price_cents, p.period_days
       FROM club_charges ch
       JOIN club_members m ON m.organization_id = ch.organization_id AND m.id = ch.member_id
       JOIN club_plans p ON p.organization_id = m.organization_id AND p.id = m.plan_id
      WHERE ch.organization_id = ? AND ch.id = ?`,
  ).bind(org.id, c.req.param("id")).first<{ id: string; member_id: string; due_date: string; paid_at: string | null; member_status: string; price_cents: number; period_days: number }>();
  if (!ch) throw notFound();
  const upd = await c.env.DB.prepare("UPDATE club_charges SET paid_at = ?, method = ? WHERE organization_id = ? AND id = ? AND paid_at IS NULL").bind(iso, b.method, org.id, ch.id).run();
  if (!upd.meta.changes) throw new HttpError(409, "already_paid", "Esta cobrança já foi paga");
  const stmts = [auditStmt(c.env.DB, { orgId: org.id, actorUserId: c.get("user").id, action: "club.charge_paid", entity: "club_charge", entityId: ch.id, details: { method: b.method }, now: iso })];
  if (ch.member_status === "active") {
    const base = ch.due_date > todayStr(now) ? ch.due_date : todayStr(now);
    stmts.push(c.env.DB.prepare("INSERT INTO club_charges (id, organization_id, member_id, amount_cents, due_date, created_at) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(newId(), org.id, ch.member_id, ch.price_cents, addDays(base, ch.period_days), iso));
  }
  await c.env.DB.batch(stmts);
  return c.json({ ok: true });
});

// Clientes com assinatura ativa (filtro "Com clube / Sem clube" da agenda).
clubRoutes.get("/club/active-customers", async (c) => {
  requirePerm(c.get("org"), "agenda.read");
  const { results } = await c.env.DB.prepare("SELECT customer_id FROM club_members WHERE organization_id = ? AND status = 'active'").bind(c.get("org").id).all<{ customer_id: string }>();
  return c.json({ customerIds: results.map((r) => r.customer_id) });
});
