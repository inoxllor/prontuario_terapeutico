# Cobertura das DCI do Prontuário — 2026-12-17

Gerado por `scripts/cobertura.mjs` (workflow `reconciliacao-integral.yml`). **Cobertura não é validação clínica**: uma DCI está coberta quando tem ficha, mesmo que seja um rascunho; o estado de cada ficha conta-se à parte.

- DCI na classificação do PT (11.ª ed.): **1308**; excluídas com motivo: 0; **relevantes: 1308**.
- Com ficha no grupo: **845 (64,6 %)**; com ficha só noutro grupo: 26; sem ficha: 437 (369 só resolúveis com o Infomed/RCM português).
- Fichas que cobrem DCI do PT: 845; validadas: 376 (28,7 % das relevantes).

**Critério de DCI relevante:** todas as DCI da lista do PT, exceto as registadas em `docs/cobertura/excluidas.json` com motivo (por exemplo, sem AIM em Portugal confirmado no Infomed). As DCI sem fonte automática não são excluídas por suposição: ficam «a confirmar no Infomed».

## Cobertura por grupo

| Grupo | DCI | Excluídas | Com ficha | % | Validadas | Redigidas | Tradução autom. | Rascunho | Assoc. por componentes | Só noutro grupo | Sem ficha | dos quais só Infomed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 124 | 0 | 97 | 78,2 % | 44 | 19 | 3 | 31 | 0 | 2 | 25 | 14 |
| 2 | 199 | 0 | 151 | 75,9 % | 70 | 5 | 0 | 71 | 5 | 1 | 47 | 43 |
| 3 | 141 | 0 | 111 | 78,7 % | 58 | 0 | 0 | 43 | 10 | 0 | 30 | 27 |
| 4 | 62 | 0 | 39 | 62,9 % | 20 | 3 | 0 | 14 | 2 | 0 | 23 | 18 |
| 5 | 51 | 0 | 30 | 58,8 % | 21 | 1 | 0 | 4 | 4 | 1 | 20 | 18 |
| 6 | 127 | 0 | 50 | 39,4 % | 24 | 1 | 0 | 23 | 2 | 3 | 74 | 68 |
| 7 | 50 | 0 | 32 | 64,0 % | 15 | 0 | 0 | 16 | 1 | 2 | 16 | 15 |
| 8 | 95 | 0 | 82 | 86,3 % | 29 | 2 | 0 | 48 | 3 | 0 | 13 | 12 |
| 9 | 80 | 0 | 47 | 58,8 % | 26 | 2 | 0 | 17 | 2 | 0 | 33 | 23 |
| 10 | 25 | 0 | 17 | 68,0 % | 9 | 1 | 0 | 7 | 0 | 2 | 6 | 6 |
| 11 | 40 | 0 | 13 | 32,5 % | 2 | 0 | 0 | 10 | 1 | 0 | 27 | 24 |
| 12 | 11 | 0 | 7 | 63,6 % | 5 | 0 | 0 | 1 | 1 | 0 | 4 | 4 |
| 13 | 125 | 0 | 52 | 41,6 % | 16 | 0 | 0 | 31 | 5 | 3 | 70 | 60 |
| 14 | 24 | 0 | 11 | 45,8 % | 3 | 0 | 0 | 8 | 0 | 3 | 10 | 7 |
| 15 | 79 | 0 | 55 | 69,6 % | 14 | 0 | 0 | 39 | 2 | 8 | 16 | 10 |
| 16 | 52 | 0 | 42 | 80,8 % | 12 | 0 | 0 | 30 | 0 | 1 | 9 | 6 |
| 18 | 21 | 0 | 7 | 33,3 % | 7 | 0 | 0 | 0 | 0 | 0 | 14 | 14 |
| 19 | 1 | 0 | 1 | 100,0 % | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 20 | 1 | 0 | 1 | 100,0 % | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| **Total** | 1308 | 0 | 845 | 64,6 % | | | | | | 26 | 437 | 369 |

## Campos não confirmados nas fichas que cobrem DCI do PT

