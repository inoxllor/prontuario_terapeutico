# Cobertura das DCI do Prontuário — 2026-12-17

Gerado por `scripts/cobertura.mjs` (workflow `reconciliacao-integral.yml`). **Cobertura não é validação clínica**: uma DCI está coberta quando tem ficha, mesmo que seja um rascunho; o estado de cada ficha conta-se à parte.

- DCI na classificação do PT (11.ª ed.): **1308**; excluídas com motivo: 194; **relevantes: 1114**.
- Com ficha no grupo: **1017 (91,3 %)**; com ficha só noutro grupo: 20; sem ficha: 77 (58 só resolúveis com o Infomed/RCM português).
- Fichas que cobrem DCI do PT: 1017; validadas: 376 (33,8 % das relevantes).

**Critério de DCI relevante:** todas as DCI da lista do PT, exceto as registadas em `docs/cobertura/excluidas.json` com motivo e, por decisão do RG de 17-12-2026, as que não têm ficha nem medicamento autorizado e comercializado em Portugal segundo o catálogo do Infomed (nem sozinhas nem em associação). Estas continuam listadas abaixo e voltam a contar se forem comercializadas. As DCI em vigor só noutras formas ou em associações levam ficha.

## Cobertura por grupo

| Grupo | DCI | Excluídas | Com ficha | % | Validadas | Redigidas | Tradução autom. | Rascunho | Assoc. por componentes | Só noutro grupo | Sem ficha | dos quais só Infomed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 124 | 15 | 103 | 94,5 % | 44 | 19 | 3 | 37 | 0 | 3 | 3 | 1 |
| 2 | 199 | 19 | 177 | 98,3 % | 70 | 5 | 0 | 97 | 5 | 1 | 2 | 2 |
| 3 | 141 | 16 | 119 | 95,2 % | 58 | 0 | 0 | 50 | 11 | 0 | 6 | 6 |
| 4 | 62 | 8 | 48 | 88,9 % | 20 | 3 | 0 | 23 | 2 | 0 | 6 | 5 |
| 5 | 51 | 10 | 36 | 87,8 % | 21 | 1 | 0 | 10 | 4 | 0 | 5 | 4 |
| 6 | 127 | 35 | 82 | 89,1 % | 24 | 1 | 0 | 55 | 2 | 2 | 8 | 7 |
| 7 | 50 | 7 | 41 | 95,3 % | 15 | 0 | 0 | 25 | 1 | 1 | 1 | 1 |
| 8 | 95 | 6 | 86 | 96,6 % | 29 | 2 | 0 | 52 | 3 | 0 | 3 | 2 |
| 9 | 80 | 15 | 52 | 80,0 % | 26 | 2 | 0 | 22 | 2 | 1 | 12 | 6 |
| 10 | 25 | 2 | 22 | 95,7 % | 9 | 1 | 0 | 12 | 0 | 1 | 0 | 0 |
| 11 | 40 | 11 | 24 | 82,8 % | 2 | 0 | 0 | 21 | 1 | 1 | 4 | 3 |
| 12 | 11 | 0 | 10 | 90,9 % | 5 | 0 | 0 | 4 | 1 | 1 | 0 | 0 |
| 13 | 125 | 32 | 82 | 88,2 % | 16 | 0 | 0 | 61 | 5 | 2 | 9 | 8 |
| 14 | 24 | 2 | 14 | 63,6 % | 3 | 0 | 0 | 11 | 0 | 2 | 6 | 4 |
| 15 | 79 | 9 | 64 | 91,4 % | 14 | 0 | 0 | 48 | 2 | 3 | 3 | 1 |
| 16 | 52 | 5 | 43 | 91,5 % | 12 | 0 | 0 | 31 | 0 | 2 | 2 | 1 |
| 18 | 21 | 2 | 12 | 63,2 % | 7 | 0 | 0 | 5 | 0 | 0 | 7 | 7 |
| 19 | 1 | 0 | 1 | 100,0 % | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 20 | 1 | 0 | 1 | 100,0 % | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| **Total** | 1308 | 194 | 1017 | 91,3 % | | | | | | 20 | 77 | 58 |

