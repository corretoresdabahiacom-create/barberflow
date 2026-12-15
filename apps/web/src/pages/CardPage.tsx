import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { CalendarPlus, Globe, MapPin, MessageCircle, Phone, Share2, UserPlus } from "lucide-react";
import QRCode from "qrcode";
import { Notice, Spinner } from "../components/ui";
import { BarberPole } from "../components/Ico";
import { api, errMsg } from "../lib/api";
import { applyAppearance } from "../lib/theme";
import { mapsLink, waLink } from "../lib/share";
import { downloadVcard, shareOrCopy, type CardInfo } from "../lib/cardImage";

/** Ícones de marca (o pacote de ícones não os inclui): traço simples, no mesmo estilo. */
const Insta = () => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.3 6.7h.01" /></svg>;
const Face = () => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17.5 3H15a4.5 4.5 0 0 0-4.5 4.5V10H8v4h2.5v7h4v-7H17l.8-4h-3.3V7.5c0-.3.2-.5.5-.5h2.5z" /></svg>;

/** Cartão digital da barbearia: o cliente toca para agendar, chamar no WhatsApp, ligar, ver o mapa ou salvar o contato. */
export function CardPage() {
  const { slug = "" } = useParams();
  const [info, setInfo] = useState<CardInfo | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [qr, setQr] = useState("");
  const [msg, setMsg] = useState("");
  const url = `${location.origin}/k/${slug}`;

  useEffect(() => { api<CardInfo>(`/public/units/${slug}/card`).then(setInfo).catch((e) => setErr(errMsg(e))); }, [slug]);
  // Visual público da barbearia: vale só nesta página e volta ao padrão ao sair.
  useEffect(() => {
    if (!info?.theme) return;
    applyAppearance({ theme: info.theme, custom: info.custom ?? null });
    return () => applyAppearance(null);
  }, [info?.theme, info?.custom]);
  useEffect(() => { void QRCode.toDataURL(url, { margin: 1, width: 360, color: { dark: "#14110f", light: "#ffffff" } }).then(setQr); }, [url]);

  const tiles = useMemo(() => {
    if (!info) return [];
    const t: { href: string; label: string; icon: ReactNode; ext?: boolean }[] = [];
    const wa = waLink(info.whatsapp, `Olá! Vi o cartão da ${info.name} e gostaria de um horário.`);
    if (wa) t.push({ href: wa, label: "WhatsApp", icon: <MessageCircle size={24} />, ext: true });
    const ph = (info.phone ?? "").replace(/\D/g, "");
    if (ph.length >= 10) t.push({ href: `tel:+${ph.startsWith("55") && ph.length >= 12 ? ph : `55${ph}`}`, label: "Ligar", icon: <Phone size={24} /> });
    if (info.instagram) t.push({ href: `https://instagram.com/${info.instagram}`, label: "Instagram", icon: <Insta />, ext: true });
    if (info.facebook) t.push({ href: `https://facebook.com/${info.facebook}`, label: "Facebook", icon: <Face />, ext: true });
    const map = mapsLink(info.address);
    if (map) t.push({ href: map, label: "Como chegar", icon: <MapPin size={24} />, ext: true });
    if (info.siteSlug) t.push({ href: `/s/${info.siteSlug}`, label: "Site", icon: <Globe size={24} /> });
    return t;
  }, [info]);

  async function share() {
    if (!info) return;
    const r = await shareOrCopy({ title: info.name, text: `Cartão da ${info.name}`, url });
    if (r === "copied") { setMsg("Link copiado ✓"); setTimeout(() => setMsg(""), 2500); }
  }

  if (err) return <main className="mx-auto max-w-md p-6"><Notice kind="error">{err === "Recurso não encontrado" ? "Este cartão não existe ou foi desativado." : err}</Notice></main>;
  if (!info) return <main className="mx-auto max-w-md p-6"><Spinner /></main>;
  const ini = info.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "•";
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col items-center px-6 pb-10 pt-12 text-center">
      <div className="flex items-center justify-center gap-5">
        <BarberPole height={128} />
        <div className={`grid size-32 place-items-center overflow-hidden rounded-[2rem] border-4 border-[var(--a2)] shadow-xl ${info.logo ? "bg-white" : "bg-[var(--btn-a,var(--a2))]"}`}>
          {info.logo ? <img src={info.logo} alt={`Logo da ${info.name}`} className="size-full object-contain p-2" /> : <b className="text-4xl text-ink">{ini}</b>}
        </div>
      </div>
      <h1 className="mt-6 text-3xl font-bold uppercase tracking-wide [overflow-wrap:anywhere]">{info.name}</h1>
      <p className="mt-2 text-sm text-mute">{info.tagline || "Corte, barba e estilo com hora marcada."}</p>
      {info.hoursNote && <p className="mt-1 text-xs text-mute">{info.hoursNote}</p>}

      <Link to={`/b/${info.bookingSlug}`} className="btn mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--btn-a,var(--a2))] px-5 font-semibold text-ink"><CalendarPlus size={20} />Agendar horário</Link>

      {tiles.length > 0 && (
        <nav aria-label="Contatos e redes" className="mt-6 grid w-full grid-cols-3 gap-3">
          {tiles.map((t) => (
            <a key={t.label} href={t.href} {...(t.ext ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})} className="glass-sm flex min-h-20 flex-col items-center justify-center gap-1.5 p-3 text-xs font-medium">
              <span className="text-[var(--a2)]">{t.icon}</span>{t.label}
            </a>
          ))}
        </nav>
      )}

      <div className="mt-6 grid w-full grid-cols-2 gap-3">
        <button type="button" onClick={() => downloadVcard(info, url)} className="btn glass-sm flex min-h-12 items-center justify-center gap-2 px-3 text-sm font-medium"><UserPlus size={18} />Salvar contato</button>
        <button type="button" onClick={() => void share()} className="btn glass-sm flex min-h-12 items-center justify-center gap-2 px-3 text-sm font-medium"><Share2 size={18} />{msg || "Compartilhar"}</button>
      </div>

      {qr && <figure className="mt-8"><img src={qr} alt={`QR Code do cartão da ${info.name}`} className="mx-auto size-36 rounded-2xl bg-white p-2" /><figcaption className="mt-2 text-xs text-mute">Mostre este QR Code a quem quiser indicar</figcaption></figure>}
      {info.address && <p className="mt-4 text-xs text-mute">{info.address}</p>}
    </main>
  );
}
