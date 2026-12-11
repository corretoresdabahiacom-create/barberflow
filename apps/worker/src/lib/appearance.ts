import { z } from "zod";
import {
  BUTTON_STYLES, CARD_STYLES, DEFAULT_THEME, DENSITIES, FONTS, FONT_SIZES, HEX_RE, MENU_STYLES, MODES, RADII, SHADOWS, TEXT_WEIGHTS, THEME_IDS,
  TITLE_WEIGHTS, TRANSPARENCIES, checkAppearance, type CustomAppearance,
} from "@naregua/shared";
import { HttpError } from "./http";

const hex = z.string().regex(HEX_RE);
/** Personalização avançada (estrita: campos desconhecidos são recusados). */
export const customSchema = z.object({
  primary: hex.optional(), secondary: hex.optional(), accent: hex.optional(), background: hex.optional(), surface: hex.optional(),
  cardBg: hex.optional(), text: hex.optional(), borders: hex.optional(), button: hex.optional(), link: hex.optional(),
  mode: z.enum(MODES).optional(), shadow: z.enum(SHADOWS).optional(), radius: z.enum(RADII).optional(), density: z.enum(DENSITIES).optional(),
  transparency: z.enum(TRANSPARENCIES).optional(), font: z.enum(FONTS).optional(), fontSize: z.enum(FONT_SIZES).optional(),
  titleWeight: z.enum(TITLE_WEIGHTS).optional(), textWeight: z.enum(TEXT_WEIGHTS).optional(),
  cards: z.enum(CARD_STYLES).optional(), menu: z.enum(MENU_STYLES).optional(), buttons: z.enum(BUTTON_STYLES).optional(),
}).strict();
export const themeSchema = z.enum(THEME_IDS);

/** Leitura tolerante do que está salvo (valores já foram validados na gravação). */
export function appearanceOf(r: { theme?: string; custom?: string | null } | null | undefined): { theme: string; custom: CustomAppearance | null } {
  let custom: CustomAppearance | null = null;
  try { if (r?.custom) custom = customSchema.parse(JSON.parse(r.custom)) as CustomAppearance; } catch { custom = null; }
  return { theme: THEME_IDS.includes(r?.theme as never) ? (r!.theme as string) : DEFAULT_THEME, custom };
}

/** Recusa combinações ilegíveis (contraste WCAG) antes de gravar. */
export function assertLegible(theme: string, custom: CustomAppearance | null): void {
  const issues = checkAppearance(theme, custom);
  if (issues.length) throw new HttpError(400, "low_contrast", `Cores com pouco contraste: ${issues.map((i) => `${i.label} (${i.ratio}:1, mínimo ${i.min}:1)`).join("; ")}.`);
}
