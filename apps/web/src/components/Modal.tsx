import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  useEffect(() => { const h = (e: KeyboardEvent) => e.key === "Escape" && onClose(); window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-3" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="glass rise max-h-[92vh] w-full max-w-md space-y-3 overflow-y-auto !rounded-b-none bg-[var(--color-elev)] p-4 sm:!rounded-b-[1.75rem]">
        <div className="flex items-center justify-between"><h2 className="text-lg font-bold">{title}</h2><button onClick={onClose} aria-label="Fechar" className="grid size-10 place-items-center rounded-full bg-white/10"><X size={18} /></button></div>
        {children}
      </div>
    </div>
  );
}
