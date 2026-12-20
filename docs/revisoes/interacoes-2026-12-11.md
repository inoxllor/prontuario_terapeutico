# Revisão: verificador de interações (Fase 3) — 2026-12-11

Para o RG. Nenhum texto clínico foi alterado. Este relatório pede três decisões.

## 1. Casos de referência (tarefa 3.5)

Resultado atual do verificador com os dados das fichas (todas não validadas contra o RCM). Estão fixados em `tests/unit/v2/verificador.test.ts`: se uma ficha mudar, o teste avisa. Aprovados pelo RG a 20-12-2026 («aprovo todos»), tal como estão na tabela.

| # | Associação | Gravidade mais alta mostrada | Consequência registada (ficha de origem) | Duplicação | Aprovado? |
|---|---|---|---|---|---|
| 1 | varfarina + ibuprofeno | moderada | ↑ risco hemorrágico (varfarina); ↑ risco hemorrágico GI (ibuprofeno) | — | ✅ RG 20-12-2026 |
| 2 | varfarina + amiodarona | grave | ↑ INR marcado: reduzir varfarina 30–50% (amiodarona) | — | ✅ RG 20-12-2026 |
| 3 | sinvastatina + claritromicina | grave | rabdomiólise (contraindicado) (sinvastatina) | — | ✅ RG 20-12-2026 |
| 4 | sinvastatina + gemfibrozil | grave | rabdomiólise (contraindicado); ↑ risco de rabdomiólise | — | ✅ RG 20-12-2026 |
| 5 | ramipril + espironolactona | moderada | hipercaliemia (ramipril) | — | ✅ RG 20-12-2026 |
| 6 | sildenafil + dinitrato de isossorbida | grave | hipotensão grave (contraindicado) (sildenafil) | — | ✅ RG 20-12-2026 |
| 7 | clopidogrel + omeprazol | moderada | ↓ ativação do clopidogrel: preferir pantoprazol | — | ✅ RG 20-12-2026 |
| 8 | metotrexato + cotrimoxazol | grave | mielossupressão grave (evitar); pancitopenia | — | ✅ RG 20-12-2026 |
| 9 | linezolida + sertralina | grave | síndrome serotoninérgica | — | ✅ RG 20-12-2026 |
| 10 | tramadol + sertralina | grave | síndrome serotoninérgica; ↑ risco de convulsões (tramadol) | — | ✅ RG 20-12-2026 |
| 11 | digoxina + amiodarona | grave | ↑ digoxinemia: reduzir digoxina ~50% (amiodarona) | — | ✅ RG 20-12-2026 |
| 12 | alopurinol + azatioprina | grave | mielotoxicidade grave: reduzir a dose para 25% ou evitar | — | ✅ RG 20-12-2026 |
| 13 | lítio + ibuprofeno | grave (lítio) / moderada (ibuprofeno) | ↑ níveis de lítio | — | ✅ RG 20-12-2026 |
| 14 | ramipril + losartan | grave (ramipril) / moderada (losartan) | duplo bloqueio do SRAA: evitar | — | ✅ RG 20-12-2026 |
| 15 | apixabano + enoxaparina | grave | não associar anticoagulantes (exceto na transição) | mesma classe (anticoagulante) | ✅ RG 20-12-2026 |
| 16 | AAS + clopidogrel | moderada | ↑ risco hemorrágico | mesmo subgrupo ATC B01AC (dupla antiagregação é muitas vezes intencional) | ✅ RG 20-12-2026 |
| 17 | ibuprofeno + naproxeno | sem interação registada | — | ATC M01AE; classe aine | ✅ RG 20-12-2026 |
| 18 | ramipril + enalapril | sem interação registada | — | ATC C09AA; classe ieca | ✅ RG 20-12-2026 |
| 19 | levodopa/carbidopa + levodopa/benserazida | sem interação registada | — | mesma substância (N04BA02) | ✅ RG 20-12-2026 |
| 20 | paracetamol + amoxicilina (controlo negativo) | sem interação registada | — | — | ✅ RG 20-12-2026 |

## 2. Regra das duplicações (tarefa 3.2)

