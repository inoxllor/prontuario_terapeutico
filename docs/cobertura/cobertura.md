# Cobertura das DCI do Prontuário — 2026-12-31

Gerado por `scripts/cobertura.mjs` (workflow `reconciliacao-integral.yml`). **Cobertura não é validação clínica**: uma DCI está coberta quando tem ficha, mesmo que seja um rascunho; o estado de cada ficha conta-se à parte.

## Medicamentos comercializados em Portugal

- Substâncias e associações com medicamento comercializado (Infomed, 2026-12-31): **1657**.
- Com ficha: **1651 (99,6 %)**; com indicações e posologia preenchidas: 1651 (99,6 %).
- Sem ficha: **6** (4 substâncias e 2 associações), listadas no fim.

Esta é a medida principal (D52). A correspondência é por nome e conservadora: uma ficha com um nome muito diferente do Infomed pode aparecer como em falta (corrige-se em `docs/cobertura/nomes-infomed.json`). Inclui meios de diagnóstico, gases medicinais e soluções.

| Grupo do Infomed | Substâncias | Com ficha | % | Com indicações e posologia | Sem ficha |
|---|---|---|---|---|---|
| 1. Medicamentos anti-infeciosos | 144 | 143 | 99,3 % | 143 | 1 |
| 2. Sistema nervoso central | 260 | 257 | 98,8 % | 257 | 3 |
| 3. Aparelho cardiovascular | 182 | 182 | 100,0 % | 182 | 0 |
| 4. Sangue | 91 | 91 | 100,0 % | 91 | 0 |
| 5. Aparelho respiratório | 67 | 67 | 100,0 % | 67 | 0 |
| 6. Aparelho digestivo | 90 | 90 | 100,0 % | 90 | 0 |
| 7. Aparelho geniturinário | 43 | 43 | 100,0 % | 43 | 0 |
| 8. Hormonas e medicamentos usados no tratamento das doenças endócrinas | 108 | 107 | 99,1 % | 107 | 1 |
| 9. Aparelho locomotor | 60 | 60 | 100,0 % | 60 | 0 |
| 10. Medicação antialérgica | 17 | 17 | 100,0 % | 17 | 0 |
| 11. Nutrição e metabolismo | 60 | 60 | 100,0 % | 60 | 0 |
| 12. Corretivos da volémia e das alterações electrolíticas | 19 | 19 | 100,0 % | 19 | 0 |
| 13. Medicamentos usados em afeções cutâneas | 72 | 72 | 100,0 % | 72 | 0 |
| 14. Medicamentos usados em afeções otorrinolaringológicas | 16 | 16 | 100,0 % | 16 | 0 |
| 15. Medicamentos usados em afeções oculares | 51 | 51 | 100,0 % | 51 | 0 |
| 16. Medicamentos antineoplásicos e imunomoduladores | 263 | 262 | 99,6 % | 262 | 1 |
| 17. Medicamentos usados no tratamento de intoxicações | 18 | 18 | 100,0 % | 18 | 0 |
| 18. Vacinas e imunoglobulinas | 38 | 38 | 100,0 % | 38 | 0 |
| 19. Meios de diagnóstico | 44 | 44 | 100,0 % | 44 | 0 |
| 20. Outros produtos | 14 | 14 | 100,0 % | 14 | 0 |

## Lista do Prontuário Terapêutico (Despacho 4742/2014)

Mede só a lista de 2014. Uma percentagem alta aqui não quer dizer que todos os medicamentos usados em Portugal têm ficha.

- DCI na classificação do PT (11.ª ed.): **1308**; excluídas com motivo: 151; **relevantes: 1157**.
- Com ficha no grupo: **1133 (97,9 %)**; com ficha só noutro grupo: 23; sem ficha: 1 (1 só resolúveis com o Infomed/RCM português).
- Fichas que cobrem DCI do PT: 1133; validadas: 415 (35,9 % das relevantes).

**Critério de DCI relevante:** todas as DCI da lista do PT, exceto as registadas em `docs/cobertura/excluidas.json` com motivo e, por decisão do RG de 17-12-2026, as que não têm ficha nem medicamento autorizado e comercializado em Portugal segundo o catálogo do Infomed (nem sozinhas nem em associação). Estas continuam listadas abaixo e voltam a contar se forem comercializadas. As DCI em vigor só noutras formas ou em associações levam ficha.

