import { useCallback, useEffect, useMemo, useState } from "react";
import { formatBRL } from "@naregua/shared";
import { Crown, MessageCircle, Plus } from "lucide-react";
import { Modal } from "../../components/Modal";
import { Button, Card, Field, Input, Notice, Select, Spinner, Textarea, useAsync } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { waLink } from "../../lib/share";
import { orgPath, useAdmin } from "./ctx";

interface Plan { id: string; name: string; price_cents: number; period_days: number; benefits: string | null; status: string; members: number }
interface Charge { id: string; amount_cents: number; due_date: string; paid_at: string | null; method: string | null; customer_name: string; customer_phone: string | null; plan_name: string; status: "paid" | "overdue" | "pending" }
interface Member { id: string; status: string; customer_id: string; customer_name: string; plan_name: string; charge_status: string; due_date: string | null }
interface Cust { id: string; name: string; phone: string | null }

const LABEL = { paid: "Pago", overdue: "Vencido", pending: "Pendente" } as const;
const TONE = { paid: "bg-ok/20 text-ok", overdue: "bg-bad/20 text-bad", pending: "bg-amber/20 text-amber" } as const;
const brDate = (d: string) => `${d.slice(8)}/${d.slice(5, 7)}/${d.slice(0, 4)}`;
const METHODS: [string, string][] = [["pix", "Pix"], ["cash", "Dinheiro"], ["debit", "Débito"], ["credit", "Crédito"], ["other", "Outro"]];

