import { loadSettings, paymentInfo } from "../domain/billing";
import { Hono } from "hono";
import { z } from "zod";
import { normalizeEmail, normalizePhone, ROLE_PERMISSIONS, type Role } from "@naregua/shared";
import { requireAuth, type AppEnv } from "../auth/middleware";
import { assertBookingLimit, cancelAppointment, createAppointment, getAppointment, rescheduleAppointment, type UnitRow } from "../domain/booking";
import { audit, auditStmt } from "../lib/audit";
import { HttpError, notFound, parseBody, rateLimit } from "../lib/http";
import { appearanceOf, assertLegible, customSchema, themeSchema } from "../lib/appearance";
import { inviteCutoff, isoNow, newId } from "../lib/util";
import { meExtraRoutes } from "./meExtra";
import { loadPublicUnit } from "./public";
import { styleRoutes } from "./style";
import { securityRoutes } from "./security";

export const meRoutes = new Hono<AppEnv>();
meRoutes.use("*", requireAuth);
meRoutes.route("/", styleRoutes);
meRoutes.route("/", securityRoutes);

// Tema PESSOAL do painel: independente da identidade pública da barbearia (org_branding) e restrito ao próprio usuário.
meRoutes.get("/appearance", async (c) => {
  const r = await c.env.DB.prepare("SELECT theme, custom FROM user_appearance WHERE user_id = ?").bind(c.get("user").id).first<{ theme: string; custom: string | null }>();
  c.header("Cache-Control", "no-store");
  return c.json({ saved: !!r, ...appearanceOf(r) });
});
meRoutes.put("/appearance", async (c) => {
  const user = c.get("user");
  const b = await parseBody(c, z.object({ theme: themeSchema, custom: customSchema.nullable().optional() }).strict());
  assertLegible(b.theme, b.custom ?? null);
  await c.env.DB.prepare(
    `INSERT INTO user_appearance (user_id, theme, custom, updated_at) VALUES (?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET theme = excluded.theme, custom = excluded.custom, updated_at = excluded.updated_at`,
  ).bind(user.id, b.theme, b.custom ? JSON.stringify(b.custom) : null, isoNow(c.get("deps").now())).run();
  return c.json({ ok: true });
});
meRoutes.delete("/appearance", async (c) => {
  await c.env.DB.prepare("DELETE FROM user_appearance WHERE user_id = ?").bind(c.get("user").id).run();
  return c.json({ ok: true });
});

/**
 * Convites pendentes viram vínculos ativos e registros de cliente com o MESMO e-mail
 * VERIFICADO pelo provedor de login são ligados à conta. Telefone digitado nunca vincula.
 */
async function claimByVerifiedEmail(db: D1Database, userId: string, emailNorm: string, now: string): Promise<void> {
  await db.batch([
    db
      .prepare(
        `UPDATE memberships SET user_id = ?, status = 'active', updated_at = ?
          WHERE user_id IS NULL AND invited_email = ? AND status = 'invited' AND created_at > ?
            AND NOT EXISTS (SELECT 1 FROM memberships m2 WHERE m2.organization_id = memberships.organization_id
                              AND m2.user_id = ? AND IFNULL(m2.unit_id,'') = IFNULL(memberships.unit_id,''))`,
      )
      .bind(userId, now, emailNorm, inviteCutoff(now), userId),
    db
      .prepare(
        `INSERT OR IGNORE INTO customer_accounts (id, user_id, organization_id, customer_id, method, verified_at, created_at)
         SELECT lower(hex(randomblob(16))), ?, c.organization_id, c.id, 'verified_email', ?, ?
           FROM customers c WHERE c.email_norm = ? AND c.status = 'active'`,
      )
      .bind(userId, now, now, emailNorm),
  ]);
}

