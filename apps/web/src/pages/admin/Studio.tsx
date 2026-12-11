import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Cpu, Printer, Share2, Trash2 } from "lucide-react";
import { PhotoCapture } from "../../components/PhotoCapture";
import { Button, Card, Notice, Spinner, useAsync } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { orgPath, useAdmin } from "./ctx";
import { lookSvg, lookText } from "../../lib/studioShare";
import { shareOrCopy, svgToPng } from "../../lib/cardImage";

interface Look {
  faceShape: string; skin: { tone: string; undertone: string; note: string }; hair: string;
  haircuts: { name: string; why: string; maintenance: string; service: string | null }[];
  colors: { name: string; why: string }[]; beard: string; tips: string[]; avoid: string[]; occasionNote: string;
}
interface Result { look: Look; ai: { provider: string }; note: string }

const GENDERS: [string, string][] = [["masculino", "Masculino"], ["feminino", "Feminino"], ["neutro", "Neutro"]];
const TONES: [string, string][] = [["auto", "IA analisa"], ["muito_claro", "Muito claro"], ["claro", "Claro"], ["medio", "Médio"], ["moreno", "Moreno"], ["escuro", "Escuro"], ["muito_escuro", "Muito escuro"]];
const OCC: [string, string][] = [["", "Sem ocasião"], ["dia_a_dia", "Dia a dia"], ["trabalho", "Trabalho"], ["festa", "Festa"], ["casamento", "Casamento"], ["encontro", "Encontro"], ["esporte", "Esporte"], ["formatura", "Formatura"], ["entrevista", "Entrevista"]];
const VIBE: [string, string][] = [["", "Sem preferência"], ["classico", "Clássico"], ["moderno", "Moderno"], ["ousado", "Ousado"], ["minimalista", "Minimalista"]];

function Chips({ items, value, onChange, label }: { items: [string, string][]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map(([k, t]) => <button key={k} type="button" onClick={() => onChange(k)} aria-pressed={value === k} className={`pill min-h-11 ${value === k ? "pill-on" : ""}`}>{t}</button>)}
    </div>
  );
}

