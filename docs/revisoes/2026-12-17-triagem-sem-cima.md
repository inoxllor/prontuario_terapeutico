# Triagem das DCI do PT sem FT na CIMA

Gerado por `scripts/triagem_sem_cima.py` (580 DCI). Correspondências por nome, aproximadas: confirmar antes de criar fichas. Há falsos positivos conhecidos em `cima-grafia` (ex.: piperazina→piperaquina, cetazolam→acetazolamida, di-hidroergocriptina→di-hidroergocristina) e a categoria `ema` inclui medicamentos retirados/recusados (o estado vem entre parênteses).

**Próximo passo barato:** `cima-grafia` e `cima-filtrado` (140) voltam ao bot depois de corrigir `para_es()` (ex.: «ácido X» → «X ácido», «-triptano» → «-triptán», «-setrom» → «-setrón») e de rever os filtros de via/sal; `componentes` (36) podem ser montadas a partir das fichas existentes.

| Categoria | N.º | O que fazer |
|---|---|---|
| `cima-filtrado` | 69 | Princípio ativo existe na CIMA, mas o bot rejeitou (via, sal ou n.º de componentes não batem com o grupo) |
| `cima-grafia` | 71 | Nome parecido na CIMA: provável grafia espanhola diferente (corrigir para_es e voltar a correr o bot) |
| `ema` | 12 | Não está na CIMA mas há medicamento centralizado na EMA com INN parecido (RCM em PT na EMA) |
| `sem-fonte` | 200 | Nem CIMA nem EMA: só nacional, retirado do mercado ou nome antigo — precisa do RCM português |
| `componentes` | 36 | Associação: todos os componentes já têm ficha (ficha montada a partir deles) |
| `componentes-parcial` | 105 | Associação: só alguns componentes têm ficha |
| `sem-componentes` | 87 | Associação: nenhum componente tem ficha |

## cima-filtrado (69)

Princípio ativo existe na CIMA, mas o bot rejeitou (via, sal ou n.º de componentes não batem com o grupo).

| Grupo | Código | DCI | Pista |
|---|---|---|---|
| 1 | 1.1.1.1 | Benzilpenicilina potássica | BENCILPENICILINA POTASICA |
| 1 | 1.1.1.4 | Piperacilina | PIPERACILINA |
| 1 | 1.1.11 | Bacitracina | BACITRACINA |
| 1 | 1.1.7 | Netilmicina | NETILMICINA |
| 2 | 2.13.1 | Ginseng | GINSENG |
| 2 | 2.9.1 | Bromazepam | BROMAZEPAM |
| 2 | 2.9.2 | Flupentixol | FLUPENTIXOL |
| 2 | 2.9.3 | Hipericão | HIPERICON |
| 3 | 3.5.2 | Naftidrofurilo | NAFTIDROFURILO |
| 3 | 3.6 | Dobesilato de cálcio | DOBESILATO DE CALCIO |
| 4 | 4.1.2 | Cobamamida | COBAMAMIDA |
| 4 | 4.4.1 | Aprotinina | APROTININA |
| 5 | 5.1.4 | Diprofilina | DIPROFILINA |
| 6 | 6.1.1 | Hexetidina | HEXETIDINA |
| 6 | 6.1.1 | Tirotricina | TIROTRICINA |
| 6 | 6.9.1 | Silimarina | SILIMARINA |
| 7 | 7.1.2 | Tioconazol | TIOCONAZOL |
| 7 | 7.4.2.2 | Darifenacina | DARIFENACINA |
| 8 | 8.5.1.3 | Nomegestrol | NOMEGESTROL |
| 9 | 9.1.1 | Etofenamato | ETOFENAMATO |
| 9 | 9.1.10 | Capsaícina | CAPSAICINA |
| 9 | 9.1.10 | Etofenamato | ETOFENAMATO |
| 9 | 9.4 | Condroitina | CONDROITINA |
| 10 | 10.1.1 | Dimetindeno | DIMETINDENO |
| 10 | 10.1.1 | Prometazina | PROMETAZINA |
| 11 | 11.1.1.2 | Levocarnitina | LEVOCARNITINA |
| 13 | 13.1.2 | Nitrofural | NITROFURAL |
| 13 | 13.1.3 | Amorolfina | AMOROLFINA |
| 13 | 13.1.3 | Bifonazol | BIFONAZOL |
| 13 | 13.1.3 | Ciclopirox | CICLOPIROX |
| 13 | 13.1.3 | Fenticonazol | FENTICONAZOL |
| 13 | 13.1.3 | Miconazol | MICONAZOL |
| 13 | 13.1.3 | Sertaconazol | SERTACONAZOL |
| 13 | 13.1.3 | Terbinafina | TERBINAFINA  |
| 13 | 13.1.3 | Tioconazol | TIOCONAZOL |
| 13 | 13.1.3 | Tolnaftato | TOLNAFTATO |
| 13 | 13.1.4 | Aciclovir | ACICLOVIR |
| 13 | 13.1.4 | Penciclovir | PENCICLOVIR |
| 13 | 13.3.1 | Calcipotriol | CALCIPOTRIOL |
| 13 | 13.3.1 | Calcitriol | CALCITRIOL |
| 13 | 13.3.1 | Tacalcitol | TACALCITOL |
| 13 | 13.3.2 | Acitretina | ACITRETINA |
| 13 | 13.4.2.1 | Adapaleno | ADAPALENO |
| 13 | 13.4.2.1 | Clindamicina | CLINDAMICINA |
| 13 | 13.4.2.1 | Eritromicina | ERITROMICINA |
| 13 | 13.4.2.1 | Tretinoína | TRETINOINA |
| 13 | 13.5 | Clobetasona | CLOBETASONA |
| 13 | 13.5 | Dexametasona | DEXAMETASONA |
| 13 | 13.5 | Fluticasona | FLUTICASONA |
| 13 | 13.5 | Mometasona | MOMETASONA |
| 13 | 13.7 | Dexpantenol | DEXPANTENOL |
| 13 | 13.8.2 | Dimetindeno | DIMETINDENO |
| 13 | 13.8.2 | Prometazina | PROMETAZINA |
| 13 | 13.8.4 | Finasterida | FINASTERIDA |
| 13 | 13.8.4 | Minoxidil | MINOXIDIL |
| 13 | 13.8.5 | Pimecrolímus | PIMECROLIMUS |
| 14 | 14.2 | Dexametasona | DEXAMETASONA |
| 14 | 14.2 | Ofloxacina | OFLOXACINO |
| 15 | 15.1.1 | Levofloxacina | LEVOFLOXACINO |
| 15 | 15.1.2 | Clotrimazol | CLOTRIMAZOL |
| 15 | 15.2.2 | Flurbiprofeno | FLURBIPROFENO |
| 15 | 15.2.2 | Indometacina | INDOMETACINA |
| 15 | 15.2.3 | Oximetazolina | OXIMETAZOLINA |
| 15 | 15.4.2 | Clonidina | CLONIDINA |
| 15 | 15.4.5 | Acetazolamida | ACETAZOLAMIDA |
| 15 | 15.6.1 | Acetilcisteína | ACETILCISTEINA |
| 15 | 15.6.3 | Retinol | RETINOL |
| 16 | 16.3 | Interferão alfa-2b | INTERFERON ALFA- 2B |
| 16 | 16.3 | Peginterferão alfa-2a | PEGINTERFERON ALFA- 2A |

