import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { formatBRL } from "@naregua/shared";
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
  const [copied, setCopied] = useState(false);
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

  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: orgName, text: `Agende na ${orgName}`, url: link });
      else { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    } catch { /* cancelado */ }
  }

  if (!unit) return <Notice>Nenhuma unidade disponível para este perfil.</Notice>;
  return (
    <div className="space-y-4">
      {err && <Notice kind="error">{err}</Notice>}

      <section className="sky relative overflow-hidden rounded-[2rem] p-6 text-center">
        <div className="relative z-10">
          <p className="text-sm font-medium tracking-wide text-cream/90">{orgName}{units.length > 1 ? ` · ${unit.name}` : ""}</p>
          <p className="mt-0.5 text-xs text-cream/75">{greeting(tz)}, {firstName}</p>
          {appts === null ? <div className="py-10"><Spinner /></div> : (
            <>
              <p className="mt-2 text-[6.5rem] font-extralight leading-none tracking-tighter text-cream">{todays.length}</p>
              <p className="text-lg text-cream/90">{todays.length === 1 ? "agendamento hoje" : "agendamentos hoje"}</p>
              <p className="mt-1 text-sm text-cream/85">
                {next ? <>Próximo às <b className="font-semibold text-cream">{fmtTime(next.starts_at, tz)}</b> · {next.customer_name} · {next.professional_name}</> : todays.length ? "Todos os atendimentos de hoje já passaram" : "Nenhum horário marcado ainda"}
              </p>
              <div className="mt-3 flex items-center justify-center gap-4 text-sm text-cream/90">
                <span>Previsto <b className="font-semibold text-cream">{formatBRL(expected)}</b></span>
                <span className="h-3 w-px bg-cream/30" />
                <span>Concluídos <b className="font-semibold text-cream">{todays.filter((a) => a.status === "completed").length}</b></span>
              </div>
            </>
          )}
        </div>
      </section>

      {show("setup") && (loadingSetup ? null : !allDone) && (
        <section className="glass space-y-3 p-4">
          <div className="flex items-center justify-between"><h2 className="text-xs font-semibold uppercase tracking-wider text-mute">Primeiros passos</h2><span className="text-xs text-mute">{doneCount} de {steps.length}</span></div>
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
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-mute">Hoje, hora a hora</h2>
        <div className="relative -mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
          {hours.map((h) => { const n = perHour.get(h) ?? 0; return (
            <div key={h} ref={h === hourNow ? nowRef : undefined} className={`flex w-14 shrink-0 flex-col items-center gap-1.5 rounded-2xl py-2 ${h === hourNow ? "bg-white/10 ring-1 ring-white/15" : ""}`}>
              <span className="text-xs text-mute">{h === hourNow ? "Agora" : `${String(h).padStart(2, "0")}h`}</span>
              <span className={`grid size-8 place-items-center rounded-full text-sm font-semibold ${n ? "bg-gradient-to-b from-[var(--a1)] to-[var(--a3)] text-ink" : "bg-white/5 text-mute/60"}`}>{n || "·"}</span>
            </div>
          ); })}
        </div>
      </section>}

      {show("week") && <section className="glass p-4">
        <h2 className="mb-1 text-xs font-semibold uppercase tracking-wider text-mute">Próximos 7 dias</h2>
        <ul className="divide-y divide-white/10">
          {days.map((d, i) => { const n = perDay.get(d) ?? 0; const wd = WEEK[new Date(`${d}T12:00:00Z`).getUTCDay()]!; return (
            <li key={d} className="flex items-center gap-3 py-2.5">
              <span className="w-14 text-sm capitalize text-cream">{i === 0 ? "Hoje" : wd}</span>
              <span className="w-8 text-xs text-mute">{d.slice(8)}/{d.slice(5, 7)}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-gradient-to-r from-[var(--a1)] to-[var(--a3)]" style={{ width: `${n ? Math.max(8, (n / maxDay) * 100) : 0}%` }} /></span>
              <span className="w-6 text-right text-sm tabular-nums text-cream">{n}</span>
            </li>
          ); })}
        </ul>
      </section>}

      {show("counts") && <div className="grid grid-cols-2 gap-3">
        <Link to="/app/profissionais" className="glass block p-4"><p className="text-xs font-semibold uppercase tracking-wider text-mute">Equipe</p><p className="mt-1 text-4xl font-extralight">{pros ? pros.length : "–"}</p><p className="text-xs text-mute">profissionais</p></Link>
        <Link to="/app/servicos" className="glass block p-4"><p className="text-xs font-semibold uppercase tracking-wider text-mute">Serviços</p><p className="mt-1 text-4xl font-extralight">{svcCount ?? "–"}</p><p className="text-xs text-mute">no cardápio</p></Link>
      </div>}

      {show("link") && <section className="glass space-y-3 p-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-mute">Seu link de agendamento</h2>
        <p className="break-all rounded-2xl bg-white/5 px-3 py-2.5 text-sm text-cream">{link}</p>
        <div className="flex gap-2">
          <Button className="flex-1" onClick={share}>{copied ? "Link copiado ✓" : "Compartilhar"}</Button>
          <a href={link} target="_blank" rel="noreferrer" className="flex-1"><Button variant="ghost" className="w-full">Ver página</Button></a>
        </div>
        <p className="text-xs text-mute">Cole no Instagram e no WhatsApp. O QR Code fixo para o espelho está em Ajustes.</p>
      </section>}
    </div>
  );
}
