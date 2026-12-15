#!/usr/bin/env node
/**
 * Varredura de segredos (gratuita, sem dependências): falha o CI se encontrar chave privada/segredo no repositório
 * ou no código que vai para o navegador (apps/web/dist). A chave pública do Firebase (AIza…) e o site key do Turnstile
 * são públicos por desenho e não contam.
 * Uso: node scripts/check-secrets.mjs [--dist]
 */
import { execSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const PATTERNS = [
  ["chave privada PEM", /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/],
  ["token do GitHub", /\bgh[pousr]_[A-Za-z0-9]{30,}\b/],
  ["chave AWS", /\bAKIA[0-9A-Z]{16}\b/],
  ["chave OpenAI/Groq/xAI", /\b(?:sk-(?:proj-)?[A-Za-z0-9_-]{32,}|gsk_[A-Za-z0-9]{40,}|xai-[A-Za-z0-9]{40,})\b/],
  ["chave OpenRouter", /\bsk-or-v1-[a-f0-9]{40,}\b/],
  ["token Slack", /\bxox[abpr]-[A-Za-z0-9-]{20,}\b/],
  ["chave Stripe secreta", /\b(?:sk|rk)_live_[A-Za-z0-9]{20,}\b/],
  ["conta de serviço Google", /"type":\s*"service_account"/],
  ["URL de banco com senha", /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?):\/\/[^:\s"']+:[^@\s"']{6,}@/],
  ["segredo atribuído", /\b(?:TURNSTILE_SECRET_KEY|AI_KEY_SECRET|MFA_SECRET|UNSUBSCRIBE_SECRET|VAPID_PRIVATE_KEY|EMAIL_API_KEY|CLOUDFLARE_API_TOKEN|GEMINI_API_KEY|GROQ_API_KEY|OPENROUTER_API_KEY|XAI_API_KEY)\s*[=:]\s*["']?[A-Za-z0-9_\-+/=]{20,}/],
];
// arquivos de teste usam segredos FALSOS de propósito
const ALLOW_FILES = [/\.example$/, /wrangler\.test\.jsonc$/, /\.test\.(ts|mjs)$/, /^scripts\/check-secrets\.mjs$/, /pnpm-lock\.yaml$/];

const files = execSync("git ls-files", { encoding: "utf8" }).split("\n").filter(Boolean).filter((f) => !ALLOW_FILES.some((r) => r.test(f)));
if (process.argv.includes("--dist") && existsSync("apps/web/dist")) {
  const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
  files.push(...walk("apps/web/dist").filter((f) => /\.(js|html|css|json|webmanifest|map)$/.test(f)));
}
const found = [];
for (const f of files) {
  let text;
  try { if (statSync(f).size > 5_000_000) continue; text = readFileSync(f, "utf8"); } catch { continue; }
  for (const [name, re] of PATTERNS) if (re.test(text)) found.push(`${f}: ${name}`);
}
if (found.length) {
  console.error("Possíveis segredos encontrados (remova, gire a chave e use secrets da Cloudflare/GitHub):\n" + found.join("\n"));
  process.exit(1);
}
console.log(`check-secrets: ${files.length} arquivos verificados, nenhum segredo encontrado.`);
