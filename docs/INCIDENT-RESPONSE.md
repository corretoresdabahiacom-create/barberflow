# Plano de resposta a incidentes de segurança

Base: LGPD art. 48 e Resolução CD/ANPD nº 15/2024. **Rascunho: validar com advogado(a)/encarregado(a).**

## Papéis
- **Responsável técnico** (desenvolvedor): detecta, contém, investiga, corrige.
- **Encarregado(a)/Jurídico**: avalia risco ao titular, decide e assina as comunicações.
- **Dono da empresa**: aprova comunicação pública e custos.

## Passo a passo (relógio corre desde a ciência do incidente)
1. **Detectar** (D0): alertas no app (painel `/plataforma` → Segurança: bloqueios de 2FA, exclusões, exportações), notificações de "Novo acesso", avisos do GitHub (Dependabot/secret scanning), relato de usuário ou pesquisador.
2. **Registrar** imediatamente em `/plataforma` → Incidentes (título, gravidade, o que aconteceu, dados envolvidos, barbearias afetadas). O registro não pode ser apagado e deve ser mantido por **5 anos**.
3. **Conter** (horas): girar segredos (Cloudflare → Secrets: `MFA_SECRET`, `AI_KEY_SECRET`, `UNSUBSCRIBE_SECRET`, `TURNSTILE_SECRET_KEY`, `VAPID_PRIVATE_KEY`, `EMAIL_API_KEY`; GitHub → `CLOUDFLARE_API_TOKEN`), suspender acessos (`/plataforma` → Acessos), forçar saída (usuário: "Sair de todos os aparelhos"), desabilitar recurso afetado, fazer rollback (Cloudflare → Workers → Deployments → versão anterior).
4. **Preservar evidências**: exportar logs do Worker (Cloudflare → Observability), a trilha `audit_logs` e o bookmark do D1 Time Travel do momento (o deploy grava um no log do CI). Não apagar dados.
5. **Avaliar risco** (até D+2 úteis): quais dados, quantas pessoas, dados sensíveis/financeiros/de crianças? Há risco ou dano relevante (art. 48)? Use o checklist abaixo.
6. **Comunicar** (até **3 dias úteis**, Res. 15/2024): ANPD pelo formulário do site da ANPD; titulares por aviso no app (`/plataforma` → Incidentes → Avisar os afetados) e, se necessário, e-mail. Não espere a investigação terminar: comunicação preliminar pode ser complementada (prazo de complemento: 20 dias úteis).
7. **Recuperar**: corrigir a causa raiz, teste automatizado que reproduz a falha, deploy.
8. **Documentar e aprender**: atualizar o registro (status "Encerrado", medidas), ADR em `DECISIONS.md`, revisar este plano.

## Checklist de gravidade
- [ ] Dados de autenticação (senha/tokens/segredos)? → crítico
- [ ] Dados financeiros ou de pagamento? → alto
- [ ] Dados de muitas barbearias/clientes (> 1)? → alto
- [ ] Dados sensíveis (art. 5º, II) ou de crianças/adolescentes? → alto
- [ ] Os dados estavam cifrados/anonimizados? → reduz
- [ ] O acesso foi interrompido e não há sinal de uso dos dados? → reduz

## Modelo — aviso aos titulares (app/e-mail)
> Assunto: Aviso de segurança sobre seus dados no NaRégua
> Em [data], identificamos [o que aconteceu, em linguagem simples]. Podem ter sido afetados: [dados]. Já fizemos: [medidas]. Riscos possíveis: [riscos]. Recomendamos: troque sua senha, ative a verificação em duas etapas e desconfie de mensagens pedindo dados. Dúvidas: [canal do encarregado]. Protocolo do incidente: [id].

## Modelo — comunicação à ANPD (campos mínimos, art. 6º da Res. 15/2024)
Descrição do incidente; dados e titulares afetados (número estimado); medidas técnicas de segurança antes do incidente; riscos; motivo de eventual demora; medidas para reverter/mitigar; data da ciência; contato do encarregado.

## Alertas que o sistema já gera
Novo acesso em aparelho desconhecido (titular); 5 códigos 2FA errados (titular + administradores); uso de código de recuperação (titular); ativação/desativação de 2FA (titular); novo pedido LGPD (administradores); eventos sensíveis listados em `/plataforma` → Segurança; troca de senha, com queda das sessões antigas (titular); entrada ou mudança de papel na equipe (dono e a pessoa); leitura em massa da lista de clientes (dono); alteração do PIX da plataforma (administradores).

## Ainda não automatizado (fazer manualmente)
Alerta de alteração de permissões fora do horário; monitoramento de consultas anormais no D1. Revisar o painel Segurança semanalmente.