## cima-grafia (71)

Nome parecido na CIMA: provável grafia espanhola diferente (corrigir para_es e voltar a correr o bot).

| Grupo | Código | DCI | Pista |
|---|---|---|---|
| 1 | 1.1.1.1 | Benzilpenicilina procaínica | BENCILPENICILINA PROCAINA |
| 1 | 1.1.11 | Ácido fusídico | FUSIDICO ACIDO |
| 1 | 1.1.12 | Ácido para-aminossalicílico | PARA-AMINOSALICILICO ACIDO |
| 1 | 1.4.1 | Piperazina | PIPERAQUINA |
| 2 | 2.10 | Ácido acetilsalicílico | ACETILSALICILICO ACIDO |
| 2 | 2.10 | Clonixina | CLONIXINO |
| 2 | 2.11 | Almotriptano | ALMOTRIPTAN |
| 2 | 2.11 | Eletriptano | ELETRIPTAN |
| 2 | 2.11 | Frovatriptano | FROVATRIPTAN |
| 2 | 2.11 | Naratriptano | NARATRIPTAN HIDROCLORURO |
| 2 | 2.11 | Zolmitriptano | ZOLMITRIPTAN |
| 2 | 2.13.1 | Aspartato de arginina | ASPARTATO ARGININA |
| 2 | 2.13.4 | Modafinil | MODAFINILO |
| 2 | 2.3.2 | Toxina botulínica a | TOXINA BOTULINICA TIPO A |
| 2 | 2.5.2 | Mesilato de di-hidroergocriptina | DIHIDROERGOCRISTINA MESILATO |
| 2 | 2.7 | Palonossetrom | PALONOSETRON HIDROCLORURO |
| 2 | 2.9.1 | Cetazolam | ACETAZOLAMIDA |
| 3 | 3.4.3 | Lacidipina | LACIDIPINO |
| 3 | 3.4.3 | Nitrendipina | NITRENDIPINO |
| 3 | 3.5.2 | Mesilato de di-hidroergocristina | DIHIDROERGOCRISTINA MESILATO |
| 3 | 3.7 | Ácido nicotínico | NICOTINICO ACIDO |
| 4 | 4.1.1 | Proteínosuccinilato de ferro | PROTEINSUCCINILATO HIERRO |
| 4 | 4.1.2 | Folinato de cálcio | FOLINATO CALCIO |
| 4 | 4.3.1.3 | "heparinóide" | HEPARINOIDES |
| 4 | 4.3.1.4 | Eptifibatido | EPTIFIBATIDA |
| 4 | 4.3.2 | Estreptoquinase | ESTREPTOQUINASA |
| 4 | 4.3.2 | Reteplase | RETEPLASA |
| 5 | 5.1.5 | Ácido cromoglícico | CROMOGLICICO ACIDO |
| 6 | 6.1.1 | Diclofenac | DICLOFENACO SODICO |
| 6 | 6.2.1 | Bicarbonato de sódio | SODIO BICARBONATO |
| 6 | 6.2.1 | Fosfato de alumínio | ALUMINIO FOSFATO |
| 6 | 6.3.2.2.3 | Simeticone | SIMETICONA |
| 6 | 6.5 | Orlistato | ORLISTAT |
| 6 | 6.6 | Lactobacillus casei | LACTOBACILLUS GASSERI |
| 7 | 7.4.2.2 | Tolterrodina | TOLTERODINA |
| 7 | 7.4.3 | Alprostadilo | ALPROSTADIL |
| 7 | 7.4.3 | Vardenafil | VARDENAFILO HIDROCLORURO |
| 8 | 8.1.1 | Tetracosactido | TETRACOSACTIDA |
| 8 | 8.1.3 | Cetrorrelix | CETRORELIX |
| 8 | 8.2.2 | Deflazacorte | DEFLAZACORT |
| 8 | 8.4.2 | Acarbose | ACARBOSA |
| 9 | 9.1.1 | Ácido mefenâmico | MEFENAMICO ACIDO |
| 9 | 9.1.1 | Ácido niflúmico | NIFLUMICO ACIDO |
| 9 | 9.1.10 | Salicilato de dietilamina | SALICILATO DIETILAMINA |
| 9 | 9.1.10 | Salicilato de metilo | SALICILATO METILO |
| 9 | 9.4 | Ácido hialurónico | HIALURONICO ACIDO |
| 9 | 9.5 | Amilase | AMILASA |
| 11 | 11.2.1.2 | Glucose | GLUCOSA |
| 11 | 11.3.1.2 | Cocarboxilase | COCARBOXILASA |
| 11 | 11.3.1.2 | Ácido ascórbico | ASCORBICO ACIDO |
| 11 | 11.3.2.1.2 | Pidolato de magnésio | PIDOLATO MAGNESIO |
| 12 | 12.2.1 | Cloreto de cálcio | CLORETONA |
| 13 | 13.1.1 | Peróxido de hidrogénio | PEROXIDO DE HIDROGENO |
| 13 | 13.1.3 | Piritiona zinco | PIRITIONA ZINCICA |
| 13 | 13.4.2.1 | Ácido azelaico | AZELAICO ACIDO |
| 13 | 13.5 | Desonida | BUDESONIDA |
| 13 | 13.8 | Diclofenac | DICLOFENACO SODICO |
| 13 | 13.8.3 | Ácido salicílico | SALICILICO ACIDO |
| 14 | 14.1.4 | Ácido cromoglícico | CROMOGLICICO ACIDO |
| 15 | 15.1.1 | Ácido fusídico | FUSIDICO ACIDO |
| 15 | 15.2.2 | Diclofenac | DICLOFENACO SODICO |
| 15 | 15.2.3 | Ácido cromoglícico | CROMOGLICICO ACIDO |
| 15 | 15.2.3 | Ácido espaglúmico | ESPAGLUMICO ACIDO |
| 15 | 15.2.3 | Nedocromil | NEDOCROMILO SODICO |
| 15 | 15.6.1 | Hipromelose | HIPROMELOSA |
| 16 | 16.2.1.3 | Triptorrelina | TRIPTORELINA ACETATO |
| 16 | 16.3 | Acetato de glatirâmero | GLATIRAMERO ACETATO |
| 16 | 16.3 | Ácido micofenólico | MICOFENOLICO ACIDO |
| 16 | 16.3 | Interferão gama-1b | INTERFERON GAMMA-1B |
| 16 | 16.3 | Flumazenilo | FLUMAZENIL |
| 16 | 16.3 | Folinato de cálcio | FOLINATO CALCIO |

