import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../auth/middleware";
import { requirePerm } from "../auth/rbac";
import { RESERVED_SLUGS, SLUG_RE, buildSiteData, contentSchema, defaultContent, type SiteContent } from "../domain/site";
import { auditStmt } from "../lib/audit";
import { HttpError, notFound, parseBody } from "../lib/http";
import { isoNow, newId } from "../lib/util";

export const siteRoutes = new Hono<AppEnv>();
export const MAX_GALLERY = 8;

const MAGIC: Record<string, number[]> = { "image/jpeg": [0xff, 0xd8, 0xff], "image/png": [0x89, 0x50, 0x4e, 0x47], "image/webp": [0x52, 0x49, 0x46, 0x46] };
/** Confere se os primeiros bytes batem com o tipo declarado (upload seguro: não confiamos só no que o navegador diz). */
function magicOk(mime: string, b64: string): boolean {
  try {
    const head = atob(b64.slice(0, 16).padEnd(16, "="));
    const need = MAGIC[mime];
    if (!need) return false;
    if (!need.every((v, i) => head.charCodeAt(i) === v)) return false;
    return mime !== "image/webp" || atob(b64.slice(0, 24)).slice(8, 12) === "WEBP";
  } catch { return false; }
}

async function loadSite(c: { env: AppEnv["Bindings"] }, orgId: string) {
  return c.env.DB.prepare("SELECT slug, status, draft, published, published_at, updated_at FROM org_sites WHERE organization_id = ?").bind(orgId)
    .first<{ slug: string; status: string; draft: string; published: string | null; published_at: string | null; updated_at: string }>();
}
const parseContent = (raw: string): SiteContent => contentSchema.parse(JSON.parse(raw));

async function imagesOf(c: { env: AppEnv["Bindings"] }, orgId: string, withData: boolean) {
  const { results } = await c.env.DB.prepare("SELECT id, kind, mime, data FROM site_images WHERE organization_id = ? ORDER BY created_at").bind(orgId).all<{ id: string; kind: string; mime: string; data: string }>();
  return results.map((r) => ({ id: r.id, kind: r.kind, ...(withData ? { src: `data:${r.mime};base64,${r.data}` } : {}) }));
}

// Estado do site + dados vivos para o editor (prévia em tempo real) — só proprietário.
siteRoutes.get("/site", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const site = await loadSite(c, org.id);
  const data = await buildSiteData(c.env.DB, org.id);
  const firstUnit = data.units[0];
  return c.json({
    site: site ? {
      slug: site.slug, status: site.status, publishedAt: site.published_at, updatedAt: site.updated_at,
      draft: parseContent(site.draft), hasChanges: site.status === "published" ? site.draft !== site.published : true,
    } : null,
    suggestion: defaultContent(data.organizationName, data.branding.tagline, firstUnit?.phone ?? null, firstUnit?.address ?? null),
    suggestedSlug: firstUnit?.slug ?? null,
    siteBaseDomain: (c.env.SITE_BASE_DOMAIN ?? "").trim() || null,
    images: await imagesOf(c, org.id, true),
    data,
  });
});

siteRoutes.post("/site", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, z.object({ slug: z.string().min(3).max(60).regex(SLUG_RE) }).strict());
  if (RESERVED_SLUGS.has(b.slug)) throw new HttpError(400, "slug_reserved", "Este endereço não pode ser usado");
  if (await loadSite(c, org.id)) throw new HttpError(409, "site_exists", "A barbearia já tem um site");
  const taken = await c.env.DB.prepare("SELECT 1 AS x FROM org_sites WHERE slug = ?").bind(b.slug).first(); // tenant-ok: slug é único em toda a plataforma (endereço público)
  if (taken) throw new HttpError(409, "slug_taken", "Este endereço já está em uso");
  const data = await buildSiteData(c.env.DB, org.id);
  const u = data.units[0];
  const content = defaultContent(data.organizationName, data.branding.tagline, u?.phone ?? null, u?.address ?? null);
  const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    c.env.DB.prepare("INSERT INTO org_sites (organization_id, slug, status, draft, created_at, updated_at) VALUES (?, ?, 'draft', ?, ?, ?)").bind(org.id, b.slug, JSON.stringify(content), now, now),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: c.get("user").id, action: "site.created", entity: "site", entityId: org.id, now }),
  ]);
  return c.json({ slug: b.slug }, 201);
});

async function ownImage(c: { env: AppEnv["Bindings"] }, orgId: string, id: string, kind?: string) {
  return c.env.DB.prepare("SELECT id FROM site_images WHERE organization_id = ? AND id = ? AND (? IS NULL OR kind = ?)").bind(orgId, id, kind ?? null, kind ?? null).first();
}

siteRoutes.put("/site/draft", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const content = await parseBody(c, contentSchema);
  if (!(await loadSite(c, org.id))) throw notFound();
  if (content.bannerImageId && !(await ownImage(c, org.id, content.bannerImageId, "banner"))) throw new HttpError(400, "validation_error", "Banner inválido");
  const now = isoNow(c.get("deps").now());
  await c.env.DB.prepare("UPDATE org_sites SET draft = ?, updated_at = ? WHERE organization_id = ?").bind(JSON.stringify(content), now, org.id).run();
  return c.json({ ok: true });
});

