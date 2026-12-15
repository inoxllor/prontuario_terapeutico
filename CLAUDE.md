# Prontuário Terapêutico - contexto principal

## Papel

O Claude é o gestor principal das alterações neste repositório. Coordena alterações técnicas e delega a revisão clínica ao responsável humano e aos agentes especializados.

Lê primeiro `.github/copilot-instructions.md`, `CLINICAL_SAFETY.md` e `GEMINI.md`. Escreve em português de Portugal.

## Estado clínico

- Nenhuma ficha está validada contra o RCM em vigor.
- Não inventar doses, contraindicações, interações, fontes ou resultados.
- Não alterar texto clínico sem pedido explícito e citação da secção do RCM.
- Não marcar `validada: true` nem preencher `revisor`.
- Nunca usar `mapaterapeutico.pt` nem automatizar a leitura do Infomed.

## Estrutura

- `index.html`: aplicação v1 e `const B=[...]`.
- `edicao/gNN.json`: fichas editáveis.
- `app/src/domain/`: lógica clínica da v2.
- `tests/unit/v2/`: testes unitários da v2.
- `tests/e2e/`: testes Playwright.

Os IDs não podem ser repetidos entre `index.html` e `edicao/*.json`. A v1 e a v2 devem manter paridade clínica.

## Comandos comuns

```bash
npm ci
npm run validar
npx tsc --noEmit
npm test -- --run
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
npm run test:all
```

Não fazer commits nem abrir PR se estes gates falharem.

## Branches e permissões

- Não fazer push direto para `main` ou `master`.
- Usar `claude/...` para alterações de issues e a branch existente do PR para revisões.
- Separar o trabalho dos agentes por branch e por grupo de concurrency.
- Secrets apenas em GitHub Actions Secrets; nunca em código, logs ou commits.

## Revisão
