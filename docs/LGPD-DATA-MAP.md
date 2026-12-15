# Mapa de dados pessoais (LGPD) — registro das operações de tratamento (art. 37)

Revisado em 2026-12-15 a partir do código (migrações 0001–0013). Mantenha coerente com a Política de Privacidade (`apps/web/src/content/legal.ts`). **Rascunho técnico: validar com advogado(a)/encarregado(a).**

Papéis: o **operador da plataforma** (empresa dona do NaRégua) é **controlador** dos dados de conta/uso; cada **barbearia** é **controladora** dos dados dos clientes dela, e a plataforma é **operadora** desses dados.

| Dado | Finalidade | Necessidade | Base legal (LGPD) | Onde fica | Retenção | Compartilhamento | Proteção | Exclusão |
|---|---|---|---|---|---|---|---|---|
| Nome e e-mail da conta | Login e identificação | Sim | Execução de contrato (7º, V) | D1 `users`; Firebase Auth | Enquanto a conta existir | Google Firebase | TLS; acesso só do titular | Excluir conta (app) → anonimizado; login apagado no Firebase |
| Senha | Autenticar | Sim | Execução de contrato | **Só no Firebase** (hash scrypt) | Até excluir a conta | Google Firebase | Nunca chega ao NaRégua | Excluir conta |
| Sessões/aparelhos (rótulo "Chrome no Android", datas) | Manter login, aviso de novo acesso | Sim | Execução de contrato; segurança (7º, V e IX; 46) | D1 `auth_sessions` (só hash do cookie) | 14 dias de validade; histórico ~90 dias | — | Cookie HttpOnly/Secure/SameSite | Revogadas na exclusão |
| Segredo 2FA e códigos de recuperação | Proteger a conta | Sim (quem ativar) | Execução de contrato; segurança | D1 `user_mfa` (cifrado AES-GCM), `mfa_recovery_codes` (hash) | Até desativar | — | Segredo do Worker `MFA_SECRET` | Apagado ao desativar/excluir |
| Aceite dos Termos (versão, data) | Prova do aceite | Sim | Exercício regular de direitos (7º, VI) | D1 `users`, `audit_logs` | 5 anos após o fim da conta | — | Auditoria append-only | Mantido (base legal própria) |
| IP em registros de segurança | Segurança, antifraude, Marco Civil art. 15 | Sim | Obrigação legal; legítimo interesse (7º, II e IX) | D1 `audit_logs.ip`; memória (limites) | 6 meses (IP); auditoria 5 anos | Cloudflare | Acesso só do dono/plataforma | Rotina de expurgo de IP (pendente, ver abaixo) |
| Cliente da barbearia: nome, telefone, e-mail (opc.), observações | Agendamento e avisos do serviço | Sim | Execução de contrato/procedimentos preliminares (7º, V) — controlador: barbearia | D1 `customers`, `appointments` | Enquanto a barbearia mantiver | Barbearia; e-mail (se ligado) | Isolamento por organização; RBAC | Anonimizar (dono ou titular pelo app) |
| Consentimentos de comunicação | Provar opt-in/opt-out | Sim | Obrigação legal; exercício de direitos | D1 `customer_consents` (append-only) | Enquanto houver cadastro + 5 anos | — | Append-only | Apagado só com a barbearia |
| E-mail para promoções | Marketing da barbearia | Não (opcional) | **Consentimento** (7º, I), caixa separada e desmarcada | D1 `customers`, `outbox` | Até revogar | Provedor de e-mail | Link de descadastro assinado; revogação no app | Revogar (link ou app) |
| Mensagens do chat | Atendimento | Sim (quem usar) | Execução de contrato | D1 `chat_messages` | Enquanto houver cadastro | — | Só equipe da unidade e o cliente | Apagadas na anonimização |
| Foto ("Monte seu visual") | Simular corte | Não | **Consentimento** específico + 18+ | Só memória | Não guardada | Provedor de IA escolhido | Sem log/cache; EXIF removido | — |
| Inscrição de push | Notificações | Não | Consentimento (permissão do navegador) | D1 `push_subscriptions` | Até desativar/expirar | Google/Apple/Mozilla/Microsoft | Allowlist de hosts | Apagada na exclusão |
| Pagamentos à plataforma | Cobrança e fiscal | Sim | Obrigação legal; contrato | D1 `platform_payments` | 5 anos | — | Só plataforma | Mantido (obrigação legal) |
| Pedidos do titular | Atender o art. 18 | Sim | Obrigação legal | D1 `privacy_requests` | 5 anos | — | Só titular e plataforma | E-mail removido na exclusão da conta |
| Registro de incidentes | Res. CD/ANPD 15/2024 | Sim | Obrigação legal | D1 `security_incidents` (não apagável) | ≥ 5 anos | ANPD, se exigido | Trigger contra DELETE | — |
| Estatística de uso | Medir uso/desempenho | Não | **Consentimento** (banner) | Cloudflare Web Analytics (agregado, sem cookie) | Conforme Cloudflare | Cloudflare | Só carrega após aceite | Recusar no banner |
| Prefixo do hash da senha (5 caracteres) | Bloquear senha vazada | Sim | Legítimo interesse/segurança | Não guardado | — | Have I Been Pwned (k-anonimato) | Não identifica a pessoa | — |

## Não coletamos
IMEI, contatos, arquivos do aparelho, localização precisa, fingerprinting, dados sensíveis (art. 5º, II) de forma intencional. A foto do "Monte seu visual" pode revelar traços físicos: por isso consentimento específico, sem armazenamento e sem inferência de atributos sensíveis.

## Pendências conhecidas
- Expurgo automático de IP em `audit_logs` após 6 meses: a tabela é append-only (gatilho); exige decisão (anonimizar o IP por rotina com exceção no gatilho). Hoje o IP é gravado em eventos de agenda (criar/cancelar/remarcar), aceite de termos e criação de sessão.
- Contratos de operador (DPA) com Cloudflare e Google: aceitar os termos de proteção de dados nos painéis dos dois (gratuito) e guardar cópia.
- Relatório de Impacto (RIPD) recomendado para o recurso de foto e para o chat, se crescerem.
