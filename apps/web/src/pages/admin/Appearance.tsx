import { useEffect, useMemo, useRef, useState } from "react";
import { BUTTON_STYLES, CARD_STYLES, HEX_RE, MENU_STYLES, MIN_CONTRAST, THEMES, contrastRatio, type CustomAppearance, type ThemeId } from "@naregua/shared";
import { Check, Eye, RotateCcw } from "lucide-react";
import { ThemeThumb } from "../../components/ThemeThumb";
import { Button, Card, Notice, Spinner, useAsync } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { announceAppearance, applyAppearance, type Appearance } from "../../lib/theme";
import { orgPath, useAdmin } from "./ctx";

const L = {
  cards: { glass: "Vidro", solid: "Sólido", outline: "Contorno" }, menu: { glass: "Vidro", solid: "Sólido" },
  buttons: { rounded: "Arredondado", square: "Reto", pill: "Cápsula" },
} as const;

function Seg<T extends string>({ label, value, options, onPick }: { label: string; value: T; options: readonly T[]; onPick: (v: T) => void }) {
  const names = (L as Record<string, Record<string, string>>);
  return (
    <div className="space-y-1.5"><div className="text-sm font-medium">{label}</div>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>{options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onPick(o)} className={`chip ${value === o ? "!border-amber ring-1 ring-amber/60" : ""}`}>{Object.values(names).map((m) => m[o]).find(Boolean) ?? o}</button>
      ))}</div>
    </div>
  );
}

