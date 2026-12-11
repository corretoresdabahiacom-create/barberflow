import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../auth/middleware";
import { requirePerm } from "../auth/rbac";
import { GENDERS, OCCASIONS, SKIN_TONES, STUDIO_VIBES, parseStudio, studioPrompt } from "../domain/studio";
import { sniffImage } from "../domain/style";
import { audit } from "../lib/audit";
import { HttpError, parseBody } from "../lib/http";
import { isoNow } from "../lib/util";
import { generateForOrg, loadSettings, withAi } from "./ai";
import { loadOrgProviders } from "./ai-providers";

/** Estúdio: dono, gerente, administrador de unidade e barbeiro cadastrado (permissão studio.use). */
export const studioRoutes = new Hono<AppEnv>();

studioRoutes.get("/studio", async (c) => {
  const org = c.get("org");
  requirePerm(org, "studio.use");
  const s = await loadSettings(c.env.DB, org.id);
  const providers = c.get("deps").ai.available(c.env, await loadOrgProviders(c, org.id));
  c.header("Cache-Control", "no-store");
  return c.json({ available: s.enabled === 1 && s.style_enabled === 1 && providers.length > 0, aiEnabled: s.enabled === 1, styleEnabled: s.style_enabled === 1, hasProvider: providers.length > 0, occasions: OCCASIONS, genders: GENDERS, skinTones: SKIN_TONES, vibes: STUDIO_VIBES });
});

const body = z.object({
  photo: z.string().min(1000).max(2_100_000),
  gender: z.enum(GENDERS),
  skinTone: z.enum(SKIN_TONES).default("auto"),
  occasion: z.enum(OCCASIONS).nullable().optional(),
  vibe: z.enum(STUDIO_VIBES).nullable().optional(),
  consent: z.literal(true),
  adult: z.literal(true),
  notes: z.string().trim().max(200).optional(),
}).strict();

/** Foto do cliente → sugestões. A foto NÃO é gravada, logada nem guardada em cache: vai ao provedor de IA e é descartada. */
studioRoutes.post("/studio/analyze", async (c) => {
  const org = c.get("org");
  const user = c.get("user");
  requirePerm(org, "studio.use");
  const b = await parseBody(c, body);
  const img = sniffImage(b.photo);
  if (!img) throw new HttpError(400, "invalid_photo", "Foto inválida. Use JPG, PNG ou WebP de até ~1 MB.");
  const { results } = await c.env.DB.prepare("SELECT name FROM services WHERE organization_id = ? AND status = 'active' ORDER BY name LIMIT 30").bind(org.id).all<{ name: string }>();
  const names = results.map((r) => r.name);
  const p = { ...studioPrompt({ gender: b.gender, skinTone: b.skinTone, occasion: b.occasion ?? null, vibe: b.vibe ?? null, services: names, notes: b.notes }), images: [{ mime: img.mime, data: b.photo }] };
  let used = "";
  const look = await withAi(c, "style_advice", async () => {
    const res = await generateForOrg(c, org.id, p);
    const parsed = parseStudio(res.text, names, b.gender);
    if (parsed === "no_face") throw new HttpError(422, "no_face", "Não consegui ver o rosto e o cabelo. Foto de frente, com boa luz, sem boné.");
    if (!parsed) throw new Error("bad_output");
    used = res.provider;
    return { value: parsed, provider: res.provider };
  });
  await audit(c.env.DB, { orgId: org.id, actorUserId: user.id, action: "studio.generated", entity: "style_advice", entityId: org.id, details: { gender: b.gender, occasion: b.occasion ?? null, skin: b.skinTone, provider: used, consent: true }, now: isoNow(c.get("deps").now()) });
  c.header("Cache-Control", "no-store");
  return c.json({ look, ai: { provider: used, kind: "análise de imagem e texto" }, note: `Sugestão gerada por IA (${used}) a partir da foto, que não foi guardada. É uma inspiração: a decisão final é do profissional e do cliente.` });
});
