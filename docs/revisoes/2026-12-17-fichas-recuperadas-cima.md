# Fichas-rascunho recuperadas da CIMA (grafias e filtros) — 17-12-2026

Seguimento da [triagem das DCI sem FT na CIMA](2026-12-17-triagem-sem-cima.md): as 140 DCI das categorias «cima-grafia» e «cima-filtrado» voltaram a passar pelo bot depois de corrigir `scripts/enriquecer_cima.py`:

- grafias espanholas que as regras não apanhavam (lista `ALIAS`: -triptano → -triptán, -dipina → -dipino, -ase → -asa, «ácido X» → «X ácido», etc.);
- comparação do VTM sem depender da ordem das palavras nem de z/c (bromazepam = «bromacepam»);
- via «USO CUTÁNEO» aceite no grupo 13 (antes só «CUTÁNEA»);
- pedido com `Accept: application/json` (a CIMA respondia às vezes em texto simples e as secções ficavam vazias sem aviso).

Falsos positivos da triagem deixados de fora: piperazina (≠ piperaquina), cetazolam (≠ acetazolamida), desonida (≠ budesonida), *Lactobacillus casei* (≠ *L. gasseri*), di-hidroergocriptina (≠ di-hidroergocristina).

Escolhas corrigidas à mão: ácido acetilsalicílico 2.10 (analgésico) usa a FT de Aspirina 500 mg (nreg 2011) e não a de A.A.S. 100 mg (antiagregante); diclofenac 6.1.1 (aplicação tópica na boca) ficou sem ficha porque a CIMA só tinha comprimidos orais.

Resultado: **75 fichas-rascunho novas** (total 813 → 888), 65 continuam sem FT adequada. Mesmo formato das fichas-rascunho (D25): sem texto clínico, marcas e apresentações a confirmar, tag `rascunho-cima`. O texto espanhol das secções 4.1–4.9 está em `docs/revisoes/cima/2026-12-17-secoes-recuperadas.json.gz`; o tradutor Gemini apanha-o automaticamente. Eritromicina 13.4.2.1 e prometazina 13.8.2 têm FT sem secções na API (só a ligação).

## Fichas novas

