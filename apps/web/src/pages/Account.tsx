import QRCode from "qrcode";
import { useCallback, useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Button, Card, Field, Input, Notice, Select, Spinner, Textarea, useAsync } from "../components/ui";
import { ApiError, api, errMsg } from "../lib/api";
import { authErrorMessage, useAuth } from "../lib/auth";
import { Shell } from "./PublicBooking";

interface SessionItem { id: string; device: string; createdAt: string; lastSeenAt: string; current: boolean }
interface Security { mfa: { available: boolean; enabled: boolean; enabledAt: string | null; recoveryCodesLeft: number }; sessions: SessionItem[]; viaCookie: boolean }
interface PrivacyReq { protocol: string; kind: string; message: string | null; status: string; response: string | null; due_at: string; created_at: string }

const fmt = (iso: string) => new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
const KIND_LABEL: Record<string, string> = {
  access: "Saber quais dados vocês têm sobre mim", correction: "Corrigir dados", deletion: "Apagar dados", portability: "Levar meus dados para outro serviço",
  sharing_info: "Saber com quem meus dados são compartilhados", revoke_consent: "Retirar um consentimento", other: "Outro assunto",
};
const STATUS_LABEL: Record<string, string> = { open: "Aberto", in_progress: "Em análise", done: "Concluído", rejected: "Não atendido" };

/** Confirmação de identidade para ações sensíveis: senha de novo (ou Google) e, se ativa, o código 2FA. */
export function Reauth({ mfa, label, danger, onConfirm }: { mfa: boolean; label: string; danger?: boolean; onConfirm: (token: string, code?: string) => Promise<void> }) {
  const auth = useAuth();
  const [pw, setPw] = useState("");
  const [code, setCode] = useState("");
  const { busy, error, run } = useAsync();
  const go = (google: boolean) => run(async () => {
    let token: string;
    try { token = await auth.reauthenticate(google ? undefined : pw); } catch (e) { throw new Error(authErrorMessage(e)); }
    await onConfirm(token, mfa ? code.trim() : undefined);
  });
  return (
    <div className="space-y-2 rounded-xl border border-line p-3">
      <p className="text-xs text-mute">Por segurança, confirme que é você.</p>
      <Field label="Sua senha"><Input type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} maxLength={128} /></Field>
      {mfa && <Field label="Código do autenticador"><Input inputMode="text" autoComplete="one-time-code" value={code} onChange={(e) => setCode(e.target.value)} maxLength={16} /></Field>}
      {error && <Notice kind="error">{error}</Notice>}
      <div className="flex flex-wrap gap-2">
        <Button variant={danger ? "danger" : "primary"} disabled={busy || !pw || (mfa && code.trim().length < 6)} onClick={() => void go(false)}>{busy ? "Aguarde…" : label}</Button>
        <Button variant="ghost" disabled={busy || (mfa && code.trim().length < 6)} onClick={() => void go(true)}>Confirmar com Google</Button>
      </div>
    </div>
  );
}