## ema (12)

Não está na CIMA mas há medicamento centralizado na EMA com INN parecido (RCM em PT na EMA).

| Grupo | Código | DCI | Pista |
|---|---|---|---|
| 1 | 1.1.8 | Telitromicina | Ketek (Withdrawn); Levviax (Withdrawn) |
| 1 | 1.2 | Cetoconazol | Ketoconazole AID-SCFM (Application withdrawn); Ketoconazole Esteve (previously Ketoconazole HRA) (Authorised) |
| 1 | 1.3.1.1 | Indinavir | Crixivan (Withdrawn) |
| 1 | 1.3.1.1 | Nelfinavir | Viracept (Withdrawn) |
| 1 | 1.3.1.3 | Estavudina | Zerit (Withdrawn) |
| 2 | 2.9.3 | Milnaciprano | Impulsor (Refused); Milnacipran Pierre Fabre Medicament (Refused) |
| 3 | 3.4.2 | Aliscireno | Enviage (Withdrawn); Rasilamlo (Withdrawn); Rasilez (Authorised) |
| 8 | 8.1.3 | Ganirrelix | Ganirelix Gedeon Richter (Authorised); Orgalutran (Authorised) |
| 9 | 9.1.10 | Picetoprofeno | Diractin (Application withdrawn) |
| 13 | 13.1.2 | Retapamulina | Altargo (Withdrawn) |
| 15 | 15.2.2 | Cetorolac | Omidria (Authorised) |
| 16 | 16.2.2.5 | Degarrelix | Degarelix Accord (Authorised); Firmagon (Authorised) |

## sem-fonte (200)

Nem CIMA nem EMA: só nacional, retirado do mercado ou nome antigo — precisa do RCM português.

