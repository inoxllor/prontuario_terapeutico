# Fichas-rascunho a partir da CIMA — associações em falta (17-12-2026)

Segundo PR pedido pelo RG, depois dos fármacos simples (PR 85). Mesmo método e mesmas regras (D25): `reconciliar.mjs --inventario` → `enriquecer_cima.py --secoes` (só aceita medicamentos com exatamente os mesmos componentes, mesmo sal e via compatível com o grupo) → `gerar_rascunhos_cima.py --aplicar`.

- **63 fichas-rascunho novas** de 291 associações do PT em falta (total 750 → 813).
- ATC e vias da CIMA; texto clínico remete para a FT; marcas e apresentações a confirmar; nenhuma validada; etiqueta `rascunho-cima`.
- Texto espanhol das secções 4.x em `docs/revisoes/cima/2026-12-17-secoes-associacoes.json.gz`, para a tradução pelo Gemini (`gemini-traducao.yml` lê agora todos os ficheiros dessa pasta).
- 5 com FT de autorização revogada em Espanha: abacavir-lamivudina-zidovudina, deanol-heptaminol, altizida-espironolactona, benazepril-hidroclorotiazida, fluoresceina-oxibuprocaina.

## Por grupo

| Grupo | N.º |
|---|---|
| 1 | 6 |
| 2 | 9 |
| 3 | 19 |
| 4 | 1 |
| 6 | 2 |
| 8 | 16 |
| 10 | 1 |
| 11 | 1 |
| 15 | 8 |

## Sem FT na CIMA (228) — não inventadas

Muitas associações do PT não existem em Espanha com a mesma composição (ou só existem com outro sal/dose). Próximo passo possível: reaproveitar as fichas dos componentes, ou EMA/RCM português.