## Campos não confirmados nas fichas que cobrem DCI do PT

| Campo | Fichas | Quem resolve |
|---|---|---|
| Marcas por confirmar | 119 | sincronização semanal com o Infomed (`scripts/infomed/`, acesso autorizado pelo Infarmed); sem medicamento comercializado fica por confirmar |
| Apresentações por confirmar | 109 | sincronização semanal com o Infomed |
| Marcas/apresentações do Infomed por rever | 519 | RG (relatório `docs/infomed/sincronizacao.md`) |
| Texto clínico em falta | 657 | tradutor Gemini (diário) a partir da FT/RCM guardada; revisão do RG |
| Tradução automática por rever | 3 | RG |
| Interações automáticas por rever | 0 | RG |
| Sem fonte registada | 3 | Claude/RG |
| Sem validação clínica | 641 | RG |

## DCI sem ficha, por motivo

| Motivo | N.º |
|---|---|
| nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador | 21 |
| existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo | 14 |
| nome parecido na CIMA: confirmar se é a mesma substância | 1 |
| medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado) | 1 |
| associação: falta ficha de algum componente com a mesma via | 17 |
| associação: nenhum componente tem ficha | 20 |
| associação: componentes com ficha mas de outra via | 3 |

<details><summary>Grupo 1 — 3 sem ficha</summary>

- 1.1.1.4 Piperacilina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 1.1.7 Bacitracina + neomicina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 1.1.11 Bacitracina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo

</details>

<details><summary>Grupo 2 — 2 sem ficha</summary>

- 2.9.1 Clorodiazepóxido — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.10 Paracetamol + bromofeniramina — associação: falta ficha de algum componente com a mesma via **(Infomed)**

</details>

<details><summary>Grupo 3 — 6 sem ficha</summary>

- 3.4.2.2 Amlodipina + olmesartan — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 3.4.3 Amlodipina + olmesartan — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 3.6 Escina + salicilato de dietilamina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 3.6 Hesperidina + ruscus — associação: nenhum componente tem ficha **(Infomed)**
- 3.7 Ésteres etílicos 90 do ácido — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.7 Multivitaminas + ácido — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 4 — 6 sem ficha</summary>

- 4.1.1 Ácido fólico + complexo — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 4.1.1 Complexo hidróxido — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.1.2 Levofolinato de cálcio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.3.1.3 "heparinóide" — nome parecido na CIMA: confirmar se é a mesma substância
- 4.3.1.3 Mesoglicano sódico — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.3.1.3 Polisulfato sódico de pentosano — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 5 — 5 sem ficha</summary>

- 5.1.5 Ácido cromoglícico — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 5.2.1 Difenidramina + levomentol — associação: nenhum componente tem ficha **(Infomed)**
- 5.2.3 Cânfora + eucaliptol — associação: nenhum componente tem ficha **(Infomed)**
- 5.2.3 Cânfora + eucaliptol + mentol — associação: nenhum componente tem ficha **(Infomed)**
- 5.2.3 Óleo essencial de eucalipto + cânfora + mentol + óleo — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 6 — 8 sem ficha</summary>

- 6.1.1 Cloreto de cetilpiridínio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.1.1 Cloreto de zinco — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.1.1 Tirotricina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 6.2.1 Carbonato de di-hidróxido — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.3.2.1.2 Beladona + fenolftaleína e — associação: nenhum componente tem ficha **(Infomed)**
- 6.3.2.1.4 Fosfato dissódico + fosfato — associação: nenhum componente tem ficha **(Infomed)**
- 6.4 Clorodiazepóxido + brometo — associação: nenhum componente tem ficha **(Infomed)**
- 6.9.1 Glucoronamida + ácido — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 7 — 1 sem ficha</summary>

