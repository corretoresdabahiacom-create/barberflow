import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { cors } from "hono/cors";
import { ZodError } from "zod";
import type { AppDeps } from "./env";
import { withDeps, type AppEnv } from "./auth/middleware";
import { HttpError } from "./lib/http";
import { authRoutes } from "./routes/auth";
import { meRoutes } from "./routes/me";
import { orgRoutes } from "./routes/orgs";
import { platformRoutes } from "./routes/platform";
import { loadPublishedSite, publicSiteRoutes } from "./routes/publicSite";
import { RESERVED_SLUGS, SLUG_RE, buildSiteData } from "./domain/site";
import { publicRoutes } from "./routes/public";

/** "joao.exemplo.com.br" + base "exemplo.com.br" -> "joao"; qualquer outra coisa -> null. */
export function siteSubdomain(host: string | undefined, base: string | undefined): string | null {
  const b = (base ?? "").trim().toLowerCase().replace(/^\.+/, "");
  if (!b || !host) return null;
  const h = host.toLowerCase().replace(/:\d+$/, "");
  if (!h.endsWith(`.${b}`)) return null;
  const sub = h.slice(0, -(b.length + 1));
  return SLUG_RE.test(sub) && !RESERVED_SLUGS.has(sub) ? sub : null;
}

