import { useCallback, useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { formatBRL } from "@naregua/shared";
import { Button, Card, Field, Input, Logo, Notice, Select, Spinner, useAsync } from "../components/ui";
import { api, errMsg } from "../lib/api";
import { parseBRLToCents } from "../lib/money";
import { useAuth } from "../lib/auth";

const P = (path: string, init: { method?: string; body?: unknown } = {}) => api<any>(`/platform${path}`, { auth: true, ...init } as never);
const dt = (s: string | null) => (s ? new Date(s).toLocaleDateString("pt-BR") : "—");
const STATE: Record<string, [string, string]> = {
  ok: ["Em dia", "text-ok"], due_soon: ["Vence em breve", "text-warn"], overdue: ["Em atraso", "text-bad"], suspended: ["Suspensa", "text-bad"], none: ["Sem cobrança", "text-mute"],
};
const TABS = [["painel", "Financeiro"], ["assinaturas", "Assinaturas"], ["acessos", "Acessos"], ["planos", "Planos"], ["config", "PIX e suporte"]] as const;
type Tab = (typeof TABS)[number][0];

/** Painel do desenvolvedor (operador do SaaS). A autorização é do servidor: quem não é administrador recebe 404. */
export function Platform() {
  const auth = useAuth();
  const [tab, setTab] = useState<Tab>("painel");
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => { if (auth.user) P("/settings").then(() => setOk(true)).catch(() => setOk(false)); }, [auth.user]);
  if (!auth.ready) return <div className="p-6"><Spinner /></div>;
  if (!auth.user) return <Navigate to="/entrar?next=/plataforma" replace />;
  if (ok === null) return <div className="p-6"><Spinner /></div>;
  if (!ok) return <main className="mx-auto max-w-xl p-6"><Notice kind="error">Área indisponível para esta conta.</Notice></main>;
  return (
    <main className="mx-auto max-w-5xl space-y-4 px-4 py-6">
      <Link to="/"><Logo /></Link>
      <h1 className="text-2xl font-bold">Painel do desenvolvedor</h1>
      <div role="tablist" className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`pill shrink-0 ${tab === id ? "pill-on" : ""}`}>{label}</button>)}
      </div>
      {tab === "painel" && <Dashboard />}
      {tab === "assinaturas" && <Subscriptions />}
      {tab === "acessos" && <Accesses />}
      {tab === "planos" && <PlansTab />}
      {tab === "config" && <SettingsTab />}
    </main>
  );
}

const Stat = ({ label, value, tone = "" }: { label: string; value: string; tone?: string }) => (
  <Card className="!p-3"><p className="text-xs text-mute">{label}</p><p className={`text-xl font-bold tracking-tight ${tone}`}>{value}</p></Card>
);