## Cobertura por grupo

| Grupo | DCI | Excluídas | Com ficha | % | Validadas | Redigidas | Tradução autom. | Rascunho | Assoc. por componentes | Só noutro grupo | Sem ficha | dos quais só Infomed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 124 | 15 | 105 | 96,3 % | 63 | 3 | 37 | 2 | 0 | 3 | 1 | 1 |
| 2 | 199 | 13 | 185 | 99,5 % | 75 | 0 | 107 | 3 | 0 | 1 | 0 | 0 |
| 3 | 141 | 10 | 131 | 100,0 % | 58 | 0 | 73 | 0 | 0 | 0 | 0 | 0 |
| 4 | 62 | 6 | 56 | 100,0 % | 23 | 0 | 30 | 2 | 1 | 0 | 0 | 0 |
| 5 | 51 | 7 | 43 | 97,7 % | 22 | 0 | 20 | 0 | 1 | 1 | 0 | 0 |
| 6 | 127 | 26 | 98 | 97,0 % | 25 | 0 | 72 | 0 | 1 | 3 | 0 | 0 |
| 7 | 50 | 5 | 44 | 97,8 % | 15 | 0 | 28 | 1 | 0 | 1 | 0 | 0 |
| 8 | 95 | 3 | 92 | 100,0 % | 31 | 0 | 60 | 1 | 0 | 0 | 0 | 0 |
| 9 | 80 | 14 | 65 | 98,5 % | 28 | 0 | 36 | 1 | 0 | 1 | 0 | 0 |
| 10 | 25 | 1 | 23 | 95,8 % | 10 | 0 | 13 | 0 | 0 | 1 | 0 | 0 |
| 11 | 40 | 10 | 29 | 96,7 % | 3 | 0 | 25 | 1 | 0 | 1 | 0 | 0 |
| 12 | 11 | 0 | 10 | 90,9 % | 5 | 0 | 5 | 0 | 0 | 1 | 0 | 0 |
| 13 | 125 | 26 | 97 | 98,0 % | 18 | 0 | 79 | 0 | 0 | 2 | 0 | 0 |
| 14 | 24 | 1 | 20 | 87,0 % | 4 | 0 | 16 | 0 | 0 | 3 | 0 | 0 |
| 15 | 79 | 9 | 67 | 95,7 % | 14 | 0 | 51 | 2 | 0 | 3 | 0 | 0 |
| 16 | 52 | 4 | 46 | 95,8 % | 12 | 0 | 31 | 3 | 0 | 2 | 0 | 0 |
| 18 | 21 | 1 | 20 | 100,0 % | 8 | 0 | 10 | 2 | 0 | 0 | 0 | 0 |
| 19 | 1 | 0 | 1 | 100,0 % | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 20 | 1 | 0 | 1 | 100,0 % | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| **Total** | 1308 | 151 | 1133 | 97,9 % | | | | | | 23 | 1 | 1 |

## Campos não confirmados nas fichas que cobrem DCI do PT

| Campo | Fichas | Quem resolve |
|---|---|---|
| Marcas por confirmar | 174 | sincronização semanal com o Infomed (`scripts/infomed/`, acesso autorizado pelo Infarmed); sem medicamento comercializado fica por confirmar |
| Apresentações por confirmar | 163 | sincronização semanal com o Infomed |
| Marcas/apresentações do Infomed por rever | 518 | RG (relatório `docs/infomed/sincronizacao.md`) |
| Texto clínico em falta | 31 | tradutor Gemini (diário) a partir da FT/RCM guardada; revisão do RG |
| Tradução automática por rever | 694 | RG |
| Interações automáticas por rever | 0 | RG |
| Sem fonte registada | 2 | Claude/RG |
| Sem validação clínica | 718 | RG |

## DCI sem ficha, por motivo

| Motivo | N.º |
|---|---|
| associação: falta ficha de algum componente com a mesma via | 1 |

<details><summary>Grupo 1 — 1 sem ficha</summary>

