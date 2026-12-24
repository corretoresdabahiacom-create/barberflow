import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../auth/middleware";
import { requirePerm } from "../auth/rbac";
import { auditStmt } from "../lib/audit";
import { parseBody } from "../lib/http";
import { isPureImage } from "../lib/image";
import { isoNow } from "../lib/util";
import { appearanceOf, assertLegible, customSchema, themeSchema } from "../lib/appearance";

export { appearanceOf };
/** Imagem pequena já reduzida pelo navegador, em data URL base64. */
export const LOGO_RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/;
export const ACCENTS = ["amber", "blue", "emerald", "rose", "violet", "sky"] as const;

export const brandingRoutes = new Hono<AppEnv>();

// Identidade PÚBLICA da barbearia (agendamento e site). Qualquer membro lê; só o proprietário altera.
// O tema do painel de cada usuário é independente (GET/PUT /api/me/appearance).
brandingRoutes.get("/branding", async (c) => {
  const org = c.get("org");
  const r = await c.env.DB.prepare("SELECT accent, tagline, logo, theme, custom FROM org_branding WHERE organization_id = ?").bind(org.id).first<{ accent: string; tagline: string | null; logo: string | null; theme: string; custom: string | null }>();
  return c.json({ accent: r?.accent ?? "amber", tagline: r?.tagline ?? null, logo: r?.logo ?? null, ...appearanceOf(r) });
});

brandingRoutes.put("/branding", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, z.object({
    accent: z.enum(ACCENTS).optional(),
    tagline: z.string().trim().max(80).nullable().optional(),
    logo: z.string().max(60000).regex(LOGO_RE, "logo inválida (use PNG, JPEG ou WebP)")
      .refine((v) => isPureImage(v.slice(5, v.indexOf(";")), v.slice(v.indexOf(",") + 1)), "logo inválida (o arquivo não é uma imagem)").nullable().optional(),
    theme: themeSchema.optional(),
    custom: customSchema.nullable().optional(),
  }).strict());
  // Campos ausentes preservam o valor salvo (cada tela edita só a sua parte).
  const prev = await c.env.DB.prepare("SELECT accent, tagline, logo, theme, custom FROM org_branding WHERE organization_id = ?").bind(org.id)
    .first<{ accent: string; tagline: string | null; logo: string | null; theme: string; custom: string | null }>();
  const themeId = b.theme ?? appearanceOf(prev).theme;
  const customJson = b.custom === undefined ? (prev?.custom ?? null) : b.custom ? JSON.stringify(b.custom) : null;
  // Limite contra combinações ilegíveis (WCAG): vale para o layout + personalização resultantes.
  const nextCustom = b.custom === undefined ? appearanceOf(prev).custom : b.custom;
  assertLegible(themeId, nextCustom);
  const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    c.env.DB.prepare(
      `INSERT INTO org_branding (organization_id, accent, tagline, logo, theme, custom, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(organization_id) DO UPDATE SET accent = excluded.accent, tagline = excluded.tagline, logo = excluded.logo,
         theme = excluded.theme, custom = excluded.custom, updated_at = excluded.updated_at`,
    ).bind(org.id, b.accent ?? prev?.accent ?? "amber", b.tagline === undefined ? (prev?.tagline ?? null) : (b.tagline || null),
      b.logo === undefined ? (prev?.logo ?? null) : b.logo, themeId, customJson, now),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: c.get("user").id, action: "branding.updated", entity: "organization", entityId: org.id, details: { theme: themeId }, now }),
  ]);
  return c.json({ ok: true });
});