- 7.1.3 Estriol + lactobacillus — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 8 — 3 sem ficha</summary>

- 8.4.1.2 Insulina humana + insulina — associação: nenhum componente tem ficha **(Infomed)**
- 8.5.1.2 Etinilestradiol + etonogestrel — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 8.5.1.3 Nomegestrol — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo

</details>

<details><summary>Grupo 9 — 12 sem ficha</summary>

- 9.1.1 Etofenamato — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.10 Ácido salicílico + mentol + nicotinato de benzilo — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 9.1.10 Ácido salicílico + salicilato de metilo + capsaícina + mentol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 9.1.10 Capsaícina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.10 Etofenamato — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.10 Picetoprofeno — medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)
- 9.1.10 Salicilato de dietilamina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.10 Salicilato de dietilamina + mirtecaína — associação: nenhum componente tem ficha **(Infomed)**
- 9.1.10 Salicilato de metilo — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.10 Salicilato de metilo + mentol — associação: nenhum componente tem ficha **(Infomed)**
- 9.1.10 Symphytum officinale — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.6.3 Carbonato de cólcio + colecalciferol — associação: falta ficha de algum componente com a mesma via **(Infomed)**

</details>

<details><summary>Grupo 11 — 4 sem ficha</summary>

- 11.3.1.3 Vitaminas do complexo b — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 11.3.1.3 Vitaminas do complexo b + ácido — associação: nenhum componente tem ficha **(Infomed)**
- 11.3.2.4 Bicarbonato de sódio + cloreto — associação: componentes com ficha mas de outra via
- 11.3.3 Vitaminas do complexo b + cálcio — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 13 — 9 sem ficha</summary>

- 13.1.1 Álcool isopropílico + álcool — associação: nenhum componente tem ficha **(Infomed)**
- 13.1.2 Bacitracina + neomicina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.2.1 Ácido salicílico + salicilato — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.3.2 Acitretina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 13.5 Acetonido de fluocinolona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.5 Difluocortolona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.6 Acetonido de fluocinolona + neomicina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.7 Retinol + colecalciferol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.8.6 Cistina + piridoxina — associação: falta ficha de algum componente com a mesma via **(Infomed)**

</details>

<details><summary>Grupo 14 — 6 sem ficha</summary>

- 14.1.1 Cânfora + mentol — associação: nenhum componente tem ficha **(Infomed)**
- 14.1.1 Dimetindeno + fenilefrina — associação: componentes com ficha mas de outra via
- 14.1.1 Óleo essencial de tomilho + tintura de benjoim + tintura — associação: nenhum componente tem ficha **(Infomed)**
- 14.1.4 Ácido cromoglícico — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 14.2 Acetonido de fluocinolona + neomicina + polimixina b — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 14.2 Clorobutanol + para- — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 15 — 3 sem ficha</summary>

- 15.1.1 Neomicina + polimixina b — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 15.1.1 Prednisolona + neomicina — associação: componentes com ficha mas de outra via
- 15.2.3 Ácido cromoglícico — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo

</details>

<details><summary>Grupo 16 — 2 sem ficha</summary>

- 16.3 Peginterferão alfa-2a — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 16.3 Levofolinato de cálcio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 18 — 7 sem ficha</summary>

- 18.1 Vacina adsorvida pneumocócica — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina contra a difteria, — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina contra o haemophilus — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina contra o meningococo — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina contra o papilomavírus — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina viva contra o rotavírus — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.3 Imunoglobulina humana contra — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

## Excluídas da contagem (194)

<details><summary>Grupo 1 — 15 excluídas</summary>