| Campo | Fichas | Quem resolve |
|---|---|---|
| Marcas por confirmar | 459 | Infomed ou base de dados do Infarmed (não automatizável: robots.txt) |
| Apresentações por confirmar | 456 | Infomed ou base de dados do Infarmed |
| Texto clínico em falta | 485 | tradutor Gemini (diário) a partir da FT/RCM guardada; revisão do RG |
| Tradução automática por rever | 3 | RG |
| Interações automáticas por rever | 0 | RG |
| Sem fonte registada | 3 | Claude/RG |
| Sem validação clínica | 469 | RG |

## DCI sem ficha, por motivo

| Motivo | N.º |
|---|---|
| nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador | 192 |
| existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo | 41 |
| nome parecido na CIMA: confirmar se é a mesma substância | 6 |
| medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado) | 9 |
| associação: falta ficha de algum componente com a mesma via | 103 |
| associação: nenhum componente tem ficha | 74 |
| associação: componentes com ficha mas de outra via | 12 |

<details><summary>Grupo 1 — 25 sem ficha</summary>

- 1.1.1.1 Benzilpenicilina benzatínica + benzilpenicilina potássica + benzilpenicilina procaínica — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 1.1.1.1 Benzilpenicilina potássica — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 1.1.1.1 Benzilpenicilina procaínica — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 1.1.1.4 Piperacilina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 1.1.2.1 Cefatrizina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 1.1.2.1 Cefradina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 1.1.2.2 Cefeprozil — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 1.1.2.2 Cefonicida — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 1.1.2.3 Cefetamet — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 1.1.2.3 Cefodizima sódica — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 1.1.7 Bacitracina + neomicina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 1.1.7 Netilmicina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 1.1.8 Telitromicina — medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)
- 1.1.10 Lomefloxacina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 1.1.10 Prulifloxacina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 1.1.11 Bacitracina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 1.1.12 Ácido para-aminossalicílico — medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)
- 1.3.1.1 Indinavir — medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)
- 1.3.1.1 Nelfinavir — medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)
- 1.3.1.3 Didanosina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 1.3.1.3 Estavudina — medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)
- 1.4.1 Flubendazol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 1.4.1 Piperazina — nome parecido na CIMA: confirmar se é a mesma substância
- 1.4.2 Artesunato + mefloquina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 1.4.2 Halofantrina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 2 — 47 sem ficha</summary>

- 2.2 Articaína + adrenalina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.4 Brometo de distigmina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.5.1 Tri-hexifenidilo — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.5.2 Mesilato de di-hidroergocriptina — nome parecido na CIMA: confirmar se é a mesma substância
- 2.5.2 Piribedil — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.6 Valproato semisódico — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.7 Doxilamina + dicloverina + piridoxina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.7 Tropissetrom — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.1 Cetazolam — nome parecido na CIMA: confirmar se é a mesma substância
- 2.9.1 Clorodiazepóxido — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.1 Cloxazolam — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.1 Estazolam — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.1 Halazepam — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.1 Loflazepato de etilo — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.1 Mexazolam — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.1 Oxazepam — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.1 Prazepam — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.1 Temazepam — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.1 Buspirona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.2 Ciamemazina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.2 Flufenazina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.2 Flupentixol — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 2.9.2 Melperona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.2 Zotepina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.3 Amitriptilina + perfenazina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.9.3 Dosulepina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.3 Pirlindol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.9.3 Milnaciprano — medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)
- 2.9.3 Oxitriptano — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.10 Ácido acetilsalicílico + ácido — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.10 Ácido acetilsalicílico + cafeína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.10 Ácido acetilsalicílico + codeína + cafeína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.10 Clorofeniramina + paracetamol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.10 Flupirtina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.10 Paracetamol + bromofeniramina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.10 Paracetamol + clorofenamina + fenilefrina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.10 Paracetamol + mepiramina + cafeína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.11 Oxitriptano — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.11 Ergotamina + paracetamol + beladona (alcalóides) + cafeína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.11 Mesilato de di-hidroergotamina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.11 Paracetamol + codeína + buclizina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.13.1 Aceglumato de deanol + heptaminol — associação: nenhum componente tem ficha **(Infomed)**
- 2.13.1 Deanol + ácido ascórbico + para-aminobenzoato de magnésio — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 2.13.1 Deanol + glicerofosfato de magnésio + hesperidina — associação: nenhum componente tem ficha **(Infomed)**
- 2.13.1 Deanol + gluco-heptonato de cálcio + lisina — associação: nenhum componente tem ficha **(Infomed)**
- 2.13.1 Hidrolisado cerebral de porco — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 2.13.1 Piritinol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 3 — 30 sem ficha</summary>