/** Central de privacidade e segurança da conta (cliente e equipe): aparelhos, 2FA, dados, consentimentos, pedidos LGPD e exclusão. */
export function Account() {
  const auth = useAuth();
  const [sec, setSec] = useState<Security | null>(null);
  const [reqs, setReqs] = useState<PrivacyReq[]>([]);
  const [orgs, setOrgs] = useState<{ id: string; name: string }[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const { busy, error, setError, run } = useAsync();

  const load = useCallback(async () => {
    const [s, r, a] = await Promise.all([
      api<Security>("/me/security", { auth: true }),
      api<{ requests: PrivacyReq[] }>("/me/privacy-requests", { auth: true }),
      api<{ appointments: { organization_id: string; organization_name: string }[] }>("/me/appointments", { auth: true }).catch(() => ({ appointments: [] })),
    ]);
    setSec(s); setReqs(r.requests);
    const seen = new Map<string, string>();
    for (const x of a.appointments) seen.set(x.organization_id, x.organization_name);
    setOrgs([...seen].map(([id, name]) => ({ id, name })));
  }, []);
  useEffect(() => { if (auth.user) void load().catch((e) => setError(errMsg(e))); }, [auth.user, load, setError]);

  if (!auth.ready) return <Shell><Spinner /></Shell>;
  if (!auth.user) return <Navigate to="/entrar?next=/conta" replace />;
  const ok = (m: string) => { setMsg(m); setError(null); };
  const ownerOrgs = (auth.me?.memberships ?? []).filter((m) => m.role === "owner").filter((m, i, l) => l.findIndex((x) => x.organizationId === m.organizationId) === i);

  return (
    <Shell title="Privacidade e segurança" subtitle="Seus aparelhos, a verificação em duas etapas e os seus dados pessoais.">
      <Link to={auth.me && auth.me.memberships.length ? "/app" : "/c"} className="text-sm underline">← Voltar</Link>
      {msg && <Notice kind="ok">{msg}</Notice>}
      {error && <Notice kind="error">{error}</Notice>}
      {!sec ? <Spinner /> : (<>
        <Sessions sec={sec} reload={load} onMsg={ok} />
        <Mfa sec={sec} reload={load} onMsg={ok} />
      </>)}

      <Card className="space-y-2">
        <h2 className="font-semibold">Seus dados</h2>
        <p className="text-sm text-mute">Baixe uma cópia de tudo o que o NaRégua guarda sobre a sua conta (arquivo JSON, que pode ser aberto em qualquer editor de texto).</p>
        <Button variant="ghost" disabled={busy} onClick={() => void run(async () => {
          const data = await api("/me/export", { auth: true });
          const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
          const link = document.createElement("a"); link.href = url; link.download = `meus-dados-naregua-${new Date().toISOString().slice(0, 10)}.json`; link.click();
          setTimeout(() => URL.revokeObjectURL(url), 5000);
          ok("Arquivo com os seus dados baixado.");
        })}>Baixar meus dados</Button>
      </Card>

      {orgs.length > 0 && (
        <Card className="space-y-2">
          <h2 className="font-semibold">Promoções das barbearias</h2>
          <p className="text-sm text-mute">Avisos do seu agendamento continuam chegando. Aqui você deixa de receber promoções (você pode autorizar de novo no próximo agendamento).</p>
          {orgs.map((o) => (
            <div key={o.id} className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2 text-sm">
              <span>{o.name}</span>
              <Button variant="ghost" className="!min-h-9" disabled={busy} onClick={() => void run(async () => { await api("/me/consents/marketing", { method: "POST", auth: true, body: { organizationId: o.id, granted: false } }); ok(`Você não vai mais receber promoções de ${o.name}.`); })}>Não quero promoções</Button>
            </div>
          ))}
        </Card>
      )}

      <Requests reqs={reqs} reload={load} onMsg={ok} />

      {ownerOrgs.map((m) => <DeleteOrg key={m.organizationId} id={m.organizationId} name={m.organizationName} mfa={!!sec?.mfa.enabled} />)}
      <DeleteAccount mfa={!!sec?.mfa.enabled} owner={ownerOrgs.length > 0} />
    </Shell>
  );
}

function Sessions({ sec, reload, onMsg }: { sec: Security; reload: () => Promise<void>; onMsg: (m: string) => void }) {
  const auth = useAuth();
  const { busy, error, run } = useAsync();
  return (
    <Card className="space-y-2">
      <h2 className="font-semibold">Aparelhos conectados</h2>
      <p className="text-sm text-mute">Cada acesso vale por até 14 dias e encerra sozinho após 3 dias sem uso. Não reconhece algum? Encerre e troque a senha.</p>
      {error && <Notice kind="error">{error}</Notice>}
      <ul className="divide-y divide-white/10">
        {sec.sessions.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
            <div><div className="font-medium">{s.device}{s.current && <span className="ml-2 rounded-full bg-ok/20 px-2 py-0.5 text-[0.65rem] text-ok">este aparelho</span>}</div>
              <div className="text-xs text-mute">Entrou em {fmt(s.createdAt)} · último uso {fmt(s.lastSeenAt)}</div></div>
            {!s.current && <Button variant="ghost" className="!min-h-9" disabled={busy} onClick={() => void run(async () => { await api(`/me/sessions/${s.id}`, { method: "DELETE", auth: true }); await reload(); onMsg("Aparelho desconectado."); })}>Encerrar</Button>}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {sec.sessions.length > 1 && <Button variant="ghost" disabled={busy} onClick={() => void run(async () => { await api("/me/sessions/revoke-others", { method: "POST", auth: true }); await reload(); onMsg("Os outros aparelhos foram desconectados."); })}>Sair dos outros aparelhos</Button>}
        <Button variant="ghost" disabled={busy} onClick={() => void run(async () => { await api("/me/sessions/revoke", { method: "POST", auth: true }); await auth.signOut(); })}>Sair de todos os aparelhos</Button>
      </div>
    </Card>
  );
}

function Mfa({ sec, reload, onMsg }: { sec: Security; reload: () => Promise<void>; onMsg: (m: string) => void }) {
  const [setup, setSetup] = useState<{ secret: string; uri: string; qr: string } | null>(null);
  const [code, setCode] = useState("");
  const [codes, setCodes] = useState<string[] | null>(null);
  const [ask, setAsk] = useState(false);
  const { busy, error, run } = useAsync();
  if (!sec.mfa.available && !sec.mfa.enabled) {
    return <Card className="space-y-1"><h2 className="font-semibold">Verificação em duas etapas</h2><p className="text-sm text-mute">Ainda não disponível neste servidor.</p></Card>;
  }
  return (
    <Card className="space-y-2">
      <h2 className="font-semibold">Verificação em duas etapas {sec.mfa.enabled ? <span className="ml-1 rounded-full bg-ok/20 px-2 py-0.5 text-xs text-ok">ativa</span> : <span className="ml-1 rounded-full bg-warn/20 px-2 py-0.5 text-xs text-warn">desligada</span>}</h2>
      <p className="text-sm text-mute">Além da senha, pede um código de 6 números de um aplicativo autenticador (Google Authenticator, Microsoft Authenticator, Authy…). Mesmo que descubram sua senha, não entram sem o seu celular. Obrigatória para administradores da plataforma.</p>
      {error && <Notice kind="error">{error}</Notice>}
      {codes && (
        <div className="space-y-2 rounded-xl border border-warn/60 p-3">
          <p className="text-sm font-semibold">Guarde estes códigos de recuperação em lugar seguro (papel, gerenciador de senhas). Cada um vale uma vez, se você perder o celular. Eles não aparecem de novo.</p>
          <pre className="grid grid-cols-2 gap-1 font-mono text-sm">{codes.map((c) => <span key={c}>{c}</span>)}</pre>
          <Button variant="ghost" onClick={() => { void navigator.clipboard?.writeText(codes.join("\n")); }}>Copiar códigos</Button>
          <Button onClick={() => setCodes(null)}>Já guardei</Button>
        </div>
      )}
      {!sec.mfa.enabled && !setup && !ask && <Button onClick={() => setAsk(true)}>Ativar verificação em duas etapas</Button>}
      {!sec.mfa.enabled && !setup && ask && <Reauth mfa={false} label="Continuar" onConfirm={async (token) => {
        const r = await api<{ secret: string; uri: string }>("/me/mfa/setup", { method: "POST", auth: true, headers: { "X-Reauth-Token": token } });
        setSetup({ ...r, qr: await QRCode.toDataURL(r.uri, { margin: 2, width: 240 }) }); setAsk(false);
      }} />}
      {!sec.mfa.enabled && setup && (
        <div className="space-y-2">
          <p className="text-sm">1. No aplicativo autenticador, toque em adicionar e leia o QR code (ou digite a chave).</p>
          <img src={setup.qr} alt="QR code para o aplicativo autenticador" className="size-48 rounded-xl bg-white p-2" />
          <p className="break-all font-mono text-xs">{setup.secret.replace(/(.{4})/g, "$1 ").trim()}</p>
          <p className="text-sm">2. Digite o código de 6 números que aparece no aplicativo.</p>
          <Field label="Código"><Input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} /></Field>
          <Button disabled={busy || code.length !== 6} onClick={() => void run(async () => {
            const r = await api<{ recoveryCodes: string[] }>("/me/mfa/enable", { method: "POST", auth: true, body: { code } });
            setCodes(r.recoveryCodes); setSetup(null); setCode(""); await reload(); onMsg("Verificação em duas etapas ativada. Os outros aparelhos foram desconectados.");
          })}>Confirmar e ativar</Button>
        </div>
      )}
      {sec.mfa.enabled && (
        <div className="space-y-2">
          <p className="text-xs text-mute">Ativa desde {sec.mfa.enabledAt ? fmt(sec.mfa.enabledAt) : "—"} · {sec.mfa.recoveryCodesLeft} códigos de recuperação disponíveis.</p>
          <Field label="Código do autenticador (para gerar novos códigos ou desativar)"><Input inputMode="text" autoComplete="one-time-code" maxLength={16} value={code} onChange={(e) => setCode(e.target.value)} /></Field>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" disabled={busy || code.trim().length < 6} onClick={() => void run(async () => { const r = await api<{ recoveryCodes: string[] }>("/me/mfa/recovery-codes", { method: "POST", auth: true, body: { code: code.trim() } }); setCodes(r.recoveryCodes); setCode(""); await reload(); })}>Gerar novos códigos de recuperação</Button>
            <Button variant="ghost" disabled={busy || code.trim().length < 6} onClick={() => void run(async () => { await api("/me/mfa/disable", { method: "POST", auth: true, body: { code: code.trim() } }); setCode(""); await reload(); onMsg("Verificação em duas etapas desativada."); })}>Desativar</Button>
          </div>
        </div>
      )}
    </Card>
  );
}

function Requests({ reqs, reload, onMsg }: { reqs: PrivacyReq[]; reload: () => Promise<void>; onMsg: (m: string) => void }) {
  const [kind, setKind] = useState("access");
  const [text, setText] = useState("");
  const { busy, error, run } = useAsync();
  return (
    <Card className="space-y-2">
      <h2 className="font-semibold">Pedidos sobre os seus dados (LGPD)</h2>
      <p className="text-sm text-mute">Você pode pedir acesso, correção, exclusão, portabilidade, informação sobre compartilhamento ou retirar um consentimento. Respondemos em até 15 dias. Dados guardados por uma barbearia também podem ser pedidos diretamente a ela.</p>
      {error && <Notice kind="error">{error}</Notice>}
      <Field label="O que você precisa?"><Select value={kind} onChange={(e) => setKind(e.target.value)}>{Object.entries(KIND_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</Select></Field>
      <Field label="Detalhes (opcional)"><Textarea rows={3} maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} /></Field>
      <Button disabled={busy} onClick={() => void run(async () => {
        const r = await api<{ protocol: string }>("/me/privacy-requests", { method: "POST", auth: true, body: { kind, message: text.trim() || undefined } });
        setText(""); await reload(); onMsg(`Pedido registrado. Protocolo ${r.protocol}.`);
      })}>Enviar pedido</Button>
      {reqs.length > 0 && <ul className="divide-y divide-white/10 text-sm">{reqs.map((r) => (
        <li key={r.protocol} className="py-2"><div className="font-medium">{r.protocol} · {STATUS_LABEL[r.status] ?? r.status}</div>
          <div className="text-xs text-mute">{KIND_LABEL[r.kind] ?? r.kind} · aberto em {fmt(r.created_at)} · prazo {fmt(r.due_at)}</div>
          {r.response && <div className="mt-1 text-xs">Resposta: {r.response}</div>}</li>
      ))}</ul>}
    </Card>
  );
}

function DeleteOrg({ id, name, mfa }: { id: string; name: string; mfa: boolean }) {
  const auth = useAuth();
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState(false);
  if (done) return <Notice kind="ok">A barbearia {name} e os dados dela foram excluídos.</Notice>;
  return (
    <Card className="space-y-2">
      <h2 className="font-semibold">Excluir a barbearia {name}</h2>
      <p className="text-sm text-mute">Apaga a barbearia e todos os dados dela: clientes, agenda, financeiro, estoque e site. Não dá para desfazer. Antes, se quiser, exporte o que precisar. Fica guardado só o que a lei exige (registro de auditoria e pagamentos feitos à plataforma).</p>
      {!open ? <Button variant="ghost" onClick={() => setOpen(true)}>Quero excluir a barbearia</Button> : (
        <div className="space-y-2">
          <Field label={`Digite o nome exato: ${name}`}><Input value={confirm} onChange={(e) => setConfirm(e.target.value)} /></Field>
          {confirm.trim() === name && <Reauth mfa={mfa} danger label="Excluir barbearia" onConfirm={async (token, code) => {
            await api(`/orgs/${id}`, { method: "DELETE", auth: true, headers: { "X-Reauth-Token": token }, body: { confirmName: confirm.trim(), ...(code ? { code } : {}) } });
            setDone(true); await auth.refreshMe();
          }} />}
        </div>
      )}
    </Card>
  );
}

function DeleteAccount({ mfa, owner }: { mfa: boolean; owner: boolean }) {
  const auth = useAuth();
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState("");
  const [orgsToo, setOrgsToo] = useState(false);
  const [customerData, setCustomerData] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  return (
    <Card className="space-y-2 !border-bad/40">
      <h2 className="font-semibold">Excluir minha conta</h2>
      <p className="text-sm text-mute">Apaga seu login e seus dados pessoais no NaRégua: nome, e-mail, aparelhos, notificações e vínculos. É tão simples quanto criar a conta e não dá para desfazer.</p>
      {!open ? <Button variant="ghost" onClick={() => setOpen(true)}>Quero excluir minha conta</Button> : (
        <div className="space-y-2">
          <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-0.5 size-5" checked={customerData} onChange={(e) => setCustomerData(e.target.checked)} /><span>Também apagar meu cadastro de cliente nas barbearias (nome, telefone e e-mail). Os horários ficam no histórico delas sem me identificar.</span></label>
          {owner && <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-0.5 size-5" checked={orgsToo} onChange={(e) => setOrgsToo(e.target.checked)} /><span>Sou o único dono de uma barbearia: excluir também a barbearia e todos os dados dela.</span></label>}
          <Field label="Digite EXCLUIR para confirmar"><Input value={confirm} onChange={(e) => setConfirm(e.target.value)} autoCapitalize="characters" /></Field>
          {err && <Notice kind="error">{err}</Notice>}
          {confirm === "EXCLUIR" && <Reauth mfa={mfa} danger label="Excluir minha conta" onConfirm={async (token, code) => {
            try {
              await api("/me/account", { method: "DELETE", auth: true, headers: { "X-Reauth-Token": token }, body: { confirm: "EXCLUIR", customerData, ownedOrganizations: orgsToo, ...(code ? { code } : {}) } });
            } catch (e) { if (e instanceof ApiError) { setErr(e.message); return; } throw e; }
            await auth.deleteLogin();
            window.location.assign("/?conta-excluida=1");
          }} />}
        </div>
      )}
    </Card>
  );
}
