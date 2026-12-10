import type { AiClient, AiRequest, AiResult, Env, OrgAiProvider } from "../env";

/**
 * Cadeia de provedores de IA (fallback). NENHUM deles foi chamado de verdade nesta fase (sem chaves):
 * os formatos de requisição seguem a documentação pública de cada provedor e são cobertos por testes com `fetch` falso.
 * Todos têm timeout; qualquer erro/vazio passa para o próximo.
 */
export const AI_TIMEOUT_MS = 15_000;
/** Teto de tempo da cadeia inteira: com muitos provedores, ninguém espera minutos. */
export const AI_CHAIN_BUDGET_MS = 55_000;
export const DEFAULT_ORDER = ["gemini", "groq", "openrouter", "workers-ai", "workers-ai-vision", "xai"];

type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

interface Provider {
  id: string;
  enabled: (env: Env, req?: AiRequest) => boolean;
  run: (req: AiRequest, env: Env, f: FetchLike) => Promise<string>;
}

class ProviderError extends Error {}

async function postJson(f: FetchLike, url: string, headers: Record<string, string>, body: unknown): Promise<unknown> {
  const res = await f(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(AI_TIMEOUT_MS),
  });
  if (!res.ok) throw new ProviderError(`http_${res.status}`);
  return res.json();
}

const OPENAI_URLS = {
  groq: "https://api.groq.com/openai/v1/chat/completions",
  openrouter: "https://openrouter.ai/api/v1/chat/completions",
  xai: "https://api.x.ai/v1/chat/completions",
} as const;

/** Endpoint de chat de um provedor "compatível com OpenAI" informado pela pessoa (já validado como https público). */
export function chatCompletionsUrl(baseUrl: string): string {
  const u = baseUrl.replace(/\/+$/, "");
  return u.endsWith("/chat/completions") ? u : `${u}/chat/completions`;
}

/** Formato "OpenAI-compatível" (Groq, OpenRouter, xAI/Grok e qualquer outro que siga o padrão). */
async function runOpenAi(url: string, key: string, model: string, req: AiRequest, f: FetchLike): Promise<string> {
  const data = (await postJson(f, url, { authorization: `Bearer ${key}` }, {
    model,
    messages: [
      { role: "system", content: req.system },
      {
        role: "user",
        content: req.images?.length
          ? [{ type: "text", text: req.user }, ...req.images.map((i) => ({ type: "image_url", image_url: { url: `data:${i.mime};base64,${i.data}` } }))]
          : req.user,
      },
    ],
    max_tokens: req.maxTokens,
    temperature: 0.7,
  })) as { choices?: { message?: { content?: unknown } }[] };
  const t = data.choices?.[0]?.message?.content;
  return typeof t === "string" ? t : "";
}

