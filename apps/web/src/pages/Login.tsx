import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { Button, Card, Field, Input, Notice, useAsync } from "../components/ui";
import { authErrorMessage, useAuth } from "../lib/auth";
import { api } from "../lib/api";
import { LEGAL_VERSION } from "../content/legal";
import { Shell } from "./PublicBooking";

export function Login() {
  const auth = useAuth();
  const [params] = useSearchParams();
  const [mode, setMode] = useState<"in" | "up">(params.get("novo") ? "up" : "in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [agree, setAgree] = useState(false);
  const { busy, error, setError, run } = useAsync();
  const next = params.get("next") || (params.get("novo") ? "/app" : "/c");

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
  if (auth.user && auth.ready) return <Navigate to={auth.me && auth.me.memberships.length > 0 ? "/app" : next} replace />;
  if (!auth.configured) {
    return <Shell title="Entrar"><Notice kind="warn">Login indisponível: a configuração do Firebase ainda não foi feita neste ambiente (variáveis VITE_FIREBASE_*). Veja docs/INFRASTRUCTURE.md.</Notice></Shell>;
  }
  // Criar conta (e o Google, que pode criar conta) exige marcar o aceite; entrar numa conta existente não.
  const canSubmit = email.includes("@") && password.length >= 6 && (mode === "in" || (name.trim().length >= 2 && agree));
  const wrap = (fn: () => Promise<void>) => run(async () => { try { await fn(); } catch (e) { throw new Error(authErrorMessage(e)); } });
  /** Registra no servidor a versão dos Termos aceita. Falha aqui não impede o login (o aceite é pedido de novo no próximo cadastro). */
  const recordAcceptance = async () => { if (agree) await api("/me/terms", { method: "POST", auth: true, body: { version: LEGAL_VERSION } }).catch(() => undefined); };

  return (
    <Shell title={mode === "in" ? "Entrar" : "Criar conta"}>
      <Card className="space-y-3"><form className="space-y-3" noValidate onSubmit={(e) => { e.preventDefault(); if (!canSubmit || busy) return; void wrap(async () => { await (mode === "in" ? auth.signIn(email.trim(), password) : auth.signUp(name.trim(), email.trim(), password)); await recordAcceptance(); }); }}>
        {mode === "up" && <Field label="Nome"><Input name="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></Field>}
        <Field label="E-mail"><Input name="email" type="email" inputMode="email" autoCapitalize="none" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></Field>
        <Field label="Senha"><Input name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "in" ? "current-password" : "new-password"} /></Field>
        <label className="flex min-h-11 items-start gap-2 text-sm">
          <input type="checkbox" name="terms" className="mt-0.5 size-5 shrink-0" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <span>Li e aceito os <Link to="/termos" target="_blank" className="underline">Termos de Uso</Link> (incluindo preço, renovação, cancelamento e reembolso) e a <Link to="/privacidade" target="_blank" className="underline">Política de Privacidade</Link>.</span>
        </label>
        {error && <Notice kind="error">{error}</Notice>}
        {msg && <Notice kind="ok">{msg}</Notice>}
        <Button type="submit" className="w-full" disabled={busy || !canSubmit}>
          {busy ? "Aguarde…" : mode === "in" ? "Entrar" : "Criar conta"}
        </Button>
        {!canSubmit && (email || password) && <p className="text-xs text-mute">{!email.includes("@") ? "Digite um e-mail válido." : password.length < 6 ? "A senha precisa ter pelo menos 6 caracteres." : name.trim().length < 2 ? "Informe seu nome." : "Marque que leu e aceita os Termos e a Política de Privacidade."}</p>}
        <Button type="button" variant="ghost" className="w-full" disabled={busy || !agree} onClick={() => wrap(async () => { await auth.signInGoogle(); await recordAcceptance(); })}>Continuar com Google</Button>
        {!agree && <p className="text-xs text-mute">Para continuar com o Google, marque o aceite acima.</p>}
        <div className="flex justify-between text-sm">
          <button type="button" className="text-amber underline" onClick={() => { setMode(mode === "in" ? "up" : "in"); setError(null); }}>{mode === "in" ? "Criar conta" : "Já tenho conta"}</button>
          {mode === "in" && <button type="button" className="text-mute underline" disabled={!email} onClick={() => wrap(async () => { await auth.resetPassword(email); setMsg("Se o e-mail existir, enviamos um link para redefinir a senha."); })}>Esqueci a senha</button>}
        </div>
      </form></Card>
    </Shell>
  );
}
