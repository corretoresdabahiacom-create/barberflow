# IA assistiva (Fase 4)

**Estado honesto:** implementada e testada **somente com provedores falsos** (`fetch` e binding simulados). **Nenhum provedor real foi chamado** (sem chaves). Os formatos de requisição seguem a documentação pública, mas só se provam na primeira chamada real.

## O que a IA faz (e não faz)
- Sugere texto de campanha, descrição de serviço e um resumo em linguagem simples dos números do período.
- **Nunca** envia, salva ou altera nada sozinha: devolve sugestão; a pessoa revisa e copia.
- **Nenhum dado de cliente** vai para a IA. Entram só: texto livre digitado pelo dono (com e-mail/telefone/CPF/CNPJ mascarados), nome da barbearia, nomes de serviços do catálogo e números agregados.
- A saída é tratada como **não confiável**: links, e-mails e blocos de código são removidos (anti-phishing por injeção de prompt); tamanho limitado; o texto do usuário vai dentro de `<dados>…</dados>` e não consegue fechar o bloco.

## Controles
| Controle | Onde |
|---|---|
| Desligada por padrão; só o proprietário liga (`org.manage`) e define a cota da barbearia | `PUT /api/orgs/:id/ai/settings` |
| Cota diária efetiva = **menor** entre cota da barbearia e cota do plano; reserva **atômica** (INSERT condicional) — 6 chamadas simultâneas com cota 2 → 2 passam (testado) | `ai_usage` |
| Falha do provedor devolve a reserva (não consome cota) | idem |
| Limite por usuário: 10 chamadas/min (memória do isolate, freio) | `rateLimit` |
| Registro de uso só com metadados (sem texto enviado/recebido) | `ai_usage` |
| Permissões: `ai.use` (dono, admin de unidade, gerente); campanha exige também `marketing.manage` (dono); descrição exige `catalog.write`; resumo/ajustes só dono | `permissions.ts` |

## Provedores (cadeia com fallback; ordem em `AI_PROVIDER_ORDER`, padrão abaixo)
Um provedor só entra na cadeia se a chave estiver configurada. Erro, timeout (15 s), HTTP ≠ 2xx ou resposta vazia → tenta o próximo. Se todos falharem: 503 e a cota é devolvida.

| Ordem | Id | Segredo/variável | O que a pesquisa desta fase (nov/2026) encontrou | Risco |
|---|---|---|---|---|
| 1 | `gemini` | `GEMINI_API_KEY`, `GEMINI_MODEL` (padrão `gemini-2.5-flash`) | Camada gratuita sem cartão, limites baixos e variáveis por modelo (comparativo de abr/2026: ~5–15 req/min, 20–1.500 req/dia). **No plano gratuito o conteúdo pode ser usado para melhorar produtos do Google** (a exceção de treino vale para UE/Reino Unido/EEA). | Nome/limites de modelo mudam; a página oficial lida estava desatualizada → **confirme no AI Studio** |
| 2 | `groq` | `GROQ_API_KEY`, `GROQ_MODEL` (padrão `llama-3.3-70b-versatile`) | Gratuito, sem cartão (~30 req/min, ~1.000 req/dia, segundo comparativo de terceiros); sem treino com seus dados, segundo o mesmo comparativo | Terceiro, não confirmado na página oficial |
| 3 | `openrouter` | `OPENROUTER_API_KEY`, `OPENROUTER_MODEL` (padrão `openrouter/free`) | Modelos gratuitos: ~20 req/min e ~50 req/dia (1.000/dia após depósito de US$ 10), segundo comparativo | Modelos gratuitos mudam/somem; o id padrão deve ser conferido |
| 4 | `workers-ai` | binding `AI` (já em `wrangler.jsonc`), `WORKERS_AI_MODEL` (padrão `@cf/meta/llama-3.1-8b-instruct`) | **10.000 Neurons/dia grátis**, zera 00:00 UTC; ao estourar no plano Free, as chamadas falham (documentação oficial da Cloudflare) | Modelo menor/qualidade menor em português |
| 5 | `xai` (**Grok**) | `XAI_API_KEY` **e** `XAI_MODEL` (obrigatório) | **A API do Grok não tem camada gratuita publicada**: é cobrada por token. Programas de créditos "por compartilhar dados" aparecem só em páginas de terceiros, não confirmados. | **Pago.** Só ligue se aceitar o custo e os termos. Sem `XAI_MODEL` não entra na cadeia |

Seu pedido foi "grok, Gemini e outras gratuitas": Gemini, Groq, OpenRouter e Workers AI são gratuitos (com os limites acima); **Grok está integrado, mas é pago** — por isso fica por último e desligado até haver chave.

## Privacidade (ler antes de ligar)
Planos gratuitos de alguns provedores **podem usar o conteúdo enviado para melhorar produtos** (Gemini grátis, por exemplo). Por isso o sistema não envia dado de cliente. O painel mostra esse aviso. Para dados mais sensíveis no futuro, use um plano pago com termos de não-treino ou o Workers AI. Registrar o uso de IA e seus subprocessadores nos termos/política (docs/LEGAL.md) é pendência jurídica.

