# Decisões de arquitetura (ADR)

Cada decisão tem contexto, escolha e consequências. Mudanças relevantes entram aqui.

## ADR-001 — Nome: NaRégua (substitui BarberFlow)
BarberFlow tinha conflito de marca (concorrente brasileiro no mesmo segmento e homônimo no Canadá). **NaRégua** é termo popular brasileiro de barbearia ("cabelo na régua"), curto e memorável. A busca web feita não achou produto conflitante, **mas isso não é busca de anterioridade**: consulta no INPI (classes 9, 35, 42) e checagem de domínio **precisam ser feitas por uma pessoa** antes de investir na marca. Ver docs/BRAND-REVIEW.md.

## ADR-002 — Cloudflare Workers + D1 no lugar de Supabase/Postgres
Pedido do usuário: backend gratuito e Cloudflare. Consequência: **sem RLS** e sem `EXCLUDE` do Postgres. Substituições: acesso ao banco apenas pelo Worker, `organization_id` + chaves estrangeiras compostas em toda tabela de cliente, testes de isolamento cruzado, varredura estática de SQL (docs/ISOLATION.md); anti-conflito de agenda via `appointment_slots` com chave primária (profissional, bloco de 5 min).

## ADR-003 — Firebase Authentication (Spark) para login
Senhas nunca passam pelo Worker (PBKDF2 estouraria o limite de ~10 ms de CPU do plano Free). O Worker verifica o ID token RS256 com WebCrypto e JWKS do Google. Login por telefone/SMS exige plano Blaze → **não usado**. E-mail verificado é pré-requisito para criar organização, assumir convites e vincular histórico de cliente.

## ADR-004 — Identidade do cliente: vínculo só por e-mail verificado
Cliente da barbearia (`customers`) ≠ conta de login (`customer_accounts`). O vínculo nasce de e-mail verificado pelo provedor ou de reserva autenticada; **nunca por telefone digitado** (evita sequestro de histórico). Reserva pública sem conta é permitida, protegida por Turnstile (falha fechada), honeypot, limites por IP e por telefone, e token de cancelamento aleatório (só o hash SHA-256 é guardado).

## ADR-005 — Backup no Google Drive via GitHub Actions (SUBSTITUÍDO pela ADR-023)
Service accounts não têm cota no Drive; usa-se OAuth com refresh token e escopo `drive.file`. Dump do D1 é criptografado (AES-256/PBKDF2) antes de sair do runner. **O envio real não foi testado** (sem credenciais); apenas a lógica pura tem teste.

## ADR-006 — Sem domínio próprio por ora
Uso de `*.workers.dev`. Impacto: o `authDomain` do Firebase e a origem do Turnstile precisam incluir o host definitivo; o QR Code codifica a URL completa, então **trocar de domínio depois invalida QR Codes já impressos** (a menos que o endereço antigo redirecione). Decidir o domínio antes de imprimir material.

## ADR-007 — Preços e planos editáveis, sem cobrança
`apps/web/src/config/plans.ts` com preço `null` ("Em breve"). Nenhum gateway implementado. Ao definir preços, edita-se a config (e, na Fase 4, tabela no banco).

## ADR-008 — Textos legais: rascunho por IA sob a LGPD
`apps/web/src/content/legal.ts`. Editável e **obrigatoriamente revisável por advogado(a)** antes de publicar; dados do controlador vêm de variáveis `VITE_OPERATOR_*`.

## ADR-009 — Pagamentos manuais, imutáveis e idempotentes (Fase 1)
Sem Pix/cartão automático. Registro manual com `Idempotency-Key` obrigatória, inserção condicional atômica que impede somar mais que o total, tabela append-only (correções futuras = estorno em novo lançamento).

## ADR-010 — D1 `batch()` como transação
Verificado **localmente** (workerd/miniflare): falha no meio do batch desfaz tudo (teste `booking.test.ts`). Não foi verificado em D1 remoto — repetir o teste após o primeiro deploy.

## ADR-011 — Dinheiro e estoque sempre append-only, com saldo por soma
Despesas, comissões, movimentações de estoque e pontos são imutáveis (trigger); correção = novo lançamento. Saldos são `SUM` (sem coluna "saldo" para dessincronizar), e escritas que dependem de saldo usam `INSERT … SELECT … WHERE saldo + delta >= 0` — atômico no SQLite, então concorrência não negativa o saldo (testado no emulador local).

## ADR-012 — Comissão congelada na conclusão
Calculada no mesmo `batch` que muda o status para `completed` (regra por serviço > padrão > 0; piso por item; base = itens do atendimento). Mudar a regra não reescreve o passado; só não há recálculo retroativo. Regras são do proprietário (`org.manage`), como preços.

