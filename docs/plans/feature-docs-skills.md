# Documentação de Funcionalidades e Validação de Skills

## Visão Geral
O objetivo é impor uma abordagem focada em documentação para cada nova funcionalidade implementada, tanto no frontend quanto no backend. Sempre que uma nova funcionalidade for adicionada, ela deve ser documentada em um arquivo `.md` detalhando suas características. Além disso, uma nova skill customizada precisa ser criada em `.agents/skills` para instruir o agente a sempre ler essas documentações antes de implementar qualquer código, atuando como um validador e executor dessa regra.

## Decisões
> [!NOTE]  
> - Os arquivos `.md` das funcionalidades serão salvos numa pasta centralizada `/docs`.

## Tipo de Projeto
WEB e BACKEND

## Critérios de Sucesso
- Uma nova skill `feature-documentation` deve existir em `.agents/skills`.
- O agente deve solicitar/lembrar corretamente de escrever um documento `.md` para qualquer nova funcionalidade.
- O agente deve ser instruído a ler a documentação da funcionalidade antes de escrever o código.

## Tecnologias
- Markdown (para documentação e skills)

## Estrutura de Arquivos
```text
.agents/
└── skills/
    └── feature-documentation/
        └── SKILL.md
```

## Divisão de Tarefas

### Tarefa 1: Criar a skill `feature-documentation`
- **Agente**: `orchestrator`
- **Skills**: `skillify`, `clean-code`
- **Prioridade**: P0
- **Dependências**: Nenhuma
- **ENTRADA**: Requisitos para a nova skill.
- **SAÍDA**: Criar `.agents/skills/feature-documentation/SKILL.md` descrevendo as regras para documentar novas funcionalidades e instruindo os agentes a lerem as documentações da funcionalidade antes de codificá-la.
- **VERIFICAÇÃO**: O arquivo da nova skill existe e contém o cabeçalho YAML adequado e as instruções em markdown no corpo do arquivo.

### Tarefa 2: Atualizar Regras Globais / Memória para Auto-Carregar a Skill
- **Agente**: `orchestrator`
- **Skills**: `memory-system`
- **Prioridade**: P1
- **Dependências**: Tarefa 1
- **ENTRADA**: A nova skill `feature-documentation`.
- **SAÍDA**: Adicionar instrução em `.agents/rules/universal-rules.md` (ou arquivo de regras globais relevante) para forçar o uso da skill `@feature-documentation` quando for implementar novas funcionalidades.
- **VERIFICAÇÃO**: A regra existe e direciona corretamente a atenção para carregar a skill de documentação.

## Fase X: Verificação
- [ ] Arquivo da skill criado com sucesso.
- [ ] Regra global atualizada.
- [ ] Portão Socrático (Perguntas em aberto) respondido/respeitado.

## ✅ FASE X COMPLETA
- Lint: (Pendente)
- Build: (Pendente)
