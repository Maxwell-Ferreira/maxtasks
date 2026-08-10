# Tasks Module

## Overview
O módulo `tasks` gerencia as tarefas diárias e agendadas, assim como o controle de conclusão diária de cada tarefa (TaskCompletion).

## Entities

### `Task`
- `id`: string (Primary Key) - UUID gerado no frontend.
- `title`: string - Título da tarefa.
- `type`: string - 'daily' ou 'scheduled'.
- `time`: string | null - Horário programado.
- `targetDate`: string | null - Data específica para tarefas 'scheduled'.
- `completedAt`: string | null - Campo computacional (não salvo no banco diretamente na tabela `tasks`, preenchido via junção com `task_completions`).

### `TaskCompletion`
- `task_id`: string (Primary Key, Foreign Key) - ID da tarefa concluída.
- `date`: string (Primary Key) - Data em que a tarefa foi concluída no formato YYYY-MM-DD.

## Endpoints

### `GET /tasks`
Retorna a lista de tarefas. Se uma query `date` for passada, filtra por essa data e anexa o estado de conclusão em `completedAt`.

### `POST /tasks`
Cria uma nova tarefa. O corpo segue os campos da entidade `Task`.

### `PUT /tasks/:id/toggle`
Marca ou desmarca a tarefa como concluída em uma data específica.
O corpo da requisição recebe `date` (string) e `completed` (boolean).

### `DELETE /tasks/:id`
Deleta a tarefa e suas respectivas marcações de conclusão.
