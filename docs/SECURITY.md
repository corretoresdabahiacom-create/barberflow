# Segurança e modelo de ameaças (Fase 1)

## Controles implementados (todos com teste, salvo onde indicado)
| Ameaça | Controle |
|---|---|
| Token forjado/expirado/outro projeto | Verificação RS256 + iss/aud/exp/iat; chave desconhecida recusada (testes de auth) |
| Acesso a dados de outra barbearia | Tenant derivado de vínculos, 404, FKs compostas, matriz de isolamento |
| Escalada de privilégio | RBAC no servidor; owner não atribuível; último dono protegido |
| Dupla reserva / corrida | PK em `appointment_slots`; teste com 8 requisições simultâneas |
| Spam/sabotagem da agenda pública | Turnstile (falha fechada), honeypot, 10 reservas/10 min/IP (best-effort em memória), ≤3 futuras e ≤5/24 h por telefone |
| Sequestro de histórico por telefone | Vínculo só por e-mail verificado (teste com atacante) |
| Cancelamento por terceiros | Token aleatório 192 bits, só hash SHA-256 no banco, comparação em tempo constante |
| Pagamento duplicado/excedente | Idempotency-Key + insert condicional atômico; testado com concorrência |
| Adulteração de trilhas | Triggers append-only |
| Sessão roubada | Revogação global (`sessions_valid_after`) |
| XSS/clickjacking | CSP restrita, X-Frame-Options, nosniff; React escapa por padrão (CSP **verificada só como cabeçalho presente**, não auditada contra o Firebase real) |
| SQL injection | Somente `bind`; varredura confere que `${}` em SQL só monta placeholders/colunas fixas |
| Financeiro/estoque/fidelidade (Fase 2) | `Idempotency-Key` obrigatória; lançamentos append-only por trigger; correção só por estorno/ajuste; inserts condicionais atômicos (saldo de estoque e de pontos nunca negativo, mesmo com concorrência — testado); permissões por unidade; comissão do profissional só a própria |
| Lembretes por e-mail | desligado por padrão (organização + provedor); só para cliente com e-mail e **sem opt-out vigente**; um por agendamento (`dedupe_key`); corpo sem telefone e sem token; tentativas limitadas; fila visível só ao dono |
| Vitrine pública | opt-in por unidade (`listed`, exige cidade/UF); só campos de divulgação (sem telefone nem IDs); limite por IP; parâmetros validados |
| Chat | só cliente com vínculo verificado **e** agendamento na unidade; equipe por permissão/unidade; limites de 20 (cliente) e 60 (equipe) msgs/10 min; mensagens ≤ 1000 caracteres, imutáveis; bloqueio pela equipe; apagado na anonimização |
| Marketing | opt-in explícito vigente (sem registro = não recebe), rechecado no envio; link de descadastro assinado (HMAC-SHA256) + `List-Unsubscribe`; teto de 200/dia/organização; só o proprietário; reivindicação atômica contra envio duplo |
| Web Push | criptografia aes128gcm validada contra o vetor do RFC 8291; JWT VAPID ES256; **allowlist de hosts** (FCM, Mozilla, Apple, WNS) — o Worker nunca chama URL arbitrária do usuário (SSRF); máx. 10 aparelhos/conta; payload sem dados sensíveis (nome + trecho); falha de push não afeta a operação |
| Vazamento por erro | Handler global devolve mensagem genérica; detalhes só no log |
| Segredos | Nenhum no repositório; Turnstile secret via `wrangler secret`; `.dev.vars` ignorado |

## Fase 4
| Tema | Controle |
|---|---|
| Privacidade da IA | nada de dado de cliente para provedores; texto do dono com PII mascarada; teste prova que nome/telefone/e-mail de cliente não aparecem no prompt |
| Injeção de prompt | entrada em `<dados>…</dados>` sem permitir fechar o bloco; instrução de sistema de não obedecer; saída sem links/e-mails; humano revisa; nada é enviado/gravado pela IA |
| Abuso/custo | desligada por padrão, cota atômica por barbearia ∧ plano, limite por usuário, timeout de 15 s |
| Chaves de IA | só em `wrangler secret`; Gemini usa cabeçalho `x-goog-api-key` (nunca na URL); log de erro só com id do provedor e status |
| Rede/franquia | consentimento explícito, convite hash/expira/uso único, 4 agregados fixos, saída imediata, 404 para quem está fora |
| Plataforma | `/api/platform/*` só para e-mails verificados da lista; 404 para os demais |

