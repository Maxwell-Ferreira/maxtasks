# Subscriptions Module

## Overview
O módulo `subscriptions` é responsável por receber e armazenar as inscrições (subscriptions) da API de Web Push Notifications dos clientes.

## Entity (`Subscription`)
- `endpoint`: string (Primary Key) - URL única do serviço de push do navegador.
- `keys`: json - As chaves criptográficas (p256dh e auth) necessárias para o envio seguro das mensagens.

## Endpoints

### `POST /subscribe`
Salva uma nova inscrição para o envio de push notifications.

**Request Body**
```json
{
  "endpoint": "https://fcm.googleapis.com/fcm/send/...",
  "keys": {
    "p256dh": "...",
    "auth": "..."
  }
}
```

**Response (201 Created)**
```json
{}
```
