import { PALETTES } from "./palettes";
export { PALETTES, type PaletteDef } from "./palettes";

/** Layouts de aparência (tokens). Os clássicos têm bloco próprio no CSS do app; os de paleta (palettes.ts) são gerados aqui. */
export const BASE_THEME_IDS = ["premium-dark", "modern-white", "modern-light", "black-red", "elegant-wood", "modern-blue"] as const;
export const THEME_IDS = [...BASE_THEME_IDS, ...PALETTES.map((p) => p.id)] as unknown as readonly [string, ...string[]];
export type ThemeId = string;
export const DEFAULT_THEME: ThemeId = "premium-dark";

/** Tokens extras dos temas gerados por paleta (os clássicos os têm no CSS). */
export interface ThemeExtra { elev: string; faint: string; a1: string; a3: string; sec: string; ink: string; shadow: string }
export interface ThemeInfo { id: ThemeId; label: string; description: string; dark: boolean; bg: string; surface: string; card: string; text: string; text2: string; border: string; accent: string; accent2: string; x?: ThemeExtra; group?: "classico" | "paleta" }
const BASE_THEMES: ThemeInfo[] = [
  { id: "premium-dark", label: "Apple Premium Dark", description: "Preto profundo com verde esmeralda (padrão).", dark: true, bg: "#090b0a", surface: "#111613", card: "#171d19", text: "#f5f7f5", text2: "#929b95", border: "#29332d", accent: "#19b978", accent2: "#159d67" },
  { id: "modern-white", label: "Modern White", description: "Branco minimalista, limpo e elegante, com toque verde.", dark: false, bg: "#f7f8fa", surface: "#ffffff", card: "#ffffff", text: "#171c24", text2: "#667080", border: "#e6e9ed", accent: "#16a36a", accent2: "#12855a" },
  { id: "modern-light", label: "Modern Light", description: "Claro e funcional, mais corporativo, com realces verdes.", dark: false, bg: "#eef1f4", surface: "#e4e9ee", card: "#fbfcfd", text: "#1b2530", text2: "#566272", border: "#cfd6de", accent: "#0f8a5a", accent2: "#0b6e48" },
  { id: "black-red", label: "Black Red", description: "Preto marcante com vermelho usado com moderação.", dark: true, bg: "#0b0b0d", surface: "#141417", card: "#1c1c21", text: "#f5f5f6", text2: "#a2a2aa", border: "#303036", accent: "#e53945", accent2: "#ff626b" },
  { id: "elegant-wood", label: "Elegant Wood", description: "Madeira escura e dourado: clássico de barbearia.", dark: true, bg: "#17120f", surface: "#211914", card: "#2b211a", text: "#f4ede4", text2: "#b9a999", border: "#49372a", accent: "#c49a5a", accent2: "#75482d" },
  { id: "modern-blue", label: "Modern Blue", description: "Azul tecnológico, profissional e confiável.", dark: true, bg: "#0c1422", surface: "#121f32", card: "#192a40", text: "#f3f7fc", text2: "#a4b3c7", border: "#2b3e57", accent: "#3b82f6", accent2: "#60a5fa" },
];

// ---- gerador de temas a partir de uma paleta 60/30/10 ----
const hx = (c: number[]) => `#${c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("")}`;
const rgbOf = (h: string): number[] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Mistura a→b (t de 0 a 1). */
function mix(a: string, b: string, t: number): string { const x = rgbOf(a), y = rgbOf(b); return hx(x.map((v, i) => v + (y[i]! - v) * t)); }
const lower = (h: string) => h.toLowerCase();
/** Empurra `c` na direção `to` até ter contraste mínimo com todas as bases. */
function pushUntil(c: string, to: string, bases: string[], min: number): string {
  let out = c;
  for (let i = 0; i <= 20 && bases.some((b) => contrastRatio(out, b) < min); i++) out = mix(c, to, (i + 1) / 20);
  return out;
}
/** Texto sobre a cor de destaque: o que tiver mais contraste entre quase preto, preto e branco. */
function inkOn(hex: string): string { return [onColor(hex), "#000000"].sort((p, q) => contrastRatio(q, hex) - contrastRatio(p, hex))[0]!; }

