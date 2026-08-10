# Notifications Module

## Overview
O módulo `notifications` é responsável por varrer o banco de dados em busca de tarefas agendadas (via cron job rodando a cada minuto) e enviar web push notifications para os clientes inscritos.

## Funcionamento
1. O cron job (decorador `@Cron(CronExpression.EVERY_MINUTE)`) executa o método `handleCron`.
2. O sistema busca o valor da configuração `notification_offset` (antecedência em minutos) na tabela `settings`. Se não encontrado, o valor padrão é 5.
3. Busca todas as tarefas do tipo `scheduled` que possuem um horário definido (`time`).
4. Para cada tarefa, compara a diferença em minutos entre o horário atual e o horário agendado com o `offset`.
5. Se a diferença bater com o offset, uma notificação é disparada usando o serviço `web-push`.

## VAPID Keys
As chaves VAPID são configuradas no construtor do serviço via `webpush.setVapidDetails`. Elas devem idealmente ser exportadas para variáveis de ambiente `.env` para segurança em produção, mas atualmente estão hardcoded mantendo a compatibilidade do código legado.