- 3.1.2 Ubidecarenona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.3 Etilefrina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.4.1.1 Metolazona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.4.1.6 Hidroclorotiazida + triamtereno — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 3.4.2 Aliscireno + hidroclorotiazida — associação: componentes com ficha mas de outra via
- 3.4.2.2 Amlodipina + olmesartan — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 3.4.3 Amlodipina + olmesartan — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 3.4.3 Isradipina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.4.3 Nilvadipina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.4.4.2.1 Acebutolol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.4.4.2.2 Tertatolol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.4.4.3 Rilmenidina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.5.1 Nicorandilo — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.5.2 Codergocrina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.5.2 Naftidrofurilo — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 3.6 Aminaftona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.6 Bioflavonóides — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.6 Centela — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.6 Cromocarbo dietilamina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.6 Escina + salicilato de dietilamina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 3.6 Hesperidina + ruscus — associação: nenhum componente tem ficha **(Infomed)**
- 3.6 Oxerrutinas — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.6 Troxerrutina + “heparinóide” — associação: nenhum componente tem ficha **(Infomed)**
- 3.6 Vaccinium myrtillus — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.7 Ciprofibrato — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.7 Etofibrato — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.7 Ácido nicotínico — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 3.7 Ácido nicotínico + laropiprant — associação: nenhum componente tem ficha **(Infomed)**
- 3.7 Ésteres etílicos 90 do ácido — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 3.7 Multivitaminas + ácido — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 4 — 23 sem ficha</summary>

- 4.1.1 Ácido fólico + complexo — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 4.1.1 Ácido fólico + ferro — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 4.1.1 Complexo hidróxido — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.1.1 Gluconato ferroso — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.1.2 Cianocobalamina + sais minerais — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 4.1.2 Cobamamida — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 4.1.2 Folinato de cálcio — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 4.1.2 Levofolinato de cálcio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.1.2 Vitaminas do complexo b + folinato de cálcio — associação: nenhum componente tem ficha **(Infomed)**
- 4.1.3 Nandrolona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.2 Molgramostim — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.3.1.1 Parnaparina sódica — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.3.1.1 Reviparina sódica — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.3.1.3 "heparinóide" — nome parecido na CIMA: confirmar se é a mesma substância
- 4.3.1.3 Mesoglicano sódico — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.3.1.3 Polisulfato sódico de pentosano — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.3.1.4 Indobufeno — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.3.2 Estreptoquinase — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 4.3.2 Uroquinase — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.4.1 Ácido aminocapróico — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.4.1 Aprotinina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 4.4.2 Factor viii da coagulação humana — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 4.4.2 Hemocoagulase — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 5 — 20 sem ficha</summary>

- 5.1.1 Ambroxol + clenbuterol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 5.1.1 Brometo de ipratrópio + fenoterol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 5.1.1 Procaterol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 5.1.2 Brometo de ipratrópio + fenoterol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 5.1.3.2 Zafirlucaste — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 5.1.4 Diprofilina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 5.1.5 Ácido cromoglícico — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 5.2.1 Butamirato — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 5.2.1 Codeína + feniltoloxamina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 5.2.1 Dextrometorfano + efedrina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 5.2.1 Difenidramina + levomentol — associação: nenhum componente tem ficha **(Infomed)**
- 5.2.1 Dropropizina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 5.2.1 Oxolamina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 5.2.2 Ambroxol + clenbuterol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 5.2.2 Bromexina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 5.2.2 Fenspirida — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 5.2.3 Cânfora + eucaliptol — associação: nenhum componente tem ficha **(Infomed)**
- 5.2.3 Cânfora + eucaliptol + mentol — associação: nenhum componente tem ficha **(Infomed)**
- 5.2.3 Erisimo officinalis — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 5.2.3 Óleo essencial de eucalipto + cânfora + mentol + óleo — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 6 — 74 sem ficha</summary>