siteRoutes.put("/site/slug", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, z.object({ slug: z.string().min(3).max(60).regex(SLUG_RE) }).strict());
  if (RESERVED_SLUGS.has(b.slug)) throw new HttpError(400, "slug_reserved", "Este endereço não pode ser usado");
  const site = await loadSite(c, org.id);
  if (!site) throw notFound();
  const taken = await c.env.DB.prepare("SELECT organization_id FROM org_sites WHERE slug = ?").bind(b.slug).first<{ organization_id: string }>(); // tenant-ok: slug é único em toda a plataforma
  if (taken && taken.organization_id !== org.id) throw new HttpError(409, "slug_taken", "Este endereço já está em uso");
  await c.env.DB.prepare("UPDATE org_sites SET slug = ?, updated_at = ? WHERE organization_id = ?").bind(b.slug, isoNow(c.get("deps").now()), org.id).run();
  return c.json({ ok: true });
});

siteRoutes.post("/site/publish", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const site = await loadSite(c, org.id);
  if (!site) throw notFound();
  const content = parseContent(site.draft); // revalida antes de publicar
  const now = isoNow(c.get("deps").now());
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE org_sites SET status = 'published', published = ?, published_at = ?, updated_at = ? WHERE organization_id = ?").bind(JSON.stringify(content), now, now, org.id),
    auditStmt(c.env.DB, { orgId: org.id, actorUserId: c.get("user").id, action: "site.published", entity: "site", entityId: org.id, now }),
  ]);
  return c.json({ ok: true, slug: site.slug });
});

siteRoutes.post("/site/unpublish", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const now = isoNow(c.get("deps").now());
  const r = await c.env.DB.prepare("UPDATE org_sites SET status = 'draft', updated_at = ? WHERE organization_id = ?").bind(now, org.id).run();
  if (!r.meta.changes) throw notFound();
  await auditStmt(c.env.DB, { orgId: org.id, actorUserId: c.get("user").id, action: "site.unpublished", entity: "site", entityId: org.id, now }).run();
  return c.json({ ok: true });
});

siteRoutes.post("/site/images", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const b = await parseBody(c, z.object({
    kind: z.enum(["banner", "gallery"]), mime: z.enum(["image/jpeg", "image/png", "image/webp"]),
    data: z.string().max(180000).regex(/^[A-Za-z0-9+/]+=*$/),
  }).strict());
  if (!magicOk(b.mime, b.data)) throw new HttpError(400, "invalid_image", "O arquivo não é uma imagem válida");
  const now = isoNow(c.get("deps").now());
  const id = newId();
  if (b.kind === "gallery") {
    const n = await c.env.DB.prepare("SELECT COUNT(*) AS n FROM site_images WHERE organization_id = ? AND kind = 'gallery'").bind(org.id).first<{ n: number }>();
    if ((n?.n ?? 0) >= MAX_GALLERY) throw new HttpError(409, "gallery_full", `A galeria aceita até ${MAX_GALLERY} fotos`);
    await c.env.DB.prepare("INSERT INTO site_images (id, organization_id, kind, mime, data, created_at) VALUES (?, ?, 'gallery', ?, ?, ?)").bind(id, org.id, b.mime, b.data, now).run();
  } else {
    // um único banner: o novo substitui o anterior (e o rascunho passa a apontar para ele)
    await c.env.DB.batch([
      c.env.DB.prepare("DELETE FROM site_images WHERE organization_id = ? AND kind = 'banner'").bind(org.id),
      c.env.DB.prepare("INSERT INTO site_images (id, organization_id, kind, mime, data, created_at) VALUES (?, ?, 'banner', ?, ?, ?)").bind(id, org.id, b.mime, b.data, now),
    ]);
    const site = await loadSite(c, org.id);
    if (site) {
      const d = parseContent(site.draft);
      await c.env.DB.prepare("UPDATE org_sites SET draft = ?, updated_at = ? WHERE organization_id = ?").bind(JSON.stringify({ ...d, bannerImageId: id }), now, org.id).run();
    }
  }
  return c.json({ id }, 201);
});

siteRoutes.delete("/site/images/:id", async (c) => {
  const org = c.get("org");
  requirePerm(org, "org.manage");
  const id = c.req.param("id");
  const r = await c.env.DB.prepare("DELETE FROM site_images WHERE organization_id = ? AND id = ?").bind(org.id, id).run();
  if (!r.meta.changes) throw notFound();
  const site = await loadSite(c, org.id);
  if (site) {
    const d = parseContent(site.draft);
    if (d.bannerImageId === id) await c.env.DB.prepare("UPDATE org_sites SET draft = ?, updated_at = ? WHERE organization_id = ?").bind(JSON.stringify({ ...d, bannerImageId: null }), isoNow(c.get("deps").now()), org.id).run();
  }
  return c.json({ ok: true });
});