## ADR-013 — Caixa: só dinheiro; produtos fora
Esperado = abertura + pagamentos `cash` da unidade na janela − despesas `cash` líquidas de estorno. PIX/cartão não entram. Vendas de produtos do estoque **ainda não** entram no caixa (limitação assumida, a resolver quando houver venda avulsa).

## ADR-014 — Lembretes por outbox + cron, desligados por padrão
`outbox` no D1 com `dedupe_key`, lease atômico, backoff e limite de 5 tentativas; cron `*/15` (1 dos 5 gratuitos). Só liga com (a) organização habilitando e (b) provedor configurado por segredo. Tratado como mensagem de serviço com opt-out (`customer_consents`, purpose `service_notifications`) — base legal a validar com advogado(a). Provedor HTTP no formato Resend, **não testado** contra serviço real; trocar é só implementar `EmailSender`.

## ADR-015 — Fidelidade simples, sem cupons
Pontos = reais inteiros do total × taxa da organização (0 = desligada), concedidos uma única vez na conclusão; resgate manual atômico. Cupons ficaram fora da Fase 2.

## ADR-016 — Vitrine é opt-in e simples
`listed` desligado por padrão; só nome, cidade/UF, endereço e descrição escolhidos pela barbearia. Sem avaliações (exigem moderação e política), sem ranking pago, sem mapa/geolocalização (precisaria de geocodificação/API externa).

## ADR-017 — Chat por polling, sem Durable Objects
Mais simples e dentro do plano gratuito; custo em leituras cresce com conversas abertas. Push avisa quando a aba está fechada. Migrar para WebSocket/DO se o uso justificar. Não é criptografado de ponta a ponta.

## ADR-018 — Marketing só com opt-in vigente, rechecado no envio
Sem registro de consentimento = não recebe (diferente dos lembretes de serviço, que são opt-out). Descadastro de 1 clique com token HMAC sem expiração; segredo trocado invalida links antigos. Teto diário por organização.

## ADR-019 — Web Push próprio com WebCrypto
Sem biblioteca externa (compatível com Workers). Criptografia validada pelo vetor do RFC 8291. Endpoints restritos a uma allowlist de serviços de push (anti-SSRF). Envio melhor-esforço em segundo plano, sem outbox/retry: o aviso interno e o chat são a fonte da verdade.

## ADR-020 — IA assistiva: sugestão, sem dados de cliente, cadeia com fallback
Provedores atrás de `deps.ai` (injetável, testes sem rede). Cadeia: Gemini → Groq → OpenRouter → Workers AI → xAI/Grok, ordem configurável; só entra com chave. Planos gratuitos podem treinar com o conteúdo, então **nenhum dado de cliente sai** (só texto do dono mascarado, nomes de serviços e agregados). Saída não confiável (links/e-mails removidos), nunca executa nem envia. Desligada por padrão; cota por barbearia ∧ plano, reservada atomicamente; uso registrado sem conteúdo. Grok é integrado mas **pago** (não há camada gratuita publicada).

## ADR-021 — Rede/franquia: agregados com consentimento, sem visão cruzada de clientes
Convite hash+expiração+uso único; aceite registrado; saída imediata; membro não vê outros membros. Escolhi 4 métricas fixas e não configuráveis para que ampliar o que é compartilhado exija mudança de código e novo consentimento.

## ADR-022 — Planos em banco, assinatura manual, degradação suave
Preços/limites editáveis e nulos por padrão. Plano vencido volta ao `free` sem apagar nada. Sem gateway: cobrança é decisão e integração futuras. Administração da plataforma por lista de e-mails verificados em variável de ambiente, 404 para os demais.

## ADR-023 — Remoção do backup no Google Drive
A pedido do dono do projeto, o workflow `backup.yml`, o script `drive-backup.mjs` e seus testes foram removidos. Proteção atual: D1 Time Travel e exportação manual (docs/BACKUP-RESTORE.md). Consequência assumida: não há cópia externa automática dos dados.

## ADR-024 — Provedores de IA por organização, ilimitados, com fallback
**Decisão:** o proprietário cadastra provedores de IA no painel (tabela `ai_providers`); a ordem da lista é o fallback; chaves cifradas com AES-GCM usando o Secret `AI_KEY_SECRET`. Limite de 20 por organização e orçamento de 55 s por chamada, para a cadeia não virar espera infinita.
**Alternativas descartadas:** chaves só como Secrets do Worker (exige redeploy e acesso ao painel da Cloudflare a cada troca); chaves em texto no D1 (vazamento do banco = vazamento das chaves).
**Consequência:** depende de um segredo de servidor adicional; perder/trocar o segredo invalida as chaves salvas.