- 1.1.7 Bacitracina + neomicina — associação: falta ficha de algum componente com a mesma via **(Infomed)**

</details>

## Excluídas da contagem (151)

<details><summary>Grupo 1 — 15 excluídas</summary>

- 1.1.2.1 Cefatrizina — sem medicamento comercializado em Portugal (Infomed)
- 1.1.2.2 Cefonicida — sem medicamento comercializado em Portugal (Infomed)
- 1.1.2.3 Cefetamet — sem medicamento comercializado em Portugal (Infomed)
- 1.1.2.3 Cefodizima sódica — sem medicamento comercializado em Portugal (Infomed)
- 1.1.8 Telitromicina — sem medicamento comercializado em Portugal (Infomed)
- 1.1.10 Lomefloxacina — sem medicamento comercializado em Portugal (Infomed)
- 1.1.11 Bacitracina — Em Portugal só existe em associações: Dimicina (oral, 1.1.7) e pomadas com polimixina B ou com retinol (13.1.2, já com ficha). Excluída por decisão do RG de 29-12-2026.
- 1.1.12 Ácido para-aminossalicílico — sem medicamento comercializado em Portugal (Infomed)
- 1.3.1.1 Indinavir — sem medicamento comercializado em Portugal (Infomed)
- 1.3.1.1 Nelfinavir — sem medicamento comercializado em Portugal (Infomed)
- 1.3.1.3 Didanosina — sem medicamento comercializado em Portugal (Infomed)
- 1.3.1.3 Estavudina — sem medicamento comercializado em Portugal (Infomed)
- 1.4.1 Piperazina — sem medicamento comercializado em Portugal (Infomed)
- 1.4.2 Artesunato + mefloquina — sem medicamento comercializado em Portugal (Infomed)
- 1.4.2 Halofantrina — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 2 — 13 excluídas</summary>

- 2.4 Brometo de distigmina — sem medicamento comercializado em Portugal (Infomed)
- 2.5.2 Mesilato de di-hidroergocriptina — sem medicamento comercializado em Portugal (Infomed)
- 2.7 Tropissetrom — sem medicamento comercializado em Portugal (Infomed)
- 2.9.1 Halazepam — sem medicamento comercializado em Portugal (Infomed)
- 2.9.3 Amitriptilina + perfenazina — sem medicamento comercializado em Portugal (Infomed)
- 2.10 Flupirtina — sem medicamento comercializado em Portugal (Infomed)
- 2.10 Paracetamol + mepiramina + cafeína — sem medicamento comercializado em Portugal (Infomed)
- 2.11 Paracetamol + codeína + buclizina — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Aceglumato de deanol + heptaminol — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Deanol + ácido ascórbico + para-aminobenzoato de magnésio — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Deanol + glicerofosfato de magnésio + hesperidina — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Deanol + gluco-heptonato de cálcio + lisina — sem medicamento comercializado em Portugal (Infomed)
- 2.13.1 Piritinol — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 3 — 10 excluídas</summary>

- 3.4.2 Aliscireno + hidroclorotiazida — A AIM do Rasilez HCT, único medicamento da associação, foi retirada na União Europeia (EMA) e não há nenhum comercializado no Infomed. Excluída por decisão do RG de 31-12-2026.
- 3.4.3 Nilvadipina — sem medicamento comercializado em Portugal (Infomed)
- 3.4.4.2.2 Tertatolol — sem medicamento comercializado em Portugal (Infomed)
- 3.6 Cromocarbo dietilamina — sem medicamento comercializado em Portugal (Infomed)
- 3.6 Troxerrutina + “heparinóide” — sem medicamento comercializado em Portugal (Infomed)
- 3.7 Ciprofibrato — sem medicamento comercializado em Portugal (Infomed)
- 3.7 Etofibrato — sem medicamento comercializado em Portugal (Infomed)
- 3.7 Ácido nicotínico — sem medicamento comercializado em Portugal (Infomed)
- 3.7 Ácido nicotínico + laropiprant — sem medicamento comercializado em Portugal (Infomed)
- 3.7 Multivitaminas + ácido — Nome truncado; no Infomed só Multivitaminas + Ácido fólico injetável (Cernevit, Soluvit N; CFT 11.3.1.3), que não corresponde ao subgrupo 3.7. Excluída por decisão do RG de 18-12-2026.

