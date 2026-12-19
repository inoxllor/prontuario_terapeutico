# Fichas novas — DCI do PT ainda sem ficha (19-12-2026)

Pedido do RG (19-12-2026): próximo lote de fichas para as DCI em falta. Ponto de partida: `docs/cobertura/cobertura.md` de 18-12-2026 — **só restavam 14 DCI relevantes sem ficha** (1075 de 1111 cobertas, 96,8 %). Não há, portanto, um lote de ~25: o universo em falta é este.

Método (o dos lotes anteriores): fichas-rascunho sem texto clínico, com a ligação à fonte regulamentar e o texto das secções 4.1–4.9 guardado para o resumidor Gemini (`gemini-traducao.yml`). Sem `validada`/`revisor`; `int` vazio; marcas e apresentações «a confirmar». Antes, confirmou-se no Infomed (acesso autorizado, D31) que nenhum destes medicamentos tem RCM publicado (só folheto), e o folheto não substitui o RCM/FT.

Resultado: **6 fichas novas** (total 1167); cobertura **97,3 %** (1081 de 1111); 8 continuam sem ficha.

## Fichas criadas

| Ficha | Subgrupo | Fonte | Medicamento em Portugal (Infomed) | Notas |
|---|---|---|---|---|
| Peginterferão alfa-2a | 16.3 | RCM Pegasys (EMA, PT) | Pegasys 135/180 µg seringa | A secção 4.2 é longa (>12 000 caracteres): o resumidor só lê o início; rever com atenção. |
| Vacina contra o papilomavírus | 18.1 | RCM Gardasil 9 (EMA, PT) | Gardasil 9 | Cervarix não está comercializado em Portugal. |
| Vacina viva contra o rotavírus | 18.1 | RCM Rotarix e RotaTeq (EMA, PT) | Rotarix, RotaTeq | Esquemas diferentes (2 vs 3 doses): o texto guardado separa os dois; a ficha tem de os distinguir. |
| Vacina contra o meningococo B | 18.1 | RCM Bexsero e Trumenba (EMA, PT) | Bexsero, Trumenba | Cobre a DCI «Vacina contra o meningococo» do PT; as conjugadas ACWY já têm ficha própria (`vacina-meningococica-acwy`); a MenC (Neisvac-C) não tem ficha. |
| Acetonido de fluocinolona | 13.5 | FT Synalar 0,25 mg/g crema (CIMA, nreg 37290) | Synalar creme 0,25 mg/g | Mesma marca, concentração e forma. A 4.1 não vem segmentada na CIMA: recortada da FT completa. |
| Salicilato de dietilamina + mirtecaína | 9.1.10 | FT Algesal Activado pomada (CIMA, nreg 49339) | Algesal **creme** 100 + 10 mg/g | **Forma diferente** (pomada na CIMA, creme em Portugal), mesmas concentrações: assinalado na `fonte`; confirmar no RCM português antes de validar. A FT não tem secção 4.6 (a 4.3 contraindica na gravidez e aleitamento). |

ATC: os 4 produtos centralizados com o código da lista da EMA (L03AB11, J07BM03, J07BH01/J07BH02, J07AH09); fluocinolona D07AC04 (CIMA). A CIMA dá M02AC92 ao Algesal, código nacional espanhol que não existe na OMS: fica sem código, com nota.

Texto das fontes: `docs/revisoes/ema/2026-12-19-secoes-ema-lote.json.gz` e `docs/revisoes/cima/2026-12-19-secoes-lote.json.gz`.

Correção no bot: `scripts/ema/rcm_pt.py` cortava as secções em remissões no início de linha («4.2 e 5.1.»), o que deixava a 4.2 do Pegasys com 500 caracteres. Agora só aceita títulos reais (Indicações, Posologia, Contraindicações…).

## Continuam sem ficha (8)

| DCI do PT | Situação | O que falta |
|---|---|---|
| 1.1.7 Bacitracina + neomicina | Em Portugal só Dimicina comprimidos; sem RCM no Infomed nem FT na CIMA | RCM português (o RG pode enviar o PDF) |
| 13.1.2 Bacitracina + neomicina | Sem medicamento tópico comercializado no catálogo do Infomed (só a Dimicina oral, 1.1.7) | Decisão do RG: excluir ou ligar à ficha da Dimicina quando existir |
| 1.1.11 Bacitracina | Em Portugal só existe em associações (Dimicina; pomadas com polimixina B ou retinol, que já têm ficha em 13.1.2) | Decisão do RG: excluir ou fazer corresponder a uma associação |
| 8.5.1.3 Nomegestrol | Em Portugal só em associação (Zoely, estradiol + nomegestrol, ficha em 8.5.1.2) | Decisão do RG: fazer corresponder à ficha `estradiol-nomegestrol` ou excluir |
| 13.6 Acetonido de fluocinolona + neomicina | Synalar N creme; sem RCM no Infomed; sem equivalente na CIMA (Midacina tem também gramicidina) | RCM português |
| 13.8.6 Cistina + piridoxina | Onglinex cápsulas; sem RCM no Infomed nem FT na CIMA | RCM português |
| 14.2 Acetonido de fluocinolona + neomicina + polimixina B | Oto-Synalar N; a CIMA tem Synalar Ótico com a mesma composição mas sem FT publicada | RCM português |
| 18.1 Vacina adsorvida pneumocócica | São as conjugadas adsorvidas (Prevenar 13/20, Vaxneuvance), já na ficha `vacina-pneumococica`; o nome não coincide | Decisão do RG: correspondência em `docs/cobertura/correspondencias.json` |

Nada clínico fica validado sem o RG.
