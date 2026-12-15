import { iconSvg } from "./brand";

/**
 * Ícone da aba com o poste girando. Navegadores não animam SVG de favicon (a maioria), então trocamos
 * 8 quadros prontos, só com a aba visível e se a pessoa não pediu menos movimento.
 */
export function startFaviconSpin(): void {
  if (typeof document === "undefined" || typeof matchMedia !== "function" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const frames = Array.from({ length: 8 }, (_, i) => `data:image/svg+xml,${encodeURIComponent(iconSvg({ phase: (i / 8) * 4, rx: 96, scale: 0.92 }))}`);
  let i = 0, timer: number | undefined;
  const show = () => {
    const old = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    const next = document.createElement("link");
    next.rel = "icon"; next.type = "image/svg+xml"; next.href = frames[i = (i + 1) % frames.length]!;
    if (old) old.replaceWith(next); else document.head.appendChild(next);
  };
  const run = () => { if (timer === undefined && document.visibilityState === "visible") timer = window.setInterval(show, 150); };
  const stop = () => { if (timer !== undefined) { clearInterval(timer); timer = undefined; } };
  document.addEventListener("visibilitychange", () => (document.visibilityState === "visible" ? run() : stop()));
  run();
}
