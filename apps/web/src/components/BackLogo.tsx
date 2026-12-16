import { useNavigate } from "react-router-dom";
import { Logo } from "./ui";

/** Há uma tela anterior dentro do app? (o React Router guarda a posição em history.state.idx) */
const hasPrevious = () => ((typeof history !== "undefined" ? (history.state as { idx?: number } | null)?.idx : 0) ?? 0) > 0;

/**
 * Logomarca + nome do app no cabeçalho, com a função de voltar: ao clicar volta à tela anterior;
 * se o app foi aberto direto nesta tela, vai para `fallback`.
 */
export function BackLogo({ fallback = "/", className = "" }: { fallback?: string; className?: string }) {
  const nav = useNavigate();
  return (
    <a href={fallback} aria-label="Voltar" title="Voltar" className={className}
      onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); if (hasPrevious()) nav(-1); else nav(fallback, { replace: true }); }}>
      <Logo />
    </a>
  );
}
