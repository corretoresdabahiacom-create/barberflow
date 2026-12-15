import { APP_NAME, BILLING, OPERATOR } from "../config/app";

/**
 * RASCUNHO de documentos legais conforme a legislação brasileira (LGPD – Lei 13.709/2018, Marco Civil da Internet –
 * Lei 12.965/2014, CDC – Lei 8.078/1990, Decreto 7.962/2013 do comércio eletrônico, Resoluções CD/ANPD nº 2/2022, 15/2024 e 19/2024).
 * Redigido por IA a partir do que o sistema faz de verdade: NÃO substitui revisão por advogado(a) antes da publicação.
 * Texto editável: ajuste aqui e preencha os dados do controlador em src/config/app.ts (variáveis VITE_OPERATOR_*).
 * O mapa completo de dados (finalidade, base legal, prazo) está em docs/LGPD-DATA-MAP.md: mantenha os dois coerentes.
 */
export interface Section { id?: string; title: string; body: string[] }

/** Mude a versão sempre que o texto mudar: o aceite registrado no cadastro guarda esta versão. */
export const LEGAL_VERSION = "2026-12-15-rascunho-3";

export const TERMS: Section[] = [
  { title: "1. Quem somos", body: [`${APP_NAME} é uma plataforma de agendamento e gestão para barbearias, operada por ${OPERATOR.name}, CNPJ ${OPERATOR.document}, com sede em ${OPERATOR.address}. Contato: ${OPERATOR.contactEmail} e WhatsApp ${OPERATOR.whatsapp}.`, "Cada barbearia é responsável pelos serviços que presta, preços, horários e atendimento. A plataforma fornece o sistema de agendamento e gestão."] },
  { title: "2. Uso por clientes", body: ["Você pode agendar sem criar conta, informando nome e telefone. Criar conta permite acompanhar e remarcar seus agendamentos.", "Para o cliente da barbearia, o uso da plataforma é gratuito.", "Você se compromete a informar dados verdadeiros e a comparecer ou cancelar dentro do prazo definido pela barbearia. Faltas repetidas podem levar a restrições definidas pela barbearia."] },
  { title: "3. Uso por barbearias", body: ["O titular da conta é responsável pelos acessos concedidos à equipe, pelo cadastro de serviços e preços e pelo tratamento dos dados de seus clientes, atuando como controlador desses dados; a plataforma atua como operadora, seguindo as instruções da barbearia e esta política.", "A barbearia deve dar a cada pessoa da equipe um acesso próprio (é proibido compartilhar login) e retirar o acesso de quem sair da equipe."] },
  { id: "seguranca", title: "4. Segurança da conta", body: [
    "Sua senha é pessoal. O NaRégua nunca pede a senha por e-mail, WhatsApp ou telefone. Use uma senha forte e exclusiva; senhas comuns ou que já apareceram em vazamentos são recusadas no cadastro.",
    "Recomendamos ativar a verificação em duas etapas (aplicativo autenticador) em Privacidade e segurança. Ela é obrigatória para quem administra a plataforma.",
    "Cada acesso fica registrado como um aparelho, vale por até 14 dias e encerra após 3 dias sem uso. Você é avisado de acessos em aparelhos novos e pode encerrar qualquer sessão a qualquer momento.",
    "Se suspeitar de acesso indevido, troque a senha, encerre as sessões e avise o suporte. As medidas de segurança que adotamos não transferem a você os riscos do sistema: respondemos pelas falhas de segurança do serviço nos termos da lei.",
  ] },
  { id: "condutas", title: "5. Condutas proibidas", body: ["Usar a plataforma para fins ilícitos; enviar mensagens não solicitadas (spam); tentar acessar dados de outras barbearias ou contas; testar vulnerabilidades sem autorização por escrito; automatizar acessos de forma abusiva; inserir dados de terceiros sem base legal; ou se passar por outra pessoa.", "Vulnerabilidades encontradas de boa-fé devem ser relatadas para o contato acima, sem explorar nem divulgar antes da correção."] },
  { id: "pagamentos", title: "6. Planos, pagamento e renovação", body: [
    "O valor de cada plano aparece na página inicial e na aba Plano do painel antes de qualquer pagamento. Vale o valor mostrado no momento do pagamento.",
    `A assinatura é pré-paga. Cada pagamento libera ${BILLING.periodDays} dias de uso. A renovação é pelo mesmo valor do plano escolhido e não é automática: não há cartão salvo nem débito automático. O pagamento é feito por PIX, e o comprovante é enviado ao suporte pelo WhatsApp ${OPERATOR.whatsapp}.`,
    `Se a renovação não for paga, a conta é suspensa ${BILLING.graceDays} dias após o vencimento. Os dados não são apagados pela suspensão, e o acesso volta assim que o pagamento é registrado.`,
    "Qualquer mudança de preço será avisada no aplicativo antes do vencimento seguinte e só vale a partir da renovação seguinte ao aviso.",
    "A plataforma não processa pagamentos dos clientes da barbearia: o registro de recebimentos do salão é manual e feito pela própria barbearia.",
  ] },
  { id: "cancelamento", title: "7. Cancelamento", body: [
    "Você pode cancelar quando quiser, sem multa e sem fidelidade. Basta não renovar ou pedir o cancelamento ao suporte pelo WhatsApp; o botão \"Cancelar assinatura\" na aba Plano do painel abre a conversa já com o pedido.",
    "Depois do cancelamento, o acesso continua até o fim do período já pago. Antes disso, o dono pode exportar os dados dos clientes pelo painel.",
    "O dono também pode excluir a barbearia e todos os dados dela a qualquer momento em Privacidade e segurança, sem precisar falar com ninguém. Registros de auditoria e de pagamentos à plataforma são mantidos pelo prazo exigido em lei.",
  ] },
  { id: "reembolso", title: "8. Reembolso", body: [
    `Direito de arrependimento (Código de Defesa do Consumidor, art. 49): se você pedir em até ${BILLING.refundDays} dias corridos a partir do primeiro pagamento, devolvemos o valor integral pelo mesmo meio (PIX).`,
    "Depois desse prazo, o período já pago não é devolvido em parte, mas o acesso continua até o fim dele. Cobranças em duplicidade ou por engano são sempre devolvidas.",
    `Para pedir reembolso, fale com o suporte pelo WhatsApp ${OPERATOR.whatsapp} ou pelo e-mail ${OPERATOR.contactEmail}, informando o nome da barbearia e o comprovante.`,
  ] },
  { id: "propriedade", title: "9. Propriedade intelectual", body: ["O software, a marca e o layout do NaRégua pertencem ao operador. Os dados e conteúdos que você cadastra (fotos, textos, cadastro de clientes) continuam sendo seus ou da sua barbearia; você nos autoriza a usá-los apenas para prestar o serviço."] },
  { id: "suspensao", title: "10. Suspensão e encerramento", body: ["Podemos suspender o acesso em caso de falta de pagamento (item 6), violação destes Termos, risco à segurança de outros usuários ou ordem legal, informando o motivo sempre que possível. Você pode encerrar e excluir sua conta a qualquer momento pelo app."] },
  { title: "11. Disponibilidade e responsabilidade", body: ["Buscamos manter o serviço disponível e seguro, mas não garantimos funcionamento ininterrupto. Não nos responsabilizamos por indisponibilidade de internet de terceiros ou por conflitos entre cliente e barbearia sobre o serviço prestado por ela, sem prejuízo dos direitos garantidos pelo Código de Defesa do Consumidor e pela LGPD."] },
  { title: "12. Atendimento, alterações e foro", body: [`Atendimento: ${OPERATOR.contactEmail} e WhatsApp ${OPERATOR.whatsapp}, em dias úteis.`, "Podemos atualizar estes Termos; mudanças relevantes serão avisadas no aplicativo, e o aceite de cada versão fica registrado.", "Foro: o do domicílio do consumidor, nos termos do CDC."] },
];