</details>

<details><summary>Grupo 4 — 6 excluídas</summary>

- 4.1.2 Cianocobalamina + sais minerais — sem medicamento comercializado em Portugal (Infomed)
- 4.2 Molgramostim — sem medicamento comercializado em Portugal (Infomed)
- 4.3.1.1 Parnaparina sódica — sem medicamento comercializado em Portugal (Infomed)
- 4.3.1.1 Reviparina sódica — sem medicamento comercializado em Portugal (Infomed)
- 4.3.2 Estreptoquinase — sem medicamento comercializado em Portugal (Infomed)
- 4.4.2 Hemocoagulase — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 5 — 7 excluídas</summary>

- 5.1.1 Procaterol — sem medicamento comercializado em Portugal (Infomed)
- 5.1.3.2 Zafirlucaste — sem medicamento comercializado em Portugal (Infomed)
- 5.1.4 Diprofilina — sem medicamento comercializado em Portugal (Infomed)
- 5.2.1 Codeína + feniltoloxamina — sem medicamento comercializado em Portugal (Infomed)
- 5.2.1 Dextrometorfano + efedrina — sem medicamento comercializado em Portugal (Infomed)
- 5.2.2 Fenspirida — sem medicamento comercializado em Portugal (Infomed)
- 5.2.3 Erisimo officinalis — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 6 — 26 excluídas</summary>

- 6.1.1 Benzocaína + cloreto de cetilpiridínio — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Benzocaína + cloreto de dequalínio — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Brometo de domifeno — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Cloreto de dequalínio + benzocaína + tripsina — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Cloreto de dequalínio + cinchocaína — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Cloreto de zinco + mentol + salicilato de metilo — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Dectaflúor + fluoreto de sódio + olaflúor — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Fusafungina — sem medicamento comercializado em Portugal (Infomed)
- 6.1.1 Iodeto de tibezónio — sem medicamento comercializado em Portugal (Infomed)
- 6.2.1 Hidróxido de alumínio + hidróxido de magnésio + dimeticone — sem medicamento comercializado em Portugal (Infomed)
- 6.3.1 Cisaprida — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Bisacodilo + sene — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Cascara + sene e outras — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Docusato de sódio + sorbitol — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Gelatina + glicerol — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.2 Maçã reineta + manitol + sene — sem medicamento comercializado em Portugal (Infomed)
- 6.3.2.1.3 Bassorina + amieiro negro — sem medicamento comercializado em Portugal (Infomed)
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

<details><summary>Grupo 7 — 5 excluídas</summary>

- 7.1.3 Cloroquinaldol + promestrieno — sem medicamento comercializado em Portugal (Infomed)
- 7.1.3 Policresuleno — sem medicamento comercializado em Portugal (Infomed)
- 7.2.3 Isoxsuprina — sem medicamento comercializado em Portugal (Infomed)
- 7.4.2.1 Mepartricina — sem medicamento comercializado em Portugal (Infomed)
- 7.4.2.1 Pygeum africanum + sabal serulata — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 8 — 3 excluídas</summary>

- 8.1.1 Prolactina — sem medicamento comercializado em Portugal (Infomed)
- 8.5.1.1 Estradiol + gestodeno — sem medicamento comercializado em Portugal (Infomed)
- 8.5.1.3 Promegestona — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 9 — 14 excluídas</summary>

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

<details><summary>Grupo 10 — 1 excluídas</summary>

- 10.1.1 Oxatomida — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 11 — 10 excluídas</summary>

