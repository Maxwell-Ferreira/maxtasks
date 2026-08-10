# Criar Migrations do Banco de Dados

## Objetivo
Gerar e configurar as migrations iniciais do TypeORM para criar as tabelas correspondentes às entidades refatoradas (`Task`, `TaskCompletion`, `Setting`, `Subscription`) no banco de dados MySQL.

## Tipo de Projeto
BACKEND (NestJS + TypeORM)

## Critérios de Sucesso
- Migrations geradas com sucesso sem erros de sintaxe.
- Banco de dados MySQL atualizado com as novas tabelas refletindo os esquemas exatos das entidades.
- Script no `package.json` configurado para rodar e reverter migrations facilmente.

## Stack Tecnológica
- **NestJS** e **TypeORM** (CLI do TypeORM para gerar e rodar migrations).
- **MySQL** (Banco de dados relacional).

## Estrutura de Arquivos Afetada
- `backend/src/data-source.ts` (Configuração do TypeORM para a CLI).
- `backend/src/migrations/` (Pasta onde as migrations serão salvas).
- `backend/package.json` (Scripts de execução de migration).

## Detalhamento das Tarefas

- [ ] Tarefa 1: Configurar CLI do TypeORM
  - **Ação**: Verificar ou criar o arquivo `backend/src/data-source.ts` exportando a instância `DataSource` corretamente para que a CLI consiga ler as entidades. Garantir que os caminhos das entidades e migrations estejam corretos.
  - **Verificação**: Executar `npm run typeorm -- version` (ou equivalente) e ver se a CLI responde sem erros.

- [ ] Tarefa 2: Adicionar Scripts de Migration no `package.json`
  - **Ação**: Adicionar atalhos como `typeorm`, `migration:generate`, `migration:run` e `migration:revert` no arquivo `package.json` do backend.
  - **Verificação**: `npm run migration:generate --help` executa corretamente sem estourar erro de script faltando.

- [ ] Tarefa 3: Gerar a Migration Inicial
  - **Ação**: Rodar o comando de geração de migration (ex: `npx typeorm-ts-node-commonjs migration:generate -d ./src/data-source.ts ./src/migrations/InitialSchema`).
  - **Verificação**: Verificar se o arquivo foi criado na pasta `backend/src/migrations` e se contém os comandos SQL (`CREATE TABLE`) para tasks, task_completions, settings e subscriptions.

- [ ] Tarefa 4: Executar a Migration no Banco de Dados
  - **Ação**: Rodar o comando `npm run migration:run` para aplicar as mudanças ao banco MySQL.
  - **Verificação**: A CLI deve reportar que a migration foi aplicada com sucesso (ou rodar um `show tables` no MySQL para confirmar).

## Fase X: Verificação Final
- [ ] Lint: O código das migrations geradas passa sem quebrar regras impeditivas.
- [ ] Build: `npm run build` compila o projeto sem erros.
- [ ] Runtime: A aplicação sobe sem problemas de conexão (`npm run start:dev`) e loga sucesso ao sincronizar/iniciar.
