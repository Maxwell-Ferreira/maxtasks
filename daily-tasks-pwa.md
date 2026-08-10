# Daily Tasks PWA

Um aplicativo Progressive Web App (PWA) focado no gerenciamento de tarefas diárias fixas e tarefas pontuais (agendadas), com suporte a Notificações Push via Web Push API, funcionando de forma independente (standalone) no iOS e outros dispositivos.

## Project Type
WEB

## Success Criteria
- Frontend em React/Vite/TypeScript rodando de forma independente.
- PWA configurado com `manifest.json` válido (standalone).
- Service Worker (`sw.js`) ativo interceptando push notifications.
- Permissão de notificação solicitada e gerenciada no frontend.
- Backend Node.js (Express) funcional para gerar chaves VAPID, assinar endpoints de push e disparar notificações.
- Tarefas persistidas em LocalStorage no frontend.
- Lógica de reset diário de tarefas fixas e gerenciamento de tarefas pontuais funcionais.

## Tech Stack
- **Frontend:** React, Vite, TypeScript (Interface moderna e rápida).
- **Backend:** Node.js, Express, `web-push` (Gerenciamento de API e Push Notifications).
- **Storage:** LocalStorage (Persistência de dados simples no frontend).
- **PWA:** Service Workers (Push API) e Web App Manifest.

## File Structure
```text
maxtasks/
├── frontend/                 # Vite React App
│   ├── public/
│   │   ├── manifest.json     # PWA Manifest
│   │   ├── sw.js             # Service Worker
│   │   └── icons/            # PWA Icons
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   ├── hooks/            # Custom hooks (e.g., useLocalStorage)
│   │   ├── services/         # API Calls & Push Subscription logic
│   │   ├── types/            # TypeScript interfaces
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
└── backend/                  # Node.js API
    ├── src/
    │   ├── server.ts         # Servidor Express
    │   ├── routes/           # Rotas de Push API
    │   └── services/         # Configuração Web Push
    ├── package.json
    ├── .env                  # Variáveis de ambiente (VAPID Keys)
    └── tsconfig.json
```

## Task Breakdown

### 1. Setup da Estrutura de Pastas e Projetos Base
- **Agent:** `backend-specialist` e `frontend-specialist`
- **Skills:** `powershell-windows`
- **Priority:** P0
- **INPUT:** Definição da estrutura.
- **OUTPUT:** Projetos Vite e Node.js inicializados nas pastas `frontend` e `backend`.
- **VERIFY:** `npm install` e `npm run dev` rodam sem erro em ambas as pastas.
- **Dependencies:** Nenhuma.

### 2. Configuração do Backend e VAPID Keys
- **Agent:** `backend-specialist`
- **Skills:** `nodejs-best-practices`
- **Priority:** P1
- **INPUT:** Projeto Node.js vazio.
- **OUTPUT:** Script de geração de VAPID keys, servidor Express rodando e rota para registrar subscription (`POST /subscribe`) e disparar push (`POST /send-notification`).
- **VERIFY:** Servidor responde na porta configurada e o endpoint de push não retorna erro 500.
- **Dependencies:** 1

### 3. Configuração do PWA no Frontend
- **Agent:** `frontend-specialist`
- **Skills:** `frontend-architecture`
- **Priority:** P1
- **INPUT:** Projeto Vite React.
- **OUTPUT:** Arquivos `manifest.json` criados em `/public`, além de `sw.js` com a lógica de receber push events e exibir a notificação.
- **VERIFY:** O navegador reconhece o App como instalável e o Service Worker registra com sucesso no carregamento da página.
- **Dependencies:** 1

### 4. Lógica de UI e Push API no React
- **Agent:** `frontend-specialist`
- **Skills:** `frontend-architecture`
- **Priority:** P2
- **INPUT:** `sw.js` funcional e Backend pronto.
- **OUTPUT:** Botão para solicitar permissão de notificações. Ao aceitar, gera a inscrição (subscription) do service worker e envia ao Backend via API.
- **VERIFY:** Notificação de teste recebida ao disparar ação de teste na interface.
- **Dependencies:** 2, 3

### 5. Gestão de Tarefas com LocalStorage
- **Agent:** `frontend-specialist`
- **Skills:** `frontend-architecture`
- **Priority:** P2
- **INPUT:** Requisitos de lógica de negócio das tarefas.
- **OUTPUT:** Hooks e componentes para listar, adicionar e concluir (a) Tarefas Fixas Diárias e (b) Tarefas Agendadas. Lógica para zerar status das tarefas diárias na virada do dia.
- **VERIFY:** Tarefas salvas sobrevivem ao refresh da página. Tarefas diárias não perdem configuração, mas o status `concluída` reinicia num novo dia.
- **Dependencies:** 1

## Phase X: Verification
- [ ] Lint: rodar linting no frontend e backend.
- [ ] Build: `npm run build` passa em ambos os diretórios.
- [ ] PWA Audit: O Lighthouse reporta o app como um PWA válido.
- [ ] Push Test: Notificação recebida com sucesso via Service Worker no frontend quando disparada do backend.
