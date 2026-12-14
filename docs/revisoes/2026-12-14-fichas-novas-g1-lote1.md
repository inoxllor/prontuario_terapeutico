# Fichas novas — grupo 1, lote 1 (2026-12-14)

DCI do grupo 1 do Prontuário Terapêutico 11.ª ed. sem ficha (ver `2026-12-14-reconciliacao.md`), encontradas na CIMA pelo bot corrigido (`reconciliar.mjs --inventario` + `enriquecer_cima.py --secoes`).
Todas escritas a partir da ficha técnica espanhola (AEMPS/CIMA), secções 4.1–4.8, consultada em 14-12-2026. **Nenhuma está validada**: falta conferir no RCM português (Infomed) e a revisão do RG.

| Ficha | Subgrupo | Fonte (CIMA, nreg, data da FT) | ATC (OMS) |
|---|---|---|---|
| Fenoximetilpenicilina | 1.1.1.1 | Penilevel 250 mg pó p/ sol. oral, 56749, 29-07-2026 | J01CE02 |
| Pivmecilinam | 1.1.1.5 | Selexid 400 mg, 81499, 01-03-2024 | J01CA08 |
| Cefoxitina | 1.1.2.2 | Cefoxitina LDP Torlan 1 g, 84251, 10-06-2019 | J01DC01 |
| Cefditoreno | 1.1.2.3 | Meiact 200 mg, 65943, 17-04-2026 | J01DD16 |
| Minociclina | 1.1.6 | Minocin 100 mg, 51179, 21-10-2025 | J01AA08 |
| Espiramicina | 1.1.8 | Rovamycine 1,5 MUI, 49735, 05-05-2025 | J01FA02 |
| Roxitromicina | 1.1.8 | Roxitromicina Sandoz 150 mg, 64803, 21-12-2021 | J01FA06 |
| Norfloxacina | 1.1.10 | Norfloxacino Cinfa 400 mg, 68627, 28-05-2025 | J01MA06 |

## Regras seguidas

- Marcas e apresentações ficam "(confirmar no Infomed)" / "(confirmar apresentações em Portugal)".
- `int` só com alvos do vocabulário de etiquetas (`qt`, `contracetivo`, `antiacido`, `ferro`, `varfarina`, `aminoglicosideo`, `diuretico-ansa`, `calcineurina`) ou DCI citadas no 4.5 que têm ficha (metotrexato, ácido valproico, isotretinoína, carbamazepina, teofilina, tizanidina, nitrofurantoína, levodopa, metilergometrina). Probenecida, cafeína, metoxiflurano, cisaprida, pimozida e terfenadina ficam só no texto (`intx`) porque não têm ficha.
- Sem `validada`/`revisor`.

## Pontos para o RG conferir

- Fenoximetilpenicilina: FT espanhola de saquetas; confirmar as apresentações portuguesas (comprimidos?).
- Cefoxitina: a FT espanhola restringe a indicação (prescrição após consulta de infecciologia) e tem dados de dose muito limitados.
- Minociclina: o alvo `ferro` (etiqueta) também liga ao ferro IV (carboximaltose, sacarose), onde a quelação oral não se aplica.
- Roxitromicina: o RCM espanhol não dá doses pediátricas por peso nesta FT (só a restrição <4 anos); remete-se para o RCM.
- Espiramicina: a FT espanhola dá a dose em comprimidos (1,5 MUI cada); confirmar a dose em MUI/mg no RCM português.