meRoutes.get("/", async (c) => {
  const user = c.get("user");
  const now = isoNow(c.get("deps").now());
  if (user.email_verified === 1 && user.email_norm) {
    await claimByVerifiedEmail(c.env.DB, user.id, user.email_norm, now);
  }
  const { results: ms } = await c.env.DB.prepare(
    `SELECT m.id, m.organization_id, o.name AS organization_name, m.unit_id, u.name AS unit_name, u.slug AS unit_slug,
            m.role, m.can_receive_payments
       FROM memberships m
       JOIN organizations o ON o.id = m.organization_id AND o.status = 'active'
       LEFT JOIN units u ON u.organization_id = m.organization_id AND u.id = m.unit_id
      WHERE m.user_id = ? AND m.status = 'active'
      ORDER BY o.name`,
  )
    .bind(user.id)
    .all<{ id: string; organization_id: string; organization_name: string; unit_id: string | null; unit_name: string | null; unit_slug: string | null; role: Role; can_receive_payments: number }>();
  // Contas suspensas das quais o usuário é proprietário: a tela mostra como regularizar (PIX/WhatsApp) em vez de "sumir".
  const { results: sus } = await c.env.DB.prepare(
    `SELECT o.id AS id, o.name AS name, o.suspended_reason AS reason, COALESCE(p.price_cents, 25000) AS price_cents, COALESCE(p.name, 'Básico') AS plan_name, s.valid_until AS valid_until
       FROM memberships m JOIN organizations o ON o.id = m.organization_id AND o.status = 'suspended'
       LEFT JOIN org_subscriptions s ON s.organization_id = o.id LEFT JOIN plans p ON p.id = s.plan_id
      WHERE m.user_id = ? AND m.role = 'owner' AND m.status = 'active'`,
  ).bind(user.id).all<{ id: string; name: string; reason: string | null; price_cents: number; plan_name: string; valid_until: string | null }>();
  const settings = sus.length ? await loadSettings(c.env.DB) : {};
  const links = await c.env.DB.prepare("SELECT COUNT(*) AS n FROM customer_accounts WHERE user_id = ?").bind(user.id).first<{ n: number }>();

  c.header("Cache-Control", "no-store");
  return c.json({
    user: { id: user.id, email: user.email, emailVerified: user.email_verified === 1, name: user.display_name, termsVersion: user.terms_version ?? null, termsAcceptedAt: user.terms_accepted_at ?? null },
    memberships: ms.map((m) => ({
      id: m.id, organizationId: m.organization_id, organizationName: m.organization_name, unitId: m.unit_id,
      unitName: m.unit_name, unitSlug: m.unit_slug, role: m.role,
      permissions: [...ROLE_PERMISSIONS[m.role], ...(m.can_receive_payments ? ["payment.create"] : [])],
    })),
    suspendedOrganizations: sus.map((o) => ({ id: o.id, name: o.name, reason: o.reason, planName: o.plan_name, priceCents: o.price_cents, validUntil: o.valid_until, billing: paymentInfo(settings, o.price_cents, o.id) })),
    customerLinks: links?.n ?? 0,
  });
});

/**
 * Registra o aceite dos Termos de Uso e da Política de Privacidade (checkbox no cadastro/login).
 * A versão é a do texto exibido no app (LEGAL_VERSION); cada aceite também fica na auditoria, que é append-only.
 */
meRoutes.post("/terms", async (c) => {
  const user = c.get("user");
  const b = await parseBody(c, z.object({ version: z.string().trim().min(1).max(40).regex(/^[\w.-]+$/) }).strict());
  const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE users SET terms_version = ?, terms_accepted_at = ?, updated_at = ? WHERE id = ?").bind(b.version, now, now, user.id),
    auditStmt(c.env.DB, { orgId: null, actorUserId: user.id, action: "user.terms_accepted", entity: "user", entityId: user.id, details: { version: b.version }, ip: c.req.header("cf-connecting-ip") ?? null, now }),
  ]);
  return c.json({ ok: true, version: b.version, acceptedAt: now });
});

meRoutes.post("/sessions/revoke", async (c) => {
  const user = c.get("user");
  const nowSec = Math.floor(c.get("deps").now().getTime() / 1000) + 1;
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE users SET sessions_valid_after = ?, updated_at = ? WHERE id = ?").bind(nowSec, isoNow(c.get("deps").now()), user.id),
    c.env.DB.prepare("UPDATE auth_sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL").bind(isoNow(c.get("deps").now()), user.id),
  ]);
  await audit(c.env.DB, { orgId: null, actorUserId: user.id, action: "session.revoked_all", entity: "user", entityId: user.id, now: isoNow(c.get("deps").now()) });
  return c.json({ ok: true });
});

