# Isolamento entre barbearias (substitui o "RLS")

D1 não tem Row Level Security. Garantias que usamos no lugar, em camadas:

1. **Único caminho de acesso**: só o Worker fala com o D1; o navegador nunca recebe credencial de banco.
2. **Tenant derivado, nunca informado**: `requireOrg` busca os vínculos ativos do usuário autenticado na organização da URL. Sem vínculo → **404** (não revela se o ID existe). O ID na URL jamais autoriza sozinho.
3. **Toda SQL de dado de cliente filtra `organization_id`**, e o `UPDATE`/`DELETE` também.
4. **Chaves estrangeiras compostas** `(organization_id, id)`: o banco recusa um agendamento de A apontando para cliente/profissional de B (teste `banco recusa referência cruzada`).
5. **Varredura estática** (`test/static-tenant.test.ts`): falha se alguma SQL em tabela de tenant não menciona `organization_id`, salvo marcador `tenant-ok: <justificativa>` (hoje: busca pública por slug e por token secreto do agendamento; contagem global de organizações por dono). É rede de proteção, **não prova**: um `JOIN ... organization_id` textual passa na varredura mesmo sem filtrar.
6. **Testes comportamentais** (`test/isolation.test.ts`): matriz de ~45 rotas com o dono de A tentando B (todas 404), IDs de B dentro da URL de A, escrita cruzada em A, listagens, página pública.
7. **Verificação de mutação**: removemos o filtro de tenant de uma consulta de propósito e o teste de isolamento falhou, como deve.

## Limites conhecidos
- Um bug de SQL novo pode vazar dados mesmo com a varredura; por isso toda rota nova entra na matriz de isolamento.
- Notificações e `customer_accounts` são escopo de usuário (têm `user_id`), não de organização, por desenho.

## Regra de acesso por tabela (o "RLS" do D1)

Toda tabela precisa estar nesta lista (o teste `security.test.ts › toda tabela do banco tem regra de acesso declarada` falha se uma tabela nova ficar de fora). **Org** = só quem tem vínculo ativo com a barbearia, e conforme a permissão do papel (RBAC). **Titular** = só o próprio usuário logado. **Plataforma** = só o administrador da plataforma com 2FA. **Público** = leitura sem login, apenas dos campos de divulgação.

| Tabela | Escopo | Quem lê | Quem escreve |
|---|---|---|---|
| `users` | titular | o próprio (via `/me`); plataforma (lista de acessos) | o próprio (aceite, exclusão); servidor a partir do login |
| `auth_sessions` | titular | o próprio (aparelhos) | servidor; o próprio encerra |
| `user_mfa` | titular | ninguém lê o segredo depois do cadastro | o próprio (ativar/desativar com código) |
| `mfa_recovery_codes` | titular | ninguém (só hash) | o próprio |
| `user_appearance` | titular | o próprio | o próprio |
| `notifications` | titular | o próprio | servidor |
| `push_subscriptions` | titular | servidor | o próprio |
| `customer_accounts` | titular + org | o próprio; servidor ao montar o portal | servidor (só por e-mail verificado) |
| `privacy_requests` | titular + plataforma | o próprio; plataforma | o próprio abre; plataforma responde |
| `organizations` | org | membros | dono; plataforma (suspender/excluir) |
| `units` | org (+ público por slug) | membros; público só campos de divulgação | dono/admin da unidade |
| `memberships` | org | membros com permissão de equipe | dono/admin (dono não atribuível) |
| `professionals`, `professional_units`, `services`, `professional_services`, `schedules`, `time_blocks` | org (+ público para agendar) | membros; público só o necessário para agendar | gestão da unidade |
| `customers` | org | equipe com permissão de clientes | equipe; titular anonimiza o próprio |
| `customer_consents` | org (append-only) | equipe; titular (exportação) | servidor, titular (revogar) |
| `appointments`, `appointment_items`, `appointment_slots` | org | equipe; titular os próprios | equipe; titular os próprios; público com token secreto |
| `appointment_history` | org (append-only) | equipe | servidor |
| `payments`, `expenses`, `commission_rules`, `commission_entries`, `cash_sessions` | org (financeiro append-only) | permissão financeira; profissional só a própria comissão | permissão financeira |
| `products`, `stock_movements` | org (estoque append-only) | permissão de estoque | permissão de estoque |
| `loyalty_ledger`, `club_plans`, `club_members`, `club_charges` | org | equipe | equipe |
| `chat_threads`, `chat_messages` | org + titular | equipe da unidade; cliente com vínculo verificado | idem (mensagens imutáveis) |
| `campaigns`, `outbox` | org | dono | dono; servidor |
| `ai_settings`, `ai_usage`, `ai_providers` | org | dono | dono (chaves cifradas) |
| `org_branding`, `org_sites`, `site_images` | org (+ público quando publicado) | membros; público o site publicado | dono |
| `org_subscriptions` | org + plataforma | dono; plataforma | plataforma |
| `networks`, `network_members`, `network_invites` | rede (consentimento das duas pontas) | membros da rede (só agregados) | dono da rede; dono convidado |
| `plans` | global | todos (catálogo) | plataforma |
| `platform_payments`, `platform_settings` | plataforma | plataforma; dono vê o próprio cobrança/PIX | plataforma |
| `security_incidents` | plataforma (não pode ser apagado) | plataforma | plataforma |
| `audit_logs` | org + plataforma (append-only) | dono da org; plataforma | servidor |
| `org_purges` | interno | servidor | servidor (só durante a exclusão de uma barbearia) |