- 6.1.1 Álcool diclorobenzílico + amilmetacresol — associação: nenhum componente tem ficha **(Infomed)**
- 6.1.1 Benzidamina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.1.1 Benzidamina + benzocaína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.1.1 Benzocaína + cloreto de cetilpiridínio — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.1.1 Benzocaína + cloreto de dequalínio — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.1.1 Brometo de domifeno — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.1.1 Cloreto de cetilpiridínio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.1.1 Cloreto de dequalínio + benzocaína + tripsina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.1.1 Cloreto de dequalínio + cinchocaína — associação: nenhum componente tem ficha **(Infomed)**
- 6.1.1 Cloreto de zinco — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.1.1 Cloreto de zinco + mentol + salicilato de metilo — associação: nenhum componente tem ficha **(Infomed)**
- 6.1.1 Cloro-hexidina + clorobutanol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.1.1 Dectaflúor + fluoreto de sódio + olaflúor — associação: nenhum componente tem ficha **(Infomed)**
- 6.1.1 Fluoreto de sódio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.1.1 Fluoreto de sódio + fluorofosfato de sódio — associação: nenhum componente tem ficha **(Infomed)**
- 6.1.1 Fusafungina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.1.1 Hexetidina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 6.1.1 Iodeto de tibezónio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.1.1 Salicilato de colina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.1.1 Tetracaína + cloro-hexidina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.1.1 Tirotricina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 6.1.1 Tirotricina + benzocaína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.1.1 Tirotricina + cloreto de cetilpiridínio + oxibuprocaína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.2.1 Carbonato de cálcio + carbonato de magnésio — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.2.1 Carbonato de di-hidróxido — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.2.1 Carbonato de di-hidróxido de alumínio e sódio + dimeticone — associação: nenhum componente tem ficha **(Infomed)**
- 6.2.1 Fosfato de alumínio — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 6.2.1 Hidróxido de alumínio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.2.1 Hidróxido de alumínio + hidróxido de magnésio + dimeticone — associação: nenhum componente tem ficha **(Infomed)**
- 6.2.1 Hidróxido de magnésio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.2.2.2 Cimetidina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.2.2.5 Alginato de sódio + bicarbonato de sódio + carbonato de cálcio — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.3.1 Cisaprida — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.3.2.1.2 Ácido cítrico + óxido de magnésio + picossulfato de sódio — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.3.2.1.2 Beladona + fenolftaleína e — associação: nenhum componente tem ficha **(Infomed)**
- 6.3.2.1.2 Bisacodilo + sene — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.3.2.1.2 Cascara + sene e outras — associação: nenhum componente tem ficha **(Infomed)**
- 6.3.2.1.2 Citrato de sódio + laurilsulfoacetato de sódio — associação: nenhum componente tem ficha **(Infomed)**
- 6.3.2.1.2 Docusato de sódio + sorbitol — associação: nenhum componente tem ficha **(Infomed)**
- 6.3.2.1.2 Gelatina + glicerol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.3.2.1.2 Maçã reineta + manitol + sene — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.3.2.1.2 Sene — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.3.2.1.2 Senosido a + senosido b — associação: nenhum componente tem ficha **(Infomed)**
- 6.3.2.1.3 Bassorina + amieiro negro — associação: nenhum componente tem ficha **(Infomed)**
- 6.3.2.1.3 Cassia angustifolia (fruto) + ispagula (mucilagem) + plantago ovata (sementes) — associação: nenhum componente tem ficha **(Infomed)**
- 6.3.2.1.3 Ispagula (tegumento) + ispagula (semente) — associação: nenhum componente tem ficha **(Infomed)**
- 6.3.2.1.3 Plantago afra — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.3.2.1.4 Fosfato dissódico + fosfato — associação: nenhum componente tem ficha **(Infomed)**
- 6.3.2.2.1 Óleo essencial de hortelã — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.3.2.2.3 Pancreatina + dimeticone — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.4 Brometo de pinavério — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.4 Clorodiazepóxido + brometo — associação: nenhum componente tem ficha **(Infomed)**
- 6.4 Propinoxato — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.4 Tiropramida — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.6 Amilase + bromoprida + lipase + pepsina + simeticone — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.6 Lactobacillus casei — nome parecido na CIMA: confirmar se é a mesma substância
- 6.6 Pancreatina + dimeticone — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.6 Tilactase — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.7 Acetonido de fluocinolona + lidocaína + subgalhato de bismuto — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.7 Células vivas de levedura + óleo de fígado de tubarão — associação: nenhum componente tem ficha **(Infomed)**
- 6.7 Cinchocaína — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.7 Dobesilato de cálcio + lidocaína — associação: componentes com ficha mas de outra via
- 6.7 Fluocortolona + lidocaína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.7 Hidrocortisona + fenilefrina + lidocaína + tetracaína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.7 Óxido de zinco + dióxido de titânio + tetracaína — associação: nenhum componente tem ficha **(Infomed)**
- 6.7 Policresaleno + cinchocaína — associação: nenhum componente tem ficha **(Infomed)**
- 6.7 Prednisolona + cinchocaína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.7 Prednisolona + “heparinóide” — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.7 Tribenosido + lidocaína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 6.9.1 Ácido dimecrótico — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.9.1 Galium molugo — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 6.9.1 Glucoronamida + ácido — associação: nenhum componente tem ficha **(Infomed)**
- 6.9.1 Silimarina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 6.9.1 Trepibutona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 7 — 16 sem ficha</summary>

