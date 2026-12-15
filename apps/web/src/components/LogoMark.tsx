import { useId, useMemo } from "react";
import { MARK_H, MARK_VIEWBOX, MARK_W, markInner } from "../lib/brand";

const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Marca do NaRégua: poste de barbeiro girando + pente com tesoura. `size` é a largura. Vetorial, sem imagem externa; segue as cores do tema. */
export function LogoMark({ size = 40, className = "", animate = true }: { size?: number; className?: string; animate?: boolean }) {
  const id = useId().replace(/:/g, "");
  const html = useMemo(() => markInner({ id, a1: "var(--a1, #8be3b7)", a2: "var(--a2, #19b978)", animate: animate && !reduced() }), [id, animate]);
  return <svg viewBox={MARK_VIEWBOX} width={size} height={Math.round((size * MARK_H) / MARK_W)} className={className} role="img" aria-label="NaRégua" xmlns="http://www.w3.org/2000/svg" dangerouslySetInnerHTML={{ __html: html }} />;
}
