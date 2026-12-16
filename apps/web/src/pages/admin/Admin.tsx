import { useCallback, useEffect, useMemo, useState } from "react";
import { NavLink, Navigate, Route, Routes, Link, useLocation, useSearchParams } from "react-router-dom";
import { BackButton } from "../../components/BackButton";
import { LogOut, Menu, User, ShieldCheck } from "lucide-react";
import { formatBRL } from "@naregua/shared";
import { PayBox } from "../../components/PayBox";
import { Ico } from "../../components/Ico";
import { Modal } from "../../components/Modal";
import { Button, Card, Field, Input, Logo, Notice, Spinner, useAsync } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { fmtDateTime } from "../../lib/dates";
import { useAuth } from "../../lib/auth";
import { Agenda } from "./Agenda";
import { Home } from "./Home";
import { Professionals, Services } from "./Catalog";
import { AdminContext, orgPath, type UnitInfo } from "./ctx";
import { Automation } from "./Automation";
import { Chat } from "./Chat";
import { Marketing } from "./Marketing";
import { Intelligence } from "./Intelligence";
import { NetworkTab, PlanTab } from "./NetworkPlan";
import { PushToggle } from "../../components/PushToggle";
import { Finance } from "./Finance";
import { Customers, Team } from "./People";
import { Stock } from "./Stock";
import { Reports, Settings } from "./Settings";
import { NAV, type NavItem } from "./nav";
import { Indicators } from "./Indicators";
import { Club } from "./Club";
import { Comandas } from "./Comandas";
import { Personalize } from "./Personalize";
import { Appearance as AppearancePage } from "./Appearance";
import { Studio } from "./Studio";
import { AiSetupGate, markAiSetupPending } from "./AiSetup";
import { SiteBuilder } from "./SiteBuilder";
import { applyTheme, usePrefs } from "../../lib/prefs";
import { applyAppearance, loadMine, onAppearance, saveMine, type Appearance } from "../../lib/theme";

const ORG_KEY = "naregua.org";
const safeGet = () => { try { return localStorage.getItem(ORG_KEY); } catch { return null; } };
const safeSet = (v: string) => { try { localStorage.setItem(ORG_KEY, v); } catch { /* ignora */ } };

export function AdminApp() {
  const auth = useAuth();
  if (!auth.ready) return <div className="p-6"><Spinner /></div>;
  if (!auth.user) return <Navigate to="/entrar?next=/app" replace />;
  if (!auth.me) return <div className="p-6"><Spinner /></div>;
  const orgs = [...new Map(auth.me.memberships.map((m) => [m.organizationId, m.organizationName])).entries()];
  if (orgs.length === 0 && (auth.me.suspendedOrganizations?.length ?? 0) > 0) return <SuspendedAccount />;
  // Quem não tem barbearia é cliente: só cria uma pelo caminho "Criar minha barbearia" (?novo=1).
  if (orgs.length === 0) return <Entry />;
  return <Panel orgs={orgs} />;
}

function Entry() {
  const [sp] = useSearchParams();
  return sp.get("novo") ? <Onboarding /> : <Navigate to="/c" replace />;
}

/** Conta suspensa (atraso > 2 dias ou suspensão pelo suporte): mostra como regularizar. Nada foi apagado. */
function SuspendedAccount() {
  const auth = useAuth();
  const list = auth.me?.suspendedOrganizations ?? [];
  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 py-8">
      <Link to="/"><Logo /></Link>
      <h1 className="text-2xl font-bold">Aplicativo suspenso</h1>
      {list.map((o) => (
        <Card key={o.id} className="space-y-3">
          <h2 className="font-semibold">{o.name}</h2>
          <Notice kind="warn">{o.reason === "overdue" ? "A mensalidade está em atraso há mais de dois dias, por isso o aplicativo foi suspenso. Seus dados continuam guardados: assim que o pagamento for confirmado, tudo volta ao normal." : "Esta conta foi suspensa pelo suporte. Fale com o suporte para regularizar."}</Notice>
          <p className="text-sm text-mute">Plano {o.planName} · {formatBRL(o.priceCents)}/mês{o.validUntil ? ` · venceu em ${new Date(o.validUntil).toLocaleDateString("pt-BR")}` : ""}</p>
          <PayBox b={o.billing} />
        </Card>))}
      <div className="flex gap-3 text-sm"><button className="text-amber underline" onClick={() => void auth.refreshMe()}>Já paguei: atualizar</button><button className="text-mute underline" onClick={() => auth.signOut()}>Sair</button></div>
    </main>
  );
}

