# TypeORM Migrations

Esta documentação detalha a configuração e utilização das migrations do TypeORM no backend.

## Configuração

O TypeORM foi configurado para **não utilizar o `synchronize: true`**. Em vez disso, todas as alterações no esquema do banco de dados (MySQL) devem ser aplicadas através de Migrations. Isso garante um ambiente seguro, reprodutível e livre de perdas de dados.

O arquivo de configuração responsável pela comunicação com a base de dados via CLI é o `src/data-source.ts`.

## Comandos Disponíveis

Foram adicionados os seguintes scripts no `package.json` para o gerenciamento das migrations:

- `npm run migration:generate --name=NOME_DA_MIGRATION`: Gera uma nova migration com base na diferença entre as entidades atuais e o banco de dados. (Lembre-se de substituir `NOME_DA_MIGRATION` pelo nome desejado).
- `npm run migration:run`: Roda as migrations pendentes no banco de dados.
- `npm run migration:revert`: Desfaz a última migration aplicada.

## Fluxo de Trabalho

1. Altere ou crie uma entidade (ex: `Task`).
2. Gere a migration rodando `npm run migration:generate --name=CreateTaskTable`. O arquivo será criado na pasta `src/migrations`.
3. Revise o código gerado no arquivo da migration recém-criada.
4. Aplique a migration ao banco rodando `npm run migration:run`.
