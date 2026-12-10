import type { LucideIcon } from "lucide-react";

export type Tone = "amber" | "blue" | "green" | "red" | "violet" | "teal" | "slate";

/** Ícone em "azulejo" com relevo e brilho (aparência de ícone de app, sem imagem externa). */
export function Ico({ icon: I, tone = "amber", size = 44 }: { icon: LucideIcon; tone?: Tone; size?: number }) {
  return (
    <span className={`tile tile-${tone}`} style={{ width: size, height: size }} aria-hidden="true">
      <I size={Math.round(size * 0.5)} strokeWidth={2.1} />
    </span>
  );
}

/** Poste de barbeiro animado (CSS). */
export function BarberPole({ height = 96, className = "" }: { height?: number; className?: string }) {
  return <span aria-hidden="true" className={`pole inline-block ${className}`} style={{ width: Math.round(height / 3.2), height }} />;
}

const HUES = [32, 8, 200, 150, 270, 340, 175];
/** Avatar com iniciais e cor estável por nome. */
export function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  const ini = name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("");
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const hue = HUES[h % HUES.length]!;
  return (
    <span aria-hidden="true" className="inline-grid flex-none place-items-center rounded-full font-bold text-white"
      style={{ width: size, height: size, fontSize: size * 0.38, background: `linear-gradient(145deg, hsl(${hue} 85% 62%), hsl(${hue} 70% 38%))`, boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.45), 0 8px 14px -8px rgba(0,0,0,0.7)" }}>
      {ini || "?"}
    </span>
  );
}
