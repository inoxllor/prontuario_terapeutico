# Cobertura das DCI do Prontuário — 2026-12-29

Gerado por `scripts/cobertura.mjs` (workflow `reconciliacao-integral.yml`). **Cobertura não é validação clínica**: uma DCI está coberta quando tem ficha, mesmo que seja um rascunho; o estado de cada ficha conta-se à parte.

## Medicamentos comercializados em Portugal

- Substâncias e associações com medicamento comercializado (Infomed, 2026-12-21): **1662**.
- Com ficha: **933 (56,1 %)**; com indicações e posologia preenchidas: 911 (54,8 %).
- Sem ficha: **729** (557 substâncias e 172 associações), listadas no fim.

Esta é a medida principal (D52). A correspondência é por nome e conservadora: uma ficha com um nome muito diferente do Infomed pode aparecer como em falta (corrige-se em `docs/cobertura/nomes-infomed.json`). Inclui meios de diagnóstico, gases medicinais e soluções.

| Grupo do Infomed | Substâncias | Com ficha | % | Com indicações e posologia | Sem ficha |
|---|---|---|---|---|---|
| 1. Medicamentos anti-infeciosos | 144 | 88 | 61,1 % | 85 | 56 |
| 2. Sistema nervoso central | 260 | 187 | 71,9 % | 181 | 73 |
| 3. Aparelho cardiovascular | 185 | 121 | 65,4 % | 118 | 64 |
| 4. Sangue | 91 | 48 | 52,7 % | 48 | 43 |
| 5. Aparelho respiratório | 67 | 36 | 53,7 % | 35 | 31 |
| 6. Aparelho digestivo | 90 | 76 | 84,4 % | 76 | 14 |
| 7. Aparelho geniturinário | 43 | 36 | 83,7 % | 35 | 7 |
| 8. Hormonas e medicamentos usados no tratamento das doenças endócrinas | 109 | 79 | 72,5 % | 77 | 30 |
| 9. Aparelho locomotor | 61 | 48 | 78,7 % | 48 | 13 |
| 10. Medicação antialérgica | 17 | 16 | 94,1 % | 16 | 1 |
| 11. Nutrição e metabolismo | 61 | 20 | 32,8 % | 20 | 41 |
| 12. Corretivos da volémia e das alterações electrolíticas | 19 | 10 | 52,6 % | 10 | 9 |
| 13. Medicamentos usados em afeções cutâneas | 72 | 60 | 83,3 % | 59 | 12 |
| 14. Medicamentos usados em afeções otorrinolaringológicas | 16 | 9 | 56,3 % | 9 | 7 |
| 15. Medicamentos usados em afeções oculares | 50 | 33 | 66,0 % | 32 | 17 |
| 16. Medicamentos antineoplásicos e imunomoduladores | 263 | 33 | 12,5 % | 29 | 230 |
| 17. Medicamentos usados no tratamento de intoxicações | 18 | 8 | 44,4 % | 8 | 10 |
| 18. Vacinas e imunoglobulinas | 38 | 20 | 52,6 % | 20 | 18 |
| 19. Meios de diagnóstico | 44 | 2 | 4,5 % | 2 | 42 |
| 20. Outros produtos | 14 | 3 | 21,4 % | 3 | 11 |

## Lista do Prontuário Terapêutico (Despacho 4742/2014)

Mede só a lista de 2014. Uma percentagem alta aqui não quer dizer que todos os medicamentos usados em Portugal têm ficha.

- DCI na classificação do PT (11.ª ed.): **1308**; excluídas com motivo: 150; **relevantes: 1158**.
- Com ficha no grupo: **1134 (97,9 %)**; com ficha só noutro grupo: 23; sem ficha: 1 (1 só resolúveis com o Infomed/RCM português).
- Fichas que cobrem DCI do PT: 1134; validadas: 415 (35,8 % das relevantes).

**Critério de DCI relevante:** todas as DCI da lista do PT, exceto as registadas em `docs/cobertura/excluidas.json` com motivo e, por decisão do RG de 17-12-2026, as que não têm ficha nem medicamento autorizado e comercializado em Portugal segundo o catálogo do Infomed (nem sozinhas nem em associação). Estas continuam listadas abaixo e voltam a contar se forem comercializadas. As DCI em vigor só noutras formas ou em associações levam ficha.

## Cobertura por grupo

| Grupo | DCI | Excluídas | Com ficha | % | Validadas | Redigidas | Tradução autom. | Rascunho | Assoc. por componentes | Só noutro grupo | Sem ficha | dos quais só Infomed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 124 | 15 | 105 | 96,3 % | 63 | 3 | 36 | 3 | 0 | 3 | 1 | 1 |
| 2 | 199 | 13 | 185 | 99,5 % | 75 | 0 | 106 | 4 | 0 | 1 | 0 | 0 |
| 3 | 141 | 9 | 132 | 100,0 % | 58 | 0 | 74 | 0 | 0 | 0 | 0 | 0 |
| 4 | 62 | 6 | 56 | 100,0 % | 23 | 0 | 30 | 2 | 1 | 0 | 0 | 0 |
| 5 | 51 | 7 | 43 | 97,7 % | 22 | 0 | 20 | 0 | 1 | 1 | 0 | 0 |
| 6 | 127 | 26 | 98 | 97,0 % | 25 | 0 | 72 | 0 | 1 | 3 | 0 | 0 |
| 7 | 50 | 5 | 44 | 97,8 % | 15 | 0 | 28 | 1 | 0 | 1 | 0 | 0 |
| 8 | 95 | 3 | 92 | 100,0 % | 31 | 0 | 60 | 1 | 0 | 0 | 0 | 0 |
| 9 | 80 | 14 | 65 | 98,5 % | 28 | 0 | 36 | 1 | 0 | 1 | 0 | 0 |
| 10 | 25 | 1 | 23 | 95,8 % | 10 | 0 | 13 | 0 | 0 | 1 | 0 | 0 |
| 11 | 40 | 10 | 29 | 96,7 % | 3 | 0 | 25 | 1 | 0 | 1 | 0 | 0 |
| 12 | 11 | 0 | 10 | 90,9 % | 5 | 0 | 5 | 0 | 0 | 1 | 0 | 0 |
| 13 | 125 | 26 | 97 | 98,0 % | 18 | 0 | 77 | 2 | 0 | 2 | 0 | 0 |
| 14 | 24 | 1 | 20 | 87,0 % | 4 | 0 | 16 | 0 | 0 | 3 | 0 | 0 |
| 15 | 79 | 9 | 67 | 95,7 % | 14 | 0 | 51 | 2 | 0 | 3 | 0 | 0 |
| 16 | 52 | 4 | 46 | 95,8 % | 12 | 0 | 30 | 4 | 0 | 2 | 0 | 0 |
| 18 | 21 | 1 | 20 | 100,0 % | 8 | 0 | 10 | 2 | 0 | 0 | 0 | 0 |
| 19 | 1 | 0 | 1 | 100,0 % | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 20 | 1 | 0 | 1 | 100,0 % | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| **Total** | 1308 | 150 | 1134 | 97,9 % | | | | | | 23 | 1 | 1 |

