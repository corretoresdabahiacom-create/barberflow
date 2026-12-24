import { useEffect, useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { Button, Card, Field, Input, Notice, Spinner, useAsync } from "../components/ui";
import { authErrorMessage, isStaff, useAuth } from "../lib/auth";
import { api } from "../lib/api";
import { passwordLeaked, passwordProblem, PASSWORD_MIN } from "../lib/password";
import { LEGAL_VERSION } from "../content/legal";
import { Shell } from "./PublicBooking";

/** Espera crescente depois de erros seguidos (3º erro: 5 s, 4º: 10 s, 5º: 20 s… até 5 min). O bloqueio forte é o do Firebase. */
const backoffMs = (fails: number) => (fails < 3 ? 0 : Math.min(5000 * 2 ** (fails - 3), 5 * 60_000));

export function Login() {
  const auth = useAuth();
  const [params] = useSearchParams();
  const [mode, setMode] = useState<"in" | "up">(params.get("novo") ? "up" : "in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [agree, setAgree] = useState(false);
  const [fails, setFails] = useState(0);
  const [waitUntil, setWaitUntil] = useState(0);
  const [tick, setTick] = useState(Date.now());
  const { busy, error, setError, run } = useAsync();
  // Só caminho interno ("/x"); "//site", "/\\site" ou "https://…" viram o destino padrão (evita redirecionar para site de fora).
  const asked = params.get("next") ?? "";
  const next = /^\/(?![/\\])/.test(asked) ? asked : params.get("novo") ? "/app?novo=1" : "/c";

  useEffect(() => {
    if (waitUntil <= Date.now()) return;
    const t = setInterval(() => setTick(Date.now()), 500);
    return () => clearInterval(t);
  }, [waitUntil]);
  const waitSec = Math.max(0, Math.ceil((waitUntil - tick) / 1000));

  if (auth.user && auth.ready && auth.meError) {
    return (
      <Shell title="Quase lá">
        <Card className="space-y-3">
          <Notice kind="error">Você entrou, mas não conseguimos carregar sua conta: {auth.meError}</Notice>
          <p className="text-xs text-mute">Se o problema persistir, avise o suporte: o servidor pode estar sem o banco de dados preparado.</p>
          <Button className="w-full" onClick={() => void auth.refreshMe()}>Tentar de novo</Button>
          <Button variant="ghost" className="w-full" onClick={() => void auth.signOut()}>Sair</Button>
        </Card>
      </Shell>
    );
  }
  // Sessão aberta mas perfil ainda carregando: espera (senão o dono cairia na tela de cliente).
  if (auth.user && !auth.me) return <Shell title="Entrando…"><Spinner /></Shell>;
  if (auth.user && auth.ready) return <Navigate to={isStaff(auth.me) ? "/app/inicio" : next} replace />;
  if (!auth.configured) {
    return <Shell title="Entrar"><Notice kind="warn">Login indisponível: a configuração do Firebase ainda não foi feita neste ambiente (variáveis VITE_FIREBASE_*). Veja docs/INFRASTRUCTURE.md.</Notice></Shell>;
  }

  // Segundo passo: código do aplicativo autenticador (2FA)
  if (auth.mfaPending) {
    return (
      <Shell title="Verificação em duas etapas">
        <Card className="space-y-3"><form className="space-y-3" noValidate onSubmit={(e) => { e.preventDefault(); if (busy) return; void run(async () => { await auth.verifyMfa(code.trim()); }); }}>
          <p className="text-sm text-mute">Abra o aplicativo autenticador e digite o código de 6 números. Perdeu o celular? Use um dos códigos de recuperação.</p>
          <Field label="Código"><Input name="otp" inputMode="text" autoComplete="one-time-code" autoCapitalize="characters" spellCheck={false} maxLength={16} value={code} onChange={(e) => setCode(e.target.value)} /></Field>
          {error && <Notice kind="error">{error}</Notice>}
          <Button type="submit" className="w-full" disabled={busy || code.trim().length < 6}>{busy ? "Conferindo…" : "Confirmar"}</Button>
          <Button type="button" variant="ghost" className="w-full" onClick={() => void auth.signOut()}>Cancelar e sair</Button>
        </form></Card>
      </Shell>
    );
  }

  const pwProblem = mode === "up" ? passwordProblem(password, { email, name }) : null;
  // Criar conta (e o Google, que pode criar conta) exige marcar o aceite; entrar numa conta existente não.
  const canSubmit = email.includes("@") && password.length >= (mode === "up" ? PASSWORD_MIN : 1) && !pwProblem && (mode === "in" || (name.trim().length >= 2 && agree)) && waitSec === 0;
  const wrap = (fn: () => Promise<void>) => run(async () => {
    try { await fn(); setFails(0); } catch (e) {
      const n = fails + 1; setFails(n);
      const ms = backoffMs(n); if (ms) setWaitUntil(Date.now() + ms);
      throw new Error(authErrorMessage(e));
    }
  });
  /** Registra no servidor a versão dos Termos aceita. Falha aqui não impede o login (o aceite é pedido de novo no próximo cadastro). */
  const recordAcceptance = async () => { if (agree) await api("/me/terms", { method: "POST", auth: true, body: { version: LEGAL_VERSION } }).catch(() => undefined); };
  const submit = () => wrap(async () => {
    if (mode === "up") {
      if (await passwordLeaked(password)) throw new Error("leaked");
      await auth.signUp(name.trim(), email.trim(), password);
    } else await auth.signIn(email.trim(), password);
    await recordAcceptance();
  });

  return (
    <Shell title={mode === "in" ? "Entrar" : "Criar conta"}>
      <Card className="space-y-3"><form className="space-y-3" noValidate onSubmit={(e) => { e.preventDefault(); if (!canSubmit || busy) return; void submit().catch(() => undefined); }}>
        {mode === "up" && <Field label="Nome"><Input name="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={120} /></Field>}
        <Field label="E-mail"><Input name="email" type="email" inputMode="email" autoCapitalize="none" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={254} /></Field>
        <Field label="Senha"><Input name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "in" ? "current-password" : "new-password"} maxLength={128} /></Field>
        {mode === "up" && password && pwProblem && <p className="text-xs text-warn">{pwProblem}</p>}
        {mode === "up" && (
          <label className="flex min-h-11 items-start gap-2 text-sm">
            <input type="checkbox" name="terms" className="mt-0.5 size-5 shrink-0" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span>Li e aceito os <Link to="/termos" target="_blank" className="underline">Termos de Uso</Link> (incluindo preço, renovação, cancelamento e reembolso). Sei como meus dados são tratados pela <Link to="/privacidade" target="_blank" className="underline">Política de Privacidade</Link>.</span>
          </label>
        )}
        {error && <Notice kind="error">{error === "leaked" ? "Essa senha já apareceu em vazamentos de outros sites. Por segurança, escolha outra." : error}</Notice>}
        {waitSec > 0 && <Notice kind="warn">Por segurança, aguarde {waitSec} s para tentar de novo.</Notice>}
        {msg && <Notice kind="ok">{msg}</Notice>}
        <Button type="submit" className="w-full" disabled={busy || !canSubmit}>
          {busy ? "Aguarde…" : mode === "in" ? "Entrar" : "Criar conta"}
        </Button>
        {mode === "in" && <p className="text-xs text-mute">Ao entrar você continua sujeito aos <Link to="/termos" className="underline">Termos</Link> e à <Link to="/privacidade" className="underline">Política de Privacidade</Link>.</p>}
        <Button type="button" variant="ghost" className="w-full" disabled={busy || (mode === "up" && !agree) || waitSec > 0} onClick={() => void wrap(async () => { await auth.signInGoogle(); await recordAcceptance(); }).catch(() => undefined)}>Continuar com Google</Button>
        {mode === "up" && !agree && <p className="text-xs text-mute">Para continuar, marque o aceite acima.</p>}
        <div className="flex justify-between text-sm">
          <button type="button" className="text-amber underline" onClick={() => { setMode(mode === "in" ? "up" : "in"); setError(null); }}>{mode === "in" ? "Criar conta" : "Já tenho conta"}</button>
          {mode === "in" && <button type="button" className="text-mute underline" disabled={!email.includes("@")} onClick={() => void run(async () => { await auth.resetPassword(email.trim()); setMsg("Se houver uma conta com este e-mail, enviamos um link para criar uma nova senha. O link vale por 1 hora e só pode ser usado uma vez."); })}>Esqueci a senha</button>}
        </div>
      </form></Card>
    </Shell>
  );
}