- 1.1.2.1 Cefatrizina — sem medicamento comercializado em Portugal (Infomed)
- 1.1.2.2 Cefeprozil — sem medicamento comercializado em Portugal (Infomed)
- 1.1.2.2 Cefonicida — sem medicamento comercializado em Portugal (Infomed)
- 1.1.2.3 Cefetamet — sem medicamento comercializado em Portugal (Infomed)
- 1.1.2.3 Cefodizima sódica — sem medicamento comercializado em Portugal (Infomed)
- 1.1.8 Telitromicina — sem medicamento comercializado em Portugal (Infomed)
- 1.1.10 Lomefloxacina — sem medicamento comercializado em Portugal (Infomed)
- 1.1.12 Ácido para-aminossalicílico — sem medicamento comercializado em Portugal (Infomed)
- 1.3.1.1 Indinavir — sem medicamento comercializado em Portugal (Infomed)
- 1.3.1.1 Nelfinavir — sem medicamento comercializado em Portugal (Infomed)
- 1.3.1.3 Didanosina — sem medicamento comercializado em Portugal (Infomed)
- 1.3.1.3 Estavudina — sem medicamento comercializado em Portugal (Infomed)
- 1.4.1 Piperazina — sem medicamento comercializado em Portugal (Infomed)
- 1.4.2 Artesunato + mefloquina — sem medicamento comercializado em Portugal (Infomed)
- 1.4.2 Halofantrina — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 2 — 19 excluídas</summary>

- 2.4 Brometo de distigmina — sem medicamento comercializado em Portugal (Infomed)
- 2.5.2 Mesilato de di-hidroergocriptina — sem medicamento comercializado em Portugal (Infomed)
- 2.7 Tropissetrom — sem medicamento comercializado em Portugal (Infomed)
- 2.9.1 Halazepam — sem medicamento comercializado em Portugal (Infomed)
- 2.9.1 Prazepam — sem medicamento comercializado em Portugal (Infomed)
- 2.9.2 Flufenazina — sem medicamento comercializado em Portugal (Infomed)
- 2.9.3 Amitriptilina + perfenazina — sem medicamento comercializado em Portugal (Infomed)
- 2.9.3 Milnaciprano — sem medicamento comercializado em Portugal (Infomed)
- 2.10 Clorofeniramina + paracetamol — sem medicamento comercializado em Portugal (Infomed)
- 2.10 Flupirtina — sem medicamento comercializado em Portugal (Infomed)
- 2.10 Paracetamol + mepiramina + cafeína — sem medicamento comercializado em Portugal (Infomed)
- 2.11 Mesilato de di-hidroergotamina — sem medicamento comercializado em Portugal (Infomed)
- 2.11 Paracetamol + codeína + buclizina — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Aceglumato de deanol + heptaminol — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Deanol + ácido ascórbico + para-aminobenzoato de magnésio — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Deanol + glicerofosfato de magnésio + hesperidina — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Deanol + gluco-heptonato de cálcio + lisina — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Hidrolisado cerebral de porco — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Piritinol — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 3 — 16 excluídas</summary>

- 3.3 Etilefrina — sem medicamento comercializado em Portugal (Infomed)
- 3.4.3 Isradipina — sem medicamento comercializado em Portugal (Infomed)
- 3.4.3 Nilvadipina — sem medicamento comercializado em Portugal (Infomed)
- 3.4.4.2.1 Acebutolol — sem medicamento comercializado em Portugal (Infomed)
- 3.4.4.2.2 Tertatolol — sem medicamento comercializado em Portugal (Infomed)
- 3.5.1 Nicorandilo — sem medicamento comercializado em Portugal (Infomed)
- 3.5.2 Codergocrina — sem medicamento comercializado em Portugal (Infomed)
- 3.5.2 Naftidrofurilo — sem medicamento comercializado em Portugal (Infomed)
- 3.6 Centela — sem medicamento comercializado em Portugal (Infomed)
- 3.6 Cromocarbo dietilamina — sem medicamento comercializado em Portugal (Infomed)
- 3.6 Oxerrutinas — sem medicamento comercializado em Portugal (Infomed)
- 3.6 Troxerrutina + “heparinóide” — sem medicamento comercializado em Portugal (Infomed)
- 3.7 Ciprofibrato — sem medicamento comercializado em Portugal (Infomed)
- 3.7 Etofibrato — sem medicamento comercializado em Portugal (Infomed)
- 3.7 Ácido nicotínico — sem medicamento comercializado em Portugal (Infomed)
- 3.7 Ácido nicotínico + laropiprant — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 4 — 8 excluídas</summary>

