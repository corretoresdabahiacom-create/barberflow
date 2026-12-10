import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../auth/middleware";
import { requirePerm } from "../auth/rbac";
import { auditStmt } from "../lib/audit";
import { parseBody } from "../lib/http";
import { isoNow } from "../lib/util";

/** Imagem pequena já reduzida pelo navegador, em data URL base64. */
export const LOGO_RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/;
export const ACCENTS = ["amber", "blue", "emerald", "rose", "violet", "sky"] as const;

export const brandingRoutes = new Hono<AppEnv>();

// Qualquer membro lê (o painel aplica a cor da casa); só o proprietário altera.
brandingRoutes.get("/branding", async (c) => {
  const org = c.get("org");
  const r = await c.env.DB.prepare("SELECT accent, tagline, logo FROM org_branding WHERE organization_id = ?").bind(org.id).first<{ accent: string; tagline: string | null; logo: string | null }>();
  return c.json({ accent: r?.accent ?? "amber", tagline: r?.tagline ?? null, logo: r?.logo ?? null });
});

brandingRoutes.put("/branding", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, z.object({ accent: z.enum(ACCENTS), tagline: z.string().trim().max(80).nullable().optional(), logo: z.string().max(60000).regex(LOGO_RE, "logo inválida (use PNG, JPEG ou WebP)").nullable().optional() }).strict());
  const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    c.env.DB.prepare(
      `INSERT INTO org_branding (organization_id, accent, tagline, logo, updated_at) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(organization_id) DO UPDATE SET accent = excluded.accent, tagline = excluded.tagline,
         logo = CASE WHEN ? = 1 THEN excluded.logo ELSE org_branding.logo END, updated_at = excluded.updated_at`,
    ).bind(org.id, b.accent, b.tagline || null, b.logo ?? null, now, b.logo === undefined ? 0 : 1),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: c.get("user").id, action: "branding.updated", entity: "organization", entityId: org.id, details: { accent: b.accent }, now }),
  ]);
  return c.json({ ok: true });
});
