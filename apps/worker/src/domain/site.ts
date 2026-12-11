import { z } from "zod";
import { THEME_IDS, DEFAULT_THEME } from "@naregua/shared";
import { appearanceOf } from "../routes/branding";

export const SECTION_KEYS = ["about", "services", "team", "gallery", "hours", "location"] as const;
export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const RESERVED_SLUGS = new Set(["api", "app", "admin", "login", "assets", "static", "www", "naregua", "barberflow"]);

const optText = (max: number) => z.string().trim().max(max).nullable();
export const contentSchema = z.object({
  headline: z.string().trim().min(2).max(80),
  subheadline: optText(160),
  about: optText(600),
  ctaLabel: z.string().trim().min(2).max(30),
  whatsapp: z.string().regex(/^\d{10,15}$/).nullable(),
  instagram: z.string().regex(/^[A-Za-z0-9._]{1,30}$/).nullable(),
  facebook: z.string().regex(/^[A-Za-z0-9.-]{1,50}$/).nullable(),
  hoursNote: optText(200),
  address: optText(200),
  seoDescription: optText(160),
  bannerImageId: z.string().min(10).max(64).nullable(),
  sections: z.array(z.object({ key: z.enum(SECTION_KEYS), visible: z.boolean() })).max(6).refine((a) => new Set(a.map((x) => x.key)).size === a.length, "seções repetidas"),
}).strict();
export type SiteContent = z.infer<typeof contentSchema>;

export function defaultContent(orgName: string, tagline: string | null, phone: string | null, address: string | null): SiteContent {
  const digits = (phone ?? "").replace(/\D/g, "");
  const wa = digits.length >= 10 && digits.length <= 13 ? (digits.length <= 11 ? `55${digits}` : digits) : null;
  return {
    headline: orgName.slice(0, 80), subheadline: tagline ?? "Corte, barba e estilo com hora marcada.", about: null, ctaLabel: "Agendar horário",
    whatsapp: wa, instagram: null, facebook: null, hoursNote: null, address: address?.slice(0, 200) ?? null, seoDescription: null, bannerImageId: null,
    sections: SECTION_KEYS.map((key) => ({ key, visible: key !== "about" })),
  };
}

interface UnitRow { id: string; name: string; slug: string; address: string | null; phone: string | null; timezone: string }

/** Monta os dados vivos do site (serviços, equipe, horários) a partir do cadastro da barbearia. Sem dados pessoais de clientes. */
export async function buildSiteData(db: D1Database, orgId: string) {
  const org = await db.prepare("SELECT name FROM organizations WHERE id = ?").bind(orgId).first<{ name: string }>();
  const brand = await db.prepare("SELECT accent, tagline, logo, theme, custom FROM org_branding WHERE organization_id = ?").bind(orgId)
    .first<{ accent: string; tagline: string | null; logo: string | null; theme: string; custom: string | null }>();
  const units = (await db.prepare("SELECT id, name, slug, address, phone, timezone FROM units WHERE organization_id = ? AND status = 'active' ORDER BY created_at").bind(orgId).all<UnitRow>()).results;
  const services = (await db.prepare(
    `SELECT s.id, s.name, s.description, s.category, s.featured, MIN(COALESCE(ps.price_cents, s.price_cents)) AS price_cents, MIN(COALESCE(ps.duration_min, s.duration_min)) AS duration_min
       FROM services s
       JOIN professional_services ps ON ps.service_id = s.id AND ps.organization_id = s.organization_id
       JOIN professionals p ON p.id = ps.professional_id AND p.organization_id = s.organization_id AND p.status = 'active'
      WHERE s.organization_id = ? AND s.status = 'active' GROUP BY s.id ORDER BY s.featured DESC, s.name LIMIT 60`,
  ).bind(orgId).all<{ id: string; name: string; description: string | null; category: string | null; featured: number; price_cents: number; duration_min: number }>()).results;
  const team = (await db.prepare("SELECT id, name, bio FROM professionals WHERE organization_id = ? AND status = 'active' ORDER BY name LIMIT 30").bind(orgId).all<{ id: string; name: string; bio: string | null }>()).results;
  const sched = (await db.prepare(
    `SELECT sc.unit_id, sc.weekday, MIN(sc.start_min) AS open, MAX(sc.end_min) AS close FROM schedules sc
       JOIN professionals p ON p.id = sc.professional_id AND p.organization_id = sc.organization_id AND p.status = 'active'
      WHERE sc.organization_id = ? GROUP BY sc.unit_id, sc.weekday`,
  ).bind(orgId).all<{ unit_id: string; weekday: number; open: number; close: number }>()).results;
  const hours = units.map((u) => ({ unitId: u.id, days: sched.filter((s) => s.unit_id === u.id).sort((a, b) => a.weekday - b.weekday).map((s) => ({ weekday: s.weekday, open: s.open, close: s.close })) }));
  return {
    organizationName: org?.name ?? "",
    branding: { accent: brand?.accent ?? "amber", tagline: brand?.tagline ?? null, logo: brand?.logo ?? null, ...appearanceOf(brand) },
    units: units.map((u) => ({ name: u.name, slug: u.slug, address: u.address, phone: u.phone, timezone: u.timezone })),
    services: services.map((s) => ({ id: s.id, name: s.name, description: s.description, category: s.category, featured: s.featured === 1, priceCents: s.price_cents, durationMin: s.duration_min })),
    team, hours,
  };
}

export { THEME_IDS, DEFAULT_THEME };
