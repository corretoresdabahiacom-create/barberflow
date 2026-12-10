import { useCallback, useEffect, useState } from "react";
import { formatBRL } from "@naregua/shared";
import { Link } from "react-router-dom";
import { AlertTriangle, MessageCircle, TrendingDown, TrendingUp } from "lucide-react";
import { Notice, Spinner } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { fmtTime } from "../../lib/dates";
import { waLink } from "../../lib/share";
import { orgPath, useAdmin } from "./ctx";

interface Ind {
  generatedAt: string; timezone: string; revenueCents: number; revenuePrevCents: number; completed: number; avgTicketCents: number; avgTicketPrevCents: number;
  retentionPct: number | null; frequency: number | null; activeCustomers90: number; staleOpen: number;
  daily: { date: string; cents: number }[];
  byProfessional: { professionalId: string; name: string; completed: number; revenueCents: number; sharePct: number }[];
  topCustomers: { customerId: string; name: string; visits: number; spentCents: number }[];
  atRisk: { customerId: string; name: string; phone: string | null; visits: number; daysSince: number; usualEveryDays: number; lastVisit: string }[];
}

function Delta({ now, prev }: { now: number; prev: number }) {
  if (!prev) return <span className="text-xs text-mute">sem base anterior</span>;
  const pct = Math.round(((now - prev) / prev) * 100);
  const up = pct >= 0;
  return <span className={`inline-flex items-center gap-1 text-xs ${up ? "text-ok" : "text-bad"}`}>{up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}{up ? "+" : ""}{pct}% vs 30 dias anteriores</span>;
}

function Kpi({ label, value, sub }: { label: string; value: string; sub: React.ReactNode }) {
  return <div className="glass !rounded-2xl p-3"><div className="text-[0.65rem] font-semibold uppercase tracking-wider text-mute">{label}</div><div className="mt-0.5 text-2xl font-extrabold leading-tight">{value}</div><div className="mt-0.5">{sub}</div></div>;
}

export function Indicators() {
  const { orgId } = useAdmin();
  const [d, setD] = useState<Ind | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const load = useCallback(() => api<Ind>(orgPath(orgId, "/indicators"), { auth: true }).then((r) => { setD(r); setErr(null); }).catch((e) => setErr(errMsg(e))), [orgId]);
  useEffect(() => { void load(); const t = setInterval(() => { if (!document.hidden) void load(); }, 30_000); return () => clearInterval(t); }, [load]);
  if (!d) return err ? <Notice kind="error">{err}</Notice> : <Spinner />;
  const max = Math.max(1, ...d.daily.map((x) => x.cents));
  const W = 320, H = 120, bw = W / d.daily.length;
  return (
    <div className="space-y-4">
      <div><h1 className="text-2xl font-extrabold">Indicadores</h1><p className="text-sm text-mute">Tempo real, últimos 30 dias · atualizado às {fmtTime(d.generatedAt, d.timezone)}</p></div>
      {err && <Notice kind="error">{err}</Notice>}

      <div className="grid grid-cols-2 gap-2">
        <Kpi label="Faturamento" value={formatBRL(d.revenueCents)} sub={<Delta now={d.revenueCents} prev={d.revenuePrevCents} />} />
        <Kpi label="Ticket médio" value={formatBRL(d.avgTicketCents)} sub={<Delta now={d.avgTicketCents} prev={d.avgTicketPrevCents} />} />
        <Kpi label="Retenção" value={d.retentionPct === null ? "–" : `${d.retentionPct}%`} sub={<span className="text-xs text-mute">voltaram dos que vieram antes</span>} />
        <Kpi label="Frequência" value={d.frequency === null ? "–" : `${String(d.frequency).replace(".", ",")}x`} sub={<span className="text-xs text-mute">visitas por cliente em 90 dias</span>} />
      </div>

      {d.staleOpen > 0 && (
        <Notice kind="warn"><span className="inline-flex items-center gap-1.5"><AlertTriangle size={15} /><b>{d.staleOpen}</b> {d.staleOpen === 1 ? "atendimento aberto há mais de 1 dia" : "atendimentos abertos há mais de 1 dia"} sem concluir ou cancelar — é por aqui que o dinheiro vaza. <Link to="/app/comandas" className="underline">Fechar comandas</Link></span></Notice>
      )}

      <section className="glass p-4">
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-mute">Faturamento por dia (14 dias)</h2>
        <svg viewBox={`0 0 ${W} ${H + 18}`} className="w-full" role="img" aria-label="Faturamento diário">
          {d.daily.map((x, i) => { const h = Math.round((x.cents / max) * H); return (
            <g key={x.date}>
              <rect x={i * bw + 3} y={H - h} width={bw - 6} height={Math.max(h, 2)} rx={4} fill={x.cents ? "var(--a2)" : "rgba(255,255,255,0.12)"}><title>{`${x.date.slice(8)}/${x.date.slice(5, 7)}: ${formatBRL(x.cents)}`}</title></rect>
              {i % 2 === 0 && <text x={i * bw + bw / 2} y={H + 13} textAnchor="middle" fontSize="8" fill="#c9bfb1">{x.date.slice(8)}</text>}
            </g>); })}
        </svg>
      </section>

      <section className="glass space-y-3 p-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-mute">Produtividade por profissional</h2>
        {d.byProfessional.length === 0 ? <p className="text-sm text-mute">Sem atendimentos concluídos no período.</p> : d.byProfessional.map((p) => (
          <div key={p.professionalId} className="space-y-1">
            <div className="flex items-baseline justify-between text-sm"><span className="font-medium">{p.name}</span><span className="tabular-nums text-mute">{p.completed} atend. · {formatBRL(p.revenueCents)}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[var(--a1)] to-[var(--a3)]" style={{ width: `${Math.max(4, p.sharePct)}%` }} /></div>
          </div>
        ))}
      </section>

      <section className="glass p-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-mute">Clientes sumindo</h2>
        <p className="mb-2 text-xs text-mute">Clientes habituais que passaram do ritmo normal. Chame antes de perder.</p>
        {d.atRisk.length === 0 ? <p className="text-sm text-mute">Ninguém sumindo agora. 👏</p> : (
          <ul className="divide-y divide-white/10">
            {d.atRisk.map((c) => { const link = waLink(c.phone, `Olá, ${c.name.split(" ")[0]}! Faz um tempinho que você não passa por aqui. Quer marcar um horário?`); return (
              <li key={c.customerId} className="flex items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{c.name}</div><div className="text-xs text-mute">{c.daysSince} dias sem vir · costuma vir a cada ~{c.usualEveryDays} dias · {c.visits} visitas</div></div>
                {link && <a href={link} target="_blank" rel="noreferrer" aria-label={`Chamar ${c.name} no WhatsApp`} className="chip"><MessageCircle size={14} />Chamar</a>}
              </li>); })}
          </ul>
        )}
      </section>

      <section className="glass p-4">
        <h2 className="mb-1 text-xs font-semibold uppercase tracking-wider text-mute">Clientes que mais compram (180 dias)</h2>
        <ol className="divide-y divide-white/10">
          {d.topCustomers.map((c, i) => <li key={c.customerId} className="flex items-center gap-3 py-2 text-sm"><span className="w-5 text-mute">{i + 1}</span><span className="min-w-0 flex-1 truncate">{c.name}</span><span className="text-xs text-mute">{c.visits}x</span><span className="tabular-nums font-semibold">{formatBRL(c.spentCents)}</span></li>)}
          {d.topCustomers.length === 0 && <li className="py-2 text-sm text-mute">Sem dados ainda.</li>}
        </ol>
      </section>
    </div>
  );
}