function Onboarding() {
  const auth = useAuth();
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("Matriz");
  const [slug, setSlug] = useState("");
  const { busy, error, run } = useAsync();
  const verified = auth.me?.user.emailVerified;
  const slugOk = /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) && slug.length >= 3;
  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 py-8">
      <Link to="/"><Logo /></Link>
      <h1 className="text-2xl font-bold">Criar minha barbearia</h1>
      {!verified && <Notice kind="warn">Confirme seu e-mail antes de criar a barbearia (enviamos um link). <button className="underline" onClick={() => auth.resendVerification()}>Reenviar</button> · <button className="underline" onClick={() => auth.reloadUser()}>Já confirmei</button></Notice>}
      {error && <Notice kind="error">{error}</Notice>}
      <Card className="space-y-3">
        <Field label="Nome da barbearia"><Input value={name} onChange={(e) => { setName(e.target.value); if (!slug) setSlug(""); }} /></Field>
        <Field label="Nome da unidade"><Input value={unit} onChange={(e) => setUnit(e.target.value)} /></Field>
        <Field label="Endereço do seu link" hint={`${location.origin}/b/${slug || "sua-barbearia"} — não poderá ser alterado depois (o QR Code fica fixo).`}>
          <Input value={slug} onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))} placeholder="barbearia-do-ze" />
        </Field>
        <Button disabled={busy || !verified || name.trim().length < 2 || unit.trim().length < 2 || !slugOk}
          onClick={async () => { const r = await run(() => api<{ organizationId: string }>("/orgs", { method: "POST", auth: true, body: { name: name.trim(), unit: { name: unit.trim(), slug } } })); if (r) { markAiSetupPending(r.organizationId); await auth.refreshMe(); } }}>Criar</Button>
      </Card>
      <div className="flex gap-3 text-sm"><Link to="/c" className="text-amber underline">Sou cliente</Link><button className="text-mute underline" onClick={() => auth.signOut()}>Sair</button></div>
    </main>
  );
}

