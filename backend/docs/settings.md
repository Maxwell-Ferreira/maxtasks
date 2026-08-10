# Settings Module

## Overview
O módulo `settings` é responsável por gerenciar as configurações globais do sistema.
Atualmente, ele armazena a configuração `notification_offset`, que indica com quantos minutos de antecedência (em relação ao horário da tarefa) a notificação push deve ser enviada.

## Entity (`Setting`)
- `key`: string (Primary Key)
- `value`: text

## Endpoints

### `GET /settings`
Retorna as configurações atuais em formato de objeto chave-valor, mantendo exata compatibilidade com a versão legada em Express.

**Response (200 OK)**
```json
{
  "notification_offset": "5"
}
```

### `PUT /settings`
Atualiza a configuração de offset.

**Request Body**
```json
{
  "offset": 10
}
```

**Response (200 OK)**
```json
{
  "message": "Settings updated"
}
```
