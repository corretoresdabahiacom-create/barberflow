import { useEffect, useState } from "react";
import { Check, ImagePlus, Trash2 } from "lucide-react";
import { Button, Card, Field, Input, Notice, Spinner, useAsync } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { ACCENTS, HOME_WIDGETS, usePrefs, type AccentKey } from "../../lib/prefs";
import { orgPath, useAdmin } from "./ctx";
import { NAV } from "./nav";

function Swatches({ value, onPick, allowNone }: { value: string | undefined; onPick: (k: AccentKey | undefined) => void; allowNone?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Cor de destaque">
      {allowNone && <button type="button" role="radio" aria-checked={!value} onClick={() => onPick(undefined)} className={`chip ${!value ? "!border-amber ring-1 ring-amber/60" : ""}`}>Cor da barbearia</button>}
      {ACCENTS.map((a) => (
        <button key={a.key} type="button" role="radio" aria-checked={value === a.key} aria-label={a.label} onClick={() => onPick(a.key)}
          className={`grid size-11 place-items-center rounded-full border-2 transition ${value === a.key ? "border-cream scale-110" : "border-white/15"}`} style={{ background: a.color }}>
          {value === a.key && <Check size={18} className="text-ink" />}
        </button>
      ))}
    </div>
  );
}

/** Reduz a imagem escolhida para 256 px (JPEG/PNG) e devolve data URL pequena (cabe no limite de 60 mil caracteres). */
async function shrink(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const side = 256;
  const k = Math.min(1, side / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas");
  cv.width = Math.max(1, Math.round(bmp.width * k)); cv.height = Math.max(1, Math.round(bmp.height * k));
  cv.getContext("2d")!.drawImage(bmp, 0, 0, cv.width, cv.height);
  for (const q of [0.85, 0.7, 0.5, 0.35]) { const d = cv.toDataURL("image/jpeg", q); if (d.length <= 58000) return d; }
  throw new Error("Imagem complexa demais; use uma logo mais simples.");
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 py-1 text-sm"><span>{label}</span><input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} /></label>;
}

export function Personalize() {
  const { orgId, can, units } = useAdmin();
  const owner = can("org.manage");
  const [prefs, setPrefs] = usePrefs(orgId);
  const [accent, setAccent] = useState<AccentKey>("amber");
  const [tagline, setTagline] = useState("");
  const [logo, setLogo] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [svcs, setSvcs] = useState<{ id: string; name: string; featured: number; status: string }[] | null>(null);
  const { busy, error, setError, run } = useAsync();

  useEffect(() => {
    api<{ accent: AccentKey; tagline: string | null; logo: string | null }>(orgPath(orgId, "/branding"), { auth: true }).then((b) => { setAccent(b.accent); setTagline(b.tagline ?? ""); setLogo(b.logo); setLoaded(true); }).catch((e) => { setError(errMsg(e)); setLoaded(true); });
    if (can("catalog.read")) api<{ services: { id: string; name: string; featured: number; status: string }[] }>(orgPath(orgId, "/services"), { auth: true }).then((r) => setSvcs(r.services.filter((s) => s.status === "active"))).catch(() => setSvcs([]));
  }, [orgId, can, setError]);

  const items = NAV.flatMap(([, i]) => i).filter((i) => !i.perm || can(i.perm) || (i.perm === "agenda.read" && can("agenda.read_own")));
  const bottomNow = prefs.bottom.length ? prefs.bottom : ["inicio", "agenda", "conversas", "clientes"].filter((k) => items.some((i) => i.to === k));
  const toggleBottom = (k: string) => {
    const has = bottomNow.includes(k);
    if (has) setPrefs({ bottom: bottomNow.filter((x) => x !== k) });
    else if (bottomNow.length < 4) setPrefs({ bottom: [...bottomNow, k] });
  };
  const slug = units[0]?.slug;

  if (!loaded) return <Spinner />;
  return (
    <div className="space-y-4">
      <div><h1 className="text-2xl font-extrabold">Personalizar</h1><p className="text-sm text-mute">Deixe o painel e o app dos seus clientes com a cara da barbearia.</p></div>
      {error && <Notice kind="error">{error}</Notice>}

      {owner && (
        <Card className="space-y-3">
          <h2 className="text-lg font-semibold">App da barbearia (clientes)</h2>
          <p className="text-sm text-mute">Cor e frase aparecem na página de agendamento{slug ? <> (<a className="underline" href={`/b/${slug}`} target="_blank" rel="noreferrer">ver</a>)</> : null} e são a cor padrão do painel de toda a equipe.</p>
          <Swatches value={accent} onPick={(k) => k && setAccent(k)} />
          <Field label="Logo da barbearia" hint="Foto ou imagem quadrada; é reduzida automaticamente.">
            <div className="flex items-center gap-3">
              {logo ? <img src={logo} alt="Logo atual" className="size-16 rounded-2xl object-cover" /> : <div className="grid size-16 place-items-center rounded-2xl bg-white/10 text-mute"><ImagePlus size={22} /></div>}
              <label className="chip cursor-pointer"><ImagePlus size={14} />Escolher<input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; try { setLogo(await shrink(f)); setSaved(false); } catch (er) { setError(er instanceof Error ? er.message : "Não consegui ler a imagem"); } }} /></label>
              {logo && <button type="button" className="chip" onClick={() => { setLogo(null); setSaved(false); }}><Trash2 size={14} />Remover</button>}
            </div>
          </Field>
          <Field label="Frase de destaque" hint="Até 80 caracteres. Ex.: Corte e barba com hora marcada."><Input maxLength={80} value={tagline} onChange={(e) => setTagline(e.target.value)} /></Field>
          <Button disabled={busy} onClick={async () => { setSaved(false); if (await run(() => api(orgPath(orgId, "/branding"), { method: "PUT", auth: true, body: { accent, tagline: tagline.trim() || null, logo } }))) setSaved(true); }}>{saved ? "Salvo ✓" : "Salvar"}</Button>
        </Card>
      )}

      {owner && (
        <Card className="space-y-2">
          <h2 className="text-lg font-semibold">Serviços “Em alta”</h2>
          <p className="text-sm text-mute">Marque os serviços que ganham o selo “Em alta” na página de agendamento.</p>
          {svcs === null ? <Spinner /> : svcs.length === 0 ? <Notice>Cadastre serviços primeiro.</Notice> : svcs.map((s) => (
            <Toggle key={s.id} label={s.name} on={s.featured === 1} onChange={async (v) => { setSvcs(svcs.map((x) => x.id === s.id ? { ...x, featured: v ? 1 : 0 } : x)); await run(() => api(orgPath(orgId, `/services/${s.id}`), { method: "PATCH", auth: true, body: { featured: v } })); }} />
          ))}
        </Card>
      )}

      <Card className="space-y-3">
        <h2 className="text-lg font-semibold">Minha área de trabalho</h2>
        <p className="text-sm text-mute">Vale só para você, neste aparelho.</p>
        <Field label="Minha cor"><Swatches value={prefs.accent} allowNone onPick={(k) => setPrefs({ accent: k })} /></Field>
        <Field label="Densidade">
          <div className="flex gap-2">{(["comfortable", "compact"] as const).map((d) => <button key={d} type="button" className={`chip ${prefs.density === d ? "!border-amber ring-1 ring-amber/60" : ""}`} aria-pressed={prefs.density === d} onClick={() => setPrefs({ density: d })}>{d === "compact" ? "Compacta" : "Confortável"}</button>)}</div>
        </Field>
      </Card>

      <Card className="space-y-2">
        <h2 className="text-lg font-semibold">Barra inferior (celular)</h2>
        <p className="text-sm text-mute">Escolha até 4 atalhos. Os demais ficam em “Mais”. Marcados: {bottomNow.length}/4.</p>
        <div className="flex flex-wrap gap-2">{items.map((i) => { const on = bottomNow.includes(i.to); return <button key={i.to} type="button" aria-pressed={on} disabled={!on && bottomNow.length >= 4} onClick={() => toggleBottom(i.to)} className={`chip disabled:opacity-40 ${on ? "!border-amber ring-1 ring-amber/60" : ""}`}><i.icon size={14} />{i.label}</button>; })}</div>
        {prefs.bottom.length > 0 && <Button variant="ghost" onClick={() => setPrefs({ bottom: [] })}>Voltar ao padrão</Button>}
      </Card>

      <Card className="space-y-1">
        <h2 className="text-lg font-semibold">Menu</h2>
        <p className="text-sm text-mute">Esconda o que você não usa (dá para voltar aqui quando quiser).</p>
        {items.filter((i) => i.to !== "personalizar" && i.to !== "inicio").map((i) => <Toggle key={i.to} label={i.label} on={!prefs.hidden.includes(i.to)} onChange={(v) => setPrefs({ hidden: v ? prefs.hidden.filter((x) => x !== i.to) : [...prefs.hidden, i.to] })} />)}
      </Card>

      <Card className="space-y-1">
        <h2 className="text-lg font-semibold">Início</h2>
        {HOME_WIDGETS.map((w) => <Toggle key={w.key} label={w.label} on={!prefs.homeHidden.includes(w.key)} onChange={(v) => setPrefs({ homeHidden: v ? prefs.homeHidden.filter((x) => x !== w.key) : [...prefs.homeHidden, w.key] })} />)}
      </Card>
    </div>
  );
}
