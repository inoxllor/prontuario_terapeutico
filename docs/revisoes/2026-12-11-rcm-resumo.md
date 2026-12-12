# Validação contra o RCM em vigor — resumo (11-12-2026)

Pedido do RG: "validar todos os fármacos com o RCM em vigor". Todas as fichas continuam **não validadas** até revisão do RG; o campo `fonte` diz qual documento foi usado e quando.

## Cobertura (459 fichas)

| Fonte | Fichas |
|---|---|
| RCM em português da EMA (AIM centralizada) | 85 |
| Ficha técnica espanhola AEMPS/CIMA (escolha do RG para AIM nacional; "Confirmar no RCM português") | 361 |
| RCM português enviado pelo RG (nitrofurantoína) | 1 |
| Sem fonte acessível | 12 |

Sem fonte (sem correções): ampicilina, flucloxacilina, tinidazol, artemeter-lumefantrina, tiocolquicosido, sucralfato, propiltiouracilo, nimesulida, clemastina, gluconato de cálcio, anticorpos antidigoxina, vacina da encefalite da carraça. O Infomed proíbe leitura automática (robots.txt) e o MRI Product Index recusa pesquisas automáticas.

## Método
- Comparação campo a campo (4.1–4.6, 4.8) pelo agente de revisão clínica; um relatório por lote nesta pasta, com a citação de cada alteração.
- Aplicadas só as propostas com citação. Não aplicadas: `int` (Fase 3), itens "A confirmar", `marcas`/`apres` a partir do CIMA.
- Conteúdo da ficha que não consta do RCM foi mantido com "(não consta do RCM; confirmar)".

## Limitações
- As fichas técnicas espanholas podem diferir do RCM português (doses máximas, indicações, idades). Antes de validar, confirmar no Infomed sobretudo as doses e contraindicações marcadas nos PR.
- Os RCM da EMA não trazem data de revisão do texto preenchida.
- `npm run validar` mostra 28 `ir` com números mas sem ClCr/TFG (texto do RCM em "IR grave/moderada"): a calculadora não destaca o escalão nessas fichas.

## PR
19, 21, 22, 23, 24, 25, 26 e o PR final (grupos 11–20 e fichas base do grupo 1).

## Validação pelo RG (12-12-2026)

O RG validou os grupos 14, 19 e 20 um a um e depois todos os grupos, escolhendo "Todas exceto as 12 sem fonte". Resultado: 447 fichas com `validada: "2026-12-12"` e `revisor: "RG"`; a frase "Não validada por revisor clínico" saiu da `fonte`: o estado é mostrado a partir dos campos, para que uma cópia editada pelo utilizador não herde a declaração de validação.

Ficam não validadas as 12 fichas sem RCM como fonte: ampicilina, flucloxacilina, tinidazol, artemeter-lumefantrina, tiocolquicosido, sucralfato, propiltiouracilo, nimesulida, clemastina, gluconato-de-calcio, anticorpos-antidigoxina, vacina-encefalite-carraca. Os códigos ATC e as interações estruturadas (`int`, Fase 3) não fazem parte desta validação.