## Campos não confirmados nas fichas que cobrem DCI do PT

| Campo | Fichas | Quem resolve |
|---|---|---|
| Marcas por confirmar | 175 | sincronização semanal com o Infomed (`scripts/infomed/`, acesso autorizado pelo Infarmed); sem medicamento comercializado fica por confirmar |
| Apresentações por confirmar | 164 | sincronização semanal com o Infomed |
| Marcas/apresentações do Infomed por rever | 518 | RG (relatório `docs/infomed/sincronizacao.md`) |
| Texto clínico em falta | 41 | tradutor Gemini (diário) a partir da FT/RCM guardada; revisão do RG |
| Tradução automática por rever | 690 | RG |
| Interações automáticas por rever | 0 | RG |
| Sem fonte registada | 2 | Claude/RG |
| Sem validação clínica | 719 | RG |

## DCI sem ficha, por motivo

| Motivo | N.º |
|---|---|
| associação: falta ficha de algum componente com a mesma via | 1 |

<details><summary>Grupo 1 — 1 sem ficha</summary>

- 1.1.7 Bacitracina + neomicina — associação: falta ficha de algum componente com a mesma via **(Infomed)**

</details>

## Excluídas da contagem (150)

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

<details><summary>Grupo 3 — 9 excluídas</summary>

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

## Comercializados em Portugal sem ficha (729)

Por subgrupo do Infomed; entre parênteses, o número de medicamentos.

<details><summary>1. Medicamentos anti-infeciosos — 56</summary>

- 1.1 Tigeciclina (5)
- 1.1.1.2 Ampicilina + Ampicilina benzatínica (1)
- 1.1.2 Ceftarolina fosamilo (1)
- 1.1.2 Ceftolozano + Tazobactam (1)
- 1.1.2.3 Ceftazidima + Avibactam (1)
- 1.1.4 Imipenem + Cilastatina + Relebactam (1)
- 1.1.4 Meropenem + Vaborbactam (1)
- 1.1.7 Bacitracina + Neomicina (1)
- 1.1.11 Fidaxomicina (1)
- 1.1.11 Oritavancina (1)
- 1.1.11 Subcitrato de bismuto potássico + Metronidazol + Tetraciclina (1)
- 1.1.12 Bedaquilina (1)
- 1.1.12 Rifabutina (1)
- 1.2 Anfotericina B (2)
- 1.2 Anidulafungina (2)
- 1.2 Caspofungina (5)
- 1.2 Isavuconazol (1)
- 1.2 Micafungina (4)
- 1.2 Posaconazol (5)
- 1.2 Voriconazol (8)
- 1.3 Maraviroc (1)
- 1.3.1 Bictegravir + Emtricitabina + Tenofovir alafenamida (1)
- 1.3.1 Darunavir + Cobicistate (1)
- 1.3.1 Darunavir + Cobicistate + Emtricitabina + Tenofovir alafenamida (1)
- 1.3.1 Dolutegravir + Lamivudina (1)
- 1.3.1 Dolutegravir + Rilpivirina (1)
- 1.3.1 Doravirina + Lamivudina + Tenofovir (1)
- 1.3.1 Elvitegravir + Cobicistate + Emtricitabina + Tenofovir (1)
- 1.3.1 Elvitegravir + Cobicistate + Emtricitabina + Tenofovir alafenamida (1)
- 1.3.1.1 Darunavir (4)
- 1.3.1.2 Doravirina (1)
- 1.3.1.2 Etravirina (1)
- 1.3.1.2 Rilpivirina (2)
- 1.3.1.3 Emtricitabina + Tenofovir alafenamida (1)
- 1.3.2 Bulevirtida (1)
- 1.3.2 Cabotegravir (1)
- 1.3.2 Dolutegravir (1)
- 1.3.2 Dolutegravir + Abacavir + Lamivudina (1)
- 1.3.2 Efavirenz + Emtricitabina + Tenofovir (3)
- 1.3.2 Emtricitabina + Rilpivirina + Tenofovir (1)
- 1.3.2 Emtricitabina + Rilpivirina + Tenofovir alafenamida (1)
- 1.3.2 Foscarneto sódico (1)
- 1.3.2 Fostemsavir (1)
- 1.3.2 Glecaprevir + Pibrentasvir (1)
- 1.3.2 Ledipasvir + Sofosbuvir (1)
- 1.3.2 Lenacapavir (1)
- 1.3.2 Letermovir (1)
- 1.3.2 Maribavir (1)
- 1.3.2 Raltegravir (2)
- 1.3.2 Sofosbuvir (1)
- 1.3.2 Sofosbuvir + Velpatasvir (1)
- 1.3.2 Sofosbuvir + Velpatasvir + Voxilaprevir (1)
- 1.3.2 Valganciclovir (4)
- 1.4.2 Pirimetamina (1)
- 1.4.2 Quinina (1)
- 1.4.3 Atovaquona (2)

</details>

<details><summary>2. Sistema nervoso central — 73</summary>

