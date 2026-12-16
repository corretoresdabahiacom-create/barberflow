import { applyAppearance, type Appearance } from "../lib/theme";
import { BackLogo } from "../components/BackLogo";
import { LegalFooter } from "../components/LegalFooter";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { CalendarCheck, CalendarPlus, Check, Clock, MapPin, MessageCircle, Navigation, Phone, Sparkles } from "lucide-react";
import { Avatar, BarberPole, Ico } from "../components/Ico";
import { SlotPicker } from "../components/SlotPicker";
import { iconFor, toneFor } from "../lib/serviceIcons";
import { downloadIcs, mapsLink, waLink } from "../lib/share";
import { formatBRL } from "@naregua/shared";
import { Turnstile } from "../components/Turnstile";
import { Badge, Button, Card, Field, Input, Logo, Notice, Spinner, useAsync } from "../components/ui";
import { api, errMsg } from "../lib/api";
import { fmtDateTime, fmtTime } from "../lib/dates";
import { useAuth } from "../lib/auth";

interface Service { id: string; name: string; description: string | null; priceCents: number; durationMin: number; featured?: boolean }
interface Pro { id: string; name: string; bio: string | null; services: Service[] }
interface UnitPage {
  unit: { slug: string; name: string; organizationName: string; address: string | null; phone: string | null; timezone: string; cancelWindowMin: number; maxDaysAhead: number };
  branding?: { accent: string; tagline: string | null; logo?: string | null; theme?: string; custom?: Appearance["custom"] };
  professionals: Pro[];
  turnstileSiteKey: string | null;
}

