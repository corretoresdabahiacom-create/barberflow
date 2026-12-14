# Documentos legais

Rascunhos de **Termos de Uso** e **Política de Privacidade** sob a legislação brasileira (LGPD, Marco Civil, CDC) estão em `apps/web/src/content/legal.ts` e são exibidos em `/termos` e `/privacidade` com aviso de rascunho.

- Escritos por IA como ponto de partida. **Exigem revisão por advogado(a)** antes de publicar.
- Dados da empresa: um único lugar, `OPERATOR` em `apps/web/src/config/app.ts` (ou as variáveis `VITE_OPERATOR_NAME`, `VITE_OPERATOR_DOCUMENT`, `VITE_OPERATOR_ADDRESS`, `VITE_PRIVACY_EMAIL`, `VITE_OPERATOR_WHATSAPP`). Sem eles, o rodapé e os textos mostram `[RAZÃO SOCIAL]`, `[CNPJ]`, `[ENDEREÇO COMPLETO]` e `[E-MAIL DE CONTATO]`.
- Rodapé com empresa e links legais em todas as páginas públicas (`components/LegalFooter.tsx`).
- Termos (rascunho 2, 14/12/2026): planos e renovação a cada 30 dias sem débito automático, suspensão após 2 dias de atraso, cancelamento sem multa (botão na aba Plano abre o WhatsApp do suporte), reembolso integral em até 7 dias do primeiro pagamento (CDC art. 49). Prazos de exibição em `BILLING` no mesmo arquivo; precisam bater com `apps/worker/src/domain/billing.ts`.
- Aceite: checkbox obrigatório para criar conta e para entrar com Google; a versão aceita (`LEGAL_VERSION`) e a data ficam em `users.terms_version`/`terms_accepted_at` (migração 0012) e na auditoria (`user.terms_accepted`).
- Papéis LGPD assumidos: cada barbearia = **controladora** dos dados de seus clientes; NaRégua = **operadora**; para cadastro de contas e segurança da plataforma, NaRégua = controladora.
- Implementado no produto: consentimento de marketing separado, opcional e registrado (append-only); exportação e anonimização do titular pelo dono; trilha de auditoria.
- Falta: fluxo para o próprio titular pedir exportação/eliminação sem passar pela barbearia, política de retenção automatizada, registro de operações (art. 37), RIPD, contrato de operador (DPA) para barbearias, aviso de cookies (hoje só armazenamento essencial).

## Fase 3 — pontos para o(a) advogado(a)
- **Marketing**: consentimento separado, específico e revogável; descadastro de 1 clique; registro append-only de cada mudança. Confirmar o texto de coleta do consentimento na reserva.
- **Chat**: conteúdo é dado pessoal; é apagado na anonimização e entra na exportação. Definir prazo de retenção (hoje: indefinido até a anonimização).
- **Vitrine**: só divulga o que o estabelecimento escolhe; avaliações NÃO existem.
- **Push**: depende de permissão do navegador; payload mínimo.

## Fase 4 — pontos para o(a) advogado(a)
- **IA**: listar os provedores como subprocessadores e avisar que, em planos gratuitos, o texto pode ser usado para melhorar produtos (Gemini). O sistema não envia dado de cliente; ainda assim o dono pode digitar dado pessoal em texto livre (há máscara de e-mail/telefone/CPF/CNPJ, mas não de nomes). Decidir se isso exige aviso/cláusula.
- **Rede/franquia**: o aceite registra quem aceitou e os 4 agregados compartilhados; validar se basta para a relação entre as barbearias (contrato entre elas é fora do sistema).
- **Assinatura/plano**: cobrança não existe; termos de uso/contrato de prestação do serviço e política de cancelamento ainda a redigir.