## Limitações honestas
- **Rate limit em memória por isolate**: serve como freio, não como barreira; a barreira real é Turnstile + limites no banco.
- **CPU de 10 ms** do plano Free não foi medida (só em produção). A verificação RSA é a operação mais cara por requisição.
- Testes de invasão automáticos próprios (ADR-043 a 046) rodam a cada deploy; nenhuma revisão por empresa externa foi feita.
- Firebase e Turnstile **não foram exercitados contra os serviços reais** (sem credenciais).
- Chat por polling (sem WebSocket) consome leituras do D1; push é melhor esforço, sem retry. Mensagens de chat **não são criptografadas de ponta a ponta** (a barbearia e o operador do sistema podem lê-las) — dizer isso ao usuário.
- D1 remoto não foi testado: atomicidade de `batch()` foi comprovada somente no emulador local.

## Revisão de 2026-12-07 (pós-primeiro deploy)

Revisão manual do código; **não** substitui pentest. Sem RLS (D1/SQLite): o isolamento entre barbearias é feito na aplicação (ver seção de multi-tenant) e é coberto por testes (matriz de isolamento + varredura estática de SQL).

Conferido nesta rodada:
- Token do Firebase: RS256, `iss`/`aud` = projectId, `exp`/`iat`/`auth_time`, `kid` via JWKS; revogação por `sessions_valid_after`.
- `requireOrg` resolve a organização pelos vínculos do usuário (ID da URL não autoriza); recurso de outra org responde 404.
- API: `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Cache-Control: no-store`, CORS por lista (`ALLOWED_ORIGINS`), corpo limitado a 64 KB, erros internos sem detalhe.
- Estático (`_headers`): CSP restritiva. Ampliada para os domínios do reCAPTCHA do Firebase Auth (projetos novos podem exigir) — mantém `object-src 'none'`, `frame-ancestors 'none'`.
- Criar barbearia exige e-mail verificado; administração da plataforma só por e-mail verificado: o do desenvolvedor (nalmdpro@gmail.com, fixo no código) e os de `PLATFORM_ADMIN_EMAILS` (404 para os demais).

Limitações assumidas (não resolvidas):
- Rate limit em memória por isolate é best-effort. Desde o ADR-046 há também o limitador nativo da Cloudflare por IP (`RL_API` 600/min, `RL_AUTH` 60/min), contado por data center, não no mundo todo.
- `COOP` não é definido de propósito: `signInWithPopup` do Firebase precisa de `window.opener`.
- Nada disso foi testado contra Firebase/Cloudflare reais além do deploy.

### IA: chaves de terceiros (2026-12-07)
Chaves de API de IA cadastradas no painel são cifradas (AES-GCM, `AI_KEY_SECRET`, AAD = organização + id) e nunca retornam pela API nem entram em log/auditoria. Endereços de provedores "compatíveis" passam por validação anti-SSRF. Risco residual: quem controla o Secret `AI_KEY_SECRET` e o banco consegue decifrar; troque o segredo se houver suspeita (as chaves precisam ser recadastradas).


## Monte seu visual (foto do cliente) — 2026-12-08

Dado pessoal sensível em potencial (imagem de rosto). Mitigações: consentimento + 18+ obrigatórios no corpo da requisição; foto só em memória, sem persistência/log/cache; EXIF removido no cliente; validação de magic bytes e tamanho; rate limit por usuário e cota por organização; recurso desligado por padrão e controlado pelo dono; prompt sem inferência de atributos sensíveis; saída sanitizada. Risco residual: o provedor de IA escolhido processa a imagem sob os termos dele (informado ao cliente na tela). Ver LGPD no documento legal antes de ativar em produção.