Aviso "possível duplicação terapêutica — confirmar se a associação é intencional" quando duas fichas têm:
- o mesmo código ATC de 5.º nível (mesma substância);
- o mesmo subgrupo químico ATC de 4.º nível, exceto subgrupos "outros" (terminados em X, ex.: N03AX), que juntam substâncias diferentes;
- a mesma classe numa lista fechada de etiquetas: `aine`, `ieca`, `ara`, `betabloqueante`, `estatina`, `ibp`, `isrs`, `irsn`, `benzodiazepina`, `anticoagulante`, `antipsicotico`, `opioide`, `sulfonilureia`, `idpp4`, `agonista-glp1`, `isglt2`.

Pede-se ao RG que confirme a lista de classes (tirar ou acrescentar).

## 3. Gravidade diferente nos dois sentidos (tarefa 3.4)

Em 465 pares as duas fichas registam a interação com gravidades diferentes (muitas vêm das classes `qt`, `sedativo`, `serotoninergico`). O verificador mostra as duas, a mais grave primeiro. Sugere-se rever estes pares e harmonizar, com fonte. Escala: 3 = grave, 2 = moderada, 1 = ligeira.

| Ficha A | Ficha B | Gravidade em A | Gravidade em B |
|---|---|---|---|
| Azitromicina | Haloperidol | 2 | 3 |
| Azitromicina | Amiodarona | 2 | 3 |
| Azitromicina | Moxifloxacina | 2 | 3 |
| Azitromicina | Escitalopram | 2 | 3 |
| Azitromicina | Citalopram | 2 | 3 |
| Azitromicina | Metadona | 2 | 3 |
| Azitromicina | Sotalol | 2 | 3 |
| Azitromicina | Acenocumarol | 1 | 2 |
| Azitromicina | Domperidona | 2 | 3 |
| Azitromicina | Hidroxizina | 2 | 3 |
| Claritromicina | Haloperidol | 2 | 3 |
| Claritromicina | Amiodarona | 2 | 3 |
| Claritromicina | Moxifloxacina | 2 | 3 |
| Claritromicina | Quetiapina | 2 | 3 |
| Claritromicina | Escitalopram | 2 | 3 |
| Claritromicina | Citalopram | 2 | 3 |
| Claritromicina | Metadona | 2 | 3 |
| Claritromicina | Sotalol | 2 | 3 |
| Claritromicina | Ranolazina | 2 | 3 |
| Claritromicina | Domperidona | 2 | 3 |
| Claritromicina | Hidroxizina | 2 | 3 |
| Claritromicina | Tacrolímus | 2 | 3 |
| Ciprofloxacina | Haloperidol | 2 | 3 |
| Ciprofloxacina | Amiodarona | 2 | 3 |
| Ciprofloxacina | Moxifloxacina | 2 | 3 |
| Ciprofloxacina | Escitalopram | 2 | 3 |
| Ciprofloxacina | Citalopram | 2 | 3 |
| Ciprofloxacina | Metadona | 2 | 3 |
| Ciprofloxacina | Sotalol | 2 | 3 |
| Ciprofloxacina | Alginato de sódio + bicarbonato de sódio | 2 | 1 |
| Ciprofloxacina | Domperidona | 2 | 3 |
| Ciprofloxacina | Hidroxizina | 2 | 3 |
| Fluconazol | Haloperidol | 2 | 3 |
| Fluconazol | Amiodarona | 2 | 3 |
| Fluconazol | Moxifloxacina | 2 | 3 |
| Fluconazol | Escitalopram | 2 | 3 |
| Fluconazol | Citalopram | 2 | 3 |
| Fluconazol | Metadona | 2 | 3 |
| Fluconazol | Sotalol | 2 | 3 |
| Fluconazol | Domperidona | 2 | 3 |
| Fluconazol | Gliclazida | 2 | 3 |
| Fluconazol | Glimepirida | 2 | 3 |
| Fluconazol | Hidroxizina | 2 | 3 |
| Tramadol | Rasagilina | 3 | 2 |
| Tramadol | Ondansetrom | 3 | 2 |
| Tramadol | Amitriptilina | 3 | 2 |
| Tramadol | Mirtazapina | 3 | 2 |
| Tramadol | Trazodona | 3 | 2 |
| Tramadol | Escitalopram | 3 | 2 |
| Tramadol | Citalopram | 3 | 2 |
| Tramadol | Fluoxetina | 3 | 2 |
| Tramadol | Paroxetina | 3 | 2 |
| Tramadol | Venlafaxina | 3 | 2 |
| Tramadol | Duloxetina | 3 | 2 |
| Tramadol | Sumatriptano | 3 | 2 |
| Tramadol | Rizatriptano | 3 | 2 |
| Tramadol | Fentanilo | 3 | 2 |
| Tramadol | Tapentadol | 3 | 2 |
| Tramadol | Buprenorfina | 3 | 2 |
| Tramadol | Dextrometorfano | 3 | 2 |
| Lorazepam | Olanzapina | 2 | 3 |
| Haloperidol | Levofloxacina | 3 | 2 |
| Haloperidol | Itraconazol | 3 | 2 |
| Haloperidol | Hidroxicloroquina | 3 | 2 |
| Haloperidol | Artemeter + lumefantrina | 3 | 2 |
| Haloperidol | Amantadina | 3 | 2 |
| Haloperidol | Ondansetrom | 3 | 2 |
| Haloperidol | Quetiapina | 3 | 2 |
| Haloperidol | Risperidona | 3 | 2 |
| Haloperidol | Tiaprida | 3 | 2 |
| Haloperidol | Amitriptilina | 3 | 2 |
| Haloperidol | Trazodona | 3 | 2 |
| Haloperidol | Ranolazina | 3 | 2 |
| Haloperidol | Bicalutamida | 3 | 2 |
| Haloperidol | Leuprorrelina | 3 | 2 |
| Haloperidol | Goserrelina | 3 | 2 |
| Haloperidol | Tacrolímus | 3 | 2 |
| Ramipril | Lítio | 2 | 3 |
| Ramipril | Candesartan | 3 | 2 |
| Ramipril | Losartan | 3 | 2 |
| Ramipril | Valsartan | 3 | 2 |
| Furosemida | Ibuprofeno | 1 | 2 |
| Furosemida | Lítio | 2 | 3 |
| Furosemida | Diclofenac | 1 | 2 |
| Furosemida | Naproxeno | 1 | 2 |
| Furosemida | Cetoprofeno | 1 | 2 |
| Furosemida | Dexcetoprofeno | 1 | 2 |
| Furosemida | Aceclofenac | 1 | 2 |
| Furosemida | Etoricoxib | 1 | 2 |
| Furosemida | Celecoxib | 1 | 2 |
| Furosemida | Meloxicam | 1 | 2 |
| Furosemida | Indometacina | 1 | 2 |
| Furosemida | Nimesulida | 1 | 2 |
| Espironolactona | Citrato de potássio | 2 | 3 |
| Espironolactona | Cloreto de potássio (oral) | 2 | 3 |
| Espironolactona | Cloreto de potássio (injetável) | 2 | 3 |
| Amiodarona | Levofloxacina | 3 | 2 |
| Amiodarona | Itraconazol | 3 | 2 |
| Amiodarona | Hidroxicloroquina | 3 | 2 |
| Amiodarona | Artemeter + lumefantrina | 3 | 2 |
| Amiodarona | Amantadina | 3 | 2 |
| Amiodarona | Ondansetrom | 3 | 2 |
| Amiodarona | Quetiapina | 3 | 2 |
| Amiodarona | Risperidona | 3 | 2 |
| Amiodarona | Tiaprida | 3 | 2 |
| Amiodarona | Amitriptilina | 3 | 2 |
| Amiodarona | Trazodona | 3 | 2 |
| Amiodarona | Ranolazina | 3 | 2 |
| Amiodarona | Bicalutamida | 3 | 2 |
| Amiodarona | Leuprorrelina | 3 | 2 |
| Amiodarona | Goserrelina | 3 | 2 |
| Amiodarona | Tacrolímus | 3 | 2 |
| Apixabano | Ticagrelor | 2 | 3 |
| Apixabano | Prasugrel | 2 | 3 |
| Apixabano | Diclofenac | 2 | 3 |
| Apixabano | Naproxeno | 2 | 3 |
| Apixabano | Cetoprofeno | 2 | 3 |
| Apixabano | Dexcetoprofeno | 2 | 3 |
| Apixabano | Aceclofenac | 2 | 3 |
| Apixabano | Meloxicam | 2 | 3 |
| Apixabano | Indometacina | 2 | 3 |
| Apixabano | Nimesulida | 2 | 3 |
| Rivaroxabano | Ticagrelor | 2 | 3 |
| Rivaroxabano | Prasugrel | 2 | 3 |
| Rivaroxabano | Diclofenac | 2 | 3 |
| Rivaroxabano | Naproxeno | 2 | 3 |
| Rivaroxabano | Cetoprofeno | 2 | 3 |
| Rivaroxabano | Dexcetoprofeno | 2 | 3 |
| Rivaroxabano | Aceclofenac | 2 | 3 |
| Rivaroxabano | Meloxicam | 2 | 3 |
| Rivaroxabano | Indometacina | 2 | 3 |
| Rivaroxabano | Nimesulida | 2 | 3 |
| Varfarina | Ticagrelor | 2 | 3 |
| Varfarina | Prasugrel | 2 | 3 |
| Varfarina | Diclofenac | 2 | 3 |
| Varfarina | Naproxeno | 2 | 3 |
| Varfarina | Cetoprofeno | 2 | 3 |
| Varfarina | Dexcetoprofeno | 2 | 3 |
| Varfarina | Aceclofenac | 2 | 3 |
| Varfarina | Meloxicam | 2 | 3 |
| Varfarina | Indometacina | 2 | 3 |
| Varfarina | Nimesulida | 2 | 3 |
| Enoxaparina sódica | Ticagrelor | 2 | 3 |
| Enoxaparina sódica | Prasugrel | 2 | 3 |
| Enoxaparina sódica | Diclofenac | 2 | 3 |
| Enoxaparina sódica | Naproxeno | 2 | 3 |
| Enoxaparina sódica | Cetoprofeno | 2 | 3 |
| Enoxaparina sódica | Dexcetoprofeno | 2 | 3 |
| Enoxaparina sódica | Aceclofenac | 2 | 3 |
| Enoxaparina sódica | Meloxicam | 2 | 3 |
| Enoxaparina sódica | Indometacina | 2 | 3 |
| Enoxaparina sódica | Nimesulida | 2 | 3 |
| Pantoprazol | Levotiroxina sódica | 1 | 2 |
| Levotiroxina sódica | Alginato de sódio + bicarbonato de sódio | 2 | 1 |
| Levotiroxina sódica | Magnésio (oral; pidolato, aspartato, cloreto) | 2 | 1 |
| Ibuprofeno | Lítio | 2 | 3 |
| Ibuprofeno | Acenocumarol | 2 | 3 |
| Gentamicina | Teicoplanina | 2 | 1 |
| Amicacina | Teicoplanina | 2 | 1 |
| Levofloxacina | Moxifloxacina | 2 | 3 |
| Levofloxacina | Escitalopram | 2 | 3 |
| Levofloxacina | Citalopram | 2 | 3 |
| Levofloxacina | Metadona | 2 | 3 |
| Levofloxacina | Sotalol | 2 | 3 |
| Levofloxacina | Alginato de sódio + bicarbonato de sódio | 2 | 1 |
| Levofloxacina | Domperidona | 2 | 3 |
| Levofloxacina | Hidroxizina | 2 | 3 |
| Moxifloxacina | Itraconazol | 3 | 2 |
| Moxifloxacina | Hidroxicloroquina | 3 | 2 |
| Moxifloxacina | Artemeter + lumefantrina | 3 | 2 |
| Moxifloxacina | Amantadina | 3 | 2 |
| Moxifloxacina | Ondansetrom | 3 | 2 |
| Moxifloxacina | Quetiapina | 3 | 2 |
| Moxifloxacina | Risperidona | 3 | 2 |
| Moxifloxacina | Tiaprida | 3 | 2 |
| Moxifloxacina | Amitriptilina | 3 | 2 |
| Moxifloxacina | Trazodona | 3 | 2 |
| Moxifloxacina | Ranolazina | 3 | 2 |
| Moxifloxacina | Alginato de sódio + bicarbonato de sódio | 2 | 1 |
| Moxifloxacina | Bicalutamida | 3 | 2 |
| Moxifloxacina | Leuprorrelina | 3 | 2 |
| Moxifloxacina | Goserrelina | 3 | 2 |
| Moxifloxacina | Tacrolímus | 3 | 2 |
| Linezolida | Metilfenidato | 2 | 3 |
| Linezolida | Noradrenalina | 2 | 3 |
| Linezolida | Oximetazolina | 2 | 3 |
| Vancomicina | Teicoplanina | 2 | 1 |
| Teicoplanina | Ciclosporina | 1 | 2 |
| Teicoplanina | Tacrolímus | 1 | 2 |
| Rifampicina | Edoxabano | 3 | 2 |
| Itraconazol | Quetiapina | 2 | 3 |
| Itraconazol | Escitalopram | 2 | 3 |
| Itraconazol | Citalopram | 2 | 3 |
| Itraconazol | Metadona | 2 | 3 |
| Itraconazol | Sotalol | 2 | 3 |
| Itraconazol | Ranolazina | 2 | 3 |
| Itraconazol | Omeprazol | 1 | 2 |
| Itraconazol | Esomeprazol | 1 | 2 |
| Itraconazol | Lansoprazol | 1 | 2 |
| Itraconazol | Domperidona | 2 | 3 |
| Itraconazol | Hidroxizina | 2 | 3 |
| Itraconazol | Tacrolímus | 2 | 3 |
| Hidroxicloroquina | Escitalopram | 2 | 3 |
| Hidroxicloroquina | Citalopram | 2 | 3 |
| Hidroxicloroquina | Metadona | 2 | 3 |
| Hidroxicloroquina | Sotalol | 2 | 3 |
| Hidroxicloroquina | Domperidona | 2 | 3 |
| Hidroxicloroquina | Hidroxizina | 2 | 3 |
| Artemeter + lumefantrina | Escitalopram | 2 | 3 |
| Artemeter + lumefantrina | Citalopram | 2 | 3 |
| Artemeter + lumefantrina | Metadona | 2 | 3 |
| Artemeter + lumefantrina | Sotalol | 2 | 3 |
| Artemeter + lumefantrina | Domperidona | 2 | 3 |
| Artemeter + lumefantrina | Hidroxizina | 2 | 3 |
| Propofol | Morfina | 2 | 3 |
| Propofol | Fentanilo | 2 | 3 |
| Propofol | Oxicodona | 2 | 3 |
| Cetamina | Morfina | 2 | 3 |
| Cetamina | Fentanilo | 2 | 3 |
| Cetamina | Oxicodona | 2 | 3 |
| Etomidato | Morfina | 2 | 3 |
| Etomidato | Fentanilo | 2 | 3 |
| Etomidato | Oxicodona | 2 | 3 |
| Lidocaína | Flecainida | 2 | 3 |
| Lidocaína | Propafenona | 2 | 3 |
| Baclofeno | Morfina | 2 | 3 |
| Baclofeno | Fentanilo | 2 | 3 |
| Baclofeno | Oxicodona | 2 | 3 |
| Ciclobenzaprina | Morfina | 2 | 3 |
| Ciclobenzaprina | Fentanilo | 2 | 3 |
| Ciclobenzaprina | Oxicodona | 2 | 3 |
| Ciclobenzaprina | Brometo de ipratrópio | 2 | 1 |
| Ciclobenzaprina | Brometo de tiotrópio | 2 | 1 |
| Tizanidina | Morfina | 2 | 3 |
| Tizanidina | Fentanilo | 2 | 3 |
| Tizanidina | Oxicodona | 2 | 3 |
| Biperideno | Brometo de ipratrópio | 2 | 1 |
| Biperideno | Brometo de tiotrópio | 2 | 1 |
| Amantadina | Escitalopram | 2 | 3 |
| Amantadina | Citalopram | 2 | 3 |
| Amantadina | Metadona | 2 | 3 |
| Amantadina | Sotalol | 2 | 3 |
| Amantadina | Brometo de ipratrópio | 2 | 1 |
| Amantadina | Brometo de tiotrópio | 2 | 1 |
| Amantadina | Domperidona | 2 | 3 |
| Amantadina | Hidroxizina | 2 | 3 |
| Carbamazepina | Acenocumarol | 2 | 3 |
| Carbamazepina | Edoxabano | 3 | 2 |
| Fenitoína | Acenocumarol | 2 | 3 |
| Fenitoína | Edoxabano | 3 | 2 |
| Pregabalina | Tapentadol | 3 | 2 |
| Pregabalina | Codeína | 3 | 2 |
| Gabapentina | Tapentadol | 3 | 2 |
| Gabapentina | Codeína | 3 | 2 |
| Clonazepam | Olanzapina | 2 | 3 |
| Fenobarbital | Tapentadol | 3 | 2 |
| Fenobarbital | Metadona | 3 | 2 |
| Fenobarbital | Acenocumarol | 2 | 3 |
| Fenobarbital | Edoxabano | 3 | 2 |
| Fenobarbital | Codeína | 3 | 2 |
| Ondansetrom | Escitalopram | 2 | 3 |
| Ondansetrom | Citalopram | 2 | 3 |
| Ondansetrom | Metadona | 2 | 3 |
| Ondansetrom | Sotalol | 2 | 3 |
| Ondansetrom | Domperidona | 2 | 3 |
| Ondansetrom | Hidroxizina | 2 | 3 |
| Cinarizina | Morfina | 2 | 3 |
| Cinarizina | Fentanilo | 2 | 3 |
| Cinarizina | Oxicodona | 2 | 3 |
| Dimenidrinato | Morfina | 2 | 3 |
| Dimenidrinato | Fentanilo | 2 | 3 |
| Dimenidrinato | Oxicodona | 2 | 3 |
| Dimenidrinato | Brometo de ipratrópio | 2 | 1 |
| Dimenidrinato | Brometo de tiotrópio | 2 | 1 |
| Alprazolam | Olanzapina | 2 | 3 |
| Diazepam | Olanzapina | 2 | 3 |
| Midazolam | Olanzapina | 2 | 3 |
| Zolpidem | Tapentadol | 3 | 2 |
| Zolpidem | Codeína | 3 | 2 |
| Quetiapina | Escitalopram | 2 | 3 |
| Quetiapina | Citalopram | 2 | 3 |
| Quetiapina | Morfina | 2 | 3 |
| Quetiapina | Fentanilo | 2 | 3 |
| Quetiapina | Oxicodona | 2 | 3 |
| Quetiapina | Metadona | 2 | 3 |
| Quetiapina | Sotalol | 2 | 3 |
| Quetiapina | Domperidona | 2 | 3 |
| Quetiapina | Hidroxizina | 2 | 3 |
| Olanzapina | Morfina | 2 | 3 |
| Olanzapina | Fentanilo | 2 | 3 |
| Olanzapina | Oxicodona | 2 | 3 |
| Risperidona | Escitalopram | 2 | 3 |
| Risperidona | Citalopram | 2 | 3 |
| Risperidona | Metadona | 2 | 3 |
| Risperidona | Sotalol | 2 | 3 |
| Risperidona | Domperidona | 2 | 3 |
| Risperidona | Hidroxizina | 2 | 3 |
| Clozapina | Brometo de ipratrópio | 2 | 1 |
| Clozapina | Brometo de tiotrópio | 2 | 1 |
| Tiaprida | Escitalopram | 2 | 3 |
| Tiaprida | Citalopram | 2 | 3 |
| Tiaprida | Morfina | 2 | 3 |
| Tiaprida | Fentanilo | 2 | 3 |
| Tiaprida | Oxicodona | 2 | 3 |
| Tiaprida | Metadona | 2 | 3 |
| Tiaprida | Sotalol | 2 | 3 |
| Tiaprida | Domperidona | 2 | 3 |
| Tiaprida | Hidroxizina | 2 | 3 |
| Amitriptilina | Escitalopram | 2 | 3 |
| Amitriptilina | Citalopram | 2 | 3 |
| Amitriptilina | Fentanilo | 2 | 3 |
| Amitriptilina | Metadona | 2 | 3 |
| Amitriptilina | Sotalol | 2 | 3 |
| Amitriptilina | Brometo de ipratrópio | 2 | 1 |
| Amitriptilina | Brometo de tiotrópio | 2 | 1 |
| Amitriptilina | Domperidona | 2 | 3 |
| Amitriptilina | Hidroxizina | 2 | 3 |
| Mirtazapina | Morfina | 2 | 3 |
| Mirtazapina | Fentanilo | 2 | 3 |
| Mirtazapina | Oxicodona | 2 | 3 |
| Trazodona | Escitalopram | 2 | 3 |
| Trazodona | Citalopram | 2 | 3 |
| Trazodona | Fentanilo | 2 | 3 |
| Trazodona | Metadona | 2 | 3 |
| Trazodona | Sotalol | 2 | 3 |
| Trazodona | Domperidona | 2 | 3 |
| Trazodona | Hidroxizina | 2 | 3 |
| Escitalopram | Ranolazina | 3 | 2 |
| Escitalopram | Bicalutamida | 3 | 2 |
| Escitalopram | Leuprorrelina | 3 | 2 |
| Escitalopram | Goserrelina | 3 | 2 |
| Escitalopram | Tacrolímus | 3 | 2 |
| Citalopram | Ranolazina | 3 | 2 |
| Citalopram | Bicalutamida | 3 | 2 |
| Citalopram | Leuprorrelina | 3 | 2 |
| Citalopram | Goserrelina | 3 | 2 |
| Citalopram | Tacrolímus | 3 | 2 |
| Lítio | Torasemida | 3 | 2 |
| Lítio | Eplerenona | 3 | 2 |
| Lítio | Acetazolamida | 3 | 1 |
| Lítio | Manitol | 3 | 1 |
| Lítio | Captopril | 3 | 2 |
| Lítio | Enalapril | 3 | 2 |
| Lítio | Lisinopril | 3 | 2 |
| Lítio | Perindopril | 3 | 2 |
| Lítio | Candesartan | 3 | 2 |
| Lítio | Losartan | 3 | 2 |
| Lítio | Valsartan | 3 | 2 |
| Lítio | Irbesartan | 3 | 2 |
| Lítio | Olmesartan medoxomilo | 3 | 2 |
| Lítio | Telmisartan | 3 | 2 |
| Lítio | Sacubitril + valsartan | 3 | 2 |
| Lítio | Diclofenac | 3 | 2 |
| Lítio | Naproxeno | 3 | 2 |
| Lítio | Cetoprofeno | 3 | 2 |
| Lítio | Dexcetoprofeno | 3 | 2 |
| Lítio | Aceclofenac | 3 | 2 |
| Lítio | Etoricoxib | 3 | 2 |
| Lítio | Celecoxib | 3 | 2 |
| Lítio | Meloxicam | 3 | 2 |
| Lítio | Indometacina | 3 | 2 |
| Morfina | Tapentadol | 3 | 2 |
| Morfina | Buprenorfina | 3 | 2 |
| Morfina | Clonidina | 3 | 2 |
| Morfina | Hidroxizina | 3 | 2 |
| Morfina | Clemastina | 3 | 2 |
| Fentanilo | Tapentadol | 3 | 2 |
| Fentanilo | Buprenorfina | 3 | 2 |
| Fentanilo | Clonidina | 3 | 2 |
| Fentanilo | Hidroxizina | 3 | 2 |
| Fentanilo | Clemastina | 3 | 2 |
| Oxicodona | Tapentadol | 3 | 2 |
| Oxicodona | Buprenorfina | 3 | 2 |
| Oxicodona | Clonidina | 3 | 2 |
| Oxicodona | Hidroxizina | 3 | 2 |
| Oxicodona | Clemastina | 3 | 2 |
| Metadona | Ranolazina | 3 | 2 |
| Metadona | Bicalutamida | 3 | 2 |
| Metadona | Leuprorrelina | 3 | 2 |
| Metadona | Goserrelina | 3 | 2 |
| Metadona | Tacrolímus | 3 | 2 |
| Bupropiom | Tamoxifeno | 2 | 3 |
| Sotalol | Ranolazina | 3 | 2 |
| Sotalol | Bicalutamida | 3 | 2 |
| Sotalol | Leuprorrelina | 3 | 2 |
| Sotalol | Goserrelina | 3 | 2 |
| Sotalol | Tacrolímus | 3 | 2 |
| Verapamilo | Timolol (oftálmico) | 3 | 2 |
| Ranolazina | Domperidona | 2 | 3 |
| Ranolazina | Hidroxizina | 2 | 3 |
| Pravastatina | Gemfibrozil | 2 | 3 |
| Heparina sódica | Ticagrelor | 2 | 3 |
| Heparina sódica | Prasugrel | 2 | 3 |
| Heparina sódica | Diclofenac | 2 | 3 |
| Heparina sódica | Naproxeno | 2 | 3 |
| Heparina sódica | Cetoprofeno | 2 | 3 |
| Heparina sódica | Dexcetoprofeno | 2 | 3 |
| Heparina sódica | Aceclofenac | 2 | 3 |
| Heparina sódica | Meloxicam | 2 | 3 |
| Heparina sódica | Indometacina | 2 | 3 |
| Heparina sódica | Nimesulida | 2 | 3 |
| Tinzaparina sódica | Ticagrelor | 2 | 3 |
| Tinzaparina sódica | Prasugrel | 2 | 3 |
| Tinzaparina sódica | Diclofenac | 2 | 3 |
| Tinzaparina sódica | Naproxeno | 2 | 3 |
| Tinzaparina sódica | Cetoprofeno | 2 | 3 |
| Tinzaparina sódica | Dexcetoprofeno | 2 | 3 |
| Tinzaparina sódica | Aceclofenac | 2 | 3 |
| Tinzaparina sódica | Meloxicam | 2 | 3 |
| Tinzaparina sódica | Indometacina | 2 | 3 |
| Tinzaparina sódica | Nimesulida | 2 | 3 |
| Fondaparinux sódico | Ticagrelor | 2 | 3 |
| Fondaparinux sódico | Prasugrel | 2 | 3 |
| Fondaparinux sódico | Diclofenac | 2 | 3 |
| Fondaparinux sódico | Naproxeno | 2 | 3 |
| Fondaparinux sódico | Cetoprofeno | 2 | 3 |
| Fondaparinux sódico | Dexcetoprofeno | 2 | 3 |
| Fondaparinux sódico | Aceclofenac | 2 | 3 |
| Fondaparinux sódico | Meloxicam | 2 | 3 |
| Fondaparinux sódico | Indometacina | 2 | 3 |
| Fondaparinux sódico | Nimesulida | 2 | 3 |
| Acenocumarol | Ticagrelor | 2 | 3 |
| Acenocumarol | Prasugrel | 2 | 3 |
| Acenocumarol | Etoricoxib | 3 | 2 |
| Acenocumarol | Celecoxib | 3 | 2 |
| Dabigatrano etexilato | Ticagrelor | 2 | 3 |
| Dabigatrano etexilato | Prasugrel | 2 | 3 |
| Dabigatrano etexilato | Diclofenac | 2 | 3 |
| Dabigatrano etexilato | Naproxeno | 2 | 3 |
| Dabigatrano etexilato | Cetoprofeno | 2 | 3 |
| Dabigatrano etexilato | Dexcetoprofeno | 2 | 3 |
| Dabigatrano etexilato | Aceclofenac | 2 | 3 |
| Dabigatrano etexilato | Meloxicam | 2 | 3 |
| Dabigatrano etexilato | Indometacina | 2 | 3 |
| Dabigatrano etexilato | Nimesulida | 2 | 3 |
| Edoxabano | Ticagrelor | 2 | 3 |
| Edoxabano | Prasugrel | 2 | 3 |
| Edoxabano | Diclofenac | 2 | 3 |
| Edoxabano | Naproxeno | 2 | 3 |
| Edoxabano | Cetoprofeno | 2 | 3 |
| Edoxabano | Dexcetoprofeno | 2 | 3 |
| Edoxabano | Aceclofenac | 2 | 3 |
| Edoxabano | Meloxicam | 2 | 3 |
| Edoxabano | Indometacina | 2 | 3 |
| Edoxabano | Nimesulida | 2 | 3 |
| Brometo de ipratrópio | Butilescopolamina | 1 | 2 |
| Brometo de ipratrópio | Solifenacina | 1 | 2 |
| Brometo de ipratrópio | Oxibutinina | 1 | 2 |
| Brometo de ipratrópio | Hidroxizina | 1 | 2 |
| Brometo de ipratrópio | Clemastina | 1 | 2 |
| Brometo de ipratrópio | Atropina | 1 | 2 |
| Brometo de tiotrópio | Butilescopolamina | 1 | 2 |
| Brometo de tiotrópio | Solifenacina | 1 | 2 |
| Brometo de tiotrópio | Oxibutinina | 1 | 2 |
| Brometo de tiotrópio | Hidroxizina | 1 | 2 |
| Brometo de tiotrópio | Clemastina | 1 | 2 |
| Brometo de tiotrópio | Atropina | 1 | 2 |
| Domperidona | Bicalutamida | 3 | 2 |
| Domperidona | Leuprorrelina | 3 | 2 |
| Domperidona | Goserrelina | 3 | 2 |
| Domperidona | Tacrolímus | 3 | 2 |
| Hidroxizina | Bicalutamida | 3 | 2 |
| Hidroxizina | Leuprorrelina | 3 | 2 |
| Hidroxizina | Goserrelina | 3 | 2 |
| Hidroxizina | Tacrolímus | 3 | 2 |
