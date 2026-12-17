# Fichas-rascunho a partir da CIMA — fármacos simples em falta (17-12-2026)

## Âmbito

Pedido do RG (17-12-2026): gerar com o bot da CIMA todos os fármacos simples do PT em falta, num único PR; associações num PR seguinte. Opção escolhida pelo RG: **rascunho com ligação à FT**.

- Inventário: `node scripts/reconciliar.mjs --inventario` (899 DCI em falta; 608 simples, sem «+»).
- Pesquisa e FT: `python3 scripts/enriquecer_cima.py --secoes` (practiv1, filtros de VTM, sal e via por grupo).
- Fichas: `python3 scripts/gerar_rascunhos_cima.py --aplicar` (novo).

## O que o bot preencheu

- **256 fichas novas** com `id`, `dci`, `grupo`, `cod`, ligação à FT da CIMA (`rcm`) e `fonte` com n.º de registo, data da FT e data de consulta.
- **ATC** de 5.º nível tirado da ficha da CIMA, com nota «confirmar no índice ATC/DDD da OMS» (não é o índice da OMS, ao contrário das restantes entradas de `atc.json`).
- **Vias** reunidas de todas as apresentações espanholas da mesma substância (VTM); nos grupos 13, 15, 14.x e 7.1 só as da FT escolhida, para não juntar vias sistémicas a fichas tópicas.
- Etiqueta `rascunho-cima` em `tags` para as encontrar e filtrar.

## O que fica por preencher

- **Texto clínico** (ind, pos, ir, ih, ped, ci, prec, intx, ea, gr, al): «Informação não disponível ou não validada. Rascunho: consultar a FT (CIMA), secção 4.x.» Sem `int`. O texto espanhol das secções 4.1–4.9 fica em `docs/revisoes/cima/2026-12-17-secoes-rascunhos.json.gz` para a tradução e o resumo (Gemini, PR seguinte) e revisão.
- **Marcas e apresentações portuguesas**: «A confirmar no Infomed» (a CIMA só tem as espanholas).
- Nenhuma ficha tem `validada`/`revisor`. A FT da CIMA não prova AIM nem comercialização em Portugal.
- Vias não mapeadas para o vocabulário (ficam fora de `vias`): epidural, intratecal, intra-articular, intradérmica, intravesical, intravítrea, bucofaríngea, gengival, entre outras.

## Fichas com FT de autorização revogada em Espanha (21)

cefaclor, lincomicina, fosamprenavir, saquinavir, adefovir, cloroquina, xipamida, benazepril, cilazapril, zofenopril, lenograstim, sobrerol, nateglinida, diacereina, mizolastina, acetato-de-calcio, levocabastina, epinastina, estramustina, interferao-alfa-2a, peginterferao-alfa-2b

## Fichas criadas por grupo

| Grupo | N.º |
|---|---|
| 1 | 28 |
| 2 | 49 |
| 3 | 19 |
| 4 | 10 |
| 5 | 4 |
| 6 | 18 |
| 7 | 13 |
| 8 | 27 |
| 9 | 16 |
| 10 | 6 |
| 11 | 6 |
| 13 | 1 |
| 14 | 8 |
| 15 | 26 |
| 16 | 24 |
| 20 | 1 |

## Não encontrados na CIMA (352) — não inventados

Sem medicamento na CIMA com a mesma substância (VTM), número de componentes, sal e via do grupo. Muitos não estão autorizados em Espanha, outros têm grafia espanhola diferente que a regra automática não apanha, e os do grupo 13/15 são sobretudo formas tópicas ou oftálmicas. Próximo passo: EMA, RCM português enviado pelo RG ou correção manual da grafia em `para_es()`.