## Revisão de 2026-12-15 — segurança da conta e LGPD (ADR-040)

Auditoria do código + correções. Status pela regra "só aprovado o que foi testado":

| Requisito | Situação | Evidência | Pendência |
|---|---|---|---|
| Senhas com hash forte | APROVADO (por desenho) | Senha só no Firebase Auth (scrypt); nenhuma tabela/log com senha (`grep` no código) | Política de senha do Firebase (exige plano Identity Platform) não ativada; regra no app: 8+ caracteres, lista de comuns, HIBP |
| Limite de tentativas de login | PARCIAL | Firebase bloqueia (`auth/too-many-requests`); app aplica espera progressiva; 2FA bloqueia 15 min após 5 erros (teste) | O limite de senha é do Google (não testado aqui) |
| Mensagem única de erro | APROVADO | `authErrorMessage`: e-mail inexistente e senha errada = mesma mensagem; "esqueci a senha" sempre igual | Ligar *Email enumeration protection* no Firebase |
| Link de recuperação | APROVADO (por desenho) | Firebase: código aleatório, uso único, 1 hora | — |
| Sessão que expira + cookie HttpOnly/Secure | APROVADO | `security.test.ts`: atributos do cookie, hash no banco, inatividade 3 dias, máximo 14 dias, sair, aparelhos | Não testado no navegador real em produção |
| CSRF | APROVADO | escrita por cookie exige a origem do app (teste); SameSite=Strict | — |
| 2FA administradores | APROVADO | TOTP (vetor RFC 6238), recuperação de uso único, anti-reuso, bloqueio, `/plataforma` exige (testes) | Criar `MFA_SECRET` e ativar a sua 2FA |
| Validação no servidor | APROVADO | Zod estrito em todas as rotas; testes de campo extra/limites | — |
| Segredos fora do navegador | APROVADO | `scripts/check-secrets.mjs --dist` no CI | Ativar *Secret scanning* no GitHub |
| Regra de acesso por tabela (RLS) | APROVADO | D1 sem acesso externo; `docs/ISOLATION.md` lista todas as tabelas (teste falha se faltar uma); matriz de isolamento; varredura de SQL | — |
| LGPD: finalidade/base legal | PARCIAL | `docs/LGPD-DATA-MAP.md` + Política | Revisão jurídica |
| Excluir conta e dados | APROVADO | `DELETE /me/account` e `DELETE /orgs/:id` com senha recente (testes, inclui histórico append-only) | — |
| Pedidos do titular | APROVADO | protocolo, prazo 15 dias, resposta notificada (teste) | — |
| Aviso de vazamento | PARCIAL | Registro de incidentes não apagável + aviso no app aos afetados (teste); plano `docs/INCIDENT-RESPONSE.md` | Comunicação à ANPD é manual |
| Banner/política de cookies | APROVADO (código) | Banner com aceitar/recusar/personalizar iguais; nada opcional carrega antes | Não testado visualmente em produção |
| Cabeçalhos HTTP | APROVADO | HSTS, CSP (igual ao `_headers`, teste), nosniff, frame DENY, Referrer-Policy, Permissions-Policy | — |
| Backups | PARCIAL | D1 Time Travel (bookmark no log de cada deploy) | Restauração nunca testada |
| Dependências | APROVADO | `pnpm audit` limpo (overrides para `websocket-driver` e `@grpc/grpc-js`), Dependabot | — |

Corrigido nesta revisão (bug real): excluir uma barbearia com qualquer agendamento falhava (gatilhos append-only bloqueavam o DELETE). Agora a exclusão marca a organização em `org_purges` dentro da mesma transação; fora dela, as tabelas continuam protegidas (teste).

Riscos residuais: o login por senha acontece no Google (não auditável aqui); rate limit de criação de sessão é em memória (por isolate); quem tem acesso ao painel da Cloudflare (banco + segredos) consegue ler dados — proteja essa conta com 2FA.

## Auditoria de 2026-12-25 (ADR-046) — matriz atual (substitui a de 2026-12-15)
APROVADO só para o que foi executado. "Local" = cópia do sistema no ambiente de desenvolvimento; a produção não foi atacada.

