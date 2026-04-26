# Atividade 06 - React, TypeScript e Bootstrap

## Tema do Projeto
Sistema de **Gestão de Acervo de Meteoritos de Pesquisa**.

Tema escolhido para evitar repetição comum em turma (não é um CRUD padrão de filmes, biblioteca ou tarefas).

## Tecnologias
- React 19
- TypeScript
- Vite
- Bootstrap 5 (via CDN)
- CSS externo para personalização visual

## Como executar
1. Instale dependências:
```bash
npm install
```
2. Rode em modo desenvolvimento:
```bash
npm run dev
```
3. Gere build de produção:
```bash
npm run build
```

## Justificativa da Arquitetura
A arquitetura foi dividida por responsabilidade para facilitar manutenção e reutilização:

- `src/types`: interfaces e constantes tipadas do domínio (tipagem central da aplicação).
- `src/data`: dados iniciais simulando o acervo.
- `src/utils`: regras de negócio do fluxo de status dos meteoritos.
- `src/components/layout`: componentes estruturais da página (`header`, painel lateral e `address` no rodapé).
- `src/components/dashboard`: cartões de métricas reutilizáveis do Dashboard.
- `src/components/meteoritos`: listagem e cards dos itens do acervo com ações de mudança de estado.

Essa separação reduz acoplamento, melhora leitura e mantém o `App.tsx` como orquestrador de estado e composição.

## Requisitos atendidos
- Componentização em partes pequenas e reutilizáveis.
- Uso de interfaces para tipagem das props e do estado.
- Layout responsivo com Grid Bootstrap:
  - Desktop: estrutura assimétrica `3/9` (`aside` + conteúdo principal).
  - Mobile: colunas empilhadas (`12`).
- Semântica HTML5: uso de `header`, `main`, `section`, `aside` e `address`.
- Dashboard com contadores dinâmicos atualizados em tempo real.
- Mudança visual de status ao interagir com cada item da lista.