function Panel({ orgs }: { orgs: [string, string][] }) {
  const auth = useAuth();
  const [orgId, setOrgId] = useState(() => { const s = safeGet(); return orgs.find(([id]) => id === s)?.[0] ?? orgs[0]![0]; });
  const [units, setUnits] = useState<UnitInfo[] | null>(null);
  const [perms, setPerms] = useState<Set<string> | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const orgName = orgs.find(([id]) => id === orgId)?.[1] ?? "";
  const loc = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);

  const reloadUnits = useCallback(async () => {
    try {
      const [u, o] = await Promise.all([api<{ units: UnitInfo[] }>(orgPath(orgId, "/units"), { auth: true }), api<{ permissions: string[] }>(orgPath(orgId, ""), { auth: true })]);
      setUnits(u.units); setPerms(new Set(o.permissions));
    } catch (e) { setErr(errMsg(e)); }
  }, [orgId]);
  useEffect(() => { setUnits(null); setPerms(null); void reloadUnits(); }, [reloadUnits]);

  const ctx = useMemo(() => units && perms ? { orgId, orgName, units, perms, can: (p: string) => perms.has(p), reloadUnits } : null, [orgId, orgName, units, perms, reloadUnits]);
  const [prefs] = usePrefs(orgId);
  // Tema do PAINEL = preferência pessoal do usuário (independente da identidade pública da barbearia).
  const [look, setLook] = useState<Appearance | null>(() => loadMine() ?? null);
  useEffect(() => {
    api<{ saved: boolean; theme: string; custom: Appearance["custom"] }>("/me/appearance", { auth: true })
      .then((b) => { const a = b.saved ? { theme: b.theme, custom: b.custom } : null; saveMine(a); setLook(a); }).catch(() => undefined);
  }, []);
  useEffect(() => onAppearance(setLook), []);
  useEffect(() => { applyAppearance(look); }, [look]);
  useEffect(() => () => applyAppearance(null), []);
  useEffect(() => { applyTheme(prefs.accent, prefs.density); return () => applyTheme(undefined, "comfortable"); }, [prefs.accent, prefs.density]);
  const visible = (p?: string) => !p || perms?.has(p) || (p === "agenda.read" && (perms?.has("agenda.read_own") || perms?.has("agenda.read")));
  const keep = (i: NavItem) => visible(i.perm) && (!prefs.hidden.includes(i.to) || i.to === "personalizar" || i.to === "inicio");
  const groups = NAV.map(([g, items]) => [g, items.filter(keep)] as const).filter(([, items]) => items.length > 0);
  const flatAll = NAV.flatMap(([, items]) => items).filter((i) => visible(i.perm));
  const mainDefault = ["inicio", "agenda", "conversas", "clientes"];
  const chosen = prefs.bottom.filter((k) => flatAll.some((i) => i.to === k));
  const main = chosen.length ? chosen : mainDefault;
  const flat = groups.flatMap(([, items]) => items);
  const bottom = main.map((k) => flatAll.find((i) => i.to === k)).filter((i): i is NavItem => !!i);
  const more = flat.filter((i) => !main.includes(i.to));
  const moreOn = more.some((i) => loc.pathname.startsWith(`/app/${i.to}`));

  // Perfil restrito (ex.: barbeiro): telas administrativas não abrem nem pelo endereço digitado.
  const seg = loc.pathname.split("/")[2];
  const blocked = !!perms && NAV.some(([, items]) => items.some((i) => i.to === seg && !visible(i.perm)));

  const orgPicker = orgs.length > 1
    ? <select aria-label="Organização" className="min-h-10 w-full rounded-xl border border-white/10 bg-white/10 px-2 text-sm" value={orgId} onChange={(e) => { setOrgId(e.target.value); safeSet(e.target.value); }}>{orgs.map(([id, n]) => <option key={id} value={id}>{n}</option>)}</select>
    : <span className="block truncate text-sm font-semibold">{orgName}</span>;

  return (
    <div className="min-h-screen lg:pl-64">
      <aside className="side only-desktop fixed inset-y-0 left-0 z-20 flex w-64 flex-col gap-3 overflow-y-auto border-r border-white/10 bg-black/25 p-3 backdrop-blur-xl">
        <Link to="/" className="px-2 pt-1"><Logo /></Link>
        <div className="glass !rounded-2xl px-3 py-2"><div className="text-[0.65rem] uppercase tracking-widest text-mute">Barbearia</div>{orgPicker}</div>
        <nav aria-label="Seções" className="flex-1 space-y-3">
          {groups.map(([g, items]) => (
            <div key={g} className="space-y-0.5"><div className="px-3 text-[0.65rem] uppercase tracking-widest text-mute/80">{g}</div>
              {items.map((i) => <NavLink key={i.to} to={`/app/${i.to}`} className={({ isActive }) => (isActive ? "on" : "")}><i.icon size={19} />{i.label}</NavLink>)}
            </div>
          ))}
        </nav>
        <div className="side space-y-0.5 border-t border-white/10 pt-2"><Link to="/conta"><ShieldCheck size={19} />Privacidade e segurança</Link><Link to="/c"><User size={19} />Visão de cliente</Link><button className="flex min-h-11 w-full items-center gap-3 rounded-2xl px-3 text-left text-sm text-mute hover:bg-white/10" onClick={() => auth.signOut()}><LogOut size={19} />Sair</button></div>
      </aside>

      <div className="mx-auto max-w-5xl px-4 pb-28 pt-[max(1rem,env(safe-area-inset-top))] lg:pb-10">
        <header className="only-mobile mb-3 flex items-center justify-between gap-2">
          <Link to="/"><Logo /></Link>
          <div className="min-w-0 max-w-[55%]">{orgPicker}</div>
        </header>
        {!auth.me?.user.emailVerified && <div className="mb-3"><Notice kind="warn">Seu e-mail ainda não foi confirmado. <button className="underline" onClick={() => auth.reloadUser()}>Já confirmei</button></Notice></div>}
        {err && <Notice kind="error">{err}</Notice>}
        {seg && seg !== "inicio" && <div className="-mt-1 mb-1"><BackButton fallback="/app/inicio" className="-ml-2" /></div>}
        {blocked ? <Navigate to="/app/inicio" replace /> : !ctx ? <Spinner /> : (
          <AdminContext.Provider value={ctx}>
          <AiSetupGate key={orgId}>
          <Routes>
            <Route index element={<Navigate to="/app/inicio" replace />} />
            <Route path="inicio" element={<Home />} />
            <Route path="agenda" element={<Agenda />} />
            <Route path="comandas" element={<Comandas />} />
            <Route path="profissionais" element={<Professionals />} />
            <Route path="servicos" element={<Services />} />
            <Route path="clientes" element={<Customers />} />
            <Route path="acessos" element={<Team />} />
            <Route path="relatorios" element={<Reports />} />
            <Route path="indicadores" element={<Indicators />} />
            <Route path="clube" element={<Club />} />
            <Route path="personalizar" element={<Personalize />} />
            <Route path="aparencia" element={<AppearancePage />} />
            <Route path="estudio" element={<Studio />} />
            <Route path="site" element={<SiteBuilder />} />
            <Route path="financeiro" element={<Finance />} />
            <Route path="estoque" element={<Stock />} />
            <Route path="conversas" element={<Chat />} />
            <Route path="campanhas" element={<Marketing />} />
            <Route path="automacao" element={<Automation />} />
            <Route path="ia" element={<Intelligence />} />
            <Route path="rede" element={<NetworkTab />} />
            <Route path="plano" element={<PlanTab />} />
            <Route path="avisos" element={<Notifications />} />
            <Route path="ajustes" element={<Settings />} />
            <Route path="*" element={<Notice>Página não encontrada.</Notice>} />
          </Routes>
          </AiSetupGate>
          </AdminContext.Provider>
        )}
      </div>

      <nav className="bar only-mobile" aria-label="Navegação"><div className="mx-auto grid max-w-xl" style={{ gridTemplateColumns: `repeat(${bottom.length + 1}, minmax(0, 1fr))` }}>
        {bottom.map((i) => <NavLink key={i.to} to={`/app/${i.to}`} className={({ isActive }) => (isActive ? "on" : "")}><i.icon size={22} />{i.short ?? i.label}</NavLink>)}
        <button className={moreOn || moreOpen ? "on" : ""} onClick={() => setMoreOpen(true)}><Menu size={22} />Mais</button>
      </div></nav>
      {moreOpen && (
        <Modal title="Menu" onClose={() => setMoreOpen(false)}>
          <div className="grid grid-cols-3 gap-2">
            {more.map((i) => <Link key={i.to} to={`/app/${i.to}`} onClick={() => setMoreOpen(false)} className="glass flex flex-col items-center gap-1.5 !rounded-2xl p-3 text-center text-xs"><Ico icon={i.icon} tone={i.tone} size={40} />{i.label}</Link>)}
            <Link to="/conta" className="glass flex flex-col items-center gap-1.5 !rounded-2xl p-3 text-center text-xs"><Ico icon={ShieldCheck} tone="green" size={40} />Privacidade e segurança</Link>
            <Link to="/c" className="glass flex flex-col items-center gap-1.5 !rounded-2xl p-3 text-center text-xs"><Ico icon={User} tone="slate" size={40} />Visão de cliente</Link>
            <button onClick={() => auth.signOut()} className="glass flex flex-col items-center gap-1.5 !rounded-2xl p-3 text-center text-xs"><Ico icon={LogOut} tone="red" size={40} />Sair</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Notifications() {
  const [d, setD] = useState<{ notifications: { id: string; title: string; body: string | null; read_at: string | null; created_at: string }[]; unread: number } | null>(null);
  const { error, setError } = useAsync();
  const load = useCallback(() => api<typeof d>("/me/notifications", { auth: true }).then(setD).catch((e) => setError(errMsg(e))), [setError]);
  useEffect(() => { void load(); }, [load]);
  return (
    <div className="space-y-3">
      {error && <Notice kind="error">{error}</Notice>}
      {d && d.unread > 0 && <Button variant="ghost" onClick={async () => { await api("/me/notifications/read-all", { method: "POST", auth: true, body: {} }); await load(); }}>Marcar todas como lidas</Button>}
      {!d ? <Spinner /> : d.notifications.length === 0 ? <Notice>Sem avisos.</Notice> : d.notifications.map((n) => (
        <Card key={n.id} className={n.read_at ? "opacity-60" : ""}><div className="font-medium">{n.title}</div><div className="text-sm text-mute">{n.body}</div><div className="text-xs text-mute">{fmtDateTime(n.created_at)}</div></Card>
      ))}
      <PushToggle />
      <p className="text-xs text-mute">Avisos internos do painel. WhatsApp não está disponível; e-mail e push dependem de configuração no servidor.</p>
    </div>
  );
}
