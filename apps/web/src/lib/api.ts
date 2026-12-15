export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}

/** `auth` é mantido por compatibilidade: a sessão vai sozinha no cookie HttpOnly (mesma origem). */
interface Opts { method?: string; body?: unknown; auth?: boolean; headers?: Record<string, string> }

const listeners = new Set<(code: string) => void>();
/** Avisado quando a API responde que a sessão acabou (para o app voltar à tela de login). */
export function onSessionLost(fn: (code: string) => void): () => void { listeners.add(fn); return () => listeners.delete(fn); }

export async function api<T = any>(path: string, opts: Opts = {}): Promise<T> {
  const headers: Record<string, string> = { ...(opts.headers ?? {}) };
  if (opts.body !== undefined) headers["Content-Type"] = "application/json";
  let res: Response;
  try {
    res = await fetch(`/api${path}`, { method: opts.method ?? "GET", headers, credentials: "same-origin", body: opts.body === undefined ? undefined : JSON.stringify(opts.body) });
  } catch {
    throw new ApiError(0, "network", "Sem conexão com o servidor. Verifique sua internet.");
  }
  const text = await res.text();
  let data: any = null;
  try { data = text ? JSON.parse(text) : null; } catch { /* resposta não-JSON */ }
  if (!res.ok) {
    const code = data?.error?.code ?? "error";
    if (res.status === 401 && opts.auth && ["session_expired", "session_revoked", "unauthenticated"].includes(code)) for (const l of listeners) l(code);
    throw new ApiError(res.status, code, data?.error?.message ?? "Algo deu errado. Tente novamente.");
  }
  return data as T;
}

export const errMsg = (e: unknown): string => (e instanceof Error ? e.message : "Algo deu errado.");

export function newIdemKey(): string {
  return crypto.randomUUID();
}
