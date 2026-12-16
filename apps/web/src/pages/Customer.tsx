import { useCallback, useEffect, useMemo, useState } from "react";
import { BackLogo } from "../components/BackLogo";
import { Link, Navigate } from "react-router-dom";
import { CalendarClock, CalendarDays, CalendarPlus, History, Home, LogOut, MapPin, MessageCircle, MessagesSquare, Navigation, RefreshCw, Scissors, Sparkles, Store, User, XCircle, ShieldCheck } from "lucide-react";
import { formatBRL } from "@naregua/shared";
import { Avatar, BarberPole, Ico } from "../components/Ico";
import { Modal } from "../components/Modal";
import { SlotPicker } from "../components/SlotPicker";
import { Badge, Button, Card, Logo, Notice, Spinner, useAsync } from "../components/ui";
import { ChatBox } from "../components/ChatBox";
import { PushToggle } from "../components/PushToggle";
import { api, errMsg } from "../lib/api";
import { fmtDateTime, fmtTime } from "../lib/dates";
import { useAuth } from "../lib/auth";
import { downloadIcs, mapsLink, until, waLink } from "../lib/share";

interface Appt {
  id: string; starts_at: string; ends_at: string; status: string; total_cents: number; organization_name: string; unit_name: string; unit_slug: string;
  unit_address: string | null; unit_phone: string | null; unit_timezone: string; professional_id: string; professional_name: string; services: string | null; service_ids: string | null;
}
type Tab = "inicio" | "agenda" | "mensagens" | "perfil";