- 11.3.1.2 Cocarboxilase — sem medicamento comercializado em Portugal (Infomed)
- 11.3.1.2 Fitina + glutamina + tiamina — sem medicamento comercializado em Portugal (Infomed)
- 11.3.1.2 Pangamato de cálcio — sem medicamento comercializado em Portugal (Infomed)
- 11.3.1.3 Alfatocoferol + piridoxina + retinol — sem medicamento comercializado em Portugal (Infomed)
- 11.3.1.3 Cobamamida + cocarboxilase + piridoxina + riboflavina — sem medicamento comercializado em Portugal (Infomed)
- 11.3.1.3 Vitaminas do complexo b + glutamina — sem medicamento comercializado em Portugal (Infomed)
- 11.3.2.1.1 Fosfato tricálcico + colecalciferol — sem medicamento comercializado em Portugal (Infomed)
- 11.3.2.1.1 Gluconato de cálcio + hidrogenofosfato de cálcio + colecalciferol — sem medicamento comercializado em Portugal (Infomed)
- 11.3.2.1.1 Hidrogenofosfato de cálcio + colecalciferol — sem medicamento comercializado em Portugal (Infomed)
- 11.3.3 Multivitaminas + sais minerais — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 13 — 26 excluídas</summary>

- 13.1.1 Cloreto de benzalcónio — sem medicamento comercializado em Portugal (Infomed)
- 13.1.2 Bacitracina + neomicina — No Infomed só há a Dimicina, em comprimidos (1.1.7); nenhum medicamento para a pele comercializado. Excluída por decisão do RG de 29-12-2026.
- 13.1.2 Clioquinol + ácido salicílico — sem medicamento comercializado em Portugal (Infomed)
- 13.1.2 Retapamulina — sem medicamento comercializado em Portugal (Infomed)
- 13.1.3 Omoconazol — sem medicamento comercializado em Portugal (Infomed)
- 13.1.3 Tolnaftato — sem medicamento comercializado em Portugal (Infomed)
- 13.1.4 Tromantadina — sem medicamento comercializado em Portugal (Infomed)
- 13.1.5 Fenotrina — sem medicamento comercializado em Portugal (Infomed)
- 13.2.1 Ácido láctico + lecitina de soja — sem medicamento comercializado em Portugal (Infomed)
- 13.2.1 Ácido salicílico + salicilato — Nome truncado; no Infomed só Ácido salicílico + Salicilato de metilo + Capsaícina + Mentol (Bálsamo Analgésico Sanitas, 9.1.10, já com ficha), que não é queratolítico. Excluída por decisão do RG de 18-12-2026.
- 13.2.1 Ictiol + óleo de soja — sem medicamento comercializado em Portugal (Infomed)
- 13.2.1 Óxido de zinco + ácido bórico — sem medicamento comercializado em Portugal (Infomed)
- 13.2.1 Ureia + ácido láctico — sem medicamento comercializado em Portugal (Infomed)
- 13.2.3 Ácido bórico + ácido salicílico + óxido de zinco e outras — sem medicamento comercializado em Portugal (Infomed)
- 13.3.1 Ditranol — sem medicamento comercializado em Portugal (Infomed)
- 13.4.2.1 Eritromicina + isotretinoína — sem medicamento comercializado em Portugal (Infomed)
- 13.5 Probutato de hidrocortisona — sem medicamento comercializado em Portugal (Infomed)
- 13.6 Betametasona + clioquinol — sem medicamento comercializado em Portugal (Infomed)
- 13.6 Difluocortolona + cloroquinaldol — sem medicamento comercializado em Portugal (Infomed)
- 13.6 Hidrocortisona + natamicina — sem medicamento comercializado em Portugal (Infomed)
- 13.7 Benzocaína + foliculina + retinol — sem medicamento comercializado em Portugal (Infomed)
- 13.7 Fenoxietanol + triticum — sem medicamento comercializado em Portugal (Infomed)
- 13.7 Óxido de zinco + óleo — sem medicamento comercializado em Portugal (Infomed)
- 13.7 Retinol + colecalciferol — No Infomed só dentro de Vitaminas do complexo B + Ácido ascórbico + Colecalciferol + Retinol (Dagravit 8, oral; ficha no 11.3.1.3). Excluída por decisão do RG de 18-12-2026.
- 13.8.2 Difenidramina + calamina + cânfora — sem medicamento comercializado em Portugal (Infomed)
- 13.8.6 Cistina + retinol — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 14 — 1 excluídas</summary>

- 14.1.1 Lisozima + tonzilamina + isobenzidrina — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 15 — 9 excluídas</summary>

