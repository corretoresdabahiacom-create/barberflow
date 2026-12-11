/** Layouts de aparência (tokens). Os valores visuais completos ficam no CSS do app; aqui só o que o servidor valida. */
export const THEME_IDS = ["premium-dark", "modern-light", "black-red", "elegant-wood", "modern-blue"] as const;
export type ThemeId = (typeof THEME_IDS)[number];
export const DEFAULT_THEME: ThemeId = "premium-dark";

export interface ThemeInfo { id: ThemeId; label: string; description: string; dark: boolean; bg: string; card: string; text: string; accent: string; accent2: string }
export const THEMES: ThemeInfo[] = [
  { id: "premium-dark", label: "Apple Premium Dark", description: "Preto profundo com verde esmeralda, estilo Apple.", dark: true, bg: "#090b0a", card: "#171d19", text: "#f5f7f5", accent: "#19b978", accent2: "#159d67" },
  { id: "modern-light", label: "Modern Light", description: "Claro, minimalista e limpo.", dark: false, bg: "#f4f5f7", card: "#ffffff", text: "#1b1f27", accent: "#2f6fed", accent2: "#1d4fc4" },
  { id: "black-red", label: "Black Red", description: "Preto marcante com vermelho de destaque.", dark: true, bg: "#0b0b0c", card: "#1a1a1d", text: "#f5f5f5", accent: "#e5383b", accent2: "#a4161a" },
  { id: "elegant-wood", label: "Elegant Wood", description: "Madeira, marrom e bege: clássico de barbearia.", dark: true, bg: "#21160f", card: "#3a2619", text: "#f3e6d3", accent: "#d4a373", accent2: "#a9744b" },
  { id: "modern-blue", label: "Modern Blue", description: "Azul tecnológico com grafite e branco.", dark: true, bg: "#0f172a", card: "#1c2740", text: "#eef3fb", accent: "#3b82f6", accent2: "#1d4ed8" },
];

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
/** Limite para evitar combinações ilegíveis: cor principal precisa ter ao menos 3:1 contra o fundo do layout. */
export const MIN_CONTRAST = 3;

export const CARD_STYLES = ["glass", "solid", "outline"] as const;
export const MENU_STYLES = ["glass", "solid"] as const;
export const BUTTON_STYLES = ["rounded", "square", "pill"] as const;
export interface CustomAppearance {
  primary?: string; secondary?: string; button?: string;
  cards?: (typeof CARD_STYLES)[number]; menu?: (typeof MENU_STYLES)[number]; buttons?: (typeof BUTTON_STYLES)[number];
}
