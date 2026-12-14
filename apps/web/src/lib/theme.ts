import type { CSSProperties } from "react";
import { contrastRatio, effectiveTheme, onColor, themeInfo, type CustomAppearance } from "@naregua/shared";

export interface Appearance { theme: string; custom: CustomAppearance | null }
const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
function rgb(hex: string): [number, number, number] { return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number]; }
const toHex = (c: number[]) => `#${c.map((v) => clamp(v).toString(16).padStart(2, "0")).join("")}`;
/** Mistura com branco (t>0) ou preto (t<0). */
export function shade(hex: string, t: number): string {
  const [r, g, b] = rgb(hex);
  const to = t >= 0 ? 255 : 0, k = Math.abs(t);
  return toHex([r + (to - r) * k, g + (to - g) * k, b + (to - b) * k]);
}
const isDark = (hex: string) => contrastRatio(hex, "#000000") > contrastRatio(hex, "#ffffff");
export { onColor };

/**
 * Tokens de um tema + personalização -> atributos (data-*) e variáveis CSS.
 * Único ponto que traduz a configuração em estilo: componentes só usam variáveis, sem condicionais por tema.
 * Serve para o <html> (app) ou para um contêiner (prévia, página pública).
 */
export function themeProps(a: Appearance | null | undefined): { attrs: Record<string, string>; style: CSSProperties } {
  const c = a?.custom ?? {};
  const theme = effectiveTheme(a?.theme ?? "premium-dark", c);
  const t = themeInfo(theme);
  const attrs: Record<string, string> = { "data-theme": theme };
  const set = (k: string, v: string | undefined, def: string) => { if (v && v !== def) attrs[k] = v; };
  set("data-cards", c.cards, "glass"); set("data-menu", c.menu, "glass"); set("data-btn", c.buttons, "rounded");
  set("data-shadow", c.shadow, "soft"); set("data-radius", c.radius, "md"); set("data-spacing", c.density, "comfortable");
  set("data-glass", c.transparency, "normal"); set("data-font", c.font, "inter"); set("data-fs", c.fontSize, "md");
  set("data-tw", c.titleWeight, "semibold"); set("data-xw", c.textWeight, "normal");

  const s: Record<string, string> = {};
  // Temas gerados por paleta: todas as variáveis vêm do próprio tema (sem bloco no CSS); a personalização abaixo ainda sobrepõe.
  if (t.x) {
    const x = t.x, rgbTxt = rgb(t.text).join(" ");
    Object.assign(s, {
      colorScheme: t.dark ? "dark" : "light", "--w": rgbTxt, "--hi": "255 255 255",
      "--color-ink": x.ink, "--color-coal": t.surface, "--color-panel": t.card, "--color-elev": x.elev, "--color-line": t.border,
      "--color-cream": t.text, "--color-mute": t.text2, "--color-faint": x.faint,
      "--color-amber": x.a1, "--color-amber-dark": x.a3, "--a1": x.a1, "--a2": t.accent2, "--a3": x.a3, "--sec": x.sec,
      "--color-white": t.dark ? "#fff" : t.text, "--color-black": t.dark ? "#000" : t.card, "--shadow": x.shadow,
      "--bar-bg": `color-mix(in srgb, ${t.surface} 90%, transparent)`, "--field-bg": t.dark ? t.surface : t.card,
      "--glass-1": t.card, "--glass-2": t.card,
      "--page-bg": t.dark ? `radial-gradient(44rem 26rem at 92% -10%, color-mix(in srgb, ${t.accent2} 11%, transparent), transparent 62%), ${t.bg}` : t.bg,
      "--hero-bg": `radial-gradient(26rem 14rem at 92% -20%, color-mix(in srgb, ${t.accent2} 16%, transparent), transparent 64%), linear-gradient(160deg, ${t.dark ? x.elev : t.card}, ${t.dark ? t.card : t.surface} 75%)`,
    });
    if (!t.dark) Object.assign(s, { "--color-ok": "#0f7a50", "--color-bad": "#b83232", "--color-warn": "#8a5a00", "--color-info": "#1d5fd6" });
  }
  if (c.primary) { s["--color-amber"] = c.primary; s["--color-amber-dark"] = shade(c.primary, -0.2); s["--a1"] = shade(c.primary, 0.25); s["--a2"] = c.primary; s["--a3"] = shade(c.primary, -0.15); }
  if (c.accent) s["--a1"] = c.accent;
  if (c.secondary) s["--sec"] = c.secondary;
  const bg = c.background ?? t.bg;
  if (c.background) s["--page-bg"] = c.background;
  if (c.surface) { s["--color-coal"] = c.surface; s["--bar-bg"] = `color-mix(in srgb, ${c.surface} 90%, transparent)`; s["--field-bg"] = c.surface; }
  if (c.cardBg) {
    s["--color-panel"] = c.cardBg; s["--glass-1"] = c.cardBg; s["--glass-2"] = c.cardBg;
    s["--color-elev"] = shade(c.cardBg, isDark(c.cardBg) ? 0.06 : -0.04);
  }
  if (c.text) { s["--color-cream"] = c.text; s["--color-mute"] = `color-mix(in srgb, ${c.text} 66%, ${bg})`; s["--color-faint"] = `color-mix(in srgb, ${c.text} 42%, ${bg})`; s["--w"] = rgb(c.text).join(" "); }
  if (c.borders) s["--color-line"] = c.borders;
  if (c.link) s["--color-info"] = c.link;
  const btn = c.button ?? c.primary;
  if (c.button) { s["--btn-a"] = shade(c.button, 0.2); s["--btn-b"] = c.button; }
  if (btn) s["--color-ink"] = onColor(btn);
  return { attrs, style: s as CSSProperties };
}