| Grupo | Código | DCI | Pista |
|---|---|---|---|
| 1 | 1.1.10 | Lomefloxacina |  |
| 1 | 1.1.10 | Prulifloxacina |  |
| 1 | 1.1.2.1 | Cefatrizina |  |
| 1 | 1.1.2.1 | Cefradina |  |
| 1 | 1.1.2.2 | Cefeprozil |  |
| 1 | 1.1.2.2 | Cefonicida |  |
| 1 | 1.1.2.3 | Cefetamet |  |
| 1 | 1.1.2.3 | Cefodizima sódica |  |
| 1 | 1.3.1.3 | Didanosina |  |
| 1 | 1.4.1 | Flubendazol |  |
| 1 | 1.4.2 | Halofantrina |  |
| 1 | 1.4.2 | Mefloquina |  |
| 2 | 2.10 | Flupirtina |  |
| 2 | 2.11 | Oxitriptano |  |
| 2 | 2.11 | Mesilato de di-hidroergotamina |  |
| 2 | 2.13.1 | Hidrolisado cerebral de porco |  |
| 2 | 2.13.1 | Piritinol |  |
| 2 | 2.4 | Brometo de distigmina |  |
| 2 | 2.5.1 | Tri-hexifenidilo |  |
| 2 | 2.5.2 | Piribedil |  |
| 2 | 2.6 | Valproato semisódico |  |
| 2 | 2.7 | Tropissetrom |  |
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
| 2 | 2.9.2 | Melperona |  |
| 2 | 2.9.2 | Zotepina |  |
| 2 | 2.9.3 | Dosulepina |  |
| 2 | 2.9.3 | Pirlindol |  |
| 2 | 2.9.3 | Oxitriptano |  |
| 3 | 3.1.2 | Ubidecarenona |  |
| 3 | 3.3 | Etilefrina |  |
| 3 | 3.4.1.1 | Metolazona |  |
| 3 | 3.4.3 | Isradipina |  |
| 3 | 3.4.3 | Nilvadipina |  |
| 3 | 3.4.4.2.1 | Acebutolol |  |
| 3 | 3.4.4.2.2 | Tertatolol |  |
| 3 | 3.4.4.3 | Rilmenidina |  |
| 3 | 3.5.1 | Nicorandilo |  |
| 3 | 3.5.2 | Codergocrina |  |
| 3 | 3.6 | Aminaftona |  |
| 3 | 3.6 | Bioflavonóides |  |
| 3 | 3.6 | Centela |  |
| 3 | 3.6 | Cromocarbo dietilamina |  |
| 3 | 3.6 | Oxerrutinas |  |
| 3 | 3.6 | Vaccinium myrtillus |  |
| 3 | 3.7 | Ciprofibrato |  |
| 3 | 3.7 | Etofibrato |  |
| 3 | 3.7 | Ésteres etílicos 90 do ácido |  |
| 4 | 4.1.1 | Complexo hidróxido |  |
| 4 | 4.1.1 | Gluconato ferroso |  |
| 4 | 4.1.2 | Levofolinato de cálcio |  |
| 4 | 4.1.3 | Nandrolona |  |
| 4 | 4.2 | Molgramostim |  |
| 4 | 4.3.1.1 | Parnaparina sódica |  |
| 4 | 4.3.1.1 | Reviparina sódica |  |
| 4 | 4.3.1.3 | Mesoglicano sódico |  |
| 4 | 4.3.1.3 | Polisulfato sódico de pentosano |  |
| 4 | 4.3.1.4 | Indobufeno |  |
| 4 | 4.3.2 | Uroquinase |  |
| 4 | 4.4.1 | Ácido aminocapróico |  |
| 4 | 4.4.2 | Factor viii da coagulação humana |  |
| 4 | 4.4.2 | Hemocoagulase |  |
| 5 | 5.1.1 | Procaterol |  |
| 5 | 5.1.3.2 | Zafirlucaste |  |
| 5 | 5.1.5 | Cetotifeno |  |
| 5 | 5.2.1 | Butamirato |  |
| 5 | 5.2.1 | Dropropizina |  |
| 5 | 5.2.1 | Oxolamina |  |
| 5 | 5.2.2 | Bromexina |  |
| 5 | 5.2.2 | Fenspirida |  |
| 5 | 5.2.3 | Erisimo officinalis |  |
| 6 | 6.1.1 | Benzidamina |  |
| 6 | 6.1.1 | Brometo de domifeno |  |
| 6 | 6.1.1 | Cloreto de cetilpiridínio |  |
| 6 | 6.1.1 | Cloreto de zinco |  |
| 6 | 6.1.1 | Cloro-hexidina |  |
| 6 | 6.1.1 | Fluoreto de sódio |  |
| 6 | 6.1.1 | Fusafungina |  |
| 6 | 6.1.1 | Iodeto de tibezónio |  |
| 6 | 6.1.1 | Iodopovidona |  |
| 6 | 6.1.1 | Salicilato de colina |  |
| 6 | 6.2.1 | Carbonato de di-hidróxido |  |
| 6 | 6.2.1 | Hidróxido de alumínio |  |
| 6 | 6.2.1 | Hidróxido de magnésio |  |
| 6 | 6.2.2.2 | Cimetidina |  |
| 6 | 6.3.1 | Cisaprida |  |
| 6 | 6.3.2.1.2 | Sene |  |
| 6 | 6.3.2.1.3 | Plantago afra |  |
| 6 | 6.3.2.2.1 | Óleo essencial de hortelã |  |
| 6 | 6.4 | Brometo de pinavério |  |
| 6 | 6.4 | Propinoxato |  |
| 6 | 6.4 | Tiropramida |  |
| 6 | 6.6 | Tilactase |  |
| 6 | 6.7 | Cinchocaína |  |
| 6 | 6.9.1 | Ácido dimecrótico |  |
| 6 | 6.9.1 | Galium molugo |  |
| 6 | 6.9.1 | Trepibutona |  |
| 7 | 7.1.2 | Cloreto de dequalínio |  |
| 7 | 7.1.2 | Econazol |  |
| 7 | 7.1.2 | Iodopovidona |  |
| 7 | 7.1.2 | Isoconazol |  |
| 7 | 7.1.3 | Bacillus doederlein |  |
| 7 | 7.1.3 | Benzidamina |  |
| 7 | 7.1.3 | Policresuleno |  |
| 7 | 7.2.3 | Isoxsuprina |  |
| 7 | 7.4.2.1 | Mepartricina |  |
| 7 | 7.4.2.2 | Cloreto de tróspio |  |
| 7 | 7.4.3 | Ioimbina |  |
| 8 | 8.1.1 | Prolactina |  |
| 8 | 8.5.1.3 | Promegestona |  |
| 8 | 8.5.2 | Nandrolona |  |
| 9 | 9.1.10 | Benzidamina |  |
| 9 | 9.1.10 | Proglumetacina |  |
| 9 | 9.1.10 | Symphytum officinale |  |
| 9 | 9.1.2 | Bendazac |  |
| 9 | 9.1.5 | Acemetacina |  |
| 9 | 9.1.5 | Etodolac |  |
| 9 | 9.1.5 | Proglumetacina |  |
| 9 | 9.2 | Aurotiomalato de sódio |  |
| 9 | 9.5 | Bromelaína |  |
| 9 | 9.5 | Serrapeptase |  |
| 9 | 9.6.4 | Ranelato de estrôncio |  |
| 10 | 10.1.1 | Clorofenoxamina |  |
| 10 | 10.1.1 | Di-hexazina |  |
| 10 | 10.1.1 | Difenidramina |  |
| 10 | 10.1.1 | Mequitazina |  |
| 10 | 10.1.1 | Oxatomida |  |
| 11 | 11.1.1.2 | Aminoácidos |  |
| 11 | 11.3.1.1 | Alfatocoferol |  |
| 11 | 11.3.1.2 | Pangamato de cálcio |  |
| 11 | 11.3.1.3 | Multivitaminas |  |
| 11 | 11.3.1.3 | Vitaminas do complexo b |  |
| 11 | 11.3.2.1.2 | Aspartato de magnésio |  |
| 11 | 11.3.2.1.2 | Cloreto de magnésio |  |
| 11 | 11.3.2.2 | Fluoreto de sódio |  |
| 12 | 12.2.3 | Cloreto de magnésio |  |
| 12 | 12.2.8 | Electrólitos |  |
| 12 | 12.7.2 | Polistireno sulfonato de sódio |  |
| 13 | 13.1.1 | Cetrimida |  |
| 13 | 13.1.1 | Cloreto de benzalcónio |  |
| 13 | 13.1.2 | Sulfadiazina prata |  |
| 13 | 13.1.3 | Econazol |  |
| 13 | 13.1.3 | Omoconazol |  |
| 13 | 13.1.3 | Sulfureto de selénio |  |
| 13 | 13.1.4 | Tromantadina |  |
| 13 | 13.1.5 | Benzoato de benzilo |  |
| 13 | 13.1.5 | Crotamiton |  |
| 13 | 13.1.5 | Fenotrina |  |
| 13 | 13.2.1 | Óleo de soja |  |
| 13 | 13.3.1 | Alcatrão mineral |  |
| 13 | 13.3.1 | Ditranol |  |
| 13 | 13.4.2.1 | Peróxido de benzoílo |  |
| 13 | 13.5 | Acetonido de fluocinolona |  |
| 13 | 13.5 | Butirato de hidrocortisona |  |
| 13 | 13.5 | Difluocortolona |  |
| 13 | 13.5 | Probutato de hidrocortisona |  |
| 13 | 13.7 | Centela |  |
| 13 | 13.7 | Óxido de zinco |  |
| 13 | 13.8 | Hidroquinona |  |
| 13 | 13.8.1 | Colagenase |  |
| 13 | 13.8.2 | Clemastina |  |
| 13 | 13.8.2 | Clorofenoxamina |  |
| 14 | 14.1.2 | Furoato de fluticasona |  |
| 14 | 14.1.4 | Cetotifeno |  |
| 15 | 15.2.1 | Rimexolona |  |
| 15 | 15.2.2 | Bendazac |  |
| 15 | 15.4.3 | Levobunolol |  |
| 15 | 15.6.1 | Álcool polivinílico |  |
| 15 | 15.6.3 | Água de hamamelis |  |
| 15 | 15.6.3 | Pirenoxina |  |
| 16 | 16.1.5 | Teniposido |  |
| 16 | 16.2.1.3 | Buserrelina |  |
| 16 | 16.2.2.2 | Nilutamida |  |
| 16 | 16.3 | Glicofosfopeptical |  |
| 16 | 16.3 | Desferroxamina |  |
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