- 2.1 Desflurano (1)
- 2.1 Sevoflurano (3)
- 2.1 Tiopental sódico (1)
- 2.2 Bupivacaína (3)
- 2.2 Levobupivacaína (2)
- 2.2 Lidocaína + Cloro-hexidina (1)
- 2.2 Ropivacaína (3)
- 2.3.1 Metocarbamol + Paracetamol (1)
- 2.3.2 Besilato de atracúrio (1)
- 2.3.2 Besilato de cisatracúrio (3)
- 2.3.2 Toxina trenibotulínica E (1)
- 2.5.2 Apomorfina (3)
- 2.5.2 Foslevodopa + Foscarbidopa (1)
- 2.5.2 Opicapona (3)
- 2.5.2 Rotigotina (2)
- 2.5.2 Safinamida (1)
- 2.6 Canabidiol (CBD) (1)
- 2.6 Cenobamato (1)
- 2.6 Felbamato (1)
- 2.6 Perampanel (2)
- 2.7 Cinarizina + Dimenidrinato (2)
- 2.7 Doxilamina + Piridoxina (1)
- 2.7 Fosaprepitant (2)
- 2.7 Granissetrom (3)
- 2.7 Netupitant + Palonossetrom (1)
- 2.8 Bupropiom + Naltrexona (3)
- 2.8 Cafeína (1)
- 2.9.2 Cariprazina (1)
- 2.9.2 Droperidol (5)
- 2.9.2 Tetrabenazina (2)
- 2.9.3 Desvenlafaxina (1)
- 2.9.3 Escetamina (1)
- 2.10 Ácido acetilsalicílico + Ácido ascórbico (1)
- 2.10 Ácido acetilsalicílico + Paracetamol + Cafeína (1)
- 2.10 Ácido acetilsalicílico + Pseudoefedrina (1)
- 2.10 Delta-9-tetrahidrocanabinol (THC PFV) + Canabidiol (CBD PFV), Prep de Fármacos Vegetais, ext Cannabis sativa (4)
- 2.10 Delta-9-tetrahidrocanabinol (THC) + Canabidiol (CBD), flor de Cannabis sativa (3)
- 2.10 Ibuprofeno + Paracetamol (5)
- 2.10 Paracetamol + Bromofeniramina + Cafeína + Ácido ascórbico (1)
- 2.10 Paracetamol + Fenilefrina + Guaifenesina (3)
- 2.10 Paracetamol + Feniramina + Ácido ascórbico (1)
- 2.11 Atogepant (1)
- 2.11 Eptinezumab (1)
- 2.11 Erenumab (1)
- 2.11 Fremanezumab (1)
- 2.11 Galcanezumab (1)
- 2.11 Rimegepant (1)
- 2.11 Sumatriptano + Naproxeno (1)
- 2.12 Alfentanilo (2)
- 2.12 Oxicodona + Naloxona (2)
- 2.12 Sufentanilo (4)
- 2.12 Tramadol + Dexcetoprofeno (2)
- 2.13 Acoramidis (1)
- 2.13 Delta 9-tetrahidrocanabinol (THC) (1)
- 2.13 Diflunisal (1)
- 2.13 Eplontersen (1)
- 2.13 Fezolinetant (1)
- 2.13 Inotersen (1)
- 2.13 Omaveloxolona (1)
- 2.13 Patisiran (1)
- 2.13 Tafamidis (2)
- 2.13 Vutrisiran (1)
- 2.13.1 Donanemab (1)
- 2.13.1 Lecanemab (1)
- 2.13.2 Amifampridina (1)
- 2.13.2 Fampridina (5)
- 2.13.2 Nusinersen (1)
- 2.13.2 Onasemnogene abeparvovec (1)
- 2.13.2 Pitolisant (1)
- 2.13.2 Riluzol (3)
- 2.13.2 Risdiplam (1)
- 2.13.3 Citisiniclina (5)
- 2.13.3 Nalmefeno (1)

</details>

<details><summary>3. Aparelho cardiovascular — 64</summary>

- 3.1.2 Levossimendano (3)
- 3.1.2 Milrinona (1)
- 3.2.2 Esmolol (2)
- 3.3 Dopamina (1)
- 3.3 Efedrina (4)
- 3.4 Amlodipina + Telmisartan (5)
- 3.4 Amlodipina + Valsartan + Hidroclorotiazida (2)
- 3.4 Atorvastatina + Perindopril + Amlodipina (2)
- 3.4 Tolvaptano (1)
- 3.4.1.1 Amlodipina + Olmesartan medoxomilo + Hidroclorotiazida (6)
- 3.4.1.1 Amlodipina + Telmisartan + Hidroclorotiazida (1)
- 3.4.1.1 Candesartan + Indapamida (1)
- 3.4.1.1 Nebivolol + Hidroclorotiazida (1)
- 3.4.1.1 Perindopril + Indapamida + Amlodipina (6)
- 3.4.1.1 Ramipril + Amlodipina + Hidroclorotiazida (1)
- 3.4.1.1 Rosuvastatina + Perindopril + Indapamida (1)
- 3.4.1.1 Telmisartan + Indapamida (1)
- 3.4.1.1 Valsartan + Indapamida (1)
- 3.4.1.5 Manitol + Sorbitol (1)
- 3.4.2.1 Bisoprolol + Perindopril (2)
- 3.4.2.1 Lisinopril + Amlodipina (3)
- 3.4.2.1 Ramipril + Amlodipina (2)
- 3.4.2.1 Ramipril + Bisoprolol (1)
- 3.4.2.1 Rosuvastatina + Amlodipina + Perindopril (1)
- 3.4.2.1 Rosuvastatina + Perindopril (1)
- 3.4.2.2 Azilsartan medoxomilo (1)
- 3.4.2.2 Azilsartan medoxomilo + Clorotalidona (1)
- 3.4.2.2 Candesartan + Amlodipina + Hidroclorotiazida (1)
- 3.4.2.2 Losartan + Amlodipina (1)
- 3.4.2.2 Rosuvastatina + Valsartan (1)
- 3.4.3 Amlodipina + Atorvastatina (1)
- 3.4.3 Indapamida + Amlodipina (1)
- 3.4.3 Nebivolol + Amlodipina (1)
- 3.4.3 Rosuvastatina + Amlodipina (1)
- 3.4.4.2.1 Bisoprolol + Ácido acetilsalicílico (1)
- 3.4.4.2.1 Landiolol cloridrato (1)
- 3.4.6 Ambrisentano (4)
- 3.4.6 Amlodipina + Candesartan (5)
- 3.4.6 Bosentano (4)
- 3.4.6 Candesartan + Amlodipina + Atorvastatina (2)
- 3.4.6 Macitentano (1)
- 3.4.6 Macitentano + Tadalafil (1)
- 3.4.6 Mavacamten (1)
- 3.4.6 Riociguat (1)
- 3.4.6 Sotatercept (1)
- 3.5 Papaverina (1)
- 3.5 Regadenosona (1)
- 3.5.1 Vericiguat (1)
- 3.6 Hesperidina + Ruscus aculeatus + Ácido ascórbico (2)
- 3.6 Lauromacrogol 400 (1)
- 3.6 Protoaescigenina (1)
- 3.7 Ácido acetilsalicílico + Atorvastatina + Ramipril (1)
- 3.7 Ácido bempedoico + Ezetimiba (1)
- 3.7 Atorvastatina + Ezetimiba (20)
- 3.7 Eicosapente de etilo (1)
- 3.7 Olezarsen (1)
- 3.7 Pitavastatina + Ezetimiba (2)
- 3.7 Pravastatina + Fenofibrato (1)
- 3.7 Rosuvastatina + Ácido acetilsalicílico (2)
- 3.7 Rosuvastatina + Ezetimiba (21)
- 3.7 Rosuvastatina + Fenofibrato (4)
- 3.7 Rosuvastatina + Ramipril (1)
- 3.7 Sinvastatina + Fenofibrato (1)
- 3.7 Volanesorsen (1)