| Grupo | Código | DCI | Termo pesquisado |
|---|---|---|---|
| 1 | 1.1.1.1 | Benzilpenicilina potássica | bencilpenicilina potásica |
| 1 | 1.1.1.1 | Benzilpenicilina procaínica | bencilpenicilina |
| 1 | 1.1.1.4 | Piperacilina | piperacilina |
| 1 | 1.1.10 | Lomefloxacina |  |
| 1 | 1.1.10 | Prulifloxacina |  |
| 1 | 1.1.11 | Ácido fusídico | ácido fusídico |
| 1 | 1.1.11 | Bacitracina | bacitracina |
| 1 | 1.1.12 | Ácido para-aminossalicílico |  |
| 1 | 1.1.2.1 | Cefatrizina |  |
| 1 | 1.1.2.1 | Cefradina |  |
| 1 | 1.1.2.2 | Cefeprozil |  |
| 1 | 1.1.2.2 | Cefonicida |  |
| 1 | 1.1.2.3 | Cefetamet |  |
| 1 | 1.1.2.3 | Cefodizima sódica |  |
| 1 | 1.1.7 | Netilmicina | netilmicina |
| 1 | 1.1.8 | Telitromicina |  |
| 1 | 1.2 | Cetoconazol | ketoconazol |
| 1 | 1.3.1.1 | Indinavir |  |
| 1 | 1.3.1.1 | Nelfinavir |  |
| 1 | 1.3.1.3 | Didanosina |  |
| 1 | 1.3.1.3 | Estavudina |  |
| 1 | 1.4.1 | Flubendazol |  |
| 1 | 1.4.1 | Piperazina |  |
| 1 | 1.4.2 | Halofantrina |  |
| 1 | 1.4.2 | Mefloquina |  |
| 2 | 2.10 | Ácido acetilsalicílico |  |
| 2 | 2.10 | Clonixina |  |
| 2 | 2.10 | Flupirtina |  |
| 2 | 2.11 | Almotriptano |  |
| 2 | 2.11 | Eletriptano |  |
| 2 | 2.11 | Frovatriptano |  |
| 2 | 2.11 | Naratriptano |  |
| 2 | 2.11 | Oxitriptano |  |
| 2 | 2.11 | Zolmitriptano |  |
| 2 | 2.11 | Mesilato de di-hidroergotamina |  |
| 2 | 2.13.1 | Aspartato de arginina | aspartato arginina |
| 2 | 2.13.1 | Ginseng | ginseng |
| 2 | 2.13.1 | Hidrolisado cerebral de porco |  |
| 2 | 2.13.1 | Piritinol |  |
| 2 | 2.13.4 | Modafinil | modafinil |
| 2 | 2.3.2 | Toxina botulínica a |  |
| 2 | 2.4 | Brometo de distigmina |  |
| 2 | 2.5.1 | Tri-hexifenidilo |  |
| 2 | 2.5.2 | Mesilato de di-hidroergocriptina |  |
| 2 | 2.5.2 | Piribedil |  |
| 2 | 2.6 | Valproato semisódico |  |
| 2 | 2.7 | Palonossetrom |  |
| 2 | 2.7 | Tropissetrom |  |
| 2 | 2.9.1 | Bromazepam | bromazepam |
| 2 | 2.9.1 | Cetazolam | cetazolam |
| 2 | 2.9.1 | Clorodiazepóxido |  |
| 2 | 2.9.1 | Cloxazolam |  |
| 2 | 2.9.1 | Estazolam |  |
| 2 | 2.9.1 | Halazepam |  |
| 2 | 2.9.1 | Loflazepato de etilo |  |
| 2 | 2.9.1 | Mexazolam |  |
| 2 | 2.9.1 | Oxazepam |  |
| 2 | 2.9.1 | Prazepam |  |
| 2 | 2.9.1 | Temazepam |  |
| 2 | 2.9.1 | Buspirona |  |
| 2 | 2.9.2 | Ciamemazina |  |
| 2 | 2.9.2 | Flufenazina |  |
| 2 | 2.9.2 | Flupentixol | flupentixol |
| 2 | 2.9.2 | Melperona |  |
| 2 | 2.9.2 | Zotepina |  |
| 2 | 2.9.3 | Dosulepina |  |
| 2 | 2.9.3 | Pirlindol |  |
| 2 | 2.9.3 | Milnaciprano |  |
| 2 | 2.9.3 | Hipericão | hipericón |
| 2 | 2.9.3 | Oxitriptano |  |
| 3 | 3.1.2 | Ubidecarenona |  |
| 3 | 3.3 | Etilefrina |  |
| 3 | 3.4.1.1 | Metolazona |  |
| 3 | 3.4.2 | Aliscireno |  |
| 3 | 3.4.3 | Isradipina |  |
| 3 | 3.4.3 | Lacidipina |  |
| 3 | 3.4.3 | Nilvadipina |  |
| 3 | 3.4.3 | Nitrendipina |  |
| 3 | 3.4.4.2.1 | Acebutolol |  |
| 3 | 3.4.4.2.2 | Tertatolol |  |
| 3 | 3.4.4.3 | Rilmenidina |  |
| 3 | 3.5.1 | Nicorandilo |  |
| 3 | 3.5.2 | Codergocrina |  |
| 3 | 3.5.2 | Mesilato de di-hidroergocristina |  |
| 3 | 3.5.2 | Naftidrofurilo | naftidrofurilo |
| 3 | 3.6 | Aminaftona |  |
| 3 | 3.6 | Bioflavonóides |  |
| 3 | 3.6 | Centela |  |
| 3 | 3.6 | Cromocarbo dietilamina |  |
| 3 | 3.6 | Dobesilato de cálcio | dobesilato de cálcio |
| 3 | 3.6 | Oxerrutinas |  |
| 3 | 3.6 | Vaccinium myrtillus |  |
| 3 | 3.7 | Ciprofibrato |  |
| 3 | 3.7 | Etofibrato |  |
| 3 | 3.7 | Ácido nicotínico | ácido nicotínico |
| 3 | 3.7 | Ésteres etílicos 90 do ácido |  |
| 4 | 4.1.1 | Complexo hidróxido |  |
| 4 | 4.1.1 | Gluconato ferroso |  |
| 4 | 4.1.1 | Proteínosuccinilato de ferro |  |
| 4 | 4.1.2 | Cobamamida | cobamamida |
| 4 | 4.1.2 | Folinato de cálcio | folinato cálcio |
| 4 | 4.1.2 | Levofolinato de cálcio |  |
| 4 | 4.1.3 | Nandrolona |  |
| 4 | 4.2 | Molgramostim |  |
| 4 | 4.3.1.1 | Parnaparina sódica |  |
| 4 | 4.3.1.1 | Reviparina sódica |  |
| 4 | 4.3.1.3 | "heparinóide" |  |
| 4 | 4.3.1.3 | Mesoglicano sódico |  |
| 4 | 4.3.1.3 | Polisulfato sódico de pentosano |  |
| 4 | 4.3.1.4 | Eptifibatido |  |
| 4 | 4.3.1.4 | Indobufeno |  |
| 4 | 4.3.2 | Estreptoquinase |  |
| 4 | 4.3.2 | Reteplase |  |
| 4 | 4.3.2 | Uroquinase |  |
| 4 | 4.4.1 | Ácido aminocapróico |  |
| 4 | 4.4.1 | Aprotinina | aprotinina |
| 4 | 4.4.2 | Factor viii da coagulação humana |  |
| 4 | 4.4.2 | Hemocoagulase |  |
| 5 | 5.1.1 | Procaterol |  |
| 5 | 5.1.3.2 | Zafirlucaste |  |
| 5 | 5.1.4 | Diprofilina | diprofilina |
| 5 | 5.1.5 | Ácido cromoglícico |  |
| 5 | 5.1.5 | Cetotifeno | ketotifeno |
| 5 | 5.2.1 | Butamirato |  |
| 5 | 5.2.1 | Dropropizina | dropropizina |
| 5 | 5.2.1 | Oxolamina |  |
| 5 | 5.2.2 | Bromexina |  |
| 5 | 5.2.2 | Fenspirida |  |
| 5 | 5.2.3 | Erisimo officinalis |  |
| 6 | 6.1.1 | Benzidamina |  |
| 6 | 6.1.1 | Brometo de domifeno |  |
| 6 | 6.1.1 | Cloreto de cetilpiridínio |  |
| 6 | 6.1.1 | Cloreto de zinco |  |
| 6 | 6.1.1 | Cloro-hexidina |  |
| 6 | 6.1.1 | Diclofenac | diclofenac |
| 6 | 6.1.1 | Fluoreto de sódio |  |
| 6 | 6.1.1 | Fusafungina |  |
| 6 | 6.1.1 | Hexetidina | hexetidina |
| 6 | 6.1.1 | Iodeto de tibezónio |  |
| 6 | 6.1.1 | Iodopovidona |  |
| 6 | 6.1.1 | Salicilato de colina |  |
| 6 | 6.1.1 | Tirotricina | tirotricina |
| 6 | 6.2.1 | Bicarbonato de sódio |  |
| 6 | 6.2.1 | Carbonato de di-hidróxido |  |
| 6 | 6.2.1 | Fosfato de alumínio | alumínio |
| 6 | 6.2.1 | Hidróxido de alumínio | hidróxido de alumínio |
| 6 | 6.2.1 | Hidróxido de magnésio |  |
| 6 | 6.2.2.2 | Cimetidina |  |
| 6 | 6.3.1 | Cisaprida |  |
| 6 | 6.3.2.1.2 | Sene |  |
| 6 | 6.3.2.1.3 | Plantago afra |  |
| 6 | 6.3.2.2.1 | Óleo essencial de hortelã |  |
| 6 | 6.3.2.2.3 | Simeticone |  |
| 6 | 6.4 | Brometo de pinavério |  |
| 6 | 6.4 | Propinoxato |  |
| 6 | 6.4 | Tiropramida |  |
| 6 | 6.5 | Orlistato |  |
| 6 | 6.6 | Lactobacillus casei |  |
| 6 | 6.6 | Tilactase |  |
| 6 | 6.7 | Cinchocaína |  |
| 6 | 6.9.1 | Ácido dimecrótico |  |
| 6 | 6.9.1 | Galium molugo |  |
| 6 | 6.9.1 | Silimarina | silimarina |
| 6 | 6.9.1 | Trepibutona |  |
| 7 | 7.1.2 | Cloreto de dequalínio |  |
| 7 | 7.1.2 | Econazol |  |
| 7 | 7.1.2 | Iodopovidona |  |
| 7 | 7.1.2 | Isoconazol |  |
| 7 | 7.1.2 | Tioconazol | tioconazol |
| 7 | 7.1.3 | Bacillus doederlein |  |
| 7 | 7.1.3 | Benzidamina |  |
| 7 | 7.1.3 | Policresuleno |  |
| 7 | 7.2.3 | Isoxsuprina |  |
| 7 | 7.4.2.1 | Mepartricina |  |
| 7 | 7.4.2.2 | Cloreto de tróspio |  |
| 7 | 7.4.2.2 | Darifenacina | darifenacina |
| 7 | 7.4.2.2 | Tolterrodina |  |
| 7 | 7.4.3 | Alprostadilo |  |
| 7 | 7.4.3 | Ioimbina |  |
| 7 | 7.4.3 | Vardenafil | vardenafil |
| 8 | 8.1.1 | Prolactina |  |
| 8 | 8.1.1 | Tetracosactido |  |
| 8 | 8.1.3 | Cetrorrelix |  |
| 8 | 8.1.3 | Ganirrelix |  |
| 8 | 8.2.2 | Deflazacorte |  |
| 8 | 8.4.2 | Acarbose |  |
| 8 | 8.5.1.3 | Nomegestrol | nomegestrol |
| 8 | 8.5.1.3 | Promegestona |  |
| 8 | 8.5.2 | Nandrolona |  |
| 9 | 9.1.1 | Ácido mefenâmico |  |
| 9 | 9.1.1 | Ácido niflúmico |  |
| 9 | 9.1.1 | Etofenamato | etofenamato |
| 9 | 9.1.10 | Benzidamina |  |
| 9 | 9.1.10 | Capsaícina | capsaícina |
| 9 | 9.1.10 | Etofenamato | etofenamato |
| 9 | 9.1.10 | Picetoprofeno |  |
| 9 | 9.1.10 | Proglumetacina |  |
| 9 | 9.1.10 | Salicilato de dietilamina | salicilato dietilamina |
| 9 | 9.1.10 | Salicilato de metilo | salicilato metilo |
| 9 | 9.1.10 | Symphytum officinale |  |
| 9 | 9.1.2 | Bendazac |  |
| 9 | 9.1.5 | Acemetacina |  |
| 9 | 9.1.5 | Etodolac |  |
| 9 | 9.1.5 | Proglumetacina |  |
| 9 | 9.2 | Aurotiomalato de sódio |  |
| 9 | 9.4 | Ácido hialurónico |  |
| 9 | 9.4 | Condroitina | condroitina |
| 9 | 9.5 | Amilase |  |
| 9 | 9.5 | Bromelaína | bromelaína |
| 9 | 9.5 | Serrapeptase |  |
| 9 | 9.6.4 | Ranelato de estrôncio |  |
| 10 | 10.1.1 | Clorofenoxamina |  |
| 10 | 10.1.1 | Di-hexazina |  |
| 10 | 10.1.1 | Difenidramina |  |
| 10 | 10.1.1 | Dimetindeno | dimetindeno |
| 10 | 10.1.1 | Mequitazina |  |
| 10 | 10.1.1 | Oxatomida |  |
| 10 | 10.1.1 | Prometazina | prometazina |
| 11 | 11.1.1.2 | Aminoácidos |  |
| 11 | 11.1.1.2 | Levocarnitina | levocarnitina |
| 11 | 11.2.1.2 | Glucose |  |
| 11 | 11.3.1.1 | Alfatocoferol |  |
| 11 | 11.3.1.2 | Cocarboxilase |  |
| 11 | 11.3.1.2 | Pangamato de cálcio |  |
| 11 | 11.3.1.2 | Ácido ascórbico |  |
| 11 | 11.3.1.3 | Multivitaminas |  |
| 11 | 11.3.1.3 | Vitaminas do complexo b |  |
| 11 | 11.3.2.1.2 | Aspartato de magnésio |  |
| 11 | 11.3.2.1.2 | Cloreto de magnésio |  |
| 11 | 11.3.2.1.2 | Pidolato de magnésio | pidolato magnésio |
| 11 | 11.3.2.2 | Fluoreto de sódio |  |
| 12 | 12.2.1 | Cloreto de cálcio |  |
| 12 | 12.2.3 | Cloreto de magnésio |  |
| 12 | 12.2.8 | Electrólitos |  |
| 12 | 12.7.2 | Polistireno sulfonato de sódio |  |
| 13 | 13.1.1 | Cetrimida |  |
| 13 | 13.1.1 | Cloreto de benzalcónio |  |
| 13 | 13.1.1 | Peróxido de hidrogénio |  |
| 13 | 13.1.2 | Nitrofural | nitrofural |
| 13 | 13.1.2 | Retapamulina |  |
| 13 | 13.1.2 | Sulfadiazina prata |  |
| 13 | 13.1.3 | Amorolfina | amorolfina |
| 13 | 13.1.3 | Bifonazol | bifonazol |
| 13 | 13.1.3 | Ciclopirox | ciclopirox |
| 13 | 13.1.3 | Econazol |  |
| 13 | 13.1.3 | Fenticonazol | fenticonazol |
| 13 | 13.1.3 | Miconazol | miconazol |
| 13 | 13.1.3 | Omoconazol |  |
| 13 | 13.1.3 | Piritiona zinco |  |
| 13 | 13.1.3 | Sertaconazol | sertaconazol |
| 13 | 13.1.3 | Sulfureto de selénio |  |
| 13 | 13.1.3 | Terbinafina | terbinafina |
| 13 | 13.1.3 | Tioconazol | tioconazol |
| 13 | 13.1.3 | Tolnaftato | tolnaftato |
| 13 | 13.1.4 | Aciclovir | aciclovir |
| 13 | 13.1.4 | Penciclovir | penciclovir |
| 13 | 13.1.4 | Tromantadina |  |
| 13 | 13.1.5 | Benzoato de benzilo | benzoato de bencilo |
| 13 | 13.1.5 | Crotamiton |  |
| 13 | 13.1.5 | Fenotrina |  |
| 13 | 13.2.1 | Óleo de soja |  |
| 13 | 13.3.1 | Alcatrão mineral |  |
| 13 | 13.3.1 | Calcipotriol | calcipotriol |
| 13 | 13.3.1 | Calcitriol | calcitriol |
| 13 | 13.3.1 | Ditranol |  |
| 13 | 13.3.1 | Tacalcitol | tacalcitol |
| 13 | 13.3.2 | Acitretina | acitretina |
| 13 | 13.4.2.1 | Ácido azelaico |  |
| 13 | 13.4.2.1 | Adapaleno | adapaleno |
| 13 | 13.4.2.1 | Clindamicina | clindamicina |
| 13 | 13.4.2.1 | Eritromicina | eritromicina |
| 13 | 13.4.2.1 | Peróxido de benzoílo | peróxido de benzoílo |
| 13 | 13.4.2.1 | Tretinoína | tretinoína |
| 13 | 13.5 | Acetonido de fluocinolona |  |
| 13 | 13.5 | Butirato de hidrocortisona |  |
| 13 | 13.5 | Clobetasona | clobetasona |
| 13 | 13.5 | Desonida | desonida |
| 13 | 13.5 | Dexametasona | dexametasona |
| 13 | 13.5 | Difluocortolona |  |
| 13 | 13.5 | Fluticasona | fluticasona |
| 13 | 13.5 | Mometasona | mometasona |
| 13 | 13.5 | Probutato de hidrocortisona |  |
| 13 | 13.7 | Centela |  |
| 13 | 13.7 | Dexpantenol | dexpantenol |
| 13 | 13.7 | Óxido de zinco |  |
| 13 | 13.8 | Diclofenac | diclofenac |
| 13 | 13.8 | Hidroquinona | hidroquinona |
| 13 | 13.8.1 | Colagenase |  |
| 13 | 13.8.2 | Clemastina |  |
| 13 | 13.8.2 | Clorofenoxamina |  |
| 13 | 13.8.2 | Dimetindeno | dimetindeno |
| 13 | 13.8.2 | Prometazina | prometazina |
| 13 | 13.8.3 | Ácido salicílico | ácido salicílico |
| 13 | 13.8.4 | Finasterida | finasterida |
| 13 | 13.8.4 | Minoxidil | minoxidil |
| 13 | 13.8.5 | Pimecrolímus | pimecrolímus |
| 14 | 14.1.2 | Furoato de fluticasona |  |
| 14 | 14.1.4 | Ácido cromoglícico |  |
| 14 | 14.1.4 | Cetotifeno | ketotifeno |
| 14 | 14.2 | Dexametasona | dexametasona |
| 14 | 14.2 | Ofloxacina | ofloxacino |
| 15 | 15.1.1 | Ácido fusídico | ácido fusídico |
| 15 | 15.1.1 | Levofloxacina | levofloxacino |
| 15 | 15.1.2 | Clotrimazol | clotrimazol |
| 15 | 15.2.1 | Rimexolona |  |
| 15 | 15.2.2 | Bendazac |  |
| 15 | 15.2.2 | Cetorolac | ketorolac |
| 15 | 15.2.2 | Diclofenac | diclofenac |
| 15 | 15.2.2 | Flurbiprofeno | flurbiprofeno |
| 15 | 15.2.2 | Indometacina | indometacina |
| 15 | 15.2.3 | Ácido cromoglícico |  |
| 15 | 15.2.3 | Ácido espaglúmico |  |
| 15 | 15.2.3 | Nedocromil | nedocromil |
| 15 | 15.2.3 | Oximetazolina | oximetazolina |
| 15 | 15.4.2 | Clonidina | clonidina |
| 15 | 15.4.3 | Levobunolol |  |
| 15 | 15.4.5 | Acetazolamida | acetazolamida |
| 15 | 15.6.1 | Acetilcisteína | acetilcisteína |
| 15 | 15.6.1 | Álcool polivinílico |  |
| 15 | 15.6.1 | Hipromelose |  |
| 15 | 15.6.3 | Água de hamamelis |  |
| 15 | 15.6.3 | Pirenoxina |  |
| 15 | 15.6.3 | Retinol | retinol |
| 16 | 16.1.5 | Teniposido |  |
| 16 | 16.2.1.3 | Buserrelina |  |
| 16 | 16.2.1.3 | Triptorrelina |  |
| 16 | 16.2.2.2 | Nilutamida |  |
| 16 | 16.2.2.5 | Degarrelix |  |
| 16 | 16.3 | Acetato de glatirâmero |  |
| 16 | 16.3 | Ácido micofenólico |  |
| 16 | 16.3 | Glicofosfopeptical |  |
| 16 | 16.3 | Interferão alfa-2b | interferón alfa-2b |
| 16 | 16.3 | Interferão gama-1b |  |
| 16 | 16.3 | Peginterferão alfa-2a |  |
| 16 | 16.3 | Desferroxamina |  |
| 16 | 16.3 | Flumazenilo |  |
| 16 | 16.3 | Folinato de cálcio | folinato cálcio |
| 16 | 16.3 | Levofolinato de cálcio |  |
| 18 | 18.1 | Vacina adsorvida pneumocócica |  |
| 18 | 18.1 | Vacina contra a difteria, |  |
| 18 | 18.1 | Vacina contra o haemophilus |  |
| 18 | 18.1 | Vacina contra o meningococo |  |
| 18 | 18.1 | Vacina contra o papilomavírus |  |
| 18 | 18.1 | Vacina inactivada contra a |  |
| 18 | 18.1 | Vacina inactivada contra a raiva |  |
| 18 | 18.1 | Vacina pneumocócica poliosídica |  |
| 18 | 18.1 | Vacina viva contra o rotavírus |  |
| 18 | 18.1 | Vacina viva contra o sarampo |  |
| 18 | 18.2 | Lisado de colibacilos |  |
| 18 | 18.2 | Lisado de escherichia coli |  |
| 18 | 18.2 | Lisados polibacterianos |  |
| 18 | 18.3 | Imunoglobulina humana contra |  |
