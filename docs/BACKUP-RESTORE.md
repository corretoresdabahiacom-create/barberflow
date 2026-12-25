# Backup e restauração

## Estado atual
O backup automático para o Google Drive foi **removido** (ADR-023). Hoje a proteção dos dados é:

1. **D1 Time Travel** (nativo, grátis): restauração pontual do banco dentro da janela do plano. É a primeira linha de defesa.
2. **Exportação manual** quando quiser uma cópia fora da Cloudflare.

Não há backup externo automático. Se precisar de um no futuro, o caminho é um workflow agendado com `wrangler d1 export` + criptografia + destino à sua escolha.

## Restaurar pelo Time Travel
```bash
npx wrangler d1 time-travel info naregua-db
npx wrangler d1 time-travel restore naregua-db --timestamp=2026-12-07T12:00:00Z
```
(Antes de restaurar, anote o "bookmark" atual que o comando mostra: ele permite desfazer.)

## Exportação manual
```bash
npx wrangler d1 export naregua-db --remote --output dump.sql
```
O arquivo contém dados pessoais de clientes (LGPD): guarde criptografado, por exemplo:
```bash
openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -in dump.sql -out dump.sql.enc && shred -u dump.sql
```
Para restaurar um dump: `npx wrangler d1 create naregua-restore` e `npx wrangler d1 execute naregua-restore --remote --file=dump.sql`; valide contagens (`appointments`, `payments`) antes de apontar o `database_id` para o banco novo.

## Ensaio de restauração (2026-12-25)
Feito num banco **local** (não no de produção): estrutura completa (migrações 0001–0015) com dados de teste → `d1 export` → restauração num banco vazio → comparação de todas as tabelas. Resultado: 141 objetos (tabelas, índices, gatilhos) e 527 linhas iguais, `integrity_check` ok, nenhuma chave estrangeira quebrada; a cópia cifrada com `openssl` abriu idêntica.
**Ainda não ensaiado:** o Time Travel do D1 na nuvem (`time-travel restore`) e o export do banco real. Repita o ensaio a cada 3 meses.
