import { formatBRL } from "@naregua/shared";
import { APP_NAME, OPERATOR } from "../config/app";
import { Clock, Flame, MapPin, MessageCircle, Phone, Scissors } from "lucide-react";
import { mapsLink, waLink } from "../lib/share";
import { themeProps, type Appearance } from "../lib/theme";
import { Avatar } from "./Ico";

export interface SiteContent {
  headline: string; subheadline: string | null; about: string | null; ctaLabel: string; whatsapp: string | null; instagram: string | null; facebook: string | null;
  hoursNote: string | null; address: string | null; seoDescription: string | null; bannerImageId: string | null;
  sections: { key: "about" | "services" | "team" | "gallery" | "hours" | "location"; visible: boolean }[];
}
export interface SiteData {
  organizationName: string;
  branding: { logo: string | null; theme: string; custom: Appearance["custom"] };
  units: { name: string; slug: string; address: string | null; phone: string | null }[];
  services: { id: string; name: string; description: string | null; featured: boolean; priceCents: number; durationMin: number }[];
  team: { id: string; name: string; bio: string | null }[];
  hours: { unitId: string; days: { weekday: number; open: number; close: number }[] }[];
}
const DAYS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const hm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
export const SECTION_LABEL = { about: "Sobre", services: "Serviços", team: "Equipe", gallery: "Galeria", hours: "Horários", location: "Localização" } as const;