// ---------- Notificações (central interna) ----------
meRoutes.get("/notifications", async (c) => {
  const user = c.get("user");
  const { results } = await c.env.DB.prepare(
    "SELECT id, kind, title, body, read_at, created_at FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50",
  )
    .bind(user.id)
    .all();
  const unread = await c.env.DB.prepare("SELECT COUNT(*) AS n FROM notifications WHERE user_id = ? AND read_at IS NULL")
    .bind(user.id)
    .first<{ n: number }>();
  c.header("Cache-Control", "no-store");
  return c.json({ notifications: results, unread: unread?.n ?? 0 });
});

meRoutes.post("/notifications/read-all", async (c) => {
  await c.env.DB.prepare("UPDATE notifications SET read_at = ? WHERE user_id = ? AND read_at IS NULL")
    .bind(isoNow(c.get("deps").now()), c.get("user").id)
    .run();
  return c.json({ ok: true });
});

meRoutes.post("/notifications/:id/read", async (c) => {
  const r = await c.env.DB.prepare("UPDATE notifications SET read_at = ? WHERE id = ? AND user_id = ? AND read_at IS NULL")
    .bind(isoNow(c.get("deps").now()), c.req.param("id"), c.get("user").id)
    .run();
  if (!r.meta.changes) {
    const exists = await c.env.DB.prepare("SELECT 1 AS x FROM notifications WHERE id = ? AND user_id = ?").bind(c.req.param("id"), c.get("user").id).first();
    if (!exists) throw notFound();
  }
  return c.json({ ok: true });
});

// ---------- Portal do cliente ----------
meRoutes.get("/appointments", async (c) => {
  const user = c.get("user");
  const { results } = await c.env.DB.prepare(
    `SELECT a.id, a.organization_id, a.starts_at, a.ends_at, a.status, a.total_cents,
            o.name AS organization_name, u.name AS unit_name, u.slug AS unit_slug, u.cancel_window_min,
            u.address AS unit_address, u.phone AS unit_phone, u.timezone AS unit_timezone,
            a.professional_id, p.name AS professional_name,
            (SELECT group_concat(i.name, ', ') FROM appointment_items i WHERE i.organization_id = a.organization_id AND i.appointment_id = a.id) AS services,
            (SELECT group_concat(i.service_id, ',') FROM appointment_items i WHERE i.organization_id = a.organization_id AND i.appointment_id = a.id AND i.service_id IS NOT NULL) AS service_ids
       FROM customer_accounts ca
       JOIN appointments a ON a.organization_id = ca.organization_id AND a.customer_id = ca.customer_id
       JOIN organizations o ON o.id = a.organization_id
       JOIN units u ON u.organization_id = a.organization_id AND u.id = a.unit_id
       JOIN professionals p ON p.organization_id = a.organization_id AND p.id = a.professional_id
      WHERE ca.user_id = ?
      ORDER BY a.starts_at DESC LIMIT 100`,
  )
    .bind(user.id)
    .all();
  c.header("Cache-Control", "no-store");
  return c.json({ appointments: results });
});

async function ownAppointment(c: { env: { DB: D1Database } }, userId: string, id: string) {
  const link = await c.env.DB.prepare(
    `SELECT a.organization_id FROM customer_accounts ca
       JOIN appointments a ON a.organization_id = ca.organization_id AND a.customer_id = ca.customer_id
      WHERE ca.user_id = ? AND a.id = ?`,
  )
    .bind(userId, id)
    .first<{ organization_id: string }>();
  if (!link) throw notFound();
  const appt = await getAppointment(c.env.DB, link.organization_id, id);
  const unit = await c.env.DB.prepare("SELECT * FROM units WHERE organization_id = ? AND id = ?")
    .bind(appt.organization_id, appt.unit_id)
    .first<UnitRow>();
  if (!unit) throw notFound();
  return { appt, unit };
}

meRoutes.post("/appointments/:id/cancel", async (c) => {
  const { reason } = await parseBody(c, z.object({ reason: z.string().max(300).optional() }).strict());
  const { appt, unit } = await ownAppointment(c, c.get("user").id, c.req.param("id"));
  await cancelAppointment({
    db: c.env.DB, appt, by: "customer", actorUserId: c.get("user").id, reason, nowMs: c.get("deps").now().getTime(),
    windowMin: unit.cancel_window_min,
  });
  return c.json({ ok: true });
});

