/**
 * Preferências de cookies e rastreamento (LGPD art. 7º, I e 8º; Guia de Cookies da ANPD).
 * - Essenciais (sessão de login em cookie HttpOnly, preferências do app, proteção anti-robô): sempre ativos, não dependem de consentimento.
 * - Estatística (Cloudflare Web Analytics, sem cookies e sem identificar a pessoa): só depois de "Aceitar".
 * - Publicidade (pixels de redes sociais): o NaRégua NÃO usa. A categoria existe para que nada seja instalado sem escolha.
 * A escolha fica neste navegador (com data e versão) e pode ser mudada a qualquer momento pelo link do rodapé.
 */
import { CF_BEACON_TOKEN } from "../config/app";

export const CONSENT_VERSION = "2026-12-15";
const KEY = "naregua:cookie-consent";
export interface Consent { v: string; analytics: boolean; marketing: boolean; at: string }

export function getConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    const c = raw ? (JSON.parse(raw) as Consent) : null;
    return c && c.v === CONSENT_VERSION ? c : null;
  } catch { return null; }
}
const EVT = "naregua:consent";
export function setConsent(c: Omit<Consent, "v" | "at">): void {
  const full: Consent = { ...c, v: CONSENT_VERSION, at: new Date().toISOString() };
  try { localStorage.setItem(KEY, JSON.stringify(full)); } catch { /* sem armazenamento: vale só nesta página */ }
  window.dispatchEvent(new CustomEvent(EVT, { detail: full }));
  applyConsent(full);
}
export function onConsent(fn: (c: Consent | null) => void): () => void {
  const h = (e: Event) => fn((e as CustomEvent<Consent>).detail);
  window.addEventListener(EVT, h);
  return () => window.removeEventListener(EVT, h);
}
export const OPEN_PREFS_EVT = "naregua:cookie-prefs";
export const openCookiePrefs = () => window.dispatchEvent(new Event(OPEN_PREFS_EVT));

let loaded = false;
/** Carrega o que depende de consentimento. Sem token configurado, nada é carregado. */
export function applyConsent(c: Consent | null = getConsent()): void {
  if (!c?.analytics || loaded || !CF_BEACON_TOKEN) return;
  loaded = true;
  const s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_BEACON_TOKEN, spa: true }));
  document.head.appendChild(s);
}