async function serveSite(c: import("hono").Context<AppEnv>, slug: string, hosted: boolean): Promise<Response> {
  const assets = c.env.ASSETS;
  if (!assets) return c.notFound();
  const shell = await assets.fetch(new Request(new URL("/", c.req.url)));
  const site = await loadPublishedSite(c.env.DB, slug);
  const appOrigin = (c.env.PUBLIC_BASE_URL ?? "").replace(/\/+$/, "");
  const hostMeta = hosted ? `<meta name="site-slug" content="${slug}"><meta name="app-origin" content="${appOrigin.replace(/"/g, "")}">` : "";
  if (!site) {
    return new HTMLRewriter().on("head", { element: (e) => { e.append(hostMeta, { html: true }); } })
      .transform(new Response(shell.body, { status: hosted ? 404 : 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } }));
  }
  const data = await buildSiteData(c.env.DB, site.orgId);
  const ct = site.content;
  const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const title = `${ct.headline} | ${data.organizationName}`.slice(0, 120);
  const desc = (ct.seoDescription || ct.subheadline || `Agende seu horário na ${data.organizationName}.`).slice(0, 200);
  const origin = new URL(c.req.url).origin;
  const base = (c.env.SITE_BASE_DOMAIN ?? "").trim();
  // com domínio configurado, o endereço canônico (SEO) é o subdomínio da barbearia
  const pageUrl = hosted ? `${origin}/` : base ? `https://${slug}.${base}/` : `${origin}/s/${slug}`;
  const image = ct.bannerImageId ? `${origin}/api/public/sites/${slug}/images/${ct.bannerImageId}` : null;
  const u = data.units[0];
  const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "HairSalon", name: data.organizationName, url: pageUrl, description: desc, ...(u?.address ? { address: u.address } : {}), ...(u?.phone ? { telephone: u.phone } : {}), ...(image ? { image } : {}) }).replace(/</g, "\\u003c");
  const head = `${hostMeta}<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${esc(pageUrl)}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(pageUrl)}">${image ? `<meta property="og:image" content="${esc(image)}">` : ""}<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}"><script type="application/ld+json">${ld}</script>`;
  return new HTMLRewriter()
    .on("title", { element: (e) => { e.setInnerContent(title); } })
    .on('meta[name="description"]', { element: (e) => { e.remove(); } })
    .on("head", { element: (e) => { e.append(head, { html: true }); } })
    .transform(new Response(shell.body, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60" } }));
}

/** Cartão digital da barbearia (/k/:slug): devolve o app já com título e Open Graph, para a prévia no WhatsApp e redes. */
async function serveCard(c: import("hono").Context<AppEnv>, slug: string): Promise<Response> {
  const assets = c.env.ASSETS;
  if (!assets) return c.notFound();
  const shell = await assets.fetch(new Request(new URL("/", c.req.url)));
  const row = SLUG_RE.test(slug) && slug.length >= 3 && slug.length <= 60
    ? await c.env.DB.prepare( // tenant-ok: o slug público da unidade identifica a barbearia
      `SELECT o.name AS organization_name, b.tagline FROM units u JOIN organizations o ON o.id = u.organization_id
         LEFT JOIN org_branding b ON b.organization_id = u.organization_id WHERE u.slug = ? AND u.status = 'active' AND o.status = 'active'`,
    ).bind(slug).first<{ organization_name: string; tagline: string | null }>()
    : null;
  if (!row) return new Response(shell.body, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
  const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const title = `${row.organization_name} | Cartão`.slice(0, 120);
  const desc = (row.tagline || `Agende seu horário na ${row.organization_name}, chame no WhatsApp e veja como chegar.`).slice(0, 200);
  const url = `${new URL(c.req.url).origin}/k/${slug}`;
  const head = `<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${esc(url)}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(url)}"><meta name="twitter:card" content="summary">`;
  return new HTMLRewriter()
    .on("title", { element: (e) => { e.setInnerContent(title); } })
    .on('meta[name="description"]', { element: (e) => { e.remove(); } })
    .on("head", { element: (e) => { e.append(head, { html: true }); } })
    .transform(new Response(shell.body, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60" } }));
}

/**
 * Mesma CSP de apps/web/public/_headers (um teste confere que são iguais). Aplicada às páginas HTML que o Worker monta
 * (/s, /k e subdomínios), que não passam pelo _headers dos arquivos estáticos.
 */
export const HTML_CSP = "default-src 'self'; script-src 'self' https://challenges.cloudflare.com https://apis.google.com https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/ https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com https://firebaseinstallations.googleapis.com https://recaptchaenterprise.googleapis.com https://api.pwnedpasswords.com https://cloudflareinsights.com; frame-src https://challenges.cloudflare.com https://*.firebaseapp.com https://accounts.google.com https://www.google.com/recaptcha/ https://recaptcha.google.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests";

/** Limites garantidos por gatilho no banco (migração 0015): valem também para pedidos simultâneos. */
const DB_LIMITS: Record<string, string> = {
  plan_limit: "Limite do plano atingido. Fale com o suporte para mudar de plano.",
  org_limit: "Limite de barbearias por conta atingido",
  gallery_full: "A galeria do site está cheia",
};

export function createApp(deps: AppDeps): Hono<AppEnv> {
  const app = new Hono<AppEnv>();
  app.use("*", withDeps(deps));

  // Cabeçalhos de segurança em toda resposta da API; dados privados nunca são cacheados.
  app.use("*", async (c, next) => {
    await next();
    c.header("X-Content-Type-Options", "nosniff");
    c.header("Referrer-Policy", "no-referrer");
    c.header("X-Frame-Options", "DENY");
    c.header("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    c.header("Permissions-Policy", "camera=(self), microphone=(), geolocation=(), payment=()");
    if ((c.res.headers.get("content-type") ?? "").includes("text/html") && !c.res.headers.has("Content-Security-Policy")) c.header("Content-Security-Policy", HTML_CSP);
    if (!c.res.headers.has("Cache-Control")) c.header("Cache-Control", "no-store");
  });

  // Limitador nativo da Cloudflare, por IP: barra a enxurrada ANTES de tocar no banco. Folgado porque um Wi-Fi ou operadora
  // de celular põe muita gente no mesmo IP. Sem o binding (testes) ou se ele falhar, o app continua: os outros limites seguem valendo.
  app.use("*", async (c, next) => {
    const limiter = c.req.path.startsWith("/api/auth/") ? c.env.RL_AUTH : c.env.RL_API;
    const ip = c.req.header("cf-connecting-ip");
    const ok = !limiter || !ip || (await limiter.limit({ key: ip.includes(":") ? ip.split(":").slice(0, 4).join(":") : ip }) // IPv6: uma pessoa tem um bloco /64 inteiro
      .catch(() => ({ success: true }))).success;
    if (!ok) throw new HttpError(429, "rate_limited", "Muitas tentativas. Aguarde um minuto.");
    await next();
  });

  app.use(
    "/api/*",
    cors({
      origin: (origin, c) => {
        const allowed = String(c.env.ALLOWED_ORIGINS ?? "").split(",").map((s: string) => s.trim()).filter(Boolean);
        return allowed.includes(origin) ? origin : null;
      },
      allowHeaders: ["Authorization", "Content-Type", "Idempotency-Key", "X-Reauth-Token"],
      allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      maxAge: 600,
    }),
  );
  // 64 KB em tudo; só a rota de foto do "Monte seu visual" aceita ~2 MB (foto já reduzida no navegador).
  const small = bodyLimit({ maxSize: 64 * 1024, onError: (c) => c.json({ error: { code: "payload_too_large", message: "Corpo da requisição grande demais" } }, 413) });
  const img = bodyLimit({ maxSize: 256 * 1024, onError: (c) => c.json({ error: { code: "payload_too_large", message: "Imagem grande demais" } }, 413) });
  const photo = bodyLimit({ maxSize: 2 * 1024 * 1024, onError: (c) => c.json({ error: { code: "payload_too_large", message: "Foto grande demais" } }, 413) });
  app.use("/api/*", (c, next) => (c.req.method === "POST" && (/^\/api\/me\/units\/[^/]+\/style$/.test(c.req.path) || /^\/api\/orgs\/[^/]+\/studio\/analyze$/.test(c.req.path)) ? photo(c, next) : c.req.method === "POST" && /^\/api\/orgs\/[^/]+\/site\/images$/.test(c.req.path) ? img(c, next) : small(c, next)));

  app.get("/api/health", (c) => c.json({ ok: true, app: c.env.APP_NAME, env: c.env.ENVIRONMENT }));
  app.route("/api/public/sites", publicSiteRoutes);
  app.route("/api/public", publicRoutes);
  app.route("/api/auth", authRoutes);
  app.route("/api/me", meRoutes);
  app.route("/api/orgs", orgRoutes);
  app.route("/api/platform", platformRoutes);

  // Site público da barbearia: devolve o app (SPA) já com título, descrição, Open Graph e JSON-LD para buscadores e redes sociais.
  // Subdomínio próprio de cada barbearia (slug.SITE_BASE_DOMAIN): a raiz "/" mostra o site publicado; o resto (assets, /api, /b/...) é o mesmo app.
  app.use("*", async (c, next) => {
    const slug = siteSubdomain(c.req.header("host"), c.env.SITE_BASE_DOMAIN);
    if (["GET", "HEAD"].includes(c.req.method) && c.req.path === "/") {
      if (slug) return serveSite(c, slug, true);
      // "/" passa pelo Worker (para reconhecer o subdomínio); nos demais hosts devolve o app normalmente
      if (c.env.ASSETS) return c.env.ASSETS.fetch(c.req.raw);
    }
    return next();
  });
  app.get("/s/:slug", (c) => serveSite(c, c.req.param("slug"), false));
  app.get("/k/:slug", (c) => serveCard(c, c.req.param("slug")));

  app.notFound((c) => c.json({ error: { code: "not_found", message: "Recurso não encontrado" } }, 404));

  app.onError((err, c) => {
    if (err instanceof HttpError) {
      return c.json({ error: { code: err.code, message: err.message } }, err.status);
    }
    if (err instanceof ZodError) {
      return c.json({ error: { code: "validation_error", message: "Dados inválidos" } }, 400);
    }
    const limit = Object.keys(DB_LIMITS).find((k) => err instanceof Error && err.message.includes(k));
    if (limit) return c.json({ error: { code: limit, message: DB_LIMITS[limit] } }, 409);
    // Nunca devolver detalhes internos ao cliente.
    console.error("unhandled_error", err instanceof Error ? err.message : String(err));
    return c.json({ error: { code: "internal_error", message: "Erro interno. Tente novamente." } }, 500);
  });

  return app;
}
