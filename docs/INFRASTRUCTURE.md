# Infraestrutura — passo a passo (nada disso foi executado por mim)

Eu **não tenho credenciais** de Cloudflare, Firebase ou Google. Estes são os passos para você fazer o primeiro deploy. Todos usam planos gratuitos.

## 1. Firebase (login)
1. Console Firebase → criar projeto (plano **Spark**).
2. Authentication → habilitar **E-mail/senha** e **Google**. *Não* habilitar telefone (exige Blaze).
3. Authentication → Settings → Authorized domains: adicionar o host `*.workers.dev` do seu Worker (ou o domínio próprio).
4. Project settings → Web app → copiar `apiKey`, `authDomain`, `projectId`, `appId` para `apps/web/.env.local` (ver `.env.example`).
5. `FIREBASE_PROJECT_ID` em `apps/worker/wrangler.jsonc` (vars) = o mesmo `projectId`.

## 2. Cloudflare
```bash
cd apps/worker
npx wrangler login
npx wrangler d1 create naregua-db          # copie o database_id para wrangler.jsonc
pnpm db:migrate:remote
npx wrangler secret put TURNSTILE_SECRET_KEY
```
Lembretes por e-mail (opcional, Fase 2): `npx wrangler secret put EMAIL_API_KEY` e definir `EMAIL_FROM` em `vars` (remetente verificado no provedor; o código aceita Brevo (chave `xkeysib-…`, grátis 300/dia, remetente único sem domínio) ou Resend (chave `re_…`, exige domínio)). O cron `*/15 * * * *` já está em `wrangler.jsonc`. Sem esses dois valores o recurso fica inerte. Depois, o proprietário liga em Painel → Automação. **Nunca testado com provedor real.**

Web Push (opcional, Fase 3): `node scripts/gen-vapid.mjs`; `npx wrangler secret put VAPID_PRIVATE_KEY`; `VAPID_PUBLIC_KEY` e `VAPID_SUBJECT` (ex.: `mailto:contato@seudominio.com.br`) em `vars`. O front busca a chave pública pela API — não há variável `VITE_`. **Nunca testado contra FCM/Mozilla/Apple.**

Campanhas (opcional): além do e-mail acima, `npx wrangler secret put UNSUBSCRIBE_SECRET` (string longa e aleatória; **trocá-la invalida os links de descadastro já enviados** — não troque depois de enviar) e `PUBLIC_BASE_URL` (`https://seu-host`) em `vars`.

Turnstile: dashboard → Turnstile → novo widget (modo gerenciado) → `site key` em `TURNSTILE_SITE_KEY` (wrangler.jsonc vars) **e** `VITE_TURNSTILE_SITE_KEY` (front); `secret key` só via `wrangler secret`.

## 2b. Atalho: `scripts/deploy.mjs` (custo zero)
Depois de criar as contas gratuitas (Cloudflare Free, Firebase Spark, Turnstile):
```bash
export CLOUDFLARE_API_TOKEN=...   # token com Workers, D1 e Workers AI; não vai para o repositório
export FIREBASE_PROJECT_ID=... VITE_FIREBASE_API_KEY=... VITE_FIREBASE_AUTH_DOMAIN=... VITE_FIREBASE_APP_ID=...
export TURNSTILE_SITE_KEY=... VITE_TURNSTILE_SITE_KEY=... PLATFORM_ADMIN_EMAILS=seu@email
node scripts/deploy.mjs --check   # valida sem rede
node scripts/deploy.mjs           # cria/acha o D1, migra, builda e publica (vars via --var)
npx wrangler secret put TURNSTILE_SECRET_KEY   # segredos continuam manuais
```
Estado: a lógica pura tem teste (`scripts/deploy.test.mjs`) e as 4 migrações foram aplicadas do zero no D1 local; **o script nunca rodou contra a Cloudflare real**. Não ative nada pago (Grok, Firebase Blaze, domínio, plano pago do Workers).

