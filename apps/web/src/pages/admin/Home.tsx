import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarPlus, Camera, Receipt, Share2, Users } from "lucide-react";
import { formatBRL } from "@naregua/shared";
import { ShareSheet } from "../../components/ShareSheet";
import { Button, Notice, Spinner } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { useAuth } from "../../lib/auth";
import { addDaysStr, dayRangeUtc, fmtTime, todayIn } from "../../lib/dates";
import { usePrefs } from "../../lib/prefs";
import { orgPath, useAdmin } from "./ctx";

interface Appt { id: string; professional_name: string; customer_name: string; starts_at: string; ends_at: string; status: string; total_cents: number; duration_min: number }
interface Pro { id: string; name: string }

const ACTIVE = new Set(["pending", "confirmed", "completed"]);
const WEEK = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

function greeting(tz: string): string {
  const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: tz }).format(new Date())) % 24;
  return h < 5 ? "Boa madrugada" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
}
const hourOf = (iso: string, tz: string) => Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: tz }).format(new Date(iso))) % 24;
const dayKey = (iso: string, tz: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: tz });

export function Home() {
  const { orgId, orgName, units, can } = useAdmin();
  const auth = useAuth();
  const unit = units[0];
  const [prefs] = usePrefs(orgId);
  const show = (k: string) => !prefs.homeHidden.includes(k);
  const tz = unit?.timezone ?? "America/Sao_Paulo";
  const today = todayIn(tz);
  const [appts, setAppts] = useState<Appt[] | null>(null);
  const [svcCount, setSvcCount] = useState<number | null>(null);
  const [pros, setPros] = useState<Pro[] | null>(null);
  const [hasSchedule, setHasSchedule] = useState<boolean | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const nowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!unit) return;
    const { from } = dayRangeUtc(today, tz);
    const { to } = dayRangeUtc(addDaysStr(today, 6), tz);
    api<{ appointments: Appt[] }>(orgPath(orgId, `/appointments?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&unitId=${unit.id}`), { auth: true })
      .then((r) => setAppts(r.appointments)).catch((e) => { setAppts([]); setErr(errMsg(e)); });
    if (can("catalog.read")) {
      api<{ services: { id: string; status?: string }[] }>(orgPath(orgId, "/services"), { auth: true }).then((r) => setSvcCount(r.services.length)).catch(() => setSvcCount(0));
      api<{ professionals: Pro[] }>(orgPath(orgId, "/professionals"), { auth: true }).then(async (r) => {
        setPros(r.professionals);
        try {
          const all = await Promise.all(r.professionals.slice(0, 8).map((p) => api<{ schedules: unknown[] }>(orgPath(orgId, `/professionals/${p.id}/schedules`), { auth: true })));
          setHasSchedule(all.some((s) => s.schedules.length > 0));
        } catch { setHasSchedule(false); }
      }).catch(() => { setPros([]); setHasSchedule(false); });
    }
  }, [orgId, unit, today, tz, can]);

  const live = useMemo(() => (appts ?? []).filter((a) => ACTIVE.has(a.status)), [appts]);
  const todays = useMemo(() => live.filter((a) => dayKey(a.starts_at, tz) === today), [live, tz, today]);
  const upcoming = useMemo(() => todays.filter((a) => a.status !== "completed" && Date.parse(a.ends_at) > Date.now()), [todays]);
  const next = upcoming[0];
  const doneToday = todays.filter((a) => a.status === "completed").length;
  const expected = todays.reduce((s, a) => s + a.total_cents, 0);
  const hourNow = hourOf(new Date().toISOString(), tz);
  const hours = Array.from({ length: 14 }, (_, i) => 7 + i);
  const perHour = useMemo(() => { const m = new Map<number, number>(); for (const a of todays) { const h = hourOf(a.starts_at, tz); m.set(h, (m.get(h) ?? 0) + 1); } return m; }, [todays, tz]);
  const days = Array.from({ length: 7 }, (_, i) => addDaysStr(today, i));
  const perDay = useMemo(() => { const m = new Map<string, number>(); for (const a of live) { const k = dayKey(a.starts_at, tz); m.set(k, (m.get(k) ?? 0) + 1); } return m; }, [live, tz]);
  const maxDay = Math.max(1, ...days.map((d) => perDay.get(d) ?? 0));

  useEffect(() => { const el = nowRef.current; if (el?.parentElement) el.parentElement.scrollLeft = Math.max(0, el.offsetLeft - 12); }, [appts]);

  const link = unit ? `${location.origin}/b/${unit.slug}` : "";
  const steps = [
    { label: "Dados da unidade", hint: "Endereço e telefone", done: !!(unit?.address && unit.address.trim()), to: "/app/ajustes", show: true },
    { label: "Cadastrar serviços", hint: "Corte, barba, combo…", done: (svcCount ?? 0) > 0, to: "/app/servicos", show: can("catalog.read") },
    { label: "Cadastrar a equipe", hint: "Barbeiros que atendem", done: (pros?.length ?? 0) > 0, to: "/app/profissionais", show: can("catalog.read") },
    { label: "Definir horários", hint: "Dias e horas de atendimento", done: hasSchedule === true, to: "/app/profissionais", show: can("catalog.read") },
  ].filter((s) => s.show);
  const doneCount = steps.filter((s) => s.done).length;
  const allDone = doneCount === steps.length;
  const loadingSetup = can("catalog.read") && (svcCount === null || pros === null || hasSchedule === null);
  const firstName = (auth.me?.user.name ?? auth.user?.displayName ?? "").split(" ")[0] || "por aqui";

  const share = () => setShareOpen(true);
  // Atalhos conforme o perfil: dono e gerência veem tudo; o barbeiro só o que pode usar (agenda própria e estúdio).
  const shortcuts = [
    { label: "Agenda", to: "/app/agenda", icon: CalendarPlus, tone: "tile-amber", ok: true },
    { label: "Comandas", to: "/app/comandas", icon: Receipt, tone: "tile-green", ok: can("agenda.read") },
    { label: "Clientes", to: "/app/clientes", icon: Users, tone: "tile-blue", ok: can("customer.read") },
    { label: "Compartilhar", to: "", icon: Share2, tone: "tile-violet", ok: can("org.manage") },
    { label: "Estúdio", to: "/app/estudio", icon: Camera, tone: "tile-violet", ok: can("studio.use") },
  ].filter((x) => x.ok).slice(0, 4);

  if (!unit) return <Notice>Nenhuma unidade disponível para este perfil.</Notice>;
  return (
    <div className="space-y-4">
      {err && <Notice kind="error">{err}</Notice>}

      <section className="sky rise overflow-hidden rounded-[2rem] p-5">
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-3">
            <span className="chip !min-h-8 truncate">{orgName}{units.length > 1 ? ` · ${unit.name}` : ""}</span>
            <span className="chip !min-h-8">{new Intl.DateTimeFormat("pt-BR", { weekday: "short", day: "2-digit", month: "short", timeZone: tz }).format(new Date()).replace(/\./g, "")}</span>
          </div>
          <h1 className="mt-4 text-[1.7rem] font-bold leading-tight tracking-tight text-cream">{greeting(tz)}, {firstName}</h1>
          <p className="text-sm text-cream/75">{todays.length ? "Seu dia em um olhar." : "Dia livre por enquanto."}</p>
          {appts === null ? <div className="py-10"><Spinner /></div> : (
            <>
              <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[5.5rem] font-extralight leading-[0.9] tracking-tighter text-cream">{todays.length}</p>
                  <p className="mt-1 text-base text-cream/90">{todays.length === 1 ? "agendamento hoje" : "agendamentos hoje"}</p>
                </div>
                <div className="ring" style={{ "--p": todays.length ? Math.round((doneToday / todays.length) * 100) : 0 } as React.CSSProperties} role="img" aria-label={`${doneToday} de ${todays.length} concluídos`}>
                  <span><b className="block text-xl font-bold text-cream">{doneToday}<span className="text-xs font-medium text-mute">/{todays.length}</span></b><span className="!block !bg-transparent text-[0.62rem] text-mute">feitos</span></span>
                </div>
              </div>
              <div className="glass-sm mt-4 flex items-center gap-3 p-3">
                <span className="tile tile-amber h-11 min-w-14 px-1.5 text-[0.8rem] font-bold tabular-nums">{next ? fmtTime(next.starts_at, tz) : "—"}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.68rem] font-semibold text-mute">Próximo atendimento</p>
                  <p className="truncate text-sm font-semibold text-cream">{next ? next.customer_name : todays.length ? "Todos os atendimentos de hoje já passaram" : "Nenhum horário marcado ainda"}</p>
                  {next && <p className="truncate text-xs text-mute">com {next.professional_name} · {next.duration_min} min</p>}
                </div>
                {!next && <Link to="/app/agenda" className="chip">Agenda</Link>}
              </div>
              <div className={`mt-3 grid gap-2 text-center ${can("agenda.read") ? "grid-cols-3" : "grid-cols-2"}`}>
                {can("agenda.read") && <div className="glass-sm px-2 py-2.5"><p className="text-[0.65rem] text-mute">Previsto</p><p className="mt-0.5 text-sm font-bold text-cream">{formatBRL(expected)}</p></div>}
                <div className="glass-sm px-2 py-2.5"><p className="text-[0.65rem] text-mute">Concluídos</p><p className="mt-0.5 text-sm font-bold text-cream">{doneToday}</p></div>
                <div className="glass-sm px-2 py-2.5"><p className="text-[0.65rem] text-mute">Em 7 dias</p><p className="mt-0.5 text-sm font-bold text-cream">{live.length}</p></div>
              </div>
            </>
          )}
        </div>
      </section>

      <nav className={`grid gap-2 ${shortcuts.length >= 4 ? "grid-cols-4" : shortcuts.length === 3 ? "grid-cols-3" : "grid-cols-2"}`} aria-label="Atalhos">
        {shortcuts.map((x) => x.to
          ? <Link key={x.label} to={x.to} className="glass-sm qa"><span className={`tile ${x.tone} size-10`}><x.icon size={20} /></span>{x.label}</Link>
          : <button key={x.label} type="button" onClick={share} className="glass-sm qa"><span className={`tile ${x.tone} size-10`}><x.icon size={20} /></span>{x.label}</button>)}
      </nav>

      {can("org.manage") && show("setup") && (loadingSetup ? null : !allDone) && (
        <section className="glass space-y-3 p-4">
          <div className="flex items-center justify-between"><h2 className="text-xs font-semibold text-mute">Primeiros passos</h2><span className="text-xs text-mute">{doneCount} de {steps.length}</span></div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[var(--a1)] to-[var(--a3)] transition-all" style={{ width: `${(doneCount / Math.max(1, steps.length)) * 100}%` }} /></div>
          <ul className="divide-y divide-white/10">
            {steps.map((s) => (
              <li key={s.label}>
                <Link to={s.to} className="flex min-h-12 items-center gap-3 py-2">
                  <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs ${s.done ? "bg-ok/90 text-ink" : "border border-white/25 text-transparent"}`} aria-hidden>✓</span>
                  <span className="flex-1"><span className={`block text-sm ${s.done ? "text-mute line-through" : "font-medium text-cream"}`}>{s.label}</span><span className="block text-xs text-mute">{s.hint}</span></span>
                  {!s.done && <span className="text-mute" aria-hidden>›</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {show("hours") && <section className="glass p-4">
        <div className="mb-3 flex items-center justify-between"><h2 className="text-xs font-semibold text-mute">Hoje, hora a hora</h2><span className="text-xs text-mute">{todays.length} no dia</span></div>
        <div className="relative -mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
          {hours.map((h) => { const n = perHour.get(h) ?? 0; const maxH = Math.max(1, ...hours.map((x) => perHour.get(x) ?? 0)); const now = h === hourNow; return (
            <div key={h} ref={now ? nowRef : undefined} className={`flex w-12 shrink-0 flex-col items-center gap-1.5 rounded-2xl px-1 py-2 ${now ? "glass-sm" : ""}`}>
              <span className={`text-[0.7rem] ${now ? "font-semibold text-cream" : "text-mute"}`}>{now ? "Agora" : `${String(h).padStart(2, "0")}h`}</span>
              <span className="hbar h-16"><i style={{ height: n ? `${Math.max(22, (n / maxH) * 100)}%` : "0%" }} /></span>
              <span className={`text-xs tabular-nums ${n ? "font-bold text-cream" : "text-mute/50"}`}>{n || "·"}</span>
            </div>
          ); })}
        </div>
      </section>}

      {show("week") && <section className="glass p-4">
        <h2 className="mb-3 text-xs font-semibold text-mute">Próximos 7 dias</h2>
        <div className="grid grid-cols-7 gap-1.5">
          {days.map((d, i) => { const n = perDay.get(d) ?? 0; const wd = WEEK[new Date(`${d}T12:00:00Z`).getUTCDay()]!; return (
            <Link to="/app/agenda" key={d} className={`flex flex-col items-center gap-1.5 rounded-2xl px-0.5 py-2 ${i === 0 ? "glass-sm" : ""}`}>
              <span className={`text-[0.68rem] capitalize ${i === 0 ? "font-semibold text-cream" : "text-mute"}`}>{wd}</span>
              <span className="text-sm font-semibold tabular-nums text-cream">{d.slice(8)}</span>
              <span className="hbar h-14 !w-2.5"><i style={{ height: n ? `${Math.max(14, (n / maxDay) * 100)}%` : "0%" }} /></span>
              <span className={`text-xs tabular-nums ${n ? "font-bold text-cream" : "text-mute/50"}`}>{n}</span>
            </Link>
          ); })}
        </div>
      </section>}

      {show("counts") && <div className="grid grid-cols-2 gap-3">
        <Link to="/app/profissionais" className="glass block p-4"><p className="text-xs font-semibold text-mute">Equipe</p><p className="mt-1 text-4xl font-extralight">{pros ? pros.length : "–"}</p><p className="text-xs text-mute">profissionais</p></Link>
        <Link to="/app/servicos" className="glass block p-4"><p className="text-xs font-semibold text-mute">Serviços</p><p className="mt-1 text-4xl font-extralight">{svcCount ?? "–"}</p><p className="text-xs text-mute">no cardápio</p></Link>
      </div>}

      {can("org.manage") && show("link") && <section className="glass space-y-3 p-4">
        <h2 className="text-xs font-semibold text-mute">Seu link de agendamento</h2>
        <p className="break-all rounded-2xl bg-white/5 px-3 py-2.5 text-sm text-cream">{link}</p>
        <div className="flex gap-2">
          <Button className="flex-1" onClick={share}>Compartilhar</Button>
          <a href={link} target="_blank" rel="noreferrer" className="flex-1"><Button variant="ghost" className="w-full">Ver página</Button></a>
        </div>
        <p className="text-xs text-mute">Cole no Instagram e no WhatsApp. Em “Compartilhar” há também o cartão digital com QR Code. O QR Code fixo para o espelho está em Ajustes.</p>
      </section>}
      <ShareSheet open={shareOpen} onClose={() => setShareOpen(false)} orgName={orgName} unitSlug={unit.slug} />
    </div>
  );
}