function Dashboard() {
  const [d, setD] = useState<any>(null);
  const { error, setError } = useAsync();
  useEffect(() => { P("/dashboard").then(setD).catch((e) => setError(errMsg(e))); }, [setError]);
  if (!d) return error ? <Notice kind="error">{error}</Notice> : <Spinner />;
  const max = Math.max(1, ...d.series.map((x: any) => x.total_cents));
  const A = d.accounts;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <Stat label="Receita mensal recorrente (MRR)" value={formatBRL(d.mrrCents)} />
        <Stat label="Recebido neste mês" value={formatBRL(d.receivedThisMonthCents)} tone="text-ok" />
        <Stat label="Recebido no mês passado" value={formatBRL(d.receivedLastMonthCents)} />
        <Stat label="Em atraso (valor)" value={formatBRL(d.atRiskCents)} tone={d.atRiskCents > 0 ? "text-bad" : ""} />
        <Stat label="Contas" value={String(A.total)} />
        <Stat label="Em dia" value={String(A.ok + A.due_soon)} tone="text-ok" />
        <Stat label="Em atraso" value={String(A.overdue)} tone={A.overdue ? "text-warn" : ""} />
        <Stat label="Suspensas" value={String(A.suspended)} tone={A.suspended ? "text-bad" : ""} />
      </div>
      <Card className="space-y-2">
        <h2 className="font-semibold">Recebido por mês (últimos 12 meses)</h2>
        {d.series.length === 0 ? <p className="text-sm text-mute">Nenhum pagamento registrado ainda.</p> : (
          <div className="space-y-1.5">{d.series.map((x: any) => (
            <div key={x.month} className="flex items-center gap-2 text-sm"><span className="w-16 shrink-0 text-mute">{x.month.slice(5)}/{x.month.slice(0, 4)}</span>
              <div className="h-3 min-w-0 flex-1 rounded-full bg-[var(--color-elev)]"><div className="h-3 rounded-full bg-[var(--a2)]" style={{ width: `${Math.max(3, (x.total_cents / max) * 100)}%` }} /></div>
              <span className="w-28 shrink-0 text-right">{formatBRL(x.total_cents)}</span></div>))}</div>)}
        <p className="text-xs text-mute">Total recebido: {formatBRL(d.receivedTotalCents)} em {d.paymentsTotal} pagamento(s).</p>
      </Card>
      <div className="grid gap-3 md:grid-cols-2">
        <Card className="space-y-1"><h2 className="font-semibold">Por plano</h2>
          {d.byPlan.map((p: any) => <div key={p.plan_id} className="flex justify-between text-sm"><span>{p.plan_name} ({p.accounts})</span><b>{formatBRL(p.mrr_cents)}/mês</b></div>)}</Card>
        <Card className="space-y-1"><h2 className="font-semibold">Por forma de pagamento</h2>
          {d.byMethod.length === 0 ? <p className="text-sm text-mute">—</p> : d.byMethod.map((m: any) => <div key={m.method} className="flex justify-between text-sm"><span>{m.method} ({m.payments})</span><b>{formatBRL(m.total_cents)}</b></div>)}</Card>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {([["Em atraso", d.overdue], ["Vencem em até 7 dias", d.dueSoon], ["Suspensas", d.suspended]] as const).map(([title, list]) => (
          <Card key={title} className="space-y-1"><h2 className="font-semibold">{title}</h2>
            {list.length === 0 ? <p className="text-sm text-mute">Nenhuma.</p> : list.map((x: any) => <div key={x.id} className="text-sm"><b>{x.name}</b><br /><span className="text-mute">{x.plan_name} · vence {dt(x.valid_until)}{x.owner_email ? ` · ${x.owner_email}` : ""}</span></div>)}</Card>))}
      </div>
    </div>
  );
}