- 7.1.2 Cloreto de dequalínio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 7.1.2 Econazol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 7.1.2 Isoconazol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 7.1.2 Nifuratel + nistatina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 7.1.3 Bacillus doederlein — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 7.1.3 Benzidamina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 7.1.3 Cloroquinaldol + promestrieno — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 7.1.3 Estriol + lactobacillus — associação: nenhum componente tem ficha **(Infomed)**
- 7.1.3 Policresuleno — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 7.2.3 Isoxsuprina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 7.4.1 Ácido cítrico + citrato de potássio + citrato de sódio — associação: nenhum componente tem ficha **(Infomed)**
- 7.4.2.1 Mepartricina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 7.4.2.1 Pygeum africanum + sabal serulata — associação: nenhum componente tem ficha **(Infomed)**
- 7.4.2.2 Cloreto de tróspio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 7.4.3 Alprostadilo — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 7.4.3 Ioimbina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 8 — 13 sem ficha</summary>

- 8.1.1 Prolactina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 8.4.1.2 Insulina humana + insulina — associação: nenhum componente tem ficha **(Infomed)**
- 8.5.1.1 Ciproterona + valerato de estradiol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 8.5.1.1 Dienogest + valerato de estradiol — associação: nenhum componente tem ficha **(Infomed)**
- 8.5.1.1 Estradiol + gestodeno — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 8.5.1.1 Medroxiprogesterona + valerato de estradiol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 8.5.1.1 Norgestrel + valerato de estradiol — associação: nenhum componente tem ficha **(Infomed)**
- 8.5.1.2 Cloromadinona + etinilestradiol — associação: nenhum componente tem ficha **(Infomed)**
- 8.5.1.2 Dienogest + valerato de estradiol — associação: nenhum componente tem ficha **(Infomed)**
- 8.5.1.2 Etinilestradiol + etonogestrel — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 8.5.1.3 Nomegestrol — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 8.5.1.3 Promegestona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 8.5.2 Nandrolona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 9 — 33 sem ficha</summary>

- 9.1.1 Ácido mefenâmico — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.1 Etofenamato — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.2 Bendazac — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.1.5 Acemetacina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.1.5 Etodolac — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.1.5 Proglumetacina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.1.10 Ácido flufenâmico + ácido — associação: nenhum componente tem ficha **(Infomed)**
- 9.1.10 Ácido flufenâmico + “heparinóide” — associação: nenhum componente tem ficha **(Infomed)**
- 9.1.10 Ácido salicílico + “heparinóide” — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 9.1.10 Ácido salicílico + mentol + nicotinato de benzilo — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 9.1.10 Ácido salicílico + salicilato de metilo + capsaícina + mentol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 9.1.10 Benzidamina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.1.10 Capsaícina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.10 Etofenamato — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.10 Heparina sódica + salicilato — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 9.1.10 Nicoboxil + nonivamida — associação: nenhum componente tem ficha **(Infomed)**
- 9.1.10 Picetoprofeno — medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)
- 9.1.10 Proglumetacina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.1.10 Salicilato de dietilamina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.10 Salicilato de dietilamina + mirtecaína — associação: nenhum componente tem ficha **(Infomed)**
- 9.1.10 Salicilato de glicol + mentol — associação: nenhum componente tem ficha **(Infomed)**
- 9.1.10 Salicilato de metilo — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.1.10 Salicilato de metilo + mentol — associação: nenhum componente tem ficha **(Infomed)**
- 9.1.10 Symphytum officinale — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.2 Aurotiomalato de sódio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.4 Ácido hialurónico — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.4 Condroitina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.5 Amilase — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 9.5 Bromelaína — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.5 Quimotripsina + tripsina — associação: nenhum componente tem ficha **(Infomed)**
- 9.5 Serrapeptase — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 9.6.3 Carbonato de cólcio + colecalciferol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 9.6.4 Ranelato de estrôncio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 10 — 6 sem ficha</summary>