## componentes (36)

Associação: todos os componentes já têm ficha (ficha montada a partir deles).

| Grupo | Código | DCI | Pista |
|---|---|---|---|
| 2 | 2.2 | Lidocaína + adrenalina | 2/2 |
| 2 | 2.2 | Mepivacaína + adrenalina | 2/2 |
| 2 | 2.3.1 | Paracetamol + tiocolquicosido | 2/2 |
| 3 | 3.4.1.6 | Hidroclorotiazida + espironolactona | 2/2 |
| 3 | 3.4.2.1 | Enalapril + lercanidipina | 2/2 |
| 3 | 3.4.2.1 | Perindopril + amlodipina | 2/2 |
| 3 | 3.4.2.2 | Amlodipina + valsartan | 2/2 |
| 3 | 3.4.3 | Amlodipina + valsartan | 2/2 |
| 3 | 3.4.3 | Enalapril + lercanidipina | 2/2 |
| 3 | 3.4.3 | Felodipina + ramipril | 2/2 |
| 3 | 3.4.3 | Perindopril + amlodipina | 2/2 |
| 3 | 3.4.4.2.1 | Atenolol + clorotalidona | 2/2 |
| 3 | 3.7 | Sinvastatina + ezetimiba | 2/2 |
| 4 | 4.1.1 | Sulfato ferroso + ácido fólico | 2/2 |
| 5 | 5.1.1 | Brometo de ipratrópio + salbutamol | 2/2 |
| 5 | 5.1.1 | Guaifenesina + salbutamol | 2/2 |
| 5 | 5.1.2 | Brometo de ipratrópio + salbutamol | 2/2 |
| 5 | 5.2.2 | Carbocisteína + sobrerol | 2/2 |
| 7 | 7.4.2.1 | Dutasterida + tansulosina | 2/2 |
| 8 | 8.2.2 | Metilprednisolona + lidocaína | 2/2 |
| 8 | 8.4.2 | Glibenclamida + metformina | 2/2 |
| 9 | 9.1.2 | Diclofenac + misoprostol | 2/2 |
| 9 | 9.6.2 | Ácido alendrónico + colecalciferol | 2/2 |
| 11 | 11.3.2.1.1 | Carbonato de cálcio + colecalciferol | 2/2 |
| 11 | 11.3.2.4 | Bicarbonato de sódio + cloreto | 2/2 |
| 12 | 12.2.8 | Glucose + cloreto de sódio | 2/2 |
| 13 | 13.3.1 | Betametasona + calcipotriol | 2/2 |
| 13 | 13.4.2.1 | Eritromicina + isotretinoína | 2/2 |
| 13 | 13.6 | Betametasona + gentamicina | 2/2 |
| 13 | 13.6 | Dexametasona + neomicina | 2/2 |
| 13 | 13.6 | Miconazol + hidrocortisona | 2/2 |
| 14 | 14.2 | Dexametasona + neomicina | 2/2 |
| 15 | 15.1.1 | Dexametasona + gentamicina | 2/2 |
| 15 | 15.1.1 | Dexametasona + neomicina | 2/2 |
| 15 | 15.1.1 | Fluorometolona + neomicina | 2/2 |
| 15 | 15.1.1 | Prednisolona + neomicina | 2/2 |

## componentes-parcial (105)

Associação: só alguns componentes têm ficha.

