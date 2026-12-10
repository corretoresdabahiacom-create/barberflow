import { useCallback, useEffect, useMemo, useState } from "react";
import { formatBRL } from "@naregua/shared";
import { Banknote, CalendarClock, CalendarDays, Check, Columns3, List, MessageCircle, Plus, Users } from "lucide-react";
import { Avatar, Ico } from "../../components/Ico";
import { Modal } from "../../components/Modal";
import { SlotPicker } from "../../components/SlotPicker";
import { waLink } from "../../lib/share";
import { Badge, Button, Card, Field, Input, Notice, Select, Spinner, Textarea, useAsync } from "../../components/ui";
import { api, errMsg, newIdemKey } from "../../lib/api";
import { addDaysStr, dayRangeUtc, fmtDateTime, fmtTime, todayIn } from "../../lib/dates";
import { orgPath, useAdmin } from "./ctx";

interface Appt { id: string; customer_id?: string; unit_id: string; professional_id: string; professional_name: string; customer_name: string; customer_phone: string | null; starts_at: string; ends_at: string; status: string; source: string; total_cents: number; duration_min: number }

interface Pro { id: string; name: string; status: string; unitIds: string[] }
interface Svc { id: string; name: string; price_cents: number; duration_min: number; status: string }

const TEMPLATES: [string, (n: string, when: string, shop: string) => string][] = [
  ["Confirmar", (n, w, s) => `Olá, ${n}! Seu horário na ${s} está confirmado para ${w}. Até lá! ✂️`],
  ["Lembrete", (n, w, s) => `Oi, ${n}! Lembrando do seu horário na ${s}: ${w}. Se precisar remarcar, é só avisar.`],
  ["Atraso", (n, _w, s) => `Oi, ${n}! Aqui é da ${s}. Estamos com um pequeno atraso, em instantes te atendemos. Obrigado pela compreensão!`],
  ["Pós-atendimento", (n, _w, s) => `Valeu pela visita, ${n}! Esperamos que tenha curtido o resultado. Quer já deixar o próximo horário marcado na ${s}?`],
];

