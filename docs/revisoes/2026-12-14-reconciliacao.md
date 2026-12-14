# Reconciliação das fichas com o PT 11.ª ed. — 2026-12-14

Gerado por `node scripts/reconciliar.mjs --externa docs/revisoes/farmacos_missing_completos_grupos_1_18.json`. Correspondência de DCI igual à do site (sem acentos, sem parênteses; variante de sal conta como a mesma DCI; associações com «+» contam à parte). Não altera fichas.

- Fichas lidas: 484 (484 ids únicos ativos no site)
- DCI na lista do PT: 1308 (305 associações)

## Leitura (escrita à mão, não gerada)

- **Duplicado real corrigido neste PR:** `colchicina` (index.html, validada pelo RG) e `colquicina` (edicao/g09.json, lote 1, não validada) eram o mesmo fármaco com grafias diferentes. Fica `colchicina`, sem alterações de conteúdo, só com a DCI «Colquicina (colchicina)» para bater com o PT; `colquicina` sai (também do atc.json). Total: 484 fichas.
- **Para o RG decidir (não aplicado):** a ficha removida tinha (a) o limite da crise de gota «máximo 6 mg por tratamento; esperar ≥ 72 h antes de novo tratamento» (FT Colchicina Seid, nreg 78947, 4.2, segundo o CodeRabbit), que falta na posologia da ficha validada; (b) interações estruturadas com claritromicina, eritromicina, ciclosporina, verapamilo, diltiazem, azitromicina, fibrato e digoxina, que a ficha validada só tem pela etiqueta `cyp3a4-forte` e `estatina`. Confirmar no RCM português (4.2, 4.3, 4.5) antes de acrescentar.
- **As 9 «mesma DCI» da secção 1.2 não são duplicações:** são formulações diferentes (oftálmica, tópica, vaginal, IV/oral) em grupos diferentes. Ficam.
- **Faltas:** 618 DCI simples e 291 associações do PT 11.ª ed. sem ficha no grupo do PT (secção 2). Destas 618, 70 têm ficha noutro grupo (arrumação ou formulação diferente: ex. naloxona, flumazenilo e desferroxamina estão no grupo 17 e o PT põe-nas em 16.3), por isso as faltas reais de DCI simples são ~548. Muitas já não têm AIM (o PT é de 2012).
- **Lista `farmacos_missing_completos_grupos_1_18.json` (935):** 38 já existem com o mesmo id, 30 com outro id no mesmo grupo, 27 noutro grupo e 40 repetidas dentro da lista. Restam 800 que são novas. Não usar diretamente: usar a secção 2 (ou o `.json` deste relatório).
- **Secção 3 (fichas fora da lista do PT):** quase todas são fármacos posteriores a 2012 (DOAC, iSGLT2, GLP-1, vacinas recentes…) ou nomes diferentes do PT (ex.: «Sulfadiazina de prata» / «Sulfadiazina prata»; «Calcipotriol + betametasona» / «Betametasona + calcipotriol»).

## 1. Duplicações

### 1.1 Ids repetidos (0)

A última definição substitui a anterior no site.


### 1.2 Mesma DCI em fichas diferentes (9)

- Moxifloxacina (`moxifloxacina`, g1 1.1.10, edicao/g01.json) · Moxifloxacina (oftálmica) (`moxifloxacina-oftalmica`, g15 15.1.1, edicao/g15.json)
- Metronidazol (`metronidazol`, g1 1.4.3, edicao/g01.json) · Metronidazol (vaginal) (`metronidazol-vaginal`, g7 7.1.2, edicao/g07.json) · Metronidazol (tópico) (`metronidazol-topico`, g13 13.4.1, edicao/g13.json)
- Aciclovir (`aciclovir`, g1 1.3.2, edicao/g01.json) · Aciclovir (pomada oftálmica) (`aciclovir-oftalmico`, g15 15.1.3, edicao/g15.json)
- Budesonida (inalada) (`budesonida-inalada`, g5 5.1.3.1, edicao/g05.json) · Budesonida (oral, intestinal) (`budesonida-oral`, g6 6.8, edicao/g06.json)
- Clotrimazol (vaginal) (`clotrimazol-vaginal`, g7 7.1.2, edicao/g07.json) · Clotrimazol (tópico) (`clotrimazol-topico`, g13 13.1.3, edicao/g13.json)
- Hidrocortisona (`hidrocortisona`, g8 8.2.2, edicao/g08.json) · Hidrocortisona (tópica) (`hidrocortisona-topica`, g13 13.5, edicao/g13.json)
- Dexametasona (`dexametasona`, g8 8.2.2, edicao/g08.json) · Dexametasona (oftálmica) (`dexametasona-oftalmica`, g15 15.2.1, edicao/g15.json)
- Cloreto de potássio (oral) (`cloreto-de-potassio-oral`, g11 11.3.2.3, edicao/g11.json) · Cloreto de potássio (injetável) (`cloreto-de-potassio-iv`, g12 12.2.4, edicao/g12.json)
- Tacrolímus (tópico) (`tacrolimus-topico`, g13 13.8.5, edicao/g13.json) · Tacrolímus (`tacrolimus`, g16 16.3, edicao/g16.json)

### 1.3 Variantes de sal/forma da mesma DCI (0)

Podem ser legítimas (ex.: formulações diferentes); confirmar caso a caso.


## 2. Cobertura do PT por grupo

«Noutro grupo» = DCI simples do PT sem ficha neste grupo mas com ficha noutro (arrumação ou formulação diferente, não necessariamente uma falta).

| Grupo | DCI no PT | Com ficha | Em falta (simples) | dos quais noutro grupo | Em falta (associações) |
|---|---|---|---|---|---|
| 1 | 124 | 52 | 63 | 2 | 9 |
| 2 | 199 | 75 | 94 | 4 | 30 |
| 3 | 141 | 58 | 45 | 1 | 38 |
| 4 | 62 | 23 | 32 | 1 | 7 |
| 5 | 51 | 22 | 15 | 2 | 14 |
| 6 | 127 | 25 | 53 | 7 | 49 |
| 7 | 50 | 15 | 29 | 6 | 6 |
| 8 | 95 | 31 | 36 | 2 | 28 |
| 9 | 80 | 28 | 38 | 0 | 14 |
| 10 | 25 | 10 | 13 | 3 | 2 |
| 11 | 40 | 2 | 19 | 3 | 19 |
| 12 | 11 | 5 | 4 | 0 | 2 |
| 13 | 125 | 16 | 62 | 12 | 47 |
| 14 | 24 | 3 | 13 | 6 | 8 |
| 15 | 79 | 14 | 48 | 15 | 17 |
| 16 | 52 | 12 | 39 | 6 | 1 |
| 18 | 21 | 7 | 14 | 0 | 0 |
| 19 | 1 | 1 | 0 | 0 | 0 |
| 20 | 1 | 0 | 1 | 0 | 0 |
| **Total** | 1308 | 399 | 618 | 70 | 291 |

### 2.1 DCI simples em falta, por grupo e subgrupo

<details><summary>Grupo 1 — 63 em falta</summary>

- 1.1.1.1 Benzilpenicilina potássica
- 1.1.1.1 Benzilpenicilina procaínica
- 1.1.1.1 Fenoximetilpenicilina
- 1.1.1.4 Piperacilina
- 1.1.1.5 Pivmecilinam
- 1.1.2.1 Cefatrizina
- 1.1.2.1 Cefradina
- 1.1.2.2 Cefaclor
- 1.1.2.2 Cefeprozil
- 1.1.2.2 Cefonicida
- 1.1.2.2 Cefoxitina
- 1.1.2.3 Cefditoreno
- 1.1.2.3 Cefetamet
- 1.1.2.3 Cefodizima sódica
- 1.1.6 Minociclina
- 1.1.7 Neomicina
- 1.1.7 Netilmicina
- 1.1.8 Espiramicina
- 1.1.8 Roxitromicina
- 1.1.8 Telitromicina
- 1.1.10 Lomefloxacina
- 1.1.10 Norfloxacina
- 1.1.10 Ofloxacina
- 1.1.10 Prulifloxacina
- 1.1.11 Ácido fusídico — **existe noutro grupo:** Ácido fusídico (tópico) (`acido-fusidico-topico`, g13 13.1.2, edicao/g13.json)
- 1.1.11 Bacitracina
- 1.1.11 Colistimetato de sódio
- 1.1.11 Lincomicina
- 1.1.12 Ácido para-aminossalicílico
- 1.1.12 Estreptomicina
- 1.1.12 Rifamicina
- 1.1.13 Dapsona
- 1.2 Cetoconazol — **existe noutro grupo:** Cetoconazol (tópico) (`cetoconazol-topico`, g13 13.1.3, edicao/g13.json)
- 1.3.1.1 Atazanavir
- 1.3.1.1 Fosamprenavir
- 1.3.1.1 Indinavir
- 1.3.1.1 Nelfinavir
- 1.3.1.1 Ritonavir
- 1.3.1.1 Saquinavir
- 1.3.1.1 Tipranavir
- 1.3.1.2 Efavirenz
- 1.3.1.2 Nevirapina
- 1.3.1.3 Abacavir
- 1.3.1.3 Adefovir
- 1.3.1.3 Didanosina
- 1.3.1.3 Emtricitabina
- 1.3.1.3 Entecavir
- 1.3.1.3 Estavudina
- 1.3.1.3 Lamivudina
- 1.3.1.3 Tenofovir
- 1.3.1.3 Zidovudina
- 1.3.1.3 Enfuvirtida
- 1.3.2 Brivudina
- 1.3.2 Lamivudina
- 1.3.2 Ribavirina
- 1.3.2 Zanamivir
- 1.4.1 Flubendazol
- 1.4.1 Piperazina
- 1.4.1 Pirantel
- 1.4.2 Cloroquina
- 1.4.2 Halofantrina
- 1.4.2 Mefloquina
- 1.4.3 Secnidazol

</details>

<details><summary>Grupo 2 — 94 em falta</summary>

- 2.2 Mepivacaína
- 2.3.2 Toxina botulínica a
- 2.4 Brometo de distigmina
- 2.5.1 Tri-hexifenidilo
- 2.5.2 Bromocriptina
- 2.5.2 Mesilato de di-hidroergocriptina
- 2.5.2 Piribedil
- 2.5.2 Selegilina
- 2.5.2 Entacapona
- 2.6 Piracetam
- 2.6 Primidona
- 2.6 Rufinamida
- 2.6 Tiagabina
- 2.6 Valproato semisódico
- 2.6 Vigabatrina
- 2.6 Zonisamida
- 2.7 Flunarizina
- 2.7 Palonossetrom
- 2.7 Tropissetrom
- 2.8 Atomoxetina
- 2.9.1 Doxilamina
- 2.9.1 Bromazepam
- 2.9.1 Brotizolam
- 2.9.1 Cetazolam
- 2.9.1 Clobazam
- 2.9.1 Clorodiazepóxido
- 2.9.1 Cloxazolam
- 2.9.1 Estazolam
- 2.9.1 Flurazepam
- 2.9.1 Halazepam
- 2.9.1 Loflazepato de etilo
- 2.9.1 Loprazolam
- 2.9.1 Mexazolam
- 2.9.1 Oxazepam
- 2.9.1 Prazepam
- 2.9.1 Temazepam
- 2.9.1 Triazolam
- 2.9.1 Buspirona
- 2.9.1 Valeriana — **existe noutro grupo:** Valeriana (Valeriana officinalis L., raiz) (`valeriana`, g21, edicao/g21.json)
- 2.9.2 Ciamemazina
- 2.9.2 Flufenazina
- 2.9.2 Flupentixol
- 2.9.2 Levomepromazina
- 2.9.2 Melperona
- 2.9.2 Paliperidona
- 2.9.2 Pimozida
- 2.9.2 Sertindol
- 2.9.2 Sulpirida
- 2.9.2 Ziprasidona
- 2.9.2 Zotepina
- 2.9.2 Zuclopentixol
- 2.9.3 Clomipramina
- 2.9.3 Dosulepina
- 2.9.3 Imipramina
- 2.9.3 Maprotilina
- 2.9.3 Mianserina
- 2.9.3 Nortriptilina
- 2.9.3 Reboxetina
- 2.9.3 Trimipramina
- 2.9.3 Moclobemida
- 2.9.3 Pirlindol
- 2.9.3 Fluvoxamina
- 2.9.3 Milnaciprano
- 2.9.3 Agomelatina
- 2.9.3 Hipericão — **existe noutro grupo:** Hipericão (Hypericum perforatum L., sumidade florida) (`hipericao`, g21, edicao/g21.json)
- 2.9.3 Oxitriptano
- 2.9.3 Tianeptina
- 2.10 Acetilsalicilato de lisina
- 2.10 Ácido acetilsalicílico — **existe noutro grupo:** Ácido acetilsalicílico (dose antiagregante) (`acido-acetilsalicilico`, g4 4.3.1.4, index.html)
- 2.10 Clonixina
- 2.10 Flupirtina
- 2.11 Almotriptano
- 2.11 Eletriptano
- 2.11 Frovatriptano
- 2.11 Naratriptano
- 2.11 Oxitriptano
- 2.11 Zolmitriptano
- 2.11 Mesilato de di-hidroergotamina
- 2.12 Hidromorfona
- 2.13.1 Galantamina
- 2.13.1 Aspartato de arginina
- 2.13.1 Citicolina
- 2.13.1 Ginkgo biloba — **existe noutro grupo:** Ginkgo (Ginkgo biloba L., folha) (`ginkgo`, g21, edicao/g21.json)
- 2.13.1 Ginseng
- 2.13.1 Hidrolisado cerebral de porco
- 2.13.1 Idebenona
- 2.13.1 Piracetam
- 2.13.1 Piritinol
- 2.13.1 Sulbutiamina
- 2.13.1 Vinburnina
- 2.13.1 Vinpocetina
- 2.13.3 Dissulfiram
- 2.13.3 Vareniclina
- 2.13.4 Modafinil

</details>

<details><summary>Grupo 3 — 45 em falta</summary>

- 3.1.2 Ubidecarenona
- 3.3 Etilefrina
- 3.4.1.1 Metolazona
- 3.4.1.1 Xipamida
- 3.4.2 Aliscireno
- 3.4.2.1 Benazepril
- 3.4.2.1 Cilazapril
- 3.4.2.1 Fosinopril
- 3.4.2.1 Imidapril
- 3.4.2.1 Quinapril
- 3.4.2.1 Trandolapril
- 3.4.2.1 Zofenopril
- 3.4.2.2 Eprosartan
- 3.4.3 Isradipina
- 3.4.3 Lacidipina
- 3.4.3 Nilvadipina
- 3.4.3 Nitrendipina
- 3.4.4.2.1 Acebutolol
- 3.4.4.2.2 Tertatolol
- 3.4.4.3 Moxonidina
- 3.4.4.3 Rilmenidina
- 3.5.1 Nicorandilo
- 3.5.2 Codergocrina
- 3.5.2 Ginkgo biloba — **existe noutro grupo:** Ginkgo (Ginkgo biloba L., folha) (`ginkgo`, g21, edicao/g21.json)
- 3.5.2 Mesilato de di-hidroergocristina
- 3.5.2 Naftidrofurilo
- 3.5.2 Nicergolina
- 3.6 Aminaftona
- 3.6 Bioflavonóides
- 3.6 Centela
- 3.6 Cromocarbo dietilamina
- 3.6 Dobesilato de cálcio
- 3.6 Escina
- 3.6 Hidrosmina
- 3.6 Oxerrutinas
- 3.6 Vaccinium myrtillus
- 3.7 Fluvastatina
- 3.7 Lovastatina
- 3.7 Pitavastatina
- 3.7 Bezafibrato
- 3.7 Ciprofibrato
- 3.7 Etofibrato
- 3.7 Ácido nicotínico
- 3.7 Colestiramina
- 3.7 Ésteres etílicos 90 do ácido

</details>

<details><summary>Grupo 4 — 32 em falta</summary>

