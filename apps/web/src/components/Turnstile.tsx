import { useEffect, useRef, useState } from "react";

declare global {
  interface Window { turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; remove: (id: string) => void; reset: (id?: string) => void } }
}

let loading: Promise<void> | null = null;
function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  loading ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("turnstile"));
    document.head.appendChild(s);
  });
  return loading;
}

export function Turnstile({ siteKey, onToken }: { siteKey: string; onToken: (t: string | null) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let id: string | undefined;
    let cancelled = false;
    loadScript().then(() => {
      if (cancelled || !ref.current || !window.turnstile) return;
      id = window.turnstile.render(ref.current, {
        sitekey: siteKey, theme: "dark", language: "pt-br",
        callback: (t: string) => { setFailed(false); onToken(t); }, "expired-callback": () => onToken(null), "error-callback": () => { onToken(null); setFailed(true); },
      });
    }).catch(() => { onToken(null); setFailed(true); });
    return () => { cancelled = true; if (id && window.turnstile) window.turnstile.remove(id); };
  }, [siteKey, onToken]);
  return (
    <div>
      <div ref={ref} className="min-h-[65px]" />
      {failed && <p className="mt-2 text-xs text-mute">Não deu para carregar a verificação anti-robô. Saia da aba anônima, desative bloqueadores de anúncio/rastreio para este site e recarregue a página. Se continuar, fale com a barbearia pelo WhatsApp.</p>}
    </div>
  );
}