- 10.1.1 Clorofenoxamina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 10.1.1 Di-hexazina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 10.1.1 Difenidramina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 10.1.1 Mequitazina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 10.1.1 Oxatomida — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 10.1.1 Pseudoefedrina + triprolidina — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 11 — 27 sem ficha</summary>

- 11.1.1.2 Aminoácidos — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 11.1.1.2 Levocarnitina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 11.3.1.1 Alfatocoferol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 11.3.1.2 Cocarboxilase — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 11.3.1.2 Fitina + glutamina + tiamina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 11.3.1.2 Pangamato de cálcio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 11.3.1.3 Alfatocoferol + piridoxina + retinol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 11.3.1.3 Cobamamida + cocarboxilase + piridoxina + riboflavina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 11.3.1.3 Multivitaminas — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 11.3.1.3 Vitaminas do complexo b — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 11.3.1.3 Vitaminas do complexo b + ácido — associação: nenhum componente tem ficha **(Infomed)**
- 11.3.1.3 Vitaminas do complexo b + biotina — associação: nenhum componente tem ficha **(Infomed)**
- 11.3.1.3 Vitaminas do complexo b + glutamina — associação: nenhum componente tem ficha **(Infomed)**
- 11.3.2.1.1 Acetato de cálcio + carbonato — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 11.3.2.1.1 Carbonato de cálcio + lactogluconato de cálcio — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 11.3.2.1.1 Fosfato tricálcico + colecalciferol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 11.3.2.1.1 Gluconato de cálcio + hidrogenofosfato de cálcio + colecalciferol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 11.3.2.1.1 Hidrogenofosfato de cálcio + colecalciferol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 11.3.2.1.2 Acetato de cálcio + carbonato — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 11.3.2.1.2 Aspartato de magnésio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 11.3.2.1.2 Aspartato de magnésio + aspartato de potássio — associação: nenhum componente tem ficha **(Infomed)**
- 11.3.2.1.2 Cloreto de magnésio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 11.3.2.2 Fluoreto de sódio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 11.3.2.4 Bicarbonato de sódio + cloreto — associação: componentes com ficha mas de outra via
- 11.3.2.4 Electrólitos + glucose — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 11.3.3 Multivitaminas + sais minerais — associação: nenhum componente tem ficha **(Infomed)**
- 11.3.3 Vitaminas do complexo b + cálcio — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 12 — 4 sem ficha</summary>

- 12.2.3 Cloreto de magnésio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 12.2.8 Electrólitos — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 12.2.8 Electrólitos + glucose — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 12.7.2 Polistireno sulfonato de sódio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 13 — 70 sem ficha</summary>

