# Proteção jurídica do dono e do desenvolvedor — checklist

Não existe imunidade jurídica: o que reduz o risco é agir com diligência e conseguir provar isso. **Validar com advogado(a) e contador(a).**

## Estrutura
- [ ] Operar por **pessoa jurídica** (MEI/ME/LTDA conforme faturamento) com CNPJ, conta bancária separada e contabilidade: separa patrimônio pessoal do empresarial (sem garantia absoluta: má-fé, confusão patrimonial e dívidas trabalhistas/consumeristas podem atingir sócios).
- [ ] Preencher `VITE_OPERATOR_*` (razão social, CNPJ, endereço, e-mail do encarregado): aparecem no rodapé e nos documentos.
- [ ] Nomear o(a) **encarregado(a)** (pode ser o próprio dono em agente de pequeno porte — Res. CD/ANPD nº 2/2022 dispensa a indicação, mas exige canal de comunicação).

## Contratos
- [ ] Contrato de prestação de serviço com desenvolvedores/prestadores com **cessão de propriedade intelectual** do código para a empresa e **confidencialidade**.
- [ ] Aceitar os termos de proteção de dados (DPA) da Cloudflare e do Google/Firebase nos painéis; guardar PDF.
- [ ] Termos de Uso e Política de Privacidade revisados por advogado(a); cada versão aceita fica registrada (`users.terms_version`).
- [ ] Contrato/termo com a barbearia deixando claro que ela é **controladora** dos dados dos clientes dela.

## Evidências de diligência (o que este repositório já guarda)
- Decisões técnicas (`DECISIONS.md`), mapa de dados (`docs/LGPD-DATA-MAP.md`), plano de incidentes (`docs/INCIDENT-RESPONSE.md`), regras de acesso por tabela (`docs/ISOLATION.md`), testes automáticos de segurança executados a cada deploy (CI), trilha de auditoria append-only, registro de incidentes não apagável, pedidos LGPD com protocolo.

## Rotina
- Mensal: revisar `/plataforma` → Segurança e Pedidos LGPD (prazo 15 dias); revisar quem é administrador (`PLATFORM_ADMIN_EMAILS`).
- Trimestral: revisar dependências (Dependabot), girar segredos críticos, testar restauração do D1 (Time Travel) num banco de teste.
- Anual: revisão jurídica dos documentos; pentest externo se a base crescer.
- Seguro de responsabilidade cibernética: avaliar quando houver faturamento (custo, não obrigatório).
