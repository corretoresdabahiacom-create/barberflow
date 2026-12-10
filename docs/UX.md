# UX e layout (2026-12-10)

Padrões adotados dos apps de barbearia/agenda (Booksy, Fresha, Trinks): navegação inferior no celular e menu lateral no computador; passos numerados (barbeiro → serviços → horário → confirmar); cartões de barbeiro com avatar; serviços com ícone, duração e preço; faixa de dias com horários agrupados em manhã/tarde/noite; barra fixa com total e botão de confirmar; atalhos de WhatsApp, ligação e mapa.

Não foram copiados fontes, imagens ou marcas desses apps (direitos autorais). Usamos fonte livre (Plus Jakarta Sans, via @fontsource, hospedada no próprio site), ícones lucide-react (MIT) em "azulejos" com relevo, poste de barbeiro animado em CSS e avatares gerados por iniciais.

## Cliente (`/b/:slug` e `/c`)
- Agendar: 4 passos, aviso de próximo dia com vaga, link de repetição (`?p=<barbeiro>&s=<serviços>`).
- Consultar: aba Início (próximo horário com contagem regressiva), Horários (próximos e histórico).
- Remarcar em 1 toque (`POST /me/appointments/:id/reschedule`, respeita o prazo da barbearia), cancelar, adicionar ao calendário (.ics), rota no mapa, WhatsApp da barbearia.
- Mensagens: chat com a barbearia dentro do app.

## Barbearia (`/app`)
- Agenda: colunas por barbeiro (visão do dono de todos os agregados) ou lista; filtro por barbeiro; resumo (agendados, previsto, barbeiros); remarcar (inclusive trocar de barbeiro), receber, concluir, faltou, cancelar.
- Mensagem ao cliente: modelos prontos (confirmar, lembrete, atraso, pós-atendimento) que abrem o WhatsApp com o texto pronto (gratuito; o envio é do operador). Conversas dentro do app na aba Conversas.
- Barbeiro com apenas `agenda.read_own` continua vendo só a própria agenda (regra do servidor, inalterada).

## Personalizar, Indicadores e Clube
- **Personalizar** (`/app/personalizar`): o proprietário define cor e frase da barbearia e quais serviços têm selo "Em alta"; cada usuário escolhe sua cor, densidade, atalhos da barra inferior (até 4), seções do menu e blocos do Início.
- **Indicadores** (`/app/indicadores`): faturamento, ticket médio, retenção, frequência, produtividade por profissional, clientes sumindo (com botão de WhatsApp) e alerta de atendimentos abertos há mais de 1 dia; atualiza sozinho a cada 30 s.
- **Clube** (`/app/clube`): planos, assinantes e pagamentos (Pendente/Vencido/Pago); a Agenda ganha o filtro "Com clube / Sem clube" e cartões com a cor do status.
- Correções: caixas de seleção legíveis, título da Agenda sem capitalizar "De", destaque único do dia, cartões de resumo sem truncar, aviso quando a verificação anti-robô não carrega.
