import { THEMES, type ThemeId } from "@naregua/shared";

/** Miniatura de um layout: mini painel com menu, cartões e botão, desenhado com as cores do próprio layout. */
export function ThemeThumb({ id }: { id: ThemeId }) {
  const t = THEMES.find((x) => x.id === id)!;
  const line = t.dark ? "rgba(255,255,255,0.14)" : "rgba(20,24,35,0.12)";
  return (
    <svg viewBox="0 0 160 100" role="img" aria-label={`Miniatura do layout ${t.label}`} className="w-full rounded-xl">
      <rect width="160" height="100" fill={t.bg} />
      <rect x="0" y="0" width="30" height="100" fill={t.card} />
      {[16, 30, 44].map((y) => <rect key={y} x="7" y={y} width="16" height="6" rx="3" fill={y === 16 ? t.accent : line} />)}
      <rect x="38" y="10" width="60" height="7" rx="3.5" fill={t.text} opacity="0.85" />
      <rect x="38" y="24" width="52" height="34" rx="7" fill={t.card} stroke={line} />
      <rect x="44" y="31" width="26" height="5" rx="2.5" fill={t.text} opacity="0.7" />
      <rect x="44" y="42" width="38" height="9" rx="4.5" fill={t.accent} />
      <rect x="96" y="24" width="52" height="34" rx="7" fill={t.card} stroke={line} />
      <polyline points="102,52 112,44 121,48 131,34 141,40" fill="none" stroke={t.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="38" y="66" width="110" height="9" rx="4.5" fill={t.card} stroke={line} />
      <rect x="38" y="80" width="70" height="9" rx="4.5" fill={t.card} stroke={line} />
    </svg>
  );
}
