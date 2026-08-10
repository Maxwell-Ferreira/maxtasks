# Migração do Backend

Migrando todas as funcionalidades do projeto `backend-old` (Express, SQLite) para o novo `backend` (NestJS, MySQL, TypeORM).

## Necessita Revisão do Usuário
Revise a estrutura de módulos proposta. O sistema antigo utilizava um único arquivo `server.ts` para tudo. Agora, estamos dividindo em 4 módulos distintos: `tasks`, `subscriptions`, `settings`, e `notifications`.

## Tipo do Projeto
BACKEND

## Critérios de Sucesso
- A API **deve manter retrocompatibilidade estrita** nos *payloads* de Request e Response para que o frontend não precise ser alterado.
- Todas as 4 tabelas do banco de dados (`tasks`, `task_completions`, `subscriptions`, `settings`) estarão migradas como entidades do TypeORM utilizando o MySQL.
- O TypeORM deve ser configurado com **Migrations**, desativando o `synchronize: true`, para possibilitar a recriação estruturada do banco em outros ambientes.
- Todos os *endpoints* do `backend-old` estão implementados em controladores (*controllers*) do NestJS.
- O CRON job para notificações agendadas está migrado utilizando o pacote `@nestjs/schedule`.
- Toda nova *feature* possui um arquivo markdown correspondente dentro da pasta `docs/` descrevendo sua implementação (aplicando a regra `feature-documentation`).

## Stack Tecnológica
- NestJS (Framework)
- TypeORM (ORM)
- MySQL (Banco de Dados)
- `@nestjs/schedule` (Agendamento de Cron jobs)
- `web-push` (Notificações Push)

## Estrutura de Arquivos
```
backend/
├── docs/
│   ├── migrations.md
│   ├── tasks.md
│   ├── subscriptions.md
│   ├── settings.md
│   └── notifications.md
└── src/
    └── modules/
        ├── tasks/
        ├── subscriptions/
        ├── settings/
        └── notifications/
```

## Divisão de Tarefas

### 1. Configuração do TypeORM Migrations
- **Agente:** `@database-architect` / `@backend-specialist`
- **Skills:** `@feature-documentation`, `@clean-code`
- **INPUT:** `database.module.ts` atual usando `synchronize: true`.
- **OUTPUT:** Configurar a CLI do TypeORM (`data-source.ts`), desativar o `synchronize: true` para ambiente de produção, adicionar os scripts no `package.json` (`migration:generate`, `migration:run`) + criar `docs/migrations.md`.
- **VERIFY:** Comando de gerar e rodar migrations funciona sem erros locais.

### 2. Configurar o Módulo de Agendamento (Schedule)
- **Agente:** `@backend-specialist`
- **Skills:** `@feature-documentation`, `@clean-code`
- **INPUT:** Necessidade de rodar tarefas CRON no NestJS.
- **OUTPUT:** Importar o `ScheduleModule.forRoot()` no `AppModule`.
- **VERIFY:** A aplicação inicia sem erros de injeção de dependência relacionados ao scheduler.

### 3. Implementar Módulo de Configurações (Settings)
- **Agente:** `@backend-specialist`
- **Skills:** `@feature-documentation`, `@clean-code`
- **INPUT:** Entidade `Setting` e os respectivos endpoints idênticos (`GET /settings`, `PUT /settings`).
- **OUTPUT:** Entidade `Setting`, `SettingsService` e `SettingsController` no caminho `src/modules/settings` + arquivo `docs/settings.md`.
- **VERIFY:** É possível ler e atualizar a configuração `notification_offset` mantendo o exato JSON do `backend-old`.

### 4. Implementar Módulo de Inscrições (Subscriptions)
- **Agente:** `@backend-specialist`
- **Skills:** `@feature-documentation`, `@clean-code`
- **INPUT:** Entidade `Subscription` e seu endpoint (`POST /subscribe`).
- **OUTPUT:** Entidade `Subscription`, `SubscriptionsService` e `SubscriptionsController` no caminho `src/modules/subscriptions` + arquivo `docs/subscriptions.md`.
- **VERIFY:** Novas inscrições do *web-push* podem ser salvas com sucesso mantendo o exato JSON.

### 5. Implementar Módulo de Tarefas (Tasks)
- **Agente:** `@backend-specialist`
- **Skills:** `@feature-documentation`, `@clean-code`
- **INPUT:** Entidades `Task` e `TaskCompletion`, além dos endpoints (`GET /tasks`, `POST /tasks`, `PUT /tasks/:id/toggle`, `DELETE /tasks/:id`).
- **OUTPUT:** Entidades, `TasksService` e `TasksController` em `src/modules/tasks` + arquivo `docs/tasks.md`.
- **VERIFY:** Todas as operações de CRUD funcionam, o Payload é exato, e o botão de "toggle" para marcar como completo funciona por dia.

### 6. Implementar Módulo de Notificações (Cron Job e Web Push)
- **Agente:** `@backend-specialist`
- **Skills:** `@feature-documentation`, `@clean-code`
- **INPUT:** Lógica do `web-push`, chaves VAPID e a rotina do `cron.schedule` que estava no arquivo antigo `server.ts`.
- **OUTPUT:** Um `NotificationsService` usando o decorador `@Cron()` em `src/modules/notifications` + arquivo `docs/notifications.md`.
- **VERIFY:** Notificações Push são emitidas corretamente no horário baseado na tarefa e considerando o `notification_offset`.

## Fase X: Plano de Verificação (Verification)

### Testes Automatizados
- Executar os comandos `npm run lint` e `npm run build` na raiz do diretório `backend/`.

### Verificação Manual
- Executar a migration gerada no banco recém-criado pelo usuário para atestar o sucesso da CLI do TypeORM.
- Testar todos os endpoints expostos via ferramentas de REST (ex: Insomnia, Postman), comparando os payloads 1:1.
- Disparar o Cron Job (ou injetar chamadas no serviço) para validar se o envio do `web-push` ocorre corretamente.

## ✅ PHASE X COMPLETE
(A ser preenchido após a finalização da implementação)