- 4.1.2 Cianocobalamina + sais minerais — sem medicamento comercializado em Portugal (Infomed)
- 4.2 Molgramostim — sem medicamento comercializado em Portugal (Infomed)
- 4.3.1.1 Parnaparina sódica — sem medicamento comercializado em Portugal (Infomed)
- 4.3.1.1 Reviparina sódica — sem medicamento comercializado em Portugal (Infomed)
- 4.3.2 Estreptoquinase — sem medicamento comercializado em Portugal (Infomed)
- 4.3.2 Uroquinase — sem medicamento comercializado em Portugal (Infomed)
- 4.4.1 Aprotinina — sem medicamento comercializado em Portugal (Infomed)
- 4.4.2 Hemocoagulase — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 5 — 10 excluídas</summary>

- 5.1.1 Brometo de ipratrópio + fenoterol — sem medicamento comercializado em Portugal (Infomed)
- 5.1.1 Procaterol — sem medicamento comercializado em Portugal (Infomed)
- 5.1.2 Brometo de ipratrópio + fenoterol — sem medicamento comercializado em Portugal (Infomed)
- 5.1.3.2 Zafirlucaste — sem medicamento comercializado em Portugal (Infomed)
- 5.1.4 Diprofilina — sem medicamento comercializado em Portugal (Infomed)
- 5.2.1 Butamirato — sem medicamento comercializado em Portugal (Infomed)
- 5.2.1 Codeína + feniltoloxamina — sem medicamento comercializado em Portugal (Infomed)
- 5.2.1 Dextrometorfano + efedrina — sem medicamento comercializado em Portugal (Infomed)
- 5.2.2 Fenspirida — sem medicamento comercializado em Portugal (Infomed)
- 5.2.3 Erisimo officinalis — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 6 — 35 excluídas</summary>

- 6.1.1 Benzidamina + benzocaína — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Benzocaína + cloreto de cetilpiridínio — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Benzocaína + cloreto de dequalínio — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Brometo de domifeno — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Cloreto de dequalínio + benzocaína + tripsina — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Cloreto de dequalínio + cinchocaína — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Cloreto de zinco + mentol + salicilato de metilo — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Cloro-hexidina + clorobutanol — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Dectaflúor + fluoreto de sódio + olaflúor — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Fluoreto de sódio + fluorofosfato de sódio — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Fusafungina — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Iodeto de tibezónio — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Salicilato de colina — sem medicamento comercializado em Portugal (Infomed)
- 6.2.1 Fosfato de alumínio — sem medicamento comercializado em Portugal (Infomed)
- 6.2.1 Hidróxido de alumínio + hidróxido de magnésio + dimeticone — sem medicamento comercializado em Portugal (Infomed)
- 6.2.2.2 Cimetidina — sem medicamento comercializado em Portugal (Infomed)
- 6.3.1 Cisaprida — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Bisacodilo + sene — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Cascara + sene e outras — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Docusato de sódio + sorbitol — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Gelatina + glicerol — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Maçã reineta + manitol + sene — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Sene — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.3 Bassorina + amieiro negro — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.3 Ispagula (tegumento) + ispagula (semente) — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.2.1 Óleo essencial de hortelã — sem medicamento comercializado em Portugal (Infomed)
- 6.4 Propinoxato — sem medicamento comercializado em Portugal (Infomed)
- 6.4 Tiropramida — sem medicamento comercializado em Portugal (Infomed)
- 6.6 Amilase + bromoprida + lipase + pepsina + simeticone — sem medicamento comercializado em Portugal (Infomed)
- 6.6 Tilactase — sem medicamento comercializado em Portugal (Infomed)
- 6.7 Hidrocortisona + fenilefrina + lidocaína + tetracaína — sem medicamento comercializado em Portugal (Infomed)
- 6.7 Óxido de zinco + dióxido de titânio + tetracaína — sem medicamento comercializado em Portugal (Infomed)
- 6.7 Prednisolona + “heparinóide” — sem medicamento comercializado em Portugal (Infomed)
- 6.9.1 Ácido dimecrótico — sem medicamento comercializado em Portugal (Infomed)
- 6.9.1 Galium molugo — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 7 — 7 excluídas</summary>