export function Appearance() {
  const { orgId, can } = useAdmin();
  const owner = can("org.manage");
  const [saved, setSaved] = useState<Appearance | null>(null);
  const [theme, setTheme] = useState<ThemeId>("premium-dark");
  const [custom, setCustom] = useState<CustomAppearance>({});
  const [previewing, setPreviewing] = useState(false);
  const [ok, setOk] = useState<string | null>(null);
  const { busy, error, setError, run } = useAsync();
  const savedRef = useRef<Appearance | null>(null);

  useEffect(() => {
    api<{ theme: ThemeId; custom: CustomAppearance | null }>(orgPath(orgId, "/branding"), { auth: true })
      .then((b) => { const a = { theme: b.theme, custom: b.custom }; setSaved(a); savedRef.current = a; setTheme(b.theme); setCustom(b.custom ?? {}); })
      .catch((e) => setError(errMsg(e)));
    // ao sair sem salvar, volta ao layout salvo
    return () => { if (savedRef.current) announceAppearance(savedRef.current); };
  }, [orgId, setError]);

  const draft: Appearance = useMemo(() => ({ theme, custom: Object.keys(custom).length ? custom : null }), [theme, custom]);
  const dirty = saved ? JSON.stringify(draft) !== JSON.stringify(saved) : false;
  const bg = THEMES.find((t) => t.id === theme)!.bg;
  const lowContrast = (["primary", "secondary", "button"] as const).filter((k) => custom[k] && contrastRatio(custom[k]!, bg) < MIN_CONTRAST);

  // qualquer mudança aparece na hora, em todo o app, antes de salvar
  useEffect(() => { if (saved) applyAppearance(draft); }, [draft, saved]);

  if (!saved) return error ? <Notice kind="error">{error}</Notice> : <Spinner />;
  if (!owner) return <Notice>Só o proprietário altera a aparência da barbearia.</Notice>;

  const save = async (a: Appearance, msg: string) => {
    const body = { theme: a.theme, custom: a.custom };
    if (await run(() => api(orgPath(orgId, "/branding"), { method: "PUT", auth: true, body }))) { setSaved(a); savedRef.current = a; setPreviewing(false); setOk(msg); announceAppearance(a); }
  };
  const setC = (patch: Partial<CustomAppearance>) => { setOk(null); setCustom((c) => { const n = { ...c, ...patch }; for (const k of Object.keys(n) as (keyof CustomAppearance)[]) if (n[k] === undefined) delete n[k]; return n; }); };

  return (
    <div className="space-y-4">
      <div><h1 className="text-2xl font-extrabold">Aparência</h1><p className="text-sm text-mute">Escolha o layout do seu ambiente. A mudança aparece na hora; só vale para a equipe depois de aplicar.</p></div>
      {error && <Notice kind="error">{error}</Notice>}
      {ok && <Notice kind="ok">{ok}</Notice>}
      {dirty && <Notice kind="warn">Pré-visualizando. Aplique para salvar na barbearia ou volte ao layout atual.</Notice>}

      <div className="grid gap-3 sm:grid-cols-2">
        {THEMES.map((t) => {
          const on = theme === t.id, current = saved.theme === t.id;
          return (
            <Card key={t.id} className={`space-y-2 !p-3 ${on ? "!border-amber" : ""}`}>
              <ThemeThumb id={t.id} />
              <div><div className="flex items-center gap-2 font-semibold">{t.label}{current && <span className="rounded-full bg-ok/20 px-2 py-0.5 text-[0.65rem] text-ok">em uso</span>}</div><p className="text-xs text-mute">{t.description}</p></div>
              <div className="flex flex-wrap gap-2">
                <Button variant="ghost" className="!min-h-9 !px-3" aria-pressed={on && previewing} onClick={() => { setTheme(t.id); setPreviewing(true); setOk(null); }}><Eye size={14} className="mr-1 inline" />Visualizar</Button>
                <Button className="!min-h-9 !px-3" disabled={busy || lowContrast.length > 0 || (current && !dirty)} onClick={() => save({ theme: t.id, custom: draft.custom }, `Layout ${t.label} aplicado.`).then(() => setTheme(t.id))}><Check size={14} className="mr-1 inline" />Aplicar layout</Button>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="space-y-4">
        <div><h2 className="text-lg font-semibold">Personalização avançada</h2><p className="text-sm text-mute">Opcional. Há um limite de contraste para o texto continuar legível.</p></div>
        <div className="grid gap-3 sm:grid-cols-3">
          {([["primary", "Cor principal"], ["secondary", "Cor secundária"], ["button", "Cor dos botões"]] as const).map(([k, label]) => (
            <label key={k} className="space-y-1 text-sm"><span className="font-medium">{label}</span>
              <div className="flex items-center gap-2">
                <input type="color" aria-label={label} value={custom[k] && HEX_RE.test(custom[k]!) ? custom[k] : "#888888"} onChange={(e) => setC({ [k]: e.target.value } as Partial<CustomAppearance>)} className="h-11 w-14 cursor-pointer rounded-xl border border-white/20 bg-transparent p-1" />
                {custom[k] ? <button type="button" className="chip" onClick={() => setC({ [k]: undefined } as Partial<CustomAppearance>)}>Padrão do layout</button> : <span className="text-xs text-mute">padrão do layout</span>}
              </div>
              {lowContrast.includes(k) && <span className="block text-xs text-bad">Pouco contraste com o fundo deste layout.</span>}
            </label>
          ))}
        </div>
        <Seg label="Estilo dos cartões" value={custom.cards ?? "glass"} options={CARD_STYLES} onPick={(v) => setC({ cards: v })} />
        <Seg label="Aparência dos menus" value={custom.menu ?? "glass"} options={MENU_STYLES} onPick={(v) => setC({ menu: v })} />
        <Seg label="Estilo dos botões" value={custom.buttons ?? "rounded"} options={BUTTON_STYLES} onPick={(v) => setC({ buttons: v })} />
        <p className="text-xs text-mute">O logotipo da barbearia fica em <a className="underline" href="/app/personalizar">Personalizar</a>.</p>
        <div className="flex flex-wrap gap-2">
          <Button disabled={busy || !dirty || lowContrast.length > 0} onClick={() => save(draft, "Aparência salva para toda a barbearia.")}>Salvar aparência</Button>
          <Button variant="ghost" disabled={busy || !dirty} onClick={() => { setTheme(saved.theme as ThemeId); setCustom(saved.custom ?? {}); setPreviewing(false); }}>Descartar</Button>
          <Button variant="ghost" disabled={busy} onClick={() => { setTheme("premium-dark"); setCustom({}); save({ theme: "premium-dark", custom: null }, "Aparência restaurada para o padrão."); }}><RotateCcw size={14} className="mr-1 inline" />Restaurar padrão</Button>
        </div>
      </Card>
    </div>
  );
}
