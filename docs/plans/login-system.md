# Implementação de Sistema de Login e Usuários

Este plano detalha as etapas necessárias para introduzir um sistema de autenticação no projeto, permitindo que múltiplos usuários utilizem a aplicação com seus dados isolados. O backend passará a associar tarefas, configurações e dados ao usuário autenticado, enquanto o frontend ganhará telas de login, registro e controle de rotas privadas.

## User Review Required

> [!WARNING]
> **Migração de Dados Legados:** Atualmente o banco de dados não exige `userId`. Ao introduzirmos essa coluna, os dados existentes ficarão órfãos. É necessário decidir se limparemos os dados antigos durante a migration ou se criaremos um "usuário padrão" para herdar os dados antigos. O plano atual assume a **limpeza dos dados** (ou drop de tabelas em modo dev) para um recomeço limpo, considerando que estamos em desenvolvimento. Por favor, avise se deseja outra abordagem.

## Open Questions

> [!IMPORTANT]
> - Gostaria de adicionar **recuperação de senha** na primeira fase ou apenas manter o fluxo de Login/Registro simples por enquanto?
> - Podemos utilizar os estilos já existentes do frontend (Tailwind) para criar telas de login focadas e centradas na tela?
> - Qual estratégia deseja para armazenamento do Token? LocalStorage é o padrão do plano, mas Cookies (HttpOnly) oferecem mais segurança.

## Tech Stack
- **Backend:** NestJS, `@nestjs/jwt`, `@nestjs/passport`, `passport-jwt`, `bcrypt`
- **Frontend:** React, React Router Dom, React Context (AuthContext), Axios Interceptors
- **Banco de Dados:** MySQL com TypeORM (necessidade de gerar/rodar migrations)

---

## Proposed Changes

### 1. Preparação do Banco de Dados e Entidades (Backend)

#### [NEW] `backend/src/modules/users/entities/user.entity.ts`
Criação da entidade `User` com `id`, `email`, `password` (hash), e `createdAt`. Relacionamentos com `Task`, `Setting`, etc.

#### [MODIFY] `backend/src/modules/tasks/entities/task.entity.ts`
Adição da coluna `userId` e relacionamento `@ManyToOne` apontando para o `User`.
O mesmo deve ocorrer em `task-completion.entity.ts`.

#### [MODIFY] `backend/src/modules/settings/entities/setting.entity.ts`
Adição da coluna `userId` e relacionamento `@ManyToOne` apontando para o `User`. 
O mesmo deve ser feito para `Subscription` e `Notification` (se houver persistência no banco).

#### [NEW] `backend/src/migrations/[timestamp]-AddUsersAndRelations.ts`
Migration gerada pelo TypeORM para criar a tabela de usuários e as Foreign Keys nas tabelas de tasks e settings.

---

### 2. Autenticação e Autorização (Backend)

#### [NEW] `backend/package.json`
Adição das dependências: `@nestjs/jwt`, `@nestjs/passport`, `passport`, `passport-jwt`, `bcrypt`, `@types/bcrypt`.

#### [NEW] `backend/src/modules/users/users.module.ts` e `users.service.ts`
Serviço responsável por criar usuários (com hash na senha usando bcrypt) e buscar usuários por email.

#### [NEW] `backend/src/modules/auth/auth.module.ts`, `auth.service.ts`, `auth.controller.ts`
Endpoints `/auth/login` e `/auth/register`. O serviço gera o token JWT assinado utilizando uma `JWT_SECRET`.

#### [NEW] `backend/src/modules/auth/strategies/jwt.strategy.ts`
Estratégia do Passport para validar e extrair o token do cabeçalho `Authorization: Bearer <token>`.

#### [NEW] `backend/src/modules/auth/guards/jwt-auth.guard.ts` e `decorators/current-user.decorator.ts`
Guard e decorator customizado para injetar o usuário atual nas requisições.

#### [MODIFY] Todos os Controllers e Services (`tasks`, `settings`)
Inclusão do `@UseGuards(JwtAuthGuard)`.
Modificação nos métodos para receber o `req.user.id` (`userId`) e filtrar todos os TypeORM queries com base no `userId`. Nenhuma tarefa de terceiros poderá ser visualizada.

---

### 3. Integração no Frontend

#### [NEW] `frontend/src/views/LoginView.tsx` e `RegisterView.tsx`
Telas de autenticação com formulários (email e senha), integradas visualmente e utilizando o `sonner` para toasts de erro/sucesso.

#### [NEW] `frontend/src/contexts/AuthContext.tsx`
Contexto que vai armazenar o usuário logado, o token, além de prover funções de `login`, `logout` e `register`. Ele salvará o token no `localStorage`.

#### [NEW] `frontend/src/components/ProtectedRoute.tsx`
Um componente de wrapper de rotas que redirecionará para `/login` caso o usuário não esteja logado (sem token válido).

#### [MODIFY] `frontend/src/api.ts` (ou similar/Axios setup)
Adição de um **Axios Interceptor** que automaticamente injetará o token nos requests (ex: `Authorization: Bearer <token>`) caso ele exista. E irá escutar por respostas `401 Unauthorized` para deslogar e forçar tela de login.

#### [MODIFY] `frontend/src/App.tsx` e `main.tsx`
Configuração do `react-router-dom` (se necessário reformular) incluindo as rotas:
- `/login` (Pública)
- `/register` (Pública)
- `/` (Protegida)
- `/create` (Protegida)
Inclusão do `AuthProvider` em torno das rotas.

#### [MODIFY] `frontend/src/views/HomeView.tsx` e `frontend/src/components/Sidebar.tsx`
Adição de botão para efetuar Logout. Ajustes caso alguma requisição esteja lidando com erros de autenticação de forma falha.

---

## Verification Plan

### Automated Tests
- Executar linter em ambos projetos: `npm run lint` no backend, e `npm run lint` no frontend.
- Validar builds do Typescript: `npm run build` em ambos os diretórios para assegurar que não haja quebras de interface (DTOs, tipagens TypeORM, etc).

### Manual Verification
1. Abrir a aplicação e confirmar o redirecionamento automático para a tela de Login.
2. Efetuar cadastro (Register) de um novo usuário `teste1@teste.com`.
3. Validar se o Dashboard carrega vazio (nenhuma tarefa atrelada).
4. Criar uma nova tarefa e confirmar que ela aparece no dashboard.
5. Fazer logout e criar/cadastrar um segundo usuário `teste2@teste.com`.
6. Confirmar que a tarefa do usuário 1 **não** aparece para o usuário 2.
7. Verificar se o JWT tem validade expiratória correta e se a injeção do cabeçalho funciona transparentemente em todas as rotas (Home, Configurações, Tasks).
