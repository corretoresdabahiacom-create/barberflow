import { Undo2 } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

/** Há uma tela anterior dentro do app? (o React Router guarda a posição em history.state.idx) */
const hasPrevious = () => ((typeof history !== "undefined" ? (history.state as { idx?: number } | null)?.idx : 0) ?? 0) > 0;

/**
 * Botão discreto de voltar (seta curvada). Volta à tela anterior; se o app foi aberto direto nesta tela,
 * vai para `fallback` (só quando informado, senão o botão nem aparece).
 */
export function BackButton({ fallback, className = "" }: { fallback?: string; className?: string }) {
  const nav = useNavigate();
  useLocation(); // reavalia a cada navegação
  if (!hasPrevious() && !fallback) return null;
  return (
    <button type="button" aria-label="Voltar" title="Voltar" onClick={() => (hasPrevious() ? nav(-1) : nav(fallback!, { replace: true }))}
      className={`grid size-9 place-items-center rounded-full text-mute/80 transition hover:bg-white/10 hover:text-[var(--fg,inherit)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95 ${className}`}>
      <Undo2 size={19} strokeWidth={2} aria-hidden />
    </button>
  );
}

/** Faixa fina com o botão de voltar para as páginas fora do painel (que tem o seu próprio). Some nas telas iniciais. */
export function BackBar() {
  const { pathname } = useLocation();
  if (pathname === "/" || pathname === "/entrar" || pathname === "/c" || pathname.startsWith("/app") || !hasPrevious()) return null;
  return <div className="mx-auto flex max-w-5xl px-3 pt-[max(0.5rem,env(safe-area-inset-top))]"><BackButton /></div>;
}