export function CustomerPortal() {
  const auth = useAuth();
  const [list, setList] = useState<Appt[] | null>(null);
  const [tab, setTab] = useState<Tab>("inicio");
  const [resched, setResched] = useState<Appt | null>(null);
  const { busy, error, run, setError } = useAsync();
  const load = useCallback(() => api<{ appointments: Appt[] }>("/me/appointments", { auth: true }).then((r) => setList(r.appointments)).catch((e) => setError(errMsg(e))), [setError]);
  useEffect(() => { if (auth.user) void load(); }, [auth.user, load]);

  const now = new Date().toISOString();
  const upcoming = useMemo(() => (list ?? []).filter((a) => ["pending", "confirmed"].includes(a.status) && a.starts_at > now).sort((a, b) => a.starts_at.localeCompare(b.starts_at)), [list, now]);
  const past = useMemo(() => (list ?? []).filter((a) => !upcoming.includes(a)), [list, upcoming]);
  const lastDone = past.find((a) => a.status === "completed");

  if (!auth.ready) return <Frame><Spinner /></Frame>;
  if (!auth.user) return <Navigate to="/entrar?next=/c" replace />;
  const cancel = (id: string) => confirm("Cancelar este agendamento?") && run(async () => { await api(`/me/appointments/${id}/cancel`, { method: "POST", body: {}, auth: true }); await load(); });
  const first = (auth.me?.user.name ?? auth.user.email ?? "").split(/[ @]/)[0] || "cliente";

  return (
    <Frame>
      {!auth.me?.user.emailVerified && <Notice kind="warn">Confirme seu e-mail (enviamos um link) para ver seus agendamentos e agendar pelo app. <button className="underline" onClick={() => auth.resendVerification()}>Reenviar</button> · <button className="underline" onClick={() => auth.reloadUser()}>Já confirmei</button></Notice>}
      {error && <Notice kind="error">{error}</Notice>}

      {tab === "inicio" && (
        <div className="space-y-4 rise">
          <div><p className="text-sm text-mute">Olá,</p><h1 className="text-3xl font-bold capitalize">{first} 👋</h1></div>
          {list === null ? <Spinner /> : upcoming[0] ? (
            <NextCard a={upcoming[0]} busy={busy} onResched={() => setResched(upcoming[0]!)} onCancel={() => cancel(upcoming[0]!.id)} />
          ) : (
            <div className="hero p-5"><div className="flex items-center gap-4"><BarberPole height={80} /><div className="space-y-1"><h2 className="text-lg font-bold">Nenhum horário marcado</h2><p className="text-sm text-mute">Que tal um corte novo?</p>
              {lastDone ? <Link to={`/b/${lastDone.unit_slug}?p=${lastDone.professional_id}&s=${lastDone.service_ids ?? ""}`}><Button className="mt-1"><RefreshCw size={15} className="mr-1 inline" />Repetir o último ({lastDone.services})</Button></Link> : <p className="text-xs text-mute">Abra o link ou o QR Code da sua barbearia para agendar.</p>}</div></div></div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <Quick icon={CalendarDays} tone="blue" label="Meus horários" sub={`${upcoming.length} próximo(s)`} onClick={() => setTab("agenda")} />
            <Quick icon={MessagesSquare} tone="green" label="Conversar" sub="com a barbearia" onClick={() => setTab("mensagens")} />
            {lastDone && <Link to={`/b/${lastDone.unit_slug}/estilo`} className="contents"><Quick icon={Sparkles} tone="violet" label="Monte seu visual" sub="selfie + IA" /></Link>}
            {lastDone && <Link to={`/b/${lastDone.unit_slug}`} className="contents"><Quick icon={Scissors} tone="amber" label="Novo horário" sub={lastDone.unit_name} /></Link>}
          </div>
        </div>
      )}

      {tab === "agenda" && (
        <div className="space-y-4 rise">
          <h1 className="text-2xl font-bold">Meus horários</h1>
          {list === null ? <Spinner /> : list.length === 0 ? <Notice>Nenhum agendamento vinculado à sua conta ainda.</Notice> : (
            <>
              {upcoming.length > 0 && <section className="space-y-2"><h2 className="flex items-center gap-2 font-semibold"><CalendarClock size={16} />Próximos</h2>{upcoming.map((a) => <NextCard key={a.id} a={a} busy={busy} compact onResched={() => setResched(a)} onCancel={() => cancel(a.id)} />)}</section>}
              {past.length > 0 && <section className="space-y-2"><h2 className="flex items-center gap-2 font-semibold"><History size={16} />Histórico</h2>
                {past.map((a) => (
                  <Card key={a.id} className="flex items-center gap-3 !p-3">
                    <Avatar name={a.professional_name} size={40} />
                    <div className="min-w-0 flex-1"><div className="truncate font-medium">{a.services}</div><div className="text-xs text-mute">{fmtDateTime(a.starts_at, a.unit_timezone)} · {a.professional_name}</div></div>
                    <div className="text-right"><Badge status={a.status} /><div className="mt-1 text-xs">{formatBRL(a.total_cents)}</div></div>
                    {a.status === "completed" && <Link aria-label="Repetir" to={`/b/${a.unit_slug}?p=${a.professional_id}&s=${a.service_ids ?? ""}`} className="grid size-9 place-items-center rounded-full bg-white/10"><RefreshCw size={15} /></Link>}
                  </Card>
                ))}</section>}
            </>
          )}
        </div>
      )}

      {tab === "mensagens" && <div className="space-y-3 rise"><h1 className="text-2xl font-bold">Mensagens</h1>{auth.me?.user.emailVerified ? <Chats /> : <Notice>Confirme seu e-mail para conversar.</Notice>}</div>}

      {tab === "perfil" && (
        <div className="space-y-4 rise">
          <h1 className="text-2xl font-bold">Perfil</h1>
          <Card className="flex items-center gap-3"><Avatar name={first} size={52} /><div className="min-w-0"><div className="truncate font-semibold">{auth.me?.user.name ?? first}</div><div className="truncate text-sm text-mute">{auth.user.email}</div></div></Card>
          <PushToggle />
          <Link to="/conta" className="block"><Card className="flex items-center gap-3"><Ico icon={ShieldCheck} tone="green" size={40} /><div className="flex-1"><div className="font-semibold">Privacidade e segurança</div><div className="text-xs text-mute">Aparelhos, verificação em duas etapas, baixar ou excluir seus dados</div></div></Card></Link>
          <Link to="/app" className="block"><Card className="flex items-center gap-3"><Ico icon={Store} tone="amber" size={40} /><div className="flex-1"><div className="font-semibold">{auth.me && auth.me.memberships.length > 0 ? "Painel da barbearia" : "Sou dono: criar minha barbearia"}</div><div className="text-xs text-mute">Agenda, equipe, financeiro e mais</div></div></Card></Link>
          <Button variant="ghost" onClick={() => auth.signOut()}><LogOut size={15} className="mr-1 inline" />Sair</Button>
        </div>
      )}

      {resched && (
        <Modal title="Remarcar horário" onClose={() => setResched(null)}>
          <p className="text-sm text-mute">{resched.services} com {resched.professional_name}. Atual: {fmtDateTime(resched.starts_at, resched.unit_timezone)}</p>
          <ReschedForm a={resched} onDone={async () => { setResched(null); await load(); }} />
        </Modal>
      )}

      <nav className="bar" aria-label="Navegação"><div className="mx-auto grid max-w-xl grid-cols-4">
        {([["inicio", "Início", Home], ["agenda", "Horários", CalendarDays], ["mensagens", "Mensagens", MessageCircle], ["perfil", "Perfil", User]] as [Tab, string, typeof Home][]).map(([k, l, I]) => (
          <button key={k} className={tab === k ? "on" : ""} aria-current={tab === k ? "page" : undefined} onClick={() => setTab(k)}><I size={22} />{l}</button>
        ))}</div></nav>
    </Frame>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 pb-28 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <header><BackLogo /></header>
      {children}
    </main>
  );
}

function Quick({ icon, tone, label, sub, onClick }: { icon: typeof Home; tone: "blue" | "green" | "violet" | "amber"; label: string; sub: string; onClick?: () => void }) {
  return <button onClick={onClick} className="glass flex flex-col items-start gap-2 !rounded-3xl p-3 text-left transition active:scale-[.98]"><Ico icon={icon} tone={tone} size={40} /><div><div className="text-sm font-semibold leading-tight">{label}</div><div className="text-xs text-mute">{sub}</div></div></button>;
}

function NextCard({ a, busy, compact, onResched, onCancel }: { a: Appt; busy: boolean; compact?: boolean; onResched: () => void; onCancel: () => void }) {
  const tz = a.unit_timezone;
  const wa = waLink(a.unit_phone, `Olá! Sobre meu horário de ${fmtDateTime(a.starts_at, tz)}.`);
  const map = mapsLink(a.unit_address);
  return (
    <div className={`${compact ? "glass p-4" : "hero p-5"} space-y-3`}>
      <div className="flex items-center gap-3">
        <Avatar name={a.professional_name} size={compact ? 44 : 52} />
        <div className="min-w-0 flex-1"><div className="truncate font-bold">{a.services}</div><div className="truncate text-sm text-mute">{a.professional_name} · {a.unit_name}</div></div>
        <Badge status={a.status} />
      </div>
      <div className="flex items-end justify-between gap-2">
        <div><div className="text-3xl font-bold leading-none">{fmtTime(a.starts_at, tz)}</div><div className="text-sm capitalize text-mute">{fmtDateTime(a.starts_at, tz).split(" · ")[0]}</div></div>
        <div className="text-right"><div className="text-sm font-semibold text-amber">{until(a.starts_at)}</div><div className="text-sm">{formatBRL(a.total_cents)}</div></div>
      </div>
      {a.unit_address && <p className="flex items-start gap-1.5 text-xs text-mute"><MapPin size={14} className="mt-0.5 shrink-0" />{a.unit_address}</p>}
      <div className="flex flex-wrap gap-2">
        <Button disabled={busy} onClick={onResched}><CalendarClock size={15} className="mr-1 inline" />Remarcar</Button>
        <Button variant="ghost" onClick={() => downloadIcs({ id: a.id, title: `${a.services ?? "Barbearia"} — ${a.unit_name}`, startsAt: a.starts_at, endsAt: a.ends_at, location: a.unit_address })}><CalendarPlus size={15} className="mr-1 inline" />Calendário</Button>
        {wa && <a href={wa} target="_blank" rel="noreferrer"><Button variant="ghost"><MessageCircle size={15} className="mr-1 inline" />WhatsApp</Button></a>}
        {map && <a href={map} target="_blank" rel="noreferrer"><Button variant="ghost"><Navigation size={15} className="mr-1 inline" />Rota</Button></a>}
        <Button variant="ghost" disabled={busy} onClick={onCancel}><XCircle size={15} className="mr-1 inline" />Cancelar</Button>
      </div>
    </div>
  );
}

function ReschedForm({ a, onDone }: { a: Appt; onDone: () => void | Promise<void> }) {
  const [slot, setSlot] = useState("");
  const { busy, error, run } = useAsync();
  const ids = (a.service_ids ?? "").split(",").filter(Boolean);
  return (
    <div className="space-y-3">
      {ids.length === 0 ? <Notice kind="warn">Não foi possível carregar os serviços deste horário. Cancele e agende de novo.</Notice> : <SlotPicker slug={a.unit_slug} professionalId={a.professional_id} serviceIds={ids} tz={a.unit_timezone} maxDaysAhead={30} value={slot} onChange={setSlot} />}
      {error && <Notice kind="error">{error}</Notice>}
      <Button className="w-full" disabled={!slot || busy} onClick={async () => { const r = await run(() => api(`/me/appointments/${a.id}/reschedule`, { method: "POST", auth: true, body: { startsAt: slot } })); if (r) await onDone(); }}>{busy ? "Remarcando…" : slot ? `Remarcar para ${fmtDateTime(slot, a.unit_timezone)}` : "Escolha o novo horário"}</Button>
    </div>
  );
}

interface ChatItem { unit_slug: string; unit_name: string; organization_name: string; unread: number }

function Chats() {
  const [chats, setChats] = useState<ChatItem[] | null>(null);
  const [open, setOpen] = useState<ChatItem | null>(null);
  useEffect(() => { api<{ chats: ChatItem[] }>("/me/chat", { auth: true }).then((r) => setChats(r.chats)).catch(() => setChats([])); }, [open]);
  const load = useCallback(() => api<{ status: string; messages: any[] }>(`/me/chat/${open!.unit_slug}/messages`, { auth: true }), [open]);
  const send = useCallback(async (body: string) => { await api(`/me/chat/${open!.unit_slug}/messages`, { method: "POST", auth: true, body: { body } }); }, [open]);
  if (!chats) return <Spinner />;
  if (chats.length === 0) return <Notice>Quando você agendar em uma barbearia, a conversa com ela aparece aqui.</Notice>;
  return open ? (
    <Card className="space-y-2"><div className="flex items-center justify-between"><span className="font-semibold">{open.organization_name} · {open.unit_name}</span><Button variant="ghost" onClick={() => setOpen(null)}>Voltar</Button></div><ChatBox mine="customer" load={load} send={send} /></Card>
  ) : (
    <div className="space-y-2">{chats.map((c) => (
      <button key={c.unit_slug} className="block w-full text-left" onClick={() => setOpen(c)}><Card className="flex items-center gap-3 !p-3"><Ico icon={Store} tone="blue" size={40} /><span className="flex-1 font-medium">{c.organization_name} · {c.unit_name}</span>{c.unread > 0 && <span className="rounded-full bg-amber px-2 text-xs font-bold text-ink">{c.unread}</span>}</Card></button>
    ))}</div>
  );
}