- 7.1.2 Nifuratel + nistatina — sem medicamento comercializado em Portugal (Infomed)
- 7.1.3 Cloroquinaldol + promestrieno — sem medicamento comercializado em Portugal (Infomed)
- 7.1.3 Policresuleno — sem medicamento comercializado em Portugal (Infomed)
- 7.2.3 Isoxsuprina — sem medicamento comercializado em Portugal (Infomed)
- 7.4.2.1 Mepartricina — sem medicamento comercializado em Portugal (Infomed)
- 7.4.2.1 Pygeum africanum + sabal serulata — sem medicamento comercializado em Portugal (Infomed)
- 7.4.3 Ioimbina — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 8 — 6 excluídas</summary>

- 8.1.1 Prolactina — sem medicamento comercializado em Portugal (Infomed)
- 8.5.1.1 Ciproterona + valerato de estradiol — sem medicamento comercializado em Portugal (Infomed)
- 8.5.1.1 Estradiol + gestodeno — sem medicamento comercializado em Portugal (Infomed)
- 8.5.1.1 Medroxiprogesterona + valerato de estradiol — sem medicamento comercializado em Portugal (Infomed)
- 8.5.1.1 Norgestrel + valerato de estradiol — sem medicamento comercializado em Portugal (Infomed)
- 8.5.1.3 Promegestona — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 9 — 15 excluídas</summary>

- 9.1.1 Ácido mefenâmico — sem medicamento comercializado em Portugal (Infomed)
- 9.1.2 Bendazac — sem medicamento comercializado em Portugal (Infomed)
- 9.1.5 Proglumetacina — sem medicamento comercializado em Portugal (Infomed)
- 9.1.10 Ácido flufenâmico + ácido — sem medicamento comercializado em Portugal (Infomed)
- 9.1.10 Ácido flufenâmico + “heparinóide” — sem medicamento comercializado em Portugal (Infomed)
- 9.1.10 Ácido salicílico + “heparinóide” — sem medicamento comercializado em Portugal (Infomed)
- 9.1.10 Heparina sódica + salicilato — sem medicamento comercializado em Portugal (Infomed)
- 9.1.10 Nicoboxil + nonivamida — sem medicamento comercializado em Portugal (Infomed)
- 9.1.10 Proglumetacina — sem medicamento comercializado em Portugal (Infomed)
- 9.1.10 Salicilato de glicol + mentol — sem medicamento comercializado em Portugal (Infomed)
- 9.2 Aurotiomalato de sódio — sem medicamento comercializado em Portugal (Infomed)
- 9.5 Bromelaína — sem medicamento comercializado em Portugal (Infomed)
- 9.5 Quimotripsina + tripsina — sem medicamento comercializado em Portugal (Infomed)
- 9.5 Serrapeptase — sem medicamento comercializado em Portugal (Infomed)
- 9.6.4 Ranelato de estrôncio — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 10 — 2 excluídas</summary>

- 10.1.1 Mequitazina — sem medicamento comercializado em Portugal (Infomed)
- 10.1.1 Oxatomida — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 11 — 11 excluídas</summary>