- 13.1.1 Álcool isopropílico + álcool — associação: nenhum componente tem ficha **(Infomed)**
- 13.1.1 Cetrimida — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.1.1 Cloreto de benzalcónio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.1.2 Bacitracina + neomicina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.1.2 Bacitracina + polimixina b — associação: nenhum componente tem ficha **(Infomed)**
- 13.1.2 Bacitracina + retinol — associação: nenhum componente tem ficha **(Infomed)**
- 13.1.2 Clioquinol + ácido salicílico — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.1.2 Retapamulina — medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)
- 13.1.2 Sulfadiazina prata — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.1.3 Econazol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.1.3 Omoconazol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.1.3 Piritiona zinco — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 13.1.3 Sulfureto de selénio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.1.3 Tolnaftato — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 13.1.4 Tromantadina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.1.5 Benzoato de benzilo — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.1.5 Crotamiton — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.1.5 Fenotrina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.2.1 Ácido láctico + lecitina de soja — associação: nenhum componente tem ficha **(Infomed)**
- 13.2.1 Ácido salicílico + salicilato — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.2.1 Ictiol + óleo de soja — associação: nenhum componente tem ficha **(Infomed)**
- 13.2.1 Óleo de soja — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.2.1 Óxido de zinco + ácido bórico — associação: nenhum componente tem ficha **(Infomed)**
- 13.2.1 Óxido de zinco + amido — associação: nenhum componente tem ficha **(Infomed)**
- 13.2.1 Ureia + ácido láctico — associação: nenhum componente tem ficha **(Infomed)**
- 13.2.3 Ácido bórico + ácido salicílico + óxido de zinco e outras — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.3.1 Alcatrão mineral — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.3.1 Ditranol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.3.1 Triamcinolona + ácido — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.3.2 Acitretina — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 13.4.2.1 Clindamicina + peróxido de benzoílo — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.4.2.1 Eritromicina + acetato de zinco — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.4.2.1 Eritromicina + isotretinoína — associação: componentes com ficha mas de outra via
- 13.4.2.1 Peróxido de benzoílo — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.5 Acetonido de fluocinolona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.5 Butirato de hidrocortisona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.5 Desonida — nome parecido na CIMA: confirmar se é a mesma substância
- 13.5 Dexametasona + clorofenamina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.5 Difluocortolona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.5 Probutato de hidrocortisona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.6 Acetonido de fluocinolona + neomicina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.6 Betametasona + clioquinol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.6 Betametasona + gentamicina — associação: componentes com ficha mas de outra via
- 13.6 Desonida + neomicina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.6 Dexametasona + clioquinol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.6 Dexametasona + clotrimazol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.6 Dexametasona + neomicina — associação: componentes com ficha mas de outra via
- 13.6 Difluocortolona + cloroquinaldol — associação: nenhum componente tem ficha **(Infomed)**
- 13.6 Difluocortolona + isoconazol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.6 Econazol + triamcinolona — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.6 Hidrocortisona + ácido — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.6 Hidrocortisona + natamicina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.7 Benzocaína + foliculina + retinol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.7 Centela — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.7 Dexpantenol — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 13.7 Dexpantenol + cloro-hexidina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.7 Fenoxietanol + triticum — associação: nenhum componente tem ficha **(Infomed)**
- 13.7 Óxido de zinco — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.7 Óxido de zinco + óleo — associação: nenhum componente tem ficha **(Infomed)**
- 13.7 Óxido de zinco + talco — associação: nenhum componente tem ficha **(Infomed)**
- 13.7 Retinol + colecalciferol — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.8 Hidroquinona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.8.1 Colagenase — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.8.2 Clorofenoxamina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 13.8.2 Lidocaína + prilocaína — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.8.2 Difenidramina + calamina + cânfora — associação: nenhum componente tem ficha **(Infomed)**
- 13.8.3 Ácido salicílico + ácido — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.8.3 Ácido salicílico + fluorouracilo — associação: componentes com ficha mas de outra via
- 13.8.6 Cistina + piridoxina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 13.8.6 Cistina + retinol — associação: nenhum componente tem ficha **(Infomed)**

</details>

<details><summary>Grupo 14 — 10 sem ficha</summary>

- 14.1.1 Cânfora + mentol — associação: nenhum componente tem ficha **(Infomed)**
- 14.1.1 Dimetindeno + fenilefrina — associação: componentes com ficha mas de outra via
- 14.1.1 Lisozima + tonzilamina + isobenzidrina — associação: nenhum componente tem ficha **(Infomed)**
- 14.1.1 Óleo essencial de tomilho + tintura de benjoim + tintura — associação: nenhum componente tem ficha **(Infomed)**
- 14.1.2 Furoato de fluticasona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 14.1.4 Ácido cromoglícico — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 14.2 Acetonido de fluocinolona + neomicina + polimixina b — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 14.2 Clorobutanol + para- — associação: nenhum componente tem ficha **(Infomed)**
- 14.2 Dexametasona + neomicina — associação: componentes com ficha mas de outra via
- 14.2 Dexametasona + neomicina + polimixina b — associação: falta ficha de algum componente com a mesma via **(Infomed)**