## 2c. Deploy pelo painel da Cloudflare (Workers Builds, integração com o GitHub)
O monorepo tem o Worker em `apps/worker`; rodar `npx wrangler deploy` na raiz falha ("application detection... root of a workspace"). Configure em Workers → seu Worker → Settings → Build:
- **Build command:** `pnpm build`
- **Deploy command:** `pnpm cf:deploy`  (depois do 1º deploy, para migrações use `pnpm cf:migrate && pnpm cf:deploy`)
- **Build variables:** `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`, `VITE_TURNSTILE_SITE_KEY`, `VITE_OPERATOR_*`
- No `apps/worker/wrangler.jsonc`: `database_id` do D1 (crie `naregua-db` em Storage → D1, é grátis) e `FIREBASE_PROJECT_ID`/`TURNSTILE_SITE_KEY` em `vars`. Segredos (`TURNSTILE_SECRET_KEY`, `PLATFORM_ADMIN_EMAILS` etc.) em Settings → Variables and Secrets, como **Secret**.
Validado localmente: `wrangler deploy --dry-run` roda da raiz via `pnpm cf:deploy`. Não validado: o build real na Cloudflare.

## 3. Build e deploy
```bash
pnpm build                      # gera apps/web/dist
cd apps/worker && npx wrangler deploy
```
O Worker serve `/api/*` e, para o resto, os arquivos de `apps/web/dist` (com `_headers`, CSP incluída).

## 4. Depois do primeiro deploy (obrigatório validar)
- Repetir manualmente o teste de atomicidade do `batch` no D1 remoto (ADR-010).
- Medir CPU por requisição no dashboard (limite Free ≈ 10 ms) em `POST /api/public/units/:slug/appointments` e em rotas autenticadas.
- Conferir se a CSP não bloqueia o login do Firebase/Google (ajustar `public/_headers` se necessário).
- Criar a primeira organização e testar reserva pública ponta a ponta com Turnstile real.

## 5. GitHub Actions
CI (`ci.yml`) roda os testes sem segredos. Backup: ver BACKUP-RESTORE.md (Time Travel + exportação manual).

IA (opcional, Fase 4): veja docs/AI.md. `npx wrangler secret put GEMINI_API_KEY` (e/ou `GROQ_API_KEY`, `OPENROUTER_API_KEY`, `XAI_API_KEY`+`XAI_MODEL`); o binding `AI` do Workers AI já está em `wrangler.jsonc` (exige conta Cloudflare; cota grátis 10.000 Neurons/dia). Administração da plataforma: defina `PLATFORM_ADMIN_EMAILS` (seu e-mail verificado) como **Secret** no painel da Cloudflare (Settings → Variables and Secrets) e abra `/plataforma`. Não coloque em `vars` do wrangler.jsonc: o deploy sobrescreveria o valor. **Nada disso foi exercitado contra serviços reais.**


## 2d. Deploy automático pelo GitHub Actions

O job `deploy` de `.github/workflows/ci.yml` roda em push na `main` depois dos testes: `pnpm build` → `pnpm cf:migrate` → `pnpm cf:deploy`.
- Secrets: `CLOUDFLARE_API_TOKEN` (modelo *Edit Cloudflare Workers* + *Account → D1 → Edit*) e `CLOUDFLARE_ACCOUNT_ID`.
- Variables (ou Secrets, o workflow aceita os dois): `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_APP_ID`, `VITE_FIREBASE_PROJECT_ID`, `VITE_TURNSTILE_SITE_KEY`.
- Sem o token, o job é ignorado. Para não publicar duas vezes, desative o build automático do Workers Builds.
- Sem migrações aplicadas o login entra no Firebase mas `/api/me` falha: a tela de login mostra o erro e oferece "Tentar de novo".

