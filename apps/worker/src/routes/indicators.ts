import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../auth/middleware";
import { allowedUnits, requirePerm } from "../auth/rbac";
import { HttpError, forbidden, parseQuery } from "../lib/http";
import { toIso } from "../lib/util";

export const indicatorRoutes = new Hono<AppEnv>();

const DAY = 86400_000;
interface Row { customer_id: string; professional_id: string; starts_at: string; total_cents: number }

/** Data local (AAAA-MM-DD) de um instante no fuso informado. */
function localDate(ms: number, tz: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms));
}

// Indicadores de desempenho (tempo real, calculados na hora sobre atendimentos concluídos).
indicatorRoutes.get("/indicators", async (c) => {
  const org = c.get("org");
  requirePerm(org, "report.read");
  const q = parseQuery(c, z.object({ unitId: z.string().min(10).max(64).optional() }));
  const allowed = allowedUnits(org, "report.read");
  let unitFilter = "";
  const binds: string[] = [];
  if (q.unitId) {
    if (allowed !== "all" && !allowed.includes(q.unitId)) throw forbidden();
    unitFilter = " AND a.unit_id = ?";
    binds.push(q.unitId);
  } else if (allowed !== "all") {
    if (allowed.length === 0) throw new HttpError(403, "forbidden", "Sem permissão para esta ação");
    unitFilter = ` AND a.unit_id IN (${allowed.map(() => "?").join(",")})`;
    binds.push(...allowed);
  }
  const nowMs = c.get("deps").now().getTime();
  const tzRow = await c.env.DB.prepare("SELECT timezone FROM units WHERE organization_id = ? ORDER BY created_at LIMIT 1").bind(org.id).first<{ timezone: string }>();
  const tz = tzRow?.timezone ?? "America/Sao_Paulo";
  const since = toIso(nowMs - 180 * DAY);

  const done = await c.env.DB.prepare(
    `SELECT a.customer_id, a.professional_id, a.starts_at, a.total_cents FROM appointments a
      WHERE a.organization_id = ? AND a.status = 'completed' AND a.starts_at >= ? AND a.starts_at <= ?${unitFilter}
      ORDER BY a.starts_at LIMIT 20000`,
  ).bind(org.id, since, toIso(nowMs), ...binds).all<Row>();
  const rows = done.results;
  const t30 = nowMs - 30 * DAY;
  const t60 = nowMs - 60 * DAY;
  const ms = (r: Row) => Date.parse(r.starts_at);

  const cur = rows.filter((r) => ms(r) > t30);
  const prev = rows.filter((r) => ms(r) > t60 && ms(r) <= t30);
  const sum = (a: Row[]) => a.reduce((s, r) => s + r.total_cents, 0);
  const revenue = sum(cur);
  const revenuePrev = sum(prev);

  // Retenção: quem veio nos 30 dias anteriores e voltou nos últimos 30.
  const prevSet = new Set(prev.map((r) => r.customer_id));
  const curSet = new Set(cur.map((r) => r.customer_id));
  const returned = [...prevSet].filter((id) => curSet.has(id)).length;
  const retentionPct = prevSet.size ? Math.round((returned / prevSet.size) * 100) : null;
  // Frequência: visitas por cliente ativo nos últimos 90 dias.
  const r90 = rows.filter((r) => ms(r) > nowMs - 90 * DAY);
  const active90 = new Set(r90.map((r) => r.customer_id));
  const frequency = active90.size ? Math.round((r90.length / active90.size) * 10) / 10 : null;

  // Faturamento por dia (14 dias, fuso da barbearia).
  const byDay = new Map<string, number>();
  for (let i = 13; i >= 0; i--) byDay.set(localDate(nowMs - i * DAY, tz), 0);
  for (const r of rows) {
    const d = localDate(ms(r), tz);
    if (byDay.has(d)) byDay.set(d, (byDay.get(d) ?? 0) + r.total_cents);
  }

  // Produtividade por profissional (30 dias).
  const perPro = new Map<string, { completed: number; cents: number }>();
  for (const r of cur) {
    const p = perPro.get(r.professional_id) ?? { completed: 0, cents: 0 };
    p.completed++; p.cents += r.total_cents; perPro.set(r.professional_id, p);
  }
  const proNames = perPro.size
    ? (await c.env.DB.prepare(`SELECT id, name FROM professionals WHERE organization_id = ? AND id IN (${[...perPro.keys()].map(() => "?").join(",")})`).bind(org.id, ...perPro.keys()).all<{ id: string; name: string }>()).results
    : [];
  const nameOf = new Map(proNames.map((p) => [p.id, p.name]));
  const byProfessional = [...perPro.entries()]
    .map(([id, v]) => ({ professionalId: id, name: nameOf.get(id) ?? "—", completed: v.completed, revenueCents: v.cents, sharePct: revenue ? Math.round((v.cents / revenue) * 100) : 0 }))
    .sort((a, b) => b.revenueCents - a.revenueCents);

  // Por cliente (180 dias): visitas, gasto, última visita, intervalo médio.
  const per = new Map<string, { visits: number; cents: number; last: number; first: number }>();
  for (const r of rows) {
    const p = per.get(r.customer_id) ?? { visits: 0, cents: 0, last: 0, first: Number.MAX_SAFE_INTEGER };
    p.visits++; p.cents += r.total_cents; p.last = Math.max(p.last, ms(r)); p.first = Math.min(p.first, ms(r)); per.set(r.customer_id, p);
  }
  const risk: { id: string; visits: number; lastMs: number; daysSince: number; usualEvery: number }[] = [];
  for (const [id, v] of per) {
    if (v.visits < 2) continue;
    const usual = Math.max(14, Math.round((v.last - v.first) / DAY / (v.visits - 1)));
    const since = Math.floor((nowMs - v.last) / DAY);
    if (since > usual * 1.5 && since <= 150) risk.push({ id, visits: v.visits, lastMs: v.last, daysSince: since, usualEvery: usual });
  }
  risk.sort((a, b) => b.visits - a.visits || b.daysSince - a.daysSince);
  const top = [...per.entries()].sort((a, b) => b[1].cents - a[1].cents).slice(0, 5);
  const wanted = [...new Set([...risk.slice(0, 10).map((r) => r.id), ...top.map(([id]) => id)])];
  const custs = wanted.length
    ? (await c.env.DB.prepare(`SELECT id, name, phone FROM customers WHERE organization_id = ? AND id IN (${wanted.map(() => "?").join(",")})`).bind(org.id, ...wanted).all<{ id: string; name: string; phone: string | null }>()).results
    : [];
  const cm = new Map(custs.map((x) => [x.id, x]));

  // Atendimentos "abertos" há mais de 1 dia (agendados no passado que ninguém concluiu/cancelou).
  const stale = await c.env.DB.prepare(
    `SELECT COUNT(*) AS n FROM appointments a WHERE a.organization_id = ? AND a.status IN ('pending','confirmed') AND a.starts_at < ?${unitFilter}`,
  ).bind(org.id, toIso(nowMs - DAY), ...binds).first<{ n: number }>();

  return c.json({
    generatedAt: toIso(nowMs),
    timezone: tz,
    revenueCents: revenue,
    revenuePrevCents: revenuePrev,
    completed: cur.length,
    avgTicketCents: cur.length ? Math.round(revenue / cur.length) : 0,
    avgTicketPrevCents: prev.length ? Math.round(revenuePrev / prev.length) : 0,
    retentionPct,
    frequency,
    activeCustomers90: active90.size,
    staleOpen: stale?.n ?? 0,
    daily: [...byDay.entries()].map(([date, cents]) => ({ date, cents })),
    byProfessional,
    topCustomers: top.map(([id, v]) => ({ customerId: id, name: cm.get(id)?.name ?? "—", visits: v.visits, spentCents: v.cents })),
    atRisk: risk.slice(0, 10).map((r) => ({ customerId: r.id, name: cm.get(r.id)?.name ?? "—", phone: cm.get(r.id)?.phone ?? null, visits: r.visits, daysSince: r.daysSince, usualEveryDays: r.usualEvery, lastVisit: toIso(r.lastMs) })),
  });
});
