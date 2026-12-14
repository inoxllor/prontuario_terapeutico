# Prontuário Terapêutico

Aplicação estática de consulta farmacoterapêutica em pt-PT. A v1 (`index.html`) é a fonte dos dados e da lógica clínica; a v2 (`app/`, React + TypeScript) lê os dados da v1 através de `scripts/extrair-base.mjs`. Escreve em português de Portugal.

## Antes de entregar

- `npm run test:all` passa.
- Alterações à lógica clínica deixam a paridade v1/v2 verde (`tests/unit/v2/paridade.test.ts`).

## Segurança clínica

Antes de tocar em fichas, doses, interações, calculadoras ou qualquer texto clínico, lê `CLINICAL_SAFETY.md`. Texto clínico muda em PR próprio, com a secção do RCM em vigor citada; `validada` e `revisor` são preenchidos pelo RG.

## Dados e arquitetura

Campos e conversão v1→v2: `DATA_MODEL.md`. Estrutura, publicação e transição: `ARCHITECTURE.md`. Decisões e alternativas rejeitadas: `docs/DECISOES.md`. Consulta estes documentos antes de propor dependências, estrutura ou publicação.

As fichas editam-se na v1: `const B` em `index.html` e `edicao/gNN.json`. `app/` recebe esses dados já extraídos.

## Leitura do repositório

- No `index.html`, usa `rg -n` e lê só a janela de linhas à volta do resultado. `const PT` é uma linha única muito longa e `const B` tem uma ficha por linha.
- Em `edicao/*.json` e `atc.json`, localiza pelo `id` com `rg` e lê só esse trecho.
- Para comandos e dependências, `package.json` é a fonte.

## Revisão

Papéis e sequência em `.claude/agents/README.md`. Usa o `ficha-reviewer` sempre que a tarefa tocar em fichas ou lógica clínica.
