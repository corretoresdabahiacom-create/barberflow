import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { OPEN_PREFS_EVT, applyConsent, getConsent, setConsent } from "../lib/consent";
import { Button } from "./ui";

/** Banner de cookies: aceitar, recusar e personalizar com o mesmo destaque; nada opcional vem marcado. */
export function CookieBanner() {
  const [open, setOpen] = useState(() => getConsent() === null);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(getConsent()?.analytics ?? false);
  useEffect(() => { applyConsent(); }, []);
  useEffect(() => {
    const h = () => { const c = getConsent(); setAnalytics(c?.analytics ?? false); setCustom(true); setOpen(true); };
    window.addEventListener(OPEN_PREFS_EVT, h);
    return () => window.removeEventListener(OPEN_PREFS_EVT, h);
  }, []);
  if (!open) return null;
  const save = (a: boolean) => { setConsent({ analytics: a, marketing: false }); setOpen(false); setCustom(false); };
  return (
    <div role="dialog" aria-modal="false" aria-labelledby="ck-t" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-lg space-y-2 rounded-2xl border border-line bg-panel p-4 shadow-xl">
      <h2 id="ck-t" className="font-semibold">Cookies e privacidade</h2>
      <p className="text-sm text-mute">Usamos o essencial para o app funcionar (manter você conectado com segurança e lembrar suas preferências). Com a sua permissão, também medimos o uso de forma anônima para melhorar o serviço. Não usamos cookies de publicidade. <Link to="/cookies" className="underline">Política de Cookies</Link></p>
      {custom && (
        <div className="space-y-2 rounded-xl border border-line p-3 text-sm">
          <label className="flex items-start gap-2"><input type="checkbox" checked disabled className="mt-0.5 size-5" /><span><b>Essenciais</b> (sempre ativos): sessão de login, segurança e preferências do app.</span></label>
          <label className="flex items-start gap-2"><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="mt-0.5 size-5" /><span><b>Estatística</b>: contagem de visitas e desempenho, sem identificar você (Cloudflare Web Analytics, sem cookies).</span></label>
          <label className="flex items-start gap-2"><input type="checkbox" checked={false} disabled className="mt-0.5 size-5" /><span><b>Publicidade</b>: não usamos.</span></label>
        </div>
      )}
      <div className="grid gap-2 sm:grid-cols-3">
        <Button variant="ghost" onClick={() => save(false)}>Recusar opcionais</Button>
        {custom ? <Button variant="ghost" onClick={() => save(analytics)}>Salvar escolha</Button> : <Button variant="ghost" onClick={() => setCustom(true)}>Personalizar</Button>}
        <Button variant="ghost" onClick={() => save(true)}>Aceitar todos</Button>
      </div>
    </div>
  );
}
