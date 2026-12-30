# Guia de revisão para o Gemini Code Assist

Projeto: Prontuário Terapêutico (fichas de medicamentos do mercado português e apoio à prescrição).

## Língua
- Escreve todos os comentários de revisão em português de Portugal.

## Regras clínicas (prioridade máxima)
- Não proponhas alterações a texto clínico (doses, indicações, contraindicações, interações, ajustes renais/hepáticos, gravidez, aleitamento) sem citar a secção do RCM em vigor que as sustenta.
- Assinala como **Critical** qualquer dose implausível, unidade trocada (mg/µg, mg/kg), ou ajuste renal incoerente entre escalões.
- Não sugiras fontes privadas com reprodução proibida (por exemplo mapaterapeutico.pt). A leitura automática do Infomed está autorizada, pelos scripts de `scripts/infomed/` (D31, D59).
- Uma ficha só é "validada" depois de revisão pelo responsável clínico; não sugiras marcar fichas como validadas.

## Dados
- Fichas em `index.html` (`const B=[...]`, uma ficha por linha) e em `edicao/gNN.json`.
- Ajuste renal no formato `ClCr 30–49: …; <30: …` ou `TFG 30–44: …`.
- `vias` usa o vocabulário: PO, SL, IV, IM, SC, inalatória, nasal, tópica, oftálmica, auricular, retal, vaginal, transdérmica.
- Não reutilizar `id` entre `index.html` e `edicao/gNN.json`.

## Código
- App v2 em `app/` (React 19, TypeScript strict, Vite, Tailwind). Lógica clínica em `app/src/domain/` com testes em `tests/unit/v2/`.
- A v1 (`index.html`) e a v2 têm de dar os mesmos resultados (teste de paridade).
- Comandos comuns: `npm run validar`, `npx tsc --noEmit`, `npm test -- --run`, `npm run build`, `npm run test:e2e`.
- Não alteres texto clínico sem citar a secção do RCM em vigor.
- Não faças commit nem PR se qualquer gate falhar.
