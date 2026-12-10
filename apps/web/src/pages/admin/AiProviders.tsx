import { useCallback, useEffect, useState } from "react";
import { Button, Card, Field, Input, Notice, Select, Spinner, useAsync } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { orgPath, useAdmin } from "./ctx";

interface Prov { id: string; kind: string; label: string; model: string; baseUrl: string | null; keyHint: string; position: number; enabled: boolean; lastStatus: string | null; lastUsedAt: string | null }
interface List { providers: Prov[]; canStoreKeys: boolean; max: number }

const KINDS: Record<string, { name: string; model: string; where: string; url?: string; as?: string }> = {
  gemini: { name: "Google Gemini (tem plano grátis)", model: "gemini-2.5-flash", where: "Crie a chave em aistudio.google.com/apikey" },
  groq: { name: "Groq (tem plano grátis)", model: "llama-3.3-70b-versatile", where: "Crie a chave em console.groq.com/keys" },
  openrouter: { name: "OpenRouter (modelos grátis)", model: "openrouter/free", where: "Crie a chave em openrouter.ai/keys" },
  xai: { name: "Grok / xAI (pago)", model: "", where: "A API do Grok é paga por uso. Crie a chave em console.x.ai" },
  mistral: { name: "Mistral (tem plano grátis)", model: "mistral-small-latest", where: "Crie a chave em console.mistral.ai", url: "https://api.mistral.ai/v1", as: "openai_compatible" },
  cerebras: { name: "Cerebras (tem plano grátis)", model: "llama-3.3-70b", where: "Crie a chave em cloud.cerebras.ai", url: "https://api.cerebras.ai/v1", as: "openai_compatible" },
  openai_compatible: { name: "Outro (compatível com OpenAI)", model: "", where: "Serve para Mistral, DeepSeek, Together, Cerebras e outros. Informe o endereço base (https) e o modelo.", url: "https://api.provedor.com/v1" },
};

export function friendlyStatus(s: string | null): { text: string; tone: "ok" | "bad" | "idle" } {
  if (!s) return { text: "Ainda não usado", tone: "idle" };
  if (s === "ok") return { text: "Funcionando", tone: "ok" };
  const map: Record<string, string> = {
    http_401: "Chave recusada", http_403: "Chave sem permissão", http_404: "Modelo ou endereço não encontrado", http_429: "Limite do provedor atingido",
    http_400: "Pedido recusado (confira o modelo)", timeout: "Demorou demais", empty: "Respondeu vazio", key_unreadable: "Chave ilegível: cadastre de novo", error: "Falhou",
  };
  return { text: map[s] ?? (s.startsWith("http_5") ? "Provedor fora do ar" : `Falhou (${s})`), tone: "bad" };
}

