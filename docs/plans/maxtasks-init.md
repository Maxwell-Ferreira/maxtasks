Atue como um Desenvolvedor Fullstack Sênior especialista em PWAs (Progressive Web Apps) e Node.js.

Estou iniciando um novo projeto na minha máquina local e preciso da sua ajuda para estruturar e implementar a base completa da aplicação.

---

### 🎯 Objetivos do Projeto

Criar um **App de Tasks Diárias** no formato **PWA (Progressive Web App)**, otimizado para rodar localmente no navegador e instalado como aplicativo no iOS (iPhone), com suporte a **Notificações Push**.

---

### 💡 Regras de Negócio e Funcionalidades

1. **Gestão de Tarefas (Lógica de Tasks):**
   - **Tarefas Fixas Diárias:** Uma lista de rotinas/hábitos diários que se repetem automaticamente todos os dias (ex: "Beber 2L de água", "Exercício", "Ler 10 páginas").
   - **Tarefas Agendadas (Por Data Especifica):** Possibilidade de criar tarefas pontuais vinculadas a um dia específico do calendário.
   - **Controle de Status:** Marcar como concluída/pendente. As tarefas fixas devem reiniciar seu estado de conclusão a cada novo dia, mantendo o histórico se possível.

2. **PWA & Notificações (Requisitos de Sistema):**
   - Arquivo `manifest.json` configurado para exibição `standalone` (compatível com "Adicionar à Tela de Início" do iOS).
   - `sw.js` (Service Worker) para interceptar e exibir notificações em segundo plano usando a **Web Push API**.
   - Fluxo de solicitação de permissão de notificação no front-end.
   - Backend em Node.js com a biblioteca `web-push` para gerenciamento das chaves VAPID e envio dos disparos de notificação.

---

### 🛠️ Stack Tecnológica Recomendada

- **Front-end:** HTML5/CSS3/JavaScript (ou React/Vite/TypeScript) focado em uma interface limpa, moderna e responsiva (Mobile-first).
- **Back-end:** Node.js (Express) para gerenciar as rotas da API, salvar inscrições de push e agendar/disparar as notificações.
- **Armazenamento:** LocalStorage ou IndexedDB no front-end para persistência das tarefas locais.

---

### 📋 O que preciso que você gere agora:

1. **Estrutura de Pastas e Arquivos:** O layout recomendado de diretórios para o projeto local.
2. **Setup do Projeto:** Comandos para iniciar o `package.json` e instalar as dependências necessárias.
3. **Chaves VAPID:** Instruções de como gerar as chaves localmente.
4. **Código Inicial:**
   - `manifest.json` e `sw.js` (Service Worker).
   - O arquivo principal da API Node.js (servidor + endpoint de push).
   - O front-end básico (interface, script de registro do Service Worker, e a lógica de separação entre Tarefas Fixas vs. Tarefas por Data).

Por favor, apresente o passo a passo de forma organizada para que eu possa executar tudo na minha máquina local.