/** Site público da barbearia. Mesmo componente na página publicada e na prévia do editor. Textos entram como texto (React escapa), nunca como HTML. */
export function SiteView({ content: c, data, bannerSrc, gallery, bookingHref, preview = false }: { content: SiteContent; data: SiteData; bannerSrc: string | null; gallery: string[]; bookingHref: string; preview?: boolean }) {
  const { attrs, style } = themeProps({ theme: data.branding.theme, custom: data.branding.custom });
  const u = data.units[0];
  const addr = c.address || u?.address || null;
  const wa = c.whatsapp ? waLink(c.whatsapp, `Olá! Vim pelo site da ${data.organizationName}.`) : null;
  const visible = c.sections.filter((s) => s.visible);
  const book = <a href={bookingHref} target={preview ? "_blank" : undefined} rel="noreferrer" className="btn inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[var(--btn-a,var(--a1))] to-[var(--btn-b,var(--a2))] px-6 text-base font-bold text-ink shadow-lg">{c.ctaLabel}</a>;
  const sec = (k: string, children: React.ReactNode) => <section id={`s-${k}`} key={k} className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-10">{children}</section>;
  const h2 = (t: string) => <h2 className="mb-4 text-2xl font-bold">{t}</h2>;

  return (
    <div {...attrs} style={style} className="themed min-h-full">
      <header className="sticky top-0 z-20 border-b border-white/10 backdrop-blur" style={{ background: "var(--bar-bg)" }}>
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2.5">
          {data.branding.logo ? <img src={data.branding.logo} alt="" className="size-10 rounded-xl object-cover" /> : <span className="grid size-10 place-items-center rounded-xl bg-white/10"><Scissors size={18} /></span>}
          <span className="mr-auto truncate font-bold">{data.organizationName}</span>
          <nav aria-label="Seções" className="hidden gap-4 text-sm text-mute md:flex">{visible.filter((s) => s.key !== "about").map((s) => <a key={s.key} href={`#s-${s.key}`} className="hover:text-cream">{SECTION_LABEL[s.key]}</a>)}</nav>
          <a href={bookingHref} target={preview ? "_blank" : undefined} rel="noreferrer" className="btn rounded-xl bg-gradient-to-b from-[var(--btn-a,var(--a1))] to-[var(--btn-b,var(--a2))] px-3.5 py-2 text-sm font-bold text-ink">Agendar</a>
        </div>
      </header>

      <div className="relative isolate overflow-hidden">
        {bannerSrc ? <img src={bannerSrc} alt="" className="absolute inset-0 -z-10 size-full object-cover" /> : <div className="hero absolute inset-0 -z-10 !rounded-none" />}
        <div className="absolute inset-0 -z-10 bg-black/45" />
        <div className="mx-auto max-w-5xl px-4 py-16 text-center text-white on-dark sm:py-24">
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{c.headline}</h1>
          {c.subheadline && <p className="mx-auto mt-3 max-w-2xl text-lg text-white/90">{c.subheadline}</p>}
          <div className="mt-6 flex flex-wrap justify-center gap-3">{book}{wa && <a href={wa} target="_blank" rel="noreferrer" className="btn inline-flex min-h-12 items-center gap-2 rounded-2xl border border-white/40 bg-white/10 px-5 font-semibold backdrop-blur"><MessageCircle size={18} />WhatsApp</a>}</div>
        </div>
      </div>

      {visible.map((s) => {
        switch (s.key) {
          case "about": return c.about ? sec("about", <>{h2("Sobre nós")}<p className="max-w-3xl whitespace-pre-line text-lg text-mute">{c.about}</p></>) : null;
          case "services": return data.services.length ? sec("services", <>{h2("Serviços e preços")}
            <ul className="grid gap-3 sm:grid-cols-2">{data.services.map((v) => (
              <li key={v.id} className="glass flex items-center gap-3 !rounded-2xl p-4">
                <div className="min-w-0 flex-1"><div className="flex items-center gap-2 font-semibold">{v.name}{v.featured && <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-b from-[var(--a1)] to-[var(--a2)] px-2 py-0.5 text-[0.62rem] font-bold uppercase text-ink"><Flame size={10} />Em alta</span>}</div>
                  <div className="text-sm text-mute">{v.description || `${v.durationMin} min`}</div></div>
                <div className="text-right"><div className="font-bold">{formatBRL(v.priceCents)}</div><div className="text-xs text-mute">{v.durationMin} min</div></div>
              </li>))}</ul><div className="mt-5">{book}</div></>) : null;
          case "team": return data.team.length ? sec("team", <>{h2("Nossa equipe")}
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{data.team.map((p) => <li key={p.id} className="glass flex items-center gap-3 !rounded-2xl p-4"><Avatar name={p.name} size={52} /><div className="min-w-0"><div className="font-semibold">{p.name}</div>{p.bio && <p className="line-clamp-3 text-sm text-mute">{p.bio}</p>}</div></li>)}</ul></>) : null;
          case "gallery": return gallery.length ? sec("gallery", <>{h2("Galeria")}<ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">{gallery.map((g, i) => <li key={i}><img src={g} alt={`Foto ${i + 1} da barbearia`} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" /></li>)}</ul></>) : null;
          case "hours": return sec("hours", <>{h2("Horários de funcionamento")}
            <div className="glass !rounded-2xl p-4">{c.hoursNote && <p className="mb-2 text-mute">{c.hoursNote}</p>}
              {data.hours.every((h) => h.days.length === 0) && !c.hoursNote ? <p className="text-mute">Consulte os horários disponíveis ao agendar.</p> : data.hours.map((h, i) => h.days.length > 0 && (
                <div key={h.unitId} className="mb-2">{data.hours.length > 1 && <div className="mb-1 flex items-center gap-1.5 font-semibold"><Clock size={14} />{data.units[i]?.name}</div>}
                  <ul className="grid gap-x-8 sm:grid-cols-2">{h.days.map((d) => <li key={d.weekday} className="flex justify-between border-b border-white/10 py-1.5 text-sm"><span>{DAYS[d.weekday]}</span><span className="tabular-nums text-mute">{hm(d.open)} – {hm(d.close)}</span></li>)}</ul></div>))}</div></>);
          case "location": return addr ? sec("location", <>{h2("Onde estamos")}
            <div className="glass space-y-2 !rounded-2xl p-4"><p className="flex items-start gap-2"><MapPin size={18} className="mt-0.5 shrink-0 text-amber" />{addr}</p>
              {u?.phone && <p className="flex items-center gap-2"><Phone size={18} className="text-amber" />{u.phone}</p>}
              <div className="flex flex-wrap gap-2 pt-1">{mapsLink(addr) && <a className="chip" href={mapsLink(addr)!} target="_blank" rel="noreferrer">Abrir no mapa</a>}</div></div></>) : null;
        }
      })}

      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-mute">
        <div className="mx-auto max-w-5xl space-y-2">
          <div className="font-semibold text-cream">{data.organizationName}</div>
          {addr && <div>{addr}</div>}
          <div className="flex flex-wrap justify-center gap-3">
            {c.instagram && <a className="underline" href={`https://instagram.com/${c.instagram}`} target="_blank" rel="noreferrer">Instagram</a>}
            {c.facebook && <a className="underline" href={`https://facebook.com/${c.facebook}`} target="_blank" rel="noreferrer">Facebook</a>}
            <a className="underline" href="/privacidade">Privacidade</a><a className="underline" href="/termos">Termos</a>
          </div>
          <div className="text-xs">Agendamento por {APP_NAME} · {OPERATOR.name} · CNPJ {OPERATOR.document} · {OPERATOR.contactEmail}</div>
        </div>
      </footer>
      {wa && <a href={wa} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp" className={`${preview ? "absolute" : "fixed"} bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl`}><MessageCircle size={26} /></a>}
    </div>
  );
}