export function paletteToTheme(p: { id: string; label: string; principal: [string, string]; secundaria: [string, string]; destaque: [string, string] }): ThemeInfo {
  const P = lower(p.principal[1]), S = lower(p.secundaria[1]), D = lower(p.destaque[1]);
  const dark = contrastRatio(P, "#ffffff") > contrastRatio(P, "#000000");
  let bg: string, surface: string, card: string, elev: string, border: string, text: string, a1: string;
  if (dark) {
    bg = P; surface = mix(P, S, 0.09); card = mix(P, S, 0.15); elev = mix(P, S, 0.21); border = mix(P, S, 0.3);
    const base = contrastRatio(S, bg) >= 7 ? mix(S, "#ffffff", 0.45) : mix(P, "#ffffff", 0.92);
    text = pushUntil(base, "#ffffff", [bg, surface, card, elev], 7);
    a1 = pushUntil(D, "#ffffff", [bg, surface, card], 4.5);
  } else {
    bg = P; surface = mix(P, S, 0.09); card = mix(P, "#ffffff", 0.6); elev = mix(P, S, 0.07); border = mix(P, S, 0.24);
    const base = contrastRatio(S, bg) >= 7 ? S : mix(S, "#000000", 0.4);
    text = pushUntil(base, "#000000", [bg, surface, card, elev], 7);
    a1 = pushUntil(D, "#000000", [bg, surface, card], 4.5);
  }
  const bases = [bg, surface, card];
  let text2 = pushUntil(mix(text, bg, 0.36), text, bases, 4.5);
  const faint = mix(text, bg, 0.6);
  const a3 = mix(D, "#000000", 0.16);
  const shadow = dark ? "0 8px 24px -12px rgba(0,0,0,0.7)" : `0 1px 2px rgba(${rgbOf(text).join(",")},0.05), 0 8px 24px -14px rgba(${rgbOf(text).join(",")},0.2)`;
  return {
    id: p.id, label: p.label, dark, group: "paleta",
    description: `60% ${p.principal[0]} · 30% ${p.secundaria[0]} · 10% ${p.destaque[0]}`,
    bg, surface, card, text, text2, border, accent: a1, accent2: D,
    x: { elev, faint, a1, a3, sec: S, ink: inkOn(D), shadow },
  };
}
export const THEMES: ThemeInfo[] = [...BASE_THEMES.map((t) => ({ ...t, group: "classico" as const })), ...PALETTES.map(paletteToTheme)];
export function themeInfo(id: string | undefined): ThemeInfo { return THEMES.find((t) => t.id === id) ?? THEMES[0]!; }

export const HEX_RE = /^#[0-9a-fA-F]{6}$/;

function lum(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
}
/** Razão de contraste WCAG entre duas cores #RRGGBB (1 a 21). */
export function contrastRatio(a: string, b: string): number {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x! + 0.05) / (y! + 0.05);
}
/** Limites de contraste (WCAG 2.2 AA): texto normal 4.5:1; cores de destaque/botões 3:1. */
export const MIN_CONTRAST = 3;
export const MIN_TEXT_CONTRAST = 4.5;

export const CARD_STYLES = ["glass", "solid", "outline"] as const;
export const MENU_STYLES = ["glass", "solid"] as const;
export const BUTTON_STYLES = ["rounded", "square", "pill"] as const;
export const MODES = ["light", "dark"] as const;
export const SHADOWS = ["none", "soft", "strong"] as const;
export const RADII = ["sm", "md", "lg"] as const;
export const DENSITIES = ["compact", "comfortable", "spacious"] as const;
export const TRANSPARENCIES = ["low", "normal", "high"] as const;
export const FONTS = ["inter", "system", "serif", "mono"] as const;
export const FONT_SIZES = ["sm", "md", "lg"] as const;
export const TITLE_WEIGHTS = ["medium", "semibold", "bold"] as const;
export const TEXT_WEIGHTS = ["normal", "medium"] as const;
/** Cores editáveis (todas #RRGGBB). */
export const COLOR_KEYS = ["primary", "secondary", "accent", "background", "surface", "cardBg", "text", "borders", "button", "link"] as const;
export type ColorKey = (typeof COLOR_KEYS)[number];