export function Agenda() {
  const { orgId, orgName, units, can } = useAdmin();
  const [unitId, setUnitId] = useState(units[0]?.id ?? "");
  const unit = units.find((u) => u.id === unitId) ?? units[0];
  const tz = unit?.timezone ?? "America/Sao_Paulo";
  const [date, setDate] = useState(todayIn(tz));
  const [list, setList] = useState<Appt[] | null>(null);
  const [pros, setPros] = useState<Pro[]>([]);
  const [filter, setFilter] = useState("");
  const [club, setClub] = useState<"" | "with" | "without">("");
  const [clubIds, setClubIds] = useState<Set<string> | null>(null);
  const [view, setView] = useState<"lista" | "equipe">("equipe");
  const [showNew, setShowNew] = useState(false);
  const [payFor, setPayFor] = useState<Appt | null>(null);
  const [moveFor, setMoveFor] = useState<Appt | null>(null);
  const [msgFor, setMsgFor] = useState<Appt | null>(null);
  const { busy, error, run, setError } = useAsync();

  const load = useCallback(async () => {
    if (!unit) return;
    setList(null);
    const { from, to } = dayRangeUtc(date, tz);
    try {
      const r = await api<{ appointments: Appt[] }>(orgPath(orgId, `/appointments?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&unitId=${unit.id}`), { auth: true });
      setList(r.appointments);
    } catch (e) { setList([]); setError(errMsg(e)); }
  }, [orgId, unit, date, tz, setError]);
  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    if (!can("catalog.read")) return;
    api<{ professionals: Pro[] }>(orgPath(orgId, "/professionals"), { auth: true }).then((r) => setPros(r.professionals.filter((p) => p.status === "active" && (!unit || p.unitIds.includes(unit.id))))).catch(() => setPros([]));
  }, [orgId, unit, can]);

  useEffect(() => { api<{ customerIds: string[] }>(orgPath(orgId, "/club/active-customers"), { auth: true }).then((r) => setClubIds(new Set(r.customerIds))).catch(() => setClubIds(null)); }, [orgId]);
  const act = (id: string, action: string, body: unknown = {}) => run(async () => { await api(orgPath(orgId, `/appointments/${id}/${action}`), { method: "POST", body, auth: true }); await load(); });
  const day = useMemo(() => new Date(`${date}T12:00:00Z`).toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long", timeZone: "UTC" }), [date]);
  const live = (list ?? []).filter((a) => a.status !== "cancelled");
  const shown = (list ?? []).filter((a) => (!filter || a.professional_id === filter) && (!club || !clubIds || (club === "with") === clubIds.has(a.customer_id ?? "")));
  const cols = useMemo(() => {
    const m = new Map<string, { id: string; name: string; items: Appt[] }>();
    for (const p of pros) if (!filter || p.id === filter) m.set(p.id, { id: p.id, name: p.name, items: [] });
    for (const a of shown) { if (!m.has(a.professional_id)) m.set(a.professional_id, { id: a.professional_id, name: a.professional_name, items: [] }); m.get(a.professional_id)!.items.push(a); }
    return [...m.values()];
  }, [pros, shown, filter]);
  const statusEdge: Record<string, string> = { pending: "#f2b134", confirmed: "#5b9bff", completed: "#6fcf97", cancelled: "#8b93a1", no_show: "#ef7b6b" };
  const money = live.filter((a) => a.status !== "no_show").reduce((t, a) => t + a.total_cents, 0);
  const strip = Array.from({ length: 7 }, (_, i) => addDaysStr(date, i - 1));

  const card = (a: Appt, showPro: boolean) => {
    return (
      <Card key={a.id} className={`space-y-2 !rounded-3xl !p-3 ${a.status === "cancelled" ? "opacity-55" : ""}`} style={{ borderLeft: `4px solid ${statusEdge[a.status] ?? "transparent"}` }}>
        <div className="flex items-center gap-3">
          <Avatar name={a.customer_name} size={40} />
          <div className="min-w-0 flex-1"><div className="truncate font-semibold">{a.customer_name}</div><div className="text-xs text-mute">{showPro ? `${a.professional_name} · ` : ""}{formatBRL(a.total_cents)} · {a.source === "public" ? "link" : a.source === "portal" ? "app" : "painel"}</div></div>
          <div className="text-right"><div className="font-bold tabular-nums">{fmtTime(a.starts_at, tz)}</div><Badge status={a.status} /></div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {a.status === "pending" && <Button disabled={busy} className="!min-h-9 !px-3" onClick={() => act(a.id, "confirm")}><Check size={14} className="mr-1 inline" />Confirmar</Button>}
          {a.status === "confirmed" && <Button disabled={busy} className="!min-h-9 !px-3" onClick={() => act(a.id, "complete")}><Check size={14} className="mr-1 inline" />Concluir</Button>}
          {(a.status === "confirmed" || a.status === "completed") && can("payment.create") && <Button variant="ghost" className="!min-h-9 !px-3" onClick={() => setPayFor(a)}><Banknote size={14} className="mr-1 inline" />Receber</Button>}
          {(a.status === "pending" || a.status === "confirmed") && can("agenda.write") && <Button variant="ghost" className="!min-h-9 !px-3" onClick={() => setMoveFor(a)}><CalendarClock size={14} className="mr-1 inline" />Remarcar</Button>}
          {a.customer_phone && <Button variant="ghost" className="!min-h-9 !px-3" onClick={() => setMsgFor(a)}><MessageCircle size={14} className="mr-1 inline" />Mensagem</Button>}
          {a.status === "confirmed" && <Button variant="ghost" className="!min-h-9 !px-3" disabled={busy} onClick={() => act(a.id, "no-show")}>Faltou</Button>}
          {(a.status === "pending" || a.status === "confirmed") && <Button variant="danger" className="!min-h-9 !px-3" disabled={busy} onClick={() => confirm("Cancelar este agendamento?") && act(a.id, "cancel", {})}>Cancelar</Button>}
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-extrabold first-letter:uppercase">{day}</h1>
        {units.length > 1 && <Select aria-label="Unidade" value={unit?.id} onChange={(e) => setUnitId(e.target.value)} className="max-w-44">{units.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</Select>}
        {can("agenda.write") && <Button onClick={() => setShowNew(true)}><Plus size={16} className="mr-1 inline" />Novo</Button>}
      </div>

      <div className="hscroll" role="group" aria-label="Dias">
        {date !== todayIn(tz) && <button className="dayc" onClick={() => setDate(todayIn(tz))}><span className="text-[0.68rem] uppercase opacity-75">voltar</span><span className="font-bold">Hoje</span></button>}
        {strip.map((d) => { const dt = new Date(`${d}T12:00:00Z`); return (
          <button key={d} className="dayc" aria-pressed={d === date} onClick={() => setDate(d)}>
            <span className="text-[0.68rem] uppercase opacity-75">{dt.toLocaleDateString("pt-BR", { weekday: "short", timeZone: "UTC" }).replace(".", "")}</span><span className="text-xl font-bold leading-none">{dt.getUTCDate()}</span>
          </button>); })}
        <Input type="date" aria-label="Data" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} className="!w-40 flex-none" />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Stat icon={CalendarDays} tone="blue" label="Agendados" value={String(live.length)} />
        <Stat icon={Banknote} tone="green" label="Previsto" value={formatBRL(money)} />
        <Stat icon={Users} tone="violet" label="Barbeiros" value={String(cols.filter((c) => c.items.some((i) => i.status !== "cancelled")).length)} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="hscroll flex-1">
          <button className={`chip ${!filter ? "!border-amber !bg-amber/20 !text-amber" : ""}`} onClick={() => setFilter("")}>Todos</button>
          {(pros.length ? pros.map((p) => [p.id, p.name] as const) : [...new Map((list ?? []).map((a) => [a.professional_id, a.professional_name])).entries()]).map(([id, n]) => (
            <button key={id} className={`chip ${filter === id ? "!border-amber !bg-amber/20 !text-amber" : ""}`} onClick={() => setFilter(filter === id ? "" : id)}>{n}<span className="opacity-60">· {live.filter((a) => a.professional_id === id).length}</span></button>
          ))}
        </div>
        {clubIds && clubIds.size > 0 && (
          <select aria-label="Clube" value={club} onChange={(e) => setClub(e.target.value as typeof club)} className="min-h-9 rounded-full border border-white/15 bg-white/10 px-3 text-xs">
            <option value="">Clube: todos</option><option value="with">Com clube</option><option value="without">Sem clube</option>
          </select>
        )}
        <div className="flex gap-1" role="group" aria-label="Modo de exibição">
          <button className={`pill grid size-10 place-items-center ${view === "equipe" ? "pill-on" : ""}`} aria-label="Por barbeiro" aria-pressed={view === "equipe"} onClick={() => setView("equipe")}><Columns3 size={17} /></button>
          <button className={`pill grid size-10 place-items-center ${view === "lista" ? "pill-on" : ""}`} aria-label="Lista" aria-pressed={view === "lista"} onClick={() => setView("lista")}><List size={17} /></button>
        </div>
      </div>

      {error && <Notice kind="error">{error}</Notice>}
      {list === null ? <Spinner /> : shown.length === 0 && cols.every((c) => c.items.length === 0) && view === "lista" ? <Notice>Nenhum agendamento neste dia.</Notice> : view === "lista" ? (
        <ul className="space-y-2">{shown.map((a) => <li key={a.id}>{card(a, true)}</li>)}</ul>
      ) : (
        <div className="hscroll !items-start lg:grid lg:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))] lg:overflow-visible">
          {cols.length === 0 && <Notice>Nenhum barbeiro ou agendamento neste dia.</Notice>}
          {cols.map((c) => (
            <section key={c.id} className="w-[19rem] space-y-2 lg:w-auto" aria-label={`Agenda de ${c.name}`}>
              <div className="glass flex items-center gap-2 !rounded-2xl !p-2.5"><Avatar name={c.name} size={34} /><div className="min-w-0 flex-1"><div className="truncate text-sm font-bold">{c.name}</div><div className="text-xs text-mute">{c.items.filter((i) => i.status !== "cancelled").length} horário(s) · {formatBRL(c.items.filter((i) => !["cancelled", "no_show"].includes(i.status)).reduce((t, i) => t + i.total_cents, 0))}</div></div></div>
              {c.items.length === 0 ? <p className="rounded-2xl border border-dashed border-white/15 p-4 text-center text-xs text-mute">Agenda livre</p> : c.items.map((a) => card(a, false))}
            </section>
          ))}
        </div>
      )}

      {showNew && unit && <NewAppointment unitId={unit.id} tz={tz} date={date} onClose={() => setShowNew(false)} onDone={() => { setShowNew(false); void load(); }} />}
      {payFor && <Pay appt={payFor} onClose={() => setPayFor(null)} onDone={() => { setPayFor(null); void load(); }} />}
      {moveFor && unit && <Move appt={moveFor} unitSlug={unit.slug} tz={tz} pros={pros} onClose={() => setMoveFor(null)} onDone={() => { setMoveFor(null); void load(); }} />}
      {msgFor && <Msg appt={msgFor} tz={tz} shop={orgName} onClose={() => setMsgFor(null)} />}
    </div>
  );
}

function Stat({ icon, tone, label, value }: { icon: typeof Users; tone: "blue" | "green" | "violet"; label: string; value: string }) {
  return <div className="glass flex min-w-0 items-center gap-1.5 !rounded-2xl !p-2"><Ico icon={icon} tone={tone} size={30} /><div className="min-w-0 flex-1"><div className="whitespace-nowrap text-[0.95rem] font-bold leading-tight">{value}</div><div className="whitespace-nowrap text-[0.65rem] leading-tight text-mute">{label}</div></div></div>;
}

/** Mensagem rápida ao cliente por WhatsApp (modelos editáveis; o app só abre o WhatsApp, não envia por conta própria). */
function Msg({ appt, tz, shop, onClose }: { appt: Appt; tz: string; shop: string; onClose: () => void }) {
  const first = appt.customer_name.split(" ")[0] ?? "";
  const when = fmtDateTime(appt.starts_at, tz);
  const [text, setText] = useState(TEMPLATES[0]![1](first, when, shop));
  const link = waLink(appt.customer_phone, text);
  return (
    <Modal title={`Mensagem para ${first}`} onClose={onClose}>
      <div className="hscroll">{TEMPLATES.map(([n, f]) => <button key={n} className="chip" onClick={() => setText(f(first, when, shop))}>{n}</button>)}</div>
      <Textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} aria-label="Mensagem" />
      {link ? <a href={link} target="_blank" rel="noreferrer"><Button className="w-full"><MessageCircle size={16} className="mr-1 inline" />Abrir no WhatsApp</Button></a> : <Notice kind="warn">Telefone inválido para WhatsApp.</Notice>}
      <p className="text-xs text-mute">O WhatsApp abre com o texto pronto; você confirma o envio. Para conversar dentro do app, use a aba Conversas.</p>
    </Modal>
  );
}

