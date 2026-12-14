import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BUTTON_STYLES, CARD_STYLES, DENSITIES, FONTS, FONT_SIZES, HEX_RE, MENU_STYLES, MODES, RADII, SHADOWS, TEXT_WEIGHTS, THEMES, TITLE_WEIGHTS, TRANSPARENCIES,
  checkAppearance, effectiveTheme, themeInfo, type ColorKey, type CustomAppearance,
} from "@naregua/shared";
import { Check, Eye, ExternalLink, RotateCcw, X } from "lucide-react";
import { ThemeThumb } from "../../components/ThemeThumb";
import { Button, Card, Notice, Spinner, useAsync } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { announceAppearance, applyAppearance, saveMine, themeProps, type Appearance } from "../../lib/theme";
import { orgPath, useAdmin } from "./ctx";

type Scope = "me" | "org";
const LABEL: Record<string, string> = {
  glass: "Vidro", solid: "Sólido", outline: "Contorno", rounded: "Arredondado", square: "Reto", pill: "Cápsula", light: "Claro", dark: "Escuro",
  none: "Nenhuma", soft: "Suave", strong: "Forte", sm: "Pequeno", md: "Médio", lg: "Grande", compact: "Compacto", comfortable: "Confortável", spacious: "Amplo",
  low: "Baixa", normal: "Normal", high: "Alta", inter: "Inter", system: "Sistema", serif: "Com serifa", mono: "Monoespaçada",
  medium: "Médio", semibold: "Seminegrito", bold: "Negrito",
};
const COLORS: [ColorKey, string][] = [
  ["primary", "Cor principal"], ["secondary", "Cor secundária"], ["accent", "Destaque"], ["background", "Fundo"], ["surface", "Superfícies"],
  ["cardBg", "Cartões"], ["text", "Texto"], ["borders", "Bordas"], ["button", "Botões"], ["link", "Links"],
];

function Seg<T extends string>({ label, value, options, def, onPick }: { label: string; value: T | undefined; options: readonly T[]; def: T; onPick: (v: T | undefined) => void }) {
  const cur = value ?? def;
  return (
    <div className="space-y-1.5"><div className="text-sm font-medium" id={`seg-${label}`}>{label}</div>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby={`seg-${label}`}>{options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={cur === o} onClick={() => onPick(o === def ? undefined : o)} className={`chip ${cur === o ? "!border-amber ring-1 ring-amber/60" : ""}`}>{LABEL[o] ?? o}</button>
      ))}</div>
    </div>
  );
}

