# Contexto do Gemini

Segue `CLAUDE.md` como instruções principais e `CLINICAL_SAFETY.md` para segurança clínica.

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

## Regras

- Escrever em português de Portugal.
- Não inventar doses, contraindicações, interações ou fontes.
- Não alterar texto clínico sem a secção do RCM em vigor.
- Não marcar fichas como validadas nem preencher `revisor`.
- Ajuste renal: `ClCr 30–49: …; <30: …` ou `TFG 30–44: …`.
- Usar apenas vias: `PO`, `SL`, `IV`, `IM`, `SC`, `inalatória`, `nasal`, `tópica`, `oftálmica`, `auricular`, `retal`, `vaginal` ou `transdérmica`.
- Não usar `mapaterapeutico.pt`. O Infomed pode ser lido automaticamente, pelos scripts de `scripts/infomed/` (D31, D59).
- Preservar tipagem estrita, padrões existentes e paridade entre a v1 e a v2.

## Branch e validação

- Não fazer push direto para `main` ou `master`.
- Em PRs, editar a branch head do PR.
- Em issues, usar uma branch `gemini/issue-<número>-<run-id>`.
- Não fazer commit se `npm run validar`, `npx tsc --noEmit`, `npm test -- --run`, `npm run build` ou `npm run test:e2e` falharem.
