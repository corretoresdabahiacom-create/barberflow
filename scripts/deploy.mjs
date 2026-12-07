#!/usr/bin/env node
/**
 * Deploy do NaRégua no plano GRATUITO da Cloudflare (nenhum recurso pago é criado).
 *   node scripts/deploy.mjs --check   # só valida variáveis e config (sem rede, sem custo)
 *   node scripts/deploy.mjs           # cria o D1 (se faltar), migra, builda e publica
 * Autenticação: CLOUDFLARE_API_TOKEN (+ CLOUDFLARE_ACCOUNT_ID se o token enxergar mais de uma conta) ou `wrangler login` prévio.
 * Nada daqui vai para o repositório: IDs e chaves públicas entram por `--var` e variáveis de build.
 * NUNCA TESTADO contra a Cloudflare real (sem credenciais): a lógica pura é testada em deploy.test.mjs.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const WRANGLER = join(root, "apps/worker/wrangler.jsonc");
export const PLACEHOLDER = "REPLACE_WITH_D1_DATABASE_ID";

export const REQUIRED = ["FIREBASE_PROJECT_ID", "VITE_FIREBASE_API_KEY", "VITE_FIREBASE_AUTH_DOMAIN", "VITE_FIREBASE_APP_ID"];
const OPTIONAL_VARS = ["TURNSTILE_SITE_KEY", "PLATFORM_ADMIN_EMAILS", "PUBLIC_BASE_URL", "VAPID_PUBLIC_KEY", "VAPID_SUBJECT", "EMAIL_FROM"];

export function missingEnv(env) {
  return REQUIRED.filter((k) => !String(env[k] ?? "").trim());
}

export function patchDatabaseId(text, id) {
  if (!/^[0-9a-f-]{32,40}$/i.test(id)) throw new Error("database_id inválido");
  if (text.includes(PLACEHOLDER)) return text.replace(PLACEHOLDER, id);
  return text.replace(/("database_id"\s*:\s*")[^"]*(")/, `$1${id}$2`);
}

export function buildVarArgs(env) {
  const args = [];
  for (const k of ["FIREBASE_PROJECT_ID", ...OPTIONAL_VARS]) {
    const v = String(env[k] ?? "").trim();
    if (v) args.push("--var", `${k}:${v}`);
  }
  return args;
}

const run = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { cwd: join(root, "apps/worker"), stdio: opts.capture ? ["ignore", "pipe", "inherit"] : "inherit", encoding: "utf8", env: process.env });
const wr = (args, opts) => run("npx", ["wrangler", ...args], opts);

function findOrCreateDatabase() {
  const list = JSON.parse(wr(["d1", "list", "--json"], { capture: true }));
  const found = list.find((d) => d.name === "naregua-db");
  if (found) return found.uuid;
  wr(["d1", "create", "naregua-db"]);
  const again = JSON.parse(wr(["d1", "list", "--json"], { capture: true })).find((d) => d.name === "naregua-db");
  if (!again) throw new Error("não consegui obter o id do D1 criado");
  return again.uuid;
}

async function main() {
  const missing = missingEnv(process.env);
  if (missing.length) {
    console.error(`Faltam variáveis: ${missing.join(", ")}\n(veja apps/web/.env.example e docs/INFRASTRUCTURE.md)`);
    process.exit(2);
  }
  if (process.argv.includes("--check")) {
    console.log("OK: variáveis obrigatórias presentes. Nada foi enviado.");
    console.log("Vars que irão ao Worker:", buildVarArgs(process.env).filter((_, i) => i % 2 === 1).map((s) => s.split(":")[0]).join(", "));
    return;
  }
  const cfg = readFileSync(WRANGLER, "utf8");
  if (cfg.includes(PLACEHOLDER) || !/"database_id"\s*:\s*"[^"]+"/.test(cfg)) {
    const id = findOrCreateDatabase();
    writeFileSync(WRANGLER, patchDatabaseId(cfg, id)); // alteração local; não faça commit se não quiser expor o id (não é segredo, mas é da sua conta)
    console.log("D1 pronto:", id);
  }
  wr(["d1", "migrations", "apply", "naregua-db", "--remote"]);
  execFileSync("pnpm", ["--filter", "@naregua/web", "build"], { cwd: root, stdio: "inherit", env: process.env });
  wr(["deploy", ...buildVarArgs(process.env)]);
  console.log("\nPublicado. Agora siga a seção 4 de docs/INFRASTRUCTURE.md (validações pós-deploy) e defina os segredos (TURNSTILE_SECRET_KEY etc.) com `wrangler secret put`.");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exit(1); });