function Subscriptions() {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<any[] | null>(null);
  const [plans, setPlans] = useState<any[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const { busy, error, setError, run } = useAsync();
  const load = useCallback(() => P(`/subscriptions?q=${encodeURIComponent(q)}`).then((r) => setRows(r.subscriptions)).catch((e) => setError(errMsg(e))), [q, setError]);
  useEffect(() => { void load(); P("/plans").then((r) => setPlans(r.plans)).catch(() => undefined); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);
  return (
    <div className="space-y-3">
      {error && <Notice kind="error">{error}</Notice>}
      <div className="flex gap-2"><Input placeholder="Buscar barbearia pelo nome" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") void load(); }} /><Button variant="ghost" onClick={() => void load()}>Buscar</Button></div>
      {!rows ? <Spinner /> : rows.length === 0 ? <Notice>Nenhuma barbearia encontrada.</Notice> : rows.map((r) => {
        const [label, tone] = STATE[r.billing_state] ?? ["", ""];
        return (
          <Card key={r.id} className="space-y-2">
            <button className="flex w-full items-start justify-between gap-2 text-left" onClick={() => setOpen(open === r.id ? null : r.id)} aria-expanded={open === r.id}>
              <span className="min-w-0"><b className="block truncate">{r.name}</b><span className="block truncate text-xs text-mute">{r.owner_email ?? "sem proprietário"} · {r.units} unid. · {r.professionals} prof.</span></span>
              <span className="shrink-0 text-right text-sm"><span className={`block font-medium ${tone}`}>{label}</span><span className="block text-xs text-mute">{r.plan_name} · vence {dt(r.valid_until)}</span></span>
            </button>
            {open === r.id && <AccountActions row={r} plans={plans} busy={busy} run={run} reload={load} />}
          </Card>);
      })}
    </div>
  );
}

function AccountActions({ row, plans, busy, run, reload }: { row: any; plans: any[]; busy: boolean; run: <T>(f: () => Promise<T>) => Promise<T | undefined>; reload: () => Promise<unknown> }) {
  const [planId, setPlanId] = useState<string>(plans.some((p) => p.id === row.plan_id) ? row.plan_id : "basico");
  const plan = plans.find((p) => p.id === planId);
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("pix");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [del, setDel] = useState(false);
  const [confirm, setConfirm] = useState("");
  const [history, setHistory] = useState<any[] | null>(null);
  const suspended = row.org_status === "suspended";
  const go = async (fn: () => Promise<unknown>, ok: string) => { setMsg(null); if (await run(fn) !== undefined) { setMsg(ok); await reload(); } };
  const cents = amount.trim() === "" ? null : parseBRLToCents(amount);
  return (
    <div className="space-y-3 border-t border-line pt-3">
      {msg && <Notice kind="ok">{msg}</Notice>}
      <div className="grid gap-2 sm:grid-cols-4">
        <Field label="Plano"><Select value={planId} onChange={(e) => setPlanId(e.target.value)}>{plans.map((p) => <option key={p.id} value={p.id}>{p.name}{p.active ? "" : " (inativo)"}</option>)}</Select></Field>
        <Field label={`Valor recebido (vazio = ${plan?.price_cents != null ? formatBRL(plan.price_cents) : "informe"})`}><Input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="250,00" /></Field>
        <Field label="Forma"><Select value={method} onChange={(e) => setMethod(e.target.value)}><option value="pix">PIX</option><option value="dinheiro">Dinheiro</option><option value="transferencia">Transferência</option><option value="outro">Outro</option></Select></Field>
        <Field label="Observação"><Input value={note} maxLength={300} onChange={(e) => setNote(e.target.value)} placeholder="comprovante recebido…" /></Field>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button disabled={busy || (amount.trim() !== "" && cents === null) || (amount.trim() === "" && plan?.price_cents == null)}
          onClick={() => void go(() => P(`/orgs/${row.id}/payments`, { method: "POST", body: { planId, amountCents: amount.trim() === "" ? null : cents, method, paidAt: null, note: note.trim() || null } }), "Pagamento registrado: +30 dias de vencimento.")}>Registrar pagamento (+30 dias)</Button>
        {suspended
          ? <Button variant="ghost" disabled={busy} onClick={() => void go(() => P(`/orgs/${row.id}/activate`, { method: "POST" }), "Conta ativada.")}>Ativar conta</Button>
          : <Button variant="ghost" disabled={busy} onClick={() => void go(() => P(`/orgs/${row.id}/suspend`, { method: "POST" }), "Conta suspensa.")}>Suspender conta</Button>}
        <Button variant="ghost" disabled={busy} onClick={async () => { const r = await run(() => P(`/payments?orgId=${row.id}&limit=20`)); if (r) setHistory(r.payments); }}>Ver pagamentos</Button>
        <Button variant="danger" disabled={busy} onClick={() => setDel(!del)}>Excluir conta…</Button>
      </div>
      {suspended && <p className="text-xs text-mute">Motivo: {row.suspended_reason === "overdue" ? "atraso de mais de 2 dias (automático)" : "suspensão manual"}{row.suspended_at ? ` em ${dt(row.suspended_at)}` : ""}.</p>}
      {history && (history.length === 0 ? <p className="text-sm text-mute">Nenhum pagamento registrado.</p> : (
        <ul className="space-y-1 text-sm">{history.map((h) => (
          <li key={h.id} className="flex items-center justify-between gap-2"><span className={h.status === "voided" ? "text-mute line-through" : ""}>{dt(h.paid_at)} · {h.plan_id} · {h.method} · {formatBRL(h.amount_cents)}{h.note ? ` · ${h.note}` : ""}</span>
            {h.status === "confirmed" && <button className="shrink-0 text-xs text-bad underline" onClick={() => void go(() => P(`/payments/${h.id}/void`, { method: "POST" }), "Pagamento estornado (o vencimento não muda).")}>Estornar</button>}</li>))}</ul>))}
      {del && (
        <div className="space-y-2 rounded-[12px] border border-bad/60 p-3">
          <p className="text-sm text-bad">Exclui DEFINITIVAMENTE a barbearia e todos os dados dela (agenda, clientes, financeiro…). O histórico de pagamentos para a plataforma é mantido. Não dá para desfazer.</p>
          <Field label={`Digite o nome exato para confirmar: ${row.name}`}><Input value={confirm} onChange={(e) => setConfirm(e.target.value)} /></Field>
          <Button variant="danger" disabled={busy || confirm.trim() !== row.name} onClick={() => void go(() => P(`/orgs/${row.id}`, { method: "DELETE", body: { confirmName: confirm.trim() } }), "Conta excluída.")}>Excluir definitivamente</Button>
        </div>)}
    </div>
  );
}

function Accesses() {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<any[] | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [sure, setSure] = useState<string | null>(null);
  const { busy, error, setError, run } = useAsync();
  const load = useCallback(() => P(`/users?q=${encodeURIComponent(q)}`).then((r) => setRows(r.users)).catch((e) => setError(errMsg(e))), [q, setError]);
  useEffect(() => { void load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);
  const act = async (id: string, what: "suspend" | "activate" | "delete") => {
    setMsg(null);
    const r = await run(() => P(what === "delete" ? `/users/${id}` : `/users/${id}/${what}`, { method: what === "delete" ? "DELETE" : "POST" }));
    if (r) { setMsg(what === "suspend" ? "Acesso suspenso." : what === "activate" ? "Acesso ativado." : "Acesso excluído."); setSure(null); await load(); }
  };
  return (
    <div className="space-y-3">
      <Notice>Acesso = o login de uma pessoa. “Excluir acesso” remove os vínculos com as barbearias e os dados pessoais do login (e-mail e nome) e o bloqueia; o histórico das barbearias é preservado.</Notice>
      {error && <Notice kind="error">{error}</Notice>}
      {msg && <Notice kind="ok">{msg}</Notice>}
      <div className="flex gap-2"><Input placeholder="Buscar por e-mail ou nome" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") void load(); }} /><Button variant="ghost" onClick={() => void load()}>Buscar</Button></div>
      {!rows ? <Spinner /> : rows.length === 0 ? <Notice>Ninguém encontrado.</Notice> : rows.map((u) => (
        <Card key={u.id} className="space-y-2">
          <div className="flex items-start justify-between gap-2"><span className="min-w-0"><b className="block truncate">{u.display_name ?? u.email ?? "(acesso excluído)"}</b><span className="block truncate text-xs text-mute">{u.email ?? "sem e-mail"} · {u.orgs ?? "sem barbearia"}</span></span>
            <span className={`shrink-0 text-sm ${u.status === "active" ? "text-ok" : "text-bad"}`}>{u.status === "active" ? "Ativo" : "Suspenso"}</span></div>
          <div className="flex flex-wrap gap-2">
            {u.status === "active" ? <Button variant="ghost" disabled={busy} onClick={() => void act(u.id, "suspend")}>Suspender</Button> : <Button variant="ghost" disabled={busy} onClick={() => void act(u.id, "activate")}>Ativar</Button>}
            {sure === u.id ? <Button variant="danger" disabled={busy} onClick={() => void act(u.id, "delete")}>Confirmar exclusão</Button> : <Button variant="danger" disabled={busy} onClick={() => setSure(u.id)}>Excluir acesso</Button>}
          </div>
        </Card>))}
    </div>
  );
}

interface Plan { id: string; name: string; price_cents: number | null; max_units: number | null; max_professionals: number | null; ai_daily_quota: number; allow_network: number; active: number; sort: number }
const numOrNull = (s: string): number | null | undefined => (s.trim() === "" ? null : /^\d+$/.test(s.trim()) ? Number(s.trim()) : undefined);

function PlansTab() {
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [edit, setEdit] = useState<Record<string, { name: string; price: string; units: string; pros: string; ai: string; net: boolean; active: boolean }>>({});
  const [msg, setMsg] = useState<string | null>(null);
  const { busy, error, setError, run } = useAsync();
  const load = useCallback(() => P("/plans").then((d: { plans: Plan[] }) => {
    setPlans(d.plans);
    setEdit(Object.fromEntries(d.plans.map((p) => [p.id, { name: p.name, price: p.price_cents === null ? "" : (p.price_cents / 100).toFixed(2).replace(".", ","), units: p.max_units === null ? "" : String(p.max_units), pros: p.max_professionals === null ? "" : String(p.max_professionals), ai: String(p.ai_daily_quota), net: p.allow_network === 1, active: p.active === 1 }])));
  }).catch((e) => setError(errMsg(e))), [setError]);
  useEffect(() => { void load(); }, [load]);
  if (!plans) return error ? <Notice kind="error">{error}</Notice> : <Spinner />;
  const save = async (p: Plan) => {
    const e = edit[p.id]!;
    const price = e.price.trim() === "" ? null : parseBRLToCents(e.price);
    const u = numOrNull(e.units); const pr = numOrNull(e.pros); const ai = numOrNull(e.ai);
    if (price === undefined || u === undefined || pr === undefined || ai === undefined || ai === null || (e.price.trim() !== "" && price === null)) { setError("Confira os números (vazio = a definir/ilimitado)."); return; }
    setMsg(null);
    if (await run(() => P(`/plans/${p.id}`, { method: "PUT", body: { name: e.name.trim(), priceCents: price, maxUnits: u, maxProfessionals: pr, aiDailyQuota: ai, allowNetwork: e.net, active: e.active, sort: p.sort } }))) { setMsg(`Plano ${e.name} salvo.`); await load(); }
  };
  return (
    <div className="space-y-3">
      {error && <Notice kind="error">{error}</Notice>}
      {msg && <Notice kind="ok">{msg}</Notice>}
      <Notice>Planos comerciais: Básico R$ 250 (1 unidade, 5 profissionais, IA 10/dia), Profissional R$ 350 (2 / 10 / 20) e Premium R$ 500 (5 / 20 / 30). Rede/franquia não está incluída em nenhum. Mudanças valem na hora para todos que assinam o plano.</Notice>
      {plans.map((p) => { const e = edit[p.id]!; const set = (v: Partial<typeof e>) => setEdit({ ...edit, [p.id]: { ...e, ...v } }); return (
        <Card key={p.id} className="space-y-2">
          <h2 className="font-semibold">{p.id}{p.price_cents !== null ? ` · ${formatBRL(p.price_cents)}` : ""}{p.active ? "" : " (inativo)"}</h2>
          <div className="grid gap-2 sm:grid-cols-3">
            <Field label="Nome"><Input value={e.name} onChange={(x) => set({ name: x.target.value })} /></Field>
            <Field label="Mensalidade (vazio = a definir)"><Input value={e.price} onChange={(x) => set({ price: x.target.value })} /></Field>
            <Field label="Máx. unidades (vazio = ilimitado)"><Input inputMode="numeric" value={e.units} onChange={(x) => set({ units: x.target.value })} /></Field>
            <Field label="Máx. profissionais ativos"><Input inputMode="numeric" value={e.pros} onChange={(x) => set({ pros: x.target.value })} /></Field>
            <Field label="IA por dia"><Input inputMode="numeric" value={e.ai} onChange={(x) => set({ ai: x.target.value })} /></Field>
          </div>
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" className="size-5" checked={e.net} onChange={(x) => set({ net: x.target.checked })} />Permite rede/franquia</label>
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" className="size-5" checked={e.active} disabled={p.id === "basico"} onChange={(x) => set({ active: x.target.checked })} />Ativo (aparece na página de planos)</label>
          <Button disabled={busy} onClick={() => void save(p)}>Salvar plano</Button>
        </Card>); })}
    </div>
  );
}

function SettingsTab() {
  const [f, setF] = useState({ pixKey: "", pixName: "", pixCity: "", pixLink: "", supportWhatsapp: "" });
  const [loaded, setLoaded] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const { busy, error, setError, run } = useAsync();
  const loadPreview = () => P("/pix-preview").then((r) => setPreview(r.pix)).catch(() => undefined);
  useEffect(() => { P("/settings").then((s) => { setF(s); setLoaded(true); }).catch((e) => setError(errMsg(e))); void loadPreview(); }, [setError]);
  if (!loaded) return error ? <Notice kind="error">{error}</Notice> : <Spinner />;
  const set = (v: Partial<typeof f>) => setF({ ...f, ...v });
  return (
    <div className="space-y-3">
      {error && <Notice kind="error">{error}</Notice>}
      {msg && <Notice kind="ok">{msg}</Notice>}
      <Card className="space-y-2">
        <h2 className="font-semibold">PIX para receber as mensalidades</h2>
        <p className="text-sm text-mute">Cada barbearia vê o “copia e cola” já com o valor do plano dela e o botão do WhatsApp para enviar o comprovante.</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <Field label="Chave PIX (e-mail, CPF/CNPJ, celular ou aleatória)"><Input value={f.pixKey} onChange={(e) => set({ pixKey: e.target.value })} /></Field>
          <Field label="Nome do recebedor (até 25 letras)"><Input maxLength={25} value={f.pixName} onChange={(e) => set({ pixName: e.target.value })} /></Field>
          <Field label="Cidade (até 15 letras)"><Input maxLength={15} value={f.pixCity} onChange={(e) => set({ pixCity: e.target.value })} /></Field>
          <Field label="Link de pagamento PIX (opcional, https://…)" hint="Ex.: link de cobrança do seu banco."><Input value={f.pixLink} onChange={(e) => set({ pixLink: e.target.value })} /></Field>
          <Field label="WhatsApp do suporte (só números, com 55 e DDD)"><Input inputMode="numeric" value={f.supportWhatsapp} onChange={(e) => set({ supportWhatsapp: e.target.value.replace(/\D/g, "") })} placeholder="5575999660733" /></Field>
        </div>
        <Button disabled={busy} onClick={async () => { setMsg(null); if (await run(() => P("/settings", { method: "PUT", body: f }))) { setMsg("Configurações salvas."); await loadPreview(); } }}>Salvar</Button>
      </Card>
      {preview && <Card className="space-y-1"><h2 className="font-semibold">Conferir o PIX (exemplo de R$ 250,00)</h2><textarea readOnly rows={3} value={preview} className="w-full break-all rounded-[12px] border border-line bg-[var(--field-bg)] p-2 text-xs" aria-label="PIX copia e cola de exemplo" /><p className="text-xs text-mute">Cole no app do seu banco para conferir o nome e a chave antes de divulgar.</p></Card>}
    </div>
  );
}
