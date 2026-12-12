# Fichas novas — lote 1 (2026-12-12)

DCI da lista do Prontuário Terapêutico 11.ª ed. que ainda não tinham ficha. Escolhidas pelo uso em Medicina Interna e Urgência.
Todas escritas a partir da ficha técnica espanhola (AEMPS/CIMA), secções 4.1–4.8, consultada em 12-12-2026. **Nenhuma está validada**: falta conferir no RCM português (Infomed) e a revisão do RG.

| Ficha | Grupo / subgrupo | Fonte (CIMA, nreg, data da FT) | ATC (OMS) |
|---|---|---|---|
| Cefotaxima | 1.1.2.3 | Cefotaxima Normon, 57720, 14-07-2025 | J01DD01 |
| Aztreonam | 1.1.3 | Azactam, 57781, 31-07-2025 | J01DF01 |
| Eritromicina | 1.1.8 | Eritromicina Normon, 39690, 16-05-2023 | J01FA01 |
| Rifaximina | 1.1.11 | Spiraxin, 62250, 06-11-2026 | A07AA11 |
| Dalteparina sódica | 4.3.1.1 | Fragmin, 62155, 10-06-2026 | B01AB04 |
| Nadroparina cálcica | 4.3.1.1 | Fraxiparina 58983 e Fraxiparina Forte 63497, 04-05-2018 | B01AB06 |
| Tirofibano | 4.3.1.4 | Agrastat, 62713, 04-07-2025 | B01AC17 |
| Glibenclamida | 8.4.2 | Glucolón, 50337, 11-12-2021 | A10BB01 |
| Colquicina | 9.3 | Colchicina Indoco, 90154, 18-02-2025 | M04AC01 |

## Regras seguidas

- Marcas e apresentações não foram copiadas do CIMA (mercado espanhol): ficam "(confirmar no Infomed)" / "(confirmar apresentações em Portugal)".
- Interações em `int` só com alvos do vocabulário de etiquetas ou DCI citadas na secção 4.5 do RCM.
- `ir` no formato "ClCr a–b: …; <c: …" quando o RCM dá limiares; a dalteparina usa a creatinina (>3× LSN), por isso a calculadora não destaca escalão.
- Sem `validada`/`revisor`: o estado aparece como não validado até o RG rever.

## Pontos para o RG conferir

- Nadroparina: em Portugal existem Fraxiparine e Fraxiparine Forte; confirmar a concentração e os volumes no RCM português. A indicação de angina instável/enfarte sem onda Q da formulação normal não foi incluída (dose não transcrita).
- Dalteparina: a posologia pediátrica (TEV a partir de 1 mês) está resumida; doses por idade só no RCM.
- Glibenclamida: o RCM espanhol contraindica na gravidez e na amamentação (mudar para insulina).
- Colquicina: dose máxima por curso de 6 mg e intervalo de 3 dias entre cursos, segundo a FT espanhola.