| Grupo | Código | DCI | Pista |
|---|---|---|---|
| 1 | 1.1.1.1 | Benzilpenicilina benzatínica + benzilpenicilina potássica + benzilpenicilina procaínica | 1/3 |
| 1 | 1.1.7 | Bacitracina + neomicina | 1/2 |
| 2 | 2.10 | Ácido acetilsalicílico + codeína + cafeína | 1/3 |
| 2 | 2.10 | Ácido acetilsalicílico + paracetamol + ácido ascórbico | 1/3 |
| 2 | 2.10 | Clorofeniramina + paracetamol | 1/2 |
| 2 | 2.10 | Paracetamol + ácido ascórbico | 1/2 |
| 2 | 2.10 | Paracetamol + bromofeniramina | 1/2 |
| 2 | 2.10 | Paracetamol + clorofenamina + fenilefrina | 2/3 |
| 2 | 2.10 | Paracetamol + mepiramina + cafeína | 1/3 |
| 2 | 2.11 | Ergotamina + paracetamol + beladona (alcalóides) + cafeína | 1/4 |
| 2 | 2.11 | Paracetamol + codeína + buclizina | 2/3 |
| 2 | 2.2 | Articaína + adrenalina | 1/2 |
| 2 | 2.7 | Doxilamina + dicloverina + piridoxina | 2/3 |
| 2 | 2.9.3 | Amitriptilina + perfenazina | 1/2 |
| 3 | 3.4.1.6 | Hidroclorotiazida + triamtereno | 1/2 |
| 3 | 3.4.2 | Aliscireno + hidroclorotiazida | 1/2 |
| 3 | 3.4.2.2 | Amlodipina + olmesartan | 1/2 |
| 3 | 3.4.3 | Amlodipina + olmesartan | 1/2 |
| 3 | 3.6 | Escina + salicilato de dietilamina | 1/2 |
| 4 | 4.1.1 | Ácido fólico + complexo | 1/2 |
| 4 | 4.1.1 | Ácido fólico + ferro | 1/2 |
| 4 | 4.1.2 | Cianocobalamina + sais minerais | 1/2 |
| 4 | 4.3.1.4 | Ácido acetilsalicílico + dipiridamol | 1/2 |
| 5 | 5.1.1 | Ambroxol + clenbuterol | 1/2 |
| 5 | 5.1.1 | Brometo de ipratrópio + fenoterol | 1/2 |
| 5 | 5.1.2 | Brometo de ipratrópio + fenoterol | 1/2 |
| 5 | 5.2.1 | Codeína + feniltoloxamina | 1/2 |
| 5 | 5.2.1 | Dextrometorfano + efedrina | 1/2 |
| 5 | 5.2.2 | Ambroxol + clenbuterol | 1/2 |
| 6 | 6.1.1 | Benzidamina + benzocaína | 1/2 |
| 6 | 6.1.1 | Benzocaína + cloreto de cetilpiridínio | 1/2 |
| 6 | 6.1.1 | Benzocaína + cloreto de dequalínio | 1/2 |
| 6 | 6.1.1 | Cloreto de dequalínio + benzocaína + tripsina | 1/3 |
| 6 | 6.1.1 | Cloro-hexidina + clorobutanol | 1/2 |
| 6 | 6.1.1 | Tetracaína + cloro-hexidina | 1/2 |
| 6 | 6.1.1 | Tirotricina + benzocaína | 1/2 |
| 6 | 6.1.1 | Tirotricina + cloreto de cetilpiridínio + oxibuprocaína | 1/3 |
| 6 | 6.2.1 | Carbonato de cálcio + carbonato de magnésio | 1/2 |
| 6 | 6.2.2.5 | Alginato de sódio + bicarbonato de sódio + carbonato de cálcio | 2/3 |
| 6 | 6.3.2.1.2 | Ácido cítrico + óxido de magnésio + picossulfato de sódio | 1/3 |
| 6 | 6.3.2.1.2 | Bisacodilo + sene | 1/2 |
| 6 | 6.3.2.1.2 | Gelatina + glicerol | 1/2 |
| 6 | 6.3.2.1.2 | Maçã reineta + manitol + sene | 1/3 |
| 6 | 6.3.2.2.1 | Loperamida + simeticone | 1/2 |
| 6 | 6.3.2.2.3 | Loperamida + simeticone | 1/2 |
| 6 | 6.3.2.2.3 | Pancreatina + dimeticone | 1/2 |
| 6 | 6.6 | Pancreatina + dimeticone | 1/2 |
| 6 | 6.7 | Acetonido de fluocinolona + lidocaína + subgalhato de bismuto | 1/3 |
| 6 | 6.7 | Dobesilato de cálcio + lidocaína | 1/2 |
| 6 | 6.7 | Fluocortolona + lidocaína | 1/2 |
| 6 | 6.7 | Hidrocortisona + fenilefrina + lidocaína + tetracaína | 3/4 |
| 6 | 6.7 | Prednisolona + cinchocaína | 1/2 |
| 6 | 6.7 | Prednisolona + “heparinóide” | 1/2 |
| 6 | 6.7 | Tribenosido + lidocaína | 1/2 |
| 7 | 7.1.2 | Nifuratel + nistatina | 1/2 |
| 7 | 7.1.3 | Cloroquinaldol + promestrieno | 1/2 |
| 8 | 8.5.1.1 | Ciproterona + valerato de estradiol | 1/2 |
| 8 | 8.5.1.1 | Estradiol + gestodeno | 1/2 |
| 8 | 8.5.1.1 | Estradiol + levonorgestrel | 1/2 |
| 8 | 8.5.1.1 | Medroxiprogesterona + valerato de estradiol | 1/2 |
| 8 | 8.5.1.2 | Etinilestradiol + etonogestrel | 1/2 |
| 9 | 9.1.10 | Heparina sódica + salicilato | 1/2 |
| 9 | 9.6.3 | Carbonato de cólcio + colecalciferol | 1/2 |
| 11 | 11.3.1.2 | Fitina + glutamina + tiamina | 1/3 |
| 11 | 11.3.1.3 | Alfatocoferol + piridoxina + retinol | 1/3 |
| 11 | 11.3.1.3 | Cobamamida + cocarboxilase + piridoxina + riboflavina | 1/4 |
| 11 | 11.3.2.1.1 | Acetato de cálcio + carbonato | 1/2 |
| 11 | 11.3.2.1.1 | Carbonato de cálcio + lactogluconato de cálcio | 1/2 |
| 11 | 11.3.2.1.1 | Fosfato tricálcico + colecalciferol | 1/2 |
| 11 | 11.3.2.1.1 | Gluconato de cálcio + hidrogenofosfato de cálcio + colecalciferol | 2/3 |
| 11 | 11.3.2.1.1 | Hidrogenofosfato de cálcio + colecalciferol | 1/2 |
| 11 | 11.3.2.1.2 | Acetato de cálcio + carbonato | 1/2 |
| 11 | 11.3.2.4 | Electrólitos + glucose | 1/2 |
| 12 | 12.2.8 | Electrólitos + glucose | 1/2 |
| 13 | 13.1.2 | Bacitracina + neomicina | 1/2 |
| 13 | 13.3.1 | Betametasona + ácido salicílico | 1/2 |
| 13 | 13.3.1 | Triamcinolona + ácido | 1/2 |
| 13 | 13.4.2.1 | Clindamicina + peróxido de benzoílo | 1/2 |
| 13 | 13.4.2.1 | Eritromicina + acetato de zinco | 1/2 |
| 13 | 13.4.2.2 | Ciproterona + etinilestradiol | 1/2 |
| 13 | 13.5 | Dexametasona + clorofenamina | 1/2 |
| 13 | 13.6 | Acetonido de fluocinolona + neomicina | 1/2 |
| 13 | 13.6 | Betametasona + ácido fusídico | 1/2 |
| 13 | 13.6 | Betametasona + clioquinol | 1/2 |
| 13 | 13.6 | Betametasona + clotrimazol | 1/2 |
| 13 | 13.6 | Desonida + neomicina | 1/2 |
| 13 | 13.6 | Dexametasona + clioquinol | 1/2 |
| 13 | 13.6 | Dexametasona + clotrimazol | 1/2 |
| 13 | 13.6 | Econazol + triamcinolona | 1/2 |
| 13 | 13.6 | Hidrocortisona + ácido | 1/2 |
| 13 | 13.6 | Hidrocortisona + natamicina | 1/2 |
| 13 | 13.7 | Benzocaína + foliculina + retinol | 1/3 |
| 13 | 13.7 | Dexpantenol + cloro-hexidina | 1/2 |
| 13 | 13.7 | Retinol + colecalciferol | 1/2 |
| 13 | 13.8.2 | Lidocaína + prilocaína | 1/2 |
| 13 | 13.8.3 | Ácido salicílico + fluorouracilo | 1/2 |
| 13 | 13.8.6 | Cistina + piridoxina | 1/2 |
| 14 | 14.1.1 | Dimetindeno + fenilefrina | 1/2 |
| 14 | 14.2 | Acetonido de fluocinolona + neomicina + polimixina b | 1/3 |
| 14 | 14.2 | Dexametasona + neomicina + polimixina b | 2/3 |
| 15 | 15.1.1 | Dexametasona + framicetina | 1/2 |
| 15 | 15.1.1 | Neomicina + polimixina b | 1/2 |
| 15 | 15.1.1 | Prednisolona + cloranfenicol | 1/2 |
| 15 | 15.1.1 | Prednisolona + neomicina + polimixina b | 2/3 |
| 15 | 15.1.1 | Prednisolona + neomicina + sulfacetamida | 2/3 |