- 4.1.1 Complexo hidróxido
- 4.1.1 Gluconato ferroso
- 4.1.1 Proteínosuccinilato de ferro
- 4.1.2 Cobamamida
- 4.1.2 Folinato de cálcio
- 4.1.2 Hidroxocobalamina — **existe noutro grupo:** Hidroxocobalamina (`hidroxocobalamina`, g17, edicao/g17.json)
- 4.1.2 Levofolinato de cálcio
- 4.1.3 Nandrolona
- 4.1.3 Piridoxina
- 4.2 Epoetina beta
- 4.2 Lenograstim
- 4.2 Molgramostim
- 4.3.1.1 Parnaparina sódica
- 4.3.1.1 Reviparina sódica
- 4.3.1.3 "heparinóide"
- 4.3.1.3 Mesoglicano sódico
- 4.3.1.3 Polisulfato sódico de pentosano
- 4.3.1.3 Sulodexida
- 4.3.1.4 Acetilsalicilato de lisina
- 4.3.1.4 Dipiridamol
- 4.3.1.4 Eptifibatido
- 4.3.1.4 Iloprost
- 4.3.1.4 Indobufeno
- 4.3.1.4 Ticlopidina
- 4.3.1.4 Triflusal
- 4.3.2 Estreptoquinase
- 4.3.2 Reteplase
- 4.3.2 Uroquinase
- 4.4.1 Ácido aminocapróico
- 4.4.1 Aprotinina
- 4.4.2 Factor viii da coagulação humana
- 4.4.2 Hemocoagulase

</details>

<details><summary>Grupo 5 — 15 em falta</summary>

- 5.1.1 Indacaterol
- 5.1.1 Procaterol
- 5.1.3.1 Fluticasona — **existe noutro grupo:** Fluticasona (nasal) (`fluticasona-nasal`, g10 10.2, edicao/g10.json)
- 5.1.3.2 Zafirlucaste
- 5.1.4 Diprofilina
- 5.1.5 Ácido cromoglícico
- 5.1.5 Cetotifeno — **existe noutro grupo:** Cetotifeno (oftálmico) (`cetotifeno-oftalmico`, g15 15.2.3, edicao/g15.json)
- 5.2.1 Butamirato
- 5.2.1 Dropropizina
- 5.2.1 Oxolamina
- 5.2.2 Bromexina
- 5.2.2 Fenspirida
- 5.2.2 Guaifenesina
- 5.2.2 Sobrerol
- 5.2.3 Erisimo officinalis

</details>

<details><summary>Grupo 6 — 53 em falta</summary>

- 6.1.1 Benzidamina
- 6.1.1 Benzocaína
- 6.1.1 Brometo de domifeno
- 6.1.1 Cloreto de cetilpiridínio
- 6.1.1 Cloreto de zinco
- 6.1.1 Cloro-hexidina — **existe noutro grupo:** Cloro-hexidina (`clorohexidina`, g13 13.1.1, edicao/g13.json)
- 6.1.1 Diclofenac — **existe noutro grupo:** Diclofenac (`diclofenac`, g9 9.1.2, edicao/g09.json)
- 6.1.1 Fluoreto de sódio
- 6.1.1 Flurbiprofeno
- 6.1.1 Fusafungina
- 6.1.1 Hexetidina
- 6.1.1 Iodeto de tibezónio
- 6.1.1 Iodopovidona — **existe noutro grupo:** Iodopovidona (`iodopovidona`, g13 13.1.1, edicao/g13.json)
- 6.1.1 Lidocaína — **existe noutro grupo:** Lidocaína (`lidocaina`, g2 2.2, edicao/g02.json)
- 6.1.1 Miconazol
- 6.1.1 Salicilato de colina
- 6.1.1 Tirotricina
- 6.1.1 Triamcinolona
- 6.1.2 Pilocarpina
- 6.2.1 Bicarbonato de sódio — **existe noutro grupo:** Bicarbonato de sódio (`bicarbonato-de-sodio`, g12 12.1.2, edicao/g12.json)
- 6.2.1 Carbonato de di-hidróxido
- 6.2.1 Fosfato de alumínio
- 6.2.1 Hidróxido de alumínio
- 6.2.1 Hidróxido de magnésio
- 6.2.1 Magaldrato
- 6.2.2.2 Cimetidina
- 6.2.2.2 Ranitidina
- 6.2.2.3 Rabeprazol
- 6.3.1 Cisaprida
- 6.3.1 Cleboprida
- 6.3.2.1.1 Parafina líquida
- 6.3.2.1.2 Glicerol
- 6.3.2.1.2 Picossulfato de sódio
- 6.3.2.1.2 Sene
- 6.3.2.1.3 Plantago afra
- 6.3.2.1.4 Lactitol
- 6.3.2.2.1 Óleo essencial de hortelã
- 6.3.2.2.3 Simeticone
- 6.4 Brometo de pinavério
- 6.4 Propinoxato
- 6.4 Tiropramida
- 6.4 Trimebutina
- 6.5 Orlistato
- 6.6 Lactobacillus acidophilus
- 6.6 Lactobacillus casei
- 6.6 Tilactase
- 6.7 Cinchocaína
- 6.7 Nitroglicerina — **existe noutro grupo:** Nitroglicerina (`nitroglicerina`, g3 3.5.1, edicao/g03.json)
- 6.8 Hidrocortisona — **existe noutro grupo:** Hidrocortisona (`hidrocortisona`, g8 8.2.2, edicao/g08.json), Hidrocortisona (tópica) (`hidrocortisona-topica`, g13 13.5, edicao/g13.json)
- 6.9.1 Ácido dimecrótico
- 6.9.1 Galium molugo
- 6.9.1 Silimarina
- 6.9.1 Trepibutona

</details>

<details><summary>Grupo 7 — 29 em falta</summary>

- 7.1.1 Estradiol — **existe noutro grupo:** Estradiol (`estradiol`, g8 8.5.1.1, edicao/g08.json)
- 7.1.1 Progesterona — **existe noutro grupo:** Progesterona (`progesterona`, g8 8.5.1.3, edicao/g08.json)
- 7.1.1 Promestrieno
- 7.1.2 Clindamicina — **existe noutro grupo:** Clindamicina (`clindamicina`, g1 1.1.11, edicao/g01.json)
- 7.1.2 Cloreto de dequalínio
- 7.1.2 Econazol
- 7.1.2 Fenticonazol
- 7.1.2 Iodopovidona — **existe noutro grupo:** Iodopovidona (`iodopovidona`, g13 13.1.1, edicao/g13.json)
- 7.1.2 Isoconazol
- 7.1.2 Sertaconazol
- 7.1.2 Tioconazol
- 7.1.3 Bacillus doederlein
- 7.1.3 Benzidamina
- 7.1.3 Policresuleno
- 7.2.3 Isoxsuprina
- 7.2.3 Salbutamol — **existe noutro grupo:** Salbutamol (`salbutamol`, g5 5.1.1, index.html)
- 7.4 Dapoxetina
- 7.4.2.1 Doxazosina — **existe noutro grupo:** Doxazosina (`doxazosina`, g3 3.4.4.1, edicao/g03.json)
- 7.4.2.1 Mepartricina
- 7.4.2.1 Serenoa repens
- 7.4.2.1 Terazosina
- 7.4.2.2 Cloreto de tróspio
- 7.4.2.2 Darifenacina
- 7.4.2.2 Flavoxato
- 7.4.2.2 Propiverina
- 7.4.2.2 Tolterrodina
- 7.4.3 Alprostadilo
- 7.4.3 Ioimbina
- 7.4.3 Vardenafil

</details>

<details><summary>Grupo 8 — 36 em falta</summary>

- 8.1.1 Prolactina
- 8.1.1 Somatropina
- 8.1.1 Tetracosactido
- 8.1.3 Bromocriptina
- 8.1.3 Cetrorrelix
- 8.1.3 Danazol
- 8.1.3 Ganirrelix
- 8.1.3 Lanreotida
- 8.1.3 Pegvisomant
- 8.1.3 Somatostatina
- 8.2.2 Betametasona — **existe noutro grupo:** Betametasona (tópica) (`betametasona-topica`, g13 13.5, edicao/g13.json)
- 8.2.2 Deflazacorte
- 8.3 Carbimazol
- 8.3 Teriparatida — **existe noutro grupo:** Teriparatida (`teriparatida`, g9 9.6.4, edicao/g09.json)
- 8.4.1.1 Insulina glulisina
- 8.4.1.3 Insulina detemir
- 8.4.2 Glipizida
- 8.4.2 Nateglinida
- 8.4.2 Saxagliptina
- 8.4.2 Vildagliptina
- 8.4.2 Acarbose
- 8.5.1.1 Tibolona
- 8.5.1.3 Didrogesterona
- 8.5.1.3 Etonogestrel
- 8.5.1.3 Medroxiprogesterona
- 8.5.1.3 Nomegestrol
- 8.5.1.3 Noretisterona
- 8.5.1.3 Promegestona
- 8.5.2 Mesterolona
- 8.5.2 Nandrolona
- 8.6 Folitropina alfa
- 8.6 Folitropina beta
- 8.6 Gonadotropina coriónica
- 8.6 Lutropina alfa
- 8.6 Menotropina
- 8.7 Clomifeno

</details>

<details><summary>Grupo 9 — 38 em falta</summary>

- 9.1.1 Ácido mefenâmico
- 9.1.1 Ácido niflúmico
- 9.1.1 Etofenamato
- 9.1.2 Bendazac
- 9.1.3 Dexibuprofeno
- 9.1.3 Flurbiprofeno
- 9.1.5 Acemetacina
- 9.1.5 Etodolac
- 9.1.5 Proglumetacina
- 9.1.6 Lornoxicam
- 9.1.6 Piroxicam
- 9.1.6 Tenoxicam
- 9.1.8 Nabumetona
- 9.1.10 Benzidamina
- 9.1.10 Capsaícina
- 9.1.10 Etofenamato
- 9.1.10 Flurbiprofeno
- 9.1.10 Picetoprofeno
- 9.1.10 Piroxicam
- 9.1.10 Proglumetacina
- 9.1.10 Salicilato de dietilamina
- 9.1.10 Salicilato de metilo
- 9.1.10 Symphytum officinale
- 9.2 Aurotiomalato de sódio
- 9.4 Ácido hialurónico
- 9.4 Condroitina
- 9.4 Diacereína
- 9.4 Glucosamina
- 9.5 Amilase
- 9.5 Bromelaína
- 9.5 Serrapeptase
- 9.6.1 Calcitonina de salmão
- 9.6.2 Ácido ibandrónico
- 9.6.3 Alfacalcidol
- 9.6.3 Calcifediol
- 9.6.3 Paricalcitol
- 9.6.4 Raloxifeno
- 9.6.4 Ranelato de estrôncio

</details>

<details><summary>Grupo 10 — 13 em falta</summary>

- 10.1.1 Cinarizina — **existe noutro grupo:** Cinarizina (`cinarizina`, g2 2.7, edicao/g02.json)
- 10.1.1 Clorofenoxamina
- 10.1.1 Di-hexazina
- 10.1.1 Difenidramina
- 10.1.1 Dimetindeno
- 10.1.1 Doxilamina
- 10.1.1 Mequitazina
- 10.1.1 Oxatomida
- 10.1.1 Prometazina
- 10.1.2 Fexofenadina
- 10.1.2 Mizolastina
- 10.2 Beclometasona — **existe noutro grupo:** Beclometasona (inalada) (`beclometasona-inalada`, g5 5.1.3.1, edicao/g05.json)
- 10.2 Budesonida — **existe noutro grupo:** Budesonida (inalada) (`budesonida-inalada`, g5 5.1.3.1, edicao/g05.json), Budesonida (oral, intestinal) (`budesonida-oral`, g6 6.8, edicao/g06.json)

</details>

<details><summary>Grupo 11 — 19 em falta</summary>

- 11.1.1.2 Aminoácidos
- 11.1.1.2 Citrulina
- 11.1.1.2 Levocarnitina
- 11.2.1.2 Glucose — **existe noutro grupo:** Glucose (`glucose`, g12 12.2.7, edicao/g12.json)
- 11.3.1.1 Alfacalcidol
- 11.3.1.1 Calcifediol
- 11.3.1.1 Calcitriol — **existe noutro grupo:** Calcitriol (`calcitriol`, g9 9.6.3, edicao/g09.json)
- 11.3.1.1 Colecalciferol — **existe noutro grupo:** Colecalciferol (`colecalciferol`, g9 9.6.3, edicao/g09.json)
- 11.3.1.1 Alfatocoferol
- 11.3.1.2 Cocarboxilase
- 11.3.1.2 Pangamato de cálcio
- 11.3.1.2 Ácido ascórbico
- 11.3.1.3 Multivitaminas
- 11.3.1.3 Vitaminas do complexo b
- 11.3.2.1.1 Acetato de cálcio
- 11.3.2.1.2 Aspartato de magnésio
- 11.3.2.1.2 Cloreto de magnésio
- 11.3.2.1.2 Pidolato de magnésio
- 11.3.2.2 Fluoreto de sódio

</details>

<details><summary>Grupo 12 — 4 em falta</summary>

- 12.2.1 Cloreto de cálcio
- 12.2.3 Cloreto de magnésio
- 12.2.8 Electrólitos
- 12.7.2 Polistireno sulfonato de sódio

</details>

<details><summary>Grupo 13 — 62 em falta</summary>

- 13.1.1 Cetrimida
- 13.1.1 Cloreto de benzalcónio
- 13.1.1 Peróxido de hidrogénio
- 13.1.2 Nitrofural
- 13.1.2 Retapamulina
- 13.1.2 Sulfadiazina prata
- 13.1.3 Amorolfina
- 13.1.3 Bifonazol
- 13.1.3 Ciclopirox
- 13.1.3 Econazol
- 13.1.3 Fenticonazol
- 13.1.3 Miconazol
- 13.1.3 Omoconazol
- 13.1.3 Piritiona zinco
- 13.1.3 Sertaconazol
- 13.1.3 Sulfureto de selénio
- 13.1.3 Terbinafina — **existe noutro grupo:** Terbinafina (`terbinafina`, g1 1.2, edicao/g01.json)
- 13.1.3 Tioconazol
- 13.1.3 Tolnaftato
- 13.1.4 Aciclovir — **existe noutro grupo:** Aciclovir (`aciclovir`, g1 1.3.2, edicao/g01.json), Aciclovir (pomada oftálmica) (`aciclovir-oftalmico`, g15 15.1.3, edicao/g15.json)
- 13.1.4 Penciclovir
- 13.1.4 Tromantadina
- 13.1.5 Benzoato de benzilo
- 13.1.5 Crotamiton
- 13.1.5 Fenotrina
- 13.2.1 Óleo de soja
- 13.3.1 Alcatrão mineral
- 13.3.1 Calcipotriol
- 13.3.1 Calcitriol — **existe noutro grupo:** Calcitriol (`calcitriol`, g9 9.6.3, edicao/g09.json)
- 13.3.1 Ditranol
- 13.3.1 Tacalcitol
- 13.3.2 Acitretina
- 13.4.2.1 Ácido azelaico
- 13.4.2.1 Adapaleno
- 13.4.2.1 Clindamicina — **existe noutro grupo:** Clindamicina (`clindamicina`, g1 1.1.11, edicao/g01.json)
- 13.4.2.1 Eritromicina — **existe noutro grupo:** Eritromicina (`eritromicina`, g1 1.1.8, edicao/g01.json)
- 13.4.2.1 Peróxido de benzoílo
- 13.4.2.1 Tretinoína
- 13.5 Acetonido de fluocinolona
- 13.5 Butirato de hidrocortisona
- 13.5 Clobetasona
- 13.5 Desonida
- 13.5 Dexametasona — **existe noutro grupo:** Dexametasona (`dexametasona`, g8 8.2.2, edicao/g08.json), Dexametasona (oftálmica) (`dexametasona-oftalmica`, g15 15.2.1, edicao/g15.json)
- 13.5 Difluocortolona
- 13.5 Fluticasona — **existe noutro grupo:** Fluticasona (nasal) (`fluticasona-nasal`, g10 10.2, edicao/g10.json)
- 13.5 Mometasona — **existe noutro grupo:** Mometasona (nasal) (`mometasona-nasal`, g10 10.2, edicao/g10.json)
- 13.5 Probutato de hidrocortisona
- 13.7 Centela
- 13.7 Dexpantenol
- 13.7 Óxido de zinco
- 13.8 Diclofenac — **existe noutro grupo:** Diclofenac (`diclofenac`, g9 9.1.2, edicao/g09.json)
- 13.8 Hidroquinona
- 13.8.1 Colagenase
- 13.8.2 Clemastina — **existe noutro grupo:** Clemastina (`clemastina`, g10 10.1.1, edicao/g10.json)
- 13.8.2 Clorofenoxamina
- 13.8.2 Dimetindeno
- 13.8.2 Prometazina
- 13.8.2 Lidocaína — **existe noutro grupo:** Lidocaína (`lidocaina`, g2 2.2, edicao/g02.json)
- 13.8.3 Ácido salicílico
- 13.8.4 Finasterida — **existe noutro grupo:** Finasterida (`finasterida`, g7 7.4.2.1, edicao/g07.json)
- 13.8.4 Minoxidil
- 13.8.5 Pimecrolímus