function Move({ appt, unitSlug, tz, pros, onClose, onDone }: { appt: Appt; unitSlug: string; tz: string; pros: Pro[]; onClose: () => void; onDone: () => void }) {
  const { orgId, can } = useAdmin();
  const [ids, setIds] = useState<string[] | null>(null);
  const [proId, setProId] = useState(appt.professional_id);
  const [slot, setSlot] = useState("");
  const { busy, error, run, setError } = useAsync();
  useEffect(() => {
    api<{ items: { service_id: string }[] }>(orgPath(orgId, `/appointments/${appt.id}`), { auth: true }).then((r) => setIds(r.items.map((i) => i.service_id))).catch((e) => { setIds([]); setError(errMsg(e)); });
  }, [orgId, appt.id, setError]);
  return (
    <Modal title={`Remarcar — ${appt.customer_name}`} onClose={onClose}>
      <p className="text-sm text-mute">Atual: {fmtDateTime(appt.starts_at, tz)} com {appt.professional_name}. O cliente é avisado da mudança.</p>
      {can("agenda.write") && pros.length > 1 && <Field label="Profissional"><Select value={proId} onChange={(e) => { setProId(e.target.value); setSlot(""); }}>{pros.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</Select></Field>}
      {ids === null ? <Spinner /> : ids.length === 0 ? null : <SlotPicker slug={unitSlug} professionalId={proId} serviceIds={ids} tz={tz} maxDaysAhead={60} value={slot} onChange={setSlot} />}
      {error && <Notice kind="error">{error}</Notice>}
      <Button className="w-full" disabled={!slot || busy} onClick={async () => { const r = await run(() => api(orgPath(orgId, `/appointments/${appt.id}/reschedule`), { method: "POST", auth: true, body: { startsAt: slot, ...(proId !== appt.professional_id ? { professionalId: proId } : {}) } })); if (r) onDone(); }}>{slot ? `Remarcar para ${fmtDateTime(slot, tz)}` : "Escolha o novo horário"}</Button>
    </Modal>
  );
}

function Pay({ appt, onClose, onDone }: { appt: Appt; onClose: () => void; onDone: () => void }) {
  const { orgId } = useAdmin();
  const [key] = useState(newIdemKey); // chave estável por abertura: reenvio não duplica o recebimento
  const [method, setMethod] = useState("pix");
  const [paid, setPaid] = useState<number | null>(null);
  const [amount, setAmount] = useState("");
  const { busy, error, run } = useAsync();
  useEffect(() => {
    api<{ payments: { amount_cents: number }[] }>(orgPath(orgId, `/appointments/${appt.id}/payments`), { auth: true }).then((r) => {
      const p = r.payments.reduce((a, x) => a + x.amount_cents, 0);
      setPaid(p);
      setAmount(((appt.total_cents - p) / 100).toFixed(2).replace(".", ","));
    }).catch(() => setPaid(0));
  }, [orgId, appt]);
  const cents = Math.round(parseFloat(amount.replace(",", ".")) * 100);
  return (
    <Modal title={`Receber — ${appt.customer_name}`} onClose={onClose}>
      {paid === null ? <Spinner /> : <>
        <p className="text-sm text-mute">Total {formatBRL(appt.total_cents)} · já recebido {formatBRL(paid)}</p>
        <Field label="Forma"><Select value={method} onChange={(e) => setMethod(e.target.value)}><option value="pix">Pix</option><option value="cash">Dinheiro</option><option value="debit">Débito</option><option value="credit">Crédito</option><option value="other">Outro</option></Select></Field>
        <Field label="Valor (R$)" hint="Registro manual: não confirma o pagamento junto ao banco."><Input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" /></Field>
        {error && <Notice kind="error">{error}</Notice>}
        <Button className="w-full" disabled={busy || !(cents > 0)} onClick={async () => { const r = await run(() => api(orgPath(orgId, `/appointments/${appt.id}/payments`), { method: "POST", auth: true, body: { method, amountCents: cents }, headers: { "Idempotency-Key": key } })); if (r) onDone(); }}>Registrar recebimento</Button>
      </>}
    </Modal>
  );
}

function NewAppointment({ unitId, tz, date, onClose, onDone }: { unitId: string; tz: string; date: string; onClose: () => void; onDone: () => void }) {
  const { orgId, units } = useAdmin();
  const slug = units.find((u) => u.id === unitId)?.slug ?? "";
  const [pros, setPros] = useState<Pro[]>([]);
  const [svcs, setSvcs] = useState<Svc[]>([]);
  const [proId, setProId] = useState("");
  const [svcId, setSvcId] = useState("");
  const [d, setD] = useState(date);
  const [slots, setSlots] = useState<string[] | null>(null);
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const { busy, error, run, setError } = useAsync();

  useEffect(() => {
    void Promise.all([
      api<{ professionals: Pro[] }>(orgPath(orgId, "/professionals"), { auth: true }),
      api<{ services: Svc[] }>(orgPath(orgId, "/services"), { auth: true }),
    ]).then(([p, s]) => { setPros(p.professionals.filter((x) => x.status === "active" && x.unitIds.includes(unitId))); setSvcs(s.services.filter((x) => x.status === "active")); }).catch((e) => setError(errMsg(e)));
  }, [orgId, unitId, setError]);

  useEffect(() => {
    setSlot(""); setSlots(null);
    if (!proId || !svcId) return;
    api<{ slots: string[] }>(`/public/units/${slug}/availability?professionalId=${proId}&serviceIds=${svcId}&date=${d}`).then((r) => setSlots(r.slots)).catch(() => setSlots([]));
  }, [proId, svcId, d, slug]);

  return (
    <Modal title="Novo agendamento" onClose={onClose}>
      <Field label="Profissional"><Select value={proId} onChange={(e) => setProId(e.target.value)}><option value="">Escolha…</option>{pros.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</Select></Field>
      <Field label="Serviço"><Select value={svcId} onChange={(e) => setSvcId(e.target.value)}><option value="">Escolha…</option>{svcs.map((s) => <option key={s.id} value={s.id}>{s.name} — {formatBRL(s.price_cents)}</option>)}</Select></Field>
      <Field label="Dia"><Input type="date" value={d} onChange={(e) => setD(e.target.value)} /></Field>
      {proId && svcId && (slots === null ? <Spinner /> : slots.length === 0 ? <Notice>Sem horários livres neste dia.</Notice> : (
        <div className="grid grid-cols-4 gap-2">{slots.map((s) => <button key={s} onClick={() => setSlot(s)} className={`min-h-11 rounded-lg border text-sm ${slot === s ? "border-amber bg-amber font-semibold text-ink" : "border-line bg-panel"}`}>{fmtTime(s, tz)}</button>)}</div>
      ))}
      <Field label="Cliente"><Input value={name} onChange={(e) => setName(e.target.value)} /></Field>
      <Field label="Telefone"><Input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" /></Field>
      {error && <Notice kind="error">{error}</Notice>}
      <Button className="w-full" disabled={busy || !slot || name.trim().length < 2 || phone.replace(/\D/g, "").length < 10}
        onClick={async () => { const r = await run(() => api(orgPath(orgId, "/appointments"), { method: "POST", auth: true, body: { unitId, professionalId: proId, serviceIds: [svcId], startsAt: slot, customer: { name, phone } } })); if (r) onDone(); }}>Agendar</Button>
    </Modal>
  );
}