/** Prévia: botões, cartões, tabela, formulário, menu e indicadores — ou, no modo "public", a tela de agendamento do cliente. */
function Preview({ a, kind, name, tagline, logo }: { a: Appearance; kind: "panel" | "public"; name: string; tagline?: string | null; logo?: string | null }) {
  const { attrs, style } = themeProps(a);
  const t = themeInfo(attrs["data-theme"]);
  return (
    <div {...attrs} style={{ ...style, background: "var(--page-bg)", color: "var(--color-cream)", fontFamily: "var(--font-sans)" }} className="overflow-hidden rounded-2xl border border-line text-sm" aria-label={`Prévia: ${t.label}`}>
      {kind === "public" ? (
        <div className="space-y-3 p-3">
          <div className="hero flex items-center gap-3 p-3">
            {logo ? <img src={logo} alt="" className="h-11 w-11 rounded-xl object-cover" /> : <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--a2)] font-bold text-ink">{name.slice(0, 1).toUpperCase()}</div>}
            <div className="min-w-0"><div className="truncate font-semibold">{name}</div><div className="truncate text-xs text-mute">{tagline || "Agende seu horário em poucos toques"}</div></div>
          </div>
          <div className="flex items-center gap-1.5 text-[0.7rem] text-mute"><span className="rounded-full bg-[var(--a2)] px-2 py-0.5 font-semibold text-ink">1 Serviço</span><span>2 Profissional</span><span>3 Horário</span></div>
          <div className="glass space-y-2 p-3">
            {[["Corte masculino", "R$ 45,00 · 40 min"], ["Barba completa", "R$ 30,00 · 30 min"]].map(([n, d], i) => (
              <div key={n} className={`glass-sm flex items-center justify-between p-2.5 ${i === 0 ? "!border-amber" : ""}`}><div><div className="font-medium">{n}</div><div className="text-xs text-mute">{d}</div></div>{i === 0 && <Check size={16} className="text-amber" />}</div>
            ))}
          </div>
          <div className="flex gap-2">{["Seg 9", "Ter 10", "Qua 11"].map((d, i) => <div key={d} className="dayc" aria-pressed={i === 1} style={{ minWidth: "3.2rem" }}><span className="text-[0.65rem]">{d.split(" ")[0]}</span><b>{d.split(" ")[1]}</b></div>)}</div>
          <div className="grid grid-cols-4 gap-2">{["09:00", "09:40", "10:20", "11:00"].map((h, i) => <div key={h} className="slot grid place-items-center" aria-checked={i === 1} role="radio">{h}</div>)}</div>
          <button type="button" tabIndex={-1} className="btn min-h-11 w-full rounded-[var(--r-btn)] bg-[var(--btn-a,var(--a2))] font-semibold text-ink">Confirmar agendamento</button>
        </div>
      ) : (
        <div className="space-y-3 p-3">
          <div className="bar !static flex justify-around !rounded-xl !border"><span className="on flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-[0.68rem] text-[var(--a1)]">Início</span><span className="text-[0.68rem] text-mute">Agenda</span><span className="text-[0.68rem] text-mute">Clientes</span></div>
          <div className="grid grid-cols-3 gap-2">{[["Hoje", "12"], ["Receita", "R$ 840"], ["Novos", "3"]].map(([k, v]) => <div key={k} className="glass p-2.5"><div className="text-[0.68rem] text-mute">{k}</div><div className="text-lg font-bold">{v}</div></div>)}</div>
          <div className="glass overflow-hidden !p-0"><table className="w-full text-left text-xs"><thead className="text-mute"><tr><th className="p-2">Cliente</th><th className="p-2">Hora</th><th className="p-2">Status</th></tr></thead>
            <tbody><tr className="border-t border-line"><td className="p-2">Rafael</td><td className="p-2">09:00</td><td className="p-2"><span className="rounded-full bg-ok/20 px-2 py-0.5 text-ok">Confirmado</span></td></tr>
              <tr className="border-t border-line"><td className="p-2">Bruno</td><td className="p-2">10:00</td><td className="p-2"><span className="rounded-full bg-warn/20 px-2 py-0.5 text-warn">Pendente</span></td></tr></tbody></table></div>
          <div className="glass space-y-2 p-3"><label className="block text-xs text-mute">Nome do cliente<input readOnly tabIndex={-1} value="Maria Souza" className="mt-1 w-full min-h-10 rounded-[var(--r-field)] border border-line bg-[var(--field-bg)] px-3 text-cream" /></label>
            <div className="flex gap-2"><button type="button" tabIndex={-1} className="btn min-h-10 rounded-[var(--r-btn)] bg-[var(--btn-a,var(--a2))] px-4 font-semibold text-ink">Salvar</button><button type="button" tabIndex={-1} className="btn min-h-10 rounded-[var(--r-btn)] border border-line bg-[var(--color-elev)] px-4">Cancelar</button></div>
            <div className="text-xs"><a className="underline" style={{ color: "var(--color-info)" }} href="#prev" tabIndex={-1}>Link de exemplo</a> · <span className="text-bad">Erro</span> · <span className="text-warn">Aviso</span> · <span className="text-ok">Sucesso</span></div></div>
        </div>
      )}
    </div>
  );
}