/** Estúdio: o profissional fotografa o cliente e recebe cortes, coloração e barba para o rosto, o tom de pele e o sexo; ocasião é opcional. */
export function Studio() {
  const { orgId, orgName, can } = useAdmin();
  const { busy, error, setError, run } = useAsync();
  const [st, setSt] = useState<{ available: boolean; aiEnabled: boolean; styleEnabled: boolean; hasProvider: boolean } | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [gender, setGender] = useState("masculino");
  const [tone, setTone] = useState("auto");
  const [occasion, setOccasion] = useState("");
  const [vibe, setVibe] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [adult, setAdult] = useState(false);
  const [res, setRes] = useState<Result | null>(null);
  // Foto só em memória: segue para a IA e, se o profissional quiser, para o menu de compartilhar. Nunca é baixada nem guardada.
  const [kept, setKept] = useState<string | null>(null);
  const [withPhoto, setWithPhoto] = useState(false);
  const [shareNote, setShareNote] = useState("");

  useEffect(() => { api<typeof st>(orgPath(orgId, "/studio"), { auth: true }).then(setSt).catch((e) => setError(errMsg(e))); }, [orgId, setError]);

  const go = async () => {
    if (!photo) return;
    const r = await run(() => api<Result>(orgPath(orgId, "/studio/analyze"), { method: "POST", auth: true, body: { photo, gender, skinTone: tone, occasion: occasion || null, vibe: vibe || null, notes: notes || undefined, consent: true, adult: true } }));
    if (r) { setRes(r); setKept(photo); setWithPhoto(false); setPhoto(null); setConsent(false); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };
  const L = res?.look;
  const reset = () => { setRes(null); setKept(null); setWithPhoto(false); setShareNote(""); };
  async function shareResult() {
    if (!res) return;
    const text = lookText({ shop: orgName, provider: res.ai.provider, look: res.look });
    let file: File | undefined;
    try {
      const { svg, height } = lookSvg({ shop: orgName, provider: res.ai.provider, look: res.look, photo: withPhoto ? kept : null });
      file = new File([await svgToPng(svg, 1080, height)], "sugestao-de-visual.png", { type: "image/png" });
    } catch { /* sem imagem: compartilha só o texto */ }
    const r = await shareOrCopy({ title: "Sugestão de visual", text, url: location.origin, file });
    if (r === "copied") { try { await navigator.clipboard.writeText(text); } catch { /* ignora */ } setShareNote("Resumo copiado ✓"); setTimeout(() => setShareNote(""), 2500); }
  }

  return (
    <div className="space-y-4">
      <div><h1 className="flex items-center gap-2 text-2xl font-bold"><Camera size={24} />Estúdio</h1><p className="text-sm text-mute">Fotografe o cliente e escolha o corte ideal para o rosto, o tom de pele e o sexo. A ocasião é opcional.</p></div>
      {error && <Notice kind="error">{error}</Notice>}
      {!st && !error && <Spinner />}
      {st && !st.available && (
        <Notice kind="warn">{!st.aiEnabled || !st.styleEnabled || !st.hasProvider
          ? <>O Estúdio usa IA e ainda não está ativo. {can("org.manage") ? <>Ligue a IA, o “Monte seu visual” e cadastre um provedor em <Link className="underline" to="/app/ia">IA</Link>.</> : "Peça ao proprietário para ativar em IA."}</>
          : "Indisponível no momento."}</Notice>
      )}

      {st?.available && !L && (
        <>
          <Card className="space-y-3">
            <h2 className="font-semibold">1. Foto do cliente</h2>
            <PhotoCapture photo={photo} onPhoto={setPhoto} onError={setError} />
            <p className="text-xs text-mute">Rosto de frente, boa luz, sem boné nem óculos escuros. A foto não é salva: nem na galeria do celular, nem no computador, nem no servidor.</p>
          </Card>
          <Card className="space-y-3">
            <h2 className="font-semibold">2. Sobre o cliente</h2>
            <div className="space-y-1.5"><div className="text-sm text-mute">Sexo</div><Chips items={GENDERS} value={gender} onChange={setGender} label="Sexo" /></div>
            <div className="space-y-1.5"><div className="text-sm text-mute">Tom de pele (usado só para o contraste de cor)</div><Chips items={TONES} value={tone} onChange={setTone} label="Tom de pele" /></div>
            <div className="space-y-1.5"><div className="text-sm text-mute">Ocasião (opcional)</div><Chips items={OCC} value={occasion} onChange={setOccasion} label="Ocasião" /></div>
            <div className="space-y-1.5"><div className="text-sm text-mute">Estilo (opcional)</div><Chips items={VIBE} value={vibe} onChange={setVibe} label="Estilo" /></div>
            <label className="block space-y-1 text-sm"><span className="text-mute">Observação (opcional)</span><input maxLength={200} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full min-h-11 rounded-[var(--r-field)] border border-line bg-[var(--field-bg)] px-3.5" placeholder="Ex.: cabelo com entradas, quer pouca manutenção" /></label>
          </Card>
          <Card className="space-y-2">
            <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} className="mt-1" />O cliente tem 18 anos ou mais.</label>
            <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />O cliente autorizou enviar a foto a um serviço de IA só para gerar estas sugestões. A foto não é guardada pelo BarberFlow (nem no aparelho nem no servidor); o provedor de IA pode processá-la conforme os termos dele.</label>
            <Button disabled={busy || !photo || !consent || !adult} onClick={go}>{busy ? "Analisando…" : "Analisar e sugerir cortes"}</Button>
          </Card>
        </>
      )}

      {L && res && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-[var(--color-elev)] p-3 text-sm"><Cpu size={16} className="text-amber" /><span>IA usada: <b>{res.ai.provider}</b></span><span className="text-xs text-mute">análise de imagem e texto, sem simulação de foto</span></div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Card className="space-y-1"><div className="text-xs uppercase tracking-wide text-mute">Rosto e cabelo</div><div className="text-lg font-semibold">{L.faceShape || "—"}</div><p className="text-sm text-mute">{L.hair}</p></Card>
            <Card className="space-y-1"><div className="text-xs uppercase tracking-wide text-mute">Tom de pele (contraste)</div><div className="text-lg font-semibold">{L.skin.tone || "—"}{L.skin.undertone && <span className="text-sm font-normal text-mute"> · subtom {L.skin.undertone}</span>}</div><p className="text-sm text-mute">{L.skin.note}</p></Card>
          </div>
          <Card className="space-y-3">
            <h2 className="font-semibold">Cortes recomendados</h2>
            {L.haircuts.map((h) => (
              <div key={h.name} className="glass-sm p-3"><div className="font-medium">{h.name}{h.service && <span className="ml-2 rounded-full bg-[var(--a2)]/20 px-2 py-0.5 text-xs text-amber">Serviço: {h.service}</span>}</div><p className="text-sm text-mute">{h.why}</p>{h.maintenance && <p className="text-xs text-mute">Manutenção: {h.maintenance}</p>}</div>
            ))}
            {L.beard && <p className="text-sm"><b>Barba:</b> {L.beard}</p>}
          </Card>
          {L.colors.length > 0 && <Card className="space-y-2"><h2 className="font-semibold">Cor e coloração</h2>{L.colors.map((c) => <p key={c.name} className="text-sm"><b>{c.name}:</b> <span className="text-mute">{c.why}</span></p>)}</Card>}
          {(L.occasionNote || L.tips.length > 0 || L.avoid.length > 0) && (
            <Card className="space-y-2 text-sm">
              {L.occasionNote && <p><b>Ocasião:</b> {L.occasionNote}</p>}
              {L.tips.length > 0 && <div><b>Dicas</b><ul className="list-inside list-disc">{L.tips.map((t) => <li key={t}>{t}</li>)}</ul></div>}
              {L.avoid.length > 0 && <div><b>Evitar</b><ul className="list-inside list-disc">{L.avoid.map((t) => <li key={t}>{t}</li>)}</ul></div>}
            </Card>
          )}
          <Card className="space-y-2">
            <h2 className="font-semibold">Compartilhar com o cliente</h2>
            <p className="text-xs text-mute">Abre o menu do aparelho (WhatsApp, e-mail…) com uma imagem e um resumo. Nada é salvo: a imagem só existe até ser enviada.</p>
            {kept && <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={withPhoto} onChange={(e) => setWithPhoto(e.target.checked)} className="mt-1" />Incluir a foto do cliente na imagem (só com a autorização dele).</label>}
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => void shareResult()}><Share2 size={14} className="mr-1 inline" />{shareNote || "Compartilhar"}</Button>
              {kept && <Button variant="ghost" onClick={() => { setKept(null); setWithPhoto(false); }}><Trash2 size={14} className="mr-1 inline" />Descartar a foto agora</Button>}
            </div>
          </Card>
          <div className="flex flex-wrap gap-2"><Button onClick={reset}>Nova análise</Button><Button variant="ghost" onClick={() => window.print()}><Printer size={14} className="mr-1 inline" />Imprimir</Button></div>
          <p className="text-xs text-mute">{res.note}</p>
        </div>
      )}
    </div>
  );
}