export const PRIVACY: Section[] = [
  { title: "1. Controlador e canal do titular", body: [
    `Para os dados de cadastro da conta e de uso da plataforma, o controlador é ${OPERATOR.name} (CNPJ ${OPERATOR.document}, ${OPERATOR.address}).`,
    `Para os dados dos clientes de cada barbearia (nome, telefone, histórico de horários), a barbearia é a controladora e ${APP_NAME} é operador, tratando os dados só para prestar o serviço a ela.`,
    `Encarregado(a) pelo tratamento de dados e canal do titular: ${OPERATOR.contactEmail}. Também dá para abrir pedidos pelo app, em Privacidade e segurança.`,
  ] },
  { id: "dados", title: "2. Quais dados usamos, para quê e com qual base legal", body: [
    "Conta (nome, e-mail): criar e manter seu acesso. Base: execução de contrato (art. 7º, V). Guardados enquanto a conta existir.",
    "Senha: não guardamos. Quem guarda é o Google Firebase Authentication, com hash forte e lento (scrypt); o NaRégua nunca recebe nem vê a sua senha.",
    "Sessões e aparelhos (navegador e sistema, como \"Chrome no Android\", datas de acesso): manter você conectado com segurança e avisar acesso novo. Base: execução de contrato e segurança (arts. 7º, V e IX, e 46). Até 90 dias após o fim da sessão.",
    "Verificação em duas etapas (segredo cifrado e códigos de recuperação só em hash): proteger a conta. Base: execução de contrato e segurança. Até você desativar.",
    "Cliente de barbearia (nome, telefone, e-mail opcional, horários, observações): fazer e gerenciar o agendamento. Base: execução de contrato ou procedimentos preliminares (art. 7º, V), sob controle da barbearia. Enquanto a barbearia mantiver o cadastro; anonimizado a pedido.",
    "Comunicações de promoções (e-mail): só com o seu consentimento, marcado à parte e nunca pré-marcado (art. 7º, I). Até você revogar, pelo link do e-mail ou pelo app.",
    "Aceite dos Termos (versão e data) e registros de consentimento: provar o que foi aceito. Base: exercício regular de direitos (art. 7º, VI). Até 5 anos após o fim da conta.",
    "Registros de segurança e auditoria (ações feitas, data, endereço IP): segurança, prevenção a fraude e guarda exigida pelo Marco Civil (art. 15: 6 meses para registros de acesso). Base: obrigação legal e legítimo interesse (art. 7º, II e IX). IP por até 6 meses; trilha de auditoria por até 5 anos.",
    "Pagamentos à plataforma (plano, valor, data): cobrança e obrigações fiscais. Base: obrigação legal e execução de contrato. 5 anos.",
    "Foto do recurso \"Monte seu visual\" (quando a barbearia oferece): simular cortes. Base: consentimento específico, com confirmação de maioridade. A foto não é guardada.",
    "Pedidos sobre seus dados (LGPD): atender seus direitos. Base: obrigação legal. 5 anos.",
    "Estatística de uso (opcional): contar visitas e medir desempenho sem identificar você. Base: consentimento pelo aviso de cookies.",
    "Não usamos seus dados para decisões automatizadas que afetem seus interesses, nem para publicidade de terceiros, e não vendemos dados.",
  ] },
  { id: "dispositivo", title: "3. Dados do aparelho e localização", body: ["Do seu aparelho usamos apenas o tipo de navegador e de sistema (para listar seus acessos) e o endereço IP de forma temporária (para segurança e limite contra abuso). Não coletamos IMEI, contatos, arquivos, localização precisa nem fazemos \"impressão digital\" do aparelho. A câmera só é usada quando você mesmo escolhe tirar uma foto."] },
  { id: "compartilhamento", title: "4. Com quem compartilhamos (fornecedores)", body: [
    "Cloudflare (hospedagem, banco de dados, verificação anti-robô Turnstile e, se você permitir, estatística sem cookies).",
    "Google Firebase (login com e-mail e senha ou com Google).",
    "Serviços de notificação do seu navegador (Google, Apple, Mozilla ou Microsoft), só se você ativar as notificações.",
    "Provedor de e-mail, só se a barbearia ativar lembretes ou campanhas por e-mail.",
    "Provedores de inteligência artificial escolhidos pela barbearia, que nunca recebem dados de clientes (nomes, telefones e e-mails são retirados antes).",
    "Serviço Have I Been Pwned, no cadastro, para saber se uma senha já vazou: recebe só os 5 primeiros caracteres de um código da senha, nunca a senha nem o seu e-mail.",
    "Autoridades, quando houver obrigação legal ou ordem judicial.",
    "Alguns desses fornecedores processam dados fora do Brasil. A transferência internacional segue o art. 33 da LGPD e a Resolução CD/ANPD nº 19/2024, com as cláusulas contratuais e garantias oferecidas por eles.",
  ] },
  { id: "retencao", title: "5. Por quanto tempo guardamos", body: ["Os dados ficam enquanto a conta ou o cadastro estiver ativo e pelos prazos do item 2. Ao fim, são apagados ou anonimizados (deixam de identificar a pessoa). Ficam guardados apenas os registros que a lei exige ou que servem para defesa em processos, pelo prazo necessário."] },
  { id: "direitos", title: "6. Seus direitos e como exercer", body: [
    "Você pode pedir confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre compartilhamento e revogação de consentimento (art. 18).",
    "No app, em Privacidade e segurança: baixe seus dados na hora, exclua sua conta, deixe de receber promoções e abra pedidos com número de protocolo. Respondemos em até 15 dias.",
    "Dados guardados por uma barbearia também podem ser pedidos diretamente a ela, que é a controladora; quando o pedido chegar a nós, encaminhamos.",
    "Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).",
  ] },
  { id: "exclusao", title: "7. Exclusão da conta", body: ["A exclusão é feita pelo próprio app, em Privacidade e segurança, com a mesma facilidade do cadastro: basta confirmar a senha (e o código, se a verificação em duas etapas estiver ativa). Apagamos nome, e-mail, aparelhos, notificações e vínculos; você pode também apagar seu cadastro de cliente nas barbearias. Se você for o único dono de uma barbearia, pode excluí-la junto, com todos os dados dela. Mantemos só o que a lei exige (item 5)."] },
  { id: "seguranca", title: "8. Segurança", body: ["Usamos comunicação criptografada (HTTPS), sessão em cookie protegido (HttpOnly, Secure, SameSite) com prazo de validade, verificação em duas etapas, limites contra tentativas repetidas, isolamento dos dados entre barbearias, controle de acesso por papel, segredos cifrados, trilha de auditoria que não pode ser alterada e testes automáticos de segurança. Nenhum sistema é 100% seguro; trabalhamos para reduzir riscos e corrigir falhas rapidamente."] },
  { id: "incidentes", title: "9. Incidentes de segurança", body: ["Se ocorrer um incidente que possa trazer risco ou dano relevante a você, comunicamos a ANPD e as pessoas afetadas em até 3 dias úteis, conforme a Resolução CD/ANPD nº 15/2024, por aviso no app e pelos contatos disponíveis, dizendo o que aconteceu, quais dados foram afetados, os riscos e o que fazer. Todo incidente fica registrado por no mínimo 5 anos."] },
  { id: "cookies", title: "10. Cookies e armazenamento no aparelho", body: ["Usamos o essencial para o app funcionar e, só com a sua permissão, estatística de uso sem cookies. Não usamos cookies de publicidade. Detalhes, prazos e como mudar sua escolha estão na Política de Cookies (link no rodapé)."] },
  { id: "criancas", title: "11. Crianças e adolescentes", body: ["O serviço não é direcionado a menores de 18 anos. O agendamento de um menor deve ser feito pelo responsável legal, com os dados do responsável (art. 14). O recurso de foto exige confirmação de maioridade."] },
  { title: "12. Alterações desta política", body: ["Podemos atualizar esta política para refletir mudanças no serviço ou na lei. Mudanças relevantes são avisadas no app, e a versão aceita fica registrada."] },
];