export interface CustomAppearance {
  primary?: string; secondary?: string; accent?: string; background?: string; surface?: string; cardBg?: string; cards?: (typeof CARD_STYLES)[number];
  text?: string; borders?: string; button?: string; link?: string;
  mode?: (typeof MODES)[number]; shadow?: (typeof SHADOWS)[number]; radius?: (typeof RADII)[number]; density?: (typeof DENSITIES)[number];
  transparency?: (typeof TRANSPARENCIES)[number]; font?: (typeof FONTS)[number]; fontSize?: (typeof FONT_SIZES)[number];
  titleWeight?: (typeof TITLE_WEIGHTS)[number]; textWeight?: (typeof TEXT_WEIGHTS)[number];
  menu?: (typeof MENU_STYLES)[number]; buttons?: (typeof BUTTON_STYLES)[number];
}

/** Tema efetivo: se o modo claro/escuro escolhido diverge do layout, usa o layout padrão daquele modo. */
export function effectiveTheme(theme: string, custom: CustomAppearance | null | undefined): ThemeId {
  const t = themeInfo(theme);
  if (custom?.mode === "light" && t.dark) return "modern-white";
  if (custom?.mode === "dark" && !t.dark) return "premium-dark";
  return t.id;
}

/** Texto legível sobre uma cor de fundo: escuro ou branco, o que tiver mais contraste (sempre ≥ 4,5:1). */
export function onColor(hex: string): string {
  return contrastRatio(hex, "#14110f") >= contrastRatio(hex, "#ffffff") ? "#14110f" : "#ffffff";
}

export interface ContrastIssue { key: string; label: string; ratio: number; min: number }
/** Verifica combinações ilegíveis na paleta efetiva (layout + personalização). Vazio = tudo legível. */
export function checkAppearance(theme: string, custom: CustomAppearance | null | undefined): ContrastIssue[] {
  const c = custom ?? {};
  const t = themeInfo(effectiveTheme(theme, c));
  const bg = c.background ?? t.bg, card = c.cardBg ?? t.card, text = c.text ?? t.text;
  const surface = c.surface ?? t.surface;
  const btn = c.button ?? c.primary ?? t.accent;
  const out: ContrastIssue[] = [];
  const need = (key: string, label: string, a: string, b: string, min: number) => { const ratio = contrastRatio(a, b); if (ratio < min) out.push({ key, label, ratio: Math.round(ratio * 10) / 10, min }); };
  need("text", "Texto sobre o fundo", text, bg, MIN_TEXT_CONTRAST);
  need("text", "Texto sobre os cartões", text, card, MIN_TEXT_CONTRAST);
  need("text", "Texto sobre as superfícies", text, surface, MIN_TEXT_CONTRAST);
  if (c.primary) need("primary", "Cor principal sobre o fundo", c.primary, bg, MIN_CONTRAST);
  if (c.secondary) need("secondary", "Cor secundária sobre o fundo", c.secondary, bg, MIN_CONTRAST);
  if (c.accent) need("accent", "Cor de destaque sobre o fundo", c.accent, bg, MIN_CONTRAST);
  if (c.link) need("link", "Links sobre o fundo", c.link, bg, MIN_TEXT_CONTRAST);
  if (c.button || c.primary) { need("button", "Botão sobre o fundo", btn, bg, MIN_CONTRAST); need("button", "Texto do botão", onColor(btn), btn, MIN_TEXT_CONTRAST); }
  if (c.borders) need("borders", "Bordas sobre o fundo", c.borders, bg, 1.2);
  return out.filter((v, i, a) => a.findIndex((w) => w.label === v.label) === i);
}