</details>

<details><summary>Grupo 14 — 13 em falta</summary>

- 14.1.1 Fenilefrina
- 14.1.1 Tramazolina
- 14.1.1 Xilometazolina
- 14.1.2 Beclometasona — **existe noutro grupo:** Beclometasona (inalada) (`beclometasona-inalada`, g5 5.1.3.1, edicao/g05.json)
- 14.1.2 Budesonida — **existe noutro grupo:** Budesonida (inalada) (`budesonida-inalada`, g5 5.1.3.1, edicao/g05.json), Budesonida (oral, intestinal) (`budesonida-oral`, g6 6.8, edicao/g06.json)
- 14.1.2 Fluticasona — **existe noutro grupo:** Fluticasona (nasal) (`fluticasona-nasal`, g10 10.2, edicao/g10.json)
- 14.1.2 Furoato de fluticasona
- 14.1.2 Mometasona — **existe noutro grupo:** Mometasona (nasal) (`mometasona-nasal`, g10 10.2, edicao/g10.json)
- 14.1.3 Levocabastina
- 14.1.4 Ácido cromoglícico
- 14.1.4 Cetotifeno — **existe noutro grupo:** Cetotifeno (oftálmico) (`cetotifeno-oftalmico`, g15 15.2.3, edicao/g15.json)
- 14.2 Dexametasona — **existe noutro grupo:** Dexametasona (`dexametasona`, g8 8.2.2, edicao/g08.json), Dexametasona (oftálmica) (`dexametasona-oftalmica`, g15 15.2.1, edicao/g15.json)
- 14.2 Ofloxacina

</details>

<details><summary>Grupo 15 — 48 em falta</summary>

- 15.1.1 Ácido fusídico — **existe noutro grupo:** Ácido fusídico (tópico) (`acido-fusidico-topico`, g13 13.1.2, edicao/g13.json)
- 15.1.1 Azitromicina — **existe noutro grupo:** Azitromicina (`azitromicina`, g1 1.1.8, index.html)
- 15.1.1 Ciprofloxacina — **existe noutro grupo:** Ciprofloxacina (`ciprofloxacina`, g1 1.1.10, index.html)
- 15.1.1 Gentamicina — **existe noutro grupo:** Gentamicina (`gentamicina`, g1 1.1.7, edicao/g01.json)
- 15.1.1 Levofloxacina — **existe noutro grupo:** Levofloxacina (`levofloxacina`, g1 1.1.10, edicao/g01.json)
- 15.1.1 Norfloxacina
- 15.1.1 Ofloxacina
- 15.1.1 Oxitetraciclina
- 15.1.2 Clotrimazol — **existe noutro grupo:** Clotrimazol (vaginal) (`clotrimazol-vaginal`, g7 7.1.2, edicao/g07.json), Clotrimazol (tópico) (`clotrimazol-topico`, g13 13.1.3, edicao/g13.json)
- 15.1.3 Ganciclovir
- 15.2.1 Fluorometolona
- 15.2.1 Prednisolona — **existe noutro grupo:** Prednisolona (`prednisolona`, g8 8.2.2, index.html)
- 15.2.1 Rimexolona
- 15.2.2 Bendazac
- 15.2.2 Cetorolac
- 15.2.2 Diclofenac — **existe noutro grupo:** Diclofenac (`diclofenac`, g9 9.1.2, edicao/g09.json)
- 15.2.2 Flurbiprofeno
- 15.2.2 Indometacina — **existe noutro grupo:** Indometacina (`indometacina`, g9 9.1.5, edicao/g09.json)
- 15.2.3 Ácido cromoglícico
- 15.2.3 Ácido espaglúmico
- 15.2.3 Azelastina — **existe noutro grupo:** Azelastina (nasal) (`azelastina-nasal`, g14 14.1.3, edicao/g14.json)
- 15.2.3 Emedastina
- 15.2.3 Epinastina
- 15.2.3 Fenilefrina
- 15.2.3 Levocabastina
- 15.2.3 Nedocromil
- 15.2.3 Oximetazolina — **existe noutro grupo:** Oximetazolina (`oximetazolina`, g14 14.1.1, edicao/g14.json)
- 15.2.3 Tetrizolina
- 15.3.1 Fenilefrina
- 15.3.2 Atropina — **existe noutro grupo:** Atropina (`atropina`, g17, edicao/g17.json)
- 15.3.2 Ciclopentolato
- 15.4.2 Apraclonidina
- 15.4.2 Clonidina — **existe noutro grupo:** Clonidina (`clonidina`, g3 3.4.4.3, edicao/g03.json)
- 15.4.3 Betaxolol
- 15.4.3 Carteolol
- 15.4.3 Levobunolol
- 15.4.4 Bimatoprost
- 15.4.4 Tafluprost
- 15.4.5 Acetazolamida — **existe noutro grupo:** Acetazolamida (`acetazolamida`, g3 3.4.1.4, edicao/g03.json)
- 15.4.5 Brinzolamida
- 15.6.1 Acetilcisteína — **existe noutro grupo:** Acetilcisteína (`acetilcisteina`, g5 5.2.2, edicao/g05.json)
- 15.6.1 Álcool polivinílico
- 15.6.1 Carbómero
- 15.6.1 Hipromelose
- 15.6.1 Povidona
- 15.6.3 Água de hamamelis
- 15.6.3 Pirenoxina
- 15.6.3 Retinol

</details>

<details><summary>Grupo 16 — 39 em falta</summary>

- 16.1.1 Bussulfano
- 16.1.1 Ciclofosfamida
- 16.1.1 Estramustina
- 16.1.3 Fluorouracilo
- 16.1.3 Metotrexato — **existe noutro grupo:** Metotrexato (`metotrexato`, g9 9.2, edicao/g09.json)
- 16.1.5 Etoposido
- 16.1.5 Teniposido
- 16.1.8 Lapatinib
- 16.2.1.3 Medroxiprogesterona
- 16.2.1.3 Megestrol
- 16.2.1.3 Buserrelina
- 16.2.1.3 Triptorrelina
- 16.2.2.2 Ciproterona
- 16.2.2.2 Flutamida
- 16.2.2.2 Nilutamida
- 16.2.2.3 Exemestano
- 16.2.2.5 Degarrelix
- 16.3 Acetato de glatirâmero
- 16.3 Ácido micofenólico
- 16.3 Everolímus
- 16.3 Glicofosfopeptical
- 16.3 Golimumab
- 16.3 Interferão alfa-2a
- 16.3 Interferão alfa-2b
- 16.3 Interferão beta-1a
- 16.3 Interferão beta-1b
- 16.3 Interferão gama-1b
- 16.3 Leflunomida — **existe noutro grupo:** Leflunomida (`leflunomida`, g9 9.2, edicao/g09.json)
- 16.3 Peginterferão alfa-2a
- 16.3 Peginterferão alfa-2b
- 16.3 Sirolímus
- 16.3 Acetilcisteína — **existe noutro grupo:** Acetilcisteína (`acetilcisteina`, g5 5.2.2, edicao/g05.json)
- 16.3 Desferroxamina — **existe noutro grupo:** Desferroxamina (`desferroxamina`, g17, edicao/g17.json)
- 16.3 Flumazenilo — **existe noutro grupo:** Flumazenilo (`flumazenilo`, g17, edicao/g17.json)
- 16.3 Folinato de cálcio
- 16.3 Levofolinato de cálcio
- 16.3 Mesna
- 16.3 Naloxona — **existe noutro grupo:** Naloxona (`naloxona`, g17, index.html)
- 16.3 Penicilamina

</details>

<details><summary>Grupo 18 — 14 em falta</summary>

- 18.1 Vacina adsorvida pneumocócica
- 18.1 Vacina contra a difteria,
- 18.1 Vacina contra o haemophilus
- 18.1 Vacina contra o meningococo
- 18.1 Vacina contra o papilomavírus
- 18.1 Vacina inactivada contra a
- 18.1 Vacina inactivada contra a raiva
- 18.1 Vacina pneumocócica poliosídica
- 18.1 Vacina viva contra o rotavírus
- 18.1 Vacina viva contra o sarampo
- 18.2 Lisado de colibacilos
- 18.2 Lisado de escherichia coli
- 18.2 Lisados polibacterianos
- 18.3 Imunoglobulina humana contra

</details>

<details><summary>Grupo 20 — 1 em falta</summary>

- 20.9 Phleum pratense

</details>

## 3. Fichas sem correspondência na lista do PT (grupos 1–20): 97

DCI com outro nome no PT, grupo diferente ou fora da 11.ª ed.

- Apixabano (`apixabano`, g4 4.3.1.2, index.html)
- Empagliflozina (`empagliflozina`, g8 8.4.2, index.html)
- Naloxona (`naloxona`, g17, index.html)
- Cefepima (`cefepima`, g1 1.1.2.4, edicao/g01.json)
- Meropenem (`meropenem`, g1 1.1.4, edicao/g01.json)
- Ivermectina (`ivermectina`, g1 1.4.1, edicao/g01.json)
- Artemeter + lumefantrina (`artemeter-lumefantrina`, g1 1.4.2, edicao/g01.json)
- Propofol (`propofol`, g2 2.1, edicao/g02.json)
- Cetamina (`cetamina`, g2 2.1, edicao/g02.json)
- Etomidato (`etomidato`, g2 2.1, edicao/g02.json)
- Rocurónio (`rocuronio`, g2 2.3.2, edicao/g02.json)
- Suxametónio (`suxametonio`, g2 2.3.2, edicao/g02.json)
- Oxicodona (`oxicodona`, g2 2.12, edicao/g02.json)
- Tapentadol (`tapentadol`, g2 2.12, edicao/g02.json)
- Metadona (`metadona`, g2 2.13.3, edicao/g02.json)
- Adenosina (`adenosina`, g3 3.2.5, edicao/g03.json)
- Noradrenalina (`noradrenalina`, g3 3.3, edicao/g03.json)
- Dobutamina (`dobutamina`, g3 3.3, edicao/g03.json)
- Hidroclorotiazida (`hidroclorotiazida`, g3 3.4.1.1, edicao/g03.json)
- Torasemida (`torasemida`, g3 3.4.1.2, edicao/g03.json)
- Acetazolamida (`acetazolamida`, g3 3.4.1.4, edicao/g03.json)
- Manitol (`manitol`, g3 3.4.1.5, edicao/g03.json)
- Sacubitril + valsartan (`sacubitril-valsartan`, g3 3.4.2.2, edicao/g03.json)
- Labetalol (`labetalol`, g3 3.4.4.2.3, edicao/g03.json)
- Doxazosina (`doxazosina`, g3 3.4.4.1, edicao/g03.json)
- Urapidil (`urapidil`, g3 3.4.4.1, edicao/g03.json)
- Hidralazina (`hidralazina`, g3 3.4.5, edicao/g03.json)
- Ranolazina (`ranolazina`, g3 3.5.1, edicao/g03.json)
- Evolocumab (`evolocumab`, g3 3.7, edicao/g03.json)
- Alirocumab (`alirocumab`, g3 3.7, edicao/g03.json)
- Ácido bempedoico (`acido-bempedoico`, g3 3.7, edicao/g03.json)
- Ésteres etílicos de ácidos ómega-3 (`omega-3`, g3 3.7, edicao/g03.json)
- Complexo de hidróxido férrico-sacarose (`ferro-sacarose`, g4 4.1.1, edicao/g04.json)
- Darbepoetina alfa (`darbepoetina-alfa`, g4 4.2, edicao/g04.json)
- Edoxabano (`edoxabano`, g4 4.3.1.2, edicao/g04.json)
- Prasugrel (`prasugrel`, g4 4.3.1.4, edicao/g04.json)
- Ácido tranexâmico (`acido-tranexamico`, g4 4.4.1, edicao/g04.json)
- Complexo protrombínico humano (`complexo-protrombinico`, g4 4.4.2, edicao/g04.json)
- Idarucizumab (`idarucizumab`, g4 4.4.2, edicao/g04.json)
- Umeclidínio + vilanterol (`umeclidinio-vilanterol`, g5 5.1.2, edicao/g05.json)
- Roflumilaste (`roflumilaste`, g5 5.1.3, edicao/g05.json)
- Ispagula (Plantago ovata) (`plantago-ovata`, g6 6.3.2.1.3, edicao/g06.json)
- Mirabegrom (`mirabegrom`, g7 7.4.2.2, edicao/g07.json)
- Vibegrom (`vibegrom`, g7 7.4.2.2, edicao/g07.json)
- Fludrocortisona (`fludrocortisona`, g8 8.2.1, edicao/g08.json)
- Linagliptina (`linagliptina`, g8 8.4.2, edicao/g08.json)
- Dapagliflozina (`dapagliflozina`, g8 8.4.2, edicao/g08.json)
- Semaglutido (`semaglutido`, g8 8.4.2, edicao/g08.json)
- Dulaglutido (`dulaglutido`, g8 8.4.2, edicao/g08.json)
- Liraglutido (`liraglutido`, g8 8.4.2, edicao/g08.json)
- Tirzepatida (`tirzepatida`, g8 8.4.2, edicao/g08.json)
- Terlipressina (`terlipressina`, g8 8.1.2, edicao/g08.json)
- Insulina degludec (`insulina-degludec`, g8 8.4.1.3, edicao/g08.json)
- Levonorgestrel + etinilestradiol (`etinilestradiol-levonorgestrel`, g8 8.5.1.2, edicao/g08.json)
- Febuxostate (`febuxostate`, g9 9.3, edicao/g09.json)
- Denosumab (`denosumab`, g9 9.6.4, edicao/g09.json)
- Bilastina (`bilastina`, g10 10.1.2, edicao/g10.json)
- Mometasona (nasal) (`mometasona-nasal`, g10 10.2, edicao/g10.json)
- Magnésio (oral; pidolato, aspartato, cloreto) (`magnesio-oral`, g11 11.3.2.1.2, edicao/g11.json)
- Tiamina (`tiamina`, g11 11.3.1.2, edicao/g11.json)
- Sais de reidratação oral (`sais-de-rehidratacao-oral`, g11 11.3.2.4, edicao/g11.json)
- Solução de Ringer lactato (`lactato-de-ringer`, g12 12.2.8, edicao/g12.json)
- Bicarbonato de sódio (`bicarbonato-de-sodio`, g12 12.1.2, edicao/g12.json)
- Gluconato de cálcio (`gluconato-de-calcio`, g12 12.2.1, edicao/g12.json)
- Sulfato de magnésio (`sulfato-de-magnesio`, g12 12.2.3, edicao/g12.json)
- Fosfato de potássio (injetável) (`fosfato-de-potassio`, g12 12.2.2, edicao/g12.json)
- Albumina humana (`albumina-humana`, g12 12.6, edicao/g12.json)
- Ciclossilicato de zircónio sódico (`ciclossilicato-de-zirconio`, g12 12.7.2, edicao/g12.json)
- Patirómero (`patiromero`, g12 12.7.2, edicao/g12.json)
- Sulfadiazina de prata (`sulfadiazina-de-prata`, g13 13.1.2, edicao/g13.json)
- Calcipotriol + betametasona (`calcipotriol-betametasona`, g13 13.3.1, edicao/g13.json)
- Tacrolímus (`tacrolimus`, g16 16.3, edicao/g16.json)
- Hidroxicarbamida (`hidroxiureia`, g16 16.1.9, edicao/g16.json)
- Capecitabina (`capecitabina`, g16 16.1.3, edicao/g16.json)
- Flumazenilo (`flumazenilo`, g17, edicao/g17.json)
- Carvão ativado (`carvao-ativado`, g17, edicao/g17.json)
- Atropina (`atropina`, g17, edicao/g17.json)
- Hidroxocobalamina (`hidroxocobalamina`, g17, edicao/g17.json)
- Emulsão lipídica 20% (`emulsao-lipidica`, g17, edicao/g17.json)
- Sugamadex (`sugamadex`, g17, edicao/g17.json)
- Sulfato de protamina (`protamina`, g17, edicao/g17.json)
- Desferroxamina (`desferroxamina`, g17, edicao/g17.json)
- Fragmentos Fab antidigoxina (`anticorpos-antidigoxina`, g17, edicao/g17.json)
- Azul de metileno (`azul-de-metileno`, g17, edicao/g17.json)
- Dantroleno (`dantroleno`, g17, edicao/g17.json)
- Vacina contra o tétano e a difteria (Td) (`vacina-td`, g18 18.1, edicao/g18.json)
- Vacina pneumocócica conjugada (`vacina-pneumococica`, g18 18.1, edicao/g18.json)
- Vacina contra a febre tifoide (`vacina-febre-tifoide`, g18 18.1, edicao/g18.json)
- Vacina contra a febre amarela (`vacina-febre-amarela`, g18 18.1, edicao/g18.json)
- Vacina contra a raiva (`vacina-raiva`, g18 18.1, edicao/g18.json)
- Vacina contra o herpes zóster (recombinante) (`vacina-herpes-zoster`, g18 18.1, edicao/g18.json)
- Vacina contra o vírus sincicial respiratório (`vacina-vsr`, g18 18.1, edicao/g18.json)
- Vacina meningocócica conjugada ACWY (`vacina-meningococica-acwy`, g18 18.1, edicao/g18.json)
- Ioexol (`ioexol`, g19 19.1.1, edicao/g19.json)
- Gadobutrol (`gadobutrol`, g19 19.2, edicao/g19.json)
- Oxigénio medicinal (`oxigenio`, g20 20.4, edicao/g20.json)
- Protóxido de azoto + oxigénio (50/50) (`oxigenio-protoxido-azoto`, g20 20.4, edicao/g20.json)