## 2e. Segredo das chaves de IA
Para o painel guardar chaves de IA, crie o Secret `AI_KEY_SECRET` (32+ caracteres aleatórios, ex.: `openssl rand -base64 32`) em Workers → barberflow → Settings → Variables and Secrets. Não coloque em `vars` do wrangler.jsonc. Guarde uma cópia no seu gerenciador de senhas: se for perdido, as chaves salvas precisam ser recadastradas.

## 2f. Segurança da conta (obrigatório, gratuito)
1. **Segredo da 2FA**: crie o Secret `MFA_SECRET` (32+ caracteres aleatórios, ex.: `openssl rand -base64 32`) em Workers → barberflow → Settings → Variables and Secrets. Guarde uma cópia no gerenciador de senhas. Sem ele, a 2FA usa `AI_KEY_SECRET`; sem nenhum dos dois, a 2FA fica indisponível e o painel `/plataforma` **não** exige 2FA (para não trancar você fora). **Trocar o segredo invalida as 2FA já ativadas** (cada pessoa entra com um código de recuperação e ativa de novo).
2. **Ative a sua 2FA**: entre no app → Privacidade e segurança → Ativar verificação em duas etapas. A partir daí o `/plataforma` só abre com o código. Guarde os 10 códigos de recuperação fora do celular. Perdeu tudo? Apague a linha da sua conta em `user_mfa` pelo painel do D1 (só o dono do Cloudflare consegue) e ative de novo.
3. **Firebase → Authentication → Settings**: ligue **Email enumeration protection** (impede descobrir quais e-mails têm conta) e confira **Authorized domains** (só os seus endereços). Em **User actions**, mantenha "Enable create (sign-up)" e "Enable delete" ligados (a exclusão de conta pelo app apaga também o login).
4. **Firebase → Authentication → Templates**: personalize o e-mail de redefinição de senha (o link é aleatório, vale uma vez e expira em 1 hora).
5. (Opcional) **Estatística sem cookies**: Cloudflare → Web Analytics → adicionar site → copie o token para a variável do GitHub `VITE_CF_BEACON_TOKEN`. Só carrega depois que o visitante aceita no aviso de cookies.
6. (Opcional, recomendado) **GitHub → Settings → Branches**: proteja a `main` (exigir o CI verde antes de mesclar) e ative **Secret scanning** e **Dependabot alerts** em Code security.

## Endereço próprio dos sites (slug.seudominio.com.br)
Uma vez só (depois vale para todas as barbearias, sem DNS por cliente):
1. Tenha um domínio (o único custo possível; `workers.dev` não aceita subdomínios curinga) e adicione-o ao Cloudflare (plano gratuito).
2. DNS do domínio → Add record: tipo **AAAA**, nome `*`, valor `100::`, **Proxied (nuvem laranja)**.
3. Workers & Pages → barberflow → Settings → Domains & Routes → Add → **Route**: `*.seudominio.com.br/*`, zona do domínio.
4. Peça ao desenvolvedor para preencher `SITE_BASE_DOMAIN` em `apps/worker/wrangler.jsonc` (sem https). **Não** crie essa variável só no painel: o deploy pelo GitHub Actions apaga variáveis do painel que não estão no `wrangler.jsonc` (Secrets não são apagados).
5. (Se for usar o app no mesmo domínio) adicione também `app.seudominio.com.br` como Custom Domain e o autorize em Firebase Auth → Settings → Authorized domains; coloque-o em `PUBLIC_BASE_URL`.
SSL: o Universal SSL já cobre `*.seudominio.com.br`. No app, Site da barbearia mostra o endereço novo automaticamente.

Regra geral: valores **secretos** (chaves, tokens) ficam em Settings → Variables and secrets como **Secret**; valores **públicos** (`PUBLIC_BASE_URL`, `SITE_BASE_DOMAIN`, `TURNSTILE_SITE_KEY`) ficam em `wrangler.jsonc`. A rota `/` passa pelo Worker (`run_worker_first`) só para reconhecer subdomínios de barbearias.
