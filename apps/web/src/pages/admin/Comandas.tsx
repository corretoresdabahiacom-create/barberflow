import { useCallback, useEffect, useMemo, useState } from "react";
import { formatBRL } from "@naregua/shared";
import { AlertTriangle, Check } from "lucide-react";
import { Badge, Button, Card, Notice, Select, Spinner, useAsync } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { fmtDateTime } from "../../lib/dates";
import { orgPath, useAdmin } from "./ctx";

interface Appt { id: string; professional_name: string; customer_name: string; starts_at: string; status: string; total_cents: number }
const DAY = 86400_000;

/** Comandas: atendimentos ainda abertos (pendente/confirmado) × fechados (concluído, faltou, cancelado). */
export function Comandas() {
  const { orgId, units, can } = useAdmin();
  const [unitId, setUnitId] = useState(units[0]?.id ?? "");
  const unit = units.find((u) => u.id === unitId) ?? units[0];
  const tz = unit?.timezone ?? "America/Sao_Paulo";
  const [list, setList] = useState<Appt[] | null>(null);
  const [tab, setTab] = useState<"open" | "closed">("open");
  const { busy, error, setError, run } = useAsync();
  const load = useCallback(async () => {
    if (!unit) return;
    const now = Date.now();
    const from = new Date(now - 30 * DAY).toISOString(), to = new Date(now + DAY).toISOString();
    try { setList((await api<{ appointments: Appt[] }>(orgPath(orgId, `/appointments?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&unitId=${unit.id}`), { auth: true })).appointments); }
    catch (e) { setList([]); setError(errMsg(e)); }
  }, [orgId, unit, setError]);
  useEffect(() => { void load(); }, [load]);

  const now = Date.now();
  const open = useMemo(() => (list ?? []).filter((a) => (a.status === "pending" || a.status === "confirmed") && Date.parse(a.starts_at) <= now).sort((a, b) => a.starts_at.localeCompare(b.starts_at)), [list, now]);
  const closed = useMemo(() => (list ?? []).filter((a) => a.status === "completed" || a.status === "no_show" || a.status === "cancelled").filter((a) => Date.parse(a.starts_at) > now - 7 * DAY).sort((a, b) => b.starts_at.localeCompare(a.starts_at)), [list, now]);
  const late = open.filter((a) => now - Date.parse(a.starts_at) > DAY).length;
  const act = (id: string, action: string, body: unknown = {}) => run(async () => { await api(orgPath(orgId, `/appointments/${id}/${action}`), { method: "POST", auth: true, body }); await load(); });
  const rows = tab === "open" ? open : closed;
  const write = can("agenda.write") || can("agenda.write_own");

  if (!unit) return <Notice>Nenhuma unidade disponível.</Notice>;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2"><h1 className="mr-auto text-2xl font-extrabold">Comandas</h1>
        {units.length > 1 && <Select aria-label="Unidade" value={unit.id} onChange={(e) => setUnitId(e.target.value)} className="max-w-44">{units.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</Select>}
      </div>
      {error && <Notice kind="error">{error}</Notice>}
      {late > 0 && <Notice kind="warn"><span className="inline-flex items-center gap-1.5"><AlertTriangle size={15} /><b>{late}</b> {late === 1 ? "comanda aberta há mais de 1 dia" : "comandas abertas há mais de 1 dia"}. Conclua, marque falta ou cancele para o faturamento ficar certo.</span></Notice>}
      <div className="grid grid-cols-2 gap-2 text-center">
        <button onClick={() => setTab("open")} aria-pressed={tab === "open"} className={`glass !rounded-2xl p-2 ${tab === "open" ? "!border-amber" : ""}`}><div className="text-2xl font-extrabold">{open.length}</div><div className="text-xs text-mute">Abertas</div></button>
        <button onClick={() => setTab("closed")} aria-pressed={tab === "closed"} className={`glass !rounded-2xl p-2 ${tab === "closed" ? "!border-amber" : ""}`}><div className="text-2xl font-extrabold">{closed.length}</div><div className="text-xs text-mute">Fechadas (7 dias)</div></button>
      </div>
      {list === null ? <Spinner /> : rows.length === 0 ? <Notice>{tab === "open" ? "Nenhuma comanda aberta. 👏" : "Nada fechado nos últimos 7 dias."}</Notice> : rows.map((a) => {
        const days = Math.floor((now - Date.parse(a.starts_at)) / DAY);
        return (
          <Card key={a.id} className="space-y-2 !rounded-3xl !p-3">
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1"><div className="truncate font-semibold">{a.customer_name}</div><div className="text-xs text-mute">{a.professional_name} · {fmtDateTime(a.starts_at, tz)} · {formatBRL(a.total_cents)}</div></div>
              <div className="text-right"><Badge status={a.status} />{tab === "open" && days >= 1 && <div className="mt-1 text-[0.7rem] text-bad">há {days} {days === 1 ? "dia" : "dias"}</div>}</div>
            </div>
            {tab === "open" && write && (
              <div className="flex flex-wrap gap-1.5">
                {a.status === "pending" && <Button disabled={busy} className="!min-h-9 !px-3" onClick={() => act(a.id, "confirm")}><Check size={14} className="mr-1 inline" />Confirmar</Button>}
                {a.status === "confirmed" && <Button disabled={busy} className="!min-h-9 !px-3" onClick={() => act(a.id, "complete")}><Check size={14} className="mr-1 inline" />Concluir</Button>}
                {a.status === "confirmed" && <Button variant="ghost" disabled={busy} className="!min-h-9 !px-3" onClick={() => act(a.id, "no-show")}>Faltou</Button>}
                <Button variant="danger" disabled={busy} className="!min-h-9 !px-3" onClick={() => confirm("Cancelar este agendamento?") && act(a.id, "cancel", {})}>Cancelar</Button>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
