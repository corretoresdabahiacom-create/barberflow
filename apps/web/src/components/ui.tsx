import { LogoMark } from "./LogoMark";
import { useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

export function Button({ variant = "primary", className = "", ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" }) {
  const v = {
    primary: "bg-[var(--btn-a,var(--a2))] text-ink font-semibold hover:bg-[var(--btn-b,var(--a3))]",
    ghost: "bg-[var(--color-elev)] text-cream hover:brightness-125 border border-line",
    danger: "bg-bad text-ink hover:brightness-110 font-semibold",
  }[variant];
  return <button {...p} className={`btn min-h-11 rounded-[var(--r-btn)] px-4 py-2 text-sm transition duration-200 active:scale-[.98] disabled:opacity-50 disabled:cursor-not-allowed ${v} ${className}`} />;
}

const field = "w-full min-h-11 rounded-[var(--r-field)] border border-line bg-[var(--field-bg)] px-3.5 py-2 text-cream placeholder:text-faint transition-colors focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/30";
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
  const c = { info: "border-line text-cream", error: "border-bad/60 text-bad", ok: "border-ok/60 text-ok", warn: "border-warn/60 text-warn" }[kind];
  return <div role={kind === "error" ? "alert" : "status"} className={`rounded-[12px] border bg-[var(--color-elev)] px-3.5 py-2.5 text-sm ${c}`}>{children}</div>;
}

export const Spinner = () => <div role="status" aria-label="Carregando" className="mx-auto my-8 size-8 animate-spin rounded-full border-4 border-line border-t-amber" />;

export function Badge({ status }: { status: string }) {
  const m: Record<string, [string, string]> = {
    pending: ["Pendente", "bg-warn/15 text-warn"], confirmed: ["Confirmado", "bg-ok/20 text-ok"],
    completed: ["Concluído", "bg-cream/10 text-cream"], cancelled: ["Cancelado", "bg-bad/20 text-bad"], no_show: ["Faltou", "bg-bad/20 text-bad"],
  };
  const [t, c] = m[status] ?? [status, "bg-line text-cream"];
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${c}`}>{t}</span>;
}

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark size={size === "lg" ? 64 : 32} />
      <span className={`font-bold tracking-tight ${size === "lg" ? "text-4xl" : "text-xl"}`}>
        Na<span className="text-amber">Régua</span>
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