const MANAGED = ["data-theme", "data-cards", "data-menu", "data-btn", "data-shadow", "data-radius", "data-spacing", "data-glass", "data-font", "data-fs", "data-tw", "data-xw"];
/** Toda variável que themeProps pode definir: limpas antes de cada aplicação, para nunca sobrar cor do tema anterior. */
const VARS = ["color-scheme", "--hi", "--shadow", "--color-ok", "--color-bad", "--color-warn", "--color-white", "--color-black", "--hero-bg", "--color-amber", "--color-amber-dark", "--a1", "--a2", "--a3", "--sec", "--page-bg", "--color-coal", "--bar-bg", "--field-bg", "--color-panel", "--glass-1", "--glass-2", "--color-elev", "--color-cream", "--color-mute", "--color-faint", "--w", "--color-line", "--color-info", "--btn-a", "--btn-b", "--color-ink"];

/** Aplica um tema ao app inteiro (<html>), na hora e sem recarregar. `null` volta ao tema pessoal salvo neste aparelho. */
export function applyAppearance(a: Appearance | null | undefined): void {
  const next = a === null ? loadMine() : a;
  const r = document.documentElement;
  for (const k of MANAGED) r.removeAttribute(k);
  for (const v of VARS) r.style.removeProperty(v);
  const { attrs, style } = themeProps(next);
  for (const [k, v] of Object.entries(attrs)) r.setAttribute(k, v);
  for (const [k, v] of Object.entries(style as Record<string, string>)) r.style.setProperty(k.startsWith("--") ? k : k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase()), v);
  const bg = next?.custom?.background ?? themeInfo(attrs["data-theme"]).bg;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
}

// ---- Tema pessoal do painel (por usuário; cópia local para abrir já com o tema certo, antes da API responder) ----
const MINE_KEY = "naregua:my-appearance";
export function loadMine(): Appearance | undefined {
  try { const v = localStorage.getItem(MINE_KEY); return v ? (JSON.parse(v) as Appearance) : undefined; } catch { return undefined; }
}
export function saveMine(a: Appearance | null): void {
  try { if (a) localStorage.setItem(MINE_KEY, JSON.stringify(a)); else localStorage.removeItem(MINE_KEY); } catch { /* sem armazenamento: só não abre já com o tema */ }
}
/** Páginas públicas (agendamento e site) usam a identidade da barbearia, nunca o tema pessoal. */
export const isPublicPath = (p: string) => /^\/(b|s|k)\//.test(p);

const EVT = "naregua:appearance";
export function announceAppearance(a: Appearance): void { window.dispatchEvent(new CustomEvent(EVT, { detail: a })); }
export function onAppearance(fn: (a: Appearance) => void): () => void {
  const h = (e: Event) => fn((e as CustomEvent<Appearance>).detail);
  window.addEventListener(EVT, h);
  return () => window.removeEventListener(EVT, h);
}
