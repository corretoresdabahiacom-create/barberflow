import { useCallback, useEffect, useState } from "react";
import { BackLogo } from "../components/BackLogo";
import { Link, Navigate } from "react-router-dom";
import { formatBRL } from "@naregua/shared";
import { Button, Card, Field, Input, Logo, Notice, Select, Spinner, useAsync } from "../components/ui";
import { api, errMsg } from "../lib/api";
import { parseBRLToCents } from "../lib/money";
import { useAuth } from "../lib/auth";
import { Reauth } from "./Account";

const P = (path: string, init: { method?: string; body?: unknown; headers?: Record<string, string> } = {}) => api<any>(`/platform${path}`, { auth: true, ...init } as never);
/** Ações críticas do painel: a senha digitada agora vai como prova de identidade. */
const proof = (token: string) => ({ "X-Reauth-Token": token });
const dt = (s: string | null) => (s ? new Date(s).toLocaleDateString("pt-BR") : "—");
const STATE: Record<string, [string, string]> = {
  ok: ["Em dia", "text-ok"], due_soon: ["Vence em breve", "text-warn"], overdue: ["Em atraso", "text-bad"], suspended: ["Suspensa", "text-bad"], none: ["Sem cobrança", "text-mute"],
};
const TABS = [["painel", "Financeiro"], ["assinaturas", "Assinaturas"], ["acessos", "Acessos"], ["planos", "Planos"], ["config", "PIX e suporte"], ["lgpd", "Pedidos LGPD"], ["incidentes", "Incidentes"], ["seguranca", "Segurança"]] as const;
type Tab = (typeof TABS)[number][0];