- 11.3.1.2 Cocarboxilase — sem medicamento comercializado em Portugal (Infomed)
- 11.3.1.2 Fitina + glutamina + tiamina — sem medicamento comercializado em Portugal (Infomed)
- 11.3.1.2 Pangamato de cálcio — sem medicamento comercializado em Portugal (Infomed)
- 11.3.1.3 Alfatocoferol + piridoxina + retinol — sem medicamento comercializado em Portugal (Infomed)
- 11.3.1.3 Cobamamida + cocarboxilase + piridoxina + riboflavina — sem medicamento comercializado em Portugal (Infomed)
- 11.3.1.3 Vitaminas do complexo b + glutamina — sem medicamento comercializado em Portugal (Infomed)
- 11.3.2.1.1 Fosfato tricálcico + colecalciferol — sem medicamento comercializado em Portugal (Infomed)
- 11.3.2.1.1 Gluconato de cálcio + hidrogenofosfato de cálcio + colecalciferol — sem medicamento comercializado em Portugal (Infomed)
- 11.3.2.1.1 Hidrogenofosfato de cálcio + colecalciferol — sem medicamento comercializado em Portugal (Infomed)
- 11.3.2.1.2 Aspartato de magnésio + aspartato de potássio — sem medicamento comercializado em Portugal (Infomed)
- 11.3.3 Multivitaminas + sais minerais — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 13 — 32 excluídas</summary>

- 13.1.1 Cetrimida — sem medicamento comercializado em Portugal (Infomed)
- 13.1.1 Cloreto de benzalcónio — sem medicamento comercializado em Portugal (Infomed)
- 13.1.2 Clioquinol + ácido salicílico — sem medicamento comercializado em Portugal (Infomed)
- 13.1.2 Retapamulina — sem medicamento comercializado em Portugal (Infomed)
- 13.1.3 Omoconazol — sem medicamento comercializado em Portugal (Infomed)
- 13.1.3 Sulfureto de selénio — sem medicamento comercializado em Portugal (Infomed)
- 13.1.3 Tolnaftato — sem medicamento comercializado em Portugal (Infomed)
- 13.1.4 Tromantadina — sem medicamento comercializado em Portugal (Infomed)
- 13.1.5 Crotamiton — sem medicamento comercializado em Portugal (Infomed)
- 13.1.5 Fenotrina — sem medicamento comercializado em Portugal (Infomed)
- 13.2.1 Ácido láctico + lecitina de soja — sem medicamento comercializado em Portugal (Infomed)
- 13.2.1 Ictiol + óleo de soja — sem medicamento comercializado em Portugal (Infomed)
- 13.2.1 Óleo de soja — sem medicamento comercializado em Portugal (Infomed)
- 13.2.1 Óxido de zinco + ácido bórico — sem medicamento comercializado em Portugal (Infomed)
- 13.2.1 Óxido de zinco + amido — sem medicamento comercializado em Portugal (Infomed)
- 13.2.1 Ureia + ácido láctico — sem medicamento comercializado em Portugal (Infomed)
- 13.2.3 Ácido bórico + ácido salicílico + óxido de zinco e outras — sem medicamento comercializado em Portugal (Infomed)
- 13.3.1 Ditranol — sem medicamento comercializado em Portugal (Infomed)
- 13.3.1 Triamcinolona + ácido — sem medicamento comercializado em Portugal (Infomed)
- 13.4.2.1 Eritromicina + acetato de zinco — sem medicamento comercializado em Portugal (Infomed)
- 13.4.2.1 Eritromicina + isotretinoína — sem medicamento comercializado em Portugal (Infomed)
- 13.5 Probutato de hidrocortisona — sem medicamento comercializado em Portugal (Infomed)
- 13.6 Betametasona + clioquinol — sem medicamento comercializado em Portugal (Infomed)
- 13.6 Difluocortolona + cloroquinaldol — sem medicamento comercializado em Portugal (Infomed)
- 13.6 Hidrocortisona + natamicina — sem medicamento comercializado em Portugal (Infomed)
- 13.7 Benzocaína + foliculina + retinol — sem medicamento comercializado em Portugal (Infomed)
- 13.7 Centela — sem medicamento comercializado em Portugal (Infomed)
- 13.7 Fenoxietanol + triticum — sem medicamento comercializado em Portugal (Infomed)
- 13.7 Óxido de zinco + óleo — sem medicamento comercializado em Portugal (Infomed)
- 13.7 Óxido de zinco + talco — sem medicamento comercializado em Portugal (Infomed)
- 13.8.2 Difenidramina + calamina + cânfora — sem medicamento comercializado em Portugal (Infomed)
- 13.8.6 Cistina + retinol — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 14 — 2 excluídas</summary>