export function Club() {
  const { orgId, orgName } = useAdmin();
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [charges, setCharges] = useState<Charge[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [filter, setFilter] = useState<"all" | "pending" | "overdue" | "paid">("all");
  const [modal, setModal] = useState<"plan" | "member" | null>(null);
  const [pay, setPay] = useState<Charge | null>(null);
  const { busy, error, setError, run } = useAsync();
  const load = useCallback(async () => {
    try {
      const [p, c, m] = await Promise.all([
        api<{ plans: Plan[] }>(orgPath(orgId, "/club/plans"), { auth: true }),
        api<{ charges: Charge[] }>(orgPath(orgId, "/club/charges"), { auth: true }),
        api<{ members: Member[] }>(orgPath(orgId, "/club/members"), { auth: true }),
      ]);
      setPlans(p.plans); setCharges(c.charges); setMembers(m.members);
    } catch (e) { setError(errMsg(e)); setPlans((x) => x ?? []); }
  }, [orgId, setError]);
  useEffect(() => { void load(); }, [load]);
  const shown = useMemo(() => charges.filter((c) => filter === "all" || c.status === filter), [charges, filter]);
  const count = (s: Charge["status"]) => charges.filter((c) => c.status === s).length;
  if (!plans) return <Spinner />;
  const active = members.filter((m) => m.status === "active");
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2"><div className="mr-auto"><h1 className="text-2xl font-extrabold">Clube de assinaturas</h1><p className="text-sm text-mute">Mensalidade fixa, cobrança sua (Pix/dinheiro) e controle de quem está em dia.</p></div><Button onClick={() => setModal("plan")}><Plus size={16} className="mr-1 inline" />Plano</Button></div>
      {error && <Notice kind="error">{error}</Notice>}

      <div className="grid grid-cols-3 gap-2 text-center">
        {(["pending", "overdue", "paid"] as const).map((s) => <button key={s} onClick={() => setFilter(filter === s ? "all" : s)} aria-pressed={filter === s} className={`glass !rounded-2xl p-2 ${filter === s ? "!border-amber" : ""}`}><div className="text-2xl font-extrabold">{count(s)}</div><div className="text-xs text-mute">{LABEL[s]}s</div></button>)}
      </div>

      <Card className="space-y-2">
        <div className="flex items-center justify-between"><h2 className="font-semibold">Planos</h2><span className="text-xs text-mute">{active.length} assinantes ativos</span></div>
        {plans.length === 0 ? <Notice>Crie o primeiro plano, por exemplo “Clube Corte+Barba — R$ 99/mês”.</Notice> : plans.map((p) => (
          <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-white/5 p-3">
            <Crown size={20} className="text-amber" />
            <div className="min-w-0 flex-1"><div className="font-medium">{p.name}{p.status === "archived" && " (arquivado)"}</div><div className="text-xs text-mute">{formatBRL(p.price_cents)} a cada {p.period_days} dias · {p.members} assinantes{p.benefits ? ` · ${p.benefits}` : ""}</div></div>
            {p.status === "active" && <button className="chip" onClick={async () => { await run(() => api(orgPath(orgId, `/club/plans/${p.id}`), { method: "PATCH", auth: true, body: { status: "archived" } })); await load(); }}>Arquivar</button>}
          </div>
        ))}
        {plans.some((p) => p.status === "active") && <Button variant="ghost" className="w-full" onClick={() => setModal("member")}><Plus size={16} className="mr-1 inline" />Adicionar assinante</Button>}
      </Card>

      <Card className="space-y-1">
        <h2 className="font-semibold">Pagamentos</h2>
        {shown.length === 0 ? <p className="py-2 text-sm text-mute">Nada por aqui.</p> : (
          <ul className="divide-y divide-white/10">
            {shown.map((c) => { const link = waLink(c.customer_phone, `Olá, ${c.customer_name.split(" ")[0]}! Passando para lembrar da mensalidade do clube da ${orgName} (${formatBRL(c.amount_cents)}, vencimento ${brDate(c.due_date)}). Pode pagar por Pix ou na barbearia. Obrigado!`); return (
              <li key={c.id} className="flex items-center gap-2 py-2.5">
                <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{c.customer_name}</div><div className="text-xs text-mute">{c.plan_name} · vence {brDate(c.due_date)} · {formatBRL(c.amount_cents)}</div></div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${TONE[c.status]}`}>{LABEL[c.status]}</span>
                {c.status !== "paid" && <>
                  {link && <a href={link} target="_blank" rel="noreferrer" aria-label="Cobrar por WhatsApp" className="chip"><MessageCircle size={14} /></a>}
                  <button className="chip" onClick={() => setPay(c)}>Pagar</button>
                </>}
              </li>); })}
          </ul>
        )}
      </Card>

      {members.some((m) => m.status !== "cancelled") && (
        <Card className="space-y-1">
          <h2 className="font-semibold">Assinantes</h2>
          <ul className="divide-y divide-white/10">{members.filter((m) => m.status !== "cancelled").map((m) => (
            <li key={m.id} className="flex items-center gap-2 py-2 text-sm"><span className="min-w-0 flex-1 truncate">{m.customer_name} <span className="text-xs text-mute">· {m.plan_name}</span></span>
              <button className="chip" onClick={async () => { await run(() => api(orgPath(orgId, `/club/members/${m.id}`), { method: "PATCH", auth: true, body: { status: m.status === "active" ? "paused" : "active" } })); await load(); }}>{m.status === "active" ? "Pausar" : "Reativar"}</button>
              <button className="chip" onClick={async () => { if (confirm(`Cancelar a assinatura de ${m.customer_name}?`)) { await run(() => api(orgPath(orgId, `/club/members/${m.id}`), { method: "PATCH", auth: true, body: { status: "cancelled" } })); await load(); } }}>Cancelar</button>
            </li>))}</ul>
        </Card>
      )}

      {modal === "plan" && <PlanModal busy={busy} onClose={() => setModal(null)} onSave={async (b) => { if (await run(() => api(orgPath(orgId, "/club/plans"), { method: "POST", auth: true, body: b }))) { setModal(null); await load(); } }} />}
      {modal === "member" && <MemberModal orgId={orgId} plans={plans.filter((p) => p.status === "active")} busy={busy} onClose={() => setModal(null)} onSave={async (b) => { if (await run(() => api(orgPath(orgId, "/club/members"), { method: "POST", auth: true, body: b }))) { setModal(null); await load(); } }} />}
      {pay && (
        <Modal title={`Receber de ${pay.customer_name}`} onClose={() => setPay(null)}>
          <p className="text-sm text-mute">{formatBRL(pay.amount_cents)} · vencimento {brDate(pay.due_date)}. Ao confirmar, a próxima mensalidade é gerada.</p>
          <div className="grid grid-cols-2 gap-2">{METHODS.map(([k, l]) => <Button key={k} variant="ghost" disabled={busy} onClick={async () => { if (await run(() => api(orgPath(orgId, `/club/charges/${pay.id}/pay`), { method: "POST", auth: true, body: { method: k } }))) { setPay(null); await load(); } }}>{l}</Button>)}</div>
        </Modal>
      )}
    </div>
  );
}

function PlanModal({ busy, onClose, onSave }: { busy: boolean; onClose: () => void; onSave: (b: { name: string; priceCents: number; periodDays: number; benefits: string | null }) => void }) {
  const [name, setName] = useState(""); const [price, setPrice] = useState("99"); const [days, setDays] = useState("30"); const [ben, setBen] = useState("");
  const cents = Math.round(Number(price.replace(",", ".")) * 100);
  const ok = name.trim().length >= 2 && Number.isFinite(cents) && cents >= 0 && Number(days) >= 7;
  return (
    <Modal title="Novo plano do clube" onClose={onClose}>
      <Field label="Nome"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Clube Corte + Barba" /></Field>
      <div className="grid grid-cols-2 gap-2"><Field label="Preço (R$)"><Input inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} /></Field><Field label="A cada (dias)"><Input inputMode="numeric" value={days} onChange={(e) => setDays(e.target.value)} /></Field></div>
      <Field label="Benefícios"><Textarea rows={3} maxLength={500} value={ben} onChange={(e) => setBen(e.target.value)} placeholder="4 cortes por mês, 10% nos produtos…" /></Field>
      <Button className="w-full" disabled={busy || !ok} onClick={() => onSave({ name: name.trim(), priceCents: cents, periodDays: Number(days), benefits: ben.trim() || null })}>Criar plano</Button>
    </Modal>
  );
}

function MemberModal({ orgId, plans, busy, onClose, onSave }: { orgId: string; plans: Plan[]; busy: boolean; onClose: () => void; onSave: (b: { planId: string; customerId: string }) => void }) {
  const [q, setQ] = useState(""); const [list, setList] = useState<Cust[]>([]); const [cid, setCid] = useState(""); const [pid, setPid] = useState(plans[0]?.id ?? "");
  useEffect(() => { const t = setTimeout(() => { api<{ customers: Cust[] }>(orgPath(orgId, `/customers?q=${encodeURIComponent(q)}`), { auth: true }).then((r) => setList(r.customers.slice(0, 20))).catch(() => setList([])); }, 250); return () => clearTimeout(t); }, [orgId, q]);
  return (
    <Modal title="Adicionar assinante" onClose={onClose}>
      <Field label="Plano"><Select value={pid} onChange={(e) => setPid(e.target.value)}>{plans.map((p) => <option key={p.id} value={p.id}>{p.name} — {formatBRL(p.price_cents)}</option>)}</Select></Field>
      <Field label="Cliente" hint="Busque pelo nome ou telefone. O cliente precisa ter ao menos um agendamento/cadastro."><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar…" /></Field>
      <div className="max-h-48 space-y-1 overflow-y-auto">{list.map((c) => <button key={c.id} type="button" onClick={() => setCid(c.id)} className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm ${cid === c.id ? "bg-amber/20 ring-1 ring-amber" : "bg-white/5"}`}>{c.name}<span className="text-xs text-mute">{c.phone}</span></button>)}</div>
      <Button className="w-full" disabled={busy || !cid || !pid} onClick={() => onSave({ planId: pid, customerId: cid })}>Adicionar</Button>
    </Modal>
  );
}
