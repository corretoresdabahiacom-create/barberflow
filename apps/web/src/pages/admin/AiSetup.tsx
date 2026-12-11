import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Cpu } from "lucide-react";
import { Button, Card, Notice, Spinner, useAsync } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { AiProviders } from "./AiProviders";
import { orgPath, useAdmin } from "./ctx";

const skipKey = (orgId: string) => `naregua:ai-setup-skip:${orgId}`;
const skipped = (orgId: string) => { try { return sessionStorage.getItem(skipKey(orgId)) === "1"; } catch { return false; } };
/** Mantido por compatibilidade: a regra agora vale para TODA barbearia sem chaves, não só para as recém-criadas. */
export function markAiSetupPending(_orgId: string): void { /* sem efeito */ }

/**
 * Passo obrigatório depois de criar a barbearia: cada barbearia usa as PRÓPRIAS chaves de IA (guardadas cifradas, por organização).
 * Só o proprietário vê. Só dá para pular se o servidor ainda não puder guardar chaves.
 */
export function AiSetupGate({ children }: { children: ReactNode }) {
  const { orgId, can } = useAdmin();
  const [active, setActive] = useState(() => can("org.manage") && !skipped(orgId));
  const [info, setInfo] = useState<{ count: number; canStoreKeys: boolean } | null>(null);
  const shown = useRef(false);
  const { busy, error, setError, run } = useAsync();
  const load = useCallback(() => api<{ providers: unknown[]; canStoreKeys: boolean }>(orgPath(orgId, "/ai/providers"), { auth: true }).then((r) => { setInfo({ count: r.providers.length, canStoreKeys: r.canStoreKeys }) }).catch((e) => setError(errMsg(e))), [orgId, setError]);
  useEffect(() => { if (active) void load(); }, [active, load]);
  if (!active) return <>{children}</>;
  // quem já tem chave cadastrada segue direto; quem não tem passa pelo passo (e fecha ao concluir)
  if (info && info.count === 0) shown.current = true;
  if (info && info.count > 0 && !shown.current) return <>{children}</>;
  if (!info) return error ? <Notice kind="error">{error}</Notice> : <Spinner />;

  const finish = async () => {
    const ok = await run(() => api(orgPath(orgId, "/ai/settings"), { method: "PUT", auth: true, body: { enabled: true, dailyQuota: 20, styleEnabled: true } }));
    if (ok) setActive(false);
  };
  return (
    <div className="space-y-4">
      <div><h1 className="flex items-center gap-2 text-2xl font-bold"><Cpu size={24} />Configure a IA da sua barbearia</h1>
        <p className="text-sm text-mute">Cada barbearia usa as próprias chaves de IA. Elas ficam guardadas cifradas e valem só para esta barbearia. Cadastre ao menos uma para liberar o Estúdio, o Monte seu visual, textos de campanha e indicadores com IA. Há opções com plano grátis.</p></div>
      {error && <Notice kind="error">{error}</Notice>}
      {!info.canStoreKeys && <Notice kind="warn">O servidor ainda não está pronto para guardar chaves (falta o segredo <code>AI_KEY_SECRET</code>). Configure-o e volte aqui; por enquanto você pode seguir.</Notice>}
      <AiProviders onChange={load} />
      <Card className="flex flex-wrap items-center gap-2">
        <Button disabled={busy || info.count < 1} onClick={finish}>{info.count < 1 ? "Cadastre uma chave para continuar" : "Concluir e ativar a IA"}</Button>
        {!info.canStoreKeys && <Button variant="ghost" onClick={() => { try { sessionStorage.setItem(skipKey(orgId), "1"); } catch { /* ok */ } setActive(false); }}>Configurar depois</Button>}
      </Card>
    </div>
  );
}
