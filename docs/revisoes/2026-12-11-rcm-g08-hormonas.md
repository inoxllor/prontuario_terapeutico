# Revisão RCM — grupo 8 (hormonas e antidiabéticos), 11-12-2026

Fichas: 25 (3 em `index.html`, 22 em `edicao/g08.json`). Relatório gerado sem alterar ficheiros do projeto. Nenhuma ficha foi validada por revisor clínico; as propostas aguardam decisão do RG.

## Fontes

- EMA (AIM centralizada, RCM em português, Anexo I; descarregados para /tmp/rcm/): Actrapid (https://www.ema.europa.eu/pt/documents/product-information/actrapid-epar-product-information_pt.pdf) e Insulatard (https://www.ema.europa.eu/pt/documents/product-information/insulatard-epar-product-information_pt.pdf). Em ambos, a secção 10 não indica a data de revisão do texto ("não indicada no documento").
- CIMA (AEMPS, Espanha; API pública /cima/rest e /cima/dochtml), consultado em 11-12-2026, ficha técnica (tipo 1) por nreg: ver cada ficha abaixo; URL = `https://cima.aemps.es/cima/dochtml/ft/<nreg>/FT_<nreg>.html`. As citações estão na língua original (espanhol/português da EMA). Formas especiais centralizadas (Alkindi/Plenadren, Neofordex, Oczyesa) e Baqsimi/Ogluo não foram consultadas.
- Limitações: a FT espanhola pode divergir do RCM português (marcas, apresentações, posologias); `marcas`/`apres` não foram alteradas. Propiltiouracilo: sem FT no CIMA (0 resultados) nem na EMA: sem fonte.
- Nota para o RG: o escalão 30–44 do `ir` da metformina e os textos usados em `tests/e2e/v2.spec.mjs` não são alterados por nenhuma proposta; propõem-se apenas `ci`, `pos`, `al`, `fonte` e `rcm` da metformina.

## Prednisolona (`prednisolona`, index.html)

**Fonte:** Ficha técnica Estilsona 7 mg/ml gotas orales en suspensión (AEMPS/CIMA, Espanha, nreg 47546), de 26-01-2023 (única prednisolona oral comercializada no CIMA; é uma suspensão oral com indicações e posologia pediátricas/gerais: posologia e pos tratadas como A confirmar). Versão anterior da ficha: sem `rcm` nem `fonte`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Enfermedades víricas agudas (p.e. varicela, herpes simple, o herpes zoster). Tuberculosis latente o manifiesta"
- `ir` — Desatualizado/incompleto — RCM 4.2: "En el caso de pacientes con función renal o hepática alterada, este medicamento se debe administrar con precaución."
- `ih` — Desatualizado/incompleto — RCM 4.2: "En el caso de pacientes con función renal o hepática alterada, este medicamento se debe administrar con precaución."
- `gr` — A confirmar — RCM 4.6: "El tratamiento debe restringirse a los casos absolutamente necesarios"
- `al` — Desatualizado/incompleto — RCM 4.6: "no se aconseja su utilización durante la lactancia materna"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (inflamatórias/autoimunes, asma, alergia) coerente com 4.1; pos asma aguda adultos 40–50 mg/dia (≥5 dias) conforme 4.2; ped 1–2 mg/kg/dia (máx. 40 mg na asma) compatível; ea e prec gerais coerentes (desmame, infeções, glicemia, PA). Exacerbação de DPOC e profilaxia de Pneumocystis não constam do extrato consultado (A confirmar no RCM português; posologia de comprimidos depende da formulação).

## Metformina (`metformina`, index.html)

**Fonte:** Ficha técnica Dianben 850 mg comprimidos recubiertos (AEMPS/CIMA, Espanha, nreg 55211), de 05-05-2025. Versão anterior da ficha: sem `rcm` nem `fonte`. Nota: o escalão 30–44 de `ir` e a sua formulação estão conformes com 4.2 e não se propõe alteração (testes e2e).

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Precoma diabético"; "Insuficiencia renal grave (TFG < 30 ml/min)"
- `pos` — A confirmar — RCM 4.2: "La dosis inicial habitual es 500 mg u 850 mg ... 2 ó 3 veces al día ... La dosis máxima recomendada es de 3 g ... dividida en 3 tomas."
- `al` — Desatualizado/incompleto — RCM 4.6: "la lactancia materna no se recomienda durante el tratamiento con metformina"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (DM2; ≥10 anos em monoterapia ou com insulina) conforme; ir (TFG 45–59 máx. 2000 mg; 30–44 máx. 1000 mg; <30 contraindicada) conforme com 4.2 (o RCM acrescenta 60–89: máx. 3000 mg, redução a considerar; omissão opcional); ped (≥10 anos; inicial 500–850 mg 1×/dia; máx. 2 g/dia) conforme; ih contraindicada conforme 4.3; prec (contraste iodado, retomar ≥48 h, B12) conforme 4.4/4.5; ea (GI muito frequentes, paladar, défice B12, acidose láctica muito rara) conforme; gr compatível (4.6: pode ser considerada na gravidez).

## Levotiroxina sódica (`levotiroxina`, index.html)

**Fonte:** Ficha técnica Eutirox 25–200 microgramos comprimidos (AEMPS/CIMA, Espanha, nreg 64014), de 29-01-2025. Versão anterior da ficha: sem `rcm` nem `fonte`.

**Propostas por campo** (texto completo na lista JSON final):

- `ind` — Desatualizado/incompleto — RCM 4.1: "Tratamiento del bocio eutiroideo benigno ... Terapia de supresión en el carcinoma tiroideo ... Suplemento concomitante durante el tratamiento del hipertiroidismo"
- `pos` — Desatualizado/incompleto — RCM 4.2: "dosis inicial 25 - 50 ... dosis de mantenimiento 100 - 200"; "aumentos graduales de 12,5 microgramos/día cada dos semanas"
- `ci` — Desatualizado/incompleto — RCM 4.3: "Insuficiencia adrenal, insuficiencia hipofisaria y tirotoxicosis no tratadas. El tratamiento con Eutirox no debe iniciarse en caso de infarto agudo de miocardio, miocarditis aguda y pancarditis aguda."
- `ped` — Desatualizado/incompleto — RCM 4.2: "la dosis inicial recomendada es de 10 a 15 microgramos por kg de peso y día durante los 3 primeros meses"
- `gr` — Desatualizado/incompleto — RCM 4.6: "Puede ser incluso necesario incrementar la dosis durante el embarazo ... controlarse la TSH ... en cada trimestre"
- `al` — Desatualizado/incompleto — RCM 4.6: "El tratamiento con levotiroxina debe continuarse durante el embarazo y en particular durante la lactancia."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ea (hipertiroidismo por excesso, FA, osteoporose) coerente com 4.4/4.8 (extrato não revisto integralmente); prec TSH após ajuste coerente; ir/ih 'sem ajuste' não consta do extrato (A confirmar).

## Hidrocortisona (`hidrocortisona`, edicao/g08.json)

**Fonte:** Ficha técnica Actocortina 373 mg (hidrocortisona, pó para solução injetável; AEMPS/CIMA, nreg 52105), de 08-08-2025, e Ficha técnica Hidroaltesona 20 mg comprimidos (nreg 25699), de 05-08-2025, consultadas em 11-12-2026 (Alkindi/Plenadren e Solu-Cortef não consultados: formas especiais/sem FT em CIMA). Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ind` — Desatualizado/incompleto — RCM 4.1: "insuficiencia suprarrenal aguda ... shock anafiláctico y reacciones de hipersensibilidad inmediata ... coma hipotiroideo"
- `ci` — Desatualizado/incompleto — RCM 4.3: "Exceptuando en casos de urgencia, Actocortina no debe ser utilizado en los siguientes casos"
- `pos` — Desatualizado/incompleto — RCM 4.2: "La dosis de mantenimiento habitual es de 20-30 mg al día, administrados una vez al día por la mañana."
- `ir` — Desatualizado/incompleto — RCM 4.2: "No es necesario ajustar la posología en los pacientes con insuficiencia renal leve o moderada. En casos de insuficiencia renal grave ... podría ser necesario ajustar la dosis"
- `ped` — A confirmar — RCM 4.2: "se rige más por la gravedad del estado y la respuesta del paciente que por la edad o el peso corporal, pero no debe ser inferior a 25 mg diarios"
- `gr` — Desatualizado/incompleto — RCM 4.6: "Hidroaltesona se puede utilizar durante el embarazo"; "La hidrocortisona atraviesa rápidamente la placenta"
- `al` — Desatualizado/incompleto — RCM 4.6: "Hidroaltesona se puede utilizar durante la lactancia como tratamiento de sustitución"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** prec (regras de dias de doença, aumento de dose, via parentérica se vómitos; não suspender abruptamente) coerente com 4.2/4.4; intx (indutores, antidiabéticos, diuréticos) coerente com 4.5 (RCM acrescenta ritonavir/cobicistat, ciclosporina, estrogénios orais); ea gerais coerentes. Hidrocortisona oral em 2–3 tomas (ficha) difere da toma única matinal do RCM Hidroaltesona: decisão clínica do RG.

## Metilprednisolona (`metilprednisolona`, edicao/g08.json)

**Fonte:** Ficha técnica Urbason 4 mg comprimidos (metilprednisolona oral; AEMPS/CIMA, nreg 32729), de 26-11-2024, e Solu-Moderin 125 mg pó e solvente para solução injetável (nreg 49768), de 04-12-2026, consultadas em 11-12-2026. Depo-Medrol (depot) sem FT correspondente no CIMA: infiltrações = A confirmar. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ind` — Desatualizado/incompleto — RCM 4.1: "Lesión aguda de médula espinal, antes de transcurridas 8 horas"; "Exacerbaciones agudas de esclerosis múltiple, edema cerebral"
- `ci` — Desatualizado/incompleto — RCM 4.3: "En pacientes con infecciones sistémicas por hongos. Por vía intratecal ... Por vía epidural"
- `pos` — Desatualizado/incompleto — RCM 4.2: "Dosis inicial general Adultos: de 12 a 80 mg diarios"; "dosis únicas de 250 a 1.000 mg de metilprednisolona en adultos"
- `ped` — Desatualizado/incompleto — RCM 4.2: "Niños: de 0,8 a 1,5 mg/kg de peso corporal, pero no más de 80 mg diarios"; "30 mg/kg por vía intravenosa durante un periodo de al menos 30 minutos"
- `gr` — A confirmar — RCM 4.6: "Urbason se debe usar durante el embarazo solo si los beneficios potenciales para la madre superan los riesgos"
- `al` — Desatualizado/incompleto — RCM 4.6: "Si fueran necesarias dosis relativamente altas por motivos clínicos, debe evitarse la lactancia materna"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** prec (4 mg metilprednisolona ≈ 5 mg prednisolona; pulsos ≥30 min) coerente com 4.2 (IV ≥30 min nas doses altas); intx (CYP3A4) a confirmar em 4.5; ea coerentes em geral; ir e ih 'sem ajuste' não confirmados no extrato (A confirmar).

## Dexametasona (`dexametasona`, edicao/g08.json)

**Fonte:** Ficha técnica Fortecortin 1/4/8 mg comprimidos (AEMPS/CIMA, nreg 32224), de 25-08-2023, e Fortecortin 4 mg/ml solução injetável (nreg 36225), de 17-02-2026, consultadas em 11-12-2026 (Neofordex não consultado: forma especial). Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "La inyección intravenosa está contraindicada en caso de infecciones sistémicas a menos que se utilice tratamiento antiinfeccioso específico."
- `pos` — Desatualizado/incompleto — RCM 4.2: "inicialmente administrar 8 mg de dexametasona fosfato por vía intravenosa ... 4 mg cada 6 horas"; "6 mg vía oral, una vez al día hasta un máximo de 10 días"
- `ped` — Desatualizado/incompleto — RCM 4.2: "niños es de 0,08-0,3 mg/kg"
- `gr` — Desatualizado/incompleto — RCM 4.6: "En el embarazo, especialmente durante el primer trimestre, se deberá iniciar el tratamiento solo después de valorar el balance beneficio-riesgo"
- `al` — Desatualizado/incompleto — RCM 4.6: "Si el tratamiento requiere altas dosis de dexametasona, deberá destetarse al lactante."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (edema cerebral, meningite, náuseas/vómitos por quimioterapia, COVID-19, doenças inflamatórias) conforme 4.1; crupe, maturação pulmonar fetal, teste de supressão e mal de montanha não constam das FT consultadas; ir e ih 'sem ajuste' conforme 4.2 ("No se requiere ajuste de dosis").

## Fludrocortisona (`fludrocortisona`, edicao/g08.json)

**Fonte:** Ficha técnica Astonin 0,1 mg comprimidos (AEMPS/CIMA, nreg 48921), de 19-06-2023, consultada em 11-12-2026. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Erro clínico — RCM 4.3: "Cualquier enfermedad que implique o predisponga a edemas ... Hipertensión arterial no controlada ... Hipopotasemia."
- `pos` — Desatualizado/incompleto — RCM 4.2: "se administran de 0,1 – 0,3 mg de fludrocortisona al día"
- `ped` — Desatualizado/incompleto — RCM 4.2: "la dosis diaria es de 0,1 – 0,3 mg de fludrocortisona/m² de superficie corporal"
- `gr` — Desatualizado/incompleto — RCM 4.6: "deberá incrementarse de forma progresiva la dosis a medida que avanza el estado de gestación, monitorizando la presión sanguínea y el potasio sérico"
- `al` — Desatualizado/incompleto — RCM 4.6: "Se desconoce si la fludrocortisona se excreta a la leche materna en humanos."
- `intx` — Desatualizado/incompleto — RCM 4.5: "Saluréticos, glucósidos digitálicos, laxantes: el uso simultáneo puede producir un incremento de la excreción de potasio."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (substituição mineralocorticoide na insuficiência suprarrenal primária e hiperplasia suprarrenal congénita) conforme 4.1; hipotensão ortostática é off-label (já assinalado na ficha); ea (retenção de sódio, edema, hipertensão, hipocaliemia) conforme 4.8; prec (PA e eletrólitos) conforme 4.4; ir e ih 'precaução' sem correspondência no RCM (A confirmar).

## Tiamazol (`tiamazol`, edicao/g08.json)

**Fonte:** Ficha técnica Tirodril 5 mg comprimidos (tiamazol; AEMPS/CIMA, nreg 24700), de 14-10-2026, consultada em 11-12-2026. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ind` — Desatualizado/incompleto — RCM 4.1: "Tratamiento de las crisis tirotóxicas (tormenta tiroidea). Preparación para la tiroidectomía ... Tratamiento profiláctico en pacientes con hipertiroidismo subclínico"
- `ci` — Erro clínico — RCM 4.3: "Alteraciones del hemograma moderadas o graves (neutropenia), Colestasis preexistente que no esté causada por hipertiroidismo ... antecedentes de pancreatitis aguda"
- `pos` — Desatualizado/incompleto — RCM 4.2: "la dosis inicial es de 15 mg en caso de hipertiroidismo moderado, 30-40 mg ... o 60 mg ... dosis de mantenimiento de 5-15 mg diarios"
- `ir` — Desatualizado/incompleto — RCM 4.2: "se recomienda un cuidadoso ajuste de la dosis individual bajo un control estrecho"
- `ih` — Desatualizado/incompleto — RCM 4.2: "la dosis debe ser la más baja posible y se debe controlar estrechamente a los pacientes"
- `ped` — Desatualizado/incompleto — RCM 4.2: "la dosis inicial es de 0,4 mg/kg en dosis divididas que se administrarán cada 8 horas"
- `gr` — Desatualizado/incompleto — RCM 4.6: "se sospecha que el tiamazol causa malformaciones congénitas ... en particular en el primer trimestre y a dosis altas"
- `al` — Desatualizado/incompleto — RCM 4.6: "La lactancia es posible durante el tratamiento con tiamazol; sin embargo, solo se pueden usar dosis bajas de hasta 10 mg diarios"
- `ea` — A confirmar — RCM 4.4: "Se han comunicado agranulocitosis entre el 0,3 y el 0,6% de los casos"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** prec (aviso de febre/odinofagia, hemograma e provas hepáticas basais) conforme 4.4; ficha menciona preferência por propiltiouracilo no 1.º trimestre: o RCM consultado não o refere (A confirmar em 4.6 do RCM português); intx não verificada em 4.5.

## Propiltiouracilo (`propiltiouracilo`, edicao/g08.json)

**Fonte:** SEM FONTE: sem ficha técnica no CIMA (pesquisa por princípio ativo e nome: 0 resultados; medicamento não autorizado em Espanha) nem na EMA. Não se propõem correções (regra: sem FT = sem fonte).

**Propostas:** nenhuma (sem fonte).

**Conforme / sem proposta:** Ficha mantém `fonte` genérica; classificar como não validada. Pontos que o RG deve confirmar no RCM/FT de origem (importação): dose inicial 100–150 mg cada 8 h e 200–250 mg cada 4–6 h na crise tirotóxica; ajuste renal 'ClCr 10–50: 75%; <10: 50%'; aviso de hepatotoxicidade grave e contraindicação em IH (secção 4.3/4.4).

## Gliclazida (`gliclazida`, edicao/g08.json)

**Fonte:** Ficha técnica Diamicron 30 mg comprimidos de libertação modificada (AEMPS/CIMA, nreg 63644), de 27-03-2020, consultada em 11-12-2026. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Erro clínico — RCM 4.3: "Insuficiencia renal o hepática grave ... Tratamiento con miconazol ... Lactancia"
- `pos` — Desatualizado/incompleto — RCM 4.2: "El intervalo entre cada incremento de dosis deberá ser de al menos 1 mes ... La dosis diaria máxima recomendada es de 120 mg."
- `ir` — A confirmar — RCM 4.2: "En pacientes con insuficiencia renal leve a moderada se puede utilizar la misma pauta posológica que en pacientes con función renal normal"
- `gr` — Desatualizado/incompleto — RCM 4.6: "Como medida de precaución, es preferible evitar el uso de gliclazida durante el embarazo."
- `al` — Erro clínico — RCM 4.6: "el producto está contraindicado en madres dando el pecho"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (DM2) conforme 4.1; prec (idosos, IR, jejum, G6PD) coerente com 4.4; ih contraindicada em IH grave conforme 4.3; ped 'não aplicável' coerente com a indicação em adultos.

## Glimepirida (`glimepirida`, edicao/g08.json)

**Fonte:** Ficha técnica Amaryl 2 mg comprimidos (AEMPS/CIMA, nreg 61406), de 29-11-2022, consultada em 11-12-2026. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "hipersensibilidad a la glimepirida, otras sulfonilureas o sulfonamidas ... diabetes mellitus tipo 1, coma diabético, cetoacidosis"
- `gr` — Desatualizado/incompleto — RCM 4.6: "no se debe utilizar glimepirida a lo largo de todo el embarazo"
- `al` — Desatualizado/incompleto — RCM 4.6: "se desaconseja la lactancia materna durante el tratamiento con glimepirida"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (DM2) conforme 4.1; pos (1 mg/dia; aumentos graduais cada 1–2 semanas até 2–4 mg; máx. 6 mg; doses >4 mg só em casos excecionais) conforme 4.2; ih contraindicada em IH grave conforme 4.3. ir 'ClCr 30–59: iniciar 1 mg': o RCM (extrato lido) só contraindica a IR grave, sem escalões numéricos (A confirmar em 4.2/5.2).

## Glucagom (`glucagom`, edicao/g08.json)

**Fonte:** Ficha técnica GlucaGen HypoKit 1 mg (AEMPS/CIMA, nreg 59327), de 13-12-2022, consultada em 11-12-2026 (Baqsimi nasal e Ogluo não consultados: outras formas). Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Hipersensibilidad al principio activo ... Feocromocitoma."
- `pos` — Desatualizado/incompleto — RCM 4.2: "administrar 1 mg mediante inyección subcutánea o intramuscular"; "Si el paciente no responde en 10 minutos, se le debe administrar glucosa por vía intravenosa."
- `ped` — Desatualizado/incompleto — RCM 4.2: "0,5 mg (niños con menos de 25 kg o menores de 6–8 años) o 1 mg (niños con más de 25 kg"
- `gr` — Desatualizado/incompleto — RCM 4.6: "GlucaGen se puede utilizar durante el embarazo."
- `al` — Desatualizado/incompleto — RCM 4.6: "GlucaGen se puede utilizar durante la lactancia."
- `ir` — Formato — RCM 4.2: "GlucaGen se puede utilizar en pacientes con insuficiencia renal y hepática."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (hipoglicemia grave em diabéticos tratados com insulina; auxiliar de diagnóstico GI) conforme 4.1; prec (ineficaz com glicogénio depletado; hidratos de carbono por via oral) conforme 4.4; ih: RCM permite uso na IH, ficha refere ineficácia com glicogénio depletado (coerente com 4.4).

## Desmopressina (`desmopressina`, edicao/g08.json)

**Fonte:** Fichas técnicas Wetirin 0,1/0,2 mg comprimidos (nreg 65911; 12-11-2026), Minurin Flas 120 µg liofilizado oral (nreg 68268; 27-11-2026), Minurin 4 µg/ml solução injetável (nreg 61413; 23-09-2026) e Nictur 360 µg/ml solução oral (nreg 78876; 04-11-2024) (AEMPS/CIMA), consultadas em 11-12-2026. Noctúria (Noqdirna) e via nasal (Octostim/Minurin nasal) não confirmadas. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Insuficiencia renal moderada y severa (aclaramiento de creatinina inferior a 50 ml/min)"
- `ir` — Erro clínico — RCM 4.3: "Minurin Flas está contraindicada insuficiencia renal moderada o grave"; "Insuficiencia renal moderada y severa (aclaramiento de creatinina inferior a 50 ml/min)"
- `pos` — Desatualizado/incompleto — RCM 4.2: "La dosis recomendada inicial es de 0,1 mg tres veces al día"; "0,3 microgramos/kg ... durante 15 a 30 minutos"
- `gr` — Desatualizado/incompleto — RCM 4.6: "Se deberán tomar precauciones cuando se prescriba a mujeres embarazadas."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (diabetes insípida central, enurese noturna primária >5 anos, von Willebrand/hemofilia A) conforme 4.1; noctúria por poliúria noturna e reversão da disfunção plaquetária são usos fora das FT consultadas (A confirmar); prec (restrição de líquidos 1 h antes e 8 h depois) conforme 4.4; ped enurese ≥5 anos 120–240 µg conforme.

## Oxitocina (`ocitocina`, edicao/g08.json)

**Fonte:** Ficha técnica Syntocinon 10 UI/ml solução injetável e para perfusão (AEMPS/CIMA, nreg 39393), de 20-07-2026, consultada em 11-12-2026. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Contracciones uterinas hipertónicas ... Placenta previa y vasa previa ... cicatriz uterina resultante de cirugía mayor"
- `pos` — Erro clínico — RCM 4.2: "la velocidad máxima recomendada de 20 miliUI/minuto"; "5 UI mediante infusión intravenosa ... o de 5 a 10 UI por vía intramuscular"; "5-20 UI de oxitocina en 500 ml"
- `prec` — Desatualizado/incompleto — RCM 4.4: "Syntocinon no debe administrarse mediante inyección intravenosa en bolo"; "precaución a pacientes con síndrome de QT largo"
- `ir` — Desatualizado/incompleto — RCM 4.2: "No se han realizado estudios en pacientes con insuficiencia renal."
- `ih` — Desatualizado/incompleto — RCM 4.2: "No se han realizado estudios en pacientes con insuficiencia hepática."
- `al` — Desatualizado/incompleto — RCM 4.6: "no es probable que cause efectos nocivos en el recién nacido"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (indução do parto, inércia uterina, prevenção e tratamento da HPP) conforme 4.1; ea (hiperestimulação, sofrimento fetal, hipotensão/taquicardia com bólus, intoxicação hídrica) coerentes com 4.4/4.8; ped 'não aplicável' coerente (segurança em <18 anos não estabelecida).

## Terlipressina (`terlipressina`, edicao/g08.json)

**Fonte:** Ficha técnica Glypressin 1 mg solução injetável (AEMPS/CIMA, nreg 72359), de 08-07-2026, consultada em 11-12-2026. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Hipersensibilidad a la terlipresina ... Embarazo."
- `pos` — Desatualizado/incompleto — RCM 4.2: "Peso inferior a 50 kg 1 mg ... Peso superior a 70 Kg 2 mg"; "durante un período máximo de 48 horas"; "hasta un máximo de 12 mg diarios"
- `prec` — Desatualizado/incompleto — RCM 4.4: "terlipresina debe ser utilizada con gran precaución en pacientes con hipertensión, arritmias, enfermedad vascular cerebral, coronaria o periférica"
- `al` — Desatualizado/incompleto — RCM 4.6: "No se puede descartar riesgo para el lactante."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (varizes esofagogástricas; síndrome hepatorrenal tipo 1) conforme 4.1; gr 'contraindicada' conforme 4.3/4.6; ea (isquemia, bradicardia, dor abdominal, diarreia, insuficiência respiratória na SHR) coerentes com 4.8; ped 'não estabelecida' compatível (experiência limitada).

## Insulina humana (solúvel) (`insulina-humana`, edicao/g08.json)

**Fonte:** RCM Actrapid (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico. rcm = https://www.ema.europa.eu/pt/documents/product-information/actrapid-epar-product-information_pt.pdf

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Hipersensibilidade à substância ativa ou a qualquer um dos excipientes mencionados na secção 6.1."
- `pos` — Desatualizado/incompleto — RCM 4.2: "As necessidades individuais de insulina situam-se, geralmente, entre 0,3 e 1,0 unidades internacionais/kg/dia."
- `ir` — Desatualizado/incompleto — RCM 4.2: "O compromisso renal ou hepático pode reduzir as necessidades de insulina do doente."
- `ih` — Desatualizado/incompleto — RCM 4.2: "O compromisso renal ou hepático pode reduzir as necessidades de insulina do doente."
- `ped` — Desatualizado/incompleto — RCM 4.2: "Actrapid pode ser utilizado em crianças e adolescentes."
- `gr` — Desatualizado/incompleto — RCM 4.6: "Não existem restrições no tratamento da diabetes com insulina durante a gravidez"
- `al` — Desatualizado/incompleto — RCM 4.6: "Não há restrições para o tratamento com Actrapid durante a amamentação."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (diabetes mellitus) conforme 4.1; CAD, estado hiperosmolar, hiperglicemia hospitalar e hipercaliemia são usos de urgência não descritos no RCM (mantidos, a confirmar); prec 'injetar 30 min antes da refeição' coerente com 4.2 (refeição nos 30 min após a injeção).

## Insulina isofânica (NPH) (`insulina-isofanica`, edicao/g08.json)

**Fonte:** RCM Insulatard (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico. rcm = https://www.ema.europa.eu/pt/documents/product-information/insulatard-epar-product-information_pt.pdf

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Hipersensibilidade à substância ativa ou a qualquer um dos excipientes mencionados na secção 6.1."
- `prec` — Desatualizado/incompleto — RCM 4.2: "As suspensões de insulina nunca devem ser administradas por via intravenosa."
- `pos` — Desatualizado/incompleto — RCM 4.2: "As necessidades individuais de insulina situam-se, geralmente, entre 0,3 e 1,0 unidades internacionais/kg/dia."
- `ir` — Desatualizado/incompleto — RCM 4.2: "O compromisso renal ou hepático pode reduzir as necessidades de insulina do doente."
- `ih` — Desatualizado/incompleto — RCM 4.2: "O compromisso renal ou hepático pode reduzir as necessidades de insulina do doente."
- `ped` — Desatualizado/incompleto — RCM 4.2: "Insulatard pode ser utilizado em crianças e adolescentes."
- `gr` — Desatualizado/incompleto — RCM 4.6: "Não existem restrições no tratamento da diabetes com insulina durante a gravidez"
- `al` — Desatualizado/incompleto — RCM 4.6: "Não há restrições para o tratamento com Insulatard durante a amamentação."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (diabetes mellitus) conforme 4.1; Mixtard 30 (bifásica) tem RCM próprio, não consultado (A confirmar).

## Cabergolina (`cabergolina`, edicao/g08.json)

**Fonte:** Ficha técnica Dostinex 0,5 mg comprimidos (AEMPS/CIMA, nreg 60867), de 18-02-2022, consultada em 11-12-2026. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Erro clínico — RCM 4.3: "contraindicado en pacientes con insuficiencia hepática grave y con toxemia en embarazo. Está contraindicada la administración concomitantemente de Dostinex con medicación antipsicótica ... historia de psicosis puerperal"
- `pos` — Desatualizado/incompleto — RCM 4.2: "La dosis inicial recomendada de cabergolina es de 0,5 mg por semana ... La dosis terapéutica habitual es de 1 mg por semana, pudiendo oscilar entre 0,25 mg y 2 mg por semana."
- `ih` — Erro clínico — RCM 4.4: "En las pacientes con insuficiencia hepática grave que reciben tratamiento prolongado ... debe plantearse la administración de dosis más bajas."
- `ped` — Desatualizado/incompleto — RCM 4.2: "No se ha establecido la seguridad y eficacia de la cabergolina en niños menores de 16 años."
- `gr` — Desatualizado/incompleto — RCM 4.6: "La cabergolina sólo debe utilizarse durante el embarazo si el beneficio supera los posibles riesgos."
- `al` — Desatualizado/incompleto — RCM 4.6: "La cabergolina no se deberá administrar a las madres con trastornos hiperprolactinémicos que deseen dar el pecho"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (hiperprolactinemia, prolactinomas, inibição da lactação) conforme 4.1; prec (ecocardiograma, hipotensão ortostática) conforme 4.4; ir 'sem ajuste' não confirmado no extrato lido (A confirmar em 4.2).

## Octreotido (`octreotido`, edicao/g08.json)

**Fonte:** Fichas técnicas Sandostatin 0,05/0,1 mg/ml solução injetável (AEMPS/CIMA, nreg 59559), de 19-01-2024, e Sandostatin LAR 20 mg (nreg 62140), de 19-01-2024, consultadas em 11-12-2026 (Oczyesa não consultado: forma especial). Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ind` — Desatualizado/incompleto — RCM 4.1: "Tratamiento de urgencia para detener la hemorragia y proteger de una hemorragia recurrente debida a varices gastro-esofágicas"
- `pos` — Erro clínico — RCM 4.2: "Varices gastro-esofágicas sangrantes 25 microgramos/hora durante 5 días"; "La dosis máxima de 50 microgramos/hora no deberá superarse"
- `ir` — Desatualizado/incompleto — RCM 4.2: "La insuficiencia renal no afectó la exposición total (AUC) de octreotida"
- `gr` — Desatualizado/incompleto — RCM 4.6: "Como medida de precaución, es preferible evitar el uso de Sandostatin durante el embarazo"
- `al` — Desatualizado/incompleto — RCM 4.6: "Las pacientes no deben amamantar durante el tratamiento con Sandostatin."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ea (diarreia, dor abdominal, colelitíase, alterações da glicemia, bradicardia) e prec (glicemia, vesícula biliar, tiroide) conformes com 4.4; intx (ciclosporina, bradicardizantes, insulina) conforme 4.5; ci hipersensibilidade conforme 4.3; ih cirrose: 'pode ser necessário ajustar a dose de manutenção' conforme 5.2/4.2.

## Testosterona (`testosterona`, edicao/g08.json)

**Fonte:** Fichas técnicas Testogel 50 mg gel em saquetas (AEMPS/CIMA, nreg 65016), de 16-04-2025, e Reandron 1000 mg/4 ml solução injetável (undecanoato; nreg 66470), de 29-01-2026, consultadas em 11-12-2026 (Tostran e Nebido sem FT correspondente consultada; Testoviron Depot não consultado). Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Sospecha o confirmación de cáncer de próstata o de carcinoma de mama."; "que hayan tenido o que tengan tumores hepáticos"
- `pos` — Desatualizado/incompleto — RCM 4.2: "La dosis recomendada es de 5 g de gel (es decir, 50 mg de testosterona) ... sin sobrepasar los 10 g de gel al día"; "1000 mg ... cada 10 a 14 semanas"
- `ped` — Desatualizado/incompleto — RCM 4.2: "No se ha establecido la seguridad y eficacia de este medicamento en varones menores de 18 años."
- `gr` — Desatualizado/incompleto — RCM 4.6: "Las mujeres embarazadas deben evitar el contacto este medicamento ... efectos adversos virilizantes sobre el feto"
- `al` — Desatualizado/incompleto — RCM 4.6: "Este medicamento no está indicado en mujeres que estén en periodo de lactancia."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (hipogonadismo masculino confirmado por clínica e doseamentos) conforme 4.1/4.4 (duas determinações); prec PSA e toque retal (anual; 2×/ano em idosos e risco) conforme 4.4; Ht >54% como limite de suspensão não consta dos RCM consultados (A confirmar); ea (policitemia, transferência por contacto, supressão da espermatogénese) coerentes com 4.4/4.6.

## Levonorgestrel + etinilestradiol (`etinilestradiol-levonorgestrel`, edicao/g08.json)

**Fonte:** Ficha técnica Microgynon 0,15 mg/0,03 mg comprimidos revestidos (AEMPS/CIMA, nreg 52612), de 09-12-2022, consultada em 11-12-2026. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ind` — A confirmar — RCM 4.1: "Anticoncepción. Dismenorreas. Endometriosis. Crisis ovulatorias. Anexitis. Reposo ovárico."
- `ci` — Desatualizado/incompleto — RCM 4.3: "Hepatopatía grave, siempre que los parámetros de función hepática no se hayan normalizado ... Hemorragia vaginal no diagnosticada ... glecaprevir/pibrentasvir"
- `gr` — Desatualizado/incompleto — RCM 4.6: "Microgynon no está indicado durante el embarazo"; "generalmente no se debe recomendar el uso de AOC hasta finalizar el periodo de lactancia"
- `al` — Desatualizado/incompleto — RCM 4.6: "generalmente no se debe recomendar el uso de AOC hasta finalizar el periodo de lactancia"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** pos (1 comprimido/dia durante 21 dias, pausa de 7 dias; início no 1.º dia do ciclo) conforme 4.2; ped 'após a menarca' conforme 4.2; ih contraindicado em alteração hepática conforme 4.2/4.3; ea (TEV, tromboembolismo arterial) conforme 4.4; intx (indutores enzimáticos, lamotrigina) a confirmar em 4.5.

## Desogestrel (`desogestrel`, edicao/g08.json)

**Fonte:** Ficha técnica Cerazet 75 microgramas comprimidos revestidos (AEMPS/CIMA, nreg 62285), de 18-11-2026, consultada em 11-12-2026. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Erro clínico — RCM 4.3: "Meningioma o antecedentes de meningioma"
- `ped` — A confirmar — RCM 4.2: "No se ha establecido la seguridad y eficacia de Cerazet en adolescentes menores de 18 años."
- `ir` — Desatualizado/incompleto — RCM 4.2: "No se han realizado estudios clínicos en pacientes con insuficiencia renal."
- `gr` — Desatualizado/incompleto — RCM 4.6: "Cerazet no está indicado durante el embarazo."
- `al` — Desatualizado/incompleto — RCM 4.6: "Cerazet puede utilizarse durante la lactancia."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** pos (1 comprimido/dia contínuo, à mesma hora, sem pausa entre embalagens) conforme 4.2; ih contraindicado em hepatopatia grave conforme 4.2/4.3; ind (contraceção) conforme 4.1; janela de esquecimento de 12 h a confirmar em 4.2.

## Levonorgestrel (contraceção de emergência) (`levonorgestrel`, edicao/g08.json)

**Fonte:** Ficha técnica Norlevo 1,5 mg comprimido (AEMPS/CIMA, nreg 67770), de 09-09-2025, consultada em 11-12-2026. Mirena/Kyleena (DIU) sem FT consultada: indicação intrauterina e menorragia = A confirmar. Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Hipersensibilidad al principio activo o a cualquiera de los excipientes"; "NorLevo no interrumpirá el embarazo"
- `pos` — Desatualizado/incompleto — RCM 4.2: "preferiblemente dentro de las primeras 12 horas y no más tarde de las primeras 72 horas"; "tomen una dosis doble de levonorgestrel"
- `ih` — A confirmar — RCM 4.4: "Este medicamento no está recomendado en mujeres con insuficiencia hepática"
- `ped` — Desatualizado/incompleto — RCM 4.2: "No es necesario ajuste de dosis para las adolescentes."
- `al` — Desatualizado/incompleto — RCM 4.6: "evita la lactancia al menos durante las siguientes 8 horas"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (contraceção de emergência até 72 h) conforme 4.1; prec (peso/IMC elevado: eficácia possivelmente reduzida; tomar o mais cedo possível independentemente do peso; dose dupla por IMC é off-label, não consta do RCM) coerente com 4.4; intx (indutores: DIU-Cu ou dose dupla) conforme 4.2/4.5; gr 'não interrompe gravidez' conforme 4.6.

## Progesterona (`progesterona`, edicao/g08.json)

**Fonte:** Ficha técnica Progeffik 200 mg cápsulas moles, vias oral e vaginal (AEMPS/CIMA, nreg 64560), de 09-05-2019 (texto antigo), consultada em 11-12-2026 (Crinone gel não consultado). Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Erro clínico — RCM 4.3: "Este medicamento contiene aceite de cacahuete. No debe utilizarse en caso de alergia al cacahuete o a la soja."
- `pos` — Desatualizado/incompleto — RCM 4.2: "200 mg al día hasta la semana 34 del embarazo"; "400 a 600 mg al día a partir del día de la inyección de hCG hasta la 12ª semana de gestación"
- `prec` — Desatualizado/incompleto — RCM 4.4: "La utilización de progesterona en el curso del embarazo debe reservarse al primer trimestre y debe usarse únicamente por vía vaginal."
- `gr` — Desatualizado/incompleto — RCM 4.6: "su administración durante el mismo no induce efectos adversos"
- `al` — Desatualizado/incompleto — RCM 4.6: "no es aconsejable su administración en mujeres en el período de lactancia"
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (insuficiência lútea, complemento do estrogénio na menopausa, suporte de fase lútea na FIV, prevenção de parto pré-termo com colo curto) conforme 4.1; ea (sonolência, tonturas, hemorragia irregular) coerentes com 4.8; FT de 2019: confirmar no RCM português em vigor.

## Estradiol (`estradiol`, edicao/g08.json)

**Fonte:** Fichas técnicas Estradiol Meriestra 2 mg comprimidos (oral; AEMPS/CIMA, nreg 82115), de 26-10-2026, e Estradot 25/37,5/50/75 µg/24 h parches transdérmicos (nreg 66103), de 26-06-2025, consultadas em 11-12-2026 (Estreva gel e Estrofem sem FT correspondente). Versão anterior da ficha: `fonte` genérica, sem `rcm`.

**Propostas por campo** (texto completo na lista JSON final):

- `ci` — Desatualizado/incompleto — RCM 4.3: "Hiperplasia de endometrio no tratada ... Trastornos trombofílicos conocidos ... Enfermedad hepática aguda o antecedentes de enfermedad hepática mientras las pruebas de función hepática sigan alteradas"
- `pos` — Desatualizado/incompleto — RCM 4.2: "El tratamiento de síntomas postmenopáusicos se debe iniciar con 1 mg de estradiol (medio comprimido) una vez al día."; "Estradot está disponible en cuatro concentraciones: 25, 37,5, 50 y 75"
- `gr` — Desatualizado/incompleto — RCM 4.6: "Estradiol no está indicado durante el embarazo."
- `al` — Desatualizado/incompleto — RCM 4.6: "Estradiol no está indicado durante la lactancia."
- `fonte` e `rcm` — Formato — referência documental da ficha (ver JSON).

**Conforme / sem proposta:** ind (sintomas vasomotores; prevenção de osteoporose pós-menopáusica em risco elevado quando outras opções inadequadas) conforme 4.1; insuficiência ovárica prematura não consta das FT consultadas (A confirmar); prec (progestativo em mulheres com útero; menor dose eficaz; reavaliação anual) conforme 4.2/4.4; ih contraindicado em doença hepática ativa conforme 4.3; ea (TEV, AVC, cancro da mama, endométrio) conforme 4.4.

## Resumo em números

- Fichas revistas: 25 (24 com fonte oficial consultada; 1 sem fonte: propiltiouracilo).
- Propostas totais: 177 (por classe: Formato 49; Desatualizado/incompleto 108; A confirmar 9; Erro clínico 11).
- Erros clínicos: 11.

### Erros clínicos

- `fludrocortisona`, `ci` (edicao/g08.json)
- `tiamazol`, `ci` (edicao/g08.json)
- `gliclazida`, `ci` (edicao/g08.json)
- `gliclazida`, `al` (edicao/g08.json)
- `desmopressina`, `ir` (edicao/g08.json)
- `ocitocina`, `pos` (edicao/g08.json)
- `cabergolina`, `ci` (edicao/g08.json)
- `cabergolina`, `ih` (edicao/g08.json)
- `octreotido`, `pos` (edicao/g08.json)
- `desogestrel`, `ci` (edicao/g08.json)
- `progesterona`, `ci` (edicao/g08.json)

## Propostas (JSON)

```json
[
 {
  "id": "prednisolona",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Estilsona 7 mg/ml gotas orales en suspensión (AEMPS/CIMA, Espanha, nreg 47546), de 26-01-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "prednisolona",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/47546/FT_47546.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "prednisolona",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Infeção sistémica não tratada; vacinas vivas com doses imunossupressoras.",
  "proposto": "Hipersensibilidade; doenças víricas agudas (varicela, herpes simples, herpes zoster); tuberculose latente ou ativa; vacinação (cerca de 8 semanas antes e 2 semanas depois). Exceto em terapêutica de substituição ou urgência: úlcera gástrica ou duodenal, perturbações psiquiátricas conhecidas, glaucoma, queratite herpética, infeções bacterianas agudas ou crónicas, micoses sistémicas. Infeção sistémica não tratada; vacinas vivas com doses imunossupressoras (não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Enfermedades víricas agudas (p.e. varicela, herpes simple, o herpes zoster). Tuberculosis latente o manifiesta\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "prednisolona",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Sem ajuste definido; usar com precaução.",
  "rcm_secao": "4.2",
  "citacao": "\"En el caso de pacientes con función renal o hepática alterada, este medicamento se debe administrar con precaución.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "prednisolona",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Sem ajuste habitual.",
  "proposto": "Sem ajuste definido; usar com precaução.",
  "rcm_secao": "4.2",
  "citacao": "\"En el caso de pacientes con función renal o hepática alterada, este medicamento se debe administrar con precaución.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "prednisolona",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Pode ser usada (pouca passagem placentária).",
  "proposto": "Dados insuficientes em grávidas; toxicidade reprodutiva em animais; restringir aos casos absolutamente necessários.",
  "rcm_secao": "4.6",
  "citacao": "\"El tratamiento debe restringirse a los casos absolutamente necesarios\"",
  "classe": "A confirmar"
 },
 {
  "id": "prednisolona",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Passa para o leite materno (risco de inibição do crescimento e da produção endógena de esteroides); amamentação desaconselhada no RCM consultado.",
  "rcm_secao": "4.6",
  "citacao": "\"no se aconseja su utilización durante la lactancia materna\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metformina",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Dianben 850 mg comprimidos recubiertos (AEMPS/CIMA, Espanha, nreg 55211), de 05-05-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "metformina",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/55211/FT_55211.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "metformina",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "TFG <30, acidose, desidratação, sépsis, hipoxia, insuficiência hepática, alcoolismo agudo.",
  "proposto": "Hipersensibilidade; acidose metabólica aguda (acidose láctica, cetoacidose diabética); precoma diabético; TFG <30 mL/min; situações agudas que possam alterar a função renal (desidratação, infeção grave, choque); doença que possa causar hipoxia tecidular (IC descompensada, insuficiência respiratória, EAM recente); insuficiência hepática; intoxicação alcoólica aguda, alcoolismo.",
  "rcm_secao": "4.3",
  "citacao": "\"Precoma diabético\"; \"Insuficiencia renal grave (TFG < 30 ml/min)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metformina",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "500 mg 1–2 vezes/dia às refeições; aumentar gradualmente até 2000 mg/dia (máximo 3000 mg).",
  "proposto": "Inicial: 500 mg ou 850 mg 2–3 vezes/dia, durante ou após as refeições; ajustar ao fim de 10–15 dias conforme a glicemia (aumento lento melhora a tolerância GI); máximo 3000 mg/dia em 3 tomas.\nComp. LP: dose conforme RCM do produto (não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis inicial habitual es 500 mg u 850 mg ... 2 ó 3 veces al día ... La dosis máxima recomendada es de 3 g ... dividida en 3 tomas.\"",
  "classe": "A confirmar"
 },
 {
  "id": "metformina",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada no leite materno; sem efeitos adversos observados em lactentes, mas amamentação não recomendada durante o tratamento (informação limitada); decidir pesando benefício e risco.",
  "rcm_secao": "4.6",
  "citacao": "\"la lactancia materna no se recomienda durante el tratamiento con metformina\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levotiroxina",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Eutirox (AEMPS/CIMA, Espanha, nreg 64014), de 29-01-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "levotiroxina",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/64014/FT_64014.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "levotiroxina",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Hipotiroidismo; supressão de TSH no carcinoma da tiroide.",
  "proposto": "Hipotiroidismo (terapêutica de substituição); bócio eutiroideo benigno; prevenção da recidiva após cirurgia do bócio eutiroideo; supressão de TSH no carcinoma da tiroide; adjuvante do tratamento do hipertiroidismo com antitiroideus; prova de supressão tiroideia (diagnóstico).",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento del bocio eutiroideo benigno ... Terapia de supresión en el carcinoma tiroideo ... Suplemento concomitante durante el tratamiento del hipertiroidismo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levotiroxina",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "1,6 µg/kg/dia.\nIdosos ou cardiopatas: 12,5–25 µg/dia, aumentos de 12,5–25 µg a cada 4–6 semanas.\nEm jejum, 30–60 min antes do pequeno-almoço.",
  "proposto": "Hipotiroidismo (adultos): inicial 25–50 µg/dia; manutenção 100–200 µg/dia; aumentar cada 2–4 semanas até à dose plena. Referência prática 1,6 µg/kg/dia (não consta do RCM; confirmar).\nIdosos, doença coronária ou hipotiroidismo grave/de longa data: iniciar 12,5 µg/dia, aumentos de 12,5 µg cada 2 semanas.\nBócio eutiroideo benigno e prevenção de recidiva: 75–200 µg/dia.\nAdjuvante de antitiroideus: 50–100 µg/dia.\nSupressão no carcinoma da tiroide: 150–300 µg/dia.\nToma única de manhã, em jejum, 30 min antes do pequeno-almoço, com um pouco de água.",
  "rcm_secao": "4.2",
  "citacao": "\"dosis inicial 25 - 50 ... dosis de mantenimiento 100 - 200\"; \"aumentos graduales de 12,5 microgramos/día cada dos semanas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levotiroxina",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Hipertiroidismo não tratado; insuficiência suprarrenal não corrigida; EAM agudo.",
  "proposto": "Hipersensibilidade; insuficiência suprarrenal, insuficiência hipofisária e tirotoxicose não tratadas; não iniciar em EAM, miocardite aguda ou pancardite aguda; associação a antitiroideu não indicada na gravidez.",
  "rcm_secao": "4.3",
  "citacao": "\"Insuficiencia adrenal, insuficiencia hipofisaria y tirotoxicosis no tratadas. El tratamiento con Eutirox no debe iniciarse en caso de infarto agudo de miocardio, miocarditis aguda y pancarditis aguda.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levotiroxina",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "Dose por kg conforme idade (mais alta no recém-nascido).",
  "proposto": "Hipotiroidismo congénito (recém-nascidos e lactentes): 10–15 µg/kg/dia nos primeiros 3 meses, depois ajustar por clínica e TSH. Crianças: inicial 12,5–50 µg/dia; manutenção 100–150 µg/m² de superfície corporal/dia. Dose única ≥30 min antes da primeira refeição.",
  "rcm_secao": "4.2",
  "citacao": "\"la dosis inicial recomendada es de 10 a 15 microgramos por kg de peso y día durante los 3 primeros meses\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levotiroxina",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Aumentar a dose cerca de 25–30% logo no início da gravidez.",
  "proposto": "Manter durante a gravidez; pode ser necessário aumentar a dose (cerca de 25–30%, não consta do RCM; confirmar). TSH em cada trimestre; após o parto voltar à dose pré-gravidez e doseamento de TSH às 6–8 semanas.",
  "rcm_secao": "4.6",
  "citacao": "\"Puede ser incluso necesario incrementar la dosis durante el embarazo ... controlarse la TSH ... en cada trimestre\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levotiroxina",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Manter o tratamento durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"El tratamiento con levotiroxina debe continuarse durante el embarazo y en particular durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "hidrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Actocortina 373 mg (AEMPS/CIMA, Espanha, nreg 52105), de 08-08-2025; Ficha técnica Hidroaltesona 20 mg comprimidos (AEMPS/CIMA, Espanha, nreg 25699), de 05-08-2025, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "hidrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/52105/FT_52105.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "hidrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Insuficiência suprarrenal (substituição e crise addisoniana); choque sético refratário a vasopressores; reações alérgicas graves e anafilaxia (adjuvante); asma aguda grave (alternativa).",
  "proposto": "Insuficiência suprarrenal primária ou secundária (Addison, hiperplasia suprarrenal congénita): substituição oral e crise suprarrenal aguda (IV); choque anafilático e reações de hipersensibilidade imediata graves (angioedema, edema laríngeo); exacerbações agudas de asma; rejeição aguda de transplante; coma mixedematoso; vasculite necrosante; artrite reumatoide, tenossinovite e bursite (IV/infiltração). Choque sético refratário a vasopressores (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"insuficiencia suprarrenal aguda ... shock anafiláctico y reacciones de hipersensibilidad inmediata ... coma hipotiroideo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "hidrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Infeções sistémicas não tratadas (exceto choque sético); vacinas vivas com doses imunossupressoras.",
  "proposto": "Hipersensibilidade. Fora de situações de urgência: úlcera gástrica ou duodenal, perturbações psiquiátricas conhecidas, glaucoma, queratite herpética, infeção por amebas, infeções fúngicas sistémicas, poliomielite, doenças víricas (varicela, herpes simples, herpes zoster em fase virémica), tuberculose latente ou ativa; vacinas vivas atenuadas em doses imunossupressoras (cerca de 8 semanas antes e 2 depois). Infeções sistémicas não tratadas (exceto choque sético).",
  "rcm_secao": "4.3",
  "citacao": "\"Exceptuando en casos de urgencia, Actocortina no debe ser utilizado en los siguientes casos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "hidrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Crise suprarrenal: 100 mg IV bólus, depois 200 mg/24 h (perfusão ou 50 mg cada 6 h).\nChoque sético: 200 mg/dia (50 mg cada 6 h).\nSubstituição oral: 15–25 mg/dia em 2–3 tomas (maior de manhã).",
  "proposto": "Crise suprarrenal: 100 mg IV bólus, depois 200 mg/24 h (perfusão ou 50 mg cada 6 h). RCM consultado (IV): dose única de menos de ~75 mg até ~373 mg de hidrocortisona em injeção IV lenta (1–10 min), repetível cada 2, 4 ou 6 h; máximo 6 g/dia.\nChoque sético: 200 mg/dia (50 mg cada 6 h) (não consta do RCM; confirmar).\nSubstituição oral: 20–30 mg/dia, habitualmente em toma única de manhã; dose mais alta estudada 40 mg/dia. Em doença intercorrente ligeira aumentar o número de tomas (2–3 tomas a intervalos de 8 ± 2 h); em doença grave, vómitos ou diarreia passar a via parentérica.",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis de mantenimiento habitual es de 20-30 mg al día, administrados una vez al día por la mañana.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "hidrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Insuficiência ligeira a moderada: sem ajuste; grave: vigiar a resposta clínica, pode ser necessário ajustar a dose.",
  "rcm_secao": "4.2",
  "citacao": "\"No es necesario ajustar la posología en los pacientes con insuficiencia renal leve o moderada. En casos de insuficiencia renal grave ... podría ser necesario ajustar la dosis\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "hidrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Crise suprarrenal: 2 mg/kg (máx. 100 mg) IV. Substituição: 8–10 mg/m²/dia.",
  "proposto": "Crise suprarrenal: 2 mg/kg (máx. 100 mg) IV; substituição: 8–10 mg/m²/dia (não consta do RCM; confirmar). RCM IV consultado: dose regida mais pela gravidade e resposta do que pela idade ou peso, sem descer de 25 mg/dia.",
  "rcm_secao": "4.2",
  "citacao": "\"se rige más por la gravedad del estado y la respuesta del paciente que por la edad o el peso corporal, pero no debe ser inferior a 25 mg diarios\"",
  "classe": "A confirmar"
 },
 {
  "id": "hidrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Utilizável (pouca passagem placentária).",
  "proposto": "Substituição fisiológica na insuficiência suprarrenal: pode e deve ser mantida durante a gravidez, com vigilância da dose. Doses altas ou outras indicações: a hidrocortisona atravessa rapidamente a placenta; dados insuficientes e toxicidade reprodutiva em animais; usar só se necessário.",
  "rcm_secao": "4.6",
  "citacao": "\"Hidroaltesona se puede utilizar durante el embarazo\"; \"La hidrocortisona atraviesa rápidamente la placenta\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "hidrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Passa para o leite materno; em substituição pode ser usada durante a amamentação; doses altas prolongadas: risco de supressão suprarrenal no lactente.",
  "rcm_secao": "4.6",
  "citacao": "\"Hidroaltesona se puede utilizar durante la lactancia como tratamiento de sustitución\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metilprednisolona",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Urbason 4 mg comprimidos (AEMPS/CIMA, Espanha, nreg 32729), de 26-11-2024; Ficha técnica Solu-Moderin 125 mg (AEMPS/CIMA, Espanha, nreg 49768), de 04-12-2026, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "metilprednisolona",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/32729/FT_32729.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "metilprednisolona",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Doenças inflamatórias e autoimunes; exacerbações de asma e DPOC; pulsos em vasculites, lúpus, esclerose múltipla, rejeição de transplante; infiltrações articulares (depot).",
  "proposto": "Doenças inflamatórias e autoimunes (asma persistente grave, exacerbações de DPOC, sarcoidose, doenças reumáticas, vasculites, LES, colite ulcerosa, Crohn, síndrome nefrótico, doenças hematológicas e cutâneas); substituição na insuficiência suprarrenal. IV (urgência): crise suprarrenal, anafilaxia e hipersensibilidade graves, exacerbação aguda de asma, exacerbações de esclerose múltipla, edema cerebral, lesão medular aguda (antes de 8 h), rejeição aguda de transplante, adjuvante da quimioterapia. Pulsos em vasculites e lúpus; infiltrações articulares (depot) (não consta dos RCM consultados; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"Lesión aguda de médula espinal, antes de transcurridas 8 horas\"; \"Exacerbaciones agudas de esclerosis múltiple, edema cerebral\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metilprednisolona",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Infeções sistémicas não tratadas; vacinas vivas com doses imunossupressoras; via intratecal ou IV da forma depot.",
  "proposto": "Hipersensibilidade; infeções fúngicas sistémicas; vias intratecal e epidural; vacinas vivas ou vivas atenuadas com doses imunossupressoras. Oral, exceto substituição ou urgência: úlcera gástrica ou duodenal, osteoporose grave, antecedentes psiquiátricos, glaucoma, queratite herpética, infeção por amebas, tuberculose, doenças víricas (varicela, herpes), poliomielite. Forma depot não por via IV (não consta do RCM consultado; confirmar). Infeções sistémicas não tratadas.",
  "rcm_secao": "4.3",
  "citacao": "\"En pacientes con infecciones sistémicas por hongos. Por vía intratecal ... Por vía epidural\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metilprednisolona",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Oral: 4–48 mg/dia conforme doença.\nIV: 40–125 mg cada 6–24 h (ex.: DPOC/asma 40 mg/dia).\nPulsos: 500–1000 mg/dia IV durante 3–5 dias.",
  "proposto": "Oral: inicial 12–80 mg/dia; manutenção 4–8 mg/dia (até 16 mg/dia por períodos curtos); autoimunes 40–160 mg/dia; asma/DPOC 16–40 mg/dia, manutenção 4–8 mg/dia.\nIV: dose inicial 10–500 mg conforme o quadro (até 250 mg em ≥5 min; doses maiores em ≥30 min); situações de risco vital 250–1000 mg em dose única; asma/DPOC 40 mg/dia (não consta do RCM; confirmar).\nPulsos: 500–1000 mg/dia IV durante 3–5 dias (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"Dosis inicial general Adultos: de 12 a 80 mg diarios\"; \"dosis únicas de 250 a 1.000 mg de metilprednisolona en adultos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metilprednisolona",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "0,5–2 mg/kg/dia; pulsos 30 mg/kg (máx. 1 g).",
  "proposto": "Oral: inicial 0,8–1,5 mg/kg/dia (máx. 80 mg/dia); manutenção 2–4 mg/dia (até 8 mg/dia). IV em doença potencialmente mortal: 30 mg/kg em ≥30 min, repetível cada 4–6 h até 48 h; pulsos 30 mg/kg (máx. 1 g) (limite não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"Niños: de 0,8 a 1,5 mg/kg de peso corporal, pero no más de 80 mg diarios\"; \"30 mg/kg por vía intravenosa durante un periodo de al menos 30 minutos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metilprednisolona",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Utilizável se necessária.",
  "proposto": "Atravessa a placenta; dados insuficientes; usar só se o benefício para a mãe superar o risco para o feto. Doses altas: vigiar insuficiência suprarrenal no recém-nascido. Os RCM consultados divergem quanto ao risco de fenda palatina no 1.º trimestre (a confirmar no RCM português).",
  "rcm_secao": "4.6",
  "citacao": "\"Urbason se debe usar durante el embarazo solo si los beneficios potenciales para la madre superan los riesgos\"",
  "classe": "A confirmar"
 },
 {
  "id": "metilprednisolona",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada no leite materno; tratamentos prolongados com doses elevadas podem afetar a função suprarrenal do lactente; se forem necessárias doses relativamente altas, evitar a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"Si fueran necesarias dosis relativamente altas por motivos clínicos, debe evitarse la lactancia materna\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexametasona",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Fortecortin 1 mg comprimidos (AEMPS/CIMA, Espanha, nreg 32224), de 25-08-2023; Ficha técnica Fortecortin 4 mg/ml solución inyectable (AEMPS/CIMA, Espanha, nreg 36225), de 17-02-2026, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "dexametasona",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/32224/FT_32224.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "dexametasona",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Infeções sistémicas não tratadas; vacinas vivas com doses imunossupressoras.",
  "proposto": "Hipersensibilidade. IV: infeções sistémicas sem tratamento anti-infecioso específico. Intra-articular: infeção na articulação ou vizinhança, artrite bacteriana, instabilidade articular, tendência hemorrágica (espontânea ou por anticoagulantes), calcificação periarticular, necrose avascular, rotura de tendão, doença de Charcot. Vacinas vivas com doses imunossupressoras (não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"La inyección intravenosa está contraindicada en caso de infecciones sistémicas a menos que se utilice tratamiento antiinfeccioso específico.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexametasona",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Edema cerebral: 10 mg IV, depois 4 mg cada 6 h.\nMeningite: 10 mg IV cada 6 h durante 4 dias (antes ou com 1.ª dose de antibiótico).\nCOVID-19: 6 mg/dia 10 dias.\nMal de montanha: 8 mg, depois 4 mg cada 6 h.\nMaturação fetal: 6 mg IM cada 12 h × 4.",
  "proposto": "Edema cerebral: 8 mg IV, depois 4 mg cada 6 h IM até remissão (oral: 16–24 mg/dia, até 48 mg, em 3–4 doses, 4–8 dias). Referência habitual 10 mg IV inicial (não consta do RCM; confirmar).\nMeningite bacteriana: 0,15 mg/kg IV (≈10 mg) antes da 1.ª dose de antibiótico, depois 4 vezes/dia nos primeiros dias.\nCOVID-19 grave com oxigénio: 6 mg/dia (oral, ou 7,2 mg de fosfato IV), até 10 dias.\nNáuseas e vómitos por quimioterapia: 10–20 mg antes da quimioterapia, depois 4–8 mg 2–3 vezes/dia durante 1–3 dias (até 6 dias se muito emetogénica).\nAsma aguda grave: 8–20 mg IV, repetir 8 mg cada 4 h.\nMaturação pulmonar fetal: 6 mg IM cada 12 h × 4; mal agudo de montanha: 8 mg, depois 4 mg cada 6 h (não constam do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"inicialmente administrar 8 mg de dexametasona fosfato por vía intravenosa ... 4 mg cada 6 horas\"; \"6 mg vía oral, una vez al día hasta un máximo de 10 días\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexametasona",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Crupe: 0,15–0,6 mg/kg oral/IM dose única (máx. 10–16 mg). Meningite: 0,15 mg/kg cada 6 h.",
  "proposto": "Dose em crianças: 0,08–0,3 mg/kg/dia. Meningite: 0,15 mg/kg cada 6 h. COVID-19 (≥12 anos e ≥40 kg): 6 mg/dia até 10 dias. Crupe: 0,15–0,6 mg/kg em dose única (máx. 10–16 mg) (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"niños es de 0,08-0,3 mg/kg\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexametasona",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Atravessa a placenta (usada para maturação pulmonar fetal).",
  "proposto": "Atravessa a placenta; no 1.º trimestre iniciar só após avaliar benefício-risco; risco de atrofia suprarrenal fetal no fim da gestação e de hipoglicemia neonatal após ciclo pré-natal curto. Usada na maturação pulmonar fetal.",
  "rcm_secao": "4.6",
  "citacao": "\"En el embarazo, especialmente durante el primer trimestre, se deberá iniciar el tratamiento solo después de valorar el balance beneficio-riesgo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexametasona",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada no leite materno; usar na amamentação só se imprescindível; com doses altas, desmamar o lactente.",
  "rcm_secao": "4.6",
  "citacao": "\"Si el tratamiento requiere altas dosis de dexametasona, deberá destetarse al lactante.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fludrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Astonin 0,1 mg comprimidos (AEMPS/CIMA, Espanha, nreg 48921), de 19-06-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "fludrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/48921/FT_48921.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "fludrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Infeções sistémicas não tratadas.",
  "proposto": "Hipersensibilidade; doenças que causem ou predisponham a edema (IC, cirrose hepática, nefrose); hipertensão arterial não controlada; esclerose cerebral avançada; choque hipovolémico; hipotensão por doença orgânica cardíaca; hipocaliemia. Infeções sistémicas não tratadas.",
  "rcm_secao": "4.3",
  "citacao": "\"Cualquier enfermedad que implique o predisponga a edemas ... Hipertensión arterial no controlada ... Hipopotasemia.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "fludrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "0,05–0,2 mg/dia (habitual 0,1 mg).",
  "proposto": "0,1–0,3 mg/dia, em associação com hidrocortisona oral 15–30 mg/m²/dia. Dose habitual 0,1 mg/dia; 0,05 mg/dia usada na prática (não consta do RCM; confirmar). Hipotensão ortostática: off-label (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"se administran de 0,1 – 0,3 mg de fludrocortisona al día\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fludrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "0,05–0,2 mg/dia.",
  "proposto": "Primeiros meses de vida: 0,1–0,3 mg/m²/dia; 2.º ano: metade da dose inicial; 3.º ano: um terço a um quarto da dose inicial. Com 1 comprimido/dia, passar a dias alternados quando a doença melhorar.",
  "rcm_secao": "4.2",
  "citacao": "\"la dosis diaria es de 0,1 – 0,3 mg de fludrocortisona/m² de superficie corporal\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fludrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Manter na insuficiência suprarrenal.",
  "proposto": "Dados clínicos sem evidência clara de aumento de risco teratogénico (fenda palatina em coelhos). Manter na doença de Addison e aumentar progressivamente a dose ao longo da gravidez, vigiando PA e potássio.",
  "rcm_secao": "4.6",
  "citacao": "\"deberá incrementarse de forma progresiva la dosis a medida que avanza el estado de gestación, monitorizando la presión sanguínea y el potasio sérico\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fludrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se passa para o leite humano; decidir pesando o benefício da amamentação e o do tratamento.",
  "rcm_secao": "4.6",
  "citacao": "\"Se desconoce si la fludrocortisona se excreta a la leche materna en humanos.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fludrocortisona",
  "ficheiro": "edicao/g08.json",
  "campo": "intx",
  "atual": "Diuréticos (hipocaliemia); digoxina (toxicidade por hipocaliemia).",
  "proposto": "Saluréticos, glicósidos digitálicos e laxantes (↑ excreção de potássio); inibidores da prostaglandina (↑ efeito hipertensor); antiulcerosos com ácido glicirrízico (↑ efeitos mineralocorticoides); inibidores do CYP3A, incluindo cobicistat (↑ reações adversas; evitar); diuréticos (hipocaliemia).",
  "rcm_secao": "4.5",
  "citacao": "\"Saluréticos, glucósidos digitálicos, laxantes: el uso simultáneo puede producir un incremento de la excreción de potasio.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Tirodril 5 mg comprimidos (AEMPS/CIMA, Espanha, nreg 24700), de 14-10-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/24700/FT_24700.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Hipertiroidismo (doença de Graves, bócio multinodular tóxico); preparação para cirurgia ou iodo radioativo.",
  "proposto": "Hipertiroidismo (adultos e crianças ≥3 anos); crise tirotóxica; preparação para tiroidectomia; preparação antes e depois de iodo radioativo; profilaxia em hipertiroidismo subclínico, adenomas autónomos ou antecedentes de hipertiroidismo quando a exposição a iodo é indispensável (ex.: contraste iodado).",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento de las crisis tirotóxicas (tormenta tiroidea). Preparación para la tiroidectomía ... Tratamiento profiláctico en pacientes con hipertiroidismo subclínico\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Agranulocitose prévia por antitiroideus; colestase grave pré-existente.",
  "proposto": "Hipersensibilidade ao tiamazol; alterações moderadas ou graves do hemograma (neutropenia); colestase pré-existente não causada pelo hipertiroidismo; lesão prévia da medula óssea com tiamazol ou carbimazol; pancreatite aguda prévia com tiamazol ou carbimazol; associação com hormonas tiroideias na gravidez.",
  "rcm_secao": "4.3",
  "citacao": "\"Alteraciones del hemograma moderadas o graves (neutropenia), Colestasis preexistente que no esté causada por hipertiroidismo ... antecedentes de pancreatitis aguda\"",
  "classe": "Erro clínico"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Inicial: 10–40 mg/dia (1 toma ou dividida) conforme gravidade; manutenção 2,5–10 mg/dia durante 12–18 meses (Graves).",
  "proposto": "Hipertiroidismo (≥12 anos e adultos): inicial 15 mg (moderado), 30–40 mg (moderado-grave) ou 60 mg (grave), em doses fracionadas cada 8 h até eutiroidismo; depois reduzir gradualmente para manutenção de 5–15 mg/dia, durante 1–2 anos.\nCrise tirotóxica: 30 mg de carga, depois 30 mg cada 4–6 h (iodo 1 h depois).\nPreparação para tiroidectomia: mesmas doses, 3–4 semanas, com iodo.\nProfilaxia por exposição a iodo: 10–20 mg/dia durante cerca de 10 dias.",
  "rcm_secao": "4.2",
  "citacao": "\"la dosis inicial es de 15 mg en caso de hipertiroidismo moderado, 30-40 mg ... o 60 mg ... dosis de mantenimiento de 5-15 mg diarios\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Sem dados farmacocinéticos na IR; ajuste individual cuidadoso, com a dose mais baixa possível e vigilância apertada.",
  "rcm_secao": "4.2",
  "citacao": "\"se recomienda un cuidadoso ajuste de la dosis individual bajo un control estrecho\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Reduzir dose; vigiar.",
  "proposto": "Depuração plasmática diminuída: usar a dose mais baixa possível, com vigilância apertada.",
  "rcm_secao": "4.2",
  "citacao": "\"la dosis debe ser la más baja posible y se debe controlar estrechamente a los pacientes\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "0,2–0,5 mg/kg/dia.",
  "proposto": "≥3 anos: inicial 0,4 mg/kg/dia em doses divididas cada 8 h; manutenção cerca de metade (0,2 mg/kg/dia). Não recomendado <3 anos.",
  "rcm_secao": "4.2",
  "citacao": "\"la dosis inicial es de 0,4 mg/kg en dosis divididas que se administrarán cada 8 horas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Evitar no 1.º trimestre (preferir propiltiouracilo); 2.º e 3.º trimestres preferível. Compatível com aleitamento.",
  "proposto": "Não é o tratamento de eleição; suspeita de malformações congénitas (sobretudo no 1.º trimestre e doses altas); usar só após avaliação individual rigorosa, à dose mínima eficaz, sem hormonas tiroideias; no último trimestre metade da dose habitual. Mulheres em idade fértil: contraceção eficaz.",
  "rcm_secao": "4.6",
  "citacao": "\"se sospecha que el tiamazol causa malformaciones congénitas ... en particular en el primer trimestre y a dosis altas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Passa para o leite materno (concentrações semelhantes às do soro); amamentação possível apenas com doses baixas, até 10 mg/dia, sem hormonas tiroideias adicionais.",
  "rcm_secao": "4.6",
  "citacao": "\"La lactancia es posible durante el tratamiento con tiamazol; sin embargo, solo se pueden usar dosis bajas de hasta 10 mg diarios\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tiamazol",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Exantema, prurido, artralgias; agranulocitose (0,2–0,5%, sobretudo nos primeiros 3 meses); hepatotoxicidade (colestática); vasculite ANCA; embriopatia (1.º trimestre).",
  "proposto": "Exantema, prurido, artralgias; agranulocitose (0,3–0,6%, sobretudo nas primeiras semanas, mas também meses depois ou após reintrodução); hepatotoxicidade (colestática); vasculite ANCA; embriopatia (1.º trimestre).",
  "rcm_secao": "4.4",
  "citacao": "\"Se han comunicado agranulocitosis entre el 0,3 y el 0,6% de los casos\"",
  "classe": "A confirmar"
 },
 {
  "id": "gliclazida",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Diamicron 30 mg comprimidos de liberación modificada (AEMPS/CIMA, Espanha, nreg 63644), de 27-03-2020, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "gliclazida",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/63644/FT_63644.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "gliclazida",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Diabetes tipo 1; cetoacidose; IR ou IH graves; associação com miconazol sistémico ou gel oral.",
  "proposto": "Hipersensibilidade à gliclazida, outras sulfonilureias ou sulfonamidas; diabetes tipo 1; pré-coma e coma diabético, cetoacidose; IR ou IH graves (usar insulina); miconazol; amamentação.",
  "rcm_secao": "4.3",
  "citacao": "\"Insuficiencia renal o hepática grave ... Tratamiento con miconazol ... Lactancia\"",
  "classe": "Erro clínico"
 },
 {
  "id": "gliclazida",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "LM: 30 mg ao pequeno-almoço; aumentar cada ≥2–4 semanas até 120 mg/dia.",
  "proposto": "LM: 30 mg/dia numa toma ao pequeno-almoço; aumentar para 60, 90 ou 120 mg com intervalos de pelo menos 1 mês (ao fim de 2 semanas se a glicemia não baixar); máximo 120 mg/dia.",
  "rcm_secao": "4.2",
  "citacao": "\"El intervalo entre cada incremento de dosis deberá ser de al menos 1 mes ... La dosis diaria máxima recomendada es de 120 mg.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "gliclazida",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "ClCr 30–59: precaução, iniciar 30 mg; <30: contraindicada.",
  "proposto": "ClCr 30–59: mesma posologia que na função renal normal, com vigilância cuidadosa; <30 (IR grave): contraindicada, usar insulina (o RCM não define o limiar numérico; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"En pacientes con insuficiencia renal leve a moderada se puede utilizar la misma pauta posológica que en pacientes con función renal normal\"",
  "classe": "A confirmar"
 },
 {
  "id": "gliclazida",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Substituir por insulina.",
  "proposto": "Dados limitados (<300 gestações); preferível evitar; a insulina é a primeira escolha; mudar para insulina antes de tentar engravidar ou logo que diagnosticada.",
  "rcm_secao": "4.6",
  "citacao": "\"Como medida de precaución, es preferible evitar el uso de gliclazida durante el embarazo.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "gliclazida",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicada na amamentação (risco de hipoglicemia neonatal).",
  "rcm_secao": "4.6",
  "citacao": "\"el producto está contraindicado en madres dando el pecho\"",
  "classe": "Erro clínico"
 },
 {
  "id": "glimepirida",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Amaryl 2 mg comprimidos (AEMPS/CIMA, Espanha, nreg 61406), de 29-11-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "glimepirida",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/61406/FT_61406.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "glimepirida",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Diabetes tipo 1; cetoacidose; IR ou IH graves.",
  "proposto": "Hipersensibilidade à glimepirida, a outras sulfonilureias ou a sulfonamidas; diabetes tipo 1; coma diabético; cetoacidose; alterações graves da função renal ou hepática (mudar para insulina).",
  "rcm_secao": "4.3",
  "citacao": "\"hipersensibilidad a la glimepirida, otras sulfonilureas o sulfonamidas ... diabetes mellitus tipo 1, coma diabético, cetoacidosis\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "glimepirida",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Substituir por insulina.",
  "proposto": "Dados insuficientes; toxicidade reprodutiva em animais; não usar durante toda a gravidez; passar para insulina logo que possível (ao planear ou detetar gravidez).",
  "rcm_secao": "4.6",
  "citacao": "\"no se debe utilizar glimepirida a lo largo de todo el embarazo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "glimepirida",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se passa para o leite humano (passa no rato); risco de hipoglicemia no lactente; amamentação desaconselhada.",
  "rcm_secao": "4.6",
  "citacao": "\"se desaconseja la lactancia materna durante el tratamiento con glimepirida\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "glucagom",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica GlucaGen HypoKit 1 mg (AEMPS/CIMA, Espanha, nreg 59327), de 13-12-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "glucagom",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59327/FT_59327.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "glucagom",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Feocromocitoma; insulinoma (relativo).",
  "proposto": "Hipersensibilidade; feocromocitoma; insulinoma (relativo; não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad al principio activo ... Feocromocitoma.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "glucagom",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Hipoglicemia: 1 mg IM/SC/IV (nasal 3 mg); repetir após 15 min se necessário.\nIntoxicação por bloqueador beta (off-label): 3–10 mg IV, depois 1–5 mg/h.",
  "proposto": "Hipoglicemia grave: 1 mg SC ou IM; resposta habitual em 10 min; se não responder, glicose IV; após resposta dar hidratos de carbono por via oral (nasal 3 mg: RCM Baqsimi não consultado).\nDiagnóstico (inibição da motilidade GI): estômago, duodeno e delgado 0,2–0,5 mg IV ou 1 mg IM; cólon 0,5–0,75 mg IV ou 1–2 mg IM.\nIntoxicação por bloqueador beta (off-label): 3–10 mg IV, depois 1–5 mg/h (não consta do RCM; o RCM não recomenda perfusão IV por instabilidade em solução; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"administrar 1 mg mediante inyección subcutánea o intramuscular\"; \"Si el paciente no responde en 10 minutos, se le debe administrar glucosa por vía intravenosa.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "glucagom",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "<25 kg ou <6–8 anos: 0,5 mg; nasal ≥4 anos: 3 mg.",
  "proposto": "Hipoglicemia grave: 0,5 mg (<25 kg ou <6–8 anos) ou 1 mg (>25 kg ou >6–8 anos). Inibição da motilidade GI: segurança e eficácia não estabelecidas. Nasal ≥4 anos: 3 mg (RCM Baqsimi não consultado).",
  "rcm_secao": "4.2",
  "citacao": "\"0,5 mg (niños con menos de 25 kg o menores de 6–8 años) o 1 mg (niños con más de 25 kg\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "glucagom",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Não atravessa a placenta humana; pode ser usado na gravidez.",
  "rcm_secao": "4.6",
  "citacao": "\"GlucaGen se puede utilizar durante el embarazo.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "glucagom",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Pode ser usado na amamentação (degradado no tubo digestivo, sem efeito metabólico no lactente).",
  "rcm_secao": "4.6",
  "citacao": "\"GlucaGen se puede utilizar durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "glucagom",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Pode ser usado na IR (sem ajuste).",
  "rcm_secao": "4.2",
  "citacao": "\"GlucaGen se puede utilizar en pacientes con insuficiencia renal y hepática.\"",
  "classe": "Formato"
 },
 {
  "id": "desmopressina",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Wetirin 0,1 mg comprimidos (AEMPS/CIMA, Espanha, nreg 65911), de 12-11-2026; Ficha técnica Minurin Flas 120 microgramos (AEMPS/CIMA, Espanha, nreg 68268), de 27-11-2026; Ficha técnica Minurin 4 microgramos/ml solución inyectable (AEMPS/CIMA, Espanha, nreg 61413), de 23-09-2026; Ficha técnica Nictur 360 microgramos/ml solución oral (AEMPS/CIMA, Espanha, nreg 78876), de 04-11-2024, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "desmopressina",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/65911/FT_65911.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "desmopressina",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Polidipsia habitual ou psicogénica; IC; hiponatremia; SIADH; ClCr <50 (noctúria); von Willebrand tipo 2B.",
  "proposto": "Hipersensibilidade; polidipsia habitual ou psicogénica (>40 mL/kg/24 h); insuficiência cardíaca conhecida ou suspeita e situações que requeiram diuréticos; hiponatremia conhecida (ou predisposição); SIADH; ClCr <50 mL/min (formas orais/sublinguais); HTA não controlada (solução oral); angina de peito instável (injetável); doença de von Willebrand tipo 2B (hemostase).",
  "rcm_secao": "4.3",
  "citacao": "\"Insuficiencia renal moderada y severa (aclaramiento de creatinina inferior a 50 ml/min)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "desmopressina",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Contraindicada em IR moderada/grave (noctúria); precaução nas outras indicações.",
  "proposto": "ClCr <50: contraindicada nas formas orais/sublinguais (diabetes insípida, enurese e noctúria); injetável: sem contraindicação renal no RCM consultado (confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Minurin Flas está contraindicada insuficiencia renal moderada o grave\"; \"Insuficiencia renal moderada y severa (aclaramiento de creatinina inferior a 50 ml/min)\"",
  "classe": "Erro clínico"
 },
 {
  "id": "desmopressina",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Diabetes insípida: oral 0,1–0,2 mg 2–3×/dia; nasal 10–20 µg 1–2×/dia.\nEnurese: 0,2–0,4 mg (ou 120–240 µg liofilizado) ao deitar.\nHemostase: 0,3 µg/kg IV em 15–30 min.",
  "proposto": "Diabetes insípida central: oral inicial 0,1 mg 3×/dia (total 0,2–1,2 mg/dia; manutenção 0,1–0,2 mg 3×/dia); sublingual 60 µg 3×/dia (total 120–720 µg/dia); IV 1–4 µg 1–2×/dia; nasal 10–20 µg 1–2×/dia (não verificado; confirmar).\nEnurese: 0,2 mg (até 0,4 mg) ao deitar; liofilizado sublingual 120 µg (até 240 µg) ao deitar; duração máxima 3 meses, com pausa de ≥1 semana para reavaliar.\nHemostase (hemofilia A, von Willebrand tipo I): 0,3 µg/kg IV em perfusão lenta de 15–30 min (em 50–100 mL de soro fisiológico), repetível 1–2× cada 6–12 h.",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis recomendada inicial es de 0,1 mg tres veces al día\"; \"0,3 microgramos/kg ... durante 15 a 30 minutos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "desmopressina",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Utilizável na diabetes insípida.",
  "proposto": "Dados limitados sem efeitos adversos na gravidez; usar com precaução.",
  "rcm_secao": "4.6",
  "citacao": "\"Se deberán tomar precauciones cuando se prescriba a mujeres embarazadas.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ocitocina",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Syntocinon 10 UI/ml (AEMPS/CIMA, Espanha, nreg 39393), de 20-07-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "ocitocina",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/39393/FT_39393.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "ocitocina",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Hipertonia uterina; sofrimento fetal; desproporção cefalopélvica; apresentação anómala; situações em que o parto vaginal é contraindicado.",
  "proposto": "Hipersensibilidade; contrações uterinas hipertónicas; perigo para o feto se o parto não for iminente; qualquer situação em que o parto vaginal esteja contraindicado (desproporção cefalopélvica significativa, apresentação anómala, placenta prévia e vasa prévia, descolamento da placenta, prolapso do cordão, distensão ou risco de rutura uterina como em gravidez múltipla ou polihidrâmnios, parto múltiplo, cicatriz uterina de cirurgia major incluindo cesariana clássica); associação com prostaglandinas ou outros estimulantes uterinos (respeitar intervalo >6 h).",
  "rcm_secao": "4.3",
  "citacao": "\"Contracciones uterinas hipertónicas ... Placenta previa y vasa previa ... cicatriz uterina resultante de cirugía mayor\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ocitocina",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "HPP prevenção: 10 UI IM ou 5 UI IV lento.\nHPP tratamento: 5 UI IV lento, depois perfusão 20–40 UI em 500 mL.\nIndução: perfusão 1–4 mUI/min, aumentar conforme protocolo (máx. 20–32 mUI/min).",
  "proposto": "Indução ou estimulação do parto: perfusão IV (10 UI em 1000 mL = 10 mUI/mL), inicial 1–4 mUI/min, aumentos de 1–2 mUI/min com intervalos ≥20 min; máximo recomendado 20 mUI/min (em raros casos mais, com solução mais concentrada, ex.: 10 UI em 500 mL).\nHPP prevenção: 5 UI IV em infusão lenta (>5 min) ou 5–10 UI IM após a expulsão da placenta.\nHPP tratamento: 5 UI IV em infusão (>5 min) ou 5–10 UI IM, seguidas de perfusão de 5–20 UI em 500 mL de diluente com eletrólitos, ao ritmo necessário para controlar a atonia.",
  "rcm_secao": "4.2",
  "citacao": "\"la velocidad máxima recomendada de 20 miliUI/minuto\"; \"5 UI mediante infusión intravenosa ... o de 5 a 10 UI por vía intramuscular\"; \"5-20 UI de oxitocina en 500 ml\"",
  "classe": "Erro clínico"
 },
 {
  "id": "ocitocina",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Uso hospitalar com monitorização. Na prevenção da HPP, bólus IV lento.",
  "proposto": "Uso hospitalar com monitorização. Nunca em bólus IV (hipotensão aguda, rubor e taquicardia reflexa): usar infusão. Precaução em isquemia miocárdica, cardiopatia, síndrome de QT longo e com fármacos que prolonguem o QT.",
  "rcm_secao": "4.4",
  "citacao": "\"Syntocinon no debe administrarse mediante inyección intravenosa en bolo\"; \"precaución a pacientes con síndrome de QT largo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ocitocina",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Sem estudos na insuficiência renal.",
  "rcm_secao": "4.2",
  "citacao": "\"No se han realizado estudios en pacientes con insuficiencia renal.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ocitocina",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Sem ajuste.",
  "proposto": "Sem estudos na insuficiência hepática.",
  "rcm_secao": "4.2",
  "citacao": "\"No se han realizado estudios en pacientes con insuficiencia hepática.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ocitocina",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada em pequenas quantidades no leite; improvável que cause efeitos no recém-nascido (inativada no tubo digestivo).",
  "rcm_secao": "4.6",
  "citacao": "\"no es probable que cause efectos nocivos en el recién nacido\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "terlipressina",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Glypressin 1 mg solución inyectable (AEMPS/CIMA, Espanha, nreg 72359), de 08-07-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "terlipressina",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/72359/FT_72359.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "terlipressina",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Choque sético com débito cardíaco baixo; gravidez.",
  "proposto": "Hipersensibilidade; gravidez; choque sético com débito cardíaco baixo (4.4: não administrar).",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad a la terlipresina ... Embarazo.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "terlipressina",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Varizes: 2 mg IV cada 4 h (1 mg se <50 kg) até controlo, depois 1 mg cada 4 h, durante 2–5 dias.\nSíndrome hepatorrenal: 0,5–1 mg cada 4–6 h (ou perfusão 2 mg/24 h), aumentar até 12 mg/24 h, com albumina.",
  "proposto": "Varizes esofagogástricas: bólus IV cada 4 h conforme o peso (<50 kg 1 mg; 50–70 kg 1,5 mg; >70 kg 2 mg); continuar até controlo da hemorragia ou no máximo 48 h; as doses seguintes podem baixar para 1 mg cada 4 h se surgirem reações adversas.\nSíndrome hepatorrenal tipo 1: 1 mg cada 4–6 h; aumentar até máximo 12 mg/dia (2 mg cada 4–6 h) se a creatinina não baixar ≥25% ao fim de 2 dias; suspender se creatinina <133 µmol/L (<1,5 mg/dL) ou ao fim de 14 dias sem resposta; alternativa: perfusão contínua de 2 mg/24 h até 12 mg/24 h, com albumina (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"Peso inferior a 50 kg 1 mg ... Peso superior a 70 Kg 2 mg\"; \"durante un período máximo de 48 horas\"; \"hasta un máximo de 12 mg diarios\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "terlipressina",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Doença coronária, arritmias, doença vascular periférica, asma. Na síndrome hepatorrenal: evitar se creatinina ≥5 mg/dL, ACLF grau 3 ou hipoxemia; vigiar sobrecarga de volume com a albumina.",
  "proposto": "Injeção exclusivamente IV (necrose local por extravasão); isquemia e necrose cutânea (maior risco em diabetes ou obesidade); grande precaução em HTA, arritmias, doença cerebrovascular, coronária ou periférica, IC, IR crónica, asma ou insuficiência respiratória e idade >70 anos; vigiar PA, FC, saturação de O2, Na e K e balanço hídrico. Na síndrome hepatorrenal: evitar se creatinina ≥5 mg/dL, ACLF grau 3 ou hipoxemia; vigiar sobrecarga de volume com a albumina (não consta do RCM; confirmar).",
  "rcm_secao": "4.4",
  "citacao": "\"terlipresina debe ser utilizada con gran precaución en pacientes con hipertensión, arritmias, enfermedad vascular cerebral, coronaria o periférica\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "terlipressina",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem dados sobre a passagem para o leite; não se pode excluir risco para o lactente; decidir pesando benefício da amamentação e do tratamento.",
  "rcm_secao": "4.6",
  "citacao": "\"No se puede descartar riesgo para el lactante.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-humana",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Actrapid (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "insulina-humana",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/actrapid-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "insulina-humana",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Hipoglicemia.",
  "proposto": "Hipersensibilidade à insulina humana ou aos excipientes; hipoglicemia (não consta do RCM; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidade à substância ativa ou a qualquer um dos excipientes mencionados na secção 6.1.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-humana",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Cetoacidose: 0,1 U/kg/h IV (sem bólus ou com bólus 0,1 U/kg), ajustar conforme protocolo; adicionar glicose quando glicemia <250 mg/dL; potássio adequado antes de iniciar (K⁺ ≥3,3).\nHipercaliemia: 10 U IV com 25 g de glicose (50 mL de glicose 50%).",
  "proposto": "Diabetes: dose individual, geralmente 0,3–1,0 U/kg/dia, SC (abdómen, coxa, região glútea ou deltoide), com refeição completa ou ligeira nos 30 min seguintes; pode ser associada a insulina intermédia ou lenta. Não usar em bombas de perfusão SC. IV só por profissionais de saúde (frasco para injetáveis), com monitorização da glicemia.\nCetoacidose (não consta do RCM; confirmar): 0,1 U/kg/h IV (sem bólus ou com bólus 0,1 U/kg), ajustar conforme protocolo; adicionar glicose quando glicemia <250 mg/dL; potássio adequado antes de iniciar (K⁺ ≥3,3).\nHipercaliemia (não consta do RCM; confirmar): 10 U IV com 25 g de glicose (50 mL de glicose 50%).",
  "rcm_secao": "4.2",
  "citacao": "\"As necessidades individuais de insulina situam-se, geralmente, entre 0,3 e 1,0 unidades internacionais/kg/dia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-humana",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Necessidades diminuem.",
  "proposto": "Pode reduzir as necessidades de insulina; intensificar a monitorização da glicemia e ajustar a dose individualmente.",
  "rcm_secao": "4.2",
  "citacao": "\"O compromisso renal ou hepático pode reduzir as necessidades de insulina do doente.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-humana",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Necessidades podem diminuir.",
  "proposto": "Pode reduzir as necessidades de insulina; intensificar a monitorização da glicemia e ajustar a dose individualmente.",
  "rcm_secao": "4.2",
  "citacao": "\"O compromisso renal ou hepático pode reduzir as necessidades de insulina do doente.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-humana",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Cetoacidose: 0,05–0,1 U/kg/h.",
  "proposto": "Pode ser usada em crianças e adolescentes, com dose individual. Cetoacidose: 0,05–0,1 U/kg/h (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"Actrapid pode ser utilizado em crianças e adolescentes.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-humana",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Sem restrições (a insulina não atravessa a placenta); intensificar o controlo da glicemia; necessidades geralmente ↓ no 1.º trimestre e ↑ no 2.º e 3.º; após o parto voltam rapidamente aos valores pré-gravidez.",
  "rcm_secao": "4.6",
  "citacao": "\"Não existem restrições no tratamento da diabetes com insulina durante a gravidez\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-humana",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem restrições; sem risco para o lactente; a dose pode ter de ser ajustada.",
  "rcm_secao": "4.6",
  "citacao": "\"Não há restrições para o tratamento com Actrapid durante a amamentação.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-isofanica",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Insulatard (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "insulina-isofanica",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/insulatard-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "insulina-isofanica",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Hipoglicemia.",
  "proposto": "Hipersensibilidade à insulina humana ou aos excipientes; hipoglicemia (não consta do RCM; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidade à substância ativa ou a qualquer um dos excipientes mencionados na secção 6.1.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-isofanica",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Homogeneizar antes de injetar (rolar 10 vezes). Pico às 4–8 h.",
  "proposto": "Homogeneizar antes de injetar (rolar 10 vezes). Pico às 4–8 h. Nunca por via IV; não usar em bombas de perfusão de insulina; alternar locais de injeção (lipodistrofia, amiloidose cutânea); coxa: absorção mais lenta e menos variável.",
  "rcm_secao": "4.2",
  "citacao": "\"As suspensões de insulina nunca devem ser administradas por via intravenosa.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-isofanica",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "DM2: 10 U (ou 0,1–0,2 U/kg) ao deitar, titular.\nHiperglicemia por corticoide: 0,1–0,4 U/kg de manhã com a prednisolona, conforme dose do corticoide.",
  "proposto": "Diabetes: dose individual, geralmente 0,3–1,0 U/kg/dia, SC, em 1 ou mais injeções diárias; isolada ou misturada com insulina de ação rápida; na terapêutica intensiva como insulina basal (à noite e/ou de manhã).\nDM2 (não consta do RCM; confirmar): 10 U (ou 0,1–0,2 U/kg) ao deitar, titular.\nHiperglicemia por corticoide (não consta do RCM; confirmar): 0,1–0,4 U/kg de manhã com a prednisolona, conforme dose do corticoide.",
  "rcm_secao": "4.2",
  "citacao": "\"As necessidades individuais de insulina situam-se, geralmente, entre 0,3 e 1,0 unidades internacionais/kg/dia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-isofanica",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Necessidades diminuem.",
  "proposto": "Pode reduzir as necessidades de insulina; intensificar a monitorização da glicemia e ajustar a dose individualmente.",
  "rcm_secao": "4.2",
  "citacao": "\"O compromisso renal ou hepático pode reduzir as necessidades de insulina do doente.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-isofanica",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Necessidades podem diminuir.",
  "proposto": "Pode reduzir as necessidades de insulina; intensificar a monitorização da glicemia e ajustar a dose individualmente.",
  "rcm_secao": "4.2",
  "citacao": "\"O compromisso renal ou hepático pode reduzir as necessidades de insulina do doente.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-isofanica",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Individualizada.",
  "proposto": "Pode ser usada em crianças e adolescentes, com dose individual.",
  "rcm_secao": "4.2",
  "citacao": "\"Insulatard pode ser utilizado em crianças e adolescentes.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-isofanica",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Utilizável (insulina de referência na gravidez).",
  "proposto": "Sem restrições (a insulina não atravessa a placenta); intensificar o controlo da glicemia; necessidades geralmente ↓ no 1.º trimestre e ↑ no 2.º e 3.º; após o parto voltam rapidamente aos valores pré-gravidez.",
  "rcm_secao": "4.6",
  "citacao": "\"Não existem restrições no tratamento da diabetes com insulina durante a gravidez\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-isofanica",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem restrições; sem risco para o lactente; a dose pode ter de ser ajustada.",
  "rcm_secao": "4.6",
  "citacao": "\"Não há restrições para o tratamento com Insulatard durante a amamentação.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cabergolina",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Dostinex 0,5 mg comprimidos (AEMPS/CIMA, Espanha, nreg 60867), de 18-02-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "cabergolina",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/60867/FT_60867.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "cabergolina",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Valvulopatia; antecedentes de fibrose pulmonar, pericárdica ou retroperitoneal; pré-eclâmpsia ou HTA pós-parto (inibição da lactação).",
  "proposto": "Hipersensibilidade; antecedentes de perturbações fibróticas pulmonares, pericárdicas ou retroperitoneais; valvulopatia cardíaca documentada por ecocardiograma (tratamento prolongado); IH grave; toxemia da gravidez (pré-eclâmpsia) e HTA pós-parto; associação com antipsicóticos; antecedentes de psicose puerperal.",
  "rcm_secao": "4.3",
  "citacao": "\"contraindicado en pacientes con insuficiencia hepática grave y con toxemia en embarazo. Está contraindicada la administración concomitantemente de Dostinex con medicación antipsicótica ... historia de psicosis puerperal\"",
  "classe": "Erro clínico"
 },
 {
  "id": "cabergolina",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Hiperprolactinemia: 0,25 mg 2×/semana (ou 0,5 mg/semana), aumentar até 1 mg 2×/semana.\nInibição da lactação: 1 mg dose única no 1.º dia pós-parto; supressão estabelecida: 0,25 mg cada 12 h durante 2 dias.",
  "proposto": "Inibição da lactação: 1 mg em dose única no 1.º dia pós-parto; supressão de lactação estabelecida: 0,25 mg cada 12 h durante 2 dias (total 1 mg). Tomar com alimentos.\nHiperprolactinemia: inicial 0,5 mg/semana em 1–2 tomas; aumentar 0,5 mg/semana em intervalos mensais; dose habitual 1 mg/semana (0,25–2 mg/semana; usados até 4,5 mg/semana); dividir a dose semanal se >1 mg.",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis inicial recomendada de cabergolina es de 0,5 mg por semana ... La dosis terapéutica habitual es de 1 mg por semana, pudiendo oscilar entre 0,25 mg y 2 mg por semana.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cabergolina",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Reduzir dose em IH grave.",
  "proposto": "IH não grave: sem ajuste. IH grave (Child-Pugh C): contraindicada (4.3); em tratamento prolongado considerar doses mais baixas e vigiar provas hepáticas (4.4; a confirmar no RCM português).",
  "rcm_secao": "4.4",
  "citacao": "\"En las pacientes con insuficiencia hepática grave que reciben tratamiento prolongado ... debe plantearse la administración de dosis más bajas.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "cabergolina",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Não recomendada.",
  "proposto": "Segurança e eficácia não estabelecidas em <16 anos.",
  "rcm_secao": "4.2",
  "citacao": "\"No se ha establecido la seguridad y eficacia de la cabergolina en niños menores de 16 años.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cabergolina",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Suspender ao confirmar gravidez (prolactinoma: avaliação especializada).",
  "proposto": "Usar na gravidez só se o benefício superar o risco; suspender logo que a gravidez seja confirmada (limitar exposição fetal); prolactinoma: avaliação especializada (não consta do RCM; confirmar).",
  "rcm_secao": "4.6",
  "citacao": "\"La cabergolina sólo debe utilizarse durante el embarazo si el beneficio supera los posibles riesgos.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cabergolina",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Inibe a lactação; não administrar a mulheres com hiperprolactinemia que queiram amamentar; sem dados de excreção no leite humano.",
  "rcm_secao": "4.6",
  "citacao": "\"La cabergolina no se deberá administrar a las madres con trastornos hiperprolactinémicos que deseen dar el pecho\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "octreotido",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Sandostatin 100 microgramos/ml (AEMPS/CIMA, Espanha, nreg 59559), de 19-01-2024; Ficha técnica Sandostatin LAR 20 mg (AEMPS/CIMA, Espanha, nreg 62140), de 19-01-2024, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "octreotido",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59559/FT_59559.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "octreotido",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Acromegalia; tumores neuroendócrinos (sintomas); off-label: hemorragia por varizes esofágicas, fístulas pancreáticas, diarreia refratária, intoxicação por sulfonilureias.",
  "proposto": "Acromegalia; alívio de sintomas de tumores endócrinos gastroenteropancreáticos funcionais (ex.: síndrome carcinoide); LAR: tumores neuroendócrinos avançados do intestino médio; prevenção de complicações após cirurgia pancreática; hemorragia por varizes gastroesofágicas em cirróticos (com tratamento específico, ex.: escleroterapia); adenomas hipofisários secretores de TSH. Fístulas pancreáticas, diarreia refratária e intoxicação por sulfonilureias: off-label (não constam do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento de urgencia para detener la hemorragia y proteger de una hemorragia recurrente debida a varices gastro-esofágicas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "octreotido",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Varizes (off-label): 50 µg IV bólus, depois 50 µg/h durante 2–5 dias.\nIntoxicação por sulfonilureia: 50–100 µg SC cada 6–8 h.\nTumores neuroendócrinos: 50–100 µg SC 2–3×/dia ou LAR 20–30 mg IM mensal.",
  "proposto": "Acromegalia: 0,05–0,1 mg SC cada 8–12 h; dose ótima habitual 0,3 mg/dia; máximo 1,5 mg/dia. LAR: 20 mg IM cada 4 semanas durante 3 meses, depois ajustar (10, 30 ou 40 mg cada 4 semanas).\nTumores GEP: 0,05 mg SC 1–2×/dia, podendo aumentar até 0,1–0,2 mg 3×/dia.\nPós-cirurgia pancreática: 0,1 mg SC 3×/dia durante 7 dias, começando ≥1 h antes da laparotomia.\nVarizes: 25 µg/h em perfusão IV contínua durante 5 dias (até 50 µg/h tolerado; não exceder 50 µg/h; evitar bólus de 50 µg seguido de 50 µg/h, risco de bloqueio AV).\nIntoxicação por sulfonilureia (off-label): 50–100 µg SC cada 6–8 h (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"Varices gastro-esofágicas sangrantes 25 microgramos/hora durante 5 días\"; \"La dosis máxima de 50 microgramos/hora no deberá superarse\"",
  "classe": "Erro clínico"
 },
 {
  "id": "octreotido",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Sem ajuste (LAR: precaução em diálise).",
  "proposto": "Sem ajuste (a IR não afeta a exposição total; também para LAR). Precaução em diálise (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"La insuficiencia renal no afectó la exposición total (AUC) de octreotida\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "octreotido",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Dados limitados (<300 gestações) sem relação causal com malformações; preferível evitar a utilização durante a gravidez; contraceção em mulheres com acromegalia.",
  "rcm_secao": "4.6",
  "citacao": "\"Como medida de precaución, es preferible evitar el uso de Sandostatin durante el embarazo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "octreotido",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se passa para o leite humano (passa no animal); a doente não deve amamentar durante o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "\"Las pacientes no deben amamantar durante el tratamiento con Sandostatin.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "testosterona",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Testogel 50 mg gel (AEMPS/CIMA, Espanha, nreg 65016), de 16-04-2025; Ficha técnica Reandron 1000 mg/4 ml (AEMPS/CIMA, Espanha, nreg 66470), de 29-01-2026, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "testosterona",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/65016/FT_65016.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "testosterona",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Carcinoma da próstata ou mama masculina; hipercalcemia associada a neoplasia; tumores hepáticos.",
  "proposto": "Hipersensibilidade; carcinoma da próstata (androgénio-dependente) ou da mama no homem, suspeito ou confirmado; tumores hepáticos atuais ou antecedentes (undecanoato IM); uso em mulheres. Hipercalcemia associada a neoplasia: precaução (4.4 do gel; não consta como contraindicação no RCM consultado).",
  "rcm_secao": "4.3",
  "citacao": "\"Sospecha o confirmación de cáncer de próstata o de carcinoma de mama.\"; \"que hayan tenido o que tengan tumores hepáticos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "testosterona",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Gel: 40–60 mg/dia aplicado na pele (ajustar por níveis).\nUndecanoato: 1000 mg IM, 2.ª dose após 6 semanas, depois cada 10–14 semanas.",
  "proposto": "Gel (Testogel): 50 mg/dia (5 g) uma vez por dia, de manhã; ajustar por passos de 25 mg conforme a testosterona sérica (determinar a partir do 3.º dia; uma semana é razoável), sem exceder 100 mg/dia (10 g). Outros géis (Tostran, 2%): 40–60 mg/dia (não consta do RCM consultado; confirmar).\nUndecanoato (Reandron/Nebido): 1000 mg IM; 2.ª injeção após 6 semanas (o intervalo inicial pode reduzir-se até 6 semanas), depois cada 10–14 semanas; testosterona sérica antes de cada dose.",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis recomendada es de 5 g de gel (es decir, 50 mg de testosterona) ... sin sobrepasar los 10 g de gel al día\"; \"1000 mg ... cada 10 a 14 semanas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "testosterona",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Puberdade atrasada: uso especializado.",
  "proposto": "Segurança e eficácia não estabelecidas em <18 anos. Puberdade atrasada: uso especializado (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"No se ha establecido la seguridad y eficacia de este medicamento en varones menores de 18 años.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "testosterona",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Contraindicada.",
  "proposto": "Contraindicada em mulheres; mulheres grávidas devem evitar o contacto com o gel (efeitos virilizantes no feto); lavar com água e sabão em caso de contacto.",
  "rcm_secao": "4.6",
  "citacao": "\"Las mujeres embarazadas deben evitar el contacto este medicamento ... efectos adversos virilizantes sobre el feto\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "testosterona",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não indicada em mulheres a amamentar.",
  "rcm_secao": "4.6",
  "citacao": "\"Este medicamento no está indicado en mujeres que estén en periodo de lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "etinilestradiol-levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Microgynon 0,15 mg/0,03 mg (AEMPS/CIMA, Espanha, nreg 52612), de 09-12-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "etinilestradiol-levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/52612/FT_52612.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "etinilestradiol-levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Contraceção hormonal oral.",
  "proposto": "Contraceção hormonal oral; dismenorreia; endometriose; crises ovulatórias; anexite; repouso ovárico (indicações do RCM Microgynon consultado; confirmar no RCM do produto português).",
  "rcm_secao": "4.1",
  "citacao": "\"Anticoncepción. Dismenorreas. Endometriosis. Crisis ovulatorias. Anexitis. Reposo ovárico.\"",
  "classe": "A confirmar"
 },
 {
  "id": "etinilestradiol-levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Antecedentes ou risco elevado de TEV ou tromboembolismo arterial; enxaqueca com aura; fumadoras ≥35 anos; cancro da mama; doença hepática grave ou tumores hepáticos; HTA não controlada; diabetes com complicações vasculares; pós-parto <21 dias; LES com anticorpos antifosfolipídicos.",
  "proposto": "TEV atual ou antecedentes, predisposição trombofílica, cirurgia major com imobilização prolongada, múltiplos fatores de risco de TEV; tromboembolismo arterial atual ou antecedentes ou pródromos, AVC/AIT, hiper-homocisteinemia ou anticorpos antifosfolípidos, enxaqueca com sintomas neurológicos focais, múltiplos fatores de risco arterial; hepatopatia grave enquanto as provas hepáticas não normalizarem; tumores hepáticos atuais ou antecedentes; tumores malignos dependentes de esteroides sexuais; hemorragia vaginal não diagnosticada; gravidez; hipersensibilidade; ombitasvir/paritaprevir/ritonavir e dasabuvir, glecaprevir/pibrentasvir, sofosbuvir/velpatasvir/voxilaprevir. Fumadoras ≥35 anos, HTA não controlada, diabetes com complicações vasculares, pós-parto <21 dias, LES com anticorpos antifosfolípidos: critérios OMS (não constam como lista do RCM consultado; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Hepatopatía grave, siempre que los parámetros de función hepática no se hayan normalizado ... Hemorragia vaginal no diagnosticada ... glecaprevir/pibrentasvir\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "etinilestradiol-levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Contraindicado; evitar no aleitamento nas primeiras 6 semanas.",
  "proposto": "Não indicado na gravidez: suspender imediatamente se grávida; estudos epidemiológicos sem aumento de defeitos congénitos nem teratogenicidade com toma inadvertida. Risco de TEV aumentado no pós-parto. Amamentação: AOC podem reduzir a quantidade de leite e passam para o leite em pequenas quantidades; geralmente não recomendados até ao fim da amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"Microgynon no está indicado durante el embarazo\"; \"generalmente no se debe recomendar el uso de AOC hasta finalizar el periodo de lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "etinilestradiol-levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Podem reduzir a quantidade e modificar a composição do leite; passam pequenas quantidades de esteroides; geralmente não recomendados até ao fim da amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"generalmente no se debe recomendar el uso de AOC hasta finalizar el periodo de lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "desogestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Cerazet 75 microgramos (AEMPS/CIMA, Espanha, nreg 62285), de 18-11-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "desogestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/62285/FT_62285.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "desogestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "TEV ativo; tumores dependentes de progestagénios; doença hepática grave; hemorragia vaginal não diagnosticada.",
  "proposto": "Perturbação tromboembólica venosa ativa; doença hepática grave atual ou antecedentes enquanto as provas hepáticas não normalizarem; neoplasias malignas dependentes de esteroides sexuais (suspeitas ou confirmadas); hemorragia vaginal não diagnosticada; meningioma ou antecedentes de meningioma; hipersensibilidade.",
  "rcm_secao": "4.3",
  "citacao": "\"Meningioma o antecedentes de meningioma\"",
  "classe": "Erro clínico"
 },
 {
  "id": "desogestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Após a menarca.",
  "proposto": "Segurança e eficácia não estabelecidas em adolescentes <18 anos; só indicado após a menarca (confirmar no RCM português).",
  "rcm_secao": "4.2",
  "citacao": "\"No se ha establecido la seguridad y eficacia de Cerazet en adolescentes menores de 18 años.\"",
  "classe": "A confirmar"
 },
 {
  "id": "desogestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Sem estudos clínicos na insuficiência renal.",
  "rcm_secao": "4.2",
  "citacao": "\"No se han realizado estudios clínicos en pacientes con insuficiencia renal.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "desogestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Compatível com aleitamento.",
  "proposto": "Não indicado na gravidez; suspender se ocorrer gravidez (sem aumento de risco de defeitos congénitos nos dados disponíveis).",
  "rcm_secao": "4.6",
  "citacao": "\"Cerazet no está indicado durante el embarazo.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "desogestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Pode ser usado na amamentação (não parece influenciar a produção nem a composição do leite; raras notificações de diminuição da produção; passam pequenas quantidades de etonogestrel).",
  "rcm_secao": "4.6",
  "citacao": "\"Cerazet puede utilizarse durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Norlevo 1,5 mg comprimido (AEMPS/CIMA, Espanha, nreg 67770), de 09-09-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/67770/FT_67770.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Gravidez estabelecida (não é abortivo).",
  "proposto": "Hipersensibilidade ao levonorgestrel ou aos excipientes. Gravidez não é contraindicação (não interrompe a gravidez); não recomendado se risco de gravidez ectópica (antecedentes de salpingite ou de gravidez ectópica).",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad al principio activo o a cualquiera de los excipientes\"; \"NorLevo no interrumpirá el embarazo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "1,5 mg dose única o mais cedo possível (até 72 h).",
  "proposto": "1,5 mg em dose única, o mais cedo possível (de preferência nas primeiras 12 h e no máximo 72 h após a relação desprotegida), em qualquer fase do ciclo. Se vómitos nas 3 h seguintes, repetir a toma. Se indutores enzimáticos nas últimas 4 semanas: preferir DIU de cobre ou dose dupla (3 mg).",
  "rcm_secao": "4.2",
  "citacao": "\"preferiblemente dentro de las primeras 12 horas y no más tarde de las primeras 72 horas\"; \"tomen una dosis doble de levonorgestrel\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Precaução em IH grave.",
  "proposto": "Não recomendado em insuficiência hepática grave (RCM consultado; confirmar o texto completo em 4.4).",
  "rcm_secao": "4.4",
  "citacao": "\"Este medicamento no está recomendado en mujeres con insuficiencia hepática\"",
  "classe": "A confirmar"
 },
 {
  "id": "levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Utilizável em adolescentes.",
  "proposto": "Eficácia em adolescentes (<18 anos) comparável à de adultos; sem ajuste de dose; sem uso relevante em pré-púberes.",
  "rcm_secao": "4.2",
  "citacao": "\"No es necesario ajuste de dosis para las adolescentes.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levonorgestrel",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Passa para o leite materno; reduzir a exposição do lactente evitando amamentar pelo menos 8 h após a toma e desprezando o leite extraído nesse período.",
  "rcm_secao": "4.6",
  "citacao": "\"evita la lactancia al menos durante las siguientes 8 horas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "progesterona",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Progeffik 200 mg cápsulas blandas (AEMPS/CIMA, Espanha, nreg 64560), de 09-05-2019, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "progesterona",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/64560/FT_64560.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "progesterona",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Hemorragia vaginal não diagnosticada; cancro da mama; TEV ativo; doença hepática grave; porfíria.",
  "proposto": "Hipersensibilidade; alergia a amendoim ou soja (contém óleo de amendoim); hemorragia vaginal não diagnosticada. Via oral: alterações da função hepática; antecedentes de perturbações tromboembólicas. Cancro da mama, TEV ativo e porfíria: não constam do RCM consultado (confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Este medicamento contiene aceite de cacahuete. No debe utilizarse en caso de alergia al cacahuete o a la soja.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "progesterona",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "TH da menopausa: 200 mg ao deitar 12 dias/ciclo, ou 100 mg/dia contínuo.\nColo curto: 200 mg vaginal ao deitar das 16 às 36 semanas.\nFase lútea: 200 mg vaginal 3×/dia ou gel 90 mg/dia.",
  "proposto": "TH da menopausa (mulheres com útero, com estrogénio): 200 mg/dia durante as 2 últimas semanas de cada sequência mensal de estrogénio, seguida de pausa de 1 semana; alternativa 100 mg ao deitar durante todo o tratamento estrogénico (21–25 dias/mês).\nInsuficiência lútea (via oral): 200–300 mg/dia durante 10 dias por ciclo (do dia 17 ao 26).\nColo curto (vaginal): 200 mg/dia até à semana 34, com início no 2.º trimestre.\nFase lútea na FIV (vaginal): 400–600 mg/dia desde o dia da injeção de hCG até à 12.ª semana; ciclos espontâneos ou induzidos: 200–300 mg/dia a partir do dia 17, durante 10 dias; gel 90 mg/dia (RCM Crinone não consultado; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"200 mg al día hasta la semana 34 del embarazo\"; \"400 a 600 mg al día a partir del día de la inyección de hCG hasta la 12ª semana de gestación\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "progesterona",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Tomar à noite (sedação).",
  "proposto": "Tomar ao deitar (sonolência, tonturas 1–3 h após a toma). Não é contracetivo nas doses indicadas. Gravidez: reservar ao 1.º trimestre e só por via vaginal (risco hepático no 2.º e 3.º trimestres).",
  "rcm_secao": "4.4",
  "citacao": "\"La utilización de progesterona en el curso del embarazo debe reservarse al primer trimestre y debe usarse únicamente por vía vaginal.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "progesterona",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Indicações obstétricas próprias.",
  "proposto": "A progesterona aumenta fisiologicamente na gravidez; a sua administração não induz efeitos adversos; usar na gravidez só no 1.º trimestre e por via vaginal.",
  "rcm_secao": "4.6",
  "citacao": "\"su administración durante el mismo no induce efectos adversos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "progesterona",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada no leite materno; administração não aconselhável durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"no es aconsejable su administración en mujeres en el período de lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "estradiol",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Estradiol Meriestra 2 mg comprimidos (AEMPS/CIMA, Espanha, nreg 82115), de 26-10-2026; Ficha técnica Estradot parche transdérmico (AEMPS/CIMA, Espanha, nreg 66103), de 26-06-2025, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "estradiol",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/82115/FT_82115.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "estradiol",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Cancro da mama ou do endométrio; hemorragia vaginal não diagnosticada; TEV ou tromboembolismo arterial; doença hepática ativa; porfíria.",
  "proposto": "Cancro da mama atual, antecedentes ou suspeita; tumores malignos estrogénio-dependentes (ex.: endométrio); hemorragia vaginal não diagnosticada; hiperplasia endometrial não tratada; TEV atual ou prévio; trombofilias conhecidas; tromboembolismo arterial ativo ou recente (angina, EAM, AVC); doença hepática aguda ou antecedentes enquanto as provas hepáticas estiverem alteradas; porfíria; hipersensibilidade.",
  "rcm_secao": "4.3",
  "citacao": "\"Hiperplasia de endometrio no tratada ... Trastornos trombofílicos conocidos ... Enfermedad hepática aguda o antecedentes de enfermedad hepática mientras las pruebas de función hepática sigan alteradas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "estradiol",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Oral 1–2 mg/dia; gel 0,5–1,5 mg/dia; transdérmico 25–50 µg/24 h (trocar 1–2×/semana).",
  "proposto": "Oral: iniciar com 1 mg/dia; se o controlo for insuficiente após 3 meses, 2 mg/dia; dose mínima eficaz pelo menor tempo possível. Transdérmico (Estradot): 25, 37,5, 50 ou 75 µg/24 h, aplicar 2×/semana (cada 3–4 dias); prevenção da osteoporose: iniciar com 50 µg/24 h (50 ou 75 µg). Gel 0,5–1,5 mg/dia (não consta das FT consultadas; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"El tratamiento de síntomas postmenopáusicos se debe iniciar con 1 mg de estradiol (medio comprimido) una vez al día.\"; \"Estradot está disponible en cuatro concentraciones: 25, 37,5, 50 y 75\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "estradiol",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Contraindicado.",
  "proposto": "Não indicado na gravidez: suspender imediatamente se grávida (a maioria dos estudos não indica teratogenicidade nem fetotoxicidade). Não indicado na amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"Estradiol no está indicado durante el embarazo.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "estradiol",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não indicado durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"Estradiol no está indicado durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 }
]
```

## Aplicação no PR

- Aplicadas as propostas com citação, exceto: `int` (Fase 3), itens "A confirmar", `marcas`/`apres` e notas de formato sem texto.
- Fichas continuam **não validadas** até revisão do RG.
