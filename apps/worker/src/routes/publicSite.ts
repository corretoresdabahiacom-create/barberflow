import { Hono } from "hono";
import type { AppEnv } from "../auth/middleware";
import { buildSiteData, contentSchema, SLUG_RE } from "../domain/site";
import { notFound, rateLimit } from "../lib/http";

export const publicSiteRoutes = new Hono<AppEnv>();

export async function loadPublishedSite(db: D1Database, slug: string) {
  if (!SLUG_RE.test(slug) || slug.length < 3 || slug.length > 60) return null;
  const row = await db.prepare("SELECT s.organization_id, s.published, s.published_at FROM org_sites s JOIN organizations o ON o.id = s.organization_id WHERE s.slug = ? AND s.status = 'published' AND o.status = 'active'").bind(slug) // tenant-ok: o slug público identifica a barbearia; só sai conteúdo publicado
    .first<{ organization_id: string; published: string | null; published_at: string | null }>();
  if (!row?.published) return null;
  const content = contentSchema.safeParse(JSON.parse(row.published));
  if (!content.success) return null;
  return { orgId: row.organization_id, content: content.data, publishedAt: row.published_at };
}

// Site publicado: conteúdo + dados vivos do cadastro. Nada de dados pessoais de clientes.
publicSiteRoutes.get("/:slug", async (c) => {
  rateLimit(`site:${c.req.header("cf-connecting-ip") ?? "unknown"}`, 120, 60_000, c.get("deps").now().getTime());
  const site = await loadPublishedSite(c.env.DB, c.req.param("slug"));
  if (!site) throw notFound();
  const data = await buildSiteData(c.env.DB, site.orgId);
  const imgs = (await c.env.DB.prepare("SELECT id, kind FROM site_images WHERE organization_id = ? ORDER BY created_at").bind(site.orgId).all<{ id: string; kind: string }>()).results;
  const url = (id: string) => `/api/public/sites/${c.req.param("slug")}/images/${id}`;
  c.header("Cache-Control", "public, max-age=60");
  return c.json({
    content: site.content, ...data,
    bannerUrl: site.content.bannerImageId && imgs.some((i) => i.id === site.content.bannerImageId) ? url(site.content.bannerImageId) : null,
    gallery: imgs.filter((i) => i.kind === "gallery").map((i) => url(i.id)),
    bookingSlug: data.units[0]?.slug ?? null,
  });
});

publicSiteRoutes.get("/:slug/images/:id", async (c) => {
  const site = await loadPublishedSite(c.env.DB, c.req.param("slug"));
  if (!site) throw notFound();
  const img = await c.env.DB.prepare("SELECT mime, data FROM site_images WHERE organization_id = ? AND id = ?").bind(site.orgId, c.req.param("id")).first<{ mime: string; data: string }>();
  if (!img) throw notFound();
  const bin = Uint8Array.from(atob(img.data), (ch) => ch.charCodeAt(0));
  return new Response(bin, { headers: { "content-type": img.mime, "cache-control": "public, max-age=86400", "x-content-type-options": "nosniff", "content-security-policy": "default-src 'none'; sandbox" } });
});