meRoutes.post("/appointments/:id/reschedule", async (c) => {
  const { startsAt } = await parseBody(c, z.object({ startsAt: z.string().max(40) }).strict());
  const ms = Date.parse(startsAt);
  if (Number.isNaN(ms)) throw new HttpError(400, "validation_error", "Horário inválido");
  const { appt, unit } = await ownAppointment(c, c.get("user").id, c.req.param("id"));
  const r = await rescheduleAppointment({
    db: c.env.DB, unit, appt, newStartMs: ms, by: "customer", actorUserId: c.get("user").id, staffOverride: false,
    nowMs: c.get("deps").now().getTime(), windowMin: unit.cancel_window_min,
  });
  return c.json({ appointment: r });
});

const portalBook = z
  .object({
    name: z.string().trim().min(2).max(120).optional(),
    phone: z.string().min(8).max(25).optional(),
    professionalId: z.string().min(10).max(64),
    serviceIds: z.array(z.string().min(10).max(64)).min(1).max(5),
    startsAt: z.string().max(40),
  })
  .strict();

/** Agendamento do cliente logado: exige e-mail verificado; vincula cliente↔conta pelo login, não por telefone. */
meRoutes.post("/units/:slug/appointments", async (c) => {
  const user = c.get("user");
  if (user.email_verified !== 1 || !user.email_norm) {
    throw new HttpError(403, "email_not_verified", "Confirme seu e-mail para agendar pelo app");
  }
  const body = await parseBody(c, portalBook);
  const ms = Date.parse(body.startsAt);
  if (Number.isNaN(ms)) throw new HttpError(400, "validation_error", "Horário inválido");
  const unit = await loadPublicUnit(c.env.DB, c.req.param("slug"));
  const orgId = unit.organization_id;
  const nowMs = c.get("deps").now().getTime();
  const now = isoNow(new Date(nowMs));
  rateLimit(`book-me:${user.id}`, 20, 10 * 60_000, nowMs);

  let customerId = (
    await c.env.DB.prepare(
      `SELECT c.id FROM customers c JOIN customer_accounts ca ON ca.organization_id = c.organization_id AND ca.customer_id = c.id
        WHERE c.organization_id = ? AND ca.user_id = ? AND c.status = 'active' ORDER BY c.created_at LIMIT 1`,
    )
      .bind(orgId, user.id)
      .first<{ id: string }>()
  )?.id;

  if (!customerId) {
    const byEmail = await c.env.DB.prepare(
      "SELECT id FROM customers WHERE organization_id = ? AND email_norm = ? AND status = 'active' ORDER BY created_at LIMIT 1",
    )
      .bind(orgId, normalizeEmail(user.email))
      .first<{ id: string }>();
    customerId = byEmail?.id;
  }
  const newCustomer = !customerId;
  if (!customerId) {
    if (!body.phone) throw new HttpError(400, "validation_error", "Informe seu telefone no primeiro agendamento");
    // Cliente novo criado a partir do login: não reaproveita registro de telefone alheio (evita sequestro de histórico).
    customerId = newId();
    const phoneNorm = normalizePhone(body.phone);
    if (!phoneNorm) throw new HttpError(400, "validation_error", "Telefone inválido (informe DDD + número)");
    await c.env.DB.prepare(
      `INSERT INTO customers (id, organization_id, name, phone, phone_norm, email, email_norm, status, no_show_count, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'active', 0, ?, ?)`,
    )
      .bind(customerId, orgId, body.name ?? user.display_name ?? "Cliente", body.phone, phoneNorm, user.email, user.email_norm, now, now)
      .run();
  }
  await c.env.DB.prepare(
    `INSERT OR IGNORE INTO customer_accounts (id, user_id, organization_id, customer_id, method, verified_at, created_at)
     VALUES (?, ?, ?, ?, 'authenticated_booking', ?, ?)`,
  )
    .bind(newId(), user.id, orgId, customerId, now, now)
    .run();

  // Mesmo limite da página pública, contado pelo cadastro do próprio cliente (quem está logado não enche a agenda).
  const limit = { customerId };
  await assertBookingLimit(c.env.DB, orgId, limit, nowMs);
  const appt = await createAppointment({
    db: c.env.DB, unit, professionalId: body.professionalId, customerId, newCustomer, serviceIds: body.serviceIds, startsAtMs: ms,
    source: "portal", actorUserId: user.id, actorKind: "customer", nowMs, limit,
  });
  return c.json({ appointment: appt }, 201);
});

meRoutes.route("/", meExtraRoutes);