export function PublicBooking() {
  const { slug = "" } = useParams();
  const [qs] = useSearchParams();
  const auth = useAuth();
  const [page, setPage] = useState<UnitPage | null>(null);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const [proId, setProId] = useState<string>(qs.get("p") ?? "");
  const [svcIds, setSvcIds] = useState<string[]>((qs.get("s") ?? "").split(",").filter(Boolean));
  const [slot, setSlot] = useState("");
  const [name, setName] = useState(auth.me?.user.name ?? "");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(auth.me?.user.email ?? "");
  const [mkt, setMkt] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [done, setDone] = useState<{ id: string; startsAt: string; status: string; cancelToken: string } | null>(null);
  const { busy, error, run } = useAsync();
  const onToken = useCallback((t: string | null) => setToken(t), []);
  const formRef = useRef<HTMLElement>(null);

  // Layout da barbearia (app personalizado): vale só nesta página e volta ao padrão ao sair.
  useEffect(() => {
    if (!page?.branding?.theme) return;
    applyAppearance({ theme: page.branding.theme, custom: page.branding.custom ?? null });
    return () => applyAppearance(null);
  }, [page?.branding?.theme, page?.branding?.custom]);
  useEffect(() => { api<UnitPage>(`/public/units/${slug}`).then(setPage).catch((e) => setLoadErr(errMsg(e))); }, [slug]);
  useEffect(() => { if (!name && auth.me?.user.name) setName(auth.me.user.name); if (!email && auth.me?.user.email) setEmail(auth.me.user.email); }, [auth.me, name, email]);
  useEffect(() => { setSlot(""); }, [proId, svcIds]);
  useEffect(() => { if (slot) formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [slot]);

  const pro = page?.professionals.find((p) => p.id === proId);
  const chosen = useMemo(() => pro?.services.filter((s) => svcIds.includes(s.id)) ?? [], [pro, svcIds]);
  const total = chosen.reduce((a, s) => a + s.priceCents, 0);
  const minutes = chosen.reduce((a, s) => a + s.durationMin, 0);
  const step = !proId ? 1 : chosen.length === 0 ? 2 : !slot ? 3 : 4;

  if (loadErr) return <Shell><Notice kind="error">{loadErr === "Recurso não encontrado" ? "Barbearia não encontrada. Confira o link ou o QR Code." : loadErr}</Notice></Shell>;
  if (!page) return <Shell><Spinner /></Shell>;
  const tz = page.unit.timezone;
  const u = page.unit;

  if (done) {
    const link = `${location.origin}/agendamento/${done.id}#${done.cancelToken}`;
    const wa = waLink(u.phone, `Olá! Acabei de agendar em ${fmtDateTime(done.startsAt, tz)}. Meu nome é ${name}.`);
    return (
      <Shell title={u.name}>
        <div className="hero rise space-y-3 p-5">
          <div className="flex items-center gap-3"><Ico icon={CalendarCheck} tone="green" size={52} /><div><div className="text-lg font-bold">{done.status === "pending" ? "Pedido enviado!" : "Agendado!"}</div><div className="text-sm text-mute">{done.status === "pending" ? "A barbearia vai confirmar em breve." : "Esperamos você."}</div></div></div>
          <p className="text-2xl font-bold">{fmtDateTime(done.startsAt, tz)}</p>
          {u.address && <p className="flex items-center gap-1.5 text-sm text-mute"><MapPin size={16} />{u.address}</p>}
          <div className="flex flex-wrap gap-2 pt-1">
            <Button onClick={() => downloadIcs({ id: done.id, title: `Barbearia ${u.name}`, startsAt: done.startsAt, endsAt: new Date(Date.parse(done.startsAt) + minutes * 60000).toISOString(), location: u.address })}><CalendarPlus size={16} className="mr-1 inline" />Adicionar ao calendário</Button>
            {wa && <a href={wa} target="_blank" rel="noreferrer"><Button variant="ghost"><MessageCircle size={16} className="mr-1 inline" />WhatsApp</Button></a>}
            {mapsLink(u.address) && <a href={mapsLink(u.address)!} target="_blank" rel="noreferrer"><Button variant="ghost"><Navigation size={16} className="mr-1 inline" />Como chegar</Button></a>}
          </div>
        </div>
        <Card className="space-y-2">
          <p className="text-sm">Guarde este link para <b>ver, remarcar ou cancelar</b> (até {Math.round(u.cancelWindowMin / 60)}h antes):</p>
          <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} className="w-full rounded-xl border border-white/15 bg-black/25 p-2 text-xs" />
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => navigator.clipboard?.writeText(link)}>Copiar link</Button>
            <Link to={`/agendamento/${done.id}#${done.cancelToken}`}><Button>Ver agendamento</Button></Link>
          </div>
          <p className="text-xs text-mute">Quer histórico, remarcação em 1 toque e conversa com a barbearia? <Link className="text-amber underline" to="/entrar">Crie sua conta</Link> com o mesmo e-mail.</p>
        </Card>
      </Shell>
    );
  }

  const siteKey = page.turnstileSiteKey;
  const canSubmit = !!slot && name.trim().length >= 2 && phone.replace(/\D/g, "").length >= 10 && !!token;

  async function submit() {
    const r = await run(() => api<{ appointment: { id: string; startsAt: string; status: string }; cancelToken: string }>(`/public/units/${slug}/appointments`, {
      method: "POST",
      body: { turnstileToken: token, customer: { name, phone, email: email || undefined }, professionalId: proId, serviceIds: svcIds, startsAt: slot, marketingConsent: mkt || undefined },
    }));
    if (r) setDone({ ...r.appointment, cancelToken: r.cancelToken });
  }

  const wa = waLink(u.phone, "Olá! Vim pelo link de agendamento.");
  return (
    <Shell>
      <section className="hero rise p-5">
        <div className="flex items-start gap-4">
          <BarberPole height={84} />
          <div className="min-w-0 flex-1 space-y-1">
            {page.branding?.logo && <img src={page.branding.logo} alt={`Logo ${page.unit.organizationName}`} className="mb-2 size-16 rounded-2xl object-cover" />}
            <p className="text-xs uppercase tracking-widest text-amber">{page.unit.organizationName}</p>
            {page.branding?.tagline && <p className="text-sm text-cream/90">{page.branding.tagline}</p>}
            <h1 className="text-2xl font-bold leading-tight">{u.name}</h1>
            {u.address && <p className="flex items-start gap-1.5 text-sm text-mute"><MapPin size={15} className="mt-0.5 shrink-0" />{u.address}</p>}
            <div className="flex flex-wrap gap-2 pt-2">
              {wa && <a className="chip" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={14} />WhatsApp</a>}
              {u.phone && <a className="chip" href={`tel:${u.phone.replace(/[^\d+]/g, "")}`}><Phone size={14} />Ligar</a>}
              {mapsLink(u.address) && <a className="chip" href={mapsLink(u.address)!} target="_blank" rel="noreferrer"><Navigation size={14} />Mapa</a>}
              <Link className="chip" to={`/b/${slug}/estilo`}><Sparkles size={14} />Monte seu visual</Link>
            </div>
          </div>
        </div>
      </section>

      <ol className="flex items-center gap-1.5 text-xs" aria-label="Etapas">
        {["Barbeiro", "Serviços", "Horário", "Confirmar"].map((t, i) => (
          <li key={t} className={`flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden rounded-full px-2 py-1.5 ${step === i + 1 ? "bg-amber/20 text-amber font-semibold" : step > i + 1 ? "text-ok" : "text-mute"}`}>
            <span className="grid size-5 place-items-center rounded-full bg-white/10 text-[0.65rem]">{step > i + 1 ? <Check size={12} /> : i + 1}</span><span className="truncate">{t}</span>
          </li>
        ))}
      </ol>

      {page.professionals.length === 0 && <Notice kind="warn">Esta barbearia ainda não publicou horários.</Notice>}
      {error && <Notice kind="error">{error}</Notice>}

      <section aria-labelledby="s1" className="space-y-2">
        <h2 id="s1" className="font-bold">Escolha o profissional</h2>
        <div className="hscroll">
          {page.professionals.map((p) => (
            <button key={p.id} onClick={() => { setProId(p.id); setSvcIds([]); }} aria-pressed={proId === p.id}
              className={`glass flex w-32 flex-col items-center gap-2 !rounded-3xl p-3 text-center transition ${proId === p.id ? "!border-amber ring-2 ring-amber/50" : ""}`}>
              <Avatar name={p.name} size={56} />
              <span className="text-sm font-semibold leading-tight">{p.name}</span>
              {p.bio && <span className="line-clamp-2 text-[0.7rem] text-mute">{p.bio}</span>}
            </button>
          ))}
        </div>
      </section>

      {pro && (
        <section aria-labelledby="s2" className="space-y-2 rise">
          <h2 id="s2" className="font-bold">Serviços</h2>
          {pro.services.map((s) => {
            const on = svcIds.includes(s.id);
            return (
              <label key={s.id} className={`glass flex min-h-16 cursor-pointer items-center gap-3 !rounded-2xl p-3 transition ${on ? "!border-amber ring-1 ring-amber/60" : ""}`}>
                <Ico icon={iconFor(s.name)} tone={toneFor(s.name)} size={42} />
                <span className="min-w-0 flex-1"><span className="flex items-center gap-1.5 font-semibold">{s.name}{s.featured && <span className="rounded-full bg-gradient-to-b from-[var(--a1)] to-[var(--a2)] px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-wide text-ink">Em alta</span>}</span><span className="flex items-center gap-1 text-xs text-mute"><Clock size={12} />{s.durationMin} min</span>{s.description && <span className="line-clamp-1 text-xs text-mute">{s.description}</span>}</span>
                <span className="text-right"><span className="block font-bold">{formatBRL(s.priceCents)}</span></span>
                <input type="checkbox" checked={on} onChange={() => setSvcIds(on ? svcIds.filter((x) => x !== s.id) : svcIds.length < 5 ? [...svcIds, s.id] : svcIds)} className="size-5" aria-label={`Selecionar ${s.name}`} />
              </label>
            );
          })}
        </section>
      )}

      {chosen.length > 0 && (
        <section aria-labelledby="s3" className="space-y-2 rise">
          <h2 id="s3" className="font-bold">Dia e horário</h2>
          <SlotPicker slug={slug} professionalId={proId} serviceIds={svcIds} tz={tz} maxDaysAhead={u.maxDaysAhead} value={slot} onChange={setSlot} />
        </section>
      )}

      {slot && (
        <section ref={formRef} aria-labelledby="s4" className="space-y-3 rise scroll-mt-4">
          <h2 id="s4" className="font-bold">Seus dados</h2>
          <Field label="Nome"><Input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={120} /></Field>
          <Field label="WhatsApp / telefone" hint="Com DDD. Usado só para este agendamento."><Input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" maxLength={25} /></Field>
          <Field label="E-mail (opcional)"><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={254} /></Field>
          <label className="flex items-start gap-2 text-sm text-mute">
            <input type="checkbox" checked={mkt} onChange={(e) => setMkt(e.target.checked)} className="mt-1" />
            <span>Aceito receber novidades e promoções desta barbearia (opcional; você pode revogar quando quiser).</span>
          </label>
          {siteKey ? <Turnstile siteKey={siteKey} onToken={onToken} /> : <Notice kind="warn">Agendamento online temporariamente indisponível (verificação anti-robô não configurada). Ligue para a barbearia.</Notice>}
          <p className="text-xs text-mute">Seus dados (nome, telefone e, se informado, e-mail) vão para {page?.unit.organizationName ?? "a barbearia"}, que os usa só para este agendamento e para avisar você sobre ele (execução do serviço pedido). Promoções só com a caixa acima marcada. Você pode pedir acesso, correção ou exclusão a qualquer momento. Ao agendar você concorda com os <Link to="/termos" className="underline">Termos</Link>; veja a <Link to="/privacidade" className="underline">Política de Privacidade</Link>.</p>
        </section>
      )}

      <p className="pt-2 text-center text-sm text-mute">
        {auth.me ? <Link to="/c" className="underline">Meus agendamentos</Link> : <>Já é cliente? <Link to="/entrar" className="text-amber underline">Entrar</Link></>}
      </p>

      {chosen.length > 0 && (
        <div className="bar">
          <div className="mx-auto flex max-w-xl items-center gap-3">
            <div className="min-w-0 flex-1 text-sm"><div className="font-bold">{formatBRL(total)} <span className="font-normal text-mute">· {minutes} min</span></div><div className="truncate text-xs text-mute">{slot ? fmtDateTime(slot, tz) : chosen.map((s) => s.name).join(", ")}</div></div>
            <Button onClick={submit} disabled={!canSubmit || busy} className="!min-h-12 px-5">{busy ? "Agendando…" : slot ? `Confirmar ${fmtTime(slot, tz)}` : "Escolha o horário"}</Button>
          </div>
        </div>
      )}
    </Shell>
  );
}