/** Painel do desenvolvedor (operador do SaaS). A autorização é do servidor: quem não é administrador recebe 404. */
export function Platform() {
  const auth = useAuth();
  const [tab, setTab] = useState<Tab>("painel");
  const [ok, setOk] = useState<boolean | null>(null);
  const [why, setWhy] = useState<string>("");
  useEffect(() => { if (auth.user) P("/settings").then(() => setOk(true)).catch((e) => { setWhy((e as { code?: string })?.code ?? ""); setOk(false); }); }, [auth.user]);
  if (!auth.ready) return <div className="p-6"><Spinner /></div>;
  if (!auth.user) return <Navigate to="/entrar?next=/plataforma" replace />;
  if (ok === null) return <div className="p-6"><Spinner /></div>;
  if (!ok && why === "mfa_enrollment_required") return <main className="mx-auto max-w-xl space-y-3 p-6"><Notice kind="warn">O painel da plataforma vê dados de todas as barbearias, por isso exige a verificação em duas etapas. Ative em Privacidade e segurança e volte aqui.</Notice><Link to="/conta" className="underline">Abrir Privacidade e segurança</Link></main>;
  if (!ok && why === "mfa_required") return <main className="mx-auto max-w-xl space-y-3 p-6"><Notice kind="warn">Por segurança, saia e entre de novo usando o código do aplicativo autenticador.</Notice><Button variant="ghost" onClick={() => void auth.signOut()}>Sair</Button></main>;
  if (!ok) return <main className="mx-auto max-w-xl p-6"><Notice kind="error">Área indisponível para esta conta.</Notice></main>;
  return (
    <main className="mx-auto max-w-5xl space-y-4 px-4 py-6">
      <BackLogo />
      <h1 className="text-2xl font-bold">Painel do desenvolvedor</h1>
      <div role="tablist" className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`pill shrink-0 ${tab === id ? "pill-on" : ""}`}>{label}</button>)}
      </div>
      {tab === "painel" && <Dashboard />}
      {tab === "assinaturas" && <Subscriptions />}
      {tab === "acessos" && <Accesses />}
      {tab === "planos" && <PlansTab />}
      {tab === "config" && <SettingsTab />}
      {tab === "lgpd" && <PrivacyTab />}
      {tab === "incidentes" && <IncidentsTab />}
      {tab === "seguranca" && <SecurityTab />}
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
  const [voiding, setVoiding] = useState<string | null>(null);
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
          <li key={h.id} className="flex flex-wrap items-center justify-between gap-2"><span className={h.status === "voided" ? "text-mute line-through" : ""}>{dt(h.paid_at)} · {h.plan_id} · {h.method} · {formatBRL(h.amount_cents)}{h.note ? ` · ${h.note}` : ""}</span>
            {h.status === "confirmed" && <button className="shrink-0 text-xs text-bad underline" onClick={() => setVoiding(voiding === h.id ? null : h.id)}>Estornar</button>}
            {voiding === h.id && <div className="w-full"><Reauth mfa={false} danger label="Confirmar estorno" onConfirm={async (t) => { await P(`/payments/${h.id}/void`, { method: "POST", headers: proof(t) }); setVoiding(null); setHistory(null); setMsg("Pagamento estornado (o vencimento não muda)."); await reload(); }} /></div>}</li>))}</ul>))}
      {del && (
        <div className="space-y-2 rounded-[12px] border border-bad/60 p-3">
          <p className="text-sm text-bad">Exclui DEFINITIVAMENTE a barbearia e todos os dados dela (agenda, clientes, financeiro…). O histórico de pagamentos para a plataforma é mantido. Não dá para desfazer.</p>
          <Field label={`Digite o nome exato para confirmar: ${row.name}`}><Input value={confirm} onChange={(e) => setConfirm(e.target.value)} /></Field>
          {confirm.trim() === row.name && <Reauth mfa={false} danger label="Excluir definitivamente" onConfirm={async (t) => { await P(`/orgs/${row.id}`, { method: "DELETE", body: { confirmName: confirm.trim() }, headers: proof(t) }); await reload(); }} />}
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
  const act = async (id: string, what: "suspend" | "activate") => {
    setMsg(null);
    const r = await run(() => P(`/users/${id}/${what}`, { method: "POST" }));
    if (r) { setMsg(what === "suspend" ? "Acesso suspenso." : "Acesso ativado."); await load(); }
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
            <Button variant="danger" disabled={busy} onClick={() => setSure(sure === u.id ? null : u.id)}>Excluir acesso</Button>
          </div>
          {sure === u.id && <Reauth mfa={false} danger label="Confirmar exclusão" onConfirm={async (t) => { await P(`/users/${u.id}`, { method: "DELETE", headers: proof(t) }); setMsg("Acesso excluído."); setSure(null); await load(); }} />}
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
        <Reauth mfa={false} label="Salvar" onConfirm={async (t) => { setMsg(null); await P("/settings", { method: "PUT", body: f, headers: proof(t) }); setMsg("Configurações salvas."); await loadPreview(); }} />
      </Card>
      {preview && <Card className="space-y-1"><h2 className="font-semibold">Conferir o PIX (exemplo de R$ 250,00)</h2><textarea readOnly rows={3} value={preview} className="w-full break-all rounded-[12px] border border-line bg-[var(--field-bg)] p-2 text-xs" aria-label="PIX copia e cola de exemplo" /><p className="text-xs text-mute">Cole no app do seu banco para conferir o nome e a chave antes de divulgar.</p></Card>}
    </div>
  );
}

const REQ_KIND: Record<string, string> = { access: "Acesso", correction: "Correção", deletion: "Exclusão", portability: "Portabilidade", sharing_info: "Compartilhamento", revoke_consent: "Revogar consentimento", other: "Outro" };

/** Pedidos dos titulares (LGPD art. 18): prazo de 15 dias; a resposta aparece para o titular no app. */
function PrivacyTab() {
  const [list, setList] = useState<any[] | null>(null);
  const [answer, setAnswer] = useState<Record<string, string>>({});
  const { busy, error, setError, run } = useAsync();
  const load = useCallback(() => P("/privacy-requests").then((r) => setList(r.requests)).catch((e) => setError(errMsg(e))), [setError]);
  useEffect(() => { void load(); }, [load]);
  if (!list) return error ? <Notice kind="error">{error}</Notice> : <Spinner />;
  const late = (r: any) => ["open", "in_progress"].includes(r.status) && Date.parse(r.due_at) < Date.now();
  return (
    <div className="space-y-3">
      <Notice>Prazo legal de resposta: até 15 dias. Confirme a identidade antes de entregar dados (o pedido feito pelo app já vem da conta logada). Pedidos sobre dados de clientes de uma barbearia devem ser repassados a ela, que é a controladora.</Notice>
      {error && <Notice kind="error">{error}</Notice>}
      {list.length === 0 && <p className="text-sm text-mute">Nenhum pedido até agora.</p>}
      {list.map((r) => (
        <Card key={r.id} className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 font-semibold">{r.protocol}<span className="text-xs font-normal text-mute">{REQ_KIND[r.kind] ?? r.kind} · {r.contact_email ?? "conta excluída"} · prazo {dt(r.due_at)}</span>{late(r) && <span className="text-xs text-bad">ATRASADO</span>}</div>
          {r.message && <p className="whitespace-pre-wrap text-sm">{r.message}</p>}
          <Field label="Resposta ao titular"><Input value={answer[r.id] ?? r.response ?? ""} onChange={(e) => setAnswer({ ...answer, [r.id]: e.target.value })} maxLength={2000} /></Field>
          <div className="flex flex-wrap gap-2">{(["in_progress", "done", "rejected"] as const).map((st) => (
            <Button key={st} variant={st === "done" ? "primary" : "ghost"} className="!min-h-9" disabled={busy} onClick={() => void run(async () => { await P(`/privacy-requests/${r.id}`, { method: "PATCH", body: { status: st, response: (answer[r.id] ?? r.response ?? "").trim() || null } }); await load(); })}>{({ in_progress: "Em análise", done: "Concluir", rejected: "Recusar (com motivo)" } as const)[st]}</Button>
          ))}<span className="self-center text-xs text-mute">Situação: {r.status}</span></div>
        </Card>
      ))}
    </div>
  );
}

/** Registro de incidentes (guardado por 5 anos, não pode ser apagado) e aviso às equipes afetadas. Ver docs/INCIDENT-RESPONSE.md. */
function IncidentsTab() {
  const [list, setList] = useState<any[] | null>(null);
  const [f, setF] = useState({ title: "", severity: "medium", description: "", dataCategories: "", measures: "", orgIds: "" });
  const [msg, setMsg] = useState<Record<string, string>>({});
  const { busy, error, setError, run } = useAsync();
  const load = useCallback(() => P("/incidents").then((r) => setList(r.incidents)).catch((e) => setError(errMsg(e))), [setError]);
  useEffect(() => { void load(); }, [load]);
  return (
    <div className="space-y-3">
      <Notice kind="warn">Incidente com risco ou dano relevante aos titulares: comunicar a ANPD e os titulares em até 3 dias úteis (Resolução CD/ANPD nº 15/2024). Siga o roteiro e os modelos de docs/INCIDENT-RESPONSE.md e valide o texto com quem responde pela LGPD antes de avisar.</Notice>
      {error && <Notice kind="error">{error}</Notice>}
      <Card className="space-y-2">
        <h2 className="font-semibold">Registrar incidente</h2>
        <Field label="Título"><Input value={f.title} maxLength={160} onChange={(e) => setF({ ...f, title: e.target.value })} /></Field>
        <Field label="Gravidade"><Select value={f.severity} onChange={(e) => setF({ ...f, severity: e.target.value })}><option value="low">Baixa</option><option value="medium">Média</option><option value="high">Alta</option><option value="critical">Crítica</option></Select></Field>
        <Field label="O que aconteceu"><Input value={f.description} maxLength={4000} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
        <Field label="Dados envolvidos (ex.: nome, telefone)"><Input value={f.dataCategories} maxLength={1000} onChange={(e) => setF({ ...f, dataCategories: e.target.value })} /></Field>
        <Field label="Medidas tomadas"><Input value={f.measures} maxLength={4000} onChange={(e) => setF({ ...f, measures: e.target.value })} /></Field>
        <Field label="IDs das barbearias afetadas (separados por vírgula; vazio = todas)"><Input value={f.orgIds} onChange={(e) => setF({ ...f, orgIds: e.target.value })} /></Field>
        <Button disabled={busy || f.title.trim().length < 3 || f.description.trim().length < 3} onClick={() => void run(async () => {
          const ids = f.orgIds.split(",").map((x) => x.trim()).filter(Boolean);
          await P("/incidents", { method: "POST", body: { title: f.title.trim(), severity: f.severity, detectedAt: new Date().toISOString(), description: f.description.trim(), dataCategories: f.dataCategories.trim() || null, measures: f.measures.trim() || null, affectedOrgIds: ids.length ? ids : null } });
          setF({ title: "", severity: "medium", description: "", dataCategories: "", measures: "", orgIds: "" }); await load();
        })}>Registrar</Button>
      </Card>
      {!list ? <Spinner /> : list.map((i) => (
        <Card key={i.id} className="space-y-2">
          <div className="font-semibold">{i.title} <span className="text-xs font-normal text-mute">· {i.severity} · {i.status} · detectado {dt(i.detected_at)}</span></div>
          <p className="text-sm">{i.description}</p>
          <p className="text-xs text-mute">ANPD avisada: {dt(i.anpd_notified_at)} · titulares avisados: {dt(i.holders_notified_at)}</p>
          <div className="flex flex-wrap gap-2">
            {i.status !== "contained" && i.status !== "closed" && <Button variant="ghost" className="!min-h-9" disabled={busy} onClick={() => void run(async () => { await P(`/incidents/${i.id}`, { method: "PATCH", body: { status: "contained" } }); await load(); })}>Marcar contido</Button>}
            {i.status !== "closed" && <Button variant="ghost" className="!min-h-9" disabled={busy} onClick={() => void run(async () => { await P(`/incidents/${i.id}`, { method: "PATCH", body: { status: "closed" } }); await load(); })}>Encerrar</Button>}
            {!i.anpd_notified_at && <Button variant="ghost" className="!min-h-9" disabled={busy} onClick={() => void run(async () => { await P(`/incidents/${i.id}`, { method: "PATCH", body: { anpdNotifiedAt: new Date().toISOString() } }); await load(); })}>Registrar: ANPD comunicada hoje</Button>}
          </div>
          {!i.holders_notified_at && (
            <div className="space-y-2 rounded-xl border border-line p-2">
              <Field label="Aviso no app às equipes afetadas (texto revisado)"><Input value={msg[i.id] ?? ""} maxLength={1500} onChange={(e) => setMsg({ ...msg, [i.id]: e.target.value })} /></Field>
              <Button disabled={busy || (msg[i.id] ?? "").trim().length < 20} onClick={() => void run(async () => {
                if (!window.confirm("Enviar este aviso a todas as equipes afetadas? Não dá para desfazer.")) return;
                const r = await P(`/incidents/${i.id}/notify`, { method: "POST", body: { confirm: true, message: (msg[i.id] ?? "").trim() } });
                window.alert(`Aviso enviado a ${r.recipients} pessoa(s).`); await load();
              })}>Avisar os afetados</Button>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}

const EVENT_LABEL: Record<string, string> = {
  "mfa.locked": "2FA bloqueada por erros", "mfa.disabled": "2FA desativada", "mfa.enabled": "2FA ativada", "mfa.recovery_used": "Código de recuperação usado",
  "session.revoked_all": "Saiu de todos os aparelhos", "user.deleted": "Acesso excluído (plataforma)", "user.deleted_by_holder": "Conta excluída pelo titular", "user.suspended": "Acesso suspenso",
  "org.deleted": "Barbearia excluída (plataforma)", "org.deleted_by_owner": "Barbearia excluída pelo dono", "customer.exported": "Exportação de cliente", "user.exported": "Titular baixou os dados",
  "incident.created": "Incidente registrado", "incident.holders_notified": "Afetados avisados", "privacy_request.created": "Pedido LGPD aberto", "member.added": "Acesso de equipe concedido", "member.updated": "Permissão de equipe alterada", "member.removed": "Acesso de equipe removido",
};
function SecurityTab() {
  const [ev, setEv] = useState<any[] | null>(null);
  const [st, setSt] = useState<{ mfaConfigured: boolean; dedicatedMfaSecret: boolean } | null>(null);
  const { error, setError } = useAsync();
  useEffect(() => { P("/security-events").then((r) => setEv(r.events)).catch((e) => setError(errMsg(e))); P("/security-status").then(setSt).catch(() => undefined); }, [setError]);
  return (
    <div className="space-y-3">
      {st && !st.mfaConfigured && <Notice kind="error">A verificação em duas etapas está DESLIGADA no servidor: crie o segredo MFA_SECRET (32+ caracteres aleatórios) no Worker da Cloudflare. Enquanto isso, o painel não exige 2FA.</Notice>}
      {st && st.mfaConfigured && !st.dedicatedMfaSecret && <Notice kind="warn">A 2FA está usando o segredo AI_KEY_SECRET. Recomendado: criar um segredo próprio, MFA_SECRET. Atenção: trocar o segredo invalida as 2FA já ativadas (cada pessoa ativa de novo com um código de recuperação).</Notice>}
      {error && <Notice kind="error">{error}</Notice>}
      {!ev ? <Spinner /> : (
        <Card className="!p-0"><ul className="divide-y divide-white/10 text-sm">{ev.length === 0 ? <li className="p-3 text-mute">Nenhum evento.</li> : ev.map((e, k) => (
          <li key={k} className="flex flex-wrap justify-between gap-2 p-3"><span>{EVENT_LABEL[e.action] ?? e.action}{e.actor_email ? <span className="text-mute"> · {e.actor_email}</span> : null}</span><span className="text-xs text-mute">{new Date(e.created_at).toLocaleString("pt-BR")}</span></li>
        ))}</ul></Card>
      )}
    </div>
  );
}