## ADR-025 — Monte seu visual sem armazenar fotos
O repositório Style estava vazio, então o recurso foi desenhado do zero. Decisão: a foto não é persistida (nem em D1 nem em R2, que teria custo/risco); vai direto ao provedor de IA com visão e é descartada. Alternativas descartadas: guardar histórico de looks (aumenta risco LGPD) e IA no navegador (pesada, pior qualidade). Consequência: sem histórico; o cliente refaz quando quiser.

## ADR-026 — Novo layout e comunicação por WhatsApp via link
Decisão: redesenho com navegação inferior/lateral, ícones lucide e fonte livre; comunicação barbeiro/barbearia↔cliente por chat interno + links `wa.me` com texto pronto. Alternativa descartada: API oficial do WhatsApp Business (custo por conversa e aprovação de modelos; contraria a meta de custo zero). Consequência: o envio por WhatsApp é manual (o operador toca em enviar), sem automação de lembretes por essa via.

## ADR-027 — Personalização, indicadores em tempo real e clube de assinaturas
Inspirado nos recursos do mercado (agenda por profissional, indicadores de retenção/ticket, clube de assinatura, app com a marca da barbearia). Decisões: (1) personalização em duas camadas — marca da barbearia no D1 (`org_branding`: cor + frase; vale na página pública e como padrão do painel) e preferências pessoais só no navegador (`localStorage`: cor, densidade, barra inferior, menu, widgets do Início); (2) indicadores calculados na hora sobre atendimentos concluídos, sem tabelas de agregação; (3) clube com cobrança **manual** (WhatsApp + marcar como pago por Pix/dinheiro), sem gateway, para manter custo zero. Cobrança automática por cartão fica fora (exige gateway pago). Consequência: "Vencido/Pendente/Pago" é derivado da data de vencimento; a baixa gera a próxima mensalidade.

## ADR-028 — Logo em data URL, Comandas e reserva de IA gratuita para fotos
Logo da barbearia: imagem reduzida a 256 px no navegador e guardada como data URL (≤ 60 mil caracteres) em `org_branding.logo` — sem armazenamento de arquivos (custo zero); só PNG/JPEG/WebP aceitos. Comandas: visão sobre os atendimentos existentes (abertas = pendente/confirmado já iniciado; alerta acima de 1 dia), sem nova tabela. IA: além do Workers AI de texto, entrou o `workers-ai-vision` (llava) como última reserva gratuita quando há foto; presets Mistral e Cerebras na tela de provedores. Consequência: a cadeia nunca fica vazia no Cloudflare, mas o modelo de visão gratuito é menos preciso que Gemini.

## ADR-029 — Cinco layouts por barbearia e Site da barbearia (BarberFlow 2.0)
**Contexto:** o dono precisa trocar a aparência do sistema e ter um site próprio, sem custo recorrente. O banco real é o D1 (o prompt citava Supabase); a infra Cloudflare/GitHub foi mantida.
**Decisão:** (1) Temas por tokens CSS (`[data-theme]` em `<html>`): premium-dark, modern-light, black-red, elegant-wood, modern-blue, mais personalização avançada (cor primária/secundária/botão, estilo de cartão, menu e botão) com piso de contraste (WCAG ≥ 3:1) validado no servidor; gravados em `org_branding.theme/custom`, só o proprietário (`org.manage`) altera, aplicação instantânea sem recarregar. Preferências pessoais (cor de destaque, densidade, atalhos) continuam em localStorage. (2) Site: tabela `org_sites` (rascunho/publicado, slug único), imagens em `site_images` (base64 ≤ 180 KB, máx. 8 na galeria + 1 banner, validação por magic bytes), página pública `/s/:slug` renderizada pelo mesmo `SiteView` da prévia; o botão Agendar leva ao fluxo público existente `/b/:unidade` (nenhum segundo sistema de agendamento). SEO/compartilhamento via `HTMLRewriter` no Worker (title, description, canonical, Open Graph, JSON-LD). URL por slug; domínio próprio fica preparado (basta mapear o host ao slug).
**Fora do escopo:** avaliações (não há dados de nota), imagem de fundo do app (apenas banner/galeria do site).