export function Shell({ children, title, subtitle }: { children: React.ReactNode; title?: string; subtitle?: string }) {
  return (
    <main className="mx-auto max-w-xl space-y-5 overflow-x-clip px-4 pb-32 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <header className="space-y-1">
        <BackLogo />
        {title && <h1 className="text-2xl font-bold">{title}</h1>}
        {subtitle && <p className="text-sm text-mute">{subtitle}</p>}
      </header>
      {children}
      <LegalFooter className="!mt-10" />
    </main>
  );
}

export function ManageAppointment() {
  const id = location.pathname.split("/").pop() ?? "";
  const token = location.hash.slice(1);
  const [data, setData] = useState<{ appointment: { startsAt: string; status: string; totalCents: number }; unit: { name: string; slug: string; cancel_window_min: number }; items: { name: string; price_cents: number }[] } | null>(null);
  const { busy, error, run, setError } = useAsync();
  const load = useCallback(() => api(`/public/appointments/${id}/view`, { method: "POST", body: { token } }).then(setData).catch((e) => setError(errMsg(e))), [id, token, setError]);
  useEffect(() => { void load(); }, [load]);
  if (!data) return <Shell>{error ? <Notice kind="error">{error === "Recurso não encontrado" ? "Link inválido ou expirado." : error}</Notice> : <Spinner />}</Shell>;
  return (
    <Shell title={data.unit.name}>
      <Card className="space-y-2">
        <div className="flex items-center justify-between"><span className="text-lg font-semibold">{fmtDateTime(data.appointment.startsAt)}</span><Badge status={data.appointment.status} /></div>
        <ul className="text-sm text-mute">{data.items.map((i, k) => <li key={k}>{i.name} — {formatBRL(i.price_cents)}</li>)}</ul>
        <p className="font-semibold">Total {formatBRL(data.appointment.totalCents)}</p>
        {error && <Notice kind="error">{error}</Notice>}
        {(data.appointment.status === "pending" || data.appointment.status === "confirmed") && (
          <Button variant="danger" disabled={busy} onClick={() => confirm("Cancelar este agendamento?") && run(async () => { await api(`/public/appointments/${id}/cancel`, { method: "POST", body: { token } }); await load(); })}>Cancelar agendamento</Button>
        )}
        <Link to={`/b/${data.unit.slug}`} className="block text-sm text-amber underline">Novo agendamento</Link>
      </Card>
    </Shell>
  );
}