export const COOKIES: Section[] = [
  { title: "1. O que são", body: ["Cookies e armazenamento local são pequenos dados que um site guarda no seu navegador. Usamos o mínimo necessário e pedimos sua permissão para o que é opcional."] },
  { title: "2. Essenciais (sempre ativos)", body: [
    "__Host-nr_sid (cookie): mantém você conectado com segurança. É HttpOnly (nenhum script da página consegue ler), Secure (só por HTTPS) e SameSite=Strict (outro site não consegue usar). Dura até 14 dias e encerra após 3 dias sem uso, ou ao sair.",
    "Preferências do app (armazenamento local): tema/aparência, aviso de instalação já visto, preferências de tela e a sua escolha sobre cookies (com data e versão).",
    "Arquivos do aplicativo (cache do service worker): para o app abrir rápido e funcionar com internet fraca. Não contém dados pessoais.",
    "Verificação anti-robô (Cloudflare Turnstile) no agendamento sem login: protege a agenda da barbearia contra abuso.",
    "Essenciais não dependem de consentimento (são necessários para o serviço que você pediu), mas você pode apagá-los no navegador; nesse caso, será preciso entrar de novo.",
  ] },
  { title: "3. Estatística (opcional)", body: ["Cloudflare Web Analytics: conta visitas e mede o desempenho das páginas sem cookies e sem identificar você. Só é carregado se você aceitar. Fornecedor: Cloudflare, Inc."] },
  { title: "4. Publicidade", body: ["Não usamos cookies de publicidade nem pixels de redes sociais. Se isso mudar, nada será instalado antes da sua permissão."] },
  { title: "5. Como mudar sua escolha", body: ["Use o link \"Preferências de cookies\" no rodapé de qualquer página. Recusar o opcional não muda nada no funcionamento do app. Você também pode apagar os dados do site nas configurações do navegador."] },
];

