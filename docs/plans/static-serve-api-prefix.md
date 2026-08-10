# Unificação do Projeto (Frontend Estático + API com Prefixo)

Este plano descreve como unificar o backend e o frontend para rodarem em um único servidor (porta 3000), facilitando o deploy online.

## User Review Required
Verifique se a estratégia de build está adequada: o comando de build do backend irá acionar o build do frontend automaticamente e colocar os arquivos dentro da pasta `public` do backend.

## Proposed Changes

### Backend (NestJS)

#### [MODIFY] package.json (Backend)
- Instalar pacote `@nestjs/serve-static` para servir os arquivos do frontend.
- Modificar o script `"build"` para que, antes de buildar o NestJS, ele faça o build do frontend (ex: `cd ../frontend && npm run build`) e copie o resultado (`dist`) para a pasta `public` do backend.

#### [MODIFY] src/main.ts
- Adicionar o prefixo global `/api` para todas as rotas da API usando `app.setGlobalPrefix('api')`.

#### [MODIFY] src/app.module.ts
- Importar e configurar o `ServeStaticModule`.
- Definir o `rootPath` apontando para a pasta `public` recém-criada (ex: `join(__dirname, '..', 'public')`).
- Configurar a opção `exclude: ['/api/(.*)']` para garantir que rotas da API não retornem o `index.html`. 
- Isso fará com que qualquer rota que não comece com `/api` retorne automaticamente o `index.html` (comportamento de Single Page Application).

### Frontend (React/Vite)

#### [MODIFY] vite.config.ts
- Alterar o `outDir` para apontar diretamente para `../backend/public`, evitando a necessidade de copiar a pasta manualmente após o build. (Ou faremos a cópia via script no backend, decidiremos na execução).

#### [MODIFY] src/App.tsx e src/hooks/useTasks.ts
- Atualizar a URL base da API para apontar para `/api` ao invés de buscar a raiz.
- Modificar `VITE_API_URL` para `http://localhost:3000/api` para desenvolvimento local.

## Verification Plan

### Manual Verification
1. Rodar `npm run build` na pasta do backend.
2. Verificar se a pasta `backend/public` foi preenchida com o `index.html` e os arquivos compilados do frontend.
3. Rodar `npm run start:prod` no backend.
4. Acessar `http://localhost:3000/` e validar se a aplicação frontend carrega corretamente.
5. Criar/completar uma tarefa e garantir que a requisição de rede vai para `http://localhost:3000/api/tasks`, retornando 200 OK.
6. Acessar uma rota inexistente como `http://localhost:3000/teste` e garantir que o `index.html` seja retornado.