- 14.1.1 Lisozima + tonzilamina + isobenzidrina — sem medicamento comercializado em Portugal (Infomed)
- 14.2 Dexametasona + neomicina + polimixina b — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 15 — 9 excluídas</summary>

- 15.1.1 Dexametasona + framicetina — sem medicamento comercializado em Portugal (Infomed)
- 15.1.1 Fluorometolona + neomicina — sem medicamento comercializado em Portugal (Infomed)
- 15.1.1 Prednisolona + neomicina + polimixina b — sem medicamento comercializado em Portugal (Infomed)
- 15.2.1 Rimexolona — sem medicamento comercializado em Portugal (Infomed)
- 15.2.2 Bendazac — sem medicamento comercializado em Portugal (Infomed)
- 15.4.3 Levobunolol — sem medicamento comercializado em Portugal (Infomed)
- 15.6.1 Álcool polivinílico — sem medicamento comercializado em Portugal (Infomed)
- 15.6.3 Água de hamamelis — sem medicamento comercializado em Portugal (Infomed)
- 15.6.3 Pirenoxina — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 16 — 5 excluídas</summary>

- 16.1.3 Tegafur + uramustina — sem medicamento comercializado em Portugal (Infomed)
- 16.1.5 Teniposido — sem medicamento comercializado em Portugal (Infomed)
- 16.2.1.3 Buserrelina — sem medicamento comercializado em Portugal (Infomed)
- 16.3 Glicofosfopeptical — sem medicamento comercializado em Portugal (Infomed)
- 16.3 Interferão alfa-2b — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 18 — 2 excluídas</summary>

- 18.1 Vacina viva contra o sarampo — sem medicamento comercializado em Portugal (Infomed)
- 18.2 Lisado de colibacilos — sem medicamento comercializado em Portugal (Infomed)

</details>

## Com ficha só noutro grupo (20)

Pode ser arrumação ou formulação diferente (por exemplo, a forma tópica de um fármaco sistémico): não conta como coberta.

<details><summary>Lista</summary>

- 1.1.7 Netilmicina → `netilmicina-oftalmica`
- 1.1.11 Ácido fusídico → `acido-fusidico-topico`
- 1.2 Cetoconazol → `cetoconazol-cushing`
- 2.9.3 Hipericão → `hipericao`
- 6.1.1 Cloro-hexidina → `clorohexidina`
- 6.1.1 Iodopovidona → `iodopovidona-g7`
- 7.1.2 Tioconazol → `tioconazol-g13`
- 9.1.10 Benzidamina → `benzidamina`
- 10.1.1 Clorofenoxamina → `clorofenoxamina-g13`
- 11.3.2.2 Fluoreto de sódio → `fluoreto-de-sodio`
- 12.2.3 Cloreto de magnésio → `cloreto-de-magnesio`
- 13.4.2.2 Ciproterona + etinilestradiol → `ciproterona-etinilestradiol`
- 13.8.2 Clemastina → `clemastina`
- 14.1.4 Cetotifeno → `cetotifeno`
- 14.2 Dexametasona + neomicina → `dexametasona-neomicina`
- 15.2.2 Indometacina → `indometacina`
- 15.4.5 Acetazolamida → `acetazolamida`
- 15.6.1 Acetilcisteína → `acetilcisteina`
- 16.3 Desferroxamina → `desferroxamina`
- 16.3 Folinato de cálcio → `folinato-de-calcio`

</details>

