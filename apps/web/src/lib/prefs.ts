import { useCallback, useEffect, useState } from "react";

export const ACCENTS = [
  { key: "amber", label: "Âmbar", color: "#f2b134" },
  { key: "blue", label: "Azul", color: "#5b9bff" },
  { key: "emerald", label: "Esmeralda", color: "#34d399" },
  { key: "rose", label: "Rosa", color: "#fb6f92" },
  { key: "violet", label: "Violeta", color: "#a78bfa" },
  { key: "sky", label: "Céu", color: "#38bdf8" },
] as const;
export type AccentKey = (typeof ACCENTS)[number]["key"];

/** Seções do Início que o usuário pode ligar/desligar. */
export const HOME_WIDGETS = [
  { key: "setup", label: "Primeiros passos" },
  { key: "hours", label: "Hoje, hora a hora" },
  { key: "week", label: "Próximos 7 dias" },
  { key: "counts", label: "Equipe e serviços (contagens)" },
  { key: "link", label: "Link de agendamento" },
] as const;

export interface Prefs {
  /** Cor pessoal; ausente = usa a cor da barbearia. */
  accent?: AccentKey;
  density: "comfortable" | "compact";
  /** Até 4 atalhos da barra inferior (chaves das seções). Vazio = padrão. */
  bottom: string[];
  /** Seções do menu escondidas. */
  hidden: string[];
  /** Widgets do Início escondidos. */
  homeHidden: string[];
}
export const DEFAULT_PREFS: Prefs = { density: "comfortable", bottom: [], hidden: [], homeHidden: [] };

const key = (orgId: string) => `naregua.prefs.${orgId}`;
const EVT = "naregua:prefs";

export function loadPrefs(orgId: string): Prefs {
  try {
    const raw = localStorage.getItem(key(orgId));
    if (!raw) return DEFAULT_PREFS;
    const p = JSON.parse(raw) as Partial<Prefs>;
    const arr = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, 30) : []);
    return {
      accent: ACCENTS.some((a) => a.key === p.accent) ? p.accent : undefined,
      density: p.density === "compact" ? "compact" : "comfortable",
      bottom: arr(p.bottom).slice(0, 4), hidden: arr(p.hidden), homeHidden: arr(p.homeHidden),
    };
  } catch { return DEFAULT_PREFS; }
}
export function savePrefs(orgId: string, p: Prefs): void {
  try { localStorage.setItem(key(orgId), JSON.stringify(p)); } catch { /* sem armazenamento: vale só nesta sessão */ }
  window.dispatchEvent(new Event(EVT));
}

export function applyTheme(accent: string | undefined, density: Prefs["density"]): void {
  const r = document.documentElement;
  if (accent && accent !== "amber") r.dataset.accent = accent; else delete r.dataset.accent;
  if (density === "compact") r.dataset.density = "compact"; else delete r.dataset.density;
}

/** Preferências do usuário nesta barbearia (reativas entre componentes). */
export function usePrefs(orgId: string): [Prefs, (patch: Partial<Prefs>) => void] {
  const [p, setP] = useState<Prefs>(() => loadPrefs(orgId));
  useEffect(() => {
    setP(loadPrefs(orgId));
    const h = () => setP(loadPrefs(orgId));
    window.addEventListener(EVT, h);
    return () => window.removeEventListener(EVT, h);
  }, [orgId]);
  const update = useCallback((patch: Partial<Prefs>) => savePrefs(orgId, { ...loadPrefs(orgId), ...patch }), [orgId]);
  return [p, update];
}