</details>

<details><summary>4. Sangue — 43</summary>

- 4 Hemina (1)
- 4.1.1 Derisomaltose férrica (1)
- 4.2 Luspatercept (1)
- 4.2 Metoxipolietilenoglicol-epoetina beta (1)
- 4.2 Pegfilgrastim (5)
- 4.2 Roxadustate (1)
- 4.3 Caplacizumab (1)
- 4.3.1.3 Cilostazol (1)
- 4.3.1.3 Epoprostenol (1)
- 4.3.1.3 Selexipag (1)
- 4.3.1.3 Treprostinilo (4)
- 4.3.1.4 Bivalirudina (1)
- 4.3.2 Antitrombina III (3)
- 4.4 Avatrombopag (1)
- 4.4 Catridecacog (1)
- 4.4 Eltrombopag (8)
- 4.4 Romiplostim (1)
- 4.4.1 Antitripsina alfa-1 (2)
- 4.4.1 Inibidor da estearase C1 humana (1)
- 4.4.2 Albutrepenonacog alfa (1)
- 4.4.2 Concizumab (1)
- 4.4.2 Damoctocog alfa pegol (1)
- 4.4.2 Efanesoctocog alfa (1)
- 4.4.2 Efmoroctocog alfa (1)
- 4.4.2 Eftrenonacog alfa (1)
- 4.4.2 Emicizumab (1)
- 4.4.2 Eptacog alfa (activado) (1)
- 4.4.2 Factor IX da coagulação humana (2)
- 4.4.2 Factor VIII da coagulação humana + Factor de Von Willebrand humano (3)
- 4.4.2 Factor XIII da coagulação humana (1)
- 4.4.2 Factores de coagulação do sangue (4)
- 4.4.2 Fibrinogénio humano (1)
- 4.4.2 Lonoctocog alfa (1)
- 4.4.2 Marstacimab (1)
- 4.4.2 Moroctocog alfa (1)
- 4.4.2 Nonacog alfa (1)
- 4.4.2 Nonacog beta pegol (1)
- 4.4.2 Octocog alfa (2)
- 4.4.2 Plasma humano (1)
- 4.4.2 Rurioctocog alfa pegol (1)
- 4.4.2 Simoctocog alfa (1)
- 4.4.2 Turoctocog alfa (1)
- 4.4.2 Turoctocog alfa pegol (1)

</details>

<details><summary>5. Aparelho respiratório — 31</summary>

- 5 Deutivacaftor + Tezacaftor + Vanzacaftor (1)
- 5 Ivacaftor (1)
- 5 Ivacaftor + Tezacaftor + Elexacaftor (1)
- 5 Lumacaftor + Ivacaftor (1)
- 5 Tezacaftor + Ivacaftor (1)
- 5.1 Beclometasona + Formoterol + Brometo de glicopirrónio (1)
- 5.1 Brometo de glicopirrónio + Formoterol (1)
- 5.1 Brometo de glicopirrónio + Indacaterol (2)
- 5.1 Budesonida + Formoterol + Brometo de glicopirrónio (2)
- 5.1 Furoato de fluticasona + Brometo de umeclidínio + Vilanterol (2)
- 5.1 Furoato de fluticasona + Vilanterol (3)
- 5.1 Mometasona + Indacaterol + Brometo de glicopirrónio (2)
- 5.1 Olodaterol + Brometo de tiotrópio (1)
- 5.1.1 Brometo de aclidínio + Formoterol (2)
- 5.1.1 Fluticasona + Formoterol (1)
- 5.1.1 Olodaterol (1)
- 5.1.2 Brometo de aclidínio (2)
- 5.1.2 Brometo de glicopirrónio (1)
- 5.1.2 Brometo de umeclidínio (1)
- 5.1.3.3 Benralizumab (1)
- 5.1.3.3 Mepolizumab (1)
- 5.1.3.3 Reslizumab (1)
- 5.1.3.3 Tezepelumab (1)
- 5.2.1 Cloperastina (1)
- 5.2.1 Gefapixant (1)
- 5.2.2 Dornase alfa (1)
- 5.2.2 Erdosteína (1)
- 5.2.3 Desloratadina + Pseudoefedrina (1)
- 5.2.3 Ibuprofeno + Pseudoefedrina (2)
- 5.2.3 Óleo essencial de eucalipto + Cânfora + Mentol + Óleo essencial de terebintina (1)
- 5.3 Poractante alfa (1)

</details>

<details><summary>6. Aparelho digestivo — 14</summary>