export const FAQ: Section[] = [
  { id: "reembolso", title: "Posso pedir reembolso?", body: [`Sim. Até ${BILLING.refundDays} dias corridos do primeiro pagamento, devolvemos o valor integral por PIX (direito de arrependimento, CDC art. 49). Cobrança em duplicidade ou por engano é sempre devolvida. Peça pelo WhatsApp ${OPERATOR.whatsapp} ou pelo e-mail ${OPERATOR.contactEmail}, com o nome da barbearia e o comprovante.`] },
  { title: "Depois de 7 dias, ainda tenho reembolso?", body: ["O período já pago não é devolvido em parte, mas o acesso continua até o fim dele. Você não é cobrado de novo se não renovar."] },
  { id: "renovacao", title: "A renovação é automática? Quanto custa?", body: [`Não é automática: não guardamos cartão. Cada pagamento por PIX libera ${BILLING.periodDays} dias, e a renovação custa o mesmo valor do plano, mostrado na aba Plano. Mudança de preço é avisada antes e só vale na renovação seguinte.`] },
  { id: "cancelar", title: "Como cancelo?", body: ["Basta não renovar, ou tocar em \"Cancelar assinatura\" na aba Plano. Não tem multa nem fidelidade. Para apagar tudo, use Privacidade e segurança > Excluir a barbearia."] },
  { title: "O que acontece se eu atrasar?", body: [`A conta é suspensa ${BILLING.graceDays} dias após o vencimento. Nada é apagado: o acesso volta assim que o pagamento é registrado.`] },
  { title: "Como baixo ou apago meus dados?", body: ["No app, em Privacidade e segurança: \"Baixar meus dados\" e \"Excluir minha conta\". Também dá para abrir um pedido com protocolo, respondido em até 15 dias."] },
];