export function AiProviders({ onChange }: { onChange: () => void }) {
  const { orgId } = useAdmin();
  const [data, setData] = useState<List | null>(null);
  const [kind, setKind] = useState("gemini");
  const [f, setF] = useState({ label: "", model: "", baseUrl: "", apiKey: "" });
  const [rekey, setRekey] = useState<{ id: string; key: string } | null>(null);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);
  const [testing, setTesting] = useState<string | null>(null);
  const { busy, error, setError, run } = useAsync();
  const base = orgPath(orgId, "/ai/providers");
  const load = useCallback(() => api<List>(base, { auth: true }).then(setData).catch((e) => setError(errMsg(e))), [base, setError]);
  useEffect(() => { void load(); }, [load]);
  const after = async () => { await load(); onChange(); };
  if (!data) return error ? <Notice kind="error">{error}</Notice> : <Spinner />;

  const k = KINDS[kind]!;
  const needModel = !k.model;
  const isCompat = (k.as ?? kind) === "openai_compatible";
  const canAdd = data.canStoreKeys && f.label.trim().length >= 2 && f.apiKey.trim().length >= 8 && (!needModel || f.model.trim().length >= 2) && (!isCompat || k.url !== undefined && kind !== "openai_compatible" || f.baseUrl.trim().startsWith("https://")) && data.providers.length < data.max;
  const move = async (i: number, d: -1 | 1) => {
    const ids = data.providers.map((p) => p.id);
    const j = i + d;
    if (j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j]!, ids[i]!];
    if (await run(() => api(`${base}/order`, { method: "PUT", auth: true, body: { ids } }))) await after();
  };

  return (
    <Card className="space-y-3">
      <div>
        <h3 className="font-semibold">Provedores de IA</h3>
        <p className="text-sm text-mute">Adicione quantos quiser. A IA usa o <b>primeiro</b> da lista; se ele falhar (limite do plano grátis, chave inválida, fora do ar), o <b>próximo assume</b> automaticamente. Por último entra a <b>IA gratuita da Cloudflare</b> (já inclusa, sem chave), para texto e também para fotos — assim a IA quase nunca fica parada.</p>
      </div>
      {error && <Notice kind="error">{error}</Notice>}
      {!data.canStoreKeys && (
        <Notice kind="warn">Enquanto isso, a IA gratuita da Cloudflare já funciona sem chave. Para guardar as <i>suas</i> chaves com segurança falta uma configuração no servidor: crie o Secret <b>AI_KEY_SECRET</b> no Cloudflare (Workers → barberflow → Settings → Variables and Secrets) com um texto aleatório de 32+ caracteres (ex.: gerado com <code>openssl rand -base64 32</code>) e publique de novo.</Notice>
      )}

      {data.providers.length === 0 ? <p className="text-sm text-mute">Nenhum provedor cadastrado ainda.</p> : (
        <ol className="space-y-2">
          {data.providers.map((p, i) => {
            const st = friendlyStatus(p.lastStatus);
            return (
              <li key={p.id} className={`rounded-2xl border border-white/15 bg-black/20 p-3 ${p.enabled ? "" : "opacity-60"}`}>
                <div className="flex items-start gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/10 text-sm font-semibold">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{p.label} {!p.enabled && <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-mute">desativado</span>}</p>
                    <p className="truncate text-xs text-mute">{KINDS[p.kind]?.name.split(" (")[0]} · {p.model}{p.baseUrl ? ` · ${new URL(p.baseUrl).hostname}` : ""} · chave ••••{p.keyHint}</p>
                    <p className={`text-xs ${st.tone === "ok" ? "text-ok" : st.tone === "bad" ? "text-bad" : "text-mute"}`}>{st.text}</p>
                  </div>
                  <div className="flex shrink-0 flex-col gap-1">
                    <button type="button" aria-label="Subir na ordem" className="pill size-9 text-sm disabled:opacity-30" disabled={busy || i === 0} onClick={() => move(i, -1)}>↑</button>
                    <button type="button" aria-label="Descer na ordem" className="pill size-9 text-sm disabled:opacity-30" disabled={busy || i === data.providers.length - 1} onClick={() => move(i, 1)}>↓</button>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button variant="ghost" disabled={busy || testing === p.id} onClick={async () => {
                    setTesting(p.id);
                    const r = await run(() => api<{ ok: boolean; error?: string }>(`${base}/${p.id}/test`, { method: "POST", auth: true, body: {} }));
                    setTesting(null);
                    if (r && !r.ok) setError(`Teste falhou: ${friendlyStatus(r.error ?? "error").text}.`);
                    await after();
                  }}>{testing === p.id ? "Testando…" : "Testar"}</Button>
                  <Button variant="ghost" disabled={busy} onClick={async () => { if (await run(() => api(`${base}/${p.id}`, { method: "PATCH", auth: true, body: { enabled: !p.enabled } }))) await after(); }}>{p.enabled ? "Desativar" : "Ativar"}</Button>
                  <Button variant="ghost" disabled={busy} onClick={() => setRekey(rekey?.id === p.id ? null : { id: p.id, key: "" })}>Trocar chave</Button>
                  <Button variant="ghost" disabled={busy} onClick={async () => {
                    if (confirmDel !== p.id) { setConfirmDel(p.id); return; }
                    setConfirmDel(null);
                    if (await run(() => api(`${base}/${p.id}`, { method: "DELETE", auth: true }))) await after();
                  }}>{confirmDel === p.id ? "Confirmar remoção" : "Remover"}</Button>
                </div>
                {rekey?.id === p.id && (
                  <div className="mt-2 flex items-end gap-2">
                    <Field label="Nova chave"><Input type="password" autoComplete="off" value={rekey.key} onChange={(e) => setRekey({ id: p.id, key: e.target.value })} /></Field>
                    <Button disabled={busy || rekey.key.trim().length < 8} onClick={async () => { if (await run(() => api(`${base}/${p.id}`, { method: "PATCH", auth: true, body: { apiKey: rekey.key.trim() } }))) { setRekey(null); await after(); } }}>Salvar</Button>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}

      <form className="space-y-2 rounded-2xl border border-white/15 p-3" autoComplete="off" onSubmit={async (e) => {
        e.preventDefault();
        if (!canAdd || busy) return;
        const body: Record<string, string> = { kind: k.as ?? kind, label: f.label.trim(), apiKey: f.apiKey.trim() };
        if (f.model.trim()) body.model = f.model.trim(); else if (k.as) body.model = k.model;
        if (isCompat) body.baseUrl = (kind !== "openai_compatible" ? k.url! : f.baseUrl.trim());
        if (await run(() => api(base, { method: "POST", auth: true, body }))) { setF({ label: "", model: "", baseUrl: "", apiKey: "" }); await after(); }
      }}>
        <h4 className="text-sm font-semibold">Adicionar provedor ({data.providers.length}/{data.max})</h4>
        <Field label="Tipo" hint={k.where}>
          <Select value={kind} onChange={(e) => { setKind(e.target.value); setF({ ...f, model: "", baseUrl: "" }); }}>
            {Object.entries(KINDS).map(([id, v]) => <option key={id} value={id}>{v.name}</option>)}
          </Select>
        </Field>
        <Field label="Apelido" hint="Só para você reconhecer na lista."><Input value={f.label} maxLength={40} onChange={(e) => setF({ ...f, label: e.target.value })} placeholder={kind === "gemini" ? "Gemini principal" : "Meu provedor"} /></Field>
        {kind === "openai_compatible" && <Field label="Endereço base (https)"><Input inputMode="url" autoCapitalize="none" spellCheck={false} value={f.baseUrl} onChange={(e) => setF({ ...f, baseUrl: e.target.value })} placeholder={k.url} /></Field>}
        <Field label={needModel ? "Modelo" : "Modelo (opcional)"} hint={needModel ? "Veja o nome exato no site do provedor." : `Padrão: ${k.model}`}><Input autoCapitalize="none" spellCheck={false} value={f.model} onChange={(e) => setF({ ...f, model: e.target.value })} placeholder={k.model || "nome-do-modelo"} /></Field>
        <Field label="Chave de API" hint="Fica cifrada no servidor e nunca é mostrada de novo."><Input type="password" autoComplete="off" autoCapitalize="none" spellCheck={false} value={f.apiKey} onChange={(e) => setF({ ...f, apiKey: e.target.value })} /></Field>
        <Button type="submit" className="w-full" disabled={busy || !canAdd}>Adicionar</Button>
      </form>
      <p className="text-xs text-mute">Cada chamada pode demorar até 15 s por provedor; o conjunto desiste após cerca de 55 s no total. Planos grátis de alguns provedores podem usar o texto enviado para melhorar produtos deles.</p>
    </Card>
  );
}