## ADR-030 — Identidade Apple Premium Dark (design system)
Decisão: o layout padrão passa a seguir a paleta oficial (fundo #090B0A, superfícies #111613/#171D19/#1D2520, verde #19B978, texto #F5F7F5/#929B95, bordas #29332D), fonte Inter, raios 16/12/10 px, sombras suaves, transições de 180 ms e vidro apenas em barras de navegação. Os tokens ficam em `styles.css` (`[data-theme]`) e valem para os 5 layouts; componentes (`Button`, `Card`, campos, `Badge`, `Notice`, `.tile`, `.chip`) leem os tokens, sem cor fixa. Correção: os tokens `--color-*` voltaram ao `@theme`, sem o que as utilidades `text-mute`/`border-line`/`bg-amber` não eram geradas. Página de apresentação refeita mantendo o poste de barbeiro animado.

## ADR-031: Aparência em dois escopos independentes + motor de temas (6 layouts)
- **Decisão**: o tema do painel é preferência *pessoal* (`user_appearance`, `GET/PUT/DELETE /api/me/appearance`, cópia em localStorage para abrir já com o tema); a identidade visual *pública* da barbearia (agendamento `/b/:slug` e site `/s/:slug`) é `org_branding.theme/custom`, alterável só por quem tem `org.manage`. Um não afeta o outro; páginas públicas nunca usam o tema pessoal.
- **Temas**: premium-dark (padrão), modern-white (novo), modern-light (reformulado, corporativo), black-red, elegant-wood, modern-blue, mais personalização avançada (cores, modo, sombra, raio, densidade, transparência, fonte, tamanho, pesos).
- **Motor**: tokens como variáveis CSS por `[data-theme]`; `themeProps` (web/lib/theme.ts) é o único tradutor configuração→atributos `data-*`/variáveis; componentes só usam variáveis. `applyAppearance` limpa todas as variáveis antes de aplicar (sem cor residual na troca). Novo tema = bloco CSS + entrada em `THEMES`.
- **Legibilidade**: `checkAppearance` (shared) é usado no cliente (aviso/bloqueio) e no servidor (400 `low_contrast`): texto 4,5:1 sobre fundo/cartões/superfícies, destaques 3:1, texto do botão sempre ≥4,5:1 (`onColor`).
- **Migração 0010**: recria `org_branding` sem o CHECK fixo da lista de temas (validação no zod) e com limite maior para `custom`; cria `user_appearance`. Sem Supabase/RLS: o banco é D1; o isolamento é por `organization_id` (org) e `user_id` (pessoal).
- **Desvios do briefing**: cinza secundário do Modern White #667080 (o #737B87 pedido dava 4,1:1 < AA); botões primários usam tom um pouco mais escuro do destaque para o texto branco passar 4,5:1; imagem de fundo não implementada.

## ADR-032: Estúdio do profissional (IA sobre foto do cliente)
Decisão: `studio.use` (owner, unit_admin, manager, barber) + `POST /api/orgs/:id/studio/analyze`, reaproveitando `withAi` (cota/consentimento/gate `style_enabled`) e a cadeia de provedores com visão. Tom de pele é entrada do profissional ou descrição visual só para contraste; sem inferir raça/etnia. Provedor usado é devolvido, mostrado e auditado. Simulação visual (foto editada) do repositório Style não foi incorporada por custo; fica como evolução se houver modelo de imagem gratuito.

## ADR-033: Chaves de IA obrigatórias na criação da barbearia
Ao criar a barbearia, o painel bloqueia as demais telas (para o proprietário) com o passo "Configure a IA da sua barbearia" até haver ao menos um provedor/chave cadastrado (cifrado, por organização, já existente em `ai_providers`); "Concluir" liga a IA e o Monte seu visual. Só é possível pular se o servidor não puder guardar chaves (`AI_KEY_SECRET` ausente). O marcador fica no navegador (`naregua:ai-setup:<orgId>`); é uma regra de fluxo de tela, não uma barreira do servidor, para não impedir uso das demais funções por API.

**Atualização ADR-033**: o passo de chaves de IA vale para TODA barbearia cujo proprietário ainda não cadastrou nenhum provedor (não só as recém-criadas). Quem já tem chave segue direto; "Configurar depois" só existe quando `AI_KEY_SECRET` não está configurado (vale só na sessão).

## ADR-034: Endereço próprio do site (subdomínio curinga)
Escolhido o método **curinga**: um único registro DNS `*` (proxied) + uma rota do Worker `*.DOMINIO/*` + a variável `SITE_BASE_DOMAIN`. O Worker lê o `Host`, extrai o slug (um rótulo válido, não reservado) e serve o site publicado na raiz `/` do subdomínio; o resto do caminho é o mesmo app. Vantagens: **zero DNS por barbearia** (sem API/token do Cloudflare, sem etapa manual), SSL grátis (Universal SSL cobre `*.dominio`), o site publicado pelo editor aparece no endereço na hora, e o slug já é único. Descartados: CNAME/A manual por cliente (não escala) e API de DNS (exige token com permissão de DNS no backend, sem ganho). Domínio próprio do cliente (ex.: barbeariadozeca.com.br) exigiria "Cloudflare for SaaS" e fica como evolução. O botão de agendar no subdomínio aponta para `PUBLIC_BASE_URL` (login Firebase só funciona em domínios autorizados). `/s/slug` continua funcionando; com domínio configurado, o endereço canônico (SEO) passa a ser o subdomínio.

## ADR-035: Cartão digital da barbearia e Estúdio sem guardar a foto
**Cartão** (adaptado do módulo de cartão do projeto de referência, só leitura): página pública `/k/:slug` (SPA, com título/Open Graph injetados pelo Worker para a prévia no WhatsApp), alimentada por `GET /api/public/units/:slug/card` (nome, frase, logo, visual público, telefone/WhatsApp, Instagram, Facebook, endereço e horário; usa o site **publicado**, nunca o rascunho; sem dados de clientes). Ações: agendar, WhatsApp, ligar, redes, mapa, site, salvar contato (vCard gerado no navegador) e compartilhar. A imagem do cartão (90×50 mm) tem **frente** (logo, nome, frase, QR Code) e **verso** (serviços em destaque, contatos, endereço e horário), com impressão frente e verso pelo navegador; é SVG→PNG gerada no aparelho (custo zero, sem servidor de imagem). No painel, "Compartilhar" abre a janela com as abas **Link** (como antes) e **Cartão**. `run_worker_first` ganhou `/k/*`.
**Estúdio**: a foto nunca é gravada (nem galeria, nem disco, nem banco): câmera ao vivo (`getUserMedia`), prévia sem "salvar imagem"/arrastar, resposta `no-store`, teste que varre todas as tabelas. Compartilhar abre o menu do aparelho com imagem+texto gerados em memória; a foto só entra na imagem se o profissional marcar (com autorização do cliente), e pode ser descartada na hora.

## ADR-036 — Responsividade em todas as telas
Medição com Playwright em 7 tamanhos (celular pequeno 320×568, celular, celular deitado 844×390, tablet em pé e deitado, notebook, desktop) × 34 rotas (públicas e do painel): só `/app/relatorios` estourava a largura em 320 px (dois `<input type=date>` lado a lado com largura mínima intrínseca). Correção global em `styles.css`: campos com `min-width:0; max-width:100%`, mídia com `max-width:100%`, `overflow-wrap:anywhere` e barra inferior ajustada ao celular deitado (recortes laterais, altura menor). Resultado: 0 de 238 combinações com rolagem horizontal. Reexecutar a medição ao criar telas novas.

## ADR-037 — App sempre na versão mais recente
O PWA podia continuar mostrando versão antiga depois de um deploy. Agora: `sw.js` v3 (força troca do service worker), registro com `updateViaCache: "none"`, busca de versão nova ao voltar para o app e a cada 10 min, recarga única quando o novo service worker assume, e `Cache-Control: no-cache` para `/` e `/index.html`. Arquivos em `/assets/` seguem imutáveis (hash no nome).

## ADR-038 — Planos comerciais, cobrança manual com PIX e painel do desenvolvedor
- **Planos** (migração 0011): Básico R$ 250 (1 unidade, 5 profissionais ativos, IA 10/dia), Profissional R$ 350 (2 / 10 / 20), Premium R$ 500 (5 / 20 / 30). Rede/franquia não está incluída em nenhum. Os planos provisórios antigos (`free`, `pro`, `rede`) ficam inativos; assinaturas existentes foram migradas (`free→basico`, `pro→profissional`, `rede→premium`). Sem assinatura = Básico, sem vencimento (nunca é suspensa por atraso até o primeiro pagamento ser registrado).
- **Cobrança manual**: o contratante fala com o suporte (WhatsApp (75) 99966-0733), paga por PIX e envia o comprovante; o desenvolvedor registra o pagamento no painel (+30 dias a partir do maior entre hoje e o vencimento atual). Sem gateway, sem custo.
- **Suspensão**: o agendador (a cada 15 min) suspende contas com mais de 2 dias de atraso (`organizations.status = 'suspended'`, motivo `overdue`); registrar o pagamento reativa sozinho. O dono vê a tela "Aplicativo suspenso" com o PIX e o WhatsApp; a página pública da barbearia sai do ar; nenhum dado é apagado. Suspensão manual (motivo `manual`) só é desfeita pelo desenvolvedor.
- **PIX**: "copia e cola" estático gerado no servidor (BR Code com CRC16, `domain/pix.ts`) com o valor do plano da barbearia, mais link de pagamento opcional (https) e botão do WhatsApp. Chave, nome, cidade, link e WhatsApp ficam em `platform_settings`, editáveis no painel.
- **Painel do desenvolvedor** (`/plataforma`, só e-mails em `PLATFORM_ADMIN_EMAILS`; os demais recebem 404): financeiro (MRR, recebido no mês/mês anterior, série de 12 meses, por plano e por forma, em atraso/a vencer/suspensas), assinaturas (registrar pagamento, suspender, ativar, estornar, excluir conta), acessos (suspender, ativar, excluir login), planos e PIX/suporte.
- **Excluir conta**: exige digitar o nome exato; apaga todas as tabelas com `organization_id` (lista lida do próprio banco, com `defer_foreign_keys`), mantém `platform_payments` (sem chave estrangeira; guarda o nome) e a trilha de auditoria (append-only). **Excluir acesso**: anonimiza o login (e-mail/nome), remove vínculos e bloqueia; a linha fica para não quebrar referências históricas.

## ADR-039 — Temas por paleta 60/30/10 (registro de dados + gerador)
- **Decisão:** modelos de aparência novos são UMA linha em `packages/shared/src/palettes.ts` (`id`, nome, principal/secundária/destaque). `paletteToTheme` (themes.ts) deriva fundo, superfície, cartão, bordas, textos e botões, empurrando as cores até cumprir WCAG AA (texto ≥7:1 nos fundos, destaque-texto ≥4,5:1, texto do botão ≥4,5:1). Escuro ou claro é decidido pela luminância da cor principal.
- **Aplicação:** `themeProps` emite as variáveis CSS inline quando o tema tem `x` (gerado), então não há bloco CSS por tema; a personalização avançada continua sobrepondo. Vale para painel, `/b`, `/s`, `/k`, portal do cliente e plataforma (todos usam as mesmas variáveis).
- **Servidor:** `THEME_IDS` = clássicos + ids das paletas; `org_branding.theme` aceita qualquer id ≤40 caracteres, sem migração. `neon` segue inválido (teste).
- **Teste:** `themes.test.ts` roda o contraste de todos os temas; `appearance-site.test.ts` grava/lê todos.
- **Aviso:** cores principal/secundária marcadas `est: true` foram estimadas das imagens (o destaque costuma ser o HEX legível).
- Sobreposições neutras (`bg-white/10`, `border-white/10`, `divide-white/10`) agora seguem `--w`, para aparecerem nos temas claros; o herói do site (`.on-dark`) fica como estava.

## ADR-040 — Sessão em cookie, 2FA, exclusão de conta, LGPD e cookies (2026-12-15)
- **Sessão:** o ID token do Firebase é usado uma vez (`POST /api/auth/session`) e trocado por um cookie `__Host-nr_sid` HttpOnly + Secure + SameSite=Strict; o banco guarda só o SHA-256 (`auth_sessions`). Expira por inatividade (3 dias) e no máximo em 14 dias; cada aparelho pode ser encerrado; "sair de todos" revoga cookies e tokens. Escrita por cookie exige `Origin` do app (CSRF). O Firebase no navegador passa a usar persistência **em memória**: nenhum token fica guardado no aparelho. Bearer continua aceito para integrações/testes, **exceto** para contas com 2FA.
- **2FA:** TOTP próprio (WebCrypto, RFC 6238), segredo cifrado com `MFA_SECRET` (ou `AI_KEY_SECRET`), 10 códigos de recuperação em hash, anti-reuso por `last_step`, bloqueio de 15 min após 5 erros, avisos ao titular. `/plataforma` exige 2FA ativa e provada na sessão — só quando há segredo configurado, para não trancar o administrador. Escolhido em vez da MFA do Firebase porque esta exige Identity Platform/plano pago.
- **LGPD:** `GET /me/export`, `DELETE /me/account` (senha recente via `X-Reauth-Token` + 2FA), `DELETE /orgs/:id` pelo dono, revogação de marketing pelo portal, pedidos com protocolo e prazo de 15 dias (`privacy_requests`), registro de incidentes não apagável com aviso no app (`security_incidents`).
- **Correção:** exclusão de barbearia com histórico falhava nos gatilhos append-only; gatilhos agora liberam DELETE só para organização marcada em `org_purges` na mesma transação.
- **Front:** central `/conta`, banner de cookies (aceitar/recusar/personalizar com o mesmo peso; estatística sem cookies só após aceite), políticas de cookies e FAQ, mensagem única de erro de login, senha 8+ sem senhas comuns nem vazadas (HIBP k-anonimato), espera progressiva após erros.
- **CI:** varredura de segredos no repositório e no bundle; `pnpm audit` (aviso); Dependabot; bookmark do D1 Time Travel antes de cada migração.
- **Consequência:** depois do deploy, todos precisam entrar de novo uma vez (o login antigo ficava só no Firebase do navegador).


## ADR-041 — Cartão no padrão do app, nova marca com poste girando e imagem sem blob: (2026-12-15)
- **Bug:** "Não foi possível gerar a imagem" e impressão do cartão quebraram com a CSP do ADR-040 (`img-src` sem `blob:`; o script da janela de impressão era inline). `svgToPng` agora carrega por `data:` URL e a impressão é chamada pelo app (`w.print()`). A CSP continua sem `blob:` e sem `unsafe-inline` em script; um teste em `security.test.ts` impede a volta.
- **Marca:** `lib/brand.ts` é a fonte única (poste + pente e tesoura). Poste com listras animadas por SMIL (inline, `<img>` e ícone). `icon.svg`/`mark.svg` animados; PNGs do PWA são estáticos (o sistema não anima ícone instalado). Favicon da aba: 8 quadros trocados só com a aba visível e sem `prefers-reduced-motion`.
- **Cartão:** mesma moldura do app (fundo do tema com brilho, painel arredondado com borda, poste, tile do logo, botão "Agende pelo celular", chips de serviços no verso), cores do tema público da barbearia com texto sempre legível.
- Página pública `/k/:slug`: o logo sem imagem usava texto escuro sobre fundo escuro; agora usa a cor de destaque com texto de contraste e o poste animado ao lado.

## ADR-042 — Tela inicial por perfil, botão voltar e ícone claro (2026-12-16)
- **Entrada por perfil:** `homePath(me)` decide o destino: quem tem vínculo com barbearia (ou barbearia suspensa) vai para `/app/inicio`; quem é só cliente vai para `/c`. No app instalado (`?source=pwa` ou `display-mode: standalone`) a raiz `/` redireciona sozinha; no navegador, quem está logado como equipe também vai direto ao painel, e o visitante sem sessão e o cliente vêem a página de apresentação. Login e cadastro seguem a mesma regra; `/app` para cliente cai em `/c` (exceto `?novo=1`, que abre a criação da barbearia).
- **Acesso restrito:** a Home mostra só os atalhos e blocos permitidos pelas permissões do vínculo (barbeiro: Agenda e Estúdio; sem "Primeiros passos", link de agendamento, previsão financeira nem compartilhar). Rota de painel sem permissão volta para `/app/inicio` (a API continua sendo a barreira real).
- **Cliente:** só site pronto, cartão, apresentação e a área `/c` (horários, marcação, mensagens).
- **Voltar:** não há botão próprio; a logomarca + nome do app no cabeçalho (`BackLogo`) voltam à tela anterior (`history.state.idx`) e, sem tela anterior, vão para o início do painel (ou `/` fora dele).
- **Ícone:** fundo claro arredondado com poste + pente verde + tesoura escura e sombra suave; PNGs do PWA regenerados (o ícone instalado continua estático) e service worker v5 para atualizar os ícones em cache.
- **Correção (2026-12-22):** logo após o login a sessão ficava aberta antes do perfil carregar, e o redirecionamento mandava o dono para `/c` (tela de cliente). `Login` agora espera o perfil (`me`) antes de decidir. Teste novo em `rbac.test.ts`: conta sem vínculo (cliente) não acessa rotas do painel (403/404).

## ADR-043 — Teste de invasão (2026-12-24)
Ataques automatizados contra uma cópia local da API (banco de teste; nunca contra produção): `apps/worker/test/pentest.test.ts` (24 ataques) e `pentest-sweep.test.ts` (todas as rotas × sem login, outra barbearia, cliente, barbeiro, dono nas rotas da plataforma). Passam a rodar no CI.
- **Invadido e corrigido:** (1) SSRF no endereço do provedor de IA: `localhost.`/`x.internal.` (ponto final), DNS curinga (`nip.io`, `sslip.io`, `localtest.me`, `lvh.me`…) e `*.workers.dev`/`*.pages.dev` passavam em `validateBaseUrl`; (2) `next` do login aceitava endereço de fora (redirecionamento aberto).
- **Resistiu:** forja de JWT (alg none, adulterado, expirado, aud/iss, chave falsa), tomada de convite/cadastro com e-mail não verificado, escalada de papel, IDs reais entre barbearias, XSS/JSON-LD, SQLi, abuso do agendamento público (corrida de horário, serviço de outra barbearia, valores gigantes), pagamento acima do total (série e paralelo), CSRF por cookie com origens parecidas, CORS, endpoint de push, descadastro forjado, imagem disfarçada, vazamento em páginas públicas, chat entre clientes.
- **Risco aceito/aberto:** o painel da plataforma só exige 2FA se `MFA_SECRET` existir no servidor (para não trancar o administrador); limite de tentativas é por instância do Worker (não global); DNS rebinding não é detectável sem resolver DNS (a Cloudflare bloqueia rede privada).

## ADR-044 — Segunda rodada do teste de invasão (2026-12-24)
`pentest2.test.ts` ataca sequências, corridas e estados velhos. 11 dos 15 primeiros ataques entraram; corrigidos na raiz:
- **Sequestro de cadastro pelo telefone (grave):** quem se cadastrasse antes com o número de outra pessoa passava a ver/cancelar os horários dela. `findOrCreateCustomer` só junta a um cadastro com conta/e-mail se o e-mail coincidir (público) ou o primeiro nome coincidir (equipe). Custo: pode surgir um segundo cadastro quando o cliente agenda sem login e sem o e-mail que já usou. Resíduo: sem SMS (pago) não há prova de posse do telefone.
- **Limite de agendamentos:** não existia no app do cliente e era furado por pedidos simultâneos na página pública; agora (3 futuros / 5 por dia) é conferido dentro da própria gravação.
- **Ações concorrentes no agendamento:** remarcar + cancelar prendia horário fantasma; falta contava em dobro. O histórico virou trava (primeiro comando do lote; falha desfaz tudo → 409 `state_changed`).
- **2FA:** códigos simultâneos furavam o limite de 5; a tentativa é reservada antes de conferir.
- **Imagens:** estrutura inteira conferida (`lib/image.ts`), no site e na logomarca (a logomarca não tinha verificação).
- **Marketing:** agendamento sem login não desfaz a recusa já registrada.
- **JWT:** recusa `crit` e validade acima de 2 h (reforço; exigiria assinatura do Google).
- **Correção do ADR-043:** o teste de injeção nas páginas `/s` e `/k` não montava a página (sem `ASSETS`), logo não provava nada; refeito com a página montada, e o escape resistiu. A 2FA da plataforma também usa `AI_KEY_SECRET` quando não há `MFA_SECRET`; só fica desligada sem os dois.
- **Prova dos testes:** cada defesa foi desligada de propósito e a suíte acusou.

## ADR-045 — Segunda tranca no banco e convite com prazo (2026-12-24)
Os ataques de convite, papel, outra barbearia/unidade, pagamento e horário já eram barrados nas rotas. A migração 0014 repete no banco o que só existia no código: convite só para o mesmo e-mail verificado, vínculo de cliente só com e-mail verificado, soma dos pagamentos ≤ total. (Virar dono, horário duplicado e mistura de barbearias já eram barrados por CHECK, chave primária e chaves estrangeiras compostas.)
- **Convite de equipe vence em 1 ano** (365 dias, prazo definido pelo dono; antes valia para sempre, inclusive para e-mail digitado errado); convidar de novo renova. Reativar um convite suspenso volta a "convite", não a vínculo sem pessoa.
- Teste percorre TODAS as rotas públicas automaticamente; rota pública nova já nasce vigiada.
- CSRF e injeção (SQL/HTML) ficaram como estavam: já têm duas camadas cada (SameSite=Strict + origem; parâmetros + regra estática no CI; escape + CSP).

## ADR-046 — Auditoria completa e invasões simultâneas (2026-12-25)
`pentest3.test.ts`: 14 falhas provadas antes de corrigir, mais uma (cliente fantasma) achada pelo cenário com 8 atacantes ao mesmo tempo.
- **Limites furados por pedidos simultâneos** (plano, 3 barbearias por conta, 8 fotos) e reativação de profissional sem conferir o plano: viraram gatilhos (migração 0015) → 409.
- **Golpe por e-mail:** o "primeiro nome" digitado por qualquer um (link, chave PIX) ia no lembrete assinado pela barbearia; agora só letras, senão "cliente".
- **Ações críticas da plataforma** (PIX, estorno, excluir conta/acesso) e **ativar 2FA** pedem a senha de novo; mudar o PIX avisa os administradores.
- **Troca de senha:** no login o servidor pergunta ao Firebase quando a senha mudou e revoga as sessões anteriores. Se o Google não responder, o login segue (registrado no log).
- **Cliente fantasma:** agendamento que falha não deixa cadastro nem consentimento.
- **Outros:** `/indicators` dava erro 500 para gerente/filtro de unidade; site de barbearia suspensa continuava no ar; recusa de promoções só valia para e-mail; admin de uma unidade alterava preço de profissional compartilhado (agora exige todas as unidades; bloqueio de agenda segue com uma); calendário `.ics` não escapava `;`; `HEAD /` respondia 404.
- **Retenção:** IP apagado após 6 meses e sessões após 90 dias (a política prometia, o código não fazia). A auditoria continua imutável exceto por essa limpeza de IP.
- **Alertas:** equipe alterada e leitura em massa de clientes (com freio de 100 páginas/hora).
- **Limitador nativo da Cloudflare** por IP, antes do banco; folgado por causa de Wi-Fi/operadora compartilhados. Se faltar ou falhar, o app continua.
- **CI:** o token da Cloudflare era visível na instalação de pacotes de terceiros; agora só nos passos que o usam. Actions fixadas por hash, SAST com regras próprias, auditoria inclui dependências de teste (`ws` corrigido).
- **CSP:** imagens só do próprio app (`img-src 'self' data:`).