</details>

<details><summary>Grupo 15 — 16 sem ficha</summary>

- 15.1.1 Dexametasona + framicetina — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 15.1.1 Dexametasona + neomicina — associação: componentes com ficha mas de outra via
- 15.1.1 Fluorometolona + neomicina — associação: componentes com ficha mas de outra via
- 15.1.1 Neomicina + polimixina b — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 15.1.1 Prednisolona + neomicina — associação: componentes com ficha mas de outra via
- 15.1.1 Prednisolona + neomicina + polimixina b — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 15.1.1 Prednisolona + neomicina + sulfacetamida — associação: falta ficha de algum componente com a mesma via **(Infomed)**
- 15.2.1 Rimexolona — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 15.2.2 Bendazac — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 15.2.2 Cetorolac — medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)
- 15.2.3 Ácido cromoglícico — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 15.4.3 Levobunolol — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 15.6.1 Álcool polivinílico — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 15.6.3 Água de hamamelis — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 15.6.3 Pirenoxina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 15.6.3 Retinol — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo

</details>

<details><summary>Grupo 16 — 9 sem ficha</summary>

- 16.1.3 Tegafur + uramustina — associação: nenhum componente tem ficha **(Infomed)**
- 16.1.5 Teniposido — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 16.2.1.3 Buserrelina — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 16.2.2.2 Nilutamida — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 16.3 Glicofosfopeptical — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 16.3 Interferão alfa-2b — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 16.3 Peginterferão alfa-2a — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 16.3 Folinato de cálcio — existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo
- 16.3 Levofolinato de cálcio — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

<details><summary>Grupo 18 — 14 sem ficha</summary>

- 18.1 Vacina adsorvida pneumocócica — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina contra a difteria, — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina contra o haemophilus — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina contra o meningococo — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina contra o papilomavírus — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina inactivada contra a — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina inactivada contra a raiva — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina pneumocócica poliosídica — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina viva contra o rotavírus — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.1 Vacina viva contra o sarampo — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.2 Lisado de colibacilos — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.2 Lisado de escherichia coli — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.2 Lisados polibacterianos — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**
- 18.3 Imunoglobulina humana contra — nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador **(Infomed)**

</details>

## Com ficha só noutro grupo (26)

Pode ser arrumação ou formulação diferente (por exemplo, a forma tópica de um fármaco sistémico): não conta como coberta.

<details><summary>Lista</summary>

- 1.1.11 Ácido fusídico → `acido-fusidico-topico`
- 1.2 Cetoconazol → `cetoconazol-topico`
- 2.9.3 Hipericão → `hipericao`
- 5.1.5 Cetotifeno → `cetotifeno-oftalmico`
- 6.1.1 Cloro-hexidina → `clorohexidina`
- 6.1.1 Diclofenac → `diclofenac`
- 6.1.1 Iodopovidona → `iodopovidona`
- 7.1.2 Iodopovidona → `iodopovidona`
- 7.1.2 Tioconazol → `tioconazol-g13`
- 10.1.1 Dimetindeno → `dimetindeno-g13`
- 10.1.1 Prometazina → `prometazina-g13`
- 13.4.2.2 Ciproterona + etinilestradiol → `ciproterona-etinilestradiol`
- 13.5 Dexametasona → `dexametasona`
- 13.8.2 Clemastina → `clemastina`
- 14.1.4 Cetotifeno → `cetotifeno-oftalmico`
- 14.2 Dexametasona → `dexametasona`
- 14.2 Ofloxacina → `ofloxacina`
- 15.1.1 Levofloxacina → `levofloxacina`
- 15.1.2 Clotrimazol → `clotrimazol-vaginal`
- 15.2.2 Flurbiprofeno → `flurbiprofeno`
- 15.2.2 Indometacina → `indometacina`
- 15.2.3 Oximetazolina → `oximetazolina`
- 15.4.2 Clonidina → `clonidina`
- 15.4.5 Acetazolamida → `acetazolamida`
- 15.6.1 Acetilcisteína → `acetilcisteina`
- 16.3 Desferroxamina → `desferroxamina`

</details>