| Ficha | DCI | Subgrupo | Vias | FT (CIMA) |
|---|---|---|---|---|
| toxina-botulinica-a | Toxina botulínica a | 2.3.2 | IM, SC | [BOCOUTURE 100 UNIDADES POLVO PARA SOLUCION INYECTABLE](https://cima.aemps.es/cima/dochtml/ft/81177/FT_81177.html) |
| palonossetrom | Palonossetrom | 2.7 | IV | [FERANT 250 MICROGRAMOS SOLUCION INYECTABLE EFG](https://cima.aemps.es/cima/dochtml/ft/83005/FT_83005.html) |
| bromazepam | Bromazepam | 2.9.1 | PO | [BROMAZEPAM NORMON 1,5 mg CAPSULAS DURAS EFG](https://cima.aemps.es/cima/dochtml/ft/73132/FT_73132.html) |
| acido-acetilsalicilico-g2 | Ácido acetilsalicílico | 2.10 | PO | [ASPIRINA 500 mg COMPRIMIDOS](https://cima.aemps.es/cima/dochtml/ft/2011/FT_2011.html) |
| clonixina | Clonixina | 2.10 | PO | [DOLALGIAL CLONIXINO LISINA 125 mg COMPRIMIDOS RECUBIERTOS](https://cima.aemps.es/cima/dochtml/ft/52738/FT_52738.html) |
| almotriptano | Almotriptano | 2.11 | PO | [ALMOTRIPTAN CINFA 12,5 MG COMPRIMIDOS RECUBIERTOS CON PELICULA EFG](https://cima.aemps.es/cima/dochtml/ft/78686/FT_78686.html) |
| eletriptano | Eletriptano | 2.11 | PO | [RELERT 20 mg COMPRIMIDOS RECUBIERTOS CON PELICULA](https://cima.aemps.es/cima/dochtml/ft/64122/FT_64122.html) |
| frovatriptano | Frovatriptano | 2.11 | PO | [FORVEY 2,5 mg COMPRIMIDOS RECUBIERTOS CON PELICULA](https://cima.aemps.es/cima/dochtml/ft/65009/FT_65009.html) (revogada em Espanha) |
| naratriptano | Naratriptano | 2.11 | PO | [NARAMIG 2,5 mg COMPRIMIDOS RECUBIERTOS CON PELICULA](https://cima.aemps.es/cima/dochtml/ft/61828/FT_61828.html) |
| zolmitriptano | Zolmitriptano | 2.11 | PO | [ZOLMITRIPTAN FLAS CINFA 2,5 mg COMPRIMIDOS BUCODISPERSABLES EFG](https://cima.aemps.es/cima/dochtml/ft/74385/FT_74385.html) |
| aspartato-de-arginina | Aspartato de arginina | 2.13.1 | PO | [POTENCIATOR 5 g SOLUCION ORAL](https://cima.aemps.es/cima/dochtml/ft/60684/FT_60684.html) |
| ginseng | Ginseng | 2.13.1 | PO | [REDSENG 300 mg CAPSULAS](https://cima.aemps.es/cima/dochtml/ft/75841/FT_75841.html) (revogada em Espanha) |
| modafinil | Modafinil | 2.13.4 | PO | [MODAFINILO ARISTO 100 MG COMPRIMIDOS EFG](https://cima.aemps.es/cima/dochtml/ft/84141/FT_84141.html) |
| lacidipina | Lacidipina | 3.4.3 | PO | [LACIMEN 4 mg COMPRIMIDOS RECUBIERTOS CON PELICULA](https://cima.aemps.es/cima/dochtml/ft/59897/FT_59897.html) |
| nitrendipina | Nitrendipina | 3.4.3 | PO | [NITRENDIPINO STADA 20 mg COMPRIMIDOS EFG](https://cima.aemps.es/cima/dochtml/ft/58172/FT_58172.html) (revogada em Espanha) |
| mesilato-de-di-hidroergocristina | Mesilato de di-hidroergocristina | 3.5.2 | PO | [DIERTINE 2 MG/ML GOTAS ORALES EN SOLUCIÓN](https://cima.aemps.es/cima/dochtml/ft/55942/FT_55942.html) |
| dobesilato-de-calcio | Dobesilato de cálcio | 3.6 | PO | [DOXIUM FUERTE 500 mg CAPSULAS DURAS](https://cima.aemps.es/cima/dochtml/ft/54553/FT_54553.html) |
| proteinosuccinilato-de-ferro | Proteínosuccinilato de ferro | 4.1.1 | PO | [LACTOFERRINA 40 MG SOLUCIÓN ORAL](https://cima.aemps.es/cima/dochtml/ft/59598/FT_59598.html) |
| eptifibatido | Eptifibatido | 4.3.1.4 | IV | [EPTIFIBATIDA ACCORD 0,75 MG/ML SOLUCION PARA PERFUSION EFG](https://cima.aemps.es/cima/dochtml/ft/1151065001/FT_1151065001.html) |
| reteplase | Reteplase | 4.3.2 | IV | [RAPILYSIN 10 U, POLVO Y DISOLVENTE PARA SOLUCION INYECTABLE](https://cima.aemps.es/cima/dochtml/ft/96018001/FT_96018001.html) (revogada em Espanha) |
| bicarbonato-de-sodio-g6 | Bicarbonato de sódio | 6.2.1 | PO, IV | [ALKA-SELTZER 2,1 g COMPRIMIDOS EFERVESCENTES](https://cima.aemps.es/cima/dochtml/ft/40876/FT_40876.html) |
| simeticone | Simeticone | 6.3.2.2.3 | PO | [AERO RED 40 mg COMPRIMIDOS MASTICABLES](https://cima.aemps.es/cima/dochtml/ft/36658/FT_36658.html) |
| orlistato | Orlistato | 6.5 | PO | [ALLI 60 MG CAPSULAS DURAS](https://cima.aemps.es/cima/dochtml/ft/07401009/FT_07401009.html) |
| darifenacina | Darifenacina | 7.4.2.2 | PO | [DARIFENACINA ARISTO 15 MG COMPRIMIDOS DE LIBERACION PROLONGADA EFG](https://cima.aemps.es/cima/dochtml/ft/86781/FT_86781.html) |
| tolterrodina | Tolterrodina | 7.4.2.2 | PO | [TOLTERODINA NEO CINFA 4 MG CAPSULAS DURAS DE LIBERACION PROLONGADA EFG](https://cima.aemps.es/cima/dochtml/ft/77250/FT_77250.html) |
| vardenafil | Vardenafil | 7.4.3 | PO | [SARILEN 10 MG COMPRIMIDOS RECUBIERTOS CON PELÍCULA EFG](https://cima.aemps.es/cima/dochtml/ft/82923/FT_82923.html) |
| tetracosactido | Tetracosactido | 8.1.1 | IM | [NUVACTHEN DEPOT 1MG/ML SUSPENSIÓN INYECTABLE](https://cima.aemps.es/cima/dochtml/ft/46454/FT_46454.html) (revogada em Espanha) |
| cetrorrelix | Cetrorrelix | 8.1.3 | SC | [CEZIBOE 0,25 MG SOLUCION INYECTABLE EN JERINGA PRECARGADA](https://cima.aemps.es/cima/dochtml/ft/85838/FT_85838.html) |
| deflazacorte | Deflazacorte | 8.2.2 | PO | [DEFLAZACORT CINFA 30 mg COMPRIMIDOS EFG](https://cima.aemps.es/cima/dochtml/ft/73873/FT_73873.html) |
| acarbose | Acarbose | 8.4.2 | PO | [ACARBOSA TECNIGEN 100 mg COMPRIMIDOS](https://cima.aemps.es/cima/dochtml/ft/70452/FT_70452.html) |
| acido-niflumico | Ácido niflúmico | 9.1.1 | PO | [NIFLACTOL 250 mg CAPSULAS](https://cima.aemps.es/cima/dochtml/ft/49818/FT_49818.html) |
| glucose-g11 | Glucose | 11.2.1.2 | PO, IV | [GLUCOSA PHYSAN 10% SOLUCION PARA PERFUSION](https://cima.aemps.es/cima/dochtml/ft/67796/FT_67796.html) |
| acido-ascorbico | Ácido ascórbico | 11.3.1.2 | IV, IM | [LAROSCORBINE 1000 mg/5 ml SOLUCION INYECTABLE](https://cima.aemps.es/cima/dochtml/ft/17536/FT_17536.html) |
| pidolato-de-magnesio | Pidolato de magnésio | 11.3.2.1.2 | PO | [ACTIMAG 400 MG/ML SOLUCION ORAL](https://cima.aemps.es/cima/dochtml/ft/56322/FT_56322.html) |
| cloreto-de-calcio | Cloreto de cálcio | 12.2.1 | IV | [CALRECIA 100 MMOL/L SOLUCION PARA PERFUSION](https://cima.aemps.es/cima/dochtml/ft/83899/FT_83899.html) |
| peroxido-de-hidrogenio | Peróxido de hidrogénio | 13.1.1 | tópica | [AGUA OXIGENADA CUVE 30 MG/ML SOLUCION CUTANEA Y CONCENTRADO PARA SOLUCION BUCAL](https://cima.aemps.es/cima/dochtml/ft/52807/FT_52807.html) |
| nitrofural | Nitrofural | 13.1.2 | tópica | [FURACIN 2 mg/g POMADA](https://cima.aemps.es/cima/dochtml/ft/16737/FT_16737.html) |
| amorolfina | Amorolfina | 13.1.3 | tópica | [AMOROLFINA STADA 50 mg/ml BARNIZ DE UÑAS MEDICAMENTOSO](https://cima.aemps.es/cima/dochtml/ft/75031/FT_75031.html) |
| bifonazol | Bifonazol | 13.1.3 | tópica | [CANESPIE BIFONAZOL 10 mg/g CREMA](https://cima.aemps.es/cima/dochtml/ft/74651/FT_74651.html) |
| ciclopirox | Ciclopirox | 13.1.3 | tópica | [CICLOPIROX OLAMINA ABAMED 15 MG/G CHAMPU](https://cima.aemps.es/cima/dochtml/ft/80496/FT_80496.html) |
| fenticonazol-g13 | Fenticonazol | 13.1.3 | tópica | [LOMEXIN 20 MG/G CREMA](https://cima.aemps.es/cima/dochtml/ft/61128/FT_61128.html) |
| miconazol-g13 | Miconazol | 13.1.3 | tópica, vaginal | [DAKTARIN 20 MG/G CREMA](https://cima.aemps.es/cima/dochtml/ft/50271/FT_50271.html) |
| sertaconazol-g13 | Sertaconazol | 13.1.3 | tópica | [DERMOFIX 20 MG/G CREMA](https://cima.aemps.es/cima/dochtml/ft/59078/FT_59078.html) |
| terbinafina-g13 | Terbinafina | 13.1.3 | tópica | [LAMISIL 10 MG/G CREMA](https://cima.aemps.es/cima/dochtml/ft/59434/FT_59434.html) |
| tioconazol-g13 | Tioconazol | 13.1.3 | tópica | [TROSID 280 mg/ml BARNIZ DE UÑAS MEDICAMENTOSO](https://cima.aemps.es/cima/dochtml/ft/58758/FT_58758.html) |
| aciclovir-g13 | Aciclovir | 13.1.4 | tópica | [ACICLOVIR NORMON 50 mg/g CREMA EFG](https://cima.aemps.es/cima/dochtml/ft/62127/FT_62127.html) |
| penciclovir | Penciclovir | 13.1.4 | tópica | [FENIVIR 10 mg/g CREMA](https://cima.aemps.es/cima/dochtml/ft/61462/FT_61462.html) |
| calcipotriol | Calcipotriol | 13.3.1 | tópica | [DAIVONEX 50 MICROGRAMOS/G CREMA](https://cima.aemps.es/cima/dochtml/ft/60944/FT_60944.html) |
| calcitriol-g13 | Calcitriol | 13.3.1 | tópica | [SILKIS 3 microgramos /g POMADA](https://cima.aemps.es/cima/dochtml/ft/64527/FT_64527.html) |
| tacalcitol | Tacalcitol | 13.3.1 | tópica | [BONALFA 4 MICROGRAMOS/G POMADA](https://cima.aemps.es/cima/dochtml/ft/62312/FT_62312.html) (revogada em Espanha) |
| acido-azelaico | Ácido azelaico | 13.4.2.1 | tópica | [FINACEA 150 mg/g GEL](https://cima.aemps.es/cima/dochtml/ft/65365/FT_65365.html) |
| adapaleno | Adapaleno | 13.4.2.1 | tópica | [DIFFERINE 1 mg/g CREMA](https://cima.aemps.es/cima/dochtml/ft/66158/FT_66158.html) |
| clindamicina-g13 | Clindamicina | 13.4.2.1 | tópica | [CLINWAS 10 MG/G GEL](https://cima.aemps.es/cima/dochtml/ft/60362/FT_60362.html) |
| eritromicina-g13 | Eritromicina | 13.4.2.1 | tópica | [DERIPIL SOLUCION](https://cima.aemps.es/cima/dochtml/ft/57686/FT_57686.html) (revogada em Espanha) |
| tretinoina | Tretinoína | 13.4.2.1 | tópica | [RETIRIDES 0,25 MG/G CREMA](https://cima.aemps.es/cima/dochtml/ft/60140/FT_60140.html) |
| clobetasona | Clobetasona | 13.5 | tópica | [EMOVATE CREMA](https://cima.aemps.es/cima/dochtml/ft/56273/FT_56273.html) (revogada em Espanha) |
| fluticasona-g13 | Fluticasona | 13.5 | tópica | [FLUNUTRAC 0,5 mg/g CREMA](https://cima.aemps.es/cima/dochtml/ft/72411/FT_72411.html) |
| mometasona | Mometasona | 13.5 | tópica | [ELOCOM 1 MG/G CREMA](https://cima.aemps.es/cima/dochtml/ft/59706/FT_59706.html) |
| diclofenac-g13 | Diclofenac | 13.8 | tópica | [CINFADOL SPRAY 39,2 MG/ML SOLUCIÓN PARA PULVERIZACIÓN CUTÁNEA](https://cima.aemps.es/cima/dochtml/ft/85218/FT_85218.html) |
| dimetindeno-g13 | Dimetindeno | 13.8.2 | tópica | [DERMAPIC 1 MG/G GEL](https://cima.aemps.es/cima/dochtml/ft/83552/FT_83552.html) |
| prometazina-g13 | Prometazina | 13.8.2 | tópica | [FENERGAN CREMA](https://cima.aemps.es/cima/dochtml/ft/17471/FT_17471.html) |
| acido-salicilico | Ácido salicílico | 13.8.3 | tópica | [CALLICIDA KENDU 500 mg/g POMADA](https://cima.aemps.es/cima/dochtml/ft/36058/FT_36058.html) |
| finasterida-g13 | Finasterida | 13.8.4 | tópica | [ALOCARE 2,275 MG/ML SOLUCION PARA PULVERIZACION CUTANEA](https://cima.aemps.es/cima/dochtml/ft/86827/FT_86827.html) |
| minoxidil | Minoxidil | 13.8.4 | tópica | [MINOXIDIL CINFA 50 MG/ML SOLUCION CUTANEA](https://cima.aemps.es/cima/dochtml/ft/84408/FT_84408.html) |
| pimecrolimus | Pimecrolímus | 13.8.5 | tópica | [ELIDEL 10 mg/g CREMA](https://cima.aemps.es/cima/dochtml/ft/65029/FT_65029.html) |
| acido-fusidico-g15 | Ácido fusídico | 15.1.1 | oftálmica | [FUCITHALMIC 10 mg/g GEL OFTALMICO](https://cima.aemps.es/cima/dochtml/ft/57812/FT_57812.html) |
| diclofenac-g15 | Diclofenac | 15.2.2 | oftálmica | [DICLOABAK 1 mg/ml COLIRIO EN SOLUCION](https://cima.aemps.es/cima/dochtml/ft/69475/FT_69475.html) |
| acido-espaglumico | Ácido espaglúmico | 15.2.3 | oftálmica | [NAAXIA 38 mg/ml COLIRIO EN SOLUCION](https://cima.aemps.es/cima/dochtml/ft/60127/FT_60127.html) |
| nedocromil | Nedocromil | 15.2.3 | oftálmica | [TILAVIST 20 MG/ML COLIRIO EN SOLUCIÓN](https://cima.aemps.es/cima/dochtml/ft/60719/FT_60719.html) |
| hipromelose | Hipromelose | 15.6.1 | oftálmica | [ARTIFIC 3,20 mg/ml COLIRIO EN SOLUCION](https://cima.aemps.es/cima/dochtml/ft/65810/FT_65810.html) |
| triptorrelina | Triptorrelina | 16.2.1.3 | IM, SC | [GONAPEPTYL DEPOT 3,75 mg POLVO Y DISOLVENTE PARA SUSPENSION INYECTABLE](https://cima.aemps.es/cima/dochtml/ft/64530/FT_64530.html) |
| acetato-de-glatiramero | Acetato de glatirâmero | 16.3 | SC | [COPAXONE 40 MG/ML SOLUCION INYECTABLE EN JERINGA PRECARGADA](https://cima.aemps.es/cima/dochtml/ft/79515/FT_79515.html) |
| acido-micofenolico | Ácido micofenólico | 16.3 | PO | [ACIDO MICOFENOLICO STADA 180 MG COMPRIMIDOS GASTRORRESISTENTES EFG](https://cima.aemps.es/cima/dochtml/ft/79535/FT_79535.html) |
| interferao-gama-1b | Interferão gama-1b | 16.3 | SC | [IMUKIN 100 microgramos SOLUCION INYECTABLE](https://cima.aemps.es/cima/dochtml/ft/60113/FT_60113.html) |
| flumazenilo-g16 | Flumazenilo | 16.3 | IV | [ANEXATE 0,5 mg/5 ml SOLUCION INYECTABLE](https://cima.aemps.es/cima/dochtml/ft/57806/FT_57806.html) |

## Continuam sem FT adequada na CIMA

| DCI | Subgrupo |
|---|---|
| Benzilpenicilina potássica | 1.1.1.1 |
| Benzilpenicilina procaínica | 1.1.1.1 |
| Piperacilina | 1.1.1.4 |
| Netilmicina | 1.1.7 |
| Ácido fusídico | 1.1.11 |
| Bacitracina | 1.1.11 |
| Ácido para-aminossalicílico | 1.1.12 |
| Piperazina | 1.4.1 |
| Mesilato de di-hidroergocriptina | 2.5.2 |
| Cetazolam | 2.9.1 |
| Flupentixol | 2.9.2 |
| Hipericão | 2.9.3 |
| Naftidrofurilo | 3.5.2 |
| Ácido nicotínico | 3.7 |
| Cobamamida | 4.1.2 |
| Folinato de cálcio | 4.1.2 |
| "heparinóide" | 4.3.1.3 |
| Estreptoquinase | 4.3.2 |
| Aprotinina | 4.4.1 |
| Diprofilina | 5.1.4 |
| Ácido cromoglícico | 5.1.5 |
| Diclofenac | 6.1.1 |
| Hexetidina | 6.1.1 |
| Tirotricina | 6.1.1 |
| Fosfato de alumínio | 6.2.1 |
| Lactobacillus casei | 6.6 |
| Silimarina | 6.9.1 |
| Tioconazol | 7.1.2 |
| Alprostadilo | 7.4.3 |
| Nomegestrol | 8.5.1.3 |
| Ácido mefenâmico | 9.1.1 |
| Etofenamato | 9.1.1 |
| Capsaícina | 9.1.10 |
| Etofenamato | 9.1.10 |
| Salicilato de dietilamina | 9.1.10 |
| Salicilato de metilo | 9.1.10 |
| Ácido hialurónico | 9.4 |
| Condroitina | 9.4 |
| Amilase | 9.5 |
| Dimetindeno | 10.1.1 |
| Prometazina | 10.1.1 |
| Levocarnitina | 11.1.1.2 |
| Cocarboxilase | 11.3.1.2 |
| Piritiona zinco | 13.1.3 |
| Tolnaftato | 13.1.3 |
| Acitretina | 13.3.2 |
| Desonida | 13.5 |
| Dexametasona | 13.5 |
| Dexpantenol | 13.7 |
| Ácido cromoglícico | 14.1.4 |
| Dexametasona | 14.2 |
| Ofloxacina | 14.2 |
| Levofloxacina | 15.1.1 |
| Clotrimazol | 15.1.2 |
| Flurbiprofeno | 15.2.2 |
| Indometacina | 15.2.2 |
| Ácido cromoglícico | 15.2.3 |
| Oximetazolina | 15.2.3 |
| Clonidina | 15.4.2 |
| Acetazolamida | 15.4.5 |
| Acetilcisteína | 15.6.1 |
| Retinol | 15.6.3 |
| Interferão alfa-2b | 16.3 |
| Peginterferão alfa-2a | 16.3 |
| Folinato de cálcio | 16.3 |

Nada aqui está validado: cada ficha precisa de redação (tradução automática marcada) e de revisão do RG contra o RCM português.
