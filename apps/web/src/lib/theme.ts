import type { CSSProperties } from "react";
import type { CustomAppearance } from "@naregua/shared";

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
/** Texto legível sobre uma cor de botão: escuro ou branco conforme a luminância. */
export function onColor(hex: string): string {
  const [r, g, b] = rgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? "#14110f" : "#ffffff";
}

/** Atributos e variáveis CSS de um layout + personalização. Servem para o <html> (app) ou para um contêiner (prévia/site). */
export function themeProps(a: Appearance | null | undefined): { attrs: Record<string, string>; style: CSSProperties } {
  const theme = a?.theme ?? "premium-dark";
  const c = a?.custom ?? {};
  const attrs: Record<string, string> = { "data-theme": theme };
  if (c.cards && c.cards !== "glass") attrs["data-cards"] = c.cards;
  if (c.menu && c.menu !== "glass") attrs["data-menu"] = c.menu;
  if (c.buttons && c.buttons !== "rounded") attrs["data-btn"] = c.buttons;
  const style: Record<string, string> = {};
  if (c.primary) { style["--color-amber"] = c.primary; style["--color-amber-dark"] = shade(c.primary, -0.2); style["--a1"] = shade(c.primary, 0.25); style["--a2"] = c.primary; style["--a3"] = shade(c.primary, -0.15); }
  if (c.secondary) style["--sec"] = c.secondary;
  if (c.button) { style["--btn-a"] = shade(c.button, 0.2); style["--btn-b"] = c.button; style["--color-ink"] = onColor(c.button); }
  return { attrs, style: style as CSSProperties };
}

const MANAGED = ["data-theme", "data-cards", "data-menu", "data-btn"];
const VARS = ["--color-amber", "--color-amber-dark", "--a1", "--a2", "--a3", "--sec", "--btn-a", "--btn-b", "--color-ink"];
/** Aplica o layout ao app inteiro, na hora (sem recarregar). */
export function applyAppearance(a: Appearance | null | undefined): void {
  const r = document.documentElement;
  for (const k of MANAGED) r.removeAttribute(k);
  for (const v of VARS) r.style.removeProperty(v);
  const { attrs, style } = themeProps(a);
  for (const [k, v] of Object.entries(attrs)) r.setAttribute(k, v);
  for (const [k, v] of Object.entries(style as Record<string, string>)) r.style.setProperty(k, v);
  const bg = a?.theme === "modern-light" ? "#f4f5f7" : a?.theme === "black-red" ? "#0b0b0c" : a?.theme === "elegant-wood" ? "#21160f" : a?.theme === "modern-blue" ? "#0f172a" : "#14110f";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
}

const EVT = "naregua:appearance";
export function announceAppearance(a: Appearance): void { window.dispatchEvent(new CustomEvent(EVT, { detail: a })); }
export function onAppearance(fn: (a: Appearance) => void): () => void {
  const h = (e: Event) => fn((e as CustomEvent<Appearance>).detail);
  window.addEventListener(EVT, h);
  return () => window.removeEventListener(EVT, h);
}