- 6.1.1 Ácido salicílico + Ruibarbo (1)
- 6.1.1 Álcool diclorobenzílico + Benzidamina (1)
- 6.1.1 Benzidamina + Cloreto de cetilpiridínio (6)
- 6.2.1 Hidróxido de alumínio + Hidróxido de magnésio + Simeticone (1)
- 6.3.2.1.4 Fosfato dissódico + Fosfato monossódico (3)
- 6.3.2.1.4 Macrogol + Bicarbonato de sódio + Cloreto de potássio + Cloreto de sódio (4)
- 6.3.2.1.4 Sulfato de magnésio + Sulfato de potássio + Sulfato de sódio (1)
- 6.3.2.2.3 Floroglucinol + Simeticone (1)
- 6.3.3 Linaclotida (1)
- 6.4 Clorodiazepóxido + Brometo de clidínio (1)
- 6.7 Óxido de zinco + Tetracaína (1)
- 6.8 Cromoglicato de sódio (2)
- 6.9 Maralixibat (1)
- 6.9 Seladelpar (1)

</details>

<details><summary>7. Aparelho geniturinário — 7</summary>

- 7.1.3 Prasterona (1)
- 7.2.2 Dinoprostona (2)
- 7.2.2 Sulprostona (1)
- 7.2.3 Atosibano (2)
- 7.4.2.1 Solifenacina + Tansulosina (6)
- 7.4.2.2 Fesoterodina (1)
- 7.4.3 Avanafil (1)

</details>

<details><summary>8. Hormonas e medicamentos usados no tratamento das doenças endócrinas — 30</summary>

- 8.1 Tirotropina (1)
- 8.1.1 Mecassermina (1)
- 8.1.1 Somapacitano (1)
- 8.1.1 Somatrogon (1)
- 8.1.2 Argipressina (1)
- 8.1.3 Pasireotido (1)
- 8.2 Metirapona (1)
- 8.3 Ésteres de ácidos gordos iodados (1)
- 8.3 Iodeto de potássio (2)
- 8.4.1.2 Insulina aspártico (solúvel + protamina) (2)
- 8.4.1.2 Insulina humana (solúvel + isofânica) (2)
- 8.4.1.2 Insulina lispro (solúvel + protamina) (4)
- 8.4.2 Alogliptina (1)
- 8.4.2 Canagliflozina (1)
- 8.4.2 Dapagliflozina + Metformina (2)
- 8.4.2 Empagliflozina + Linagliptina (2)
- 8.4.2 Empagliflozina + Metformina (1)
- 8.4.2 Ertugliflozina (1)
- 8.4.2 Metformina + Alogliptina (1)
- 8.4.2 Metformina + Canagliflozina (1)
- 8.4.2 Metformina + Linagliptina (2)
- 8.4.2 Pioglitazona + Alogliptina (1)
- 8.4.2 Saxagliptina + Dapagliflozina (1)
- 8.5.1.1 Estradiol + Progesterona (1)
- 8.5.1.1 Ospemifeno (1)
- 8.5.1.2 Drospirenona + Estetrol (1)
- 8.5.1.3 Dienogest (3)
- 8.5.1.3 Drospirenona (1)
- 8.5.1.3.1 Relugolix + Estradiol + Noretisterona (1)
- 8.6 Corifolitropina alfa (3)

</details>

<details><summary>9. Aparelho locomotor — 13</summary>

- 9.1.3 Ibuprofeno + Fenilefrina (1)
- 9.1.3 Naproxeno + Esomeprazol (2)
- 9.1.9 Parecoxib (2)
- 9.1.10 Salicilato de metilo + Levomentol (1)
- 9.6 Cinacalcet (2)
- 9.6.2 Ácido clodrónico (1)
- 9.6.2 Ácido ibandrónico + Colecalciferol (1)
- 9.6.2 Pamidronato de sódio (1)
- 9.6.4 Abaloparatida (1)
- 9.6.5 Burosumab (1)
- 9.6.5 Etelcalcetido (1)
- 9.6.5 Lexidronamato de samário (153Sm) (1)
- 9.6.5 Romosozumab (1)

</details>

<details><summary>10. Medicação antialérgica — 1</summary>

- 10.1.1 Dexclorofeniramina (1)

</details>

<details><summary>11. Nutrição e metabolismo — 41</summary>

- 11.2.1.1 Alanina-Glutamina (1)
- 11.2.1.1 Aminoácidos + Electrólitos (2)
- 11.2.1.3 Lípidos (2)
- 11.2.1.4 Aminoácidos + Electrólitos + Glucose + Lípidos (17)
- 11.2.1.4 Aminoácidos + Glucose + Lípidos (6)
- 11.2.2.1 Glicerofosfato de sódio (1)
- 11.2.2.3 Multivitaminas + Ácido fólico (3)
- 11.3.1 Tocofersolano (1)
- 11.3.1.2 Benfotiamina (1)
- 11.3.1.3 Vitaminas do complexo B + Ácido ascórbico + Colecalciferol + Retinol (1)
- 11.3.2 Selenito de sódio (1)
- 11.3.3 Ácido fólico + Cianocobalamina + Iodo (1)
- 11.4.1 Ácido carglúmico (3)
- 11.4.1 Betaína (1)
- 11.4.1 Mercaptamina (1)
- 11.4.1 Metreleptina (1)
- 11.4.2 Agalsidase alfa (1)
- 11.4.2 Agalsidase beta (1)
- 11.4.2 Alglucosidase alfa (1)
- 11.4.2 Avalglucosidase alfa (1)
- 11.4.2 Cipaglucosidase alfa (1)
- 11.4.2 Elosulfase alfa (1)
- 11.4.2 Galsulfase (1)
- 11.4.2 Idursulfase (1)
- 11.4.2 Imiglucerase (1)
- 11.4.2 Laronidase (1)
- 11.4.2 Pegunigalsidase alfa (1)
- 11.4.2 Sebelipase alfa (1)
- 11.4.2 Velaglucerase alfa (1)
- 11.4.2 Vestronidase alfa (1)
- 11.4.3 Acetato de zinco (1)
- 11.4.3 Eliglustato (1)
- 11.4.3 Fenilbutirato de glicerol (1)
- 11.4.3 Fenilbutirato de sódio (1)
- 11.4.3 Givosiran (1)
- 11.4.3 Migalastate (1)
- 11.4.3 Miglustato (3)
- 11.4.3 Nitisinona (2)
- 11.4.3 Sapropterina (2)
- 11.4.3 Teduglutido (2)
- 11.4.3 Trientina (3)

</details>

<details><summary>12. Corretivos da volémia e das alterações electrolíticas — 9</summary>

