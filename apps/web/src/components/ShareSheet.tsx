import { useEffect, useMemo, useRef, useState } from "react";
import { Copy, Download, ExternalLink, Printer, Share2, X } from "lucide-react";
import { Button, Notice, Spinner } from "./ui";
import { api, errMsg } from "../lib/api";
import { cardBackSvg, cardSvg, printCard, shareOrCopy, svgToPng, type CardInfo } from "../lib/cardImage";

type Tab = "link" | "card";

/** Compartilhar com o cliente: aba "Link" (página de agendamento, como sempre) e aba "Cartão" (cartão digital + imagem com QR). */
export function ShareSheet({ open, onClose, orgName, unitSlug }: { open: boolean; onClose: () => void; orgName: string; unitSlug: string }) {
  const [tab, setTab] = useState<Tab>("link");
  const [info, setInfo] = useState<CardInfo | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [side, setSide] = useState<"front" | "back">("front");
  const box = useRef<HTMLDivElement>(null);
  const bookingUrl = `${location.origin}/b/${unitSlug}`;
  const cardUrl = `${location.origin}/k/${unitSlug}`;

  useEffect(() => {
    if (!open) return;
    setTab("link"); setNote(""); setErr(null);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    box.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  useEffect(() => {
    if (!open || tab !== "card" || info) return;
    api<CardInfo>(`/public/units/${unitSlug}/card`).then(setInfo).catch((e) => setErr(errMsg(e)));
  }, [open, tab, info, unitSlug]);

  const front = useMemo(() => (info ? cardSvg(info, cardUrl) : ""), [info, cardUrl]);
  const back = useMemo(() => (info ? cardBackSvg(info, cardUrl) : ""), [info, cardUrl]);
  const svg = side === "back" ? back : front;
  const flash = (m: string) => { setNote(m); setTimeout(() => setNote(""), 2500); };

  async function shareLink() {
    const r = await shareOrCopy({ title: orgName, text: `Agende na ${orgName}`, url: bookingUrl });
    if (r === "copied") flash("Link copiado ✓");
  }
  async function copy(url: string) { try { await navigator.clipboard.writeText(url); flash("Link copiado ✓"); } catch { flash("Não foi possível copiar."); } }
  async function shareCard() {
    if (!svg) return;
    setBusy(true);
    try {
      const png = await svgToPng(svg);
      const file = new File([png], `cartao-${unitSlug}.png`, { type: "image/png" });
      const r = await shareOrCopy({ title: orgName, text: `Cartão da ${orgName}. Agende pelo link:`, url: cardUrl, file });
      if (r === "copied") flash("Link do cartão copiado ✓");
    } catch (e) { setErr(errMsg(e)); } finally { setBusy(false); }
  }
  async function downloadCard() {
    if (!svg) return;
    setBusy(true);
    try {
      const url = URL.createObjectURL(await svgToPng(svg));
      const a = document.createElement("a"); a.href = url; a.download = `cartao-${unitSlug}-${side === "back" ? "verso" : "frente"}.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch (e) { setErr(errMsg(e)); } finally { setBusy(false); }
  }

  async function print() {
    if (!front) return;
    setBusy(true);
    try { await printCard(await svgToPng(front), await svgToPng(back)); } catch (e) { setErr(errMsg(e)); } finally { setBusy(false); }
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-black/60 p-0 sm:place-items-center sm:p-4" onClick={onClose}>
      <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Compartilhar com o cliente" onClick={(e) => e.stopPropagation()}
        className="glass max-h-[92svh] w-full max-w-md space-y-4 overflow-y-auto rounded-t-3xl p-5 outline-none sm:rounded-3xl">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Compartilhar com o cliente</h2>
          <button type="button" onClick={onClose} aria-label="Fechar" className="grid size-11 place-items-center rounded-full"><X size={20} /></button>
        </div>
        <div role="tablist" aria-label="Formato" className="grid grid-cols-2 gap-2">
          {([["link", "Link"], ["card", "Cartão"]] as [Tab, string][]).map(([k, t]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`pill min-h-11 justify-center ${tab === k ? "pill-on" : ""}`}>{t}</button>
          ))}
        </div>
        {err && <Notice kind="error">{err}</Notice>}

        {tab === "link" && (
          <div className="space-y-3" role="tabpanel">
            <p className="break-all rounded-2xl bg-white/5 px-3 py-2.5 text-sm">{bookingUrl}</p>
            <div className="flex flex-wrap gap-2">
              <Button className="flex-1" onClick={() => void shareLink()}><Share2 size={16} className="mr-1.5 inline" />{note || "Compartilhar"}</Button>
              <Button variant="ghost" onClick={() => void copy(bookingUrl)}><Copy size={16} className="mr-1.5 inline" />Copiar</Button>
              <a href={bookingUrl} target="_blank" rel="noreferrer"><Button variant="ghost"><ExternalLink size={16} className="mr-1.5 inline" />Ver página</Button></a>
            </div>
            <p className="text-xs text-mute">Leva o cliente direto para escolher serviço e horário.</p>
          </div>
        )}

        {tab === "card" && (
          <div className="space-y-3" role="tabpanel">
            {!info && !err && <Spinner />}
            {info && (
              <>
                <div role="group" aria-label="Lado do cartão" className="grid grid-cols-2 gap-2">
                  {([["front", "Frente"], ["back", "Verso"]] as ["front" | "back", string][]).map(([k, t]) => <button key={k} type="button" aria-pressed={side === k} onClick={() => setSide(k)} className={`pill min-h-11 justify-center ${side === k ? "pill-on" : ""}`}>{t}</button>)}
                </div>
                <img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`} alt={`${side === "back" ? "Verso" : "Frente"} do cartão da ${info.name}`} className="w-full rounded-2xl border border-line" />
                <div className="flex flex-wrap gap-2">
                  <Button className="flex-1" disabled={busy} onClick={() => void shareCard()}><Share2 size={16} className="mr-1.5 inline" />{busy ? "Gerando…" : note || "Compartilhar cartão"}</Button>
                  <Button variant="ghost" disabled={busy} onClick={() => void downloadCard()}><Download size={16} className="mr-1.5 inline" />Imagem</Button>
                  <Button variant="ghost" disabled={busy} onClick={() => void print()}><Printer size={16} className="mr-1.5 inline" />Imprimir</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="ghost" onClick={() => void copy(cardUrl)}><Copy size={16} className="mr-1.5 inline" />Copiar link do cartão</Button>
                  <a href={cardUrl} target="_blank" rel="noreferrer"><Button variant="ghost"><ExternalLink size={16} className="mr-1.5 inline" />Abrir cartão</Button></a>
                </div>
                <p className="text-xs text-mute">Imprimir gera frente e verso em 90 × 50 mm. O cartão usa o visual público da barbearia (Aparência → Página pública). O cliente agenda, chama no WhatsApp, vê o mapa e salva o contato. Contatos e redes vêm do seu site; edite em Site.</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