## 4. Lista externa `docs/revisoes/farmacos_missing_completos_grupos_1_18.json` (935 entradas)

| Classificação | N.º |
|---|---|
| Id já existe no site (mesma DCI e grupo) | 38 |
| Nova, mas o id já é usado por outra ficha | 0 |
| DCI já coberta no mesmo grupo (id diferente) | 30 |
| DCI existe noutro grupo | 27 |
| Repetida dentro da lista | 40 |
| Fora da lista do PT do grupo | 0 |
| **Realmente nova** | **800** |

<details><summary>DCI já coberta no mesmo grupo (30)</summary>

- Amoxicilina + ácido clavulânico (`amoxicilina-acido-clavulanico`, g1 1.1.5)
- Atovaquona + proguanilo (`atovaquona-+-proguanilo`, g1 1.4.2)
- Paracetamol (`paracetamol-+-tiocolquicosido`, g2 2.10)
- Metamizol magnésico (`metamizol-magnesico`, g2 2.10)
- Enoxaparina sódica (`enoxaparina-sodica`, g4 4.3.1.1)
- Beclometasona (`beclometasona`, g5 5.1.3.1)
- Budesonida (`budesonida`, g5 5.1.3.1)
- Alginato de sódio + bicarbonato (`alginato-de-sodio-+-bicarbonato`, g6 6.2.1)
- Macrogol e outras associaçôes (`macrogol-e-outras-associacoes`, g6 6.3.2.1.4)
- Budesonida (`budesonida`, g6 6.8)
- Estriol (`estriol`, g7 7.1.1)
- Clotrimazol (`clotrimazol`, g7 7.1.2)
- Levotiroxina sódica (`levotiroxina-sodica`, g8 8.3)
- Ibuprofeno (`dexibuprofeno`, g9 9.1)
- Fluticasona (`fluticasona`, g10 10.2)
- Cloreto de potássio (`cloreto-de-potassio`, g11 11.3.2.3)
- Cloreto de potássio (`cloreto-de-potassio`, g12 12.2.4)
- Ácido fusídico (`acido-fusidico`, g13 13.1.2)
- Cetoconazol (`cetoconazol`, g13 13.1.3)
- Clotrimazol (`clotrimazol`, g13 13.1.3)
- Betametasona (`betametasona`, g13 13.5)
- Azelastina (`azelastina`, g14 14.1.3)
- Cloranfenicol (`cloranfenicol`, g15 15.1.1)
- Tobramicina (`tobramicina`, g15 15.1.1)
- Cetotifeno (`cetotifeno`, g15 15.2.3)
- Timolol (`timolol`, g15 15.4.3)
- Vacina contra a cólera (`vacina-contra-a-colera`, g18 18.1)
- Vacina contra a encefalite (`vacina-contra-a-encefalite`, g18 18.1)
- Vacina contra a hepatite a e (`vacina-contra-a-hepatite-a-e`, g18 18.1)
- Imunoglobulina humana (`imunoglobulina-humana`, g18 18.3)

</details>

<details><summary>DCI existe noutro grupo (27)</summary>

- Ácido fusídico (`acido-fusidico`, g1 1.1.11)
- Cetoconazol (`cetoconazol`, g1 1.2)
- Valeriana (`valeriana`, g2 2.9.1)
- Hipericão (`hipericao`, g2 2.9.3)
- Ácido acetilsalicílico (`acido-acetilsalicilico`, g2 2.10)
- Ginkgo biloba (`ginkgo-biloba`, g2 2.13.1)
- Ginkgo biloba (`ginkgo-biloba`, g3 3.5.2)
- Fluticasona (`fluticasona`, g5 5.1.3.1)
- Cetotifeno (`cetotifeno`, g5 5.1.5)
- Salbutamol (`salbutamol`, g7 7.2.3)
- Betametasona (`betametasona`, g8 8.2.2)
- Beclometasona (`beclometasona`, g10 10.2)
- Budesonida (`budesonida`, g10 10.2)
- Fluticasona (`fluticasona`, g13 13.5)
- Mometasona (`mometasona`, g13 13.5)
- Beclometasona (`beclometasona`, g14 14.1.2)
- Budesonida (`budesonida`, g14 14.1.2)
- Fluticasona (`fluticasona`, g14 14.1.2)
- Mometasona (`mometasona`, g14 14.1.2)
- Cetotifeno (`cetotifeno`, g14 14.1.4)
- Ácido fusídico (`acido-fusidico`, g15 15.1.1)
- Azitromicina (`azitromicina`, g15 15.1.1)
- Ciprofloxacina (`ciprofloxacina`, g15 15.1.1)
- Clotrimazol (`clotrimazol`, g15 15.1.2)
- Prednisolona (`prednisolona`, g15 15.2.1)
- Azelastina (`azelastina`, g15 15.2.3)
- Naloxona (`naloxona`, g16 16.3)

</details>

<details><summary>Repetida dentro da lista (40)</summary>

- Paracetamol (`acido-acetilsalicilico-+-paracetamol-+-acido-ascorbico`, g2 2.10)
- Paracetamol (`clorofeniramina-+-paracetamol`, g2 2.10)
- Paracetamol (`paracetamol`, g2 2.10)
- Paracetamol (`paracetamol-+-acido-ascorbico`, g2 2.10)
- Paracetamol (`paracetamol-+-bromofeniramina`, g2 2.10)
- Paracetamol (`paracetamol-+-cafeina`, g2 2.10)
- Paracetamol (`paracetamol-+-clorofenamina-+-fenilefrina`, g2 2.10)
- Paracetamol (`paracetamol-+-codeina`, g2 2.10)
- Paracetamol (`paracetamol-+-mepiramina-+-cafeina`, g2 2.10)
- Paracetamol (`paracetamol-+-propifenazona-+-cafeina`, g2 2.10)
- Paracetamol (`paracetamol-+-pseudoefedrina`, g2 2.10)
- Oxitriptano (`oxitriptano-2`, g2 2.11)
- Paracetamol (`ergotamina-+-paracetamol-+-beladona-alcaloides-+-cafeina`, g2 2.10)
- Paracetamol (`paracetamol-+-codeina-+-buclizina`, g2 2.10)
- Paracetamol (`tramadol-+-paracetamol`, g2 2.10)
- Piracetam (`piracetam-2`, g2 2.13.1)
- Amlodipina + olmesartan (`amlodipina-+-olmesartan-2`, g3 3.4.3)
- Amlodipina + valsartan (`amlodipina-+-valsartan-2`, g3 3.4.3)
- Enalapril + lercanidipina (`enalapril-+-lercanidipina-2`, g3 3.4.3)
- Perindopril + amlodipina (`perindopril-+-amlodipina-2`, g3 3.4.3)
- Amlodipina (`amlodipina-2`, g3 3.5.1)
- Brometo de ipratrópio + fenoterol (`brometo-de-ipratropio-+-fenoterol-2`, g5 5.1.2)
- Brometo de ipratrópio + salbutamol (`brometo-de-ipratropio-+-salbutamol-2`, g5 5.1.2)
- Ambroxol + clenbuterol (`ambroxol-+-clenbuterol-2`, g5 5.2.2)
- Loperamida + simeticone (`loperamida-+-simeticone-2`, g6 6.3.2.2.3)
- Pancreatina + dimeticone (`pancreatina-+-dimeticone-2`, g6 6.6)
- Insulina humana (`insulina-humana-2`, g8 8.4.1.2)
- Metformina (`glibenclamida-+-metformina`, g8 8.1)
- Metformina (`metformina-+-pioglitazona`, g8 8.1)
- Metformina (`metformina-+-sitagliptina`, g8 8.1)
- Metformina (`metformina-+-vildagliptina`, g8 8.1)
- Dienogest + valerato de estradiol (`dienogest-+-valerato-de-estradiol-2`, g8 8.5.1.2)
- Ibuprofeno (`ibuprofeno`, g9 9.1)
- Etofenamato (`etofenamato-2`, g9 9.1.10)
- Flurbiprofeno (`flurbiprofeno-2`, g9 9.1.10)
- Ibuprofeno (`ibuprofeno-2`, g9 9.1)
- Piroxicam (`piroxicam-2`, g9 9.1.10)
- Proglumetacina (`proglumetacina-2`, g9 9.1.10)
- Acetato de cálcio + carbonato (`acetato-de-calcio-+-carbonato-2`, g11 11.3.2.1.2)
- Fenilefrina (`fenilefrina-2`, g15 15.3.1)

</details>

<details><summary>Nova, mas o id já é usado por outra ficha (0)</summary>


</details>

<details><summary>Fora da lista do PT do grupo (0)</summary>


</details>

<details><summary>Realmente nova (800)</summary>

