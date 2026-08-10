# Sincronização da API e Web-Push (Frontend e Backend)

Este plano descreve as correções necessárias para integrar corretamente o frontend com a nova API NestJS, restaurando as funcionalidades de Notificação Push que se perderam durante a migração.

## User Review Required
Por favor, verifique se as chaves VAPID (`VAPID_PUBLIC_KEY` e `VAPID_PRIVATE_KEY`) estão presentes e corretas no seu arquivo `.env` do backend, pois elas serão necessárias para disparar as notificações.

## Proposed Changes

### Frontend (React/Vite)
Ajuste nas requisições HTTP para estarem de acordo com as rotas e os nomes dos parâmetros definidos no novo Backend NestJS.

#### [MODIFY] App.tsx
- Modificar o método HTTP de `handleSaveSettings` de `POST` para `PUT`.
- Alterar a chave do payload de `notification_offset` para `offset`, correspondendo à expectativa do `@Body('offset')` no `SettingsController` do backend.

### Backend (NestJS)
Implementação dos endpoints ausentes e restauração da lógica de agendamento (Cron) e disparos de Notificações Web-Push usando TypeORM.

#### [MODIFY] src/modules/notifications/notifications.controller.ts
- Adicionar o endpoint `@Get('vapidPublicKey')` para expor a chave pública VAPID (lida a partir de variáveis de ambiente com o `ConfigService`), permitindo que o frontend crie inscrições válidas.

#### [NEW] src/modules/notifications/notifications.service.ts
- Importar e configurar a biblioteca `web-push` (usando `setVapidDetails` com as chaves do `.env`).
- Criar a rotina de execução em background (`@Cron('* * * * *')`) que faz o seguinte:
  1. Busca a antecedência configurada no banco (tabela `settings`, chave `notification_offset`).
  2. Calcula o horário alvo (`now + offset`).
  3. Busca na tabela de tarefas (`Task`) quais rotinas ou agendamentos estão marcados para o horário alvo e não possuem registro de conclusão na data de hoje (na tabela `TaskCompletion`).
  4. Para cada tarefa qualificada, busca todas as inscrições ativas na tabela `Subscription` e dispara o web-push de lembrete ("Sua tarefa está programada para as XX:XX!").

#### [MODIFY] src/modules/notifications/notifications.module.ts
- Exportar o `NotificationsService`, além de importar os repositórios necessários (`Task`, `TaskCompletion`, `Setting`, `Subscription`) usando `TypeOrmModule.forFeature`, para permitir que o cron-job acesse o banco de dados.

## Verification Plan

### Automated Tests
- Não se aplica, validação visual e execução manual recomendada.

### Manual Verification
1. Abrir o Frontend, ir na aba de "Ajustes", mudar o valor da antecedência e clicar em "Salvar". Verificar na aba *Network* do navegador se a requisição foi feita com sucesso usando `PUT` e payload adequado.
2. Permitir as notificações (ou clicar em Habilitar Push no Dispositivo) e verificar se o endpoint `GET /vapidPublicKey` retorna status 200.
3. Criar uma tarefa para daqui a 5 minutos (ou o tempo configurado na antecedência) e esperar o recebimento da notificação Push via background worker do servidor NestJS.