| Grupo | Código | Associação |
|---|---|---|
| 1 | 1.1.1.1 | Benzilpenicilina benzatínica + benzilpenicilina potássica + benzilpenicilina procaínica |
| 1 | 1.1.7 | Bacitracina + neomicina |
| 1 | 1.4.2 | Artesunato + mefloquina |
| 2 | 2.10 | Ácido acetilsalicílico + ácido |
| 2 | 2.10 | Ácido acetilsalicílico + cafeína |
| 2 | 2.10 | Ácido acetilsalicílico + codeína + cafeína |
| 2 | 2.10 | Ácido acetilsalicílico + paracetamol + ácido ascórbico |
| 2 | 2.10 | Clorofeniramina + paracetamol |
| 2 | 2.10 | Paracetamol + ácido ascórbico |
| 2 | 2.10 | Paracetamol + bromofeniramina |
| 2 | 2.10 | Paracetamol + clorofenamina + fenilefrina |
| 2 | 2.10 | Paracetamol + mepiramina + cafeína |
| 2 | 2.11 | Ergotamina + paracetamol + beladona (alcalóides) + cafeína |
| 2 | 2.11 | Paracetamol + codeína + buclizina |
| 2 | 2.13.1 | Aceglumato de deanol + heptaminol |
| 2 | 2.13.1 | Deanol + ácido ascórbico + para-aminobenzoato de magnésio |
| 2 | 2.13.1 | Deanol + glicerofosfato de magnésio + hesperidina |
| 2 | 2.13.1 | Deanol + gluco-heptonato de cálcio + lisina |
| 2 | 2.2 | Articaína + adrenalina |
| 2 | 2.2 | Lidocaína + adrenalina |
| 2 | 2.2 | Mepivacaína + adrenalina |
| 2 | 2.3.1 | Paracetamol + tiocolquicosido |
| 2 | 2.7 | Doxilamina + dicloverina + piridoxina |
| 2 | 2.9.3 | Amitriptilina + perfenazina |
| 3 | 3.4.1.6 | Hidroclorotiazida + espironolactona |
| 3 | 3.4.1.6 | Hidroclorotiazida + triamtereno |
| 3 | 3.4.2 | Aliscireno + hidroclorotiazida |
| 3 | 3.4.2.1 | Enalapril + lercanidipina |
| 3 | 3.4.2.1 | Perindopril + amlodipina |
| 3 | 3.4.2.2 | Amlodipina + olmesartan |
| 3 | 3.4.2.2 | Amlodipina + valsartan |
| 3 | 3.4.3 | Amlodipina + olmesartan |
| 3 | 3.4.3 | Amlodipina + valsartan |
| 3 | 3.4.3 | Enalapril + lercanidipina |
| 3 | 3.4.3 | Felodipina + ramipril |
| 3 | 3.4.3 | Perindopril + amlodipina |
| 3 | 3.4.4.2.1 | Atenolol + clorotalidona |
| 3 | 3.6 | Escina + salicilato de dietilamina |
| 3 | 3.6 | Hesperidina + ruscus |
| 3 | 3.6 | Troxerrutina + “heparinóide” |
| 3 | 3.7 | Ácido nicotínico + laropiprant |
| 3 | 3.7 | Multivitaminas + ácido |
| 3 | 3.7 | Sinvastatina + ezetimiba |
| 4 | 4.1.1 | Ácido fólico + complexo |
| 4 | 4.1.1 | Ácido fólico + ferro |
| 4 | 4.1.1 | Sulfato ferroso + ácido fólico |
| 4 | 4.1.2 | Cianocobalamina + sais minerais |
| 4 | 4.1.2 | Vitaminas do complexo b + folinato de cálcio |
| 4 | 4.3.1.4 | Ácido acetilsalicílico + dipiridamol |
| 5 | 5.1.1 | Ambroxol + clenbuterol |
| 5 | 5.1.1 | Brometo de ipratrópio + fenoterol |
| 5 | 5.1.1 | Brometo de ipratrópio + salbutamol |
| 5 | 5.1.1 | Guaifenesina + salbutamol |
| 5 | 5.1.2 | Brometo de ipratrópio + fenoterol |
| 5 | 5.1.2 | Brometo de ipratrópio + salbutamol |
| 5 | 5.2.1 | Codeína + feniltoloxamina |
| 5 | 5.2.1 | Dextrometorfano + efedrina |
| 5 | 5.2.1 | Difenidramina + levomentol |
| 5 | 5.2.2 | Ambroxol + clenbuterol |
| 5 | 5.2.2 | Carbocisteína + sobrerol |
| 5 | 5.2.3 | Cânfora + eucaliptol |
| 5 | 5.2.3 | Cânfora + eucaliptol + mentol |
| 5 | 5.2.3 | Óleo essencial de eucalipto + cânfora + mentol + óleo |
| 6 | 6.1.1 | Álcool diclorobenzílico + amilmetacresol |
| 6 | 6.1.1 | Benzidamina + benzocaína |
| 6 | 6.1.1 | Benzocaína + cloreto de cetilpiridínio |
| 6 | 6.1.1 | Benzocaína + cloreto de dequalínio |
| 6 | 6.1.1 | Cloreto de dequalínio + benzocaína + tripsina |
| 6 | 6.1.1 | Cloreto de dequalínio + cinchocaína |
| 6 | 6.1.1 | Cloreto de zinco + mentol + salicilato de metilo |
| 6 | 6.1.1 | Cloro-hexidina + clorobutanol |
| 6 | 6.1.1 | Dectaflúor + fluoreto de sódio + olaflúor |
| 6 | 6.1.1 | Fluoreto de sódio + fluorofosfato de sódio |
| 6 | 6.1.1 | Tetracaína + cloro-hexidina |
| 6 | 6.1.1 | Tirotricina + benzocaína |
| 6 | 6.1.1 | Tirotricina + cloreto de cetilpiridínio + oxibuprocaína |
| 6 | 6.2.1 | Carbonato de cálcio + carbonato de magnésio |
| 6 | 6.2.1 | Carbonato de di-hidróxido de alumínio e sódio + dimeticone |
| 6 | 6.2.1 | Hidróxido de alumínio + hidróxido de magnésio + dimeticone |
| 6 | 6.2.2.5 | Alginato de sódio + bicarbonato de sódio + carbonato de cálcio |
| 6 | 6.3.2.1.2 | Ácido cítrico + óxido de magnésio + picossulfato de sódio |
| 6 | 6.3.2.1.2 | Beladona + fenolftaleína e |
| 6 | 6.3.2.1.2 | Bisacodilo + sene |
| 6 | 6.3.2.1.2 | Cascara + sene e outras |
| 6 | 6.3.2.1.2 | Citrato de sódio + laurilsulfoacetato de sódio |
| 6 | 6.3.2.1.2 | Docusato de sódio + sorbitol |
| 6 | 6.3.2.1.2 | Gelatina + glicerol |
| 6 | 6.3.2.1.2 | Maçã reineta + manitol + sene |
| 6 | 6.3.2.1.2 | Senosido a + senosido b |
| 6 | 6.3.2.1.3 | Bassorina + amieiro negro |
| 6 | 6.3.2.1.3 | Cassia angustifolia (fruto) + ispagula (mucilagem) + plantago ovata (sementes) |
| 6 | 6.3.2.1.3 | Ispagula (tegumento) + ispagula (semente) |
| 6 | 6.3.2.1.4 | Fosfato dissódico + fosfato |
| 6 | 6.3.2.2.1 | Loperamida + simeticone |
| 6 | 6.3.2.2.3 | Loperamida + simeticone |
| 6 | 6.3.2.2.3 | Pancreatina + dimeticone |
| 6 | 6.4 | Clorodiazepóxido + brometo |
| 6 | 6.6 | Amilase + bromoprida + lipase + pepsina + simeticone |
| 6 | 6.6 | Pancreatina + dimeticone |
| 6 | 6.7 | Acetonido de fluocinolona + lidocaína + subgalhato de bismuto |
| 6 | 6.7 | Células vivas de levedura + óleo de fígado de tubarão |
| 6 | 6.7 | Dobesilato de cálcio + lidocaína |
| 6 | 6.7 | Fluocortolona + lidocaína |
| 6 | 6.7 | Hidrocortisona + fenilefrina + lidocaína + tetracaína |
| 6 | 6.7 | Óxido de zinco + dióxido de titânio + tetracaína |
| 6 | 6.7 | Policresaleno + cinchocaína |
| 6 | 6.7 | Prednisolona + cinchocaína |
| 6 | 6.7 | Prednisolona + “heparinóide” |
| 6 | 6.7 | Tribenosido + lidocaína |
| 6 | 6.9.1 | Glucoronamida + ácido |
| 7 | 7.1.2 | Nifuratel + nistatina |
| 7 | 7.1.3 | Cloroquinaldol + promestrieno |
| 7 | 7.1.3 | Estriol + lactobacillus |
| 7 | 7.4.1 | Ácido cítrico + citrato de potássio + citrato de sódio |
| 7 | 7.4.2.1 | Dutasterida + tansulosina |
| 7 | 7.4.2.1 | Pygeum africanum + sabal serulata |
| 8 | 8.2.2 | Metilprednisolona + lidocaína |
| 8 | 8.4.1.2 | Insulina humana + insulina |
| 8 | 8.4.2 | Glibenclamida + metformina |
| 8 | 8.5.1.1 | Ciproterona + valerato de estradiol |
| 8 | 8.5.1.1 | Dienogest + valerato de estradiol |
| 8 | 8.5.1.1 | Estradiol + gestodeno |
| 8 | 8.5.1.1 | Estradiol + levonorgestrel |
| 8 | 8.5.1.1 | Medroxiprogesterona + valerato de estradiol |
| 8 | 8.5.1.1 | Norgestrel + valerato de estradiol |
| 8 | 8.5.1.2 | Cloromadinona + etinilestradiol |
| 8 | 8.5.1.2 | Dienogest + valerato de estradiol |
| 8 | 8.5.1.2 | Etinilestradiol + etonogestrel |
| 9 | 9.1.10 | Ácido flufenâmico + ácido |
| 9 | 9.1.10 | Ácido flufenâmico + “heparinóide” |
| 9 | 9.1.10 | Ácido salicílico + “heparinóide” |
| 9 | 9.1.10 | Ácido salicílico + mentol + nicotinato de benzilo |
| 9 | 9.1.10 | Ácido salicílico + salicilato de metilo + capsaícina + mentol |
| 9 | 9.1.10 | Heparina sódica + salicilato |
| 9 | 9.1.10 | Nicoboxil + nonivamida |
| 9 | 9.1.10 | Salicilato de dietilamina + mirtecaína |
| 9 | 9.1.10 | Salicilato de glicol + mentol |
| 9 | 9.1.10 | Salicilato de metilo + mentol |
| 9 | 9.1.2 | Diclofenac + misoprostol |
| 9 | 9.5 | Quimotripsina + tripsina |
| 9 | 9.6.2 | Ácido alendrónico + colecalciferol |
| 9 | 9.6.3 | Carbonato de cólcio + colecalciferol |
| 10 | 10.1.1 | Pseudoefedrina + triprolidina |
| 11 | 11.3.1.2 | Fitina + glutamina + tiamina |
| 11 | 11.3.1.3 | Alfatocoferol + piridoxina + retinol |
| 11 | 11.3.1.3 | Cobamamida + cocarboxilase + piridoxina + riboflavina |
| 11 | 11.3.1.3 | Vitaminas do complexo b + ácido |
| 11 | 11.3.1.3 | Vitaminas do complexo b + biotina |
| 11 | 11.3.1.3 | Vitaminas do complexo b + glutamina |
| 11 | 11.3.2.1.1 | Acetato de cálcio + carbonato |
| 11 | 11.3.2.1.1 | Carbonato de cálcio + colecalciferol |
| 11 | 11.3.2.1.1 | Carbonato de cálcio + lactogluconato de cálcio |
| 11 | 11.3.2.1.1 | Fosfato tricálcico + colecalciferol |
| 11 | 11.3.2.1.1 | Gluconato de cálcio + hidrogenofosfato de cálcio + colecalciferol |
| 11 | 11.3.2.1.1 | Hidrogenofosfato de cálcio + colecalciferol |
| 11 | 11.3.2.1.2 | Acetato de cálcio + carbonato |
| 11 | 11.3.2.1.2 | Aspartato de magnésio + aspartato de potássio |
| 11 | 11.3.2.4 | Bicarbonato de sódio + cloreto |
| 11 | 11.3.2.4 | Electrólitos + glucose |
| 11 | 11.3.3 | Multivitaminas + sais minerais |
| 11 | 11.3.3 | Vitaminas do complexo b + cálcio |
| 12 | 12.2.8 | Electrólitos + glucose |
| 12 | 12.2.8 | Glucose + cloreto de sódio |
| 13 | 13.1.1 | Álcool isopropílico + álcool |
| 13 | 13.1.2 | Bacitracina + neomicina |
| 13 | 13.1.2 | Bacitracina + polimixina b |
| 13 | 13.1.2 | Bacitracina + retinol |
| 13 | 13.1.2 | Clioquinol + ácido salicílico |
| 13 | 13.2.1 | Ácido láctico + lecitina de soja |
| 13 | 13.2.1 | Ácido salicílico + salicilato |
| 13 | 13.2.1 | Ictiol + óleo de soja |
| 13 | 13.2.1 | Óxido de zinco + ácido bórico |
| 13 | 13.2.1 | Óxido de zinco + amido |
| 13 | 13.2.1 | Ureia + ácido láctico |
| 13 | 13.2.3 | Ácido bórico + ácido salicílico + óxido de zinco e outras |
| 13 | 13.3.1 | Betametasona + ácido salicílico |
| 13 | 13.3.1 | Betametasona + calcipotriol |
| 13 | 13.3.1 | Triamcinolona + ácido |
| 13 | 13.4.2.1 | Clindamicina + peróxido de benzoílo |
| 13 | 13.4.2.1 | Eritromicina + acetato de zinco |
| 13 | 13.4.2.1 | Eritromicina + isotretinoína |
| 13 | 13.4.2.2 | Ciproterona + etinilestradiol |
| 13 | 13.5 | Dexametasona + clorofenamina |
| 13 | 13.6 | Acetonido de fluocinolona + neomicina |
| 13 | 13.6 | Betametasona + ácido fusídico |
| 13 | 13.6 | Betametasona + clioquinol |
| 13 | 13.6 | Betametasona + clotrimazol |
| 13 | 13.6 | Betametasona + gentamicina |
| 13 | 13.6 | Desonida + neomicina |
| 13 | 13.6 | Dexametasona + clioquinol |
| 13 | 13.6 | Dexametasona + clotrimazol |
| 13 | 13.6 | Dexametasona + neomicina |
| 13 | 13.6 | Difluocortolona + cloroquinaldol |
| 13 | 13.6 | Difluocortolona + isoconazol |
| 13 | 13.6 | Econazol + triamcinolona |
| 13 | 13.6 | Hidrocortisona + ácido |
| 13 | 13.6 | Hidrocortisona + natamicina |
| 13 | 13.6 | Miconazol + hidrocortisona |
| 13 | 13.7 | Benzocaína + foliculina + retinol |
| 13 | 13.7 | Dexpantenol + cloro-hexidina |
| 13 | 13.7 | Fenoxietanol + triticum |
| 13 | 13.7 | Óxido de zinco + óleo |
| 13 | 13.7 | Óxido de zinco + talco |
| 13 | 13.7 | Retinol + colecalciferol |
| 13 | 13.8.2 | Lidocaína + prilocaína |
| 13 | 13.8.2 | Difenidramina + calamina + cânfora |
| 13 | 13.8.3 | Ácido salicílico + ácido |
| 13 | 13.8.3 | Ácido salicílico + fluorouracilo |
| 13 | 13.8.6 | Cistina + piridoxina |
| 13 | 13.8.6 | Cistina + retinol |
| 14 | 14.1.1 | Cânfora + mentol |
| 14 | 14.1.1 | Dimetindeno + fenilefrina |
| 14 | 14.1.1 | Lisozima + tonzilamina + isobenzidrina |
| 14 | 14.1.1 | Óleo essencial de tomilho + tintura de benjoim + tintura |
| 14 | 14.2 | Acetonido de fluocinolona + neomicina + polimixina b |
| 14 | 14.2 | Clorobutanol + para- |
| 14 | 14.2 | Dexametasona + neomicina |
| 14 | 14.2 | Dexametasona + neomicina + polimixina b |
| 15 | 15.1.1 | Dexametasona + framicetina |
| 15 | 15.1.1 | Dexametasona + gentamicina |
| 15 | 15.1.1 | Dexametasona + neomicina |
| 15 | 15.1.1 | Fluorometolona + neomicina |
| 15 | 15.1.1 | Neomicina + polimixina b |
| 15 | 15.1.1 | Prednisolona + cloranfenicol |
| 15 | 15.1.1 | Prednisolona + neomicina |
| 15 | 15.1.1 | Prednisolona + neomicina + polimixina b |
| 15 | 15.1.1 | Prednisolona + neomicina + sulfacetamida |
| 16 | 16.1.3 | Tegafur + uramustina |