async function runGemini(key: string, modelName: string, req: AiRequest, f: FetchLike): Promise<string> {
  const model = encodeURIComponent(modelName);
  const data = (await postJson(f, `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { "x-goog-api-key": key }, {
    systemInstruction: { parts: [{ text: req.system }] },
    contents: [{ role: "user", parts: [{ text: req.user }, ...(req.images ?? []).map((i) => ({ inlineData: { mimeType: i.mime, data: i.data } }))] }],
    generationConfig: { maxOutputTokens: req.maxTokens, temperature: 0.7 },
  })) as { candidates?: { content?: { parts?: { text?: unknown }[] } }[] };
  return (data.candidates?.[0]?.content?.parts ?? []).map((p) => (typeof p.text === "string" ? p.text : "")).join("");
}

function runOrg(p: OrgAiProvider, req: AiRequest, f: FetchLike): Promise<string> {
  if (p.kind === "gemini") return runGemini(p.apiKey, p.model, req, f);
  const url = p.kind === "openai_compatible" ? chatCompletionsUrl(p.baseUrl ?? "") : OPENAI_URLS[p.kind];
  return runOpenAi(url, p.apiKey, p.model, req, f);
}

const PROVIDERS: Provider[] = [
  {
    id: "gemini",
    enabled: (e) => Boolean(e.GEMINI_API_KEY),
    run: (req, env, f) => runGemini(env.GEMINI_API_KEY!, env.GEMINI_MODEL || "gemini-2.5-flash", req, f),
  },
  {
    id: "groq",
    enabled: (e) => Boolean(e.GROQ_API_KEY),
    run: (req, env, f) => runOpenAi(OPENAI_URLS.groq, env.GROQ_API_KEY!, env.GROQ_MODEL || "llama-3.3-70b-versatile", req, f),
  },
  {
    id: "openrouter",
    enabled: (e) => Boolean(e.OPENROUTER_API_KEY),
    run: (req, env, f) => runOpenAi(OPENAI_URLS.openrouter, env.OPENROUTER_API_KEY!, env.OPENROUTER_MODEL || "openrouter/free", req, f),
  },
  {
    id: "workers-ai",
    enabled: (e, req) => Boolean(e.AI) && !req?.images?.length, // o modelo de texto do Workers AI não lê imagens
    run: async (req, env) => {
      const out = (await env.AI!.run(env.WORKERS_AI_MODEL || "@cf/meta/llama-3.1-8b-instruct", {
        messages: [{ role: "system", content: req.system }, { role: "user", content: req.user }],
        max_tokens: req.maxTokens,
      })) as { response?: unknown };
      return typeof out?.response === "string" ? out.response : "";
    },
  },
  {
    // Reserva gratuita para fotos (Monte seu visual): modelo de visão do Workers AI, sem chave de terceiros.
    id: "workers-ai-vision",
    enabled: (e, req) => Boolean(e.AI) && Boolean(req?.images?.length),
    run: async (req, env) => {
      const img = req.images![0]!;
      const bin = atob(img.data);
      const bytes = Array.from(bin, (ch) => ch.charCodeAt(0));
      const out = (await env.AI!.run(env.WORKERS_AI_VISION_MODEL || "@cf/llava-hf/llava-1.5-7b-hf", {
        image: bytes,
        prompt: `${req.system}\n\n${req.user}`,
        max_tokens: req.maxTokens,
      })) as { description?: unknown; response?: unknown };
      const t = out?.description ?? out?.response;
      return typeof t === "string" ? t : "";
    },
  },
  {
    id: "xai",
    enabled: (e) => Boolean(e.XAI_API_KEY && e.XAI_MODEL),
    run: (req, env, f) => runOpenAi(OPENAI_URLS.xai, env.XAI_API_KEY!, env.XAI_MODEL!, req, f),
  },
];

export function createAiClient(f: FetchLike = (u, i) => fetch(u, i)): AiClient {
  const chain = (env: Env, req?: AiRequest): Provider[] => {
    const order = (env.AI_PROVIDER_ORDER ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    const ids = order.length ? order : DEFAULT_ORDER;
    return ids.map((id) => PROVIDERS.find((p) => p.id === id)).filter((p): p is Provider => !!p && p.enabled(env, req));
  };
  return {
    available: (env, extra = []) => [...extra.map((p) => p.label), ...chain(env).map((p) => p.id)],
    generate: async (req, env, extra = [], opts): Promise<AiResult> => {
      const failures: { id: string; error: string }[] = [];
      const started = Date.now();
      type Step = { id: string; orgId?: string; run: () => Promise<string> };
      const steps: Step[] = [
        ...extra.map((p): Step => ({ id: p.label, orgId: p.id, run: () => runOrg(p, req, f) })),
        ...(opts?.only ? [] : chain(env, req).map((p): Step => ({ id: p.id, run: () => p.run(req, env, f) }))),
      ];
      for (const st of steps) {
        if (Date.now() - started > AI_CHAIN_BUDGET_MS) break;
        try {
          const text = (await st.run()).trim();
          if (text) return failures.length ? { text, provider: st.id, failures } : { text, provider: st.id };
          if (st.orgId) failures.push({ id: st.orgId, error: "empty" });
        } catch (e) {
          const code = e instanceof ProviderError ? e.message : e instanceof Error && e.name === "TimeoutError" ? "timeout" : "error";
          if (st.orgId) failures.push({ id: st.orgId, error: code });
          // Só metadados no log: nunca o prompt, a resposta nem a chave.
          console.error("ai_provider_failed", st.orgId ? "org" : st.id, code);
        }
      }
      const err = new Error("ai_unavailable") as Error & { failures?: { id: string; error: string }[] };
      err.failures = failures;
      throw err;
    },
  };
}