- Ofloxacina (`ofloxacina`, g1 1.1.10)
- Cefoxitina (`cefoxitina`, g1 1.1.2.2)
- Benzilpenicilina benzatínica + benzilpenicilina potássica + benzilpenicilina procaínica (`benzilpenicilina-benzatinica-+-benzilpenicilina-potassica-+-benzilpenicilina-procainica`, g1 1.1.1.1)
- Benzilpenicilina potássica (`benzilpenicilina-potassica`, g1 1.1.1.1)
- Benzilpenicilina procaínica (`benzilpenicilina-procainica`, g1 1.1.1.1)
- Fenoximetilpenicilina (`fenoximetilpenicilina`, g1 1.1.1.1)
- Piperacilina (`piperacilina`, g1 1.1.1.4)
- Pivmecilinam (`pivmecilinam`, g1 1.1.1.5)
- Cefatrizina (`cefatrizina`, g1 1.1.2.1)
- Cefradina (`cefradina`, g1 1.1.2.1)
- Cefaclor (`cefaclor`, g1 1.1.2.2)
- Cefeprozil (`cefeprozil`, g1 1.1.2.2)
- Cefonicida (`cefonicida`, g1 1.1.2.2)
- Cefditoreno (`cefditoreno`, g1 1.1.2.3)
- Cefetamet (`cefetamet`, g1 1.1.2.3)
- Cefodizima sódica (`cefodizima-sodica`, g1 1.1.2.3)
- Minociclina (`minociclina`, g1 1.1.6)
- Bacitracina + neomicina (`bacitracina-+-neomicina`, g1 1.1.7)
- Neomicina (`neomicina`, g1 1.1.7)
- Netilmicina (`netilmicina`, g1 1.1.7)
- Espiramicina (`espiramicina`, g1 1.1.8)
- Roxitromicina (`roxitromicina`, g1 1.1.8)
- Telitromicina (`telitromicina`, g1 1.1.8)
- Lomefloxacina (`lomefloxacina`, g1 1.1.10)
- Norfloxacina (`norfloxacina`, g1 1.1.10)
- Prulifloxacina (`prulifloxacina`, g1 1.1.10)
- Bacitracina (`bacitracina`, g1 1.1.11)
- Colistimetato de sódio (`colistimetato-de-sodio`, g1 1.1.11)
- Lincomicina (`lincomicina`, g1 1.1.11)
- Ácido para-aminossalicílico (`acido-para-aminossalicilico`, g1 1.1.12)
- Estreptomicina (`estreptomicina`, g1 1.1.12)
- Isoniazida + pirazinamida + rifampicina (`isoniazida-+-pirazinamida-+-rifampicina`, g1 1.1.12)
- Rifamicina (`rifamicina`, g1 1.1.12)
- Dapsona (`dapsona`, g1 1.1.13)
- Atazanavir (`atazanavir`, g1 1.3.1.1)
- Fosamprenavir (`fosamprenavir`, g1 1.3.1.1)
- Indinavir (`indinavir`, g1 1.3.1.1)
- Lopinavir + ritonavir (`lopinavir-+-ritonavir`, g1 1.3.1.1)
- Nelfinavir (`nelfinavir`, g1 1.3.1.1)
- Ritonavir (`ritonavir`, g1 1.3.1.1)
- Saquinavir (`saquinavir`, g1 1.3.1.1)
- Tipranavir (`tipranavir`, g1 1.3.1.1)
- Efavirenz (`efavirenz`, g1 1.3.1.2)
- Nevirapina (`nevirapina`, g1 1.3.1.2)
- Abacavir (`abacavir`, g1 1.3.1.3)
- Abacavir + lamivudina (`abacavir-+-lamivudina`, g1 1.3.1.3)
- Abacavir + lamivudina + zidovudina (`abacavir-+-lamivudina-+-zidovudina`, g1 1.3.1.3)
- Adefovir (`adefovir`, g1 1.3.1.3)
- Didanosina (`didanosina`, g1 1.3.1.3)
- Emtricitabina (`emtricitabina`, g1 1.3.1.3)
- Emtricitabina + tenofovir (`emtricitabina-+-tenofovir`, g1 1.3.1.3)
- Entecavir (`entecavir`, g1 1.3.1.3)
- Estavudina (`estavudina`, g1 1.3.1.3)
- Lamivudina (`lamivudina`, g1 1.3.1.3)
- Lamivudina + zidovudina (`lamivudina-+-zidovudina`, g1 1.3.1.3)
- Tenofovir (`tenofovir`, g1 1.3.1.3)
- Zidovudina (`zidovudina`, g1 1.3.1.3)
- Enfuvirtida (`enfuvirtida`, g1 1.3.1.3)
- Brivudina (`brivudina`, g1 1.3.2)
- Ribavirina (`ribavirina`, g1 1.3.2)
- Zanamivir (`zanamivir`, g1 1.3.2)
- Flubendazol (`flubendazol`, g1 1.4.1)
- Piperazina (`piperazina`, g1 1.4.1)
- Pirantel (`pirantel`, g1 1.4.1)
- Artesunato + mefloquina (`artesunato-+-mefloquina`, g1 1.4.2)
- Cloroquina (`cloroquina`, g1 1.4.2)
- Halofantrina (`halofantrina`, g1 1.4.2)
- Mefloquina (`mefloquina`, g1 1.4.2)
- Secnidazol (`secnidazol`, g1 1.4.3)
- Articaína + adrenalina (`articaina-+-adrenalina`, g2 2.2)
- Lidocaína + adrenalina (`lidocaina-+-adrenalina`, g2 2.2)
- Mepivacaína (`mepivacaina`, g2 2.2)
- Mepivacaína + adrenalina (`mepivacaina-+-adrenalina`, g2 2.2)
- Toxina botulínica a (`toxina-botulinica-a`, g2 2.3.2)
- Brometo de distigmina (`brometo-de-distigmina`, g2 2.4)
- Tri-hexifenidilo (`tri-hexifenidilo`, g2 2.5.1)
- Levodopa + carbidopa + entacapona (`levodopa-+-carbidopa-+-entacapona`, g2 2.5.2)
- Bromocriptina (`bromocriptina`, g2 2.5.2)
- Mesilato de di-hidroergocriptina (`mesilato-de-di-hidroergocriptina`, g2 2.5.2)
- Piribedil (`piribedil`, g2 2.5.2)
- Selegilina (`selegilina`, g2 2.5.2)
- Entacapona (`entacapona`, g2 2.5.2)
- Piracetam (`piracetam`, g2 2.6)
- Primidona (`primidona`, g2 2.6)
- Rufinamida (`rufinamida`, g2 2.6)
- Tiagabina (`tiagabina`, g2 2.6)
- Valproato semisódico (`valproato-semisodico`, g2 2.6)
- Vigabatrina (`vigabatrina`, g2 2.6)
- Zonisamida (`zonisamida`, g2 2.6)
- Doxilamina + dicloverina + piridoxina (`doxilamina-+-dicloverina-+-piridoxina`, g2 2.7)
- Flunarizina (`flunarizina`, g2 2.7)
- Palonossetrom (`palonossetrom`, g2 2.7)
- Tropissetrom (`tropissetrom`, g2 2.7)
- Atomoxetina (`atomoxetina`, g2 2.8)
- Doxilamina (`doxilamina`, g2 2.9.1)
- Bromazepam (`bromazepam`, g2 2.9.1)
- Brotizolam (`brotizolam`, g2 2.9.1)
- Cetazolam (`cetazolam`, g2 2.9.1)
- Clobazam (`clobazam`, g2 2.9.1)
- Clorodiazepóxido (`clorodiazepoxido`, g2 2.9.1)
- Cloxazolam (`cloxazolam`, g2 2.9.1)
- Estazolam (`estazolam`, g2 2.9.1)
- Flurazepam (`flurazepam`, g2 2.9.1)
- Halazepam (`halazepam`, g2 2.9.1)
- Loflazepato de etilo (`loflazepato-de-etilo`, g2 2.9.1)
- Loprazolam (`loprazolam`, g2 2.9.1)
- Mexazolam (`mexazolam`, g2 2.9.1)
- Oxazepam (`oxazepam`, g2 2.9.1)
- Prazepam (`prazepam`, g2 2.9.1)
- Temazepam (`temazepam`, g2 2.9.1)
- Triazolam (`triazolam`, g2 2.9.1)
- Buspirona (`buspirona`, g2 2.9.1)
- Ciamemazina (`ciamemazina`, g2 2.9.2)
- Flufenazina (`flufenazina`, g2 2.9.2)
- Flupentixol (`flupentixol`, g2 2.9.2)
- Levomepromazina (`levomepromazina`, g2 2.9.2)
- Melperona (`melperona`, g2 2.9.2)
- Paliperidona (`paliperidona`, g2 2.9.2)
- Pimozida (`pimozida`, g2 2.9.2)
- Sertindol (`sertindol`, g2 2.9.2)
- Sulpirida (`sulpirida`, g2 2.9.2)
- Ziprasidona (`ziprasidona`, g2 2.9.2)
- Zotepina (`zotepina`, g2 2.9.2)
- Zuclopentixol (`zuclopentixol`, g2 2.9.2)
- Amitriptilina + perfenazina (`amitriptilina-+-perfenazina`, g2 2.9.3)
- Clomipramina (`clomipramina`, g2 2.9.3)
- Dosulepina (`dosulepina`, g2 2.9.3)
- Imipramina (`imipramina`, g2 2.9.3)
- Maprotilina (`maprotilina`, g2 2.9.3)
- Mianserina (`mianserina`, g2 2.9.3)
- Nortriptilina (`nortriptilina`, g2 2.9.3)
- Reboxetina (`reboxetina`, g2 2.9.3)
- Trimipramina (`trimipramina`, g2 2.9.3)
- Moclobemida (`moclobemida`, g2 2.9.3)
- Pirlindol (`pirlindol`, g2 2.9.3)
- Fluvoxamina (`fluvoxamina`, g2 2.9.3)
- Milnaciprano (`milnaciprano`, g2 2.9.3)
- Agomelatina (`agomelatina`, g2 2.9.3)
- Oxitriptano (`oxitriptano`, g2 2.9.3)
- Tianeptina (`tianeptina`, g2 2.9.3)
- Acetilsalicilato de lisina (`acetilsalicilato-de-lisina`, g2 2.10)
- Ácido acetilsalicílico + ácido (`acido-acetilsalicilico-+-acido`, g2 2.10)
- Ácido acetilsalicílico + cafeína (`acido-acetilsalicilico-+-cafeina`, g2 2.10)
- Ácido acetilsalicílico + codeína + cafeína (`acido-acetilsalicilico-+-codeina-+-cafeina`, g2 2.10)
- Clonixina (`clonixina`, g2 2.10)
- Flupirtina (`flupirtina`, g2 2.10)
- Almotriptano (`almotriptano`, g2 2.11)
- Eletriptano (`eletriptano`, g2 2.11)
- Frovatriptano (`frovatriptano`, g2 2.11)
- Naratriptano (`naratriptano`, g2 2.11)
- Zolmitriptano (`zolmitriptano`, g2 2.11)
- Mesilato de di-hidroergotamina (`mesilato-de-di-hidroergotamina`, g2 2.11)
- Hidromorfona (`hidromorfona`, g2 2.12)
- Galantamina (`galantamina`, g2 2.13.1)
- Aceglumato de deanol + heptaminol (`aceglumato-de-deanol-+-heptaminol`, g2 2.13.1)
- Aspartato de arginina (`aspartato-de-arginina`, g2 2.13.1)
- Citicolina (`citicolina`, g2 2.13.1)
- Deanol + ácido ascórbico + para-aminobenzoato de magnésio (`deanol-+-acido-ascorbico-+-para-aminobenzoato-de-magnesio`, g2 2.13.1)
- Deanol + glicerofosfato de magnésio + hesperidina (`deanol-+-glicerofosfato-de-magnesio-+-hesperidina`, g2 2.13.1)
- Deanol + gluco-heptonato de cálcio + lisina (`deanol-+-gluco-heptonato-de-calcio-+-lisina`, g2 2.13.1)
- Deanol + heptaminol (`deanol-+-heptaminol`, g2 2.13.1)
- Ginseng (`ginseng`, g2 2.13.1)
- Hidrolisado cerebral de porco (`hidrolisado-cerebral-de-porco`, g2 2.13.1)
- Idebenona (`idebenona`, g2 2.13.1)
- Piracetam + vincamina (`piracetam-+-vincamina`, g2 2.13.1)
- Piritinol (`piritinol`, g2 2.13.1)
- Sulbutiamina (`sulbutiamina`, g2 2.13.1)
- Vinburnina (`vinburnina`, g2 2.13.1)
- Vinpocetina (`vinpocetina`, g2 2.13.1)
- Buprenorfina + naloxona (`buprenorfina-+-naloxona`, g2 2.13.3)
- Dissulfiram (`dissulfiram`, g2 2.13.3)
- Vareniclina (`vareniclina`, g2 2.13.3)
- Modafinil (`modafinil`, g2 2.13.4)
- Ubidecarenona (`ubidecarenona`, g3 3.1.2)
- Etilefrina (`etilefrina`, g3 3.3)
- Metolazona (`metolazona`, g3 3.4.1.1)
- Xipamida (`xipamida`, g3 3.4.1.1)
- Altizida + espironolactona (`altizida-+-espironolactona`, g3 3.4.1.6)
- Hidroclorotiazida + amilorida (`hidroclorotiazida-+-amilorida`, g3 3.4.1.6)
- Hidroclorotiazida + espironolactona (`hidroclorotiazida-+-espironolactona`, g3 3.4.1.6)
- Hidroclorotiazida + triamtereno (`hidroclorotiazida-+-triamtereno`, g3 3.4.1.6)
- Aliscireno (`aliscireno`, g3 3.4.2)
- Aliscireno + hidroclorotiazida (`aliscireno-+-hidroclorotiazida`, g3 3.4.2)
- Benazepril (`benazepril`, g3 3.4.2.1)
- Benazepril + hidroclorotiazida (`benazepril-+-hidroclorotiazida`, g3 3.4.2.1)
- Captopril + hidroclorotiazida (`captopril-+-hidroclorotiazida`, g3 3.4.2.1)
- Cilazapril (`cilazapril`, g3 3.4.2.1)
- Cilazapril + hidroclorotiazida (`cilazapril-+-hidroclorotiazida`, g3 3.4.2.1)
- Enalapril + hidroclorotiazida (`enalapril-+-hidroclorotiazida`, g3 3.4.2.1)
- Enalapril + lercanidipina (`enalapril-+-lercanidipina`, g3 3.4.2.1)
- Fosinopril (`fosinopril`, g3 3.4.2.1)
- Fosinopril + hidroclorotiazida (`fosinopril-+-hidroclorotiazida`, g3 3.4.2.1)
- Imidapril (`imidapril`, g3 3.4.2.1)
- Lisinopril + hidroclorotiazida (`lisinopril-+-hidroclorotiazida`, g3 3.4.2.1)
- Perindopril + amlodipina (`perindopril-+-amlodipina`, g3 3.4.2.1)
- Perindopril + indapamida (`perindopril-+-indapamida`, g3 3.4.2.1)
- Quinapril (`quinapril`, g3 3.4.2.1)
- Quinapril + hidroclorotiazida (`quinapril-+-hidroclorotiazida`, g3 3.4.2.1)
- Ramipril + hidroclorotiazida (`ramipril-+-hidroclorotiazida`, g3 3.4.2.1)
- Trandolapril (`trandolapril`, g3 3.4.2.1)
- Zofenopril (`zofenopril`, g3 3.4.2.1)
- Amlodipina + olmesartan (`amlodipina-+-olmesartan`, g3 3.4.2.2)
- Amlodipina + valsartan (`amlodipina-+-valsartan`, g3 3.4.2.2)
- Candesartan + hidroclorotiazida (`candesartan-+-hidroclorotiazida`, g3 3.4.2.2)
- Eprosartan (`eprosartan`, g3 3.4.2.2)
- Eprosartan + hidroclorotiazida (`eprosartan-+-hidroclorotiazida`, g3 3.4.2.2)
- Irbesartan + hidroclorotiazida (`irbesartan-+-hidroclorotiazida`, g3 3.4.2.2)
- Losartan + hidroclorotiazida (`losartan-+-hidroclorotiazida`, g3 3.4.2.2)
- Olmesartan medoxomilo + hidroclorotiazida (`olmesartan-medoxomilo-+-hidroclorotiazida`, g3 3.4.2.2)
- Telmisartan + hidroclorotiazida (`telmisartan-+-hidroclorotiazida`, g3 3.4.2.2)
- Valsartan + hidroclorotiazida (`valsartan-+-hidroclorotiazida`, g3 3.4.2.2)
- Felodipina + ramipril (`felodipina-+-ramipril`, g3 3.4.3)
- Isradipina (`isradipina`, g3 3.4.3)
- Lacidipina (`lacidipina`, g3 3.4.3)
- Nilvadipina (`nilvadipina`, g3 3.4.3)
- Nitrendipina (`nitrendipina`, g3 3.4.3)
- Acebutolol (`acebutolol`, g3 3.4.4.2.1)
- Atenolol + clorotalidona (`atenolol-+-clorotalidona`, g3 3.4.4.2.1)
- Bisoprolol + hidroclorotiazida (`bisoprolol-+-hidroclorotiazida`, g3 3.4.4.2.1)
- Tertatolol (`tertatolol`, g3 3.4.4.2.2)
- Moxonidina (`moxonidina`, g3 3.4.4.3)
- Rilmenidina (`rilmenidina`, g3 3.4.4.3)
- Nicorandilo (`nicorandilo`, g3 3.5.1)
- Codergocrina (`codergocrina`, g3 3.5.2)
- Mesilato de di-hidroergocristina (`mesilato-de-di-hidroergocristina`, g3 3.5.2)
- Naftidrofurilo (`naftidrofurilo`, g3 3.5.2)
- Nicergolina (`nicergolina`, g3 3.5.2)
- Aminaftona (`aminaftona`, g3 3.6)
- Bioflavonóides (`bioflavonoides`, g3 3.6)
- Centela (`centela`, g3 3.6)
- Cromocarbo dietilamina (`cromocarbo-dietilamina`, g3 3.6)
- Dobesilato de cálcio (`dobesilato-de-calcio`, g3 3.6)
- Escina (`escina`, g3 3.6)
- Escina + salicilato de dietilamina (`escina-+-salicilato-de-dietilamina`, g3 3.6)
- Hesperidina + ruscus (`hesperidina-+-ruscus`, g3 3.6)
- Hidrosmina (`hidrosmina`, g3 3.6)
- Oxerrutinas (`oxerrutinas`, g3 3.6)
- Troxerrutina + “heparinóide” (`troxerrutina-+-heparinoide`, g3 3.6)
- Vaccinium myrtillus (`vaccinium-myrtillus`, g3 3.6)
- Fluvastatina (`fluvastatina`, g3 3.7)
- Lovastatina (`lovastatina`, g3 3.7)
- Pitavastatina (`pitavastatina`, g3 3.7)
- Bezafibrato (`bezafibrato`, g3 3.7)
- Ciprofibrato (`ciprofibrato`, g3 3.7)
- Etofibrato (`etofibrato`, g3 3.7)
- Ácido nicotínico (`acido-nicotinico`, g3 3.7)
- Ácido nicotínico + laropiprant (`acido-nicotinico-+-laropiprant`, g3 3.7)
- Colestiramina (`colestiramina`, g3 3.7)
- Ésteres etílicos 90 do ácido (`esteres-etilicos-90-do-acido`, g3 3.7)
- Multivitaminas + ácido (`multivitaminas-+-acido`, g3 3.7)
- Sinvastatina + ezetimiba (`sinvastatina-+-ezetimiba`, g3 3.7)
- Ácido fólico + complexo (`acido-folico-+-complexo`, g4 4.1.1)
- Ácido fólico + ferro (`acido-folico-+-ferro`, g4 4.1.1)
- Complexo hidróxido (`complexo-hidroxido`, g4 4.1.1)
- Gluconato ferroso (`gluconato-ferroso`, g4 4.1.1)
- Proteínosuccinilato de ferro (`proteinosuccinilato-de-ferro`, g4 4.1.1)
- Sulfato ferroso + ácido fólico (`sulfato-ferroso-+-acido-folico`, g4 4.1.1)
- Ácido fólico + cianocobalamina (`acido-folico-+-cianocobalamina`, g4 4.1.2)
- Cianocobalamina + sais minerais (`cianocobalamina-+-sais-minerais`, g4 4.1.2)
- Cobamamida (`cobamamida`, g4 4.1.2)
- Folinato de cálcio (`folinato-de-calcio`, g4 4.1.2)
- Levofolinato de cálcio (`levofolinato-de-calcio`, g4 4.1.2)
- Vitaminas do complexo b + folinato de cálcio (`vitaminas-do-complexo-b-+-folinato-de-calcio`, g4 4.1.2)
- Nandrolona (`nandrolona`, g4 4.1.3)
- Piridoxina (`piridoxina`, g4 4.1.3)
- Epoetina beta (`epoetina-beta`, g4 4.2)
- Lenograstim (`lenograstim`, g4 4.2)
- Molgramostim (`molgramostim`, g4 4.2)
- Parnaparina sódica (`parnaparina-sodica`, g4 4.3.1.1)
- Reviparina sódica (`reviparina-sodica`, g4 4.3.1.1)
- "heparinóide" (`heparinoide`, g4 4.3.1.3)
- Mesoglicano sódico (`mesoglicano-sodico`, g4 4.3.1.3)
- Polisulfato sódico de pentosano (`polisulfato-sodico-de-pentosano`, g4 4.3.1.3)
- Sulodexida (`sulodexida`, g4 4.3.1.3)
- Acetilsalicilato de lisina (`acetilsalicilato-de-lisina`, g4 4.3.1.4)
- Ácido acetilsalicílico + dipiridamol (`acido-acetilsalicilico-+-dipiridamol`, g4 4.3.1.4)
- Dipiridamol (`dipiridamol`, g4 4.3.1.4)
- Eptifibatido (`eptifibatido`, g4 4.3.1.4)
- Iloprost (`iloprost`, g4 4.3.1.4)
- Indobufeno (`indobufeno`, g4 4.3.1.4)
- Ticlopidina (`ticlopidina`, g4 4.3.1.4)
- Triflusal (`triflusal`, g4 4.3.1.4)
- Estreptoquinase (`estreptoquinase`, g4 4.3.2)
- Reteplase (`reteplase`, g4 4.3.2)
- Uroquinase (`uroquinase`, g4 4.3.2)
- Ácido aminocapróico (`acido-aminocaproico`, g4 4.4.1)
- Aprotinina (`aprotinina`, g4 4.4.1)
- Factor viii da coagulação humana (`factor-viii-da-coagulacao-humana`, g4 4.4.2)
- Hemocoagulase (`hemocoagulase`, g4 4.4.2)
- Ambroxol + clenbuterol (`ambroxol-+-clenbuterol`, g5 5.1.1)
- Brometo de ipratrópio + fenoterol (`brometo-de-ipratropio-+-fenoterol`, g5 5.1.1)
- Brometo de ipratrópio + salbutamol (`brometo-de-ipratropio-+-salbutamol`, g5 5.1.1)
- Guaifenesina + salbutamol (`guaifenesina-+-salbutamol`, g5 5.1.1)
- Indacaterol (`indacaterol`, g5 5.1.1)
- Procaterol (`procaterol`, g5 5.1.1)
- Zafirlucaste (`zafirlucaste`, g5 5.1.3.2)
- Diprofilina (`diprofilina`, g5 5.1.4)
- Ácido cromoglícico (`acido-cromoglicico`, g5 5.1.5)
- Butamirato (`butamirato`, g5 5.2.1)
- Codeína + feniltoloxamina (`codeina-+-feniltoloxamina`, g5 5.2.1)
- Dextrometorfano + efedrina (`dextrometorfano-+-efedrina`, g5 5.2.1)
- Difenidramina + levomentol (`difenidramina-+-levomentol`, g5 5.2.1)
- Dropropizina (`dropropizina`, g5 5.2.1)
- Oxolamina (`oxolamina`, g5 5.2.1)
- Bromexina (`bromexina`, g5 5.2.2)
- Carbocisteína + sobrerol (`carbocisteina-+-sobrerol`, g5 5.2.2)
- Fenspirida (`fenspirida`, g5 5.2.2)
- Guaifenesina (`guaifenesina`, g5 5.2.2)
- Sobrerol (`sobrerol`, g5 5.2.2)
- Cânfora + eucaliptol (`canfora-+-eucaliptol`, g5 5.2.3)
- Cânfora + eucaliptol + mentol (`canfora-+-eucaliptol-+-mentol`, g5 5.2.3)
- Erisimo officinalis (`erisimo-officinalis`, g5 5.2.3)
- Óleo essencial de eucalipto + cânfora + mentol + óleo (`oleo-essencial-de-eucalipto-+-canfora-+-mentol-+-oleo`, g5 5.2.3)
- Álcool diclorobenzílico + amilmetacresol (`alcool-diclorobenzilico-+-amilmetacresol`, g6 6.1.1)
- Benzidamina (`benzidamina`, g6 6.1.1)
- Benzidamina + benzocaína (`benzidamina-+-benzocaina`, g6 6.1.1)
- Benzocaína (`benzocaina`, g6 6.1.1)
- Benzocaína + cloreto de cetilpiridínio (`benzocaina-+-cloreto-de-cetilpiridinio`, g6 6.1.1)
- Benzocaína + cloreto de dequalínio (`benzocaina-+-cloreto-de-dequalinio`, g6 6.1.1)
- Brometo de domifeno (`brometo-de-domifeno`, g6 6.1.1)
- Cloreto de cetilpiridínio (`cloreto-de-cetilpiridinio`, g6 6.1.1)
- Cloreto de dequalínio + benzocaína + tripsina (`cloreto-de-dequalinio-+-benzocaina-+-tripsina`, g6 6.1.1)
- Cloreto de dequalínio + cinchocaína (`cloreto-de-dequalinio-+-cinchocaina`, g6 6.1.1)
- Cloreto de zinco (`cloreto-de-zinco`, g6 6.1.1)
- Cloreto de zinco + mentol + salicilato de metilo (`cloreto-de-zinco-+-mentol-+-salicilato-de-metilo`, g6 6.1.1)
- Cloro-hexidina + clorobutanol (`cloro-hexidina-+-clorobutanol`, g6 6.1.1)
- Dectaflúor + fluoreto de sódio + olaflúor (`dectafluor-+-fluoreto-de-sodio-+-olafluor`, g6 6.1.1)
- Fluoreto de sódio (`fluoreto-de-sodio`, g6 6.1.1)
- Fluoreto de sódio + fluorofosfato de sódio (`fluoreto-de-sodio-+-fluorofosfato-de-sodio`, g6 6.1.1)
- Flurbiprofeno (`flurbiprofeno`, g6 6.1.1)
- Fusafungina (`fusafungina`, g6 6.1.1)
- Hexetidina (`hexetidina`, g6 6.1.1)
- Iodeto de tibezónio (`iodeto-de-tibezonio`, g6 6.1.1)
- Miconazol (`miconazol`, g6 6.1.1)
- Salicilato de colina (`salicilato-de-colina`, g6 6.1.1)
- Tetracaína + cloro-hexidina (`tetracaina-+-cloro-hexidina`, g6 6.1.1)
- Tirotricina (`tirotricina`, g6 6.1.1)
- Tirotricina + benzocaína (`tirotricina-+-benzocaina`, g6 6.1.1)
- Tirotricina + cloreto de cetilpiridínio + oxibuprocaína (`tirotricina-+-cloreto-de-cetilpiridinio-+-oxibuprocaina`, g6 6.1.1)
- Triamcinolona (`triamcinolona`, g6 6.1.1)
- Pilocarpina (`pilocarpina`, g6 6.1.2)
- Carbonato de cálcio + carbonato de magnésio (`carbonato-de-calcio-+-carbonato-de-magnesio`, g6 6.2.1)
- Carbonato de di-hidróxido (`carbonato-de-di-hidroxido`, g6 6.2.1)
- Carbonato de di-hidróxido de alumínio e sódio + dimeticone (`carbonato-de-di-hidroxido-de-aluminio-e-sodio-+-dimeticone`, g6 6.2.1)
- Fosfato de alumínio (`fosfato-de-aluminio`, g6 6.2.1)
- Hidróxido de alumínio (`hidroxido-de-aluminio`, g6 6.2.1)
- Hidróxido de alumínio + hidróxido de magnésio + dimeticone (`hidroxido-de-aluminio-+-hidroxido-de-magnesio-+-dimeticone`, g6 6.2.1)
- Hidróxido de magnésio (`hidroxido-de-magnesio`, g6 6.2.1)
- Magaldrato (`magaldrato`, g6 6.2.1)
- Cimetidina (`cimetidina`, g6 6.2.2.2)
- Ranitidina (`ranitidina`, g6 6.2.2.2)
- Rabeprazol (`rabeprazol`, g6 6.2.2.3)
- Alginato de sódio + bicarbonato de sódio + carbonato de cálcio (`alginato-de-sodio-+-bicarbonato-de-sodio-+-carbonato-de-calcio`, g6 6.2.2.5)
- Cisaprida (`cisaprida`, g6 6.3.1)
- Cleboprida (`cleboprida`, g6 6.3.1)
- Parafina líquida (`parafina-liquida`, g6 6.3.2.1.1)
- Ácido cítrico + óxido de magnésio + picossulfato de sódio (`acido-citrico-+-oxido-de-magnesio-+-picossulfato-de-sodio`, g6 6.3.2.1.2)
- Beladona + fenolftaleína e (`beladona-+-fenolftaleina-e`, g6 6.3.2.1.2)
- Bisacodilo + sene (`bisacodilo-+-sene`, g6 6.3.2.1.2)
- Cascara + sene e outras (`cascara-+-sene-e-outras`, g6 6.3.2.1.2)
- Citrato de sódio + laurilsulfoacetato de sódio (`citrato-de-sodio-+-laurilsulfoacetato-de-sodio`, g6 6.3.2.1.2)
- Docusato de sódio + sorbitol (`docusato-de-sodio-+-sorbitol`, g6 6.3.2.1.2)
- Gelatina + glicerol (`gelatina-+-glicerol`, g6 6.3.2.1.2)
- Glicerol (`glicerol`, g6 6.3.2.1.2)
- Maçã reineta + manitol + sene (`maca-reineta-+-manitol-+-sene`, g6 6.3.2.1.2)
- Picossulfato de sódio (`picossulfato-de-sodio`, g6 6.3.2.1.2)
- Sene (`sene`, g6 6.3.2.1.2)
- Senosido a + senosido b (`senosido-a-+-senosido-b`, g6 6.3.2.1.2)
- Bassorina + amieiro negro (`bassorina-+-amieiro-negro`, g6 6.3.2.1.3)
- Cassia angustifolia (fruto) + ispagula (mucilagem) + plantago ovata (sementes) (`cassia-angustifolia-fruto-+-ispagula-mucilagem-+-plantago-ovata-sementes`, g6 6.3.2.1.3)
- Ispagula (tegumento) + ispagula (semente) (`ispagula-tegumento-+-ispagula-semente`, g6 6.3.2.1.3)
- Plantago afra (`plantago-afra`, g6 6.3.2.1.3)
- Fosfato dissódico + fosfato (`fosfato-dissodico-+-fosfato`, g6 6.3.2.1.4)
- Lactitol (`lactitol`, g6 6.3.2.1.4)
- Loperamida + simeticone (`loperamida-+-simeticone`, g6 6.3.2.2.1)
- Óleo essencial de hortelã (`oleo-essencial-de-hortela`, g6 6.3.2.2.1)
- Pancreatina + dimeticone (`pancreatina-+-dimeticone`, g6 6.3.2.2.3)
- Simeticone (`simeticone`, g6 6.3.2.2.3)
- Brometo de pinavério (`brometo-de-pinaverio`, g6 6.4)
- Butilescopolamina + paracetamol (`butilescopolamina-+-paracetamol`, g6 6.4)
- Clorodiazepóxido + brometo (`clorodiazepoxido-+-brometo`, g6 6.4)
- Propinoxato (`propinoxato`, g6 6.4)
- Tiropramida (`tiropramida`, g6 6.4)
- Trimebutina (`trimebutina`, g6 6.4)
- Orlistato (`orlistato`, g6 6.5)
- Amilase + bromoprida + lipase + pepsina + simeticone (`amilase-+-bromoprida-+-lipase-+-pepsina-+-simeticone`, g6 6.6)
- Lactobacillus acidophilus (`lactobacillus-acidophilus`, g6 6.6)
- Lactobacillus casei (`lactobacillus-casei`, g6 6.6)
- Tilactase (`tilactase`, g6 6.6)
- Acetonido de fluocinolona + lidocaína + subgalhato de bismuto (`acetonido-de-fluocinolona-+-lidocaina-+-subgalhato-de-bismuto`, g6 6.7)
- Células vivas de levedura + óleo de fígado de tubarão (`celulas-vivas-de-levedura-+-oleo-de-figado-de-tubarao`, g6 6.7)
- Cinchocaína (`cinchocaina`, g6 6.7)
- Dobesilato de cálcio + lidocaína (`dobesilato-de-calcio-+-lidocaina`, g6 6.7)
- Fluocortolona + lidocaína (`fluocortolona-+-lidocaina`, g6 6.7)
- Hidrocortisona + fenilefrina + lidocaína + tetracaína (`hidrocortisona-+-fenilefrina-+-lidocaina-+-tetracaina`, g6 6.7)
- Óxido de zinco + dióxido de titânio + tetracaína (`oxido-de-zinco-+-dioxido-de-titanio-+-tetracaina`, g6 6.7)
- Policresaleno + cinchocaína (`policresaleno-+-cinchocaina`, g6 6.7)
- Prednisolona + cinchocaína (`prednisolona-+-cinchocaina`, g6 6.7)
- Prednisolona + “heparinóide” (`prednisolona-+-heparinoide`, g6 6.7)
- Ruscogenina + trimebutina (`ruscogenina-+-trimebutina`, g6 6.7)
- Tribenosido + lidocaína (`tribenosido-+-lidocaina`, g6 6.7)
- Ácido dimecrótico (`acido-dimecrotico`, g6 6.9.1)
- Galium molugo (`galium-molugo`, g6 6.9.1)
- Glucoronamida + ácido (`glucoronamida-+-acido`, g6 6.9.1)
- Silimarina (`silimarina`, g6 6.9.1)
- Trepibutona (`trepibutona`, g6 6.9.1)
- Promestrieno (`promestrieno`, g7 7.1.1)
- Cloreto de dequalínio (`cloreto-de-dequalinio`, g7 7.1.2)
- Econazol (`econazol`, g7 7.1.2)
- Fenticonazol (`fenticonazol`, g7 7.1.2)
- Isoconazol (`isoconazol`, g7 7.1.2)
- Nifuratel + nistatina (`nifuratel-+-nistatina`, g7 7.1.2)
- Sertaconazol (`sertaconazol`, g7 7.1.2)
- Tioconazol (`tioconazol`, g7 7.1.2)
- Bacillus doederlein (`bacillus-doederlein`, g7 7.1.3)
- Benzidamina (`benzidamina`, g7 7.1.3)
- Cloroquinaldol + promestrieno (`cloroquinaldol-+-promestrieno`, g7 7.1.3)
- Estriol + lactobacillus (`estriol-+-lactobacillus`, g7 7.1.3)
- Policresuleno (`policresuleno`, g7 7.1.3)
- Isoxsuprina (`isoxsuprina`, g7 7.2.3)
- Dapoxetina (`dapoxetina`, g7 7.4)
- Ácido cítrico + citrato de potássio + citrato de sódio (`acido-citrico-+-citrato-de-potassio-+-citrato-de-sodio`, g7 7.4.1)
- Dutasterida + tansulosina (`dutasterida-+-tansulosina`, g7 7.4.2.1)
- Mepartricina (`mepartricina`, g7 7.4.2.1)
- Pygeum africanum + sabal serulata (`pygeum-africanum-+-sabal-serulata`, g7 7.4.2.1)
- Serenoa repens (`serenoa-repens`, g7 7.4.2.1)
- Terazosina (`terazosina`, g7 7.4.2.1)
- Cloreto de tróspio (`cloreto-de-trospio`, g7 7.4.2.2)
- Darifenacina (`darifenacina`, g7 7.4.2.2)
- Flavoxato (`flavoxato`, g7 7.4.2.2)
- Propiverina (`propiverina`, g7 7.4.2.2)
- Tolterrodina (`tolterrodina`, g7 7.4.2.2)
- Alprostadilo (`alprostadilo`, g7 7.4.3)
- Ioimbina (`ioimbina`, g7 7.4.3)
- Vardenafil (`vardenafil`, g7 7.4.3)
- Prolactina (`prolactina`, g8 8.1.1)
- Somatropina (`somatropina`, g8 8.1.1)
- Tetracosactido (`tetracosactido`, g8 8.1.1)
- Bromocriptina (`bromocriptina`, g8 8.1.3)
- Cetrorrelix (`cetrorrelix`, g8 8.1.3)
- Danazol (`danazol`, g8 8.1.3)
- Ganirrelix (`ganirrelix`, g8 8.1.3)
- Lanreotida (`lanreotida`, g8 8.1.3)
- Pegvisomant (`pegvisomant`, g8 8.1.3)
- Somatostatina (`somatostatina`, g8 8.1.3)
- Deflazacorte (`deflazacorte`, g8 8.2.2)
- Metilprednisolona + lidocaína (`metilprednisolona-+-lidocaina`, g8 8.2.2)
- Carbimazol (`carbimazol`, g8 8.3)
- Insulina glulisina (`insulina-glulisina`, g8 8.4.1.1)
- Insulina humana + insulina (`insulina-humana-+-insulina`, g8 8.4.1.2)
- Insulina detemir (`insulina-detemir`, g8 8.4.1.3)
- Glipizida (`glipizida`, g8 8.4.2)
- Glimepirida + pioglitazona (`glimepirida-+-pioglitazona`, g8 8.4.2)
- Nateglinida (`nateglinida`, g8 8.4.2)
- Saxagliptina (`saxagliptina`, g8 8.4.2)
- Vildagliptina (`vildagliptina`, g8 8.4.2)
- Acarbose (`acarbose`, g8 8.4.2)
- Ciproterona + valerato de estradiol (`ciproterona-+-valerato-de-estradiol`, g8 8.5.1.1)
- Didrogesterona + estradiol (`didrogesterona-+-estradiol`, g8 8.5.1.1)
- Dienogest + valerato de estradiol (`dienogest-+-valerato-de-estradiol`, g8 8.5.1.1)
- Drospirenona + estradiol (`drospirenona-+-estradiol`, g8 8.5.1.1)
- Estradiol + gestodeno (`estradiol-+-gestodeno`, g8 8.5.1.1)
- Estradiol + levonorgestrel (`estradiol-+-levonorgestrel`, g8 8.5.1.1)
- Estradiol + noretisterona (`estradiol-+-noretisterona`, g8 8.5.1.1)
- Medroxiprogesterona + valerato de estradiol (`medroxiprogesterona-+-valerato-de-estradiol`, g8 8.5.1.1)
- Norgestrel + valerato de estradiol (`norgestrel-+-valerato-de-estradiol`, g8 8.5.1.1)
- Tibolona (`tibolona`, g8 8.5.1.1)
- Ciproterona + etinilestradiol (`ciproterona-+-etinilestradiol`, g8 8.5.1.2)
- Cloromadinona + etinilestradiol (`cloromadinona-+-etinilestradiol`, g8 8.5.1.2)
- Desogestrel + etinilestradiol (`desogestrel-+-etinilestradiol`, g8 8.5.1.2)
- Dienogest + etinilestradiol (`dienogest-+-etinilestradiol`, g8 8.5.1.2)
- Drospirenona + etinilestradiol (`drospirenona-+-etinilestradiol`, g8 8.5.1.2)
- Estradiol + nomegestrol (`estradiol-+-nomegestrol`, g8 8.5.1.2)
- Etinilestradiol + etonogestrel (`etinilestradiol-+-etonogestrel`, g8 8.5.1.2)
- Etinilestradiol + gestodeno (`etinilestradiol-+-gestodeno`, g8 8.5.1.2)
- Etinilestradiol + levonorgestrel (`etinilestradiol-+-levonorgestrel`, g8 8.5.1.2)
- Etinilestradiol + norelgestromina (`etinilestradiol-+-norelgestromina`, g8 8.5.1.2)
- Didrogesterona (`didrogesterona`, g8 8.5.1.3)
- Etonogestrel (`etonogestrel`, g8 8.5.1.3)
- Medroxiprogesterona (`medroxiprogesterona`, g8 8.5.1.3)
- Nomegestrol (`nomegestrol`, g8 8.5.1.3)
- Noretisterona (`noretisterona`, g8 8.5.1.3)
- Promegestona (`promegestona`, g8 8.5.1.3)
- Mesterolona (`mesterolona`, g8 8.5.2)
- Nandrolona (`nandrolona`, g8 8.5.2)
- Folitropina alfa (`folitropina-alfa`, g8 8.6)
- Folitropina alfa + lutropina alfa (`folitropina-alfa-+-lutropina-alfa`, g8 8.6)
- Folitropina beta (`folitropina-beta`, g8 8.6)
- Gonadotropina coriónica (`gonadotropina-corionica`, g8 8.6)
- Lutropina alfa (`lutropina-alfa`, g8 8.6)
- Menotropina (`menotropina`, g8 8.6)
- Clomifeno (`clomifeno`, g8 8.7)
- Ácido mefenâmico (`acido-mefenamico`, g9 9.1.1)
- Ácido niflúmico (`acido-niflumico`, g9 9.1.1)
- Etofenamato (`etofenamato`, g9 9.1.1)
- Bendazac (`bendazac`, g9 9.1.2)
- Diclofenac + misoprostol (`diclofenac-+-misoprostol`, g9 9.1.2)
- Flurbiprofeno (`flurbiprofeno`, g9 9.1.3)
- Acemetacina (`acemetacina`, g9 9.1.5)
- Etodolac (`etodolac`, g9 9.1.5)
- Proglumetacina (`proglumetacina`, g9 9.1.5)
- Lornoxicam (`lornoxicam`, g9 9.1.6)
- Piroxicam (`piroxicam`, g9 9.1.6)
- Tenoxicam (`tenoxicam`, g9 9.1.6)
- Nabumetona (`nabumetona`, g9 9.1.8)
- Ácido flufenâmico + ácido (`acido-flufenamico-+-acido`, g9 9.1.10)
- Ácido flufenâmico + “heparinóide” (`acido-flufenamico-+-heparinoide`, g9 9.1.10)
- Ácido salicílico + “heparinóide” (`acido-salicilico-+-heparinoide`, g9 9.1.10)
- Ácido salicílico + mentol + nicotinato de benzilo (`acido-salicilico-+-mentol-+-nicotinato-de-benzilo`, g9 9.1.10)
- Ácido salicílico + salicilato de metilo + capsaícina + mentol (`acido-salicilico-+-salicilato-de-metilo-+-capsaicina-+-mentol`, g9 9.1.10)
- Benzidamina (`benzidamina`, g9 9.1.10)
- Capsaícina (`capsaicina`, g9 9.1.10)
- Heparina sódica + salicilato (`heparina-sodica-+-salicilato`, g9 9.1.10)
- Nicoboxil + nonivamida (`nicoboxil-+-nonivamida`, g9 9.1.10)
- Picetoprofeno (`picetoprofeno`, g9 9.1.10)
- Salicilato de dietilamina (`salicilato-de-dietilamina`, g9 9.1.10)
- Salicilato de dietilamina + mirtecaína (`salicilato-de-dietilamina-+-mirtecaina`, g9 9.1.10)
- Salicilato de glicol + mentol (`salicilato-de-glicol-+-mentol`, g9 9.1.10)
- Salicilato de metilo (`salicilato-de-metilo`, g9 9.1.10)
- Salicilato de metilo + mentol (`salicilato-de-metilo-+-mentol`, g9 9.1.10)
- Symphytum officinale (`symphytum-officinale`, g9 9.1.10)
- Aurotiomalato de sódio (`aurotiomalato-de-sodio`, g9 9.2)
- Ácido hialurónico (`acido-hialuronico`, g9 9.4)
- Condroitina (`condroitina`, g9 9.4)
- Diacereína (`diacereina`, g9 9.4)
- Glucosamina (`glucosamina`, g9 9.4)
- Amilase (`amilase`, g9 9.5)
- Bromelaína (`bromelaina`, g9 9.5)
- Quimotripsina + tripsina (`quimotripsina-+-tripsina`, g9 9.5)
- Serrapeptase (`serrapeptase`, g9 9.5)
- Calcitonina de salmão (`calcitonina-de-salmao`, g9 9.6.1)
- Ácido alendrónico + colecalciferol (`acido-alendronico-+-colecalciferol`, g9 9.6.2)
- Ácido ibandrónico (`acido-ibandronico`, g9 9.6.2)
- Alfacalcidol (`alfacalcidol`, g9 9.6.3)
- Calcifediol (`calcifediol`, g9 9.6.3)
- Carbonato de cólcio + colecalciferol (`carbonato-de-colcio-+-colecalciferol`, g9 9.6.3)
- Paricalcitol (`paricalcitol`, g9 9.6.3)
- Raloxifeno (`raloxifeno`, g9 9.6.4)
- Ranelato de estrôncio (`ranelato-de-estroncio`, g9 9.6.4)
- Clorofenoxamina (`clorofenoxamina`, g10 10.1.1)
- Di-hexazina (`di-hexazina`, g10 10.1.1)
- Difenidramina (`difenidramina`, g10 10.1.1)
- Dimetindeno (`dimetindeno`, g10 10.1.1)
- Doxilamina (`doxilamina`, g10 10.1.1)
- Mequitazina (`mequitazina`, g10 10.1.1)
- Oxatomida (`oxatomida`, g10 10.1.1)
- Prometazina (`prometazina`, g10 10.1.1)
- Pseudoefedrina + triprolidina (`pseudoefedrina-+-triprolidina`, g10 10.1.1)
- Fexofenadina (`fexofenadina`, g10 10.1.2)
- Loratadina + pseudoefedrina (`loratadina-+-pseudoefedrina`, g10 10.1.2)
- Mizolastina (`mizolastina`, g10 10.1.2)
- Aminoácidos (`aminoacidos`, g11 11.1.1.2)
- Citrulina (`citrulina`, g11 11.1.1.2)
- Levocarnitina (`levocarnitina`, g11 11.1.1.2)
- Alfacalcidol (`alfacalcidol`, g11 11.3.1.1)
- Calcifediol (`calcifediol`, g11 11.3.1.1)
- Alfatocoferol (`alfatocoferol`, g11 11.3.1.1)
- Cocarboxilase (`cocarboxilase`, g11 11.3.1.2)
- Fitina + glutamina + tiamina (`fitina-+-glutamina-+-tiamina`, g11 11.3.1.2)
- Pangamato de cálcio (`pangamato-de-calcio`, g11 11.3.1.2)
- Ácido ascórbico (`acido-ascorbico`, g11 11.3.1.2)
- Alfatocoferol + piridoxina + retinol (`alfatocoferol-+-piridoxina-+-retinol`, g11 11.3.1.3)
- Cianocobalamina + piridoxina + tiamina (`cianocobalamina-+-piridoxina-+-tiamina`, g11 11.3.1.3)
- Cobamamida + cocarboxilase + piridoxina + riboflavina (`cobamamida-+-cocarboxilase-+-piridoxina-+-riboflavina`, g11 11.3.1.3)
- Multivitaminas (`multivitaminas`, g11 11.3.1.3)
- Vitaminas do complexo b (`vitaminas-do-complexo-b`, g11 11.3.1.3)
- Vitaminas do complexo b + ácido (`vitaminas-do-complexo-b-+-acido`, g11 11.3.1.3)
- Vitaminas do complexo b + biotina (`vitaminas-do-complexo-b-+-biotina`, g11 11.3.1.3)
- Vitaminas do complexo b + glutamina (`vitaminas-do-complexo-b-+-glutamina`, g11 11.3.1.3)
- Acetato de cálcio (`acetato-de-calcio`, g11 11.3.2.1.1)
- Acetato de cálcio + carbonato (`acetato-de-calcio-+-carbonato`, g11 11.3.2.1.1)
- Carbonato de cálcio + colecalciferol (`carbonato-de-calcio-+-colecalciferol`, g11 11.3.2.1.1)
- Carbonato de cálcio + lactogluconato de cálcio (`carbonato-de-calcio-+-lactogluconato-de-calcio`, g11 11.3.2.1.1)
- Fosfato tricálcico + colecalciferol (`fosfato-tricalcico-+-colecalciferol`, g11 11.3.2.1.1)
- Gluconato de cálcio + hidrogenofosfato de cálcio + colecalciferol (`gluconato-de-calcio-+-hidrogenofosfato-de-calcio-+-colecalciferol`, g11 11.3.2.1.1)
- Hidrogenofosfato de cálcio + colecalciferol (`hidrogenofosfato-de-calcio-+-colecalciferol`, g11 11.3.2.1.1)
- Aspartato de magnésio (`aspartato-de-magnesio`, g11 11.3.2.1.2)
- Aspartato de magnésio + aspartato de potássio (`aspartato-de-magnesio-+-aspartato-de-potassio`, g11 11.3.2.1.2)
- Cloreto de magnésio (`cloreto-de-magnesio`, g11 11.3.2.1.2)
- Pidolato de magnésio (`pidolato-de-magnesio`, g11 11.3.2.1.2)
- Fluoreto de sódio (`fluoreto-de-sodio`, g11 11.3.2.2)
- Bicarbonato de sódio + cloreto (`bicarbonato-de-sodio-+-cloreto`, g11 11.3.2.4)
- Electrólitos + glucose (`electrolitos-+-glucose`, g11 11.3.2.4)
- Multivitaminas + sais minerais (`multivitaminas-+-sais-minerais`, g11 11.3.3)
- Vitaminas do complexo b + cálcio (`vitaminas-do-complexo-b-+-calcio`, g11 11.3.3)
- Cloreto de cálcio (`cloreto-de-calcio`, g12 12.2.1)
- Cloreto de magnésio (`cloreto-de-magnesio`, g12 12.2.3)
- Electrólitos (`electrolitos`, g12 12.2.8)
- Electrólitos + glucose (`electrolitos-+-glucose`, g12 12.2.8)
- Glucose + cloreto de sódio (`glucose-+-cloreto-de-sodio`, g12 12.2.8)
- Polistireno sulfonato de sódio (`polistireno-sulfonato-de-sodio`, g12 12.7.2)
- Álcool isopropílico + álcool (`alcool-isopropilico-+-alcool`, g13 13.1.1)
- Cetrimida (`cetrimida`, g13 13.1.1)
- Cloreto de benzalcónio (`cloreto-de-benzalconio`, g13 13.1.1)
- Peróxido de hidrogénio (`peroxido-de-hidrogenio`, g13 13.1.1)
- Bacitracina + neomicina (`bacitracina-+-neomicina`, g13 13.1.2)
- Bacitracina + polimixina b (`bacitracina-+-polimixina-b`, g13 13.1.2)
- Bacitracina + retinol (`bacitracina-+-retinol`, g13 13.1.2)
- Clioquinol + ácido salicílico (`clioquinol-+-acido-salicilico`, g13 13.1.2)
- Nitrofural (`nitrofural`, g13 13.1.2)
- Retapamulina (`retapamulina`, g13 13.1.2)
- Sulfadiazina prata (`sulfadiazina-prata`, g13 13.1.2)
- Amorolfina (`amorolfina`, g13 13.1.3)
- Bifonazol (`bifonazol`, g13 13.1.3)
- Ciclopirox (`ciclopirox`, g13 13.1.3)
- Econazol (`econazol`, g13 13.1.3)
- Fenticonazol (`fenticonazol`, g13 13.1.3)
- Miconazol (`miconazol`, g13 13.1.3)
- Omoconazol (`omoconazol`, g13 13.1.3)
- Piritiona zinco (`piritiona-zinco`, g13 13.1.3)
- Sertaconazol (`sertaconazol`, g13 13.1.3)
- Sulfureto de selénio (`sulfureto-de-selenio`, g13 13.1.3)
- Tioconazol (`tioconazol`, g13 13.1.3)
- Tolnaftato (`tolnaftato`, g13 13.1.3)
- Penciclovir (`penciclovir`, g13 13.1.4)
- Tromantadina (`tromantadina`, g13 13.1.4)
- Benzoato de benzilo (`benzoato-de-benzilo`, g13 13.1.5)
- Crotamiton (`crotamiton`, g13 13.1.5)
- Fenotrina (`fenotrina`, g13 13.1.5)
- Ácido láctico + lecitina de soja (`acido-lactico-+-lecitina-de-soja`, g13 13.2.1)
- Ácido salicílico + salicilato (`acido-salicilico-+-salicilato`, g13 13.2.1)
- Ictiol + óleo de soja (`ictiol-+-oleo-de-soja`, g13 13.2.1)
- Óleo de soja (`oleo-de-soja`, g13 13.2.1)
- Óxido de zinco + ácido bórico (`oxido-de-zinco-+-acido-borico`, g13 13.2.1)
- Óxido de zinco + amido (`oxido-de-zinco-+-amido`, g13 13.2.1)
- Ureia + ácido láctico (`ureia-+-acido-lactico`, g13 13.2.1)
- Ácido bórico + ácido salicílico + óxido de zinco e outras (`acido-borico-+-acido-salicilico-+-oxido-de-zinco-e-outras`, g13 13.2.3)
- Alcatrão mineral (`alcatrao-mineral`, g13 13.3.1)
- Betametasona + ácido salicílico (`betametasona-+-acido-salicilico`, g13 13.3.1)
- Betametasona + calcipotriol (`betametasona-+-calcipotriol`, g13 13.3.1)
- Calcipotriol (`calcipotriol`, g13 13.3.1)
- Ditranol (`ditranol`, g13 13.3.1)
- Tacalcitol (`tacalcitol`, g13 13.3.1)
- Triamcinolona + ácido (`triamcinolona-+-acido`, g13 13.3.1)
- Acitretina (`acitretina`, g13 13.3.2)
- Ácido azelaico (`acido-azelaico`, g13 13.4.2.1)
- Adapaleno (`adapaleno`, g13 13.4.2.1)
- Clindamicina + peróxido de benzoílo (`clindamicina-+-peroxido-de-benzoilo`, g13 13.4.2.1)
- Eritromicina + acetato de zinco (`eritromicina-+-acetato-de-zinco`, g13 13.4.2.1)
- Eritromicina + isotretinoína (`eritromicina-+-isotretinoina`, g13 13.4.2.1)
- Peróxido de benzoílo (`peroxido-de-benzoilo`, g13 13.4.2.1)
- Tretinoína (`tretinoina`, g13 13.4.2.1)
- Ciproterona + etinilestradiol (`ciproterona-+-etinilestradiol`, g13 13.4.2.2)
- Acetonido de fluocinolona (`acetonido-de-fluocinolona`, g13 13.5)
- Butirato de hidrocortisona (`butirato-de-hidrocortisona`, g13 13.5)
- Clobetasona (`clobetasona`, g13 13.5)
- Desonida (`desonida`, g13 13.5)
- Dexametasona + clorofenamina (`dexametasona-+-clorofenamina`, g13 13.5)
- Difluocortolona (`difluocortolona`, g13 13.5)
- Probutato de hidrocortisona (`probutato-de-hidrocortisona`, g13 13.5)
- Acetonido de fluocinolona + neomicina (`acetonido-de-fluocinolona-+-neomicina`, g13 13.6)
- Betametasona + ácido fusídico (`betametasona-+-acido-fusidico`, g13 13.6)
- Betametasona + clioquinol (`betametasona-+-clioquinol`, g13 13.6)
- Betametasona + clotrimazol (`betametasona-+-clotrimazol`, g13 13.6)
- Betametasona + gentamicina (`betametasona-+-gentamicina`, g13 13.6)
- Desonida + neomicina (`desonida-+-neomicina`, g13 13.6)
- Dexametasona + clioquinol (`dexametasona-+-clioquinol`, g13 13.6)
- Dexametasona + clotrimazol (`dexametasona-+-clotrimazol`, g13 13.6)
- Dexametasona + neomicina (`dexametasona-+-neomicina`, g13 13.6)
- Difluocortolona + cloroquinaldol (`difluocortolona-+-cloroquinaldol`, g13 13.6)
- Difluocortolona + isoconazol (`difluocortolona-+-isoconazol`, g13 13.6)
- Econazol + triamcinolona (`econazol-+-triamcinolona`, g13 13.6)
- Hidrocortisona + ácido (`hidrocortisona-+-acido`, g13 13.6)
- Hidrocortisona + natamicina (`hidrocortisona-+-natamicina`, g13 13.6)
- Miconazol + hidrocortisona (`miconazol-+-hidrocortisona`, g13 13.6)
- Benzocaína + foliculina + retinol (`benzocaina-+-foliculina-+-retinol`, g13 13.7)
- Centela (`centela`, g13 13.7)
- Dexpantenol (`dexpantenol`, g13 13.7)
- Dexpantenol + cloro-hexidina (`dexpantenol-+-cloro-hexidina`, g13 13.7)
- Fenoxietanol + triticum (`fenoxietanol-+-triticum`, g13 13.7)
- Óxido de zinco (`oxido-de-zinco`, g13 13.7)
- Óxido de zinco + óleo (`oxido-de-zinco-+-oleo`, g13 13.7)
- Óxido de zinco + talco (`oxido-de-zinco-+-talco`, g13 13.7)
- Retinol + colecalciferol (`retinol-+-colecalciferol`, g13 13.7)
- Hidroquinona (`hidroquinona`, g13 13.8)
- Colagenase (`colagenase`, g13 13.8.1)
- Clorofenoxamina (`clorofenoxamina`, g13 13.8.2)
- Dimetindeno (`dimetindeno`, g13 13.8.2)
- Prometazina (`prometazina`, g13 13.8.2)
- Lidocaína + prilocaína (`lidocaina-+-prilocaina`, g13 13.8.2)
- Difenidramina + calamina + cânfora (`difenidramina-+-calamina-+-canfora`, g13 13.8.2)
- Ácido salicílico (`acido-salicilico`, g13 13.8.3)
- Ácido salicílico + ácido (`acido-salicilico-+-acido`, g13 13.8.3)
- Ácido salicílico + fluorouracilo (`acido-salicilico-+-fluorouracilo`, g13 13.8.3)
- Minoxidil (`minoxidil`, g13 13.8.4)
- Pimecrolímus (`pimecrolimus`, g13 13.8.5)
- Cistina + piridoxina (`cistina-+-piridoxina`, g13 13.8.6)
- Cistina + retinol (`cistina-+-retinol`, g13 13.8.6)
- Cânfora + mentol (`canfora-+-mentol`, g14 14.1.1)
- Dimetindeno + fenilefrina (`dimetindeno-+-fenilefrina`, g14 14.1.1)
- Fenilefrina (`fenilefrina`, g14 14.1.1)
- Lisozima + tonzilamina + isobenzidrina (`lisozima-+-tonzilamina-+-isobenzidrina`, g14 14.1.1)
- Óleo essencial de tomilho + tintura de benjoim + tintura (`oleo-essencial-de-tomilho-+-tintura-de-benjoim-+-tintura`, g14 14.1.1)
- Tramazolina (`tramazolina`, g14 14.1.1)
- Xilometazolina (`xilometazolina`, g14 14.1.1)
- Furoato de fluticasona (`furoato-de-fluticasona`, g14 14.1.2)
- Levocabastina (`levocabastina`, g14 14.1.3)
- Ácido cromoglícico (`acido-cromoglicico`, g14 14.1.4)
- Acetonido de fluocinolona + neomicina + polimixina b (`acetonido-de-fluocinolona-+-neomicina-+-polimixina-b`, g14 14.2)
- Clorobutanol + para- (`clorobutanol-+-para`, g14 14.2)
- Dexametasona + neomicina (`dexametasona-+-neomicina`, g14 14.2)
- Dexametasona + neomicina + polimixina b (`dexametasona-+-neomicina-+-polimixina-b`, g14 14.2)
- Ofloxacina (`ofloxacina`, g14 14.2)
- Dexametasona + framicetina (`dexametasona-+-framicetina`, g15 15.1.1)
- Dexametasona + gentamicina (`dexametasona-+-gentamicina`, g15 15.1.1)
- Dexametasona + gentamicina + tetrizolina (`dexametasona-+-gentamicina-+-tetrizolina`, g15 15.1.1)
- Dexametasona + neomicina (`dexametasona-+-neomicina`, g15 15.1.1)
- Dexametasona + tobramicina (`dexametasona-+-tobramicina`, g15 15.1.1)
- Fluorometolona + neomicina (`fluorometolona-+-neomicina`, g15 15.1.1)
- Neomicina + polimixina b (`neomicina-+-polimixina-b`, g15 15.1.1)
- Norfloxacina (`norfloxacina`, g15 15.1.1)
- Ofloxacina (`ofloxacina`, g15 15.1.1)
- Oxitetraciclina (`oxitetraciclina`, g15 15.1.1)
- Prednisolona + cloranfenicol (`prednisolona-+-cloranfenicol`, g15 15.1.1)
- Prednisolona + neomicina (`prednisolona-+-neomicina`, g15 15.1.1)
- Prednisolona + neomicina + polimixina b (`prednisolona-+-neomicina-+-polimixina-b`, g15 15.1.1)
- Prednisolona + neomicina + sulfacetamida (`prednisolona-+-neomicina-+-sulfacetamida`, g15 15.1.1)
- Ganciclovir (`ganciclovir`, g15 15.1.3)
- Fluorometolona (`fluorometolona`, g15 15.2.1)
- Rimexolona (`rimexolona`, g15 15.2.1)
- Bendazac (`bendazac`, g15 15.2.2)
- Cetorolac (`cetorolac`, g15 15.2.2)
- Flurbiprofeno (`flurbiprofeno`, g15 15.2.2)
- Ácido cromoglícico (`acido-cromoglicico`, g15 15.2.3)
- Ácido espaglúmico (`acido-espaglumico`, g15 15.2.3)
- Antazolina + nafazolina (`antazolina-+-nafazolina`, g15 15.2.3)
- Emedastina (`emedastina`, g15 15.2.3)
- Epinastina (`epinastina`, g15 15.2.3)
- Fenilefrina (`fenilefrina`, g15 15.2.3)
- Levocabastina (`levocabastina`, g15 15.2.3)
- Nedocromil (`nedocromil`, g15 15.2.3)
- Tetrizolina (`tetrizolina`, g15 15.2.3)
- Ciclopentolato (`ciclopentolato`, g15 15.3.2)
- Apraclonidina (`apraclonidina`, g15 15.4.2)
- Betaxolol (`betaxolol`, g15 15.4.3)
- Carteolol (`carteolol`, g15 15.4.3)
- Levobunolol (`levobunolol`, g15 15.4.3)
- Bimatoprost (`bimatoprost`, g15 15.4.4)
- Tafluprost (`tafluprost`, g15 15.4.4)
- Bimatoprost + timolol (`bimatoprost-+-timolol`, g15 15.4.5)
- Brimonidina + timolol (`brimonidina-+-timolol`, g15 15.4.5)
- Brinzolamida (`brinzolamida`, g15 15.4.5)
- Latanoprost + timolol (`latanoprost-+-timolol`, g15 15.4.5)
- Timolol + dorzolamida (`timolol-+-dorzolamida`, g15 15.4.5)
- Álcool polivinílico (`alcool-polivinilico`, g15 15.6.1)
- Carbómero (`carbomero`, g15 15.6.1)
- Hipromelose (`hipromelose`, g15 15.6.1)
- Povidona (`povidona`, g15 15.6.1)
- Fluoresceína + oxibuprocaína (`fluoresceina-+-oxibuprocaina`, g15 15.6.2)
- Água de hamamelis (`agua-de-hamamelis`, g15 15.6.3)
- Pirenoxina (`pirenoxina`, g15 15.6.3)
- Retinol (`retinol`, g15 15.6.3)
- Bussulfano (`bussulfano`, g16 16.1.1)
- Ciclofosfamida (`ciclofosfamida`, g16 16.1.1)
- Estramustina (`estramustina`, g16 16.1.1)
- Fluorouracilo (`fluorouracilo`, g16 16.1.3)
- Tegafur + uramustina (`tegafur-+-uramustina`, g16 16.1.3)
- Etoposido (`etoposido`, g16 16.1.5)
- Teniposido (`teniposido`, g16 16.1.5)
- Lapatinib (`lapatinib`, g16 16.1.8)
- Medroxiprogesterona (`medroxiprogesterona`, g16 16.2.1.3)
- Megestrol (`megestrol`, g16 16.2.1.3)
- Buserrelina (`buserrelina`, g16 16.2.1.3)
- Triptorrelina (`triptorrelina`, g16 16.2.1.3)
- Ciproterona (`ciproterona`, g16 16.2.2.2)
- Flutamida (`flutamida`, g16 16.2.2.2)
- Nilutamida (`nilutamida`, g16 16.2.2.2)
- Exemestano (`exemestano`, g16 16.2.2.3)
- Degarrelix (`degarrelix`, g16 16.2.2.5)
- Acetato de glatirâmero (`acetato-de-glatiramero`, g16 16.3)
- Ácido micofenólico (`acido-micofenolico`, g16 16.3)
- Everolímus (`everolimus`, g16 16.3)
- Glicofosfopeptical (`glicofosfopeptical`, g16 16.3)
- Golimumab (`golimumab`, g16 16.3)
- Interferão alfa-2a (`interferao-alfa-2a`, g16 16.3)
- Interferão alfa-2b (`interferao-alfa-2b`, g16 16.3)
- Interferão beta-1a (`interferao-beta-1a`, g16 16.3)
- Interferão beta-1b (`interferao-beta-1b`, g16 16.3)
- Interferão gama-1b (`interferao-gama-1b`, g16 16.3)
- Peginterferão alfa-2a (`peginterferao-alfa-2a`, g16 16.3)
- Peginterferão alfa-2b (`peginterferao-alfa-2b`, g16 16.3)
- Sirolímus (`sirolimus`, g16 16.3)
- Folinato de cálcio (`folinato-de-calcio`, g16 16.3)
- Levofolinato de cálcio (`levofolinato-de-calcio`, g16 16.3)
- Mesna (`mesna`, g16 16.3)
- Penicilamina (`penicilamina`, g16 16.3)
- Vacina adsorvida pneumocócica (`vacina-adsorvida-pneumococica`, g18 18.1)
- Vacina contra a difteria, (`vacina-contra-a-difteria`, g18 18.1)
- Vacina contra o haemophilus (`vacina-contra-o-haemophilus`, g18 18.1)
- Vacina contra o meningococo (`vacina-contra-o-meningococo`, g18 18.1)
- Vacina contra o papilomavírus (`vacina-contra-o-papilomavirus`, g18 18.1)
- Vacina inactivada contra a (`vacina-inactivada-contra-a`, g18 18.1)
- Vacina inactivada contra a raiva (`vacina-inactivada-contra-a-raiva`, g18 18.1)
- Vacina pneumocócica poliosídica (`vacina-pneumococica-poliosidica`, g18 18.1)
- Vacina viva contra o rotavírus (`vacina-viva-contra-o-rotavirus`, g18 18.1)
- Vacina viva contra o sarampo (`vacina-viva-contra-o-sarampo`, g18 18.1)
- Lisado de colibacilos (`lisado-de-colibacilos`, g18 18.2)
- Lisado de escherichia coli (`lisado-de-escherichia-coli`, g18 18.2)
- Lisados polibacterianos (`lisados-polibacterianos`, g18 18.2)
- Imunoglobulina humana contra (`imunoglobulina-humana-contra`, g18 18.3)

</details>

