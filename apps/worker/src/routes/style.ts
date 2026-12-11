import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../auth/middleware";
import { OCCASIONS, VIBES, parseStyle, sniffImage, stylePrompt } from "../domain/style";
import { audit } from "../lib/audit";
import { HttpError, parseBody } from "../lib/http";
import { isoNow } from "../lib/util";
import { generateForOrg, loadSettings, withAiFor } from "./ai";
import { loadOrgProviders } from "./ai-providers";
import { loadPublicUnit } from "./public";

export const styleRoutes = new Hono<AppEnv>();

const slugOf = (c: import("hono").Context<AppEnv>) => c.req.param("slug") ?? "";

/** O recurso está disponível nesta barbearia? (dono ligou + há provedor de IA). Não revela nomes de provedores. */
styleRoutes.get("/units/:slug/style", async (c) => {
  const unit = await loadPublicUnit(c.env.DB, slugOf(c));
  const s = await loadSettings(c.env.DB, unit.organization_id);
  const providers = c.get("deps").ai.available(c.env, await loadOrgProviders(c, unit.organization_id));
  c.header("Cache-Control", "no-store");
  return c.json({ available: s.enabled === 1 && s.style_enabled === 1 && providers.length > 0, occasions: OCCASIONS, vibes: VIBES });
});

const body = z
  .object({
    photo: z.string().min(1000).max(2_100_000),
    occasion: z.enum(OCCASIONS),
    vibe: z.enum(VIBES),
    consent: z.literal(true),
    adult: z.literal(true),
    notes: z.string().trim().max(200).optional(),
  })
  .strict();

/**
 * Foto → sugestão de visual. A foto NÃO é gravada, nem logada, nem fica em cache: vai direto ao provedor de IA e é descartada.
 * Só fica registrado em auditoria que houve consentimento (sem nenhum dado da imagem).
 */
styleRoutes.post("/units/:slug/style", async (c) => {
  const user = c.get("user");
  if (user.email_verified !== 1 || !user.email_norm) throw new HttpError(403, "email_not_verified", "Confirme seu e-mail para usar o Monte seu visual");
  const b = await parseBody(c, body);
  const img = sniffImage(b.photo);
  if (!img) throw new HttpError(400, "invalid_photo", "Foto inválida. Use JPG, PNG ou WebP de até ~1 MB.");
  const unit = await loadPublicUnit(c.env.DB, slugOf(c));
  const orgId = unit.organization_id;
  const { results } = await c.env.DB.prepare("SELECT name FROM services WHERE organization_id = ? AND status = 'active' ORDER BY name LIMIT 30").bind(orgId).all<{ name: string }>();
  const names = results.map((r) => r.name);
  const p = { ...stylePrompt(b.occasion, b.vibe, names, b.notes), images: [{ mime: img.mime, data: b.photo }] };

  let used = "";
  const look = await withAiFor(c, orgId, "style_advice", async () => {
    const res = await generateForOrg(c, orgId, p);
    const parsed = parseStyle(res.text, names);
    if (parsed === "no_face") throw new HttpError(422, "no_face", "Não consegui ver seu rosto e cabelo. Tire a foto de frente, com boa luz.");
    if (!parsed) throw new Error("bad_output");
    used = res.provider;
    return { value: parsed, provider: res.provider };
  });
  await audit(c.env.DB, { orgId, actorUserId: user.id, action: "style.generated", entity: "style_advice", entityId: unit.id, details: { occasion: b.occasion, vibe: b.vibe, consent: true }, now: isoNow(c.get("deps").now()) });
  c.header("Cache-Control", "no-store");
  return c.json({
    look,
    ai: { provider: used },
    note: `Sugestão gerada por IA (${used}) a partir da sua foto, que não foi guardada. É uma inspiração: converse com seu barbeiro.`,
  });
});