## sem-componentes (87)

Associação: nenhum componente tem ficha.

| Grupo | Código | DCI | Pista |
|---|---|---|---|
| 1 | 1.4.2 | Artesunato + mefloquina | 0/2 |
| 2 | 2.10 | Ácido acetilsalicílico + ácido | 0/2 |
| 2 | 2.10 | Ácido acetilsalicílico + cafeína | 0/2 |
| 2 | 2.13.1 | Aceglumato de deanol + heptaminol | 0/2 |
| 2 | 2.13.1 | Deanol + ácido ascórbico + para-aminobenzoato de magnésio | 0/3 |
| 2 | 2.13.1 | Deanol + glicerofosfato de magnésio + hesperidina | 0/3 |
| 2 | 2.13.1 | Deanol + gluco-heptonato de cálcio + lisina | 0/3 |
| 3 | 3.6 | Hesperidina + ruscus | 0/2 |
| 3 | 3.6 | Troxerrutina + “heparinóide” | 0/2 |
| 3 | 3.7 | Ácido nicotínico + laropiprant | 0/2 |
| 3 | 3.7 | Multivitaminas + ácido | 0/2 |
| 4 | 4.1.2 | Vitaminas do complexo b + folinato de cálcio | 0/2 |
| 5 | 5.2.1 | Difenidramina + levomentol | 0/2 |
| 5 | 5.2.3 | Cânfora + eucaliptol | 0/2 |
| 5 | 5.2.3 | Cânfora + eucaliptol + mentol | 0/3 |
| 5 | 5.2.3 | Óleo essencial de eucalipto + cânfora + mentol + óleo | 0/4 |
| 6 | 6.1.1 | Álcool diclorobenzílico + amilmetacresol | 0/2 |
| 6 | 6.1.1 | Cloreto de dequalínio + cinchocaína | 0/2 |
| 6 | 6.1.1 | Cloreto de zinco + mentol + salicilato de metilo | 0/3 |
| 6 | 6.1.1 | Dectaflúor + fluoreto de sódio + olaflúor | 0/3 |
| 6 | 6.1.1 | Fluoreto de sódio + fluorofosfato de sódio | 0/2 |
| 6 | 6.2.1 | Carbonato de di-hidróxido de alumínio e sódio + dimeticone | 0/2 |
| 6 | 6.2.1 | Hidróxido de alumínio + hidróxido de magnésio + dimeticone | 0/3 |
| 6 | 6.3.2.1.2 | Beladona + fenolftaleína e | 0/2 |
| 6 | 6.3.2.1.2 | Cascara + sene e outras | 0/2 |
| 6 | 6.3.2.1.2 | Citrato de sódio + laurilsulfoacetato de sódio | 0/2 |
| 6 | 6.3.2.1.2 | Docusato de sódio + sorbitol | 0/2 |
| 6 | 6.3.2.1.2 | Senosido a + senosido b | 0/2 |
| 6 | 6.3.2.1.3 | Bassorina + amieiro negro | 0/2 |
| 6 | 6.3.2.1.3 | Cassia angustifolia (fruto) + ispagula (mucilagem) + plantago ovata (sementes) | 0/3 |
| 6 | 6.3.2.1.3 | Ispagula (tegumento) + ispagula (semente) | 0/2 |
| 6 | 6.3.2.1.4 | Fosfato dissódico + fosfato | 0/2 |
| 6 | 6.4 | Clorodiazepóxido + brometo | 0/2 |
| 6 | 6.6 | Amilase + bromoprida + lipase + pepsina + simeticone | 0/5 |
| 6 | 6.7 | Células vivas de levedura + óleo de fígado de tubarão | 0/2 |
| 6 | 6.7 | Óxido de zinco + dióxido de titânio + tetracaína | 0/3 |
| 6 | 6.7 | Policresaleno + cinchocaína | 0/2 |
| 6 | 6.9.1 | Glucoronamida + ácido | 0/2 |
| 7 | 7.1.3 | Estriol + lactobacillus | 0/2 |
| 7 | 7.4.1 | Ácido cítrico + citrato de potássio + citrato de sódio | 0/3 |
| 7 | 7.4.2.1 | Pygeum africanum + sabal serulata | 0/2 |
| 8 | 8.4.1.2 | Insulina humana + insulina | 0/2 |
| 8 | 8.5.1.1 | Dienogest + valerato de estradiol | 0/2 |
| 8 | 8.5.1.1 | Norgestrel + valerato de estradiol | 0/2 |
| 8 | 8.5.1.2 | Cloromadinona + etinilestradiol | 0/2 |
| 8 | 8.5.1.2 | Dienogest + valerato de estradiol | 0/2 |
| 9 | 9.1.10 | Ácido flufenâmico + ácido | 0/2 |
| 9 | 9.1.10 | Ácido flufenâmico + “heparinóide” | 0/2 |
| 9 | 9.1.10 | Ácido salicílico + “heparinóide” | 0/2 |
| 9 | 9.1.10 | Ácido salicílico + mentol + nicotinato de benzilo | 0/3 |
| 9 | 9.1.10 | Ácido salicílico + salicilato de metilo + capsaícina + mentol | 0/4 |
| 9 | 9.1.10 | Nicoboxil + nonivamida | 0/2 |
| 9 | 9.1.10 | Salicilato de dietilamina + mirtecaína | 0/2 |
| 9 | 9.1.10 | Salicilato de glicol + mentol | 0/2 |
| 9 | 9.1.10 | Salicilato de metilo + mentol | 0/2 |
| 9 | 9.5 | Quimotripsina + tripsina | 0/2 |
| 10 | 10.1.1 | Pseudoefedrina + triprolidina | 0/2 |
| 11 | 11.3.1.3 | Vitaminas do complexo b + ácido | 0/2 |
| 11 | 11.3.1.3 | Vitaminas do complexo b + biotina | 0/2 |
| 11 | 11.3.1.3 | Vitaminas do complexo b + glutamina | 0/2 |
| 11 | 11.3.2.1.2 | Aspartato de magnésio + aspartato de potássio | 0/2 |
| 11 | 11.3.3 | Multivitaminas + sais minerais | 0/2 |
| 11 | 11.3.3 | Vitaminas do complexo b + cálcio | 0/2 |
| 13 | 13.1.1 | Álcool isopropílico + álcool | 0/2 |
| 13 | 13.1.2 | Bacitracina + polimixina b | 0/2 |
| 13 | 13.1.2 | Bacitracina + retinol | 0/2 |
| 13 | 13.1.2 | Clioquinol + ácido salicílico | 0/2 |
| 13 | 13.2.1 | Ácido láctico + lecitina de soja | 0/2 |
| 13 | 13.2.1 | Ácido salicílico + salicilato | 0/2 |
| 13 | 13.2.1 | Ictiol + óleo de soja | 0/2 |
| 13 | 13.2.1 | Óxido de zinco + ácido bórico | 0/2 |
| 13 | 13.2.1 | Óxido de zinco + amido | 0/2 |
| 13 | 13.2.1 | Ureia + ácido láctico | 0/2 |
| 13 | 13.2.3 | Ácido bórico + ácido salicílico + óxido de zinco e outras | 0/3 |
| 13 | 13.6 | Difluocortolona + cloroquinaldol | 0/2 |
| 13 | 13.6 | Difluocortolona + isoconazol | 0/2 |
| 13 | 13.7 | Fenoxietanol + triticum | 0/2 |
| 13 | 13.7 | Óxido de zinco + óleo | 0/2 |
| 13 | 13.7 | Óxido de zinco + talco | 0/2 |
| 13 | 13.8.2 | Difenidramina + calamina + cânfora | 0/3 |
| 13 | 13.8.3 | Ácido salicílico + ácido | 0/2 |
| 13 | 13.8.6 | Cistina + retinol | 0/2 |
| 14 | 14.1.1 | Cânfora + mentol | 0/2 |
| 14 | 14.1.1 | Lisozima + tonzilamina + isobenzidrina | 0/3 |
| 14 | 14.1.1 | Óleo essencial de tomilho + tintura de benjoim + tintura | 0/3 |
| 14 | 14.2 | Clorobutanol + para- | 0/2 |
| 16 | 16.1.3 | Tegafur + uramustina | 0/2 |