- 12.1.2 Citrato de sódio (2)
- 12.2.2 Fosfato monopotássico (1)
- 12.2.8 Cloreto de cálcio + Cloreto de potássio + Cloreto de sódio + Lactato de sódio (3)
- 12.2.8 Cloreto de potássio + Cloreto de sódio (2)
- 12.3.1 Icodextrina (1)
- 12.5 Citrato de sódio + Cloreto de sódio (1)
- 12.6 Berotralstate (1)
- 12.6 Gelatina + Cloreto de sódio + Hidróxido de sódio (1)
- 12.7.1 Oxihidróxido sucroférrico (1)

</details>

<details><summary>13. Medicamentos usados em afeções cutâneas — 12</summary>

- 13.1.1 Álcool isopropílico + Álcool propílico + Etilsulfato de mecetrónio (1)
- 13.1.1 Álcool isopropílico + Etanol (1)
- 13.1.1 Cloro-hexidina + Álcool isopropílico (2)
- 13.1.1 Octenidina + Fenoxietanol (1)
- 13.1.4 Aciclovir + Hidrocortisona (1)
- 13.2.1 Óxido de zinco + Ácido salicílico (1)
- 13.4.2.1 Clascoterona (1)
- 13.4.2.1 Clindamicina + Tretinoína (1)
- 13.4.2.1 Trifaroteno (1)
- 13.7 Trolamina (1)
- 13.8.3 Ácido salicílico + Ácido láctico (1)
- 13.8.5 Efluornitina (1)

</details>

<details><summary>14. Medicamentos usados em afeções otorrinolaringológicas — 7</summary>

- 14.1.1 Xilometazolina + Brometo de ipratrópio (1)
- 14.1.1 Xilometazolina + Dexpantenol (3)
- 14.1.2 Azelastina + Fluticasona (5)
- 14.2 Acetonido de fluocinolona + Ciprofloxacina (1)
- 14.2 Clorobutanol + Para-diclorobenzeno + Benzocaína (1)
- 14.2 Dexametasona + Ciprofloxacina (1)
- 14.2 Dexametasona + Ofloxacina (2)

</details>

<details><summary>15. Medicamentos usados em afeções oculares — 17</summary>

- 15.1.1 Dexametasona + Levofloxacina (1)
- 15.2.1 Loteprednol (1)
- 15.2.2 Bromofenac (5)
- 15.2.2 Nepafenac (1)
- 15.3 Fenilefrina + Tropicamida (1)
- 15.3 Tropicamida + Fenilefrina + Lidocaína (1)
- 15.4.3 Tafluprost + Timolol (1)
- 15.4.4 Travoprost (2)
- 15.4.5 Brimonidina + Brinzolamida (2)
- 15.4.5 Brinzolamida + Timolol (1)
- 15.4.5 Timolol + Travoprost (1)
- 15.6.2 Fluoresceína (1)
- 15.6.3 Aflibercept (6)
- 15.6.3 Brolucizumab (1)
- 15.6.3 Faricimab (1)
- 15.6.3 Ranibizumab (5)
- 15.7 Voretigene neparvovec (1)

</details>

<details><summary>16. Medicamentos antineoplásicos e imunomoduladores — 230</summary>