| Requisito | Situação | Evidência | Pendência |
|---|---|---|---|
| RLS | NÃO APLICÁVEL | O D1 não tem RLS. No lugar: isolamento no servidor + chaves e gatilhos no banco | — |
| Isolamento entre usuários e barbearias | APROVADO | `isolation`, `pentest*` (inclui 8 atacantes simultâneos); desligar o filtro faz o teste falhar | — |
| Senhas | PARCIAL | Senha só no Firebase; regra no app: 8+ caracteres, comuns e vazadas recusadas | Política de senha e proteção contra enumeração se ligam no Firebase |
| Recuperação de conta | PARCIAL | Mensagem única; sessões antigas caem no login seguinte à troca (teste) | Link/e-mail são do Google, não testados aqui |
| Sessões | APROVADO | `security.test.ts`, `pentest3` 3.4 | — |
| MFA administrativo | PARCIAL | Exigida no painel, 5 erros bloqueiam, ativação pede senha (testes) | Depende de `MFA_SECRET`/`AI_KEY_SECRET` no servidor e de o administrador ativar |
| APIs | APROVADO | Varredura de todas as rotas; 1.200 pedidos simultâneos por HTTP local: 0 erro interno, 0 vazamento; limitador nativo barrou o excesso | Contagem por data center, aproximada |
| Segredos expostos | APROVADO | Varredura no repositório, no histórico do git e no site gerado; token da Cloudflare só nos passos que o usam | — |
| Cabeçalhos/CORS/CSP | APROVADO (local) | Conferidos por HTTP; nenhum bloqueio de CSP no navegador | Conferir em produção |
| Uploads | APROVADO | `pentest2` (imagem disfarçada), limite da galeria sob corrida | — |
| LGPD (direitos do titular) | APROVADO (técnico) | Exportar, excluir, revogar em todos os canais, pedidos com protocolo; IP apagado em 6 meses | Validação por advogado(a) |
| Cookies | APROVADO (local) | Navegador real: três opções iguais, nada opcional marcado, 0 pedido externo antes da escolha, recusa respeitada | — |
| Exclusão de conta | APROVADO | `security.test.ts`, `billing.test.ts` | — |
| Incidentes | APROVADO (procedimento) | Registro não apagável e aviso no app (teste); `INCIDENT-RESPONSE.md` | Comunicação à ANPD é manual |
| Auditoria administrativa | APROVADO | Trilha imutável (teste), PIX/estorno/exclusões pedem a senha de novo | — |
| Backups | PARCIAL | Exportação e restauração ensaiadas localmente, tabelas idênticas | Ensaiar o Time Travel na nuvem |
| Privacidade, Termos, transparência comercial | PARCIAL | Textos coerentes com o código; cancelamento e reembolso acessíveis | Dados da empresa (`VITE_OPERATOR_*`) e revisão jurídica |
| Crianças e adolescentes | PARCIAL | Termo proíbe; foto exige 18+ | Não há verificação de idade no agendamento |
| SAST e dependências no CI | APROVADO | `.semgrep.yml` (cada regra provada com código ruim); `pnpm audit` limpo | — |
| Branch protegida no GitHub | REPROVADO | API do GitHub: "Branch not protected" | Ligar em Settings → Branches |

**Riscos residuais:** sem SMS (pago) não há prova de posse do telefone; um ataque distribuído (muitos IPs) pode esgotar a cota diária gratuita da Cloudflare e tirar o app do ar até o dia seguinte, sem expor dados; a sessão roubada cai quando o titular entra com a senha nova, não no instante da troca; quem controla a conta da Cloudflare ou do Google controla os dados.

**Indicadores (mensal):** bloqueios de 2FA, alertas de leitura em massa, pedidos LGPD fora do prazo (meta 0), vulnerabilidades altas abertas (meta 0), incidentes abertos.
**Auditorias:** a cada deploy, testes de invasão + SAST + segredos; mensal, painel Segurança e lista de administradores; trimestral, ensaio de restauração e troca de segredos; anual, revisão jurídica.
