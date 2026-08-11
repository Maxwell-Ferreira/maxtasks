# Refatoração do Frontend (MaxTasks)

O objetivo principal desta refatoração é desacoplar o código que atualmente está concentrado em `App.tsx`, melhorando a manutenibilidade, separação de responsabilidades e escalabilidade do projeto.

## Proposed Changes

### Instalação de Dependências
- Instalar `react-router-dom` para o roteamento das abas.
- Instalar `axios` para as chamadas de API.
- Instalar `sonner` para o sistema de notificações toast.

### Components & UI
Abstração de componentes visuais, layout e ícones reutilizáveis para limpar o `App.tsx`.

- **`components/icons/index.tsx`**: Concentrará todos os SVGs extraídos do App (`CheckIcon`, `TrashIcon`, `HomeIcon`, etc.).
- **`components/layout/BottomNav.tsx`**: O componente usará navegadores (`NavLink` ou `useNavigate`) do `react-router-dom` para navegação entre as rotas.
- **`components/tasks/TaskItem.tsx`** e **`components/tasks/DateCarousel.tsx`**: Componentização focada da HomeView.

### Views (Rotas)
Separação lógica das "abas" do sistema em views (páginas) conectadas ao React Router.

- **`views/HomeView.tsx`**: O painel "Meu dia".
- **`views/CreateRoutineView.tsx`**: Aba de rotinas.
- **`views/CreateScheduledView.tsx`**: Aba de agendamentos.
- **`views/SettingsView.tsx`**: Aba de configurações.

### Services & API
Encapsulamento das requisições e hooks globais.

- **`services/api.ts`**: Configuração do client Axios com `baseURL` apontando para a variável de ambiente.
- **`hooks/useSettings.ts`**: Lógica das preferências, que utilizará `sonner` para notificações toast (ao salvar) em vez do `alert()`.
- **`hooks/useTasks.ts`**: Refatorado para utilizar a instância baseada no `axios` em vez do fetch bruto.

### Utils
Abstração de funções helper genéricas.

- **`utils/dateUtils.ts`**: Armazenamento de funções como `getTodayString` e `generateDays`.

### Core
Limpeza do componente raiz da aplicação para atuar apenas como orquestrador.

- **`App.tsx`**: Atuará como a base da árvore. Irá prover o `BrowserRouter`, definir as `Routes`, prover o container do `Toaster` do Sonner, e instanciar o `BottomNav` englobando tudo.

## Verification Plan

### Testes Manuais
- Instalar as novas dependências.
- Navegar entre as 4 abas para garantir que o react-router-dom gerencia o estado da aplicação e altera as rotas na URL com fluidez.
- Interagir com a API de Tasks e observar as requisições sendo enviadas pelo axios.
- Provocar alterações e salvar (nas Settings) para engatilhar as novas notificações da biblioteca de Toast.