- 16 Trabectedina (4)
- 16.1 Bendamustina (2)
- 16.1 Treossulfano (1)
- 16.1.1 Carmustina (3)
- 16.1.1 Clorambucilo (1)
- 16.1.1 Ifosfamida (1)
- 16.1.1 Melfalano (2)
- 16.1.1 Oxaliplatina (3)
- 16.1.1 Tiotepa (3)
- 16.1.2 Carboplatina (3)
- 16.1.2 Dacarbazina (1)
- 16.1.2 Temozolomida (3)
- 16.1.3 Azacitidina (5)
- 16.1.3 Citarabina (2)
- 16.1.3 Cladribina (3)
- 16.1.3 Decitabina (3)
- 16.1.3 Gemcitabina (5)
- 16.1.3 Mercaptopurina (2)
- 16.1.3 Nelarabina (1)
- 16.1.3 Pemetrexedo (7)
- 16.1.3 Pentostatina (1)
- 16.1.3 Raltitrexedo (1)
- 16.1.3 Trifluridina + Tipiracilo (1)
- 16.1.4 Irinotecano (5)
- 16.1.4 Topotecano (3)
- 16.1.6 Bleomicina (1)
- 16.1.6 Doxorrubicina (5)
- 16.1.6 Epirrubicina (1)
- 16.1.6 Idarrubicina (2)
- 16.1.6 Mitomicina (1)
- 16.1.6 Mitoxantrona (1)
- 16.1.7 Cabazitaxel (5)
- 16.1.7 Docetaxel (4)
- 16.1.7 Paclitaxel (8)
- 16.1.7 Vinblastina (1)
- 16.1.7 Vincristina (1)
- 16.1.7 Vinorrelbina (3)
- 16.1.8 Abemaciclib (1)
- 16.1.8 Acalabrutinib (1)
- 16.1.8 Afatinib (1)
- 16.1.8 Alectinib (1)
- 16.1.8 Asciminib (1)
- 16.1.8 Axitinib (3)
- 16.1.8 Binimetinib (1)
- 16.1.8 Bosutinib (2)
- 16.1.8 Brigatinib (1)
- 16.1.8 Cabozantinib (1)
- 16.1.8 Capmatinib (1)
- 16.1.8 Ceritinib (1)
- 16.1.8 Cobimetinib (1)
- 16.1.8 Crizotinib (1)
- 16.1.8 Dabrafenib (1)
- 16.1.8 Dasatinib (7)
- 16.1.8 Encorafenib (1)
- 16.1.8 Entrectinib (1)
- 16.1.8 Erdafitinib (1)
- 16.1.8 Fruquintinib (1)
- 16.1.8 Gefitinib (2)
- 16.1.8 Gilteritinib (1)
- 16.1.8 Ibrutinib (1)
- 16.1.8 Imatinib (6)
- 16.1.8 Larotrectinib (1)
- 16.1.8 Lazertinib (1)
- 16.1.8 Lenvatinib (2)
- 16.1.8 Lorlatinib (1)
- 16.1.8 Midostaurina (1)
- 16.1.8 Momelotinib (1)
- 16.1.8 Nilotinib (6)
- 16.1.8 Nintedanib (10)
- 16.1.8 Osimertinib (1)
- 16.1.8 Palbociclib (1)
- 16.1.8 Pazopanib (7)
- 16.1.8 Pemigatinib (1)
- 16.1.8 Pirtobrutinib (1)
- 16.1.8 Ponatinib (1)
- 16.1.8 Quizartinib (1)
- 16.1.8 Regorafenib (1)
- 16.1.8 Ribociclib (1)
- 16.1.8 Ripretinib (1)
- 16.1.8 Ruxolitinib (1)
- 16.1.8 Selpercatinib (1)
- 16.1.8 Selumetinib (1)
- 16.1.8 Sunitinib (5)
- 16.1.8 Tepotinib (1)
- 16.1.8 Trametinib (1)
- 16.1.8 Tucatinib (1)
- 16.1.8 Vandetanib (1)
- 16.1.8 Vemurafenib (1)
- 16.1.8 Zanubrutinib (1)
- 16.1.9 Ácido 5-aminolevulínico (1)
- 16.1.9 Alpelisib (1)
- 16.1.9 Aminolevulinato de metilo (1)
- 16.1.9 Axicabtagene ciloleucel (1)
- 16.1.9 Belzutifano (1)
- 16.1.9 Bexaroteno (1)
- 16.1.9 Bortezomib (9)
- 16.1.9 Brexucabtagene autoleucel (1)
- 16.1.9 Capivasertib (1)
- 16.1.9 Carfilzomib (1)
- 16.1.9 Ciltacabtagene autoleucel (1)
- 16.1.9 Dicloreto de rádio (223Ra) (1)
- 16.1.9 Eribulina (2)
- 16.1.9 Erlotinib (2)
- 16.1.9 Idelalisib (1)
- 16.1.9 Inavolisib (1)
- 16.1.9 Ivosidenib (1)
- 16.1.9 Ixazomib (1)
- 16.1.9 Lutécio (177Lu) vipivotido tetraxetano (1)
- 16.1.9 Mitotano (1)
- 16.1.9 Niraparib (1)
- 16.1.9 Niraparib + Abiraterona (1)
- 16.1.9 Olaparib (1)
- 16.1.9 Oxodotreótido de lutécio (177Lu) (1)
- 16.1.9 Pegaspargase (1)
- 16.1.9 Sorafenib (4)
- 16.1.9 Sotorasib (1)
- 16.1.9 Talazoparib (1)
- 16.1.9 Tisagenlecleucel (1)
- 16.1.9 Trióxido de arsénio (1)
- 16.1.9 Venetoclax (1)
- 16.1.9 Vismodegib (1)
- 16.1.9 Vorasidenib (1)
- 16.2.2 Abiraterona (7)
- 16.2.2.1 Fulvestrant (4)
- 16.2.2.2 Apalutamida (1)
- 16.2.2.2 Darolutamida (1)
- 16.2.2.2 Enzalutamida (1)
- 16.2.2.2 Relugolix (1)
- 16.3 Abatacept (1)
- 16.3 Abrocitinib (1)
- 16.3 Alemtuzumab (1)
- 16.3 Amivantamab (1)
- 16.3 Anacinra (1)
- 16.3 Anagrelida (2)
- 16.3 Anifrolumab (1)
- 16.3 Atezolizumab (1)
- 16.3 Avelumab (1)
- 16.3 Bacilo Calmette-Guérin (2)
- 16.3 Baricitinib (1)
- 16.3 Basiliximab (1)
- 16.3 Belantamab mafodotina (1)
- 16.3 Belimumab (1)
- 16.3 Bevacizumab (7)
- 16.3 Blinatumomab (1)
- 16.3 Brentuximab vedotina (1)
- 16.3 Brodalumab (1)
- 16.3 Canacinumab (1)
- 16.3 Cemiplimab (1)
- 16.3 Certolizumab pegol (1)
- 16.3 Cetuximab (1)
- 16.3 Crovalimab (1)
- 16.3 Daratumumab (1)
- 16.3 Datopotamab deruxtecano (1)
- 16.3 Dostarlimab (1)
- 16.3 Dupilumab (1)
- 16.3 Durvalumab (1)
- 16.3 Eculizumab (3)
- 16.3 Efgartigimod alfa (1)
- 16.3 Elranatamab (1)
- 16.3 Enfortumab vedotina (1)
- 16.3 Epcoritamab (1)
- 16.3 Etrasimod (1)
- 16.3 Filgotinib (1)
- 16.3 Fingolimod (5)
- 16.3 Fumarato de dimetilo (6)
- 16.3 Gemtuzumab ozogamicina (1)
- 16.3 Glofitamab (1)
- 16.3 Guselcumab (2)
- 16.3 Icatibant (1)
- 16.3 Imunoglobulina antilinfócitos (coelho) (2)
- 16.3 Inotuzumab ozogamicina (1)
- 16.3 Ipilimumab (1)
- 16.3 Isatuximab (1)
- 16.3 Ixecizumab (1)
- 16.3 Lanadelumab (1)
- 16.3 Lebricizumab (1)
- 16.3 Lenalidomida (7)
- 16.3 Loncastuximab tesirina (1)
- 16.3 Miricizumab (1)
- 16.3 Mirvetuximab soravtansina (1)
- 16.3 Mogamulizumab (1)
- 16.3 Mosunetuzumab (1)
- 16.3 Natalizumab (2)
- 16.3 Nivolumab (1)
- 16.3 Obinutuzumab (1)
- 16.3 Ocrelizumab (1)
- 16.3 Ofatumumab (1)
- 16.3 Ozanimod (1)
- 16.3 Panitumumab (1)
- 16.3 Pegcetacoplan (1)
- 16.3 Peginterferão beta-1a (1)
- 16.3 Pembrolizumab (1)
- 16.3 Pertuzumab (1)
- 16.3 Pertuzumab + Trastuzumab (1)
- 16.3 Pirfenidona (6)
- 16.3 Plerixafor (5)
- 16.3 Polatuzumab vedotina (1)
- 16.3 Pomalidomida (9)
- 16.3 Ponesimod (1)
- 16.3 Ramucirumab (1)
- 16.3 Ravulizumab (1)
- 16.3 Risancizumab (1)
- 16.3 Ritlecitinib (1)
- 16.3 Rituximab (4)
- 16.3 Ropeginterferão alfa-2b (1)
- 16.3 Sacituzumab govitecano (1)
- 16.3 Secucinumab (1)
- 16.3 Serplulimab (1)
- 16.3 Siltuximab (1)
- 16.3 Siponimod (1)
- 16.3 Spesolimab (1)
- 16.3 Tafasitamab (1)
- 16.3 Talidomida (3)
- 16.3 Talquetamab (1)
- 16.3 Tasonermina (1)
- 16.3 Tebentafusp (1)
- 16.3 Teclistamab (1)
- 16.3 Teriflunomida (6)
- 16.3 Tildracizumab (1)
- 16.3 Tislelizumab (1)
- 16.3 Tocilizumab (3)
- 16.3 Tofacitinib (1)
- 16.3 Trastuzumab (7)
- 16.3 Trastuzumab deruxtecano (1)
- 16.3 Trastuzumab emtansina (1)
- 16.3 Tremelimumab (1)
- 16.3 Ublituximab (1)
- 16.3 Upadacitinib (1)
- 16.3 Ustecinumab (9)
- 16.3 Zolbetuximab (1)

