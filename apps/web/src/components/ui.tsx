import { LogoMark } from "./LogoMark";
import { useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

export function Button({ variant = "primary", className = "", ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" }) {
  const v = {
    primary: "bg-gradient-to-b from-[var(--btn-a,var(--a1))] to-[var(--btn-b,var(--a2))] text-ink font-semibold shadow-[0_6px_20px_-6px_color-mix(in_srgb,var(--a2)_60%,transparent)] hover:brightness-105",
    ghost: "bg-white/10 text-cream hover:bg-white/15 border border-white/10 backdrop-blur",
    danger: "bg-bad/90 text-ink hover:bg-bad font-semibold",
  }[variant];
  return <button {...p} className={`btn min-h-11 rounded-2xl px-4 py-2 text-sm transition active:scale-[.98] disabled:opacity-50 disabled:cursor-not-allowed ${v} ${className}`} />;
}

const field = "w-full min-h-11 rounded-2xl border border-white/20 bg-[var(--field-bg)] px-3.5 py-2 text-cream placeholder:text-mute/60 backdrop-blur focus:border-amber/60 focus:outline-none";
export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-mute">{label}</span>
      {children}
      {hint && <span className="block text-xs text-mute/80">{hint}</span>}
    </label>
  );
}
export const Input = (p: InputHTMLAttributes<HTMLInputElement>) => <input {...p} className={`${field} ${p.className ?? ""}`} />;
export const Select = (p: SelectHTMLAttributes<HTMLSelectElement>) => <select {...p} className={`${field} ${p.className ?? ""}`} />;
export const Textarea = (p: TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...p} className={`${field} ${p.className ?? ""}`} />;

export const Card = ({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) => (
  <div className={`glass p-4 ${className}`} style={style}>{children}</div>
);

export function Notice({ kind = "info", children }: { kind?: "info" | "error" | "ok" | "warn"; children: ReactNode }) {
  const c = { info: "border-line text-cream", error: "border-bad/60 text-bad", ok: "border-ok/60 text-ok", warn: "border-amber/60 text-amber" }[kind];
  return <div role={kind === "error" ? "alert" : "status"} className={`rounded-2xl border bg-white/[0.06] px-3.5 py-2.5 text-sm backdrop-blur ${c}`}>{children}</div>;
}

export const Spinner = () => <div role="status" aria-label="Carregando" className="mx-auto my-8 size-8 animate-spin rounded-full border-4 border-line border-t-amber" />;

export function Badge({ status }: { status: string }) {
  const m: Record<string, [string, string]> = {
    pending: ["Pendente", "bg-amber/20 text-amber"], confirmed: ["Confirmado", "bg-ok/20 text-ok"],
    completed: ["Concluído", "bg-cream/10 text-cream"], cancelled: ["Cancelado", "bg-bad/20 text-bad"], no_show: ["Faltou", "bg-bad/20 text-bad"],
  };
  const [t, c] = m[status] ?? [status, "bg-line text-cream"];
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${c}`}>{t}</span>;
}

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark size={size === "lg" ? 64 : 32} />
      <span className={`font-extrabold tracking-tight ${size === "lg" ? "text-4xl" : "text-xl"}`}>
        Na<span className="bg-gradient-to-br from-[#ffd166] to-[#d99a1e] bg-clip-text text-transparent">Régua</span>
      </span>
    </span>
  );
}

export function useAsync() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function run<T>(fn: () => Promise<T>): Promise<T | undefined> {
    setBusy(true);
    setError(null);
    try { return await fn(); } catch (e) { setError(e instanceof Error ? e.message : "Algo deu errado."); return undefined; } finally { setBusy(false); }
  }
  return { busy, error, setError, run };
}