function Editor({ scope }: { scope: Scope }) {
  const { orgId, orgName, units } = useAdmin();
  const [saved, setSaved] = useState<Appearance | null>(null);
  const [draft, setDraft] = useState<Appearance>({ theme: "premium-dark", custom: null });
  const [brand, setBrand] = useState<{ tagline: string | null; logo: string | null }>({ tagline: null, logo: null });
  const [compare, setCompare] = useState(false);
  const [tone, setTone] = useState<"all" | "dark" | "light">("all");
  const [ok, setOk] = useState<string | null>(null);
  const { busy, error, setError, run } = useAsync();
  const savedRef = useRef<Appearance | null>(null);
  const me = scope === "me";

  useEffect(() => {
    const done = (b: { theme: string; custom: CustomAppearance | null; tagline?: string | null; logo?: string | null }) => {
      const a = { theme: b.theme, custom: b.custom }; setSaved(a); savedRef.current = a; setDraft(a); setBrand({ tagline: b.tagline ?? null, logo: b.logo ?? null });
    };
    (me ? api<{ theme: string; custom: CustomAppearance | null }>("/me/appearance", { auth: true }) : api<{ theme: string; custom: CustomAppearance | null; tagline: string | null; logo: string | null }>(orgPath(orgId, "/branding"), { auth: true }))
      .then(done).catch((e) => setError(errMsg(e)));
    // ao sair sem salvar, o painel volta ao tema que estava salvo
    return () => { if (me && savedRef.current) announceAppearance(savedRef.current); };
  }, [orgId, me, setError]);

  const dirty = saved ? JSON.stringify(draft) !== JSON.stringify(saved) : false;
  const issues = useMemo(() => checkAppearance(draft.theme, draft.custom), [draft]);
  // no "Meu painel" a mudança aparece na hora em todo o app, antes de salvar
  useEffect(() => { if (me && saved) applyAppearance(draft); }, [draft, saved, me]);

  if (!saved) return error ? <Notice kind="error">{error}</Notice> : <Spinner />;
  const eff = themeInfo(effectiveTheme(draft.theme, draft.custom));
  const c = draft.custom ?? {};
  const setC = (patch: Partial<CustomAppearance>) => { setOk(null); setDraft((d) => { const n = { ...(d.custom ?? {}), ...patch } as Record<string, unknown>; for (const k of Object.keys(n)) if (n[k] === undefined) delete n[k]; return { ...d, custom: Object.keys(n).length ? (n as CustomAppearance) : null }; }); };
  const pick = <K extends keyof CustomAppearance>(k: K) => (v: CustomAppearance[K] | undefined) => setC({ [k]: v } as Partial<CustomAppearance>);
  const defColor: Record<ColorKey, string> = { primary: eff.accent, secondary: eff.accent2, accent: eff.accent2, background: eff.bg, surface: eff.surface, cardBg: eff.card, text: eff.text, borders: eff.border, button: eff.accent, link: "#3b82f6" };

  const save = async (a: Appearance, msg: string) => {
    const body = { theme: a.theme, custom: a.custom };
    const okk = await run(() => me ? api("/me/appearance", { method: "PUT", auth: true, body }) : api(orgPath(orgId, "/branding"), { method: "PUT", auth: true, body }));
    if (okk) { setSaved(a); savedRef.current = a; setDraft(a); setOk(msg); if (me) { saveMine(a); announceAppearance(a); } }
  };
  const reset = async () => {
    const def: Appearance = { theme: "premium-dark", custom: null };
    const okk = await run(() => me ? api("/me/appearance", { method: "DELETE", auth: true }) : api(orgPath(orgId, "/branding"), { method: "PUT", auth: true, body: { theme: def.theme, custom: null } }));
    if (okk) { setSaved(def); savedRef.current = def; setDraft(def); setOk("Aparência restaurada para o padrão."); if (me) { saveMine(null); announceAppearance(def); } }
  };
  const slug = units[0]?.slug;
  const scopeTxt = me ? "Vale só para você, neste painel. Não muda o que os clientes veem." : "Vale para a página pública da barbearia (agendamento e site). Não muda o painel de ninguém.";

  return (
    <div className="space-y-4">
      <Notice>{scopeTxt}</Notice>
      {error && <Notice kind="error">{error}</Notice>}
      {ok && <Notice kind="ok">{ok}</Notice>}
      {dirty && (
        <div className="glass flex flex-wrap items-center gap-2 !border-warn/60 p-3" role="status">
          <span className="mr-auto text-sm text-warn">Pré-visualizando: nada foi salvo ainda.</span>
          <Button disabled={busy || issues.length > 0} onClick={() => save(draft, "Alterações aplicadas.")}>Aplicar alterações</Button>
          <Button variant="ghost" onClick={() => { setDraft(saved); setOk(null); }}><X size={14} className="mr-1 inline" />Cancelar</Button>
        </div>
      )}

      <section aria-labelledby="gal" className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="gal" className="mr-auto text-lg font-semibold">Temas <span className="text-sm font-normal text-mute">({THEMES.length})</span></h2>
          {(["all", "dark", "light"] as const).map((k) => <button key={k} type="button" className={`chip !min-h-9 ${tone === k ? "pill-on" : ""}`} aria-pressed={tone === k} onClick={() => setTone(k)}>{k === "all" ? "Todos" : k === "dark" ? "Escuros" : "Claros"}</button>)}
        </div>
        {([["classico", "Clássicos"], ["paleta", "Paletas 60/30/10"]] as const).map(([g, title]) => {
          const list = THEMES.filter((t) => t.group === g && (tone === "all" || (tone === "dark") === t.dark));
          if (!list.length) return null;
          return (
            <div key={g} className="space-y-2">
              <h3 className="text-sm font-semibold text-mute">{title}</h3>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((t) => {
            const on = draft.theme === t.id, current = saved.theme === t.id;
            return (
              <Card key={t.id} className={`space-y-2 !p-3 ${on ? "!border-amber" : ""}`}>
                <ThemeThumb id={t.id} />
                <div>
                  <div className="flex items-center gap-2 font-semibold">{t.label}{current && <span className="rounded-full bg-ok/20 px-2 py-0.5 text-[0.65rem] text-ok">em uso</span>}{on && !current && <span className="rounded-full bg-warn/20 px-2 py-0.5 text-[0.65rem] text-warn">visualizando</span>}</div>
                  <p className="text-xs text-mute">{t.description}</p>
                  <div className="mt-1.5 flex gap-1.5" aria-hidden>{[t.bg, t.card, t.accent, t.text].map((col) => <span key={col} className="h-4 w-4 rounded-full border border-line" style={{ background: col }} />)}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="ghost" className="!min-h-9 !px-3" aria-pressed={on} onClick={() => { setDraft((d) => ({ ...d, theme: t.id })); setOk(null); }}><Eye size={14} className="mr-1 inline" />Visualizar</Button>
                  <Button className="!min-h-9 !px-3" disabled={busy || (current && !dirty)} onClick={() => save({ theme: t.id, custom: draft.custom }, `Tema ${t.label} aplicado.`)}><Check size={14} className="mr-1 inline" />Aplicar</Button>
                </div>
              </Card>
            );
          })}
              </div>
            </div>
          );
        })}
      </section>

      <Card className="space-y-5">
        <div><h2 className="text-lg font-semibold">Personalização avançada</h2><p className="text-sm text-mute">Opcional. Combinações com pouco contraste são bloqueadas para o texto e os botões continuarem legíveis.</p></div>
        <fieldset className="space-y-2"><legend className="text-sm font-semibold">Cores</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {COLORS.map(([k, label]) => (
              <label key={k} className="space-y-1 text-xs"><span className="font-medium text-sm">{label}</span>
                <div className="flex items-center gap-2">
                  <input type="color" aria-label={label} value={c[k] && HEX_RE.test(c[k]!) ? c[k] : defColor[k]} onChange={(e) => setC({ [k]: e.target.value } as Partial<CustomAppearance>)} className="h-10 w-12 cursor-pointer rounded-lg border border-line bg-transparent p-1" />
                  {c[k] ? <button type="button" className="chip !min-h-8" onClick={() => setC({ [k]: undefined } as Partial<CustomAppearance>)}>Padrão</button> : <span className="text-mute">padrão</span>}
                </div>
              </label>
            ))}
          </div>
          {issues.length > 0 && <div role="alert" className="rounded-xl border border-bad/50 p-2.5 text-xs text-bad"><b>Pouco contraste, não dá para salvar:</b><ul className="mt-1 list-disc pl-4">{issues.map((i) => <li key={i.label}>{i.label}: {i.ratio}:1 (mínimo {i.min}:1)</li>)}</ul></div>}
        </fieldset>
        <fieldset className="grid gap-4 sm:grid-cols-2"><legend className="mb-2 text-sm font-semibold">Aparência</legend>
          <Seg label="Modo" value={c.mode} options={MODES} def={eff.dark ? "dark" : "light"} onPick={pick("mode")} />
          <Seg label="Intensidade da sombra" value={c.shadow} options={SHADOWS} def="soft" onPick={pick("shadow")} />
          <Seg label="Arredondamento" value={c.radius} options={RADII} def="md" onPick={pick("radius")} />
          <Seg label="Densidade" value={c.density} options={DENSITIES} def="comfortable" onPick={pick("density")} />
          <Seg label="Estilo dos botões" value={c.buttons} options={BUTTON_STYLES} def="rounded" onPick={pick("buttons")} />
          <Seg label="Estilo dos cartões" value={c.cards} options={CARD_STYLES} def="glass" onPick={pick("cards")} />
          <Seg label="Menus" value={c.menu} options={MENU_STYLES} def="glass" onPick={pick("menu")} />
          <Seg label="Transparência" value={c.transparency} options={TRANSPARENCIES} def="normal" onPick={pick("transparency")} />
        </fieldset>
        <fieldset className="grid gap-4 sm:grid-cols-2"><legend className="mb-2 text-sm font-semibold">Tipografia</legend>
          <Seg label="Fonte" value={c.font} options={FONTS} def="inter" onPick={pick("font")} />
          <Seg label="Tamanho do texto" value={c.fontSize} options={FONT_SIZES} def="md" onPick={pick("fontSize")} />
          <Seg label="Peso dos títulos" value={c.titleWeight} options={TITLE_WEIGHTS} def="semibold" onPick={pick("titleWeight")} />
          <Seg label="Peso do texto" value={c.textWeight} options={TEXT_WEIGHTS} def="normal" onPick={pick("textWeight")} />
        </fieldset>
        <div className="flex flex-wrap gap-2">
          <Button disabled={busy || !dirty || issues.length > 0} onClick={() => save(draft, "Personalização salva.")}>Salvar personalização</Button>
          <Button variant="ghost" disabled={!dirty} onClick={() => { setDraft(saved); setOk(null); }}>Cancelar</Button>
          <Button variant="ghost" disabled={busy} onClick={reset}><RotateCcw size={14} className="mr-1 inline" />Restaurar padrão</Button>
        </div>
      </Card>

      <section aria-labelledby="prev" className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="prev" className="mr-auto text-lg font-semibold">{me ? "Prévia do painel" : "Como o cliente verá o agendamento"}</h2>
          {dirty && <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} />Comparar com o atual</label>}
          {!me && slug && <a className="chip" href={`/b/${slug}`} target="_blank" rel="noreferrer"><ExternalLink size={14} />Abrir página real</a>}
        </div>
        <div className={`grid gap-3 ${compare && dirty ? "sm:grid-cols-2" : "max-w-sm"}`}>
          {compare && dirty && <div><div className="mb-1 text-xs text-mute">Atual</div><Preview a={saved} kind={me ? "panel" : "public"} name={orgName} tagline={brand.tagline} logo={brand.logo} /></div>}
          <div>{compare && dirty && <div className="mb-1 text-xs text-mute">Novo</div>}<Preview a={draft} kind={me ? "panel" : "public"} name={orgName} tagline={brand.tagline} logo={brand.logo} /></div>
        </div>
        {!me && (
          <Card className="space-y-2">
            <h3 className="font-semibold">Logotipo da barbearia</h3>
            <div className="grid grid-cols-2 gap-3">{([["#ffffff", "Fundo claro"], ["#101214", "Fundo escuro"]] as const).map(([bg, l]) => (
              <div key={bg} className="space-y-1"><div className="grid h-20 place-items-center rounded-xl border border-line" style={{ background: bg }}>{brand.logo ? <img src={brand.logo} alt={`Logotipo sobre ${l.toLowerCase()}`} className="max-h-14 max-w-[80%] object-contain" /> : <span className="text-xs" style={{ color: bg === "#ffffff" ? "#555" : "#aaa" }}>sem logotipo</span>}</div><div className="text-xs text-mute">{l}</div></div>
            ))}</div>
            <p className="text-xs text-mute">Envie ou troque o logotipo (PNG, JPEG ou WebP, reduzido automaticamente) em <a className="underline" href="/app/personalizar">Personalizar</a>. As cores da marca são as do tema e da personalização acima.</p>
          </Card>
        )}
      </section>
    </div>
  );
}

export function Appearance() {
  const { can } = useAdmin();
  const owner = can("org.manage");
  const [tab, setTab] = useState<Scope>("me");
  const tabs: [Scope, string, ReactNode][] = [["me", "Meu painel", null], ...(owner ? [["org", "Página pública da barbearia", null] as [Scope, string, ReactNode]] : [])];
  return (
    <div className="space-y-4">
      <div><h1 className="text-2xl font-bold">Aparência</h1><p className="text-sm text-mute">O tema do seu painel e a identidade pública da barbearia são configurações independentes.</p></div>
      <div role="tablist" aria-label="Escopo da aparência" className="flex flex-wrap gap-2">
        {tabs.map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} type="button" onClick={() => setTab(id)} className={`chip ${tab === id ? "!border-amber ring-1 ring-amber/60 font-semibold" : ""}`}>{label}</button>)}
      </div>
      {!owner && <p className="text-xs text-mute">A identidade pública da barbearia só pode ser alterada pelo proprietário.</p>}
      <Editor key={tab} scope={tab} />
    </div>
  );
}