## Como configurar (opcional)
```
npx wrangler secret put GEMINI_API_KEY     # idem GROQ_API_KEY, OPENROUTER_API_KEY, XAI_API_KEY
# vars no wrangler.jsonc: GEMINI_MODEL, GROQ_MODEL, OPENROUTER_MODEL, XAI_MODEL, WORKERS_AI_MODEL, AI_PROVIDER_ORDER
```
Depois, o proprietário liga a IA na aba **IA**. Sem nenhuma chave e sem o binding, a aba avisa que não há provedor.

## Provedores cadastrados pelo proprietário (migração 0005)
Além dos provedores do servidor (variáveis acima), o proprietário cadastra **quantos quiser** (até 20) em **IA → Provedores de IA**: Gemini, Groq, OpenRouter, Grok/xAI (pago) ou qualquer API **compatível com OpenAI** (Mistral, DeepSeek, Together, Cerebras…, informando endereço https e modelo).
- **Fallback:** a IA tenta os provedores da organização **na ordem da lista** (setas ↑↓) e, se todos falharem, os do servidor. Erro, timeout (15 s), HTTP ≠ 2xx ou resposta vazia → próximo. A cadeia toda para após ~55 s.
- **Chaves:** cifradas com AES-256-GCM antes de ir ao D1; a chave de cifra é o Secret `AI_KEY_SECRET` (>= 32 caracteres, `openssl rand -base64 32`). O texto cifrado é amarrado à organização e ao registro (AAD). A API **nunca** devolve a chave (só os 4 últimos caracteres). Sem `AI_KEY_SECRET`, o painel recusa guardar chaves (409). Se o segredo for trocado, as chaves antigas ficam ilegíveis e precisam ser cadastradas de novo.
- **Endereço (anti-SSRF):** só `https`, host com nome público; recusa IP, `localhost`, `.internal/.local/.lan`, porta, usuário/senha e query.
- **Teste:** botão "Testar" chama só aquele provedor (não gasta a cota diária; 6/min). O painel mostra o último status (ok / chave recusada / limite atingido / fora do ar…); nunca o texto de erro do provedor.
- **Permissões:** só quem tem `org.manage` (proprietário). Adicionar, alterar e remover vão para a auditoria (sem a chave).
- **Honestidade:** testado só com `fetch` falso (12 testes novos); nenhum provedor real foi chamado.


## Monte seu visual (foto → corte, barba, roupa, ocasião)

- Cliente logado (e-mail verificado) abre `/b/:slug/estilo`, tira selfie (câmera ou galeria), escolhe ocasião e estilo e recebe um "look card".
- O dono liga em **IA → Monte seu visual** (`ai_settings.style_enabled`); exige IA ligada e um provedor **com visão** (Gemini, Groq/OpenRouter com modelo de visão, etc.). Workers AI (texto) é pulado quando há imagem. Conta na cota diária (`ai_usage.feature = 'style_advice'`); limite de 3 pedidos/min por usuário.
- A foto é reduzida no navegador (≤768 px, JPEG, sem EXIF), enviada em base64 (limite de corpo de 2 MB só nesta rota), checada por magic bytes e **nunca gravada nem logada**; resposta `Cache-Control: no-store`. Auditoria registra só ocasião/estilo/consentimento.
- Exige consentimento explícito e declaração de 18+. O prompt proíbe inferir raça, idade, saúde, religião, orientação e identificar a pessoa. A saída é sanitizada e o serviço sugerido só é aceito se for um serviço real e ativo da barbearia.

## Estúdio (profissional)
- `/app/estudio` (permissão `studio.use`: dono, admin de unidade, gerente **e barbeiro cadastrado**). O profissional fotografa o cliente (câmera frontal/traseira ou galeria), informa o **sexo**, o **tom de pele** (ou deixa a IA descrever só o tom visível) e, **opcionalmente**, ocasião, estilo e uma observação. Retorna formato do rosto, textura do cabelo, tom/subtom de pele (só para contraste de cor), 3–4 cortes com manutenção (ligados a serviços reais da barbearia), opções de coloração, barba (omitida no sexo feminino), dicas, o que evitar e nota da ocasião.
- Mesmas proteções do "Monte seu visual": foto reduzida no navegador, só em memória, nunca gravada/logada; consentimento do cliente + 18+; o prompt proíbe inferir raça/etnia, idade, saúde etc. (o tom de pele não é usado para classificar a pessoa); saída sanitizada; cota diária (`style_advice`); auditoria `studio.generated` sem dados da imagem.
- **Transparência**: a resposta traz `ai.provider` e a tela mostra "IA usada: …" (também no "Monte seu visual" do cliente). A auditoria registra o provedor.
- Origem: aproveita as ideias do repositório *Style* (análise de rosto, corte por sexo/ocasião, coloração, grooming), reescritas sobre a cadeia de provedores gratuitos já existente. **Não** foi trazida a geração de foto editada (Gemini Image/OpenAI): depende de modelo de imagem com cota paga/restrita, o que fere a regra de custo zero.

### Privacidade e compartilhamento no Estúdio
A foto fica só em memória: não vai para a galeria do celular, não é baixada, não é gravada no banco nem em log (teste `studio.test.ts` varre todas as tabelas). "Compartilhar" gera uma imagem e um texto no próprio aparelho e abre o menu de compartilhar; a foto só aparece na imagem se o profissional marcar a opção.
