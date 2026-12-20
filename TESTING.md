# Testes

## Como correr

```
npm ci                       # uma vez
npm run validar              # estrutura das fichas
npm test                     # unitários (Vitest)
npx playwright install chromium   # uma vez, fora do ambiente com Chromium pré-instalado
npm run test:e2e             # compila a v2, monta o site como é publicado (_site/) e corre a interface (Playwright, desktop e telemóvel)
npm run typecheck            # TypeScript strict
npm run test:all             # tudo
```

O CI (`.github/workflows/testes.yml`) corre validação, unitários, interface e `npm audit --audit-level=high` em cada pull request e em cada push para `main`.

O workflow `.github/workflows/lighthouse.yml` corre o Lighthouse (emulação de telemóvel) sobre `_site/` em cada pull request: página principal (v2) e `/v1/`. É só informativo (limites como aviso, `continue-on-error`): a tabela de pontuações aparece no resumo da execução e os relatórios HTML ficam no artefacto `lighthouse-relatorios`. Configuração em `lighthouserc.json`; localmente: `npm run build && node scripts/montar-site.mjs && CHROME_PATH=<chromium> npx @lhci/cli@0.14.x autorun`.

## O que está coberto

| Ficheiro | Cobre |
|---|---|
| `tests/unit/dados.test.mjs` | Extração de `PT` e `B` do index.html; regras do validador; dados reais sem erros (459 fichas); service worker e página com a mesma lista de ficheiros |
| `tests/unit/v2/dominio.test.ts` | Lógica da v2: calculadora renal (casos de referência, pesos, arredondamento, entradas inválidas), escalões, interações (substância, classe, ordenação), vias (paridade com a v1 em todas as fichas), normalização de dados importados, pesquisa |
| `tests/unit/v2/paridade.test.ts` | Funções da v1 lidas do index.html e comparadas com as da v2 em todas as fichas: subgrupo, lista PT, DCI sem ficha, ordenação, categorias dos Índices |
| `tests/unit/v2/escalas.test.ts` | Calculadoras da Fase 4 (IMC, CHA₂DS₂-VASc/VA, HAS-BLED, CURB-65, NEWS2): cada limite das tabelas publicadas dos dois lados, pontuações máximas, unidades da ureia, metadados (versão, referência, limitações) |
| `tests/unit/v2/comparador.test.ts` | Comparador: campos e ordem, texto sem alterações, vazios, campos iguais, seleção do endereço (ids válidos, sem repetidos, máx. 3) |
| `tests/unit/v2/verificador.test.ts` | Fase 3: modelo de alerta (consequência sem alteração, mecanismo/recomendação vazios, gravidade e ordem, paridade com a v1), regras de duplicação (ATC 5.º/4.º nível, exclusão dos "X", lista fechada de classes, fichas novas), 20 casos de referência aprovados pelo RG (20-12-2026) |
| `tests/unit/v2/dados-v2.test.ts` | A app lê o esquema v2 publicado com o mesmo texto que lia do formato v1, em todas as fichas; ficha v2 malformada rejeitada; cópia v1 antiga aceite; versão por ficha (número, data, autor, pendente quando o conteúdo mudou; fichas locais sem versão) |
| `tests/unit/v2/pesquisa-atc.test.ts` | Pesquisa por código ATC completo e parcial, pelo nome da OMS; fichas novas sem ATC; sem `atc.json` igual à v1 |
| `tests/e2e/v2.spec.mjs` | v2: carregamento, pesquisa (exata, aproximada, sugestões, ATC), calculadoras da Fase 4, separadores e teclado, aviso de informação não disponível, vias, calculadora renal, verificador, temas partilhados com a v1, grupos/subgrupos/DCI sem ficha, Índices, filtro por via, favoritos e histórico, formulário (também visível na v1), importação com XSS, offline, ficheiro em falta |
| `tests/e2e/acessibilidade.spec.mjs` | axe-core (WCAG 2.0/2.1 A e AA) em 8 páginas da v2 × 4 temas |
| `tests/e2e/pwa.spec.mjs` | Manifest e ícones; com rede indica origem e data; sem rede abre, pesquisa e avisa que é cópia local; ficheiro de fichas em falta avisa lista incompleta |
| `tests/e2e/app.spec.mjs` | Carregamento sem erros de JS; pesquisa (DCI, marca, sem acentos); ordem das secções da monografia; calculadora renal (Cockcroft-Gault e CKD-EPI 2021, mg/dL e µmol/L, destaque do escalão, introdução manual, aviso sem escalão); verificador (interação registada e aviso de ausência); XSS na importação; persistência do tema; separador Índices |

## Valores de referência da calculadora

Calculados a partir das fórmulas publicadas, não de dados de doentes:

| Caso | Cockcroft-Gault (mL/min) | CKD-EPI 2021 (mL/min/1,73 m²) |
|---|---|---|
| H, 60 a, 70 kg, Cr 1,0 mg/dL | 78 | 86 |
| M, 50 a, 60 kg, Cr 53,04 µmol/L (0,6 mg/dL) | 106 | 109 |
| H, 80 a, 60 kg, Cr 2,0 mg/dL | — | 33 |

Referências: Cockcroft DW, Gault MH. Nephron 1976;16:31-41. Inker LA et al. NEJM 2021;385:1737-49.

## Limites

- Os testes verificam o comportamento da aplicação, não a correção clínica das fichas.
- Os casos de interação usados (sinvastatina + gemfibrozil) testam o mecanismo de deteção sobre os dados existentes; não são casos de referência clínica validados (pendente, Fase 3).
