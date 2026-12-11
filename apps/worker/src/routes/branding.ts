import { Hono } from "hono";
import { z } from "zod";
import { BUTTON_STYLES, CARD_STYLES, DEFAULT_THEME, HEX_RE, MENU_STYLES, MIN_CONTRAST, THEMES, THEME_IDS, contrastRatio } from "@naregua/shared";
import type { AppEnv } from "../auth/middleware";
import { requirePerm } from "../auth/rbac";
import { auditStmt } from "../lib/audit";
import { HttpError, parseBody } from "../lib/http";
import { isoNow } from "../lib/util";

/** Imagem pequena já reduzida pelo navegador, em data URL base64. */
export const LOGO_RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/;
export const ACCENTS = ["amber", "blue", "emerald", "rose", "violet", "sky"] as const;

const hex = z.string().regex(HEX_RE);
const customSchema = z.object({
  primary: hex.optional(), secondary: hex.optional(), button: hex.optional(),
  cards: z.enum(CARD_STYLES).optional(), menu: z.enum(MENU_STYLES).optional(), buttons: z.enum(BUTTON_STYLES).optional(),
}).strict();

/** Layout + personalização salvos (valores já validados na gravação; leitura tolerante). */
export function appearanceOf(r: { theme?: string; custom?: string | null } | null | undefined): { theme: string; custom: Record<string, string> | null } {
  let custom: Record<string, string> | null = null;
  try { if (r?.custom) custom = customSchema.parse(JSON.parse(r.custom)) as Record<string, string>; } catch { custom = null; }
  return { theme: THEME_IDS.includes(r?.theme as never) ? (r!.theme as string) : DEFAULT_THEME, custom };
}

export const brandingRoutes = new Hono<AppEnv>();

// Qualquer membro lê (o painel aplica a cor da casa); só o proprietário altera.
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
    logo: z.string().max(60000).regex(LOGO_RE, "logo inválida (use PNG, JPEG ou WebP)").nullable().optional(),
    theme: z.enum(THEME_IDS).optional(),
    custom: customSchema.nullable().optional(),
  }).strict());
  // Campos ausentes preservam o valor salvo (cada tela edita só a sua parte).
  const prev = await c.env.DB.prepare("SELECT accent, tagline, logo, theme, custom FROM org_branding WHERE organization_id = ?").bind(org.id)
    .first<{ accent: string; tagline: string | null; logo: string | null; theme: string; custom: string | null }>();
  const themeId = b.theme ?? appearanceOf(prev).theme;
  const customJson = b.custom === undefined ? (prev?.custom ?? null) : b.custom ? JSON.stringify(b.custom) : null;
  // Limite contra combinações ilegíveis: cores escolhidas precisam de contraste mínimo com o fundo do layout.
  const bg = THEMES.find((t) => t.id === themeId)!.bg;
  for (const col of [b.custom?.primary, b.custom?.secondary, b.custom?.button]) {
    if (col && contrastRatio(col, bg) < MIN_CONTRAST) throw new HttpError(400, "low_contrast", "Cor com pouco contraste com o fundo do layout: escolha uma mais clara/escura para ficar legível.");
  }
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