- 15.1.1 Fluorometolona + neomicina — sem medicamento comercializado em Portugal (Infomed)
- 15.1.1 Neomicina + polimixina b — No Infomed só com fluocinolona em gotas auriculares (Oto-Synalar N, 14.2); sem forma oftálmica. Excluída por decisão do RG de 18-12-2026.
- 15.1.1 Prednisolona + neomicina + polimixina b — sem medicamento comercializado em Portugal (Infomed)
- 15.2.1 Rimexolona — sem medicamento comercializado em Portugal (Infomed)
- 15.2.2 Bendazac — sem medicamento comercializado em Portugal (Infomed)
- 15.4.3 Levobunolol — sem medicamento comercializado em Portugal (Infomed)
- 15.6.1 Álcool polivinílico — sem medicamento comercializado em Portugal (Infomed)
- 15.6.3 Água de hamamelis — sem medicamento comercializado em Portugal (Infomed)
- 15.6.3 Pirenoxina — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 16 — 4 excluídas</summary>

- 16.1.3 Tegafur + uramustina — sem medicamento comercializado em Portugal (Infomed)
- 16.1.5 Teniposido — sem medicamento comercializado em Portugal (Infomed)
- 16.3 Glicofosfopeptical — sem medicamento comercializado em Portugal (Infomed)
- 16.3 Interferão alfa-2b — sem medicamento comercializado em Portugal (Infomed)

</details>

<details><summary>Grupo 18 — 1 excluídas</summary>

- 18.1 Vacina viva contra o sarampo — sem medicamento comercializado em Portugal (Infomed)

</details>

## Comercializados em Portugal sem ficha (6)

Por subgrupo do Infomed; entre parênteses, o número de medicamentos.

<details><summary>1. Medicamentos anti-infeciosos — 1</summary>

- 1.1.7 Bacitracina + Neomicina (1)

</details>

<details><summary>2. Sistema nervoso central — 3</summary>

- 2.6 Canabidiol (CBD) (1)
- 2.10 Delta-9-tetrahidrocanabinol (THC) + Canabidiol (CBD), flor de Cannabis sativa (3)
- 2.13 Delta 9-tetrahidrocanabinol (THC) (1)

</details>

<details><summary>8. Hormonas e medicamentos usados no tratamento das doenças endócrinas — 1</summary>

- 8.3 Ésteres de ácidos gordos iodados (1)

</details>

<details><summary>16. Medicamentos antineoplásicos e imunomoduladores — 1</summary>

- 16.1.9 Crisantaspase (1)

</details>

## Com ficha só noutro grupo (23)

Pode ser arrumação ou formulação diferente (por exemplo, a forma tópica de um fármaco sistémico): não conta como coberta.

<details><summary>Lista</summary>

- 1.1.7 Netilmicina → `netilmicina-oftalmica`
- 1.1.11 Ácido fusídico → `acido-fusidico-topico`
- 1.2 Cetoconazol → `cetoconazol-cushing`
- 2.9.3 Hipericão → `hipericao`
- 5.1.5 Ácido cromoglícico → `acido-cromoglicico-g15`
- 6.1.1 Cloro-hexidina → `clorohexidina`
- 6.1.1 Iodopovidona → `iodopovidona-g7`
- 6.3.2.1.2 Sene → `sene-folha`
- 7.1.2 Tioconazol → `tioconazol-g13`
- 9.1.10 Benzidamina → `benzidamina`
- 10.1.1 Clorofenoxamina → `clorofenoxamina-g13`
- 11.3.2.2 Fluoreto de sódio → `fluoreto-de-sodio`
- 12.2.3 Cloreto de magnésio → `cloreto-de-magnesio`
- 13.4.2.2 Ciproterona + etinilestradiol → `ciproterona-etinilestradiol`
- 13.8.2 Clemastina → `clemastina`
- 14.1.4 Ácido cromoglícico → `acido-cromoglicico-g15`
- 14.1.4 Cetotifeno → `cetotifeno`
- 14.2 Dexametasona + neomicina → `dexametasona-neomicina`
- 15.2.2 Indometacina → `indometacina`
- 15.4.5 Acetazolamida → `acetazolamida`
- 15.6.1 Acetilcisteína → `acetilcisteina`
- 16.3 Desferroxamina → `desferroxamina`
- 16.3 Folinato de cálcio → `folinato-de-calcio`

</details>