</details>

<details><summary>17. Medicamentos usados no tratamento de intoxicações — 10</summary>

- 17 Andexanet alfa (1)
- 17 Cloreto de metiltionina (1)
- 17 Deferasirox (6)
- 17 Deferriprona (1)
- 17 Dexrazoxano (1)
- 17 Glucarpidase (1)
- 17 Glucoronamida + Ácido ascórbico + Cafeína (1)
- 17 Levofolinato dissódico (1)
- 17 Rasburicase (1)
- 17 Silibinina (1)

</details>

<details><summary>18. Vacinas e imunoglobulinas — 18</summary>

- 18.1 Vacina contra a COVID-19 (recombinante, adjuvada) (1)
- 18.1 Vacina contra a difteria, o tétano e a tosse convulsa (2)
- 18.1 Vacina contra a difteria, o tétano, a tosse convulsa e a poliomielite (2)
- 18.1 Vacina contra a difteria, o tétano, a tosse convulsa, a poliomielite e o haemophilus tipo b (2)
- 18.1 Vacina contra a difteria,o tétano,a tosse convulsa,a hepatite B,a poliomielite e o haemophilus tipo b (3)
- 18.1 Vacina contra a hepatite A e a hepatite B (1)
- 18.1 Vacina contra a poliomielite (1)
- 18.1 Vacina contra a tuberculose (BCG) (1)
- 18.1 Vacina contra o meningococo (6)
- 18.1 Vacina contra o sarampo, a papeira e a rubéola (2)
- 18.1 Vacina contra o vírus Chikungunya (vivo, atenuado) (2)
- 18.1 Vacina pneumocócica polissacárida conjugada (21-valente) (1)
- 18.1 Vacina viva contra a dengue (1)
- 18.1 Vacina viva contra a varicela (2)
- 18.3 Imunoglobulina humana contra a hepatite B (5)
- 18.3 Imunoglobulina humana contra o citomegalovírus (1)
- 18.3 Imunoglobulina humana normal (9)
- 18.3 Nirsevimab (1)

</details>

<details><summary>19. Meios de diagnóstico — 42</summary>

- 19.1.1 Io-hexol (4)
- 19.1.1 Iobitridol (1)
- 19.1.1 Iodixanol (2)
- 19.1.1 Iomeprol (3)
- 19.1.1 Iopamidol (1)
- 19.1.1 Iopromida (3)
- 19.1.1 Ioversol (1)
- 19.1.2 Sulfato de bário (3)
- 19.1.3 Piflufolastat (18F) (1)
- 19.2 Ácido gadoxético (1)
- 19.2 Gadobenato de dimeglumina (1)
- 19.2 Gadoterato de meglumina (3)
- 19.3 Hexafluoreto de enxofre (1)
- 19.4 Gaxilose (1)
- 19.4 Indocianina verde (1)
- 19.4 Tuberculina (1)
- 19.5 Florbetabeno (18F) (1)
- 19.5 Fluodesoxiglucose (18 F) (2)
- 19.5 Fluorocolina (18F) (1)
- 19.5 Fluorodopa (18F) (1)
- 19.5 Germânio (68Ge) tetracloreto (1)
- 19.5 Germânio (68Ge) tetracloreto + Gálio (68Ga) tricloreto (1)
- 19.5.3 Citrato de gálio (67Ga) (1)
- 19.5.3 Edotreotido (1)
- 19.5.3 Gozetotido (2)
- 19.5.4 Pentetreotida de índio (111In) (1)
- 19.5.5 Iodeto (131I) de sódio (2)
- 19.5.5 Ioflupano (123I) (2)
- 19.5.5 PSMA-1007 (F18) (1)
- 19.5.7 Cloreto taloso (201Tl) (2)
- 19.5.8 Besilesomab (1)
- 19.5.8 Grafite (1)
- 19.5.8 Tecnécio (99mTc) ácido oxidrónico (1)
- 19.5.8 Tecnécio (99mTc) ácido pentético (1)
- 19.5.8 Tecnécio (99mTc) albumina humana (1)
- 19.5.8 Tecnécio (99mTc) exametazima (1)
- 19.5.8 Tecnécio (99mTc) macrosalb (1)
- 19.5.8 Tecnécio (99mTc) mertiatido (2)
- 19.5.8 Tecnécio (99mTc) pertecnetato (3)
- 19.5.8 Tecnécio (99mTc) sestamibi (1)
- 19.5.8 Tecnécio (99mTc) succímero (1)
- 19.5.8 Tetrofosmina (1)

</details>

<details><summary>20. Outros produtos — 11</summary>

- 20.2 Fibrinogénio humano + Trombina humana (1)
- 20.3 Água para preparações injectáveis (6)
- 20.4 Ar medicinal (1)
- 20.4 Dióxido de carbono (1)
- 20.4 Hélio (2)
- 20.4 Monóxido de carbono + Hélio (3)
- 20.4 Monóxido de carbono + Metano + Acetileno (2)
- 20.4 Óxido nítrico (5)
- 20.4 Protóxido de azoto (5)
- 20.6 Solução para conservação de órgãos (1)
- 20.9 Dibotermina alfa (1)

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

