# Revisão RCM — grupo 1, anti-infeciosos (lote 3) — 11-12-2026

Âmbito: 15 fichas de `edicao/g01.json` (itraconazol, nistatina, terbinafina, aciclovir, oseltamivir, metronidazol, tinidazol, albendazol, mebendazol, ivermectina, hidroxicloroquina, artemeter-lumefantrina, nitrofurantoína, ampicilina, flucloxacilina). Revisor: agente (não validado por revisor clínico). Nenhuma ficha foi alterada.

## Fontes e método

- **Oseltamivir**: RCM PT da EMA (Tamiflu), Anexo I, https://www.ema.europa.eu/pt/documents/product-information/tamiflu-epar-product-information_pt.pdf (descarregado à 1.ª tentativa; texto extraído com `pdftotext -layout`). O documento não indica a data de revisão do texto (secção 10 remete para o sítio da EMA); última renovação da AIM: 22-05-2012.
- **Fármacos de AIM nacional**: ficha técnica espanhola (AEMPS/CIMA), fonte escolhida pelo RG. API pública `/cima/rest/...` (≥1 s entre pedidos, `curl -m 60`); lidas as secções 4.1–4.6 e 4.8. Medicamento de referência comercializado quando existe; senão genérico comercializado com a mesma forma/via.
- **Ampicilina, flucloxacilina, tinidazol e artemeter-lumefantrina**: sem FT no CIMA. O HMA MRI Product Index (https://mri-production.cts-mrp.eu/) é uma aplicação Angular; a página e o `AppSettings` responderam, mas os endpoints de pesquisa `/v1/odata/*` (ProductSearch, InnSearch, CountrySearch) fecham a ligação sem resposta (“Empty reply from server”) a clientes não-navegador. Não foi tentado contornar o bloqueio (simulação de navegador). Estas quatro fichas ficam **sem fonte**, sem correções propostas.
- A FT espanhola pode diferir do RCM português (indicações, posologias, formulações); `marcas`/`apres` não foram avaliadas. Cada discrepância cita a secção e a frase em espanhol/português do RCM; sem citação a classe seria “A confirmar”. Não foi alterado o campo `int` (só lacunas).
- Classes: Erro clínico, Desatualizado/incompleto, Formato, A confirmar. “Proposto” é o texto final completo do campo, em pt-PT. Conteúdo da ficha ausente do RCM foi mantido com a marca “(não consta do RCM; confirmar)”.

## Fichas e fontes

| id | Documento | nreg | Data |
|---|---|---|---|
| itraconazol | Sporanox 100 mg cápsulas | 59343 | 28-07-2025 |
| nistatina | Mycostatin 100.000 UI/ml suspensão oral | 28262 | 24-07-2025 |
| terbinafina | Terbinafina Normon 250 mg comprimidos EFG | 68185 | 05-10-2026 |
| aciclovir | Zovirax 200 mg comprimidos dispersáveis (oral) e Aciclovir Accord 250 mg pó para solução injetável e para perfusão (IV) | 56779 e 62126 | 05-06-2026 e 04-12-2024 |
| oseltamivir | RCM Tamiflu (EMA) | EU/1/02/222 | não indicada |
| metronidazol | Flagyl 250 mg comprimidos revestidos (oral) e Metronidazol B. Braun 5 mg/ml solução para perfusão (IV) | 35034 e 59662 | 01-08-2025 e 27-05-2025 |
| tinidazol | (sem fonte) | — | — |
| albendazol | Eskazole 400 mg comprimidos | 60407 | 02-12-2026 |
| mebendazol | Lomper 100 mg comprimidos | 51200 | 20-08-2026 |
| ivermectina | Ivercare 3 mg comprimidos EFG | 86297 | 08-01-2025 |
| hidroxicloroquina | Dolquine 200 mg comprimidos revestidos | 74904 | 17-10-2023 |
| artemeter-lumefantrina | (sem fonte) | — | — |
| nitrofurantoina | Furantoína 50 mg comprimidos | 22974 | 28-02-2019 |
| ampicilina | (sem fonte) | — | — |
| flucloxacilina | (sem fonte) | — | — |

## Itraconazol (`itraconazol`)

- Fonte: Sporanox 100 mg cápsulas, nreg 59343, FT de 28-07-2025, https://cima.aemps.es/cima/dochtml/ft/59343/FT_59343.html
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Candidiasis vulvovaginal, pitiriasis versicolor, dermatofitosis, queratitis fúngica y candidiasis oral”
  - Atual: “Dermatofitias e onicomicoses, candidíase, pitiríase versicolor, aspergilose e micoses endémicas.”
  - Proposto: Cápsulas: candidíase vulvovaginal, pitiríase versicolor, dermatofitoses, queratite fúngica e candidíase oral; onicomicoses por dermatófitos e/ou leveduras; aspergilose e candidíase sistémicas; criptococose (incl. meningite, quando a 1.ª linha é inadequada ou ineficaz); histoplasmose, esporotricose, paracoccidioidomicose, blastomicose e outras micoses sistémicas ou tropicais.
- `ea` (RCM 4.8): “dolor de cabeza, dolor abdominal y náuseas”; “Hepatotoxicidad grave (incluyendo casos de insuficiencia hepática muy grave)”; “Pérdida auditiva permanente o transitoria”
  - Atual: “Náuseas, cefaleias, hepatotoxicidade, insuficiência cardíaca, hipocaliemia, neuropatia.”
  - Proposto: Cefaleias, dor abdominal, náuseas; diarreia, vómitos, obstipação, exantema, urticária, alterações menstruais; raros: insuficiência cardíaca congestiva, hepatotoxicidade grave (incl. insuficiência hepática aguda fatal), pancreatite, perda auditiva, neuropatia periférica, hipocaliemia, angioedema/anafilaxia, SSJ/NET.
- `ci` (RCM 4.3): “Itraconazol no debe ser administrado a pacientes con evidencia de disfunción ventricular tales como insuficiencia cardiaca congestiva (ICC) o antecedente de ICC excepto para el tratamiento de infecciones en las que peligra la vida del paciente”; “Itraconazol no debe usarse durante el embarazo (excepto en casos que supongan una amenaza para la vida)”
  - Atual: “Insuficiência cardíaca; substratos do CYP3A4 com risco grave (sinvastatina, lovastatina, ticagrelor, colchicina na IR/IH, etc.); gravidez.”
  - Proposto: Hipersensibilidade. Insuficiência cardíaca congestiva ou antecedentes (exceto infeções que ameacem a vida ou outras infeções graves). Gravidez (exceto risco de vida) e mulheres em idade fértil sem contraceção eficaz. Coadministração com substratos do CYP3A4 listados no RCM (ex.: alcaloides do ergot, dabigatrano, ticagrelor, sinvastatina, lovastatina, quinidina, disopiramida, dofetilida, dronedarona, ranolazina, ivabradina, domperidona, cisaprida, pimozida, sertindol, quetiapina, midazolam oral, triazolam, irinotecano; colchicina na IR/IH).
- `prec` (RCM 4.2, 4.4): “No se recomienda intercambiar itraconazol cápsulas e itraconazol solución oral.”; “No se debe usar itraconazol hasta 2 semanas después de la suspensión del tratamiento con agentes inductores del CYP3A4”
  - Atual: “Cápsulas com refeição; solução oral em jejum. Transaminases em tratamentos longos.”
  - Proposto: Cápsulas inteiras, imediatamente após refeição; não intermutáveis com a solução oral (exposição maior com a solução). Solução oral em jejum (não consta da FT consultada, que só cobre cápsulas; confirmar). Vigiar função hepática (evitar iniciar se enzimas elevadas ou doença hepática ativa, salvo situação grave) e sinais de insuficiência cardíaca. Hipoacidez gástrica: cápsulas com bebida ácida; antiácidos ≥2 h antes ou depois. Contraceção eficaz até à menstruação seguinte ao fim do tratamento. Não iniciar até 2 semanas após indutores do CYP3A4.
- `intx` (RCM 4.4, 4.5): “Antiácidos (aluminio, calcio, magnesio o bicarbonato de sodio), Antagonistas del receptor-H2, Inhibidores de la bomba de protones: Cmáx de itraconazol ↓, AUC ↓ Usar con precaución”
  - Atual: (vazio)
  - Proposto: Inibidor potente do CYP3A4: ver contraindicações. Antiácidos, anti-H2 e IBP ↓ absorção das cápsulas (usar com precaução; espaçar antiácidos ≥2 h). Indutores do CYP3A4 (rifampicina, rifabutina, fenitoína, fenobarbital, carbamazepina, hipericão) ↓ níveis: evitar. Bloqueadores dos canais de cálcio: efeito inotrópico negativo aditivo e ↑ níveis; risco de insuficiência cardíaca.
- `pos` (RCM 4.2): “En zonas altamente queratinizadas como tinea pedis y tinea manus se requieren 200 mg dos veces al día durante 7 días, o 100 mg al día durante 30 días.”; “Dos cápsulas al día (200 mg 1 vez al día) durante 3 meses.”
  - Atual: “100–200 mg 1–2 vezes/dia. / Onicomicose: 200 mg 12/12 h, 1 semana por mês (2 pulsos mãos, 3 pés).”
  - Proposto: Dermatofitoses: 200 mg/dia 7 dias ou 100 mg/dia 15 dias; tinea pedis/manus: 200 mg 12/12 h 7 dias ou 100 mg/dia 30 dias. / Pitiríase versicolor: 200 mg/dia, 7 dias. / Candidíase vulvovaginal: 200 mg 12/12 h, 1 dia, ou 200 mg/dia, 3 dias. / Candidíase oral: 100 mg/dia, 15 dias (pode ser necessário duplicar em imunodeprimidos). / Queratite fúngica: 200 mg/dia, 21 dias. / Onicomicose (pulsátil): 200 mg 12/12 h, 1 semana por mês (2 pulsos mãos, 3 pés). / Onicomicose (contínua, pés): 200 mg/dia, 3 meses. / Micoses sistémicas: 100–200 mg/dia (200 mg 12/12 h na doença invasiva/disseminada, meningite criptocócica, esporotricose extracutânea); 2 meses a 1 ano conforme a infeção.
- `ir` (RCM 4.2, 4.4): “La exposición a itraconazol puede ser menor en algunos pacientes con insuficiencia renal, por lo que se debe tener precaución cuando este fármaco se administre en estos pacientes y se debe considerar ajustar la dosis”
  - Atual: “Sem ajuste (oral).”
  - Proposto: Dados limitados; a exposição pode ser menor na IR. Precaução e considerar ajuste da dose.
- `ih` (RCM 4.2, 4.4): “Los datos disponibles sobre el uso de itraconazol oral en pacientes con insuficiencia hepática son limitados, por lo que se deberá tener cuidado cuando este fármaco se administre en estos pacientes”
  - Atual: “Precaução.”
  - Proposto: Dados limitados: precaução e monitorização cuidadosa; semivida prolongada em cirróticos. Desaconselhado iniciar se enzimas hepáticas elevadas ou doença hepática ativa, salvo situação grave.
- `ped` (RCM 4.2, 4.4): “no se recomienda su uso en niños a menos que el posible beneficio supere el posible riesgo”
  - Atual: “Uso limitado.”
  - Proposto: Não recomendado, salvo se o benefício superar o risco (dados limitados).
- `gr` (RCM 4.3, 4.6): “Itraconazol no se debe usar durante el embarazo excepto en casos que suponen una amenaza para la vida, en los que el posible beneficio para la madre supere el posible riesgo para el feto.”
  - Atual: “Contraindicado.”
  - Proposto: Não usar, exceto em situações que ameacem a vida e em que o benefício materno supere o risco fetal. Contraceção eficaz até à menstruação seguinte ao fim do tratamento.
- `al` (RCM 4.6): “Una pequeña cantidad de itraconazol se excreta en la leche materna.”; “En caso de duda la paciente no debería de amamantar.”
  - Atual: (vazio)
  - Proposto: Pequena quantidade excretada no leite materno; ponderar benefício/risco; em caso de dúvida, não amamentar.

**Conforme**

- `ci`: colchicina na IR/IH, sinvastatina, lovastatina e ticagrelor constam da lista do 4.3 (conforme, mas incompleta).
- `pos`: onicomicose pulsátil (200 mg 12/12 h, 1 semana por mês; 2 pulsos mãos, 3 pés) conforme com 4.2.

**A confirmar / notas**

- A FT consultada cobre só as cápsulas; solução oral (`apres`) e a indicação “micoses endémicas” genérica devem ser confirmadas no RCM da solução oral.
- `prec` “solução oral em jejum”: não consta da FT das cápsulas; confirmar no RCM da solução.
- Interações: `int` só tem `qt` e ibp/antiácido. Lacunas face ao 4.3/4.5: dabigatrano, alcaloides do ergot, domperidona, quinidina, pimozida, bloqueadores dos canais de cálcio, indutores do CYP3A4 (rifampicina, fenitoína, carbamazepina, hipericão). Interação com `qt` é indireta (↑ níveis de fármacos que prolongam o QT).

## Nistatina (`nistatina`)

- Fonte: Mycostatin 100.000 UI/ml suspensão oral, nreg 28262, FT de 24-07-2025, https://cima.aemps.es/cima/dochtml/ft/28262/FT_28262.html
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Candidiasis oral / Candidiasis intestinal”
  - Atual: “Candidíase oral e esofágica superficial; profilaxia em imunodeprimidos.”
  - Proposto: Candidíase oral e intestinal; candidíase esofágica superficial e profilaxia em imunodeprimidos (não constam do RCM; confirmar).
- `ea` (RCM 4.8): “náuseas, vómitos, malestar gastrointestinal y diarrea, especialmente con dosis altas.”; “Muy ocasionalmente, se ha manifestado el síndrome de Stevens-Johnson.”
  - Atual: “Náuseas, diarreia com doses altas.”
  - Proposto: Poucos frequentes: náuseas, vómitos, desconforto gastrointestinal e diarreia (sobretudo com doses altas); exantema/urticária, hipersensibilidade, angioedema; muito raramente síndrome de Stevens-Johnson.
- `prec` (RCM 4.2, 4.4): “El régimen de dosificación de la suspensión oral de nistatina debe continuarse durante al menos 48 horas después de la desaparición de los síntomas”; “MYCOSTATIN no se debe utilizar en el tratamiento de las infecciones fúngicas sistémicas.”
  - Atual: “Bochechar e engolir; manter 48 h após resolução.”
  - Proposto: Agitar bem; candidíase oral: manter na boca o máximo de tempo (vários minutos) antes de engolir. Manter 48 h após desaparecimento dos sintomas; reavaliar se agravar ou persistir após 14 dias. Não usar em infeções fúngicas sistémicas. Confirmar o diagnóstico (KOH/cultura). Contém sacarose, etanol e parabenos.
- `intx` (RCM 4.5): “no se deben usar modificadores del tránsito intestinal o cualquier otro medicamento que pueda aislar la mucosa de la nistatina, ya que el efecto terapéutico del principio activo puede verse disminuido”
  - Atual: “Sem interações clinicamente relevantes (absorção sistémica desprezável).”
  - Proposto: Após a toma não usar modificadores do trânsito intestinal nem outros fármacos que isolem a mucosa da nistatina (↓ efeito terapêutico). Sem interações sistémicas relevantes.
- `pos` (RCM 4.2): “Candidiasis oral: 250.000 - 500.000 UI (2,5 - 5 ml) cada 6-12 horas. Candidiasis intestinal: 500.000 - 1.000.000 UI (5 - 10 ml) cada 6 horas.”
  - Atual: “4–6 mL 4 vezes/dia, 7–14 dias.”
  - Proposto: Candidíase oral: 250 000–500 000 UI (2,5–5 mL) a cada 6–12 h. / Candidíase intestinal: 500 000–1 000 000 UI (5–10 mL) a cada 6 h. / Manter ≥48 h após resolução dos sintomas; reavaliar se agravar ou persistir após 14 dias.
- `ped` (RCM 4.2): “Lactantes menores o iguales a un año: 250.000 UI (2,5 ml) cada 6 horas. Recién nacidos y lactantes con bajo peso al nacer: 100.000 UI (1 ml) cada 6 horas.”
  - Atual: “Lactentes: 1–2 mL 4 vezes/dia.”
  - Proposto: Candidíase oral: >1 ano 250 000–500 000 UI (2,5–5 mL) a cada 6–12 h; ≤1 ano 250 000 UI (2,5 mL) a cada 6 h; RN e lactentes de baixo peso 100 000 UI (1 mL) a cada 6 h. / Candidíase intestinal: crianças e adolescentes 250 000–750 000 UI (2,5–7,5 mL) a cada 6 h; lactentes 100 000–300 000 UI (1–3 mL) a cada 6 h.
- `gr` (RCM 4.6): “Como medida de precaución, es preferible evitar el uso de MYCOSTATIN durante el embarazo. Sólo se debe usar en mujeres embarazadas cuando los beneficios para la madre superen los riesgos potenciales para el feto.”
  - Atual: “Pode ser usada.”
  - Proposto: Preferível evitar; usar apenas se o benefício para a mãe superar o risco potencial para o feto (dados limitados; absorção sistémica mínima).
- `al` (RCM 4.6): “Aunque MYCOSTATIN no se desaconseja durante la lactancia, dado que la absorción gastrointestinal de nistatina es mínima, se debe decidir si es necesario interrumpir la lactancia o interrumpir el tratamiento”
  - Atual: (vazio)
  - Proposto: Desconhece-se se é excretada no leite; absorção gastrointestinal mínima e o RCM não a desaconselha, mas ponderar o benefício da amamentação e do tratamento (risco no RN: diarreia, recusa do leite).

**Conforme**

- `ci` (hipersensibilidade) conforme com 4.3.
- `prec` “manter 48 h após resolução” conforme com 4.2.

**A confirmar / notas**

- `ir`/`ih` “Sem ajuste”: o RCM consultado é omisso (absorção gastrointestinal mínima); confirmar.
- O RCM não indica profilaxia em imunodeprimidos nem candidíase esofágica: mantidas com a marca “(não constam do RCM; confirmar)”.
- Interações: `int` vazio: coerente (4.5 só refere modificadores do trânsito e fármacos que isolem a mucosa, sem alvo na lista de tags).

## Terbinafina (`terbinafina`)

- Fonte: Terbinafina Normon 250 mg comprimidos EFG, nreg 68185, FT de 05-10-2026, https://cima.aemps.es/cima/dochtml/ft/68185/FT_68185.html (sem medicamento de referência oral comercializado em Espanha (Lamisil só tópico))
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Tinea corporis. Tinea cruris. Tinea pedis. Tinea capitis. Onicomicosis.”; “la terbinafina por vía oral no es eficaz en pitiriasis versicolor ni en las infecciones cutáneas causadas por Candida spp.”
  - Atual: “Onicomicoses por dermatófitos; tinea corporis, cruris e pedis extensas.”
  - Proposto: Infeções fúngicas da pele, couro cabeludo e unhas: tinea corporis, cruris, pedis e capitis; onicomicoses por dermatófitos. A via oral depende do local, gravidade e extensão; ineficaz na pitiríase versicolor e nas infeções cutâneas por Candida.
- `ea` (RCM 4.8): “Muy frecuentes: Cefalea”; “Raras: Insuficiencia hepática, hepatitis, ictericia, colestasis”; “Frecuentes: Hipoguesia*, ageusia*, mareo”
  - Atual: “Cefaleias, disgeusia, distúrbios GI, exantema; hepatotoxicidade; SSJ.”
  - Proposto: Muito frequentes: cefaleias, náuseas, dor abdominal, diarreia, dispepsia, perda de apetite, exantema, urticária, artralgia, mialgia; frequentes: hipogeusia/ageusia (geralmente reversível), depressão, tonturas, alterações visuais, fadiga; raros: hepatotoxicidade (incl. insuficiência hepática); muito raros: discrasias sanguíneas, SSJ/NET, DRESS, angioedema, lúpus, agravamento de psoríase; PTT (frequência desconhecida).
- `ci` (RCM 4.3): “Insuficiencia renal grave. Insuficiencia hepática crónica o activa.”
  - Atual: “Doença hepática crónica ou ativa.”
  - Proposto: Hipersensibilidade. Insuficiência hepática crónica ou ativa. Insuficiência renal grave.
- `prec` (RCM 4.4): “se recomienda realizar controles periódicos (tras 4-6 semanas de tratamiento) de la función hepática”
  - Atual: “Transaminases basais. Suspender perante sintomas hepáticos.”
  - Proposto: Função hepática antes de iniciar e às 4–6 semanas; suspender de imediato se transaminases aumentadas ou sintomas hepáticos (náuseas persistentes, anorexia, icterícia, urina escura). Suspender perante erupção cutânea progressiva ou discrasia sanguínea/PTT. Precaução em psoríase e lúpus. Inibe o CYP2D6.
- `intx` (RCM 4.4, 4.5): “la terbinafina inhibe el metabolismo mediado por la enzima CYP2D6”; “La rifampicina incrementó el aclaramiento de terbinafina en un 100%.”
  - Atual: (vazio)
  - Proposto: Inibe o CYP2D6: ↑ níveis de antidepressivos tricíclicos, ISRS, betabloqueantes, antiarrítmicos (1A, 1B, 1C), IMAO-B e dextrometorfano (vigiar se margem terapêutica estreita). Rifampicina ↓ e cimetidina, fluconazol, cetoconazol e amiodarona ↑ níveis de terbinafina. ↓ aclaramento da cafeína; ↑ aclaramento da ciclosporina.
- `pos` (RCM 4.2): “Tinea pedis: 2 - 6 semanas; Tinea corporis: 4 semanas; Tinea cruris: 2 - 4 semanas; Tinea capitis: 4 semanas”
  - Atual: “250 mg/dia. / Onicomicose: 6 semanas (mãos) a 12 semanas (pés). / Tinea: 2–4 semanas.”
  - Proposto: Adultos: 250 mg/dia. / Tinea pedis: 2–6 semanas. / Tinea corporis: 4 semanas. / Tinea cruris: 2–4 semanas. / Tinea capitis: 4 semanas. / Onicomicose: 6 semanas (mãos) a 12 semanas (pés); mais tempo se o crescimento da unha for escasso.
- `al` (RCM 4.6): “la terbinafina se excreta en la leche materna; por consiguiente las madres que estén en tratamiento oral con terbinafina comprimidos no deben dar el pecho.”
  - Atual: (vazio)
  - Proposto: Excretada no leite materno; as mães em tratamento oral não devem amamentar.

**A confirmar**

- `ir` (RCM 4.2.1, 4.4): “Los pacientes con función renal alterada (aclaramiento de creatinina superior a 50 ml/min.), deberán reducir la dosis a la mitad, es decir medio comprimido (125 mg)” vs “aclaramiento de creatinina por debajo de 50 ml/min. ... no debería recomendarse su uso en estos pacientes”
  - Atual: “ClCr <50: não recomendada.”
  - Proposto: ClCr <50: não recomendada. (A confirmar no RCM português: a secção 4.2.1 da FT consultada refere redução a metade da dose com ClCr “superior a 50”, aparentemente gralha.)
- `ped` (RCM 4.2): “La experiencia con terbinafina en niños es limitada y por consiguiente su utilización no puede ser recomendada.”
  - Atual: “>20 kg: 125–250 mg/dia por peso.”
  - Proposto: Não recomendado (experiência limitada). >20 kg: 125–250 mg/dia por peso (não consta da FT espanhola; confirmar no RCM português).

**Conforme**

- `ih` “Contraindicada” conforme com 4.2/4.3 (disfunção hepática crónica ou ativa).
- `gr` “Evitar” compatível com 4.6.1 (“no se debe usar durante el embarazo, a no ser que...”).
- `pos` onicomicose 6 (mãos) / 12 semanas (pés) conforme.

**A confirmar / notas**

- `ir`: o RCM é internamente inconsistente (4.2.1 “superior a 50 ml/min ... reducir la dosis a la mitad” vs 4.3/4.4 contraindicação/não recomendar com ClCr <50): mantida a ficha e marcada “A confirmar”.
- `ped`: o RCM espanhol não recomenda; o RCM português pode incluir doses pediátricas por peso: RG decidir.
- Sem medicamento de referência oral comercializado em Espanha; usada FT de genérico.
- Interações: `tags` vazia: falta `inibidor-cyp2d6` (4.4/4.5). `int` não cobre antidepressivos tricíclicos, antiarrítmicos, IMAO-B, rifampicina, cimetidina, fluconazol, amiodarona, ciclosporina nem cafeína.

## Aciclovir (`aciclovir`)

- Fonte: Zovirax 200 mg comprimidos dispersáveis (oral) e Aciclovir Accord 250 mg pó para solução injetável e para perfusão (IV), nreg 56779 e 62126, FT de 05-06-2026 e 04-12-2024, https://cima.aemps.es/cima/dochtml/ft/56779/FT_56779.html (FT IV: https://cima.aemps.es/cima/dochtml/ft/62126/FT_62126.html)
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Zovirax está indicado para la supresión (prevención de recurrencias) de infecciones recurrentes por VHS en pacientes inmunocompetentes.”; “Tratamiento de la encefalitis herpética.”
  - Atual: “Herpes simplex (mucocutâneo, genital, encefalite), varicela e herpes zoster; profilaxia em imunodeprimidos.”
  - Proposto: Herpes simplex mucocutâneo (incl. herpes genital inicial e recorrente); supressão de recorrências em imunocompetentes; profilaxia em imunodeprimidos; varicela e herpes zóster. IV: herpes simplex em imunodeprimidos e herpes genital inicial grave, encefalite herpética, VVZ em imunodeprimidos, zóster em imunocompetentes (sobretudo cutâneo progressivo/disseminado), herpes neonatal.
- `ea` (RCM 4.4, 4.8): “Se han notificado casos potencialmente fatales o amenazantes para la vida de pustulosis exantemática generalizada aguda (PEGA) y reacción a fármaco con eosinofilia y síntomas sistémicos (DRESS)”
  - Atual: “Náuseas, cefaleias; IV: nefrotoxicidade (cristalúria), flebite, neurotoxicidade (confusão, alucinações) na insuficiência renal.”
  - Proposto: Frequentes: cefaleias, tonturas, náuseas, vómitos, diarreia, dor abdominal, prurido, exantema (incl. fotossensibilidade), fadiga. Raros: anafilaxia, dispneia, ↑ bilirrubina e enzimas hepáticas. Muito raros: alterações hematológicas, hepatite, reações neuropsiquiátricas (confusão, alucinações, convulsões, coma; sobretudo em idosos e IR). SCAR (SSJ, NET, DRESS, PEGA). IV: flebite, nefrotoxicidade (cristalúria).
- `prec` (RCM 4.2, 4.4): “En los pacientes obesos dosificados con aciclovir intravenoso en función de su peso corporal real, se pueden obtener concentraciones plasmáticas más altas ... debe considerarse la posibilidad de reducción de la dosis”; “Las dosis intravenosas deben administrarse por infusión durante no menos de una hora”
  - Atual: “IV: hidratação adequada; usar peso ideal no obeso.”
  - Proposto: IV: perfundir em ≥1 h (evitar bólus), hidratação adequada; em obesos dosificados pelo peso real considerar reduzir a dose. Oral: hidratação adequada com doses altas. Idosos e IR: maior risco de reações neurológicas. Suspender e não reiniciar perante SSJ/NET/DRESS/PEGA. Tratamentos prolongados em imunodeprimidos graves: seleção de estirpes resistentes.
- `intx` (RCM 4.5): “la terapia concomitante con aciclovir aumenta en aproximadamente un 50% el AUC de la teofilina total administrada”; “Si se administra litio simultáneamente con una alta dosis de aciclovir intravenoso, la concentración sérica de litio debe vigilarse estrechamente”
  - Atual: (vazio)
  - Proposto: Probenecida e cimetidina ↑ AUC do aciclovir (sem ajuste de dose). Micofenolato de mofetilo: ↑ AUC do aciclovir e do metabolito inativo. Teofilina: ↑ AUC cerca de 50% (monitorizar níveis). IV: lítio em dose alta de aciclovir (monitorizar litemia); ciclosporina, tacrolímus e outros nefrotóxicos (monitorizar função renal).
- `pos` (RCM 4.2): “200 mg 5 veces al día durante 5 días”; “800 mg 5 veces al día durante 7 días”; “Pacientes inmunodeprimidos con infecciones por virus varicela-zóster o pacientes con encefalitis herpética: 10 mg/kg cada 8 horas.”; “El tratamiento de la encefalitis herpética y del herpes simple neonatal dura normalmente 10 días.”
  - Atual: “Herpes simplex: 400 mg 8/8 h (ou 200 mg 5 vezes/dia), 5–10 dias. / Zoster: 800 mg 5 vezes/dia, 7 dias. / IV: 5–10 mg/kg 8/8 h; encefalite 10 mg/kg 8/8 h, 14–21 dias.”
  - Proposto: Herpes simplex (oral): 200 mg 5 vezes/dia (cerca de 4/4 h, sem toma noturna), 5 dias; 400 mg se imunodeprimido grave ou má absorção. (400 mg 8/8 h: não consta da FT consultada; confirmar.) / Supressão de recorrências (oral): 200 mg 4 vezes/dia ou 400 mg 2 vezes/dia; interromper a cada 6–12 meses para reavaliar. / Profilaxia em imunodeprimidos (oral): 200 mg 4 vezes/dia (400 mg se imunodeprimido grave), durante o período de risco. / Varicela e zóster (oral): 800 mg 5 vezes/dia, 7 dias. / IV – herpes simplex (exceto encefalite) e zóster em imunocompetentes: 5 mg/kg 8/8 h. / IV – VVZ em imunodeprimidos e encefalite herpética: 10 mg/kg 8/8 h; a FT refere duração habitual de 10 dias na encefalite (14–21 dias: não consta da FT; confirmar).
- `ir` (RCM 4.2): “De 25 a 50 ml/min”: dosis original “5 mg/kg cada 8 horas”, dosis ajustada “5 mg/kg cada 12 horas”; “De 10 a 25 ml/min”: “5 mg/kg cada 24 horas”; oral: “aclaramiento de creatinina inferior a 10 ml/min), se recomienda un ajuste de la dosis a 200 mg dos veces al día”
  - Atual: “IV: ClCr 25–50: 12/12 h; 10–25: 24/24 h; <10: metade da dose 24/24 h.”
  - Proposto: IV: ClCr 25–50: mesma dose 12/12 h; 10–24: 24/24 h; <10 (incl. DPCA e hemodiálise): metade da dose 24/24 h (hemodiálise: após a sessão). Oral: ClCr 10–24: varicela/zóster 800 mg 8/8 h; <10: herpes simplex 200 mg 12/12 h e varicela/zóster 800 mg 12/12 h.
- `ped` (RCM 4.2): “Niños inmunodeprimidos con infecciones por virus varicela-zóster o niños con encefalitis herpética: dosis de 500 mg/m2 de superficie corporal cada 8 horas.”; “Herpes neonatal conocido o sospechado: 20 mg/kg cada 8 horas durante 21 días”
  - Atual: “Encefalite: 10–20 mg/kg IV 8/8 h conforme idade.”
  - Proposto: Herpes simplex (oral): ≥2 anos dose de adulto; <2 anos metade. Varicela (oral, 5 dias): ≥6 anos 800 mg 4 vezes/dia; 2–<6 anos 400 mg 4 vezes/dia; <2 anos 200 mg 4 vezes/dia. / IV: 3 meses–12 anos 250 mg/m² 8/8 h (500 mg/m² 8/8 h se VVZ em imunodeprimidos ou encefalite herpética); <3 meses (herpes neonatal) 20 mg/kg 8/8 h, 14 dias (pele/mucosas) ou 21 dias (SNC/disseminado).
- `gr` (RCM 4.6): “El uso de aciclovir solo debe ser considerado cuando los beneficios potenciales superen cualquier posible riesgo desconocido.”
  - Atual: “Pode ser usado.”
  - Proposto: Usar apenas se o benefício potencial superar o risco desconhecido; o registo pós-comercialização não mostrou aumento de malformações.
- `al` (RCM 4.6): “se aconseja precaución si se va a administrar aciclovir a una mujer en periodo de lactancia”
  - Atual: (vazio)
  - Proposto: Excretado no leite materno (0,6–4,1 vezes as concentrações plasmáticas; lactente exposto a até 0,3 mg/kg/dia); precaução.

**Conforme**

- `ci` conforme com 4.3 (aciclovir ou valaciclovir).
- `ir` IV: escalões 25–50 / 10–25 / <10 conformes com a Tabela 1 do 4.2 da FT IV (a FT repete 25 em dois escalões; proposto 10–24).

**A confirmar / notas**

- `ih` “Sem ajuste”: RCM omisso; confirmar.
- Duração da encefalite (FT IV: “normalmente 10 días”; ficha: 14–21 dias) e 400 mg 8/8 h não constam das FT: confirmar.
- Interações: `int` só tem `nefrotoxico`. Lacunas: probenecida, cimetidina, micofenolato, teofilina, lítio (IV), ciclosporina/tacrolímus.

## Oseltamivir (`oseltamivir`)

- Fonte: RCM Tamiflu (EMA), https://www.ema.europa.eu/pt/documents/product-information/tamiflu-epar-product-information_pt.pdf; revisão do texto não indicada no documento.
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Tamiflu é indicado em adultos e crianças incluindo recém-nascidos de termo que apresentem sintomas típicos de gripe quando o vírus da gripe circula na comunidade.”; “Tamiflu não é um substituto da vacinação contra a gripe.”
  - Atual: “Tratamento e profilaxia da gripe A e B.”
  - Proposto: Tratamento da gripe em adultos e crianças, incl. recém-nascidos de termo, com sintomas típicos quando o vírus circula na comunidade (eficácia demonstrada se iniciado nos 2 dias seguintes). Profilaxia pós-exposição (≥1 ano; <1 ano apenas em pandemia) e, em situações excecionais, profilaxia sazonal (≥1 ano). Não substitui a vacinação.
- `ea` (RCM 4.8): “As seguintes reações adversas graves foram notificadas raramente desde a comercialização do oseltamivir: reações anafiláticas e anafilactoides, afeções hepáticas (hepatite fulminante, disfunção hepática e icterícia), edema angioneurótico, síndrome de Stevens-Johnson e necrólise epidérmica tóxica, hemorragia gastrointestinal e afeções neuropsiquiátricas”
  - Atual: “Náuseas, vómitos, cefaleias; alterações neuropsiquiátricas (sobretudo crianças).”
  - Proposto: Náuseas, vómitos, dor abdominal, cefaleias, tonturas, insónia, tosse, fadiga; raros: reações anafiláticas/anafilactoides, hepatite fulminante e disfunção hepática, angioedema, SSJ/NET, hemorragia gastrointestinal, convulsões e acontecimentos neuropsiquiátricos (sobretudo crianças e adolescentes).
- `prec` (RCM 4.2, 4.4): “O tratamento deve ser iniciado, assim que possível, nos dois primeiros dias seguintes ao aparecimento dos sintomas de gripe.”; “Os doentes devem ser monitorizados de perto relativamente a alterações comportamentais”
  - Atual: “Iniciar até 48 h dos sintomas; em doentes graves ou hospitalizados, iniciar em qualquer momento.”
  - Proposto: Iniciar o mais cedo possível, nos 2 primeiros dias de sintomas (eficácia demonstrada). Em doentes graves ou hospitalizados iniciar em qualquer momento (não consta do RCM; confirmar). Sem dados de segurança e eficácia em doença grave/instável; eficácia não estabelecida em imunocomprometidos nem em doença cardíaca/respiratória crónica. Vigiar alterações comportamentais (acontecimentos neuropsiquiátricos). Não recomendado em prematuros (<36 semanas de idade pós-conceção).
- `intx` (RCM 4.5): “deve tomar-se cuidado ao prescrever oseltamivir a indivíduos que estejam a tomar fármacos com estreita margem terapêutica, excretados pela mesma via (como por exemplo clorpropamida, metotrexato, fenilbutazona)”; “resulta num aumento da exposição ao metabolito ativo do oseltamivir de aproximadamente duas vezes”
  - Atual: “Sem interações clinicamente relevantes descritas. Evitar a vacina viva atenuada intranasal nas 2 semanas seguintes.”
  - Proposto: Probenecida ↑ cerca de 2 vezes a exposição ao metabolito ativo (sem ajuste se função renal normal). Precaução com fármacos de margem estreita excretados pela mesma via (clorpropamida, metotrexato, fenilbutazona). Sem interação cinética com amoxicilina, paracetamol, AAS, cimetidina, antiácidos, rimantadina ou varfarina. Evitar a vacina viva atenuada intranasal nas 2 semanas seguintes (não consta do RCM; confirmar).
- `pos` (RCM 4.2): “A dose oral recomendada é de 75 mg de oseltamivir, duas vezes por dia, durante 5 dias para adolescentes (com idades compreendidas entre os 13 e os 17 anos) e adultos.”; “75 mg de oseltamivir, uma vez por dia, durante um período de até 6 semanas (ou até 12 semanas em doentes imunocomprometidos”
  - Atual: “Tratamento: 75 mg 12/12 h, 5 dias. / Profilaxia: 75 mg/dia, 10 dias.”
  - Proposto: Tratamento (adultos e ≥13 anos): 75 mg 12/12 h, 5 dias (10 dias se imunocomprometido). / Profilaxia pós-exposição: 75 mg/dia, 10 dias, iniciada nos 2 dias após o contacto. / Profilaxia em surto na comunidade: 75 mg/dia até 6 semanas (até 12 semanas se imunocomprometido).
- `ir` (RCM 4.2): “> 30 a 60 (ml/min) 30 mg (suspensão ou cápsulas) duas vezes por dia”; “> 10 a 30 (ml/min) 30 mg (suspensão ou cápsulas) uma vez por dia”; “≤ 10 (ml/min) Não se recomenda (não existem dados disponíveis)”; profilaxia “> 10 a 30 (ml/min) 30 mg (suspensão ou cápsulas) em dias alternados”
  - Atual: “Tratamento: ClCr 31–60: 30 mg 12/12 h; 11–30: 30 mg/dia; ≤10: não recomendado.”
  - Proposto: Tratamento/profilaxia (adultos e ≥13 anos): ClCr 31–60: 30 mg 12/12 h / 30 mg/dia; 11–30: 30 mg/dia / 30 mg em dias alternados; <11 (≤10): não recomendado. Hemodiálise: 30 mg após cada sessão (profilaxia: após cada 2.ª sessão); diálise peritoneal: 30 mg em dose única (profilaxia: 30 mg 1 vez/semana).
- `ped` (RCM 4.2): “10 kg a 15 kg 30 mg duas vezes por dia; > 15 kg a 23 kg 45 mg duas vezes por dia; > 23 kg a 40 kg 60 mg duas vezes por dia”; “A dose recomendada para tratamento de lactentes com 0 – 12 meses de idade é 3 mg/kg duas vezes por dia.”
  - Atual: “Tratamento por peso: ≤15 kg 30 mg; 15–23 kg 45 mg; 23–40 kg 60 mg; >40 kg 75 mg, 12/12 h.”
  - Proposto: Tratamento (≥1 ano), 12/12 h, 5 dias (10 dias se imunocomprometido): 10–15 kg 30 mg; >15–23 kg 45 mg; >23–40 kg 60 mg; >40 kg 75 mg. / <1 ano (incl. RN de termo): 3 mg/kg 12/12 h (não aplicável a prematuros <36 semanas pós-conceção). / Profilaxia pós-exposição, 1 vez/dia, 10 dias: mesmas doses por peso (≥1 ano); <1 ano (só em pandemia): 3 mg/kg 1 vez/dia.
- `al` (RCM 4.6): “a administração de oseltamivir pode ser considerada se existirem claros benefícios potenciais para as mães a amamentar.”
  - Atual: (vazio)
  - Proposto: Oseltamivir e metabolito ativo detetados no leite materno em níveis baixos (dose subterapêutica para o lactente); pode ser considerado se houver claro benefício para a mãe.

**Formato**

- `gr` (RCM 4.6): “O uso de Tamiflu pode ser considerado durante a gravidez se necessário e após consideração da informação de benefício e segurança disponíveis”
  - Atual: “Pode ser usado.”
  - Proposto: Pode ser considerado se necessário, após ponderar o benefício e a segurança disponíveis e a patogenicidade da estirpe em circulação (>1000 expostos no 1.º trimestre sem malformações; resultado não conclusivo para defeitos cardíacos congénitos graves num estudo observacional).

**Conforme**

- `ci` (hipersensibilidade) conforme com 4.3.
- `ih` “Sem ajuste” conforme (“Não é necessário qualquer ajuste da dose ... em doentes com disfunção hepática”).
- `ir` (tratamento) conforme nos escalões e doses; falta a profilaxia e as diálises.

**A confirmar / notas**

- Vacina viva atenuada intranasal: não consta do RCM (Anexo I); mantida com marca “não consta do RCM; confirmar”.
- Anexo I do PDF contém Tamiflu cápsulas e suspensão; usado o texto das cápsulas.
- Interações: `int` vazio. Lacunas: probenecida, metotrexato (margem estreita), vacina viva (`vacina-viva`) se o RG mantiver a referência.

## Metronidazol (`metronidazol`)

- Fonte: Flagyl 250 mg comprimidos revestidos (oral) e Metronidazol B. Braun 5 mg/ml solução para perfusão (IV), nreg 35034 e 59662, FT de 01-08-2025 e 27-05-2025, https://cima.aemps.es/cima/dochtml/ft/35034/FT_35034.html (FT IV: https://cima.aemps.es/cima/dochtml/ft/59662/FT_59662.html)
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Lambliasis (Giardiasis) - Amebiasis intestinal y hepática - Tratamiento de las infecciones por anaerobios ... - Afecciones por Trichomonas (uretritis, vaginitis)”; IV: “infecciones del sistema nervioso central (como meningitis, abscesos cerebrales)”
  - Atual: “Infeções por anaeróbios (intra-abdominais, abcessos), vaginose bacteriana, tricomoníase, amebíase, giardíase, C. difficile (2.ª linha), erradicação de H. pylori.”
  - Proposto: Infeções por anaeróbios (intra-abdominais, abcessos, SNC, ginecológicas, pulmonares, osteoarticulares; profilaxia cirúrgica, IV), tricomoníase (uretrite, vaginite), vaginose bacteriana, amebíase intestinal e hepática, giardíase; C. difficile (2.ª linha) e erradicação de H. pylori (não constam do RCM; confirmar).
- `ea` (RCM 4.8): “encefalopatía (ej. confusión) y síndrome cerebeloso subagudo”; “Frecuencia no conocida: Se ha notificado prolongación del intervalo QT”; “Frecuencia no conocida: Síndrome de encefalopatía posterior reversible (PRES)”
  - Atual: “Sabor metálico, náuseas; neuropatia periférica e encefalopatia em tratamentos prolongados; urina escura.”
  - Proposto: Sabor metálico, náuseas, vómitos, diarreia, dor epigástrica, anorexia; neuropatia periférica sensitiva, cefaleias, tonturas, convulsões, encefalopatia/síndrome cerebeloso, meningite asséptica, alterações visuais transitórias e neurite ótica; psicose; agranulocitose/neutropenia/trombocitopenia; hepatotoxicidade (grave no síndrome de Cockayne); pancreatite; exantema, PEGA, SSJ/NET; prolongamento do QT; PRES; urina escura.
- `intx` (RCM 4.5): “Medicamentos que prolongan el intervalo QT: Se ha notificado prolongación del intervalo QT, particularmente cuando metronidazol se administra con fármacos capaces de prolongar el intervalo QT.”; “Busulfán: El metronidazol puede incrementar los niveles plasmáticos de busulfan”
  - Atual: (vazio)
  - Proposto: Dissulfiram (reações psicóticas) e álcool (efeito dissulfiram). Varfarina (↑ efeito anticoagulante; vigiar INR). Lítio (↑ litemia). Ciclosporina e tacrolímus (↑ níveis). Fenitoína/fenobarbital (↓ níveis de metronidazol). 5-fluorouracilo e bussulfano (↑ toxicidade). Fármacos que prolongam o QT.
- `pos` (RCM 4.2): “Adultos: 500 mg cada 8 horas.”; “Mayores de 10 años: 2.000 mg una vez al día durante 3 días, ó 400 mg tres veces al día durante 5 días, ó 500 mg dos veces al día durante 7-10 días.”; “Mayores de 10 años: 400 a 800 mg 3 veces al día durante 5-10 días.”; IV: “La dosis diaria máxima recomendada es de 1500 mg/día.”
  - Atual: “500 mg 8/8 h oral ou IV. / Vaginose: 500 mg 12/12 h, 7 dias. / Tricomoníase: 2 g dose única. / Amebíase: 750 mg 8/8 h, 5–10 dias. / Giardíase: 500 mg 8/8 h, 5–7 dias.”
  - Proposto: Anaeróbios: 500 mg 8/8 h oral ou IV, habitualmente 7–10 dias (IV: dose de carga 15 mg/kg opcional; máximo 1500 mg/dia). / Tricomoníase: 2 g dose única ou 400 mg 12/12 h, 5–7 dias (tratar o parceiro). / Vaginose bacteriana: 400 mg 12/12 h, 5–7 dias, ou 2 g dose única; 500 mg 12/12 h, 7 dias (não consta do RCM; confirmar). / Amebíase: 400–800 mg 8/8 h, 5–10 dias. / Giardíase: 2 g/dia, 3 dias, ou 400 mg 8/8 h, 5 dias, ou 500 mg 12/12 h, 7–10 dias.
- `ped` (RCM 4.2): “Niños mayores de 8 semanas a 12 años de edad: La dosis diaria habitual es de 20-30 mg/kg/día como dosis única o bien dividida en 7,5 mg/kg cada 8 horas.”; “Niños menores de 8 semanas de edad: 15 mg/kg como dosis única diaria o dividida en 7,5 mg/kg cada 12 horas.”
  - Atual: “7,5 mg/kg 8/8 h.”
  - Proposto: Anaeróbios: >8 semanas a 12 anos 20–30 mg/kg/dia numa toma ou 7,5 mg/kg 8/8 h (até 40 mg/kg/dia nas infeções graves), 7–10 dias; <8 semanas 15 mg/kg/dia numa toma ou 7,5 mg/kg 12/12 h. Giardíase, amebíase e tricomoníase: doses por idade/peso conforme o RCM.
- `gr` (RCM 4.6): “Como el metronidazol atraviesa la barrera placentaria y no se dispone de datos suficientes para establecer la seguridad de su uso en el embarazo se debe valorar cuidadosamente los posibles riesgos/beneficios de su utilización.”
  - Atual: “Pode ser usado; evitar doses únicas altas no 1.º trimestre.”
  - Proposto: Atravessa a placenta e não há dados suficientes de segurança: avaliar cuidadosamente o risco/benefício. (Ficha atual: evitar doses únicas altas no 1.º trimestre; não consta do RCM, confirmar.)
- `al` (RCM 4.6): “El metronidazol se excreta en la leche humana por lo que debe evitarse la administración innecesaria del preparado durante el periodo de lactancia.”
  - Atual: (vazio)
  - Proposto: Excretado no leite materno; evitar a administração desnecessária durante a amamentação.

**A confirmar**

- `prec` (RCM 4.4, 4.5): “Las bebidas y medicamentos que contienen alcohol no deben consumirse durante el tratamiento con metronidazol al menos hasta un día después del mismo”; “Flagyl debe administrarse con precaución en pacientes con encefalopatía hepática.”
  - Atual: “Evitar álcool durante e até 48 h após (efeito tipo dissulfiram).”
  - Proposto: Evitar álcool durante e pelo menos 1 dia após (RCM); manter 48 h por prudência (não consta do RCM; confirmar). Tratamentos prolongados: hemograma e vigilância de neuropatia. Precaução na encefalopatia hepática e em doenças graves do SNC. Síndrome de Cockayne: evitar, salvo se o benefício superar o risco e sem alternativa, com testes hepáticos antes, durante e após. Suspender perante SSJ/NET/PEGA. Urina pode escurecer; interfere com doseamentos de ALT, AST, LDH, triglicéridos e glicose.
- `ir` (RCM 4.2, 4.4): Flagyl: “Puede recomendarse la reducción de la dosis de metronidazol en pacientes con insuficiencia renal, cuando no estén sometidos a diálisis”; IV B. Braun: “No se considera necesario reducir la dosis”
  - Atual: “Sem ajuste.”
  - Proposto: Oral: pode ser necessário reduzir a dose na IR sem diálise, com monitorização dos metabolitos; IV: redução geralmente desnecessária. Hemodiálise: administrar a dose após a sessão. (A confirmar no RCM português: as FT espanholas divergem.)
- `ih` (RCM 4.2, 4.4): IV B. Braun: “los pacientes con alteración hepática grave requerirán dosis más bajas”; Flagyl: “debe administrarse con precaución en pacientes con encefalopatía hepática”
  - Atual: “Doença grave: reduzir a dose para metade.”
  - Proposto: Insuficiência hepática grave: semivida prolongada, requer doses mais baixas (redução a metade não quantificada no RCM; confirmar). Encefalopatia hepática: precaução.

**Conforme**

- `ci` conforme (RCM Flagyl: “imidazoles”; IV: nitroimidazóis).
- `pos` anaeróbios 500 mg 8/8 h e tricomoníase 2 g dose única conformes.

**A confirmar / notas**

- `ir`: FT oral e IV divergem; `ih` “reduzir a metade” sem suporte quantitativo; `prec` álcool 24 h (RCM) vs 48 h (ficha).
- Vaginose 500 mg 12/12 h, C. difficile e H. pylori não constam do RCM; `apres` inclui gel vaginal, cujo RCM não foi consultado.
- Interações: `int` tem varfarina, álcool e lítio. Lacunas: dissulfiram, ciclosporina, tacrolímus, fenitoína/fenobarbital, 5-FU, bussulfano e fármacos `qt` (4.5).

## Tinidazol (`tinidazol`)

- **Sem fonte oficial: ficha não validada.** CIMA: apenas Tricolam (nreg 52568), sem ficha técnica (só prospeto). MRI Product Index: API inacessível (ver cabeçalho). Sem fonte.

## Albendazol (`albendazol`)

- Fonte: Eskazole 400 mg comprimidos, nreg 60407, FT de 02-12-2026, https://cima.aemps.es/cima/dochtml/ft/60407/FT_60407.html
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Desatualizado/incompleto**

- `ea` (RCM 4.8): “Muy frecuentes: aumento, de leve a moderado, de las enzimas hepáticas.”; “Muy raras: pancitopenia, anemia aplásica, agranulocitosis.”
  - Atual: “Dor abdominal, cefaleias; em tratamentos prolongados: ↑ transaminases, neutropenia, alopécia.”
  - Proposto: Muito frequentes: cefaleias, ↑ ligeiro a moderado das enzimas hepáticas; frequentes: tonturas, dor abdominal, náuseas, vómitos, febre, alopecia reversível; pouco frequentes: leucopenia, hipersensibilidade, hepatite; muito raros: pancitopenia, anemia aplástica, agranulocitose, eritema multiforme, SSJ.
- `ci` (RCM 4.3): “No se debe administrar albendazol durante el embarazo o en mujeres que se crea que puedan estar embarazadas”
  - Atual: “Gravidez.”
  - Proposto: Hipersensibilidade. Gravidez ou suspeita de gravidez.
- `prec` (RCM 4.2, 4.4): “se deben realizar pruebas de función hepática antes de comenzar cada ciclo de tratamiento y, al menos, cada dos semanas durante el mismo”; “Eskazole debe administrarse con las comidas para facilitar su absorción”
  - Atual: “Tratamentos prolongados: hemograma e transaminases. Com refeição gorda nas parasitoses tecidulares.”
  - Proposto: Tomar com as refeições (preferir refeição gorda nas parasitoses tecidulares: não consta da secção 4.2 consultada; confirmar). Transaminases e hemograma antes de cada ciclo e de 2 em 2 semanas (suspender se enzimas >2× LSN ou citopenia significativa). Mulheres em idade fértil: teste de gravidez negativo antes de cada ciclo e contraceção eficaz durante e até 1 mês após. Neurocisticercose: corticoides (1.ª semana) e anticonvulsivantes; pesquisar lesões retinianas.
- `pos` (RCM 4.2): “Pacientes con peso > 60 kg: Dosis diaria total de 800 mg, fraccionada en dos dosis de 400 mg durante un total de 28 días.”; “Pacientes con peso < 60 kg: Dosis diaria total de 15 mg/kg administrada en dos tomas fraccionadas iguales (dosis máxima de 800 mg/día)”; “de 7 a 30 días dependiendo de la respuesta”
  - Atual: “Parasitoses intestinais: 400 mg dose única (enterobíase: repetir após 2 semanas). / Neurocisticercose: 15 mg/kg/dia (máximo 800 mg) em 2 tomas, 8–30 dias. / Hidatidose: 400 mg 12/12 h, ciclos de 28 dias.”
  - Proposto: Equinococose quística: >60 kg 400 mg 12/12 h; <60 kg 15 mg/kg/dia em 2 tomas (máx. 800 mg/dia); ciclos de 28 dias, até 3 ciclos com 14 dias de pausa (pré-cirurgia: 2 ciclos). / Equinococose alveolar: mesma dose, ciclos de 28 dias com 14 dias de pausa; pode prolongar-se meses ou anos. / Neurocisticercose: mesma dose, 7–30 dias conforme a resposta (habitualmente 28 dias em quistos não parenquimatosos); 2.º ciclo após 14 dias de pausa. / Parasitoses intestinais: 400 mg dose única (enterobíase: repetir após 2 semanas) (não consta da FT consultada; confirmar).
- `ih` (RCM 4.2): “Los pacientes con resultados anormales de las pruebas de función hepática (transaminasas) antes de comenzar el tratamiento con albendazol deben ser evaluados con precaución”
  - Atual: “Precaução.”
  - Proposto: Metabolizado rapidamente no fígado para o sulfóxido ativo: avaliar com precaução se transaminases anormais antes do início; suspender se aumento significativo das enzimas ou citopenia clinicamente significativa.
- `ped` (RCM 4.2): “No se ha establecido la seguridad y eficacia de albendazol en niños menores de 6 años.”
  - Atual: “≥2 anos: 400 mg; 1–2 anos: 200 mg.”
  - Proposto: ≥6 anos: mesma dose do adulto (por peso). <6 anos: segurança e eficácia não estabelecidas. (Esquema da ficha atual para parasitoses intestinais — ≥2 anos 400 mg; 1–2 anos 200 mg — não consta da FT consultada; confirmar.)
- `al` (RCM 4.6): “No se dispone de información suficiente relativa a la excreción de albendazol en la leche materna. Por lo tanto, no se debe utilizar Eskazole durante la lactancia.”
  - Atual: (vazio)
  - Proposto: Sem dados suficientes sobre a excreção no leite: não usar durante a amamentação.

**A confirmar**

- `ind` (RCM 4.1): “Albendazol está indicado en adultos y niños de 6 años o más para el tratamiento de las siguientes infecciones helmínticas sistémicas”: equinococosis y neurocisticercosis
  - Atual: “Ascaridíase, enterobíase, ancilostomíase, tricuríase, estrongiloidíase (alternativa); neurocisticercose; hidatidose.”
  - Proposto: Hidatidose (equinococose quística e alveolar) e neurocisticercose, em adultos e crianças ≥6 anos. Parasitoses intestinais (ascaridíase, enterobíase, ancilostomíase, tricuríase, estrongiloidíase): não constam da FT consultada; confirmar no RCM português.

**Conforme**

- `gr` “Contraindicado” conforme com 4.3/4.6.
- `ir` “Sem ajuste” conforme com 4.2 (eliminação renal desprezável; vigiar).

**A confirmar / notas**

- A FT Eskazole não inclui as parasitoses intestinais (ascaridíase, enterobíase, etc.): confirmar no RCM do Zentel PT.
- `apres` inclui suspensão oral, cujo RCM não foi consultado.
- Interações: `int` só tem dexametasona. Lacunas: cimetidina, praziquantel (↑); ritonavir, fenitoína, carbamazepina, fenobarbital (↓).

## Mebendazol (`mebendazol`)

- Fonte: Lomper 100 mg comprimidos, nreg 51200, FT de 20-08-2026, https://cima.aemps.es/cima/dochtml/ft/51200/FT_51200.html
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Desatualizado/incompleto**

- `ea` (RCM 4.4, 4.8): “Se han notificado casos raros de alteraciones reversibles de la función hepática, hepatitis y neutropenia ... en dosis estándar”; “Muy raras: Convulsiones”
  - Atual: “Dor abdominal, diarreia; raramente neutropenia e hepatite com doses altas.”
  - Proposto: Dor abdominal e diarreia (sobretudo com expulsão elevada de parasitas); muito raros: agranulocitose/neutropenia, hipersensibilidade (anafilaxia), convulsões (incl. crianças <1 ano), alterações reversíveis da função hepática/hepatite, SSJ/NET (associação com metronidazol).
- `prec` (RCM 4.2, 4.4, 4.5): “Se debe evitar el uso concomitante de mebendazol y metronidazol.”; “Para reducir el riesgo de asfixia, se debe considerar Lomper suspensión oral para los pacientes, como por ejemplo los niños, que no pueden tragar comprimidos.”
  - Atual: (vazio)
  - Proposto: Evitar a associação com metronidazol (SSJ/NET). Risco de asfixia com comprimidos em crianças: preferir suspensão. Convulsões muito raras em crianças. Com ou sem alimentos. Cimetidina: ajustar a dose.
- `intx` (RCM 4.4, 4.5): “La cimetidina podría inhibir el metabolismo hepático de mebendazol, lo que implicaría un incremento de los niveles plasmáticos de este medicamento.”
  - Atual: (vazio)
  - Proposto: Cimetidina pode inibir o metabolismo hepático do mebendazol (↑ níveis; ajustar a dose). Evitar o metronidazol (SSJ/NET).
- `pos` (RCM 4.2): “Se recomienda repetir el tratamiento después de 2 y 4 semanas, especialmente en programas de erradicación.”
  - Atual: “Enterobíase: 100 mg dose única, repetir após 2–3 semanas. / Outras: 100 mg 12/12 h, 3 dias.”
  - Proposto: Enterobíase: 100 mg dose única; repetir às 2 e 4 semanas. / Tricuríase, ascaridíase, ancilostomíase, necatoríase e parasitoses mistas: 100 mg 12/12 h, 3 dias consecutivos.
- `ped` (RCM 4.2, 4.4): “Debido a la falta de suficientes datos de seguridad, Lomper no debe utilizarse en niños menores de 1 año de edad.”
  - Atual: “≥2 anos: dose de adulto.”
  - Proposto: ≥2 anos: dose de adulto. 1–2 anos: usar só se o benefício justificar o risco (sem recomendação posológica). <1 ano: não usar.
- `al` (RCM 4.6): “se debe tener precaución al administrar Lomper a mujeres que estén dando el pecho.”
  - Atual: (vazio)
  - Proposto: Pequena quantidade presente no leite materno; precaução.

**Conforme**

- `ci` conforme com 4.3.
- `gr` “Evitar no 1.º trimestre” compatível com 4.6.1.
- `pos` “Outras: 100 mg 12/12 h, 3 dias” conforme.
- `int` metronidazol conforme com 4.4/4.5.

**A confirmar / notas**

- `ir`/`ih`: RCM omisso; confirmar.
- Marca portuguesa (Pantelmin) não avaliada.
- Interações: Lacuna: cimetidina (4.5).

## Ivermectina (`ivermectina`)

- Fonte: Ivercare 3 mg comprimidos EFG, nreg 86297, FT de 08-01-2025, https://cima.aemps.es/cima/dochtml/ft/86297/FT_86297.html (sem medicamento de referência comercializado com FT; escolhido um genérico)
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Tratamiento de estrongiloidisosis gastrointestinal (anguiluliasis) / ... filariosis linfática debido a Wuchereria bancrofti / ... sarna sarcóptica humana”
  - Atual: “Estrongiloidíase, sarna (incluindo crostosa, com tratamento tópico), oncocercose, larva migrans cutânea.”
  - Proposto: Estrongiloidíase gastrointestinal; microfilarémia por Wuchereria bancrofti (filaríase linfática); sarna sarcóptica humana com diagnóstico clínico e/ou parasitológico. Oncocercose e larva migrans cutânea: não constam do RCM consultado; confirmar.
- `ea` (RCM 4.4, 4.8): “Raras: Encepalopatía”; “Se han observado reacciones adversas cutáneas graves (RACG), como síndrome de Stevens-Johnson (SSJ) y necrolisis epidérmica tóxica (NET)”
  - Atual: “Prurido e exantema (reação de Mazzotti na oncocercose), tonturas, náuseas; encefalopatia grave em doentes com microfilaremia elevada de Loa loa.”
  - Proposto: Frequentes: ↑ transaminases, leucopenia, dor abdominal, diarreia, náuseas, vómitos, anorexia, tonturas, vertigens, tremor, sonolência; raros: encefalopatia (sobretudo com microfilarémia de Loa loa elevada); reação de Mazzotti na oncocercose; reações cutâneas graves (SSJ/NET).
- `prec` (RCM 4.2, 4.4): “no debería comerse nada durante un periodo de tiempo de dos horas anterior y posterior a su administración”; “La seguridad del medicamento en pacientes pediátricos con un peso corporal inferior a 15 kg no se ha determinado.”
  - Atual: “Tomar em jejum, com água.”
  - Proposto: Dose única com água, em jejum; nada de comida 2 h antes e depois. <15 kg: segurança não determinada. Zonas endémicas de Loa loa: medidas especiais antes do tratamento (microfilarémia elevada ↑ risco de efeitos graves). Imunodeprimidos: eficácia/posologia na estrongiloidíase não determinadas. Suspender e não reiniciar perante SSJ/NET. Não associar a dietilcarbamazina em tratamento em massa (África).
- `pos` (RCM 4.2): “La posología recomendada es una única dosis oral de 200 microgramos de ivermectina por cada kilogramo del peso corporal.”; “es posible que sea necesario administrar una segunda dosis, una vez transcurridos entre 8 y 15 días del tratamiento con ivermectina”
  - Atual: “200 µg/kg dose única (estrongiloidíase: 1–2 dias; sarna: repetir após 7–14 dias).”
  - Proposto: Estrongiloidíase: 200 µg/kg dose única (comp. 3 mg: 15–24 kg 1; 25–35 kg 2; 36–50 kg 3; 51–65 kg 4; 66–79 kg 5; ≥80 kg 6). (1–2 dias: não consta do RCM; confirmar.) / Sarna: 200 µg/kg dose única; 2.ª dose em ≤2 semanas só se novas lesões ou exame parasitológico positivo; sarna crostosa: 2.ª dose após 8–15 dias e/ou tratamento tópico. / Filaríase linfática (W. bancrofti): 150–200 µg/kg cada 6 meses (300–400 µg/kg cada 12 meses quando só for possível 1 vez/ano). / Oncocercose e larva migrans cutânea: 200 µg/kg (não constam do RCM consultado; confirmar).
- `ped` (RCM 4.2, 4.4): “En niños menores de 6 años, los comprimidos deberían triturarse antes de ser ingeridos.”
  - Atual: “≥15 kg: 200 µg/kg.”
  - Proposto: ≥15 kg: 200 µg/kg dose única. <15 kg: segurança não determinada. <6 anos: triturar os comprimidos antes de engolir.
- `gr` (RCM 4.6): “La ivermectina tan solo debería usarse en casos estrictamente necesarios.”
  - Atual: “Evitar.”
  - Proposto: Usar só em casos estritamente necessários (≈300 grávidas sem efeitos adversos no 1.º trimestre; toxicidade reprodutiva em animais).
- `al` (RCM 4.6): “La leche materna contiene menos del 2 % de la dosis de ivermectina administrada.”
  - Atual: (vazio)
  - Proposto: Menos de 2% da dose passa para o leite; segurança em recém-nascidos não determinada; só se o benefício superar o risco para o lactente.

**Formato**

- `ci` (RCM 4.3): “Hipersensibilidad al principio activo o a alguno de los excipientes incluidos en la sección 6.1.”
  - Atual: “Idade <15 kg; doentes de zonas endémicas de Loa loa sem pesquisa de microfilaremia.”
  - Proposto: Hipersensibilidade à ivermectina ou aos excipientes.

**Conforme**

- `gr` “Evitar” compatível com 4.6 (“tan solo debería usarse en casos estrictamente necesarios”).
- `ped` “≥15 kg: 200 µg/kg” conforme.

**A confirmar / notas**

- `ir`/`ih`: RCM omisso (4.2 só refere prudência em idosos); confirmar.
- `int` varfarina: o RCM refere “No se ha realizado ningún estudio sobre la interacción”: confirmar a origem.
- Sem medicamento de referência em Espanha: usado genérico (Ivercare).
- Interações: Sem lacunas face ao RCM (4.5 sem interações).

## Hidroxicloroquina (`hidroxicloroquina`)

- Fonte: Dolquine 200 mg comprimidos revestidos, nreg 74904, FT de 17-10-2023, https://cima.aemps.es/cima/dochtml/ft/74904/FT_74904.html
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Erro clínico**

- `ped` (RCM 4.1, 4.2, 4.3): “Tratamientos prolongados en niños.” (contraindicación); “Dolquine no debe administrarse a niños con un peso inferior a 31 kg”
  - Atual: “≤5 mg/kg/dia.”
  - Proposto: Artrite reumatoide e lúpus: sem indicação pediátrica; tratamentos prolongados em crianças contraindicados. Malária (≥12 anos; 9–11 anos com >31 kg): profilaxia 6,5 mg/kg/semana (peso ideal; máx. dose de adulto); tratamento 13 mg/kg (máx. 800 mg), depois 6,5 mg/kg (máx. 400 mg) às 6, 24 e 48 h.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Tratamiento de artritis reumatoide aguda o crónica. Tratamiento de lupus eritematoso sistémico y discoide crónico. Profilaxis y tratamiento de malaria no complicada”
  - Atual: “Lúpus eritematoso, artrite reumatoide, outras doenças autoimunes.”
  - Proposto: Adultos: artrite reumatoide; lúpus eritematoso sistémico e discoide crónico; profilaxia e tratamento da malária não complicada por espécies sensíveis (alternativa à cloroquina). Adolescentes ≥12 anos e crianças 9–11 anos >31 kg: apenas malária. Outras doenças autoimunes: não consta do RCM; confirmar.
- `ea` (RCM 4.4, 4.8): “La retinopatía es rara pero es una reacción adversa grave ya que puede causar ceguera”; “Hipoglucemia (ver sección 4.4).”; “Raras: Cardiomiopatía”
  - Atual: “Retinopatia (dependente da dose cumulativa), QT longo e cardiomiopatia, hipoglicemia, distúrbios GI, exantema, alterações neuropsiquiátricas.”
  - Proposto: Frequentes: perturbações GI, cefaleias, alterações da córnea e da acomodação, perda de apetite e de peso; hipoglicemia; raros: retinopatia (dose cumulativa; pode causar cegueira), cardiomiopatia, neuromiopatia; discrasias (pancitopenia, agranulocitose, anemia aplástica); alterações psiquiátricas (incl. comportamento suicida); hepatotoxicidade (DILI); exantema, psoríase, reações cutâneas graves (SSJ, NET, DRESS, PEGA); convulsões.
- `ci` (RCM 4.3): “Presencia de alteraciones de la agudeza o del campo visual. Tratamientos prolongados en niños.”
  - Atual: “Maculopatia preexistente.”
  - Proposto: Hipersensibilidade a hidroxicloroquina, a outras 4-aminoquinoleínas (ex.: cloroquina) ou aos excipientes. Alterações da acuidade ou do campo visual. Tratamentos prolongados em crianças.
- `intx` (RCM 4.5): “Arteméter/lumefantrina: el uso simultáneo con hidroxicloroquina debe evitarse.”; “Moxifloxacino: el uso simultáneo puede incrementar el riesgo de arritmia ventricular.”
  - Atual: (vazio)
  - Proposto: Evitar: artemeter-lumefantrina; mefloquina (convulsões, QTc); moxifloxacina (arritmia ventricular); natalizumab; agalsidase; vacinas vivas atenuadas (até 3 meses após). Antiácidos e caulino: espaçar ≥4 h. Insulina e antidiabéticos: ↓ doses. Digoxina: ↑ níveis. Betabloqueantes (exceto atenolol): ↓ metabolismo. Fenotiazinas, tacrolímus (QTc), ciclosporina e dapsona (hemólise): monitorizar. Cimetidina: ↑ níveis.
- `pos` (RCM 4.2): “Dosis inicial: 400 a 600 mg (2 a 3 comprimidos recubiertos) al día”; “Adultos: 400 mg (2 comprimidos recubiertos) una vez por semana”; “Primera dosis: 800 mg. Segunda dosis: 400 mg 6 horas después de la primera dosis.”
  - Atual: “200–400 mg/dia (máximo 5 mg/kg/dia).”
  - Proposto: Artrite reumatoide: início 400–600 mg/dia; manutenção 200–400 mg/dia (suspender se sem melhoria aos 6 meses). / Lúpus: início 400 mg/dia (ou 200 mg 12/12 h); manutenção 200–400 mg/dia. / Máximo em tratamento prolongado: 6,5 mg/kg/dia de sulfato (peso ideal). / Malária – profilaxia: 400 mg 1 vez/semana, iniciada 2 semanas antes e até 4 semanas após a saída da zona endémica. / Malária não complicada – tratamento: 800 mg, depois 400 mg às 6, 24 e 48 h (total 2000 mg). (Doses expressas em sulfato; resistência frequente de P. falciparum à cloroquina.)
- `gr` (RCM 4.6): “Como medida de precaución, es preferible evitar su uso durante el embarazo.”; “en pacientes con lupus eritematoso la retirada de hidroxicloroquina antes o durante el embarazo se ha asociado con un incremento en la actividad de la enfermedad”
  - Atual: “Pode ser mantida (lúpus).”
  - Proposto: Evitar, exceto se o benefício individual superar o risco (estudo de coorte: RR de malformações 1,33 com ≥400 mg/dia no 1.º trimestre); na malária aguda e no lúpus a retirada pode ser desfavorável (agravamento da atividade da doença); manter só com benefício claro.
- `al` (RCM 4.6): “Dolquine no debe utilizarse durante la lactancia a menos que su médico considere que los beneficios superan los riesgos.”
  - Atual: (vazio)
  - Proposto: Excretada no leite (0,0005–2% da dose materna); não usar na amamentação, salvo se o benefício superar o risco.

**A confirmar**

- `prec` (RCM 4.2, 4.4): “La dosis máxima diaria para tratamiento de larga duración es de 6,5 mg/kg de peso corporal ideal”; “deberá realizarse un examen oftálmico inicial y periódico (trimestral)”
  - Atual: “Dose ≤5 mg/kg/dia (peso real). Exame oftalmológico basal e anual após 5 anos (antes, se fatores de risco).”
  - Proposto: Dose máxima em tratamento prolongado: 6,5 mg/kg/dia de sulfato (= 5 mg/kg/dia de base) do peso corporal IDEAL (RCM); a ficha atual refere peso real: RG decidir. Exame oftalmológico basal e periódico (RCM: trimestral; ficha: anual após 5 anos, antes se fatores de risco; confirmar). Hipoglicemia grave possível (com ou sem antidiabéticos). Hemograma e transaminases; miopatia; precaução em défice de G6PD, porfiria, miastenia, epilepsia, psoríase. Reativação de hepatite B com imunossupressores. Tomar com refeição ou leite.

**Conforme**

- `tags` `qt` coerente com 4.5 (mefloquina, moxifloxacina, tacrolímus).
- `int` digoxina e antidiabéticos conformes com 4.5.

**A confirmar / notas**

- Peso ideal vs real e rastreio oftalmológico: RG decidir (ver pontos).
- `ir` “Reduzir a dose”: 4.2 só refere que “puede ser necesario ajustar la dosis”; sem escalões de ClCr no RCM.
- FT de 2023, anterior às dos genéricos; confirmar RCM português mais recente.
- Interações: Lacunas: artemeter-lumefantrina (“debe evitarse”; também falta a reciprocidade em `artemeter-lumefantrina`), mefloquina, moxifloxacina, natalizumab, vacinas vivas, antiácidos/caulino, betabloqueantes, fenotiazinas, tacrolímus, dapsona.

## Artemeter + lumefantrina (`artemeter-lumefantrina`)

- **Sem fonte oficial: ficha não validada.** CIMA: sem resultados (arteméter, lumefantrina, Riamet). MRI: API inacessível. Sem fonte. Nota com base noutra fonte: a FT Dolquine (4.5) refere que a associação de hidroxicloroquina com arteméter/lumefantrina “debe evitarse”; `int` desta ficha não menciona hidroxicloroquina/cloroquina.

## Nitrofurantoína (`nitrofurantoina`)

- Fonte: Furantoína 50 mg comprimidos, nreg 22974, FT de 28-02-2019, https://cima.aemps.es/cima/dochtml/ft/22974/FT_22974.html (FT de 2019 (a mais antiga do lote); formulação diferente da ficha (macrocristais))
- A ficha não tem `fonte`, `rcm` nem `al`: propostos.

**Erro clínico**

- `ind` (RCM 4.1, 4.4): “Furantoína comprimidos está indicada en el tratamiento de la cistitis aguda ..., en niñas mayores de 6 años, adolescentes y mujeres adultas.”; “su uso es incompatible con el tratamiento profiláctico de las infecciones urinarias recidivantes”
  - Atual: “Cistite aguda não complicada; profilaxia de ITU recorrente.”
  - Proposto: Cistite aguda não complicada em mulheres adultas, adolescentes e raparigas >6 anos. Não indicada em homens, infeções urinárias altas, bacteriemia ou sépsis. Profilaxia de ITU recorrente: o RCM espanhol declara o uso prolongado incompatível com a profilaxia (confirmar no RCM português antes de manter).
- `prec` (RCM 4.4): “por lo que su uso es incompatible con el tratamiento profiláctico de las infecciones urinarias recidivantes”; “Se han producido casos de neuropatías periféricas graves e irreversibles por lo que se recomienda interrumpir el tratamiento en caso de aparición de los primeros síntomas neurológicos (parestesias).”
  - Atual: “Em profilaxia prolongada vigiar função pulmonar e hepática.”
  - Proposto: Com alimentos ou leite. Ciclo ≤7 dias: o uso prolongado associa-se a reações pulmonares (fibrose, pneumonite) e hepáticas graves e a neuropatia periférica irreversível; suspender perante sintomas respiratórios, hepáticos, de hipersensibilidade ou parestesias. Precaução na doença pulmonar/hepática, anemia, diabetes, desequilíbrio eletrolítico e défice de vitaminas B/ácido fólico. Urina amarelada ou acastanhada; falsos positivos na glicosúria.
- `pos` (RCM 4.2, 4.3): “50-100 mg (1-2 comprimidos) cada 8 horas durante 5-7 días”; “Tratamientos prolongados, continuos (>7 días) o intermitentes”
  - Atual: “Cistite: 100 mg 12/12 h (libertação modificada) ou 50–100 mg 6/6 h, 5 dias. / Profilaxia: 50–100 mg ao deitar.”
  - Proposto: Cistite aguda não complicada (mulheres): 50–100 mg 8/8 h, 5–7 dias (comprimidos). Libertação modificada: 100 mg 12/12 h, 5 dias (não consta da FT consultada; confirmar). / Profilaxia: 50–100 mg ao deitar (a FT consultada contraindica tratamentos prolongados >7 dias; confirmar no RCM português antes de manter).

**Desatualizado/incompleto**

- `ci` (RCM 4.3): “Tratamientos prolongados, continuos (>7 días) o intermitentes (ver sección 4.4).”; “Insuficiencia renal con un aclaramiento de creatinina <45 ml/min”; “Porfiria aguda.”
  - Atual: “Défice de G6PD; gravidez no termo (38–42 semanas); idade <3 meses; insuficiência renal significativa.”
  - Proposto: Hipersensibilidade a nitrofurantoína/nitrofuranos. Tratamentos prolongados, contínuos ou intermitentes (>7 dias). ClCr <45 mL/min. Porfiria aguda. Défice de G6PD. Últimas 2 semanas de gravidez (ficha atual: no termo, 38–42 semanas; confirmar). Idade <3 meses.
- `intx` (RCM 4.5): “Los inhibidores de la anhidrasa carbónica (acetazolamida, diclorofenamida) y los medicamentos que favorecen la alcalinización de la orina (citrato potásico, bicarbonato sódico) disminuyen la actividad antibacteriana de la nitrofurantoína.”
  - Atual: (vazio)
  - Proposto: Antiácidos (trissilicato de magnésio) ↓ absorção: espaçar ≥2 h. Probenecida e sulfimpirazona ↓ excreção renal. Acetazolamida, diclorfenamida e alcalinizantes da urina (citrato, bicarbonato) ↓ atividade antibacteriana. Quinolonas: possível antagonismo. Alimentos ↑ absorção.
- `ir` (RCM 4.2, 4.3): “La nitrofurantoína está contraindicada en pacientes con un aclaramiento de creatinina (CrCL) inferior a 45/ml/min. Puede considerarse su administración en pacientes con un aclaramiento de creatinina situado entre 30-44 ml/min. exclusivamente en casos de antecedentes o sospecha de infección por microorganismos multirresistentes”
  - Atual: “TFG 30–44: apenas curso curto se não houver alternativa; <30: contraindicada.”
  - Proposto: ClCr 30–44: apenas se antecedentes ou suspeita de microrganismos multirresistentes, após avaliar o benefício/risco; <30: contraindicada.
- `ped` (RCM 4.2, 4.3): “La dosis recomendada es de 5-7 mg/kg de peso por día, sin superar la dosis de adulto, repartidas en cuatro tomas durante 5-7 días.”
  - Atual: “≥3 meses: 3 mg/kg/dia em 4 tomas; profilaxia 1 mg/kg ao deitar.”
  - Proposto: Raparigas >6 anos e adolescentes: 5–7 mg/kg/dia em 4 tomas, 5–7 dias, sem exceder a dose de adulto. <6 anos: comprimidos inadequados (usar suspensão). <3 meses: contraindicada. (Esquema da ficha atual — ≥3 meses 3 mg/kg/dia; profilaxia 1 mg/kg ao deitar — não consta da FT consultada; confirmar.)
- `al` (RCM 4.6): “el uso de este antibiótico debe ser evitado por la madre en caso lactantes menores de tres meses por el riesgo de hemolisis”
  - Atual: (vazio)
  - Proposto: Vestígios no leite materno: evitar em lactentes <3 meses (hemólise) e em lactentes com suspeita ou diagnóstico de défice de G6PD.

**A confirmar**

- `gr` (RCM 4.6): “su uso debe evitarse en las dos últimas semanas de embarazo por el riesgo de anemia hemolítica fetal”
  - Atual: “Evitar no termo.”
  - Proposto: Pode ser usada, exceto nas últimas 2 semanas de gravidez (risco de anemia hemolítica fetal); sem teratogenicidade demonstrada. (Ficha atual: evitar no termo; confirmar o limite no RCM português.)

**Conforme**

- `ih` “Precaução” compatível com 4.4.
- `ea` coerente com 4.8 (pulmonar, hepática, neuropatia).
- `ci` G6PD e idade <3 meses conformes.

**A confirmar / notas**

- Formulação: FT = comprimidos 50 mg de libertação imediata; ficha = macrocristais/libertação modificada (regime 100 mg 12/12 h). Confirmar no RCM português.
- `gr`: limite “no termo (38–42 semanas)” vs “últimas 2 semanas”.
- FT de 2019.
- Interações: `int` só tem antiácidos. Lacunas: probenecida/sulfimpirazona, acetazolamida, alcalinizantes da urina, quinolonas.

## Ampicilina (`ampicilina`)

- **Sem fonte oficial: ficha não validada.** Sem FT no CIMA (indicado no pedido). MRI Product Index: API inacessível (ver cabeçalho). Sem fonte; nenhuma correção proposta.

## Flucloxacilina (`flucloxacilina`)

- **Sem fonte oficial: ficha não validada.** Sem FT no CIMA (indicado no pedido). MRI Product Index: API inacessível (ver cabeçalho). Sem fonte; nenhuma correção proposta.

## Pontos para o RG decidir

- Hidroxicloroquina: limite de dose (RCM: 6,5 mg/kg de sulfato = 5 mg/kg de base, peso corporal ideal; ficha: 5 mg/kg peso real) e periodicidade do rastreio oftalmológico (RCM: trimestral; ficha: anual após 5 anos).
- Nitrofurantoína: manter ou retirar a profilaxia de ITU recorrente (RCM espanhol: incompatível; contraindicados tratamentos >7 dias); formulação (comprimidos vs macrocristais); limiar renal ClCr <45 (30–44 só com multirresistência).
- Terbinafina: posologia pediátrica (RCM espanhol: não recomendada) e texto inconsistente de ajuste renal.
- Albendazol: a FT Eskazole só cobre hidatidose e neurocisticercose; as parasitoses intestinais (e a posologia pediátrica <6 anos) dependem do RCM português.
- Metronidazol: intervalo pós-álcool (24 h no RCM vs 48 h na ficha), regime de vaginose, ajuste renal (FT oral vs IV) e hepático.
- Aciclovir: 400 mg 8/8 h oral e duração da encefalite (10 dias na FT IV vs 14–21 dias na ficha).
- Nistatina e oseltamivir: manter ou retirar as indicações/condições que não constam do RCM (profilaxia em imunodeprimidos, esofágica; vacina viva intranasal; início em doentes graves após 48 h).
- Ivermectina: estrongiloidíase em 1–2 dias (RCM: dose única) e indicações oncocercose/larva migrans (fora do RCM).
- Fonte: usar FT espanhola como proxy do RCM PT é limitação; formulações da ficha não cobertas (itraconazol solução oral, albendazol suspensão, metronidazol gel vaginal, nitrofurantoína macrocristais).

## Resumo em números

- Fichas revistas: 15 (11 com fonte; 4 sem fonte: tinidazol, artemeter-lumefantrina, ampicilina, flucloxacilina).
- Discrepâncias com proposta de correção (excl. `fonte`/`rcm`): 96 — Erro clínico 4; Desatualizado/incompleto 82; Formato 2; A confirmar 8.
- Erros clínicos: hidroxicloroquina `ped` (1); nitrofurantoína `ind`, `prec`, `pos` (3).
- Campos em falta: `fonte` e `rcm` em 15/15 fichas (propostos para 11); `al` em 15/15 (proposto para 11).
- Entradas no bloco JSON: 118.

## Correções (JSON)

```json
[
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Dermatofitias e onicomicoses, candidíase, pitiríase versicolor, aspergilose e micoses endémicas.",
    "proposto": "Cápsulas: candidíase vulvovaginal, pitiríase versicolor, dermatofitoses, queratite fúngica e candidíase oral; onicomicoses por dermatófitos e/ou leveduras; aspergilose e candidíase sistémicas; criptococose (incl. meningite, quando a 1.ª linha é inadequada ou ineficaz); histoplasmose, esporotricose, paracoccidioidomicose, blastomicose e outras micoses sistémicas ou tropicais.",
    "rcm_secao": "4.1",
    "citacao": "“Candidiasis vulvovaginal, pitiriasis versicolor, dermatofitosis, queratitis fúngica y candidiasis oral”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Náuseas, cefaleias, hepatotoxicidade, insuficiência cardíaca, hipocaliemia, neuropatia.",
    "proposto": "Cefaleias, dor abdominal, náuseas; diarreia, vómitos, obstipação, exantema, urticária, alterações menstruais; raros: insuficiência cardíaca congestiva, hepatotoxicidade grave (incl. insuficiência hepática aguda fatal), pancreatite, perda auditiva, neuropatia periférica, hipocaliemia, angioedema/anafilaxia, SSJ/NET.",
    "rcm_secao": "4.8",
    "citacao": "“dolor de cabeza, dolor abdominal y náuseas”; “Hepatotoxicidad grave (incluyendo casos de insuficiencia hepática muy grave)”; “Pérdida auditiva permanente o transitoria”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Insuficiência cardíaca; substratos do CYP3A4 com risco grave (sinvastatina, lovastatina, ticagrelor, colchicina na IR/IH, etc.); gravidez.",
    "proposto": "Hipersensibilidade. Insuficiência cardíaca congestiva ou antecedentes (exceto infeções que ameacem a vida ou outras infeções graves). Gravidez (exceto risco de vida) e mulheres em idade fértil sem contraceção eficaz. Coadministração com substratos do CYP3A4 listados no RCM (ex.: alcaloides do ergot, dabigatrano, ticagrelor, sinvastatina, lovastatina, quinidina, disopiramida, dofetilida, dronedarona, ranolazina, ivabradina, domperidona, cisaprida, pimozida, sertindol, quetiapina, midazolam oral, triazolam, irinotecano; colchicina na IR/IH).",
    "rcm_secao": "4.3",
    "citacao": "“Itraconazol no debe ser administrado a pacientes con evidencia de disfunción ventricular tales como insuficiencia cardiaca congestiva (ICC) o antecedente de ICC excepto para el tratamiento de infecciones en las que peligra la vida del paciente”; “Itraconazol no debe usarse durante el embarazo (excepto en casos que supongan una amenaza para la vida)”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Cápsulas com refeição; solução oral em jejum. Transaminases em tratamentos longos.",
    "proposto": "Cápsulas inteiras, imediatamente após refeição; não intermutáveis com a solução oral (exposição maior com a solução). Solução oral em jejum (não consta da FT consultada, que só cobre cápsulas; confirmar). Vigiar função hepática (evitar iniciar se enzimas elevadas ou doença hepática ativa, salvo situação grave) e sinais de insuficiência cardíaca. Hipoacidez gástrica: cápsulas com bebida ácida; antiácidos ≥2 h antes ou depois. Contraceção eficaz até à menstruação seguinte ao fim do tratamento. Não iniciar até 2 semanas após indutores do CYP3A4.",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“No se recomienda intercambiar itraconazol cápsulas e itraconazol solución oral.”; “No se debe usar itraconazol hasta 2 semanas después de la suspensión del tratamiento con agentes inductores del CYP3A4”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "",
    "proposto": "Inibidor potente do CYP3A4: ver contraindicações. Antiácidos, anti-H2 e IBP ↓ absorção das cápsulas (usar com precaução; espaçar antiácidos ≥2 h). Indutores do CYP3A4 (rifampicina, rifabutina, fenitoína, fenobarbital, carbamazepina, hipericão) ↓ níveis: evitar. Bloqueadores dos canais de cálcio: efeito inotrópico negativo aditivo e ↑ níveis; risco de insuficiência cardíaca.",
    "rcm_secao": "4.4, 4.5",
    "citacao": "“Antiácidos (aluminio, calcio, magnesio o bicarbonato de sodio), Antagonistas del receptor-H2, Inhibidores de la bomba de protones: Cmáx de itraconazol ↓, AUC ↓ Usar con precaución”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "100–200 mg 1–2 vezes/dia.\nOnicomicose: 200 mg 12/12 h, 1 semana por mês (2 pulsos mãos, 3 pés).",
    "proposto": "Dermatofitoses: 200 mg/dia 7 dias ou 100 mg/dia 15 dias; tinea pedis/manus: 200 mg 12/12 h 7 dias ou 100 mg/dia 30 dias.\nPitiríase versicolor: 200 mg/dia, 7 dias.\nCandidíase vulvovaginal: 200 mg 12/12 h, 1 dia, ou 200 mg/dia, 3 dias.\nCandidíase oral: 100 mg/dia, 15 dias (pode ser necessário duplicar em imunodeprimidos).\nQueratite fúngica: 200 mg/dia, 21 dias.\nOnicomicose (pulsátil): 200 mg 12/12 h, 1 semana por mês (2 pulsos mãos, 3 pés).\nOnicomicose (contínua, pés): 200 mg/dia, 3 meses.\nMicoses sistémicas: 100–200 mg/dia (200 mg 12/12 h na doença invasiva/disseminada, meningite criptocócica, esporotricose extracutânea); 2 meses a 1 ano conforme a infeção.",
    "rcm_secao": "4.2",
    "citacao": "“En zonas altamente queratinizadas como tinea pedis y tinea manus se requieren 200 mg dos veces al día durante 7 días, o 100 mg al día durante 30 días.”; “Dos cápsulas al día (200 mg 1 vez al día) durante 3 meses.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Sem ajuste (oral).",
    "proposto": "Dados limitados; a exposição pode ser menor na IR. Precaução e considerar ajuste da dose.",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“La exposición a itraconazol puede ser menor en algunos pacientes con insuficiencia renal, por lo que se debe tener precaución cuando este fármaco se administre en estos pacientes y se debe considerar ajustar la dosis”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Precaução.",
    "proposto": "Dados limitados: precaução e monitorização cuidadosa; semivida prolongada em cirróticos. Desaconselhado iniciar se enzimas hepáticas elevadas ou doença hepática ativa, salvo situação grave.",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“Los datos disponibles sobre el uso de itraconazol oral en pacientes con insuficiencia hepática son limitados, por lo que se deberá tener cuidado cuando este fármaco se administre en estos pacientes”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "Uso limitado.",
    "proposto": "Não recomendado, salvo se o benefício superar o risco (dados limitados).",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“no se recomienda su uso en niños a menos que el posible beneficio supere el posible riesgo”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Contraindicado.",
    "proposto": "Não usar, exceto em situações que ameacem a vida e em que o benefício materno supere o risco fetal. Contraceção eficaz até à menstruação seguinte ao fim do tratamento.",
    "rcm_secao": "4.3, 4.6",
    "citacao": "“Itraconazol no se debe usar durante el embarazo excepto en casos que suponen una amenaza para la vida, en los que el posible beneficio para la madre supere el posible riesgo para el feto.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Pequena quantidade excretada no leite materno; ponderar benefício/risco; em caso de dúvida, não amamentar.",
    "rcm_secao": "4.6",
    "citacao": "“Una pequeña cantidad de itraconazol se excreta en la leche materna.”; “En caso de duda la paciente no debería de amamantar.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nistatina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Candidíase oral e esofágica superficial; profilaxia em imunodeprimidos.",
    "proposto": "Candidíase oral e intestinal; candidíase esofágica superficial e profilaxia em imunodeprimidos (não constam do RCM; confirmar).",
    "rcm_secao": "4.1",
    "citacao": "“Candidiasis oral / Candidiasis intestinal”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nistatina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Náuseas, diarreia com doses altas.",
    "proposto": "Poucos frequentes: náuseas, vómitos, desconforto gastrointestinal e diarreia (sobretudo com doses altas); exantema/urticária, hipersensibilidade, angioedema; muito raramente síndrome de Stevens-Johnson.",
    "rcm_secao": "4.8",
    "citacao": "“náuseas, vómitos, malestar gastrointestinal y diarrea, especialmente con dosis altas.”; “Muy ocasionalmente, se ha manifestado el síndrome de Stevens-Johnson.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nistatina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Bochechar e engolir; manter 48 h após resolução.",
    "proposto": "Agitar bem; candidíase oral: manter na boca o máximo de tempo (vários minutos) antes de engolir. Manter 48 h após desaparecimento dos sintomas; reavaliar se agravar ou persistir após 14 dias. Não usar em infeções fúngicas sistémicas. Confirmar o diagnóstico (KOH/cultura). Contém sacarose, etanol e parabenos.",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“El régimen de dosificación de la suspensión oral de nistatina debe continuarse durante al menos 48 horas después de la desaparición de los síntomas”; “MYCOSTATIN no se debe utilizar en el tratamiento de las infecciones fúngicas sistémicas.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nistatina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "Sem interações clinicamente relevantes (absorção sistémica desprezável).",
    "proposto": "Após a toma não usar modificadores do trânsito intestinal nem outros fármacos que isolem a mucosa da nistatina (↓ efeito terapêutico). Sem interações sistémicas relevantes.",
    "rcm_secao": "4.5",
    "citacao": "“no se deben usar modificadores del tránsito intestinal o cualquier otro medicamento que pueda aislar la mucosa de la nistatina, ya que el efecto terapéutico del principio activo puede verse disminuido”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nistatina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "4–6 mL 4 vezes/dia, 7–14 dias.",
    "proposto": "Candidíase oral: 250 000–500 000 UI (2,5–5 mL) a cada 6–12 h.\nCandidíase intestinal: 500 000–1 000 000 UI (5–10 mL) a cada 6 h.\nManter ≥48 h após resolução dos sintomas; reavaliar se agravar ou persistir após 14 dias.",
    "rcm_secao": "4.2",
    "citacao": "“Candidiasis oral: 250.000 - 500.000 UI (2,5 - 5 ml) cada 6-12 horas. Candidiasis intestinal: 500.000 - 1.000.000 UI (5 - 10 ml) cada 6 horas.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nistatina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "Lactentes: 1–2 mL 4 vezes/dia.",
    "proposto": "Candidíase oral: >1 ano 250 000–500 000 UI (2,5–5 mL) a cada 6–12 h; ≤1 ano 250 000 UI (2,5 mL) a cada 6 h; RN e lactentes de baixo peso 100 000 UI (1 mL) a cada 6 h.\nCandidíase intestinal: crianças e adolescentes 250 000–750 000 UI (2,5–7,5 mL) a cada 6 h; lactentes 100 000–300 000 UI (1–3 mL) a cada 6 h.",
    "rcm_secao": "4.2",
    "citacao": "“Lactantes menores o iguales a un año: 250.000 UI (2,5 ml) cada 6 horas. Recién nacidos y lactantes con bajo peso al nacer: 100.000 UI (1 ml) cada 6 horas.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nistatina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usada.",
    "proposto": "Preferível evitar; usar apenas se o benefício para a mãe superar o risco potencial para o feto (dados limitados; absorção sistémica mínima).",
    "rcm_secao": "4.6",
    "citacao": "“Como medida de precaución, es preferible evitar el uso de MYCOSTATIN durante el embarazo. Sólo se debe usar en mujeres embarazadas cuando los beneficios para la madre superen los riesgos potenciales para el feto.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nistatina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Desconhece-se se é excretada no leite; absorção gastrointestinal mínima e o RCM não a desaconselha, mas ponderar o benefício da amamentação e do tratamento (risco no RN: diarreia, recusa do leite).",
    "rcm_secao": "4.6",
    "citacao": "“Aunque MYCOSTATIN no se desaconseja durante la lactancia, dado que la absorción gastrointestinal de nistatina es mínima, se debe decidir si es necesario interrumpir la lactancia o interrumpir el tratamiento”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Onicomicoses por dermatófitos; tinea corporis, cruris e pedis extensas.",
    "proposto": "Infeções fúngicas da pele, couro cabeludo e unhas: tinea corporis, cruris, pedis e capitis; onicomicoses por dermatófitos. A via oral depende do local, gravidade e extensão; ineficaz na pitiríase versicolor e nas infeções cutâneas por Candida.",
    "rcm_secao": "4.1",
    "citacao": "“Tinea corporis. Tinea cruris. Tinea pedis. Tinea capitis. Onicomicosis.”; “la terbinafina por vía oral no es eficaz en pitiriasis versicolor ni en las infecciones cutáneas causadas por Candida spp.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Cefaleias, disgeusia, distúrbios GI, exantema; hepatotoxicidade; SSJ.",
    "proposto": "Muito frequentes: cefaleias, náuseas, dor abdominal, diarreia, dispepsia, perda de apetite, exantema, urticária, artralgia, mialgia; frequentes: hipogeusia/ageusia (geralmente reversível), depressão, tonturas, alterações visuais, fadiga; raros: hepatotoxicidade (incl. insuficiência hepática); muito raros: discrasias sanguíneas, SSJ/NET, DRESS, angioedema, lúpus, agravamento de psoríase; PTT (frequência desconhecida).",
    "rcm_secao": "4.8",
    "citacao": "“Muy frecuentes: Cefalea”; “Raras: Insuficiencia hepática, hepatitis, ictericia, colestasis”; “Frecuentes: Hipoguesia*, ageusia*, mareo”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Doença hepática crónica ou ativa.",
    "proposto": "Hipersensibilidade. Insuficiência hepática crónica ou ativa. Insuficiência renal grave.",
    "rcm_secao": "4.3",
    "citacao": "“Insuficiencia renal grave. Insuficiencia hepática crónica o activa.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Transaminases basais. Suspender perante sintomas hepáticos.",
    "proposto": "Função hepática antes de iniciar e às 4–6 semanas; suspender de imediato se transaminases aumentadas ou sintomas hepáticos (náuseas persistentes, anorexia, icterícia, urina escura). Suspender perante erupção cutânea progressiva ou discrasia sanguínea/PTT. Precaução em psoríase e lúpus. Inibe o CYP2D6.",
    "rcm_secao": "4.4",
    "citacao": "“se recomienda realizar controles periódicos (tras 4-6 semanas de tratamiento) de la función hepática”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "",
    "proposto": "Inibe o CYP2D6: ↑ níveis de antidepressivos tricíclicos, ISRS, betabloqueantes, antiarrítmicos (1A, 1B, 1C), IMAO-B e dextrometorfano (vigiar se margem terapêutica estreita). Rifampicina ↓ e cimetidina, fluconazol, cetoconazol e amiodarona ↑ níveis de terbinafina. ↓ aclaramento da cafeína; ↑ aclaramento da ciclosporina.",
    "rcm_secao": "4.4, 4.5",
    "citacao": "“la terbinafina inhibe el metabolismo mediado por la enzima CYP2D6”; “La rifampicina incrementó el aclaramiento de terbinafina en un 100%.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "250 mg/dia.\nOnicomicose: 6 semanas (mãos) a 12 semanas (pés).\nTinea: 2–4 semanas.",
    "proposto": "Adultos: 250 mg/dia.\nTinea pedis: 2–6 semanas.\nTinea corporis: 4 semanas.\nTinea cruris: 2–4 semanas.\nTinea capitis: 4 semanas.\nOnicomicose: 6 semanas (mãos) a 12 semanas (pés); mais tempo se o crescimento da unha for escasso.",
    "rcm_secao": "4.2",
    "citacao": "“Tinea pedis: 2 - 6 semanas; Tinea corporis: 4 semanas; Tinea cruris: 2 - 4 semanas; Tinea capitis: 4 semanas”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr <50: não recomendada.",
    "proposto": "ClCr <50: não recomendada. (A confirmar no RCM português: a secção 4.2.1 da FT consultada refere redução a metade da dose com ClCr “superior a 50”, aparentemente gralha.)",
    "rcm_secao": "4.2.1, 4.4",
    "citacao": "“Los pacientes con función renal alterada (aclaramiento de creatinina superior a 50 ml/min.), deberán reducir la dosis a la mitad, es decir medio comprimido (125 mg)” vs “aclaramiento de creatinina por debajo de 50 ml/min. ... no debería recomendarse su uso en estos pacientes”",
    "classe": "A confirmar"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": ">20 kg: 125–250 mg/dia por peso.",
    "proposto": "Não recomendado (experiência limitada). >20 kg: 125–250 mg/dia por peso (não consta da FT espanhola; confirmar no RCM português).",
    "rcm_secao": "4.2",
    "citacao": "“La experiencia con terbinafina en niños es limitada y por consiguiente su utilización no puede ser recomendada.”",
    "classe": "A confirmar"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Excretada no leite materno; as mães em tratamento oral não devem amamentar.",
    "rcm_secao": "4.6",
    "citacao": "“la terbinafina se excreta en la leche materna; por consiguiente las madres que estén en tratamiento oral con terbinafina comprimidos no deben dar el pecho.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Herpes simplex (mucocutâneo, genital, encefalite), varicela e herpes zoster; profilaxia em imunodeprimidos.",
    "proposto": "Herpes simplex mucocutâneo (incl. herpes genital inicial e recorrente); supressão de recorrências em imunocompetentes; profilaxia em imunodeprimidos; varicela e herpes zóster. IV: herpes simplex em imunodeprimidos e herpes genital inicial grave, encefalite herpética, VVZ em imunodeprimidos, zóster em imunocompetentes (sobretudo cutâneo progressivo/disseminado), herpes neonatal.",
    "rcm_secao": "4.1",
    "citacao": "“Zovirax está indicado para la supresión (prevención de recurrencias) de infecciones recurrentes por VHS en pacientes inmunocompetentes.”; “Tratamiento de la encefalitis herpética.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Náuseas, cefaleias; IV: nefrotoxicidade (cristalúria), flebite, neurotoxicidade (confusão, alucinações) na insuficiência renal.",
    "proposto": "Frequentes: cefaleias, tonturas, náuseas, vómitos, diarreia, dor abdominal, prurido, exantema (incl. fotossensibilidade), fadiga. Raros: anafilaxia, dispneia, ↑ bilirrubina e enzimas hepáticas. Muito raros: alterações hematológicas, hepatite, reações neuropsiquiátricas (confusão, alucinações, convulsões, coma; sobretudo em idosos e IR). SCAR (SSJ, NET, DRESS, PEGA). IV: flebite, nefrotoxicidade (cristalúria).",
    "rcm_secao": "4.4, 4.8",
    "citacao": "“Se han notificado casos potencialmente fatales o amenazantes para la vida de pustulosis exantemática generalizada aguda (PEGA) y reacción a fármaco con eosinofilia y síntomas sistémicos (DRESS)”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "IV: hidratação adequada; usar peso ideal no obeso.",
    "proposto": "IV: perfundir em ≥1 h (evitar bólus), hidratação adequada; em obesos dosificados pelo peso real considerar reduzir a dose. Oral: hidratação adequada com doses altas. Idosos e IR: maior risco de reações neurológicas. Suspender e não reiniciar perante SSJ/NET/DRESS/PEGA. Tratamentos prolongados em imunodeprimidos graves: seleção de estirpes resistentes.",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“En los pacientes obesos dosificados con aciclovir intravenoso en función de su peso corporal real, se pueden obtener concentraciones plasmáticas más altas ... debe considerarse la posibilidad de reducción de la dosis”; “Las dosis intravenosas deben administrarse por infusión durante no menos de una hora”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "",
    "proposto": "Probenecida e cimetidina ↑ AUC do aciclovir (sem ajuste de dose). Micofenolato de mofetilo: ↑ AUC do aciclovir e do metabolito inativo. Teofilina: ↑ AUC cerca de 50% (monitorizar níveis). IV: lítio em dose alta de aciclovir (monitorizar litemia); ciclosporina, tacrolímus e outros nefrotóxicos (monitorizar função renal).",
    "rcm_secao": "4.5",
    "citacao": "“la terapia concomitante con aciclovir aumenta en aproximadamente un 50% el AUC de la teofilina total administrada”; “Si se administra litio simultáneamente con una alta dosis de aciclovir intravenoso, la concentración sérica de litio debe vigilarse estrechamente”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "Herpes simplex: 400 mg 8/8 h (ou 200 mg 5 vezes/dia), 5–10 dias.\nZoster: 800 mg 5 vezes/dia, 7 dias.\nIV: 5–10 mg/kg 8/8 h; encefalite 10 mg/kg 8/8 h, 14–21 dias.",
    "proposto": "Herpes simplex (oral): 200 mg 5 vezes/dia (cerca de 4/4 h, sem toma noturna), 5 dias; 400 mg se imunodeprimido grave ou má absorção. (400 mg 8/8 h: não consta da FT consultada; confirmar.)\nSupressão de recorrências (oral): 200 mg 4 vezes/dia ou 400 mg 2 vezes/dia; interromper a cada 6–12 meses para reavaliar.\nProfilaxia em imunodeprimidos (oral): 200 mg 4 vezes/dia (400 mg se imunodeprimido grave), durante o período de risco.\nVaricela e zóster (oral): 800 mg 5 vezes/dia, 7 dias.\nIV – herpes simplex (exceto encefalite) e zóster em imunocompetentes: 5 mg/kg 8/8 h.\nIV – VVZ em imunodeprimidos e encefalite herpética: 10 mg/kg 8/8 h; a FT refere duração habitual de 10 dias na encefalite (14–21 dias: não consta da FT; confirmar).",
    "rcm_secao": "4.2",
    "citacao": "“200 mg 5 veces al día durante 5 días”; “800 mg 5 veces al día durante 7 días”; “Pacientes inmunodeprimidos con infecciones por virus varicela-zóster o pacientes con encefalitis herpética: 10 mg/kg cada 8 horas.”; “El tratamiento de la encefalitis herpética y del herpes simple neonatal dura normalmente 10 días.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "IV: ClCr 25–50: 12/12 h; 10–25: 24/24 h; <10: metade da dose 24/24 h.",
    "proposto": "IV: ClCr 25–50: mesma dose 12/12 h; 10–24: 24/24 h; <10 (incl. DPCA e hemodiálise): metade da dose 24/24 h (hemodiálise: após a sessão). Oral: ClCr 10–24: varicela/zóster 800 mg 8/8 h; <10: herpes simplex 200 mg 12/12 h e varicela/zóster 800 mg 12/12 h.",
    "rcm_secao": "4.2",
    "citacao": "“De 25 a 50 ml/min”: dosis original “5 mg/kg cada 8 horas”, dosis ajustada “5 mg/kg cada 12 horas”; “De 10 a 25 ml/min”: “5 mg/kg cada 24 horas”; oral: “aclaramiento de creatinina inferior a 10 ml/min), se recomienda un ajuste de la dosis a 200 mg dos veces al día”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "Encefalite: 10–20 mg/kg IV 8/8 h conforme idade.",
    "proposto": "Herpes simplex (oral): ≥2 anos dose de adulto; <2 anos metade. Varicela (oral, 5 dias): ≥6 anos 800 mg 4 vezes/dia; 2–<6 anos 400 mg 4 vezes/dia; <2 anos 200 mg 4 vezes/dia.\nIV: 3 meses–12 anos 250 mg/m² 8/8 h (500 mg/m² 8/8 h se VVZ em imunodeprimidos ou encefalite herpética); <3 meses (herpes neonatal) 20 mg/kg 8/8 h, 14 dias (pele/mucosas) ou 21 dias (SNC/disseminado).",
    "rcm_secao": "4.2",
    "citacao": "“Niños inmunodeprimidos con infecciones por virus varicela-zóster o niños con encefalitis herpética: dosis de 500 mg/m2 de superficie corporal cada 8 horas.”; “Herpes neonatal conocido o sospechado: 20 mg/kg cada 8 horas durante 21 días”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usado.",
    "proposto": "Usar apenas se o benefício potencial superar o risco desconhecido; o registo pós-comercialização não mostrou aumento de malformações.",
    "rcm_secao": "4.6",
    "citacao": "“El uso de aciclovir solo debe ser considerado cuando los beneficios potenciales superen cualquier posible riesgo desconocido.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Excretado no leite materno (0,6–4,1 vezes as concentrações plasmáticas; lactente exposto a até 0,3 mg/kg/dia); precaução.",
    "rcm_secao": "4.6",
    "citacao": "“se aconseja precaución si se va a administrar aciclovir a una mujer en periodo de lactancia”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Tratamento e profilaxia da gripe A e B.",
    "proposto": "Tratamento da gripe em adultos e crianças, incl. recém-nascidos de termo, com sintomas típicos quando o vírus circula na comunidade (eficácia demonstrada se iniciado nos 2 dias seguintes). Profilaxia pós-exposição (≥1 ano; <1 ano apenas em pandemia) e, em situações excecionais, profilaxia sazonal (≥1 ano). Não substitui a vacinação.",
    "rcm_secao": "4.1",
    "citacao": "“Tamiflu é indicado em adultos e crianças incluindo recém-nascidos de termo que apresentem sintomas típicos de gripe quando o vírus da gripe circula na comunidade.”; “Tamiflu não é um substituto da vacinação contra a gripe.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Náuseas, vómitos, cefaleias; alterações neuropsiquiátricas (sobretudo crianças).",
    "proposto": "Náuseas, vómitos, dor abdominal, cefaleias, tonturas, insónia, tosse, fadiga; raros: reações anafiláticas/anafilactoides, hepatite fulminante e disfunção hepática, angioedema, SSJ/NET, hemorragia gastrointestinal, convulsões e acontecimentos neuropsiquiátricos (sobretudo crianças e adolescentes).",
    "rcm_secao": "4.8",
    "citacao": "“As seguintes reações adversas graves foram notificadas raramente desde a comercialização do oseltamivir: reações anafiláticas e anafilactoides, afeções hepáticas (hepatite fulminante, disfunção hepática e icterícia), edema angioneurótico, síndrome de Stevens-Johnson e necrólise epidérmica tóxica, hemorragia gastrointestinal e afeções neuropsiquiátricas”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Iniciar até 48 h dos sintomas; em doentes graves ou hospitalizados, iniciar em qualquer momento.",
    "proposto": "Iniciar o mais cedo possível, nos 2 primeiros dias de sintomas (eficácia demonstrada). Em doentes graves ou hospitalizados iniciar em qualquer momento (não consta do RCM; confirmar). Sem dados de segurança e eficácia em doença grave/instável; eficácia não estabelecida em imunocomprometidos nem em doença cardíaca/respiratória crónica. Vigiar alterações comportamentais (acontecimentos neuropsiquiátricos). Não recomendado em prematuros (<36 semanas de idade pós-conceção).",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“O tratamento deve ser iniciado, assim que possível, nos dois primeiros dias seguintes ao aparecimento dos sintomas de gripe.”; “Os doentes devem ser monitorizados de perto relativamente a alterações comportamentais”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "Sem interações clinicamente relevantes descritas. Evitar a vacina viva atenuada intranasal nas 2 semanas seguintes.",
    "proposto": "Probenecida ↑ cerca de 2 vezes a exposição ao metabolito ativo (sem ajuste se função renal normal). Precaução com fármacos de margem estreita excretados pela mesma via (clorpropamida, metotrexato, fenilbutazona). Sem interação cinética com amoxicilina, paracetamol, AAS, cimetidina, antiácidos, rimantadina ou varfarina. Evitar a vacina viva atenuada intranasal nas 2 semanas seguintes (não consta do RCM; confirmar).",
    "rcm_secao": "4.5",
    "citacao": "“deve tomar-se cuidado ao prescrever oseltamivir a indivíduos que estejam a tomar fármacos com estreita margem terapêutica, excretados pela mesma via (como por exemplo clorpropamida, metotrexato, fenilbutazona)”; “resulta num aumento da exposição ao metabolito ativo do oseltamivir de aproximadamente duas vezes”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "Tratamento: 75 mg 12/12 h, 5 dias.\nProfilaxia: 75 mg/dia, 10 dias.",
    "proposto": "Tratamento (adultos e ≥13 anos): 75 mg 12/12 h, 5 dias (10 dias se imunocomprometido).\nProfilaxia pós-exposição: 75 mg/dia, 10 dias, iniciada nos 2 dias após o contacto.\nProfilaxia em surto na comunidade: 75 mg/dia até 6 semanas (até 12 semanas se imunocomprometido).",
    "rcm_secao": "4.2",
    "citacao": "“A dose oral recomendada é de 75 mg de oseltamivir, duas vezes por dia, durante 5 dias para adolescentes (com idades compreendidas entre os 13 e os 17 anos) e adultos.”; “75 mg de oseltamivir, uma vez por dia, durante um período de até 6 semanas (ou até 12 semanas em doentes imunocomprometidos”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Tratamento: ClCr 31–60: 30 mg 12/12 h; 11–30: 30 mg/dia; ≤10: não recomendado.",
    "proposto": "Tratamento/profilaxia (adultos e ≥13 anos): ClCr 31–60: 30 mg 12/12 h / 30 mg/dia; 11–30: 30 mg/dia / 30 mg em dias alternados; <11 (≤10): não recomendado. Hemodiálise: 30 mg após cada sessão (profilaxia: após cada 2.ª sessão); diálise peritoneal: 30 mg em dose única (profilaxia: 30 mg 1 vez/semana).",
    "rcm_secao": "4.2",
    "citacao": "“> 30 a 60 (ml/min) 30 mg (suspensão ou cápsulas) duas vezes por dia”; “> 10 a 30 (ml/min) 30 mg (suspensão ou cápsulas) uma vez por dia”; “≤ 10 (ml/min) Não se recomenda (não existem dados disponíveis)”; profilaxia “> 10 a 30 (ml/min) 30 mg (suspensão ou cápsulas) em dias alternados”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "Tratamento por peso: ≤15 kg 30 mg; 15–23 kg 45 mg; 23–40 kg 60 mg; >40 kg 75 mg, 12/12 h.",
    "proposto": "Tratamento (≥1 ano), 12/12 h, 5 dias (10 dias se imunocomprometido): 10–15 kg 30 mg; >15–23 kg 45 mg; >23–40 kg 60 mg; >40 kg 75 mg.\n<1 ano (incl. RN de termo): 3 mg/kg 12/12 h (não aplicável a prematuros <36 semanas pós-conceção).\nProfilaxia pós-exposição, 1 vez/dia, 10 dias: mesmas doses por peso (≥1 ano); <1 ano (só em pandemia): 3 mg/kg 1 vez/dia.",
    "rcm_secao": "4.2",
    "citacao": "“10 kg a 15 kg 30 mg duas vezes por dia; > 15 kg a 23 kg 45 mg duas vezes por dia; > 23 kg a 40 kg 60 mg duas vezes por dia”; “A dose recomendada para tratamento de lactentes com 0 – 12 meses de idade é 3 mg/kg duas vezes por dia.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usado.",
    "proposto": "Pode ser considerado se necessário, após ponderar o benefício e a segurança disponíveis e a patogenicidade da estirpe em circulação (>1000 expostos no 1.º trimestre sem malformações; resultado não conclusivo para defeitos cardíacos congénitos graves num estudo observacional).",
    "rcm_secao": "4.6",
    "citacao": "“O uso de Tamiflu pode ser considerado durante a gravidez se necessário e após consideração da informação de benefício e segurança disponíveis”",
    "classe": "Formato"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Oseltamivir e metabolito ativo detetados no leite materno em níveis baixos (dose subterapêutica para o lactente); pode ser considerado se houver claro benefício para a mãe.",
    "rcm_secao": "4.6",
    "citacao": "“a administração de oseltamivir pode ser considerada se existirem claros benefícios potenciais para as mães a amamentar.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções por anaeróbios (intra-abdominais, abcessos), vaginose bacteriana, tricomoníase, amebíase, giardíase, C. difficile (2.ª linha), erradicação de H. pylori.",
    "proposto": "Infeções por anaeróbios (intra-abdominais, abcessos, SNC, ginecológicas, pulmonares, osteoarticulares; profilaxia cirúrgica, IV), tricomoníase (uretrite, vaginite), vaginose bacteriana, amebíase intestinal e hepática, giardíase; C. difficile (2.ª linha) e erradicação de H. pylori (não constam do RCM; confirmar).",
    "rcm_secao": "4.1",
    "citacao": "“Lambliasis (Giardiasis) - Amebiasis intestinal y hepática - Tratamiento de las infecciones por anaerobios ... - Afecciones por Trichomonas (uretritis, vaginitis)”; IV: “infecciones del sistema nervioso central (como meningitis, abscesos cerebrales)”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Sabor metálico, náuseas; neuropatia periférica e encefalopatia em tratamentos prolongados; urina escura.",
    "proposto": "Sabor metálico, náuseas, vómitos, diarreia, dor epigástrica, anorexia; neuropatia periférica sensitiva, cefaleias, tonturas, convulsões, encefalopatia/síndrome cerebeloso, meningite asséptica, alterações visuais transitórias e neurite ótica; psicose; agranulocitose/neutropenia/trombocitopenia; hepatotoxicidade (grave no síndrome de Cockayne); pancreatite; exantema, PEGA, SSJ/NET; prolongamento do QT; PRES; urina escura.",
    "rcm_secao": "4.8",
    "citacao": "“encefalopatía (ej. confusión) y síndrome cerebeloso subagudo”; “Frecuencia no conocida: Se ha notificado prolongación del intervalo QT”; “Frecuencia no conocida: Síndrome de encefalopatía posterior reversible (PRES)”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Evitar álcool durante e até 48 h após (efeito tipo dissulfiram).",
    "proposto": "Evitar álcool durante e pelo menos 1 dia após (RCM); manter 48 h por prudência (não consta do RCM; confirmar). Tratamentos prolongados: hemograma e vigilância de neuropatia. Precaução na encefalopatia hepática e em doenças graves do SNC. Síndrome de Cockayne: evitar, salvo se o benefício superar o risco e sem alternativa, com testes hepáticos antes, durante e após. Suspender perante SSJ/NET/PEGA. Urina pode escurecer; interfere com doseamentos de ALT, AST, LDH, triglicéridos e glicose.",
    "rcm_secao": "4.4, 4.5",
    "citacao": "“Las bebidas y medicamentos que contienen alcohol no deben consumirse durante el tratamiento con metronidazol al menos hasta un día después del mismo”; “Flagyl debe administrarse con precaución en pacientes con encefalopatía hepática.”",
    "classe": "A confirmar"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "",
    "proposto": "Dissulfiram (reações psicóticas) e álcool (efeito dissulfiram). Varfarina (↑ efeito anticoagulante; vigiar INR). Lítio (↑ litemia). Ciclosporina e tacrolímus (↑ níveis). Fenitoína/fenobarbital (↓ níveis de metronidazol). 5-fluorouracilo e bussulfano (↑ toxicidade). Fármacos que prolongam o QT.",
    "rcm_secao": "4.5",
    "citacao": "“Medicamentos que prolongan el intervalo QT: Se ha notificado prolongación del intervalo QT, particularmente cuando metronidazol se administra con fármacos capaces de prolongar el intervalo QT.”; “Busulfán: El metronidazol puede incrementar los niveles plasmáticos de busulfan”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "500 mg 8/8 h oral ou IV.\nVaginose: 500 mg 12/12 h, 7 dias.\nTricomoníase: 2 g dose única.\nAmebíase: 750 mg 8/8 h, 5–10 dias.\nGiardíase: 500 mg 8/8 h, 5–7 dias.",
    "proposto": "Anaeróbios: 500 mg 8/8 h oral ou IV, habitualmente 7–10 dias (IV: dose de carga 15 mg/kg opcional; máximo 1500 mg/dia).\nTricomoníase: 2 g dose única ou 400 mg 12/12 h, 5–7 dias (tratar o parceiro).\nVaginose bacteriana: 400 mg 12/12 h, 5–7 dias, ou 2 g dose única; 500 mg 12/12 h, 7 dias (não consta do RCM; confirmar).\nAmebíase: 400–800 mg 8/8 h, 5–10 dias.\nGiardíase: 2 g/dia, 3 dias, ou 400 mg 8/8 h, 5 dias, ou 500 mg 12/12 h, 7–10 dias.",
    "rcm_secao": "4.2",
    "citacao": "“Adultos: 500 mg cada 8 horas.”; “Mayores de 10 años: 2.000 mg una vez al día durante 3 días, ó 400 mg tres veces al día durante 5 días, ó 500 mg dos veces al día durante 7-10 días.”; “Mayores de 10 años: 400 a 800 mg 3 veces al día durante 5-10 días.”; IV: “La dosis diaria máxima recomendada es de 1500 mg/día.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Sem ajuste.",
    "proposto": "Oral: pode ser necessário reduzir a dose na IR sem diálise, com monitorização dos metabolitos; IV: redução geralmente desnecessária. Hemodiálise: administrar a dose após a sessão. (A confirmar no RCM português: as FT espanholas divergem.)",
    "rcm_secao": "4.2, 4.4",
    "citacao": "Flagyl: “Puede recomendarse la reducción de la dosis de metronidazol en pacientes con insuficiencia renal, cuando no estén sometidos a diálisis”; IV B. Braun: “No se considera necesario reducir la dosis”",
    "classe": "A confirmar"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Doença grave: reduzir a dose para metade.",
    "proposto": "Insuficiência hepática grave: semivida prolongada, requer doses mais baixas (redução a metade não quantificada no RCM; confirmar). Encefalopatia hepática: precaução.",
    "rcm_secao": "4.2, 4.4",
    "citacao": "IV B. Braun: “los pacientes con alteración hepática grave requerirán dosis más bajas”; Flagyl: “debe administrarse con precaución en pacientes con encefalopatía hepática”",
    "classe": "A confirmar"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "7,5 mg/kg 8/8 h.",
    "proposto": "Anaeróbios: >8 semanas a 12 anos 20–30 mg/kg/dia numa toma ou 7,5 mg/kg 8/8 h (até 40 mg/kg/dia nas infeções graves), 7–10 dias; <8 semanas 15 mg/kg/dia numa toma ou 7,5 mg/kg 12/12 h. Giardíase, amebíase e tricomoníase: doses por idade/peso conforme o RCM.",
    "rcm_secao": "4.2",
    "citacao": "“Niños mayores de 8 semanas a 12 años de edad: La dosis diaria habitual es de 20-30 mg/kg/día como dosis única o bien dividida en 7,5 mg/kg cada 8 horas.”; “Niños menores de 8 semanas de edad: 15 mg/kg como dosis única diaria o dividida en 7,5 mg/kg cada 12 horas.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usado; evitar doses únicas altas no 1.º trimestre.",
    "proposto": "Atravessa a placenta e não há dados suficientes de segurança: avaliar cuidadosamente o risco/benefício. (Ficha atual: evitar doses únicas altas no 1.º trimestre; não consta do RCM, confirmar.)",
    "rcm_secao": "4.6",
    "citacao": "“Como el metronidazol atraviesa la barrera placentaria y no se dispone de datos suficientes para establecer la seguridad de su uso en el embarazo se debe valorar cuidadosamente los posibles riesgos/beneficios de su utilización.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Excretado no leite materno; evitar a administração desnecessária durante a amamentação.",
    "rcm_secao": "4.6",
    "citacao": "“El metronidazol se excreta en la leche humana por lo que debe evitarse la administración innecesaria del preparado durante el periodo de lactancia.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "albendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Ascaridíase, enterobíase, ancilostomíase, tricuríase, estrongiloidíase (alternativa); neurocisticercose; hidatidose.",
    "proposto": "Hidatidose (equinococose quística e alveolar) e neurocisticercose, em adultos e crianças ≥6 anos. Parasitoses intestinais (ascaridíase, enterobíase, ancilostomíase, tricuríase, estrongiloidíase): não constam da FT consultada; confirmar no RCM português.",
    "rcm_secao": "4.1",
    "citacao": "“Albendazol está indicado en adultos y niños de 6 años o más para el tratamiento de las siguientes infecciones helmínticas sistémicas”: equinococosis y neurocisticercosis",
    "classe": "A confirmar"
  },
  {
    "id": "albendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Dor abdominal, cefaleias; em tratamentos prolongados: ↑ transaminases, neutropenia, alopécia.",
    "proposto": "Muito frequentes: cefaleias, ↑ ligeiro a moderado das enzimas hepáticas; frequentes: tonturas, dor abdominal, náuseas, vómitos, febre, alopecia reversível; pouco frequentes: leucopenia, hipersensibilidade, hepatite; muito raros: pancitopenia, anemia aplástica, agranulocitose, eritema multiforme, SSJ.",
    "rcm_secao": "4.8",
    "citacao": "“Muy frecuentes: aumento, de leve a moderado, de las enzimas hepáticas.”; “Muy raras: pancitopenia, anemia aplásica, agranulocitosis.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "albendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Gravidez.",
    "proposto": "Hipersensibilidade. Gravidez ou suspeita de gravidez.",
    "rcm_secao": "4.3",
    "citacao": "“No se debe administrar albendazol durante el embarazo o en mujeres que se crea que puedan estar embarazadas”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "albendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Tratamentos prolongados: hemograma e transaminases. Com refeição gorda nas parasitoses tecidulares.",
    "proposto": "Tomar com as refeições (preferir refeição gorda nas parasitoses tecidulares: não consta da secção 4.2 consultada; confirmar). Transaminases e hemograma antes de cada ciclo e de 2 em 2 semanas (suspender se enzimas >2× LSN ou citopenia significativa). Mulheres em idade fértil: teste de gravidez negativo antes de cada ciclo e contraceção eficaz durante e até 1 mês após. Neurocisticercose: corticoides (1.ª semana) e anticonvulsivantes; pesquisar lesões retinianas.",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“se deben realizar pruebas de función hepática antes de comenzar cada ciclo de tratamiento y, al menos, cada dos semanas durante el mismo”; “Eskazole debe administrarse con las comidas para facilitar su absorción”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "albendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "Parasitoses intestinais: 400 mg dose única (enterobíase: repetir após 2 semanas).\nNeurocisticercose: 15 mg/kg/dia (máximo 800 mg) em 2 tomas, 8–30 dias.\nHidatidose: 400 mg 12/12 h, ciclos de 28 dias.",
    "proposto": "Equinococose quística: >60 kg 400 mg 12/12 h; <60 kg 15 mg/kg/dia em 2 tomas (máx. 800 mg/dia); ciclos de 28 dias, até 3 ciclos com 14 dias de pausa (pré-cirurgia: 2 ciclos).\nEquinococose alveolar: mesma dose, ciclos de 28 dias com 14 dias de pausa; pode prolongar-se meses ou anos.\nNeurocisticercose: mesma dose, 7–30 dias conforme a resposta (habitualmente 28 dias em quistos não parenquimatosos); 2.º ciclo após 14 dias de pausa.\nParasitoses intestinais: 400 mg dose única (enterobíase: repetir após 2 semanas) (não consta da FT consultada; confirmar).",
    "rcm_secao": "4.2",
    "citacao": "“Pacientes con peso > 60 kg: Dosis diaria total de 800 mg, fraccionada en dos dosis de 400 mg durante un total de 28 días.”; “Pacientes con peso < 60 kg: Dosis diaria total de 15 mg/kg administrada en dos tomas fraccionadas iguales (dosis máxima de 800 mg/día)”; “de 7 a 30 días dependiendo de la respuesta”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "albendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Precaução.",
    "proposto": "Metabolizado rapidamente no fígado para o sulfóxido ativo: avaliar com precaução se transaminases anormais antes do início; suspender se aumento significativo das enzimas ou citopenia clinicamente significativa.",
    "rcm_secao": "4.2",
    "citacao": "“Los pacientes con resultados anormales de las pruebas de función hepática (transaminasas) antes de comenzar el tratamiento con albendazol deben ser evaluados con precaución”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "albendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "≥2 anos: 400 mg; 1–2 anos: 200 mg.",
    "proposto": "≥6 anos: mesma dose do adulto (por peso). <6 anos: segurança e eficácia não estabelecidas. (Esquema da ficha atual para parasitoses intestinais — ≥2 anos 400 mg; 1–2 anos 200 mg — não consta da FT consultada; confirmar.)",
    "rcm_secao": "4.2",
    "citacao": "“No se ha establecido la seguridad y eficacia de albendazol en niños menores de 6 años.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "albendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Sem dados suficientes sobre a excreção no leite: não usar durante a amamentação.",
    "rcm_secao": "4.6",
    "citacao": "“No se dispone de información suficiente relativa a la excreción de albendazol en la leche materna. Por lo tanto, no se debe utilizar Eskazole durante la lactancia.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "mebendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Dor abdominal, diarreia; raramente neutropenia e hepatite com doses altas.",
    "proposto": "Dor abdominal e diarreia (sobretudo com expulsão elevada de parasitas); muito raros: agranulocitose/neutropenia, hipersensibilidade (anafilaxia), convulsões (incl. crianças <1 ano), alterações reversíveis da função hepática/hepatite, SSJ/NET (associação com metronidazol).",
    "rcm_secao": "4.4, 4.8",
    "citacao": "“Se han notificado casos raros de alteraciones reversibles de la función hepática, hepatitis y neutropenia ... en dosis estándar”; “Muy raras: Convulsiones”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "mebendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "",
    "proposto": "Evitar a associação com metronidazol (SSJ/NET). Risco de asfixia com comprimidos em crianças: preferir suspensão. Convulsões muito raras em crianças. Com ou sem alimentos. Cimetidina: ajustar a dose.",
    "rcm_secao": "4.2, 4.4, 4.5",
    "citacao": "“Se debe evitar el uso concomitante de mebendazol y metronidazol.”; “Para reducir el riesgo de asfixia, se debe considerar Lomper suspensión oral para los pacientes, como por ejemplo los niños, que no pueden tragar comprimidos.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "mebendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "",
    "proposto": "Cimetidina pode inibir o metabolismo hepático do mebendazol (↑ níveis; ajustar a dose). Evitar o metronidazol (SSJ/NET).",
    "rcm_secao": "4.4, 4.5",
    "citacao": "“La cimetidina podría inhibir el metabolismo hepático de mebendazol, lo que implicaría un incremento de los niveles plasmáticos de este medicamento.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "mebendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "Enterobíase: 100 mg dose única, repetir após 2–3 semanas.\nOutras: 100 mg 12/12 h, 3 dias.",
    "proposto": "Enterobíase: 100 mg dose única; repetir às 2 e 4 semanas.\nTricuríase, ascaridíase, ancilostomíase, necatoríase e parasitoses mistas: 100 mg 12/12 h, 3 dias consecutivos.",
    "rcm_secao": "4.2",
    "citacao": "“Se recomienda repetir el tratamiento después de 2 y 4 semanas, especialmente en programas de erradicación.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "mebendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "≥2 anos: dose de adulto.",
    "proposto": "≥2 anos: dose de adulto. 1–2 anos: usar só se o benefício justificar o risco (sem recomendação posológica). <1 ano: não usar.",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“Debido a la falta de suficientes datos de seguridad, Lomper no debe utilizarse en niños menores de 1 año de edad.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "mebendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Pequena quantidade presente no leite materno; precaução.",
    "rcm_secao": "4.6",
    "citacao": "“se debe tener precaución al administrar Lomper a mujeres que estén dando el pecho.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ivermectina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Estrongiloidíase, sarna (incluindo crostosa, com tratamento tópico), oncocercose, larva migrans cutânea.",
    "proposto": "Estrongiloidíase gastrointestinal; microfilarémia por Wuchereria bancrofti (filaríase linfática); sarna sarcóptica humana com diagnóstico clínico e/ou parasitológico. Oncocercose e larva migrans cutânea: não constam do RCM consultado; confirmar.",
    "rcm_secao": "4.1",
    "citacao": "“Tratamiento de estrongiloidisosis gastrointestinal (anguiluliasis) / ... filariosis linfática debido a Wuchereria bancrofti / ... sarna sarcóptica humana”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ivermectina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Prurido e exantema (reação de Mazzotti na oncocercose), tonturas, náuseas; encefalopatia grave em doentes com microfilaremia elevada de Loa loa.",
    "proposto": "Frequentes: ↑ transaminases, leucopenia, dor abdominal, diarreia, náuseas, vómitos, anorexia, tonturas, vertigens, tremor, sonolência; raros: encefalopatia (sobretudo com microfilarémia de Loa loa elevada); reação de Mazzotti na oncocercose; reações cutâneas graves (SSJ/NET).",
    "rcm_secao": "4.4, 4.8",
    "citacao": "“Raras: Encepalopatía”; “Se han observado reacciones adversas cutáneas graves (RACG), como síndrome de Stevens-Johnson (SSJ) y necrolisis epidérmica tóxica (NET)”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ivermectina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Idade <15 kg; doentes de zonas endémicas de Loa loa sem pesquisa de microfilaremia.",
    "proposto": "Hipersensibilidade à ivermectina ou aos excipientes.",
    "rcm_secao": "4.3",
    "citacao": "“Hipersensibilidad al principio activo o a alguno de los excipientes incluidos en la sección 6.1.”",
    "classe": "Formato"
  },
  {
    "id": "ivermectina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Tomar em jejum, com água.",
    "proposto": "Dose única com água, em jejum; nada de comida 2 h antes e depois. <15 kg: segurança não determinada. Zonas endémicas de Loa loa: medidas especiais antes do tratamento (microfilarémia elevada ↑ risco de efeitos graves). Imunodeprimidos: eficácia/posologia na estrongiloidíase não determinadas. Suspender e não reiniciar perante SSJ/NET. Não associar a dietilcarbamazina em tratamento em massa (África).",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“no debería comerse nada durante un periodo de tiempo de dos horas anterior y posterior a su administración”; “La seguridad del medicamento en pacientes pediátricos con un peso corporal inferior a 15 kg no se ha determinado.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ivermectina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "200 µg/kg dose única (estrongiloidíase: 1–2 dias; sarna: repetir após 7–14 dias).",
    "proposto": "Estrongiloidíase: 200 µg/kg dose única (comp. 3 mg: 15–24 kg 1; 25–35 kg 2; 36–50 kg 3; 51–65 kg 4; 66–79 kg 5; ≥80 kg 6). (1–2 dias: não consta do RCM; confirmar.)\nSarna: 200 µg/kg dose única; 2.ª dose em ≤2 semanas só se novas lesões ou exame parasitológico positivo; sarna crostosa: 2.ª dose após 8–15 dias e/ou tratamento tópico.\nFilaríase linfática (W. bancrofti): 150–200 µg/kg cada 6 meses (300–400 µg/kg cada 12 meses quando só for possível 1 vez/ano).\nOncocercose e larva migrans cutânea: 200 µg/kg (não constam do RCM consultado; confirmar).",
    "rcm_secao": "4.2",
    "citacao": "“La posología recomendada es una única dosis oral de 200 microgramos de ivermectina por cada kilogramo del peso corporal.”; “es posible que sea necesario administrar una segunda dosis, una vez transcurridos entre 8 y 15 días del tratamiento con ivermectina”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ivermectina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "≥15 kg: 200 µg/kg.",
    "proposto": "≥15 kg: 200 µg/kg dose única. <15 kg: segurança não determinada. <6 anos: triturar os comprimidos antes de engolir.",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“En niños menores de 6 años, los comprimidos deberían triturarse antes de ser ingeridos.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ivermectina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Evitar.",
    "proposto": "Usar só em casos estritamente necessários (≈300 grávidas sem efeitos adversos no 1.º trimestre; toxicidade reprodutiva em animais).",
    "rcm_secao": "4.6",
    "citacao": "“La ivermectina tan solo debería usarse en casos estrictamente necesarios.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ivermectina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Menos de 2% da dose passa para o leite; segurança em recém-nascidos não determinada; só se o benefício superar o risco para o lactente.",
    "rcm_secao": "4.6",
    "citacao": "“La leche materna contiene menos del 2 % de la dosis de ivermectina administrada.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Lúpus eritematoso, artrite reumatoide, outras doenças autoimunes.",
    "proposto": "Adultos: artrite reumatoide; lúpus eritematoso sistémico e discoide crónico; profilaxia e tratamento da malária não complicada por espécies sensíveis (alternativa à cloroquina). Adolescentes ≥12 anos e crianças 9–11 anos >31 kg: apenas malária. Outras doenças autoimunes: não consta do RCM; confirmar.",
    "rcm_secao": "4.1",
    "citacao": "“Tratamiento de artritis reumatoide aguda o crónica. Tratamiento de lupus eritematoso sistémico y discoide crónico. Profilaxis y tratamiento de malaria no complicada”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Retinopatia (dependente da dose cumulativa), QT longo e cardiomiopatia, hipoglicemia, distúrbios GI, exantema, alterações neuropsiquiátricas.",
    "proposto": "Frequentes: perturbações GI, cefaleias, alterações da córnea e da acomodação, perda de apetite e de peso; hipoglicemia; raros: retinopatia (dose cumulativa; pode causar cegueira), cardiomiopatia, neuromiopatia; discrasias (pancitopenia, agranulocitose, anemia aplástica); alterações psiquiátricas (incl. comportamento suicida); hepatotoxicidade (DILI); exantema, psoríase, reações cutâneas graves (SSJ, NET, DRESS, PEGA); convulsões.",
    "rcm_secao": "4.4, 4.8",
    "citacao": "“La retinopatía es rara pero es una reacción adversa grave ya que puede causar ceguera”; “Hipoglucemia (ver sección 4.4).”; “Raras: Cardiomiopatía”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Maculopatia preexistente.",
    "proposto": "Hipersensibilidade a hidroxicloroquina, a outras 4-aminoquinoleínas (ex.: cloroquina) ou aos excipientes. Alterações da acuidade ou do campo visual. Tratamentos prolongados em crianças.",
    "rcm_secao": "4.3",
    "citacao": "“Presencia de alteraciones de la agudeza o del campo visual. Tratamientos prolongados en niños.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Dose ≤5 mg/kg/dia (peso real). Exame oftalmológico basal e anual após 5 anos (antes, se fatores de risco).",
    "proposto": "Dose máxima em tratamento prolongado: 6,5 mg/kg/dia de sulfato (= 5 mg/kg/dia de base) do peso corporal IDEAL (RCM); a ficha atual refere peso real: RG decidir. Exame oftalmológico basal e periódico (RCM: trimestral; ficha: anual após 5 anos, antes se fatores de risco; confirmar). Hipoglicemia grave possível (com ou sem antidiabéticos). Hemograma e transaminases; miopatia; precaução em défice de G6PD, porfiria, miastenia, epilepsia, psoríase. Reativação de hepatite B com imunossupressores. Tomar com refeição ou leite.",
    "rcm_secao": "4.2, 4.4",
    "citacao": "“La dosis máxima diaria para tratamiento de larga duración es de 6,5 mg/kg de peso corporal ideal”; “deberá realizarse un examen oftálmico inicial y periódico (trimestral)”",
    "classe": "A confirmar"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "",
    "proposto": "Evitar: artemeter-lumefantrina; mefloquina (convulsões, QTc); moxifloxacina (arritmia ventricular); natalizumab; agalsidase; vacinas vivas atenuadas (até 3 meses após). Antiácidos e caulino: espaçar ≥4 h. Insulina e antidiabéticos: ↓ doses. Digoxina: ↑ níveis. Betabloqueantes (exceto atenolol): ↓ metabolismo. Fenotiazinas, tacrolímus (QTc), ciclosporina e dapsona (hemólise): monitorizar. Cimetidina: ↑ níveis.",
    "rcm_secao": "4.5",
    "citacao": "“Arteméter/lumefantrina: el uso simultáneo con hidroxicloroquina debe evitarse.”; “Moxifloxacino: el uso simultáneo puede incrementar el riesgo de arritmia ventricular.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "200–400 mg/dia (máximo 5 mg/kg/dia).",
    "proposto": "Artrite reumatoide: início 400–600 mg/dia; manutenção 200–400 mg/dia (suspender se sem melhoria aos 6 meses).\nLúpus: início 400 mg/dia (ou 200 mg 12/12 h); manutenção 200–400 mg/dia.\nMáximo em tratamento prolongado: 6,5 mg/kg/dia de sulfato (peso ideal).\nMalária – profilaxia: 400 mg 1 vez/semana, iniciada 2 semanas antes e até 4 semanas após a saída da zona endémica.\nMalária não complicada – tratamento: 800 mg, depois 400 mg às 6, 24 e 48 h (total 2000 mg). (Doses expressas em sulfato; resistência frequente de P. falciparum à cloroquina.)",
    "rcm_secao": "4.2",
    "citacao": "“Dosis inicial: 400 a 600 mg (2 a 3 comprimidos recubiertos) al día”; “Adultos: 400 mg (2 comprimidos recubiertos) una vez por semana”; “Primera dosis: 800 mg. Segunda dosis: 400 mg 6 horas después de la primera dosis.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "≤5 mg/kg/dia.",
    "proposto": "Artrite reumatoide e lúpus: sem indicação pediátrica; tratamentos prolongados em crianças contraindicados. Malária (≥12 anos; 9–11 anos com >31 kg): profilaxia 6,5 mg/kg/semana (peso ideal; máx. dose de adulto); tratamento 13 mg/kg (máx. 800 mg), depois 6,5 mg/kg (máx. 400 mg) às 6, 24 e 48 h.",
    "rcm_secao": "4.1, 4.2, 4.3",
    "citacao": "“Tratamientos prolongados en niños.” (contraindicación); “Dolquine no debe administrarse a niños con un peso inferior a 31 kg”",
    "classe": "Erro clínico"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser mantida (lúpus).",
    "proposto": "Evitar, exceto se o benefício individual superar o risco (estudo de coorte: RR de malformações 1,33 com ≥400 mg/dia no 1.º trimestre); na malária aguda e no lúpus a retirada pode ser desfavorável (agravamento da atividade da doença); manter só com benefício claro.",
    "rcm_secao": "4.6",
    "citacao": "“Como medida de precaución, es preferible evitar su uso durante el embarazo.”; “en pacientes con lupus eritematoso la retirada de hidroxicloroquina antes o durante el embarazo se ha asociado con un incremento en la actividad de la enfermedad”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Excretada no leite (0,0005–2% da dose materna); não usar na amamentação, salvo se o benefício superar o risco.",
    "rcm_secao": "4.6",
    "citacao": "“Dolquine no debe utilizarse durante la lactancia a menos que su médico considere que los beneficios superan los riesgos.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Cistite aguda não complicada; profilaxia de ITU recorrente.",
    "proposto": "Cistite aguda não complicada em mulheres adultas, adolescentes e raparigas >6 anos. Não indicada em homens, infeções urinárias altas, bacteriemia ou sépsis. Profilaxia de ITU recorrente: o RCM espanhol declara o uso prolongado incompatível com a profilaxia (confirmar no RCM português antes de manter).",
    "rcm_secao": "4.1, 4.4",
    "citacao": "“Furantoína comprimidos está indicada en el tratamiento de la cistitis aguda ..., en niñas mayores de 6 años, adolescentes y mujeres adultas.”; “su uso es incompatible con el tratamiento profiláctico de las infecciones urinarias recidivantes”",
    "classe": "Erro clínico"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Défice de G6PD; gravidez no termo (38–42 semanas); idade <3 meses; insuficiência renal significativa.",
    "proposto": "Hipersensibilidade a nitrofurantoína/nitrofuranos. Tratamentos prolongados, contínuos ou intermitentes (>7 dias). ClCr <45 mL/min. Porfiria aguda. Défice de G6PD. Últimas 2 semanas de gravidez (ficha atual: no termo, 38–42 semanas; confirmar). Idade <3 meses.",
    "rcm_secao": "4.3",
    "citacao": "“Tratamientos prolongados, continuos (>7 días) o intermitentes (ver sección 4.4).”; “Insuficiencia renal con un aclaramiento de creatinina <45 ml/min”; “Porfiria aguda.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Em profilaxia prolongada vigiar função pulmonar e hepática.",
    "proposto": "Com alimentos ou leite. Ciclo ≤7 dias: o uso prolongado associa-se a reações pulmonares (fibrose, pneumonite) e hepáticas graves e a neuropatia periférica irreversível; suspender perante sintomas respiratórios, hepáticos, de hipersensibilidade ou parestesias. Precaução na doença pulmonar/hepática, anemia, diabetes, desequilíbrio eletrolítico e défice de vitaminas B/ácido fólico. Urina amarelada ou acastanhada; falsos positivos na glicosúria.",
    "rcm_secao": "4.4",
    "citacao": "“por lo que su uso es incompatible con el tratamiento profiláctico de las infecciones urinarias recidivantes”; “Se han producido casos de neuropatías periféricas graves e irreversibles por lo que se recomienda interrumpir el tratamiento en caso de aparición de los primeros síntomas neurológicos (parestesias).”",
    "classe": "Erro clínico"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "",
    "proposto": "Antiácidos (trissilicato de magnésio) ↓ absorção: espaçar ≥2 h. Probenecida e sulfimpirazona ↓ excreção renal. Acetazolamida, diclorfenamida e alcalinizantes da urina (citrato, bicarbonato) ↓ atividade antibacteriana. Quinolonas: possível antagonismo. Alimentos ↑ absorção.",
    "rcm_secao": "4.5",
    "citacao": "“Los inhibidores de la anhidrasa carbónica (acetazolamida, diclorofenamida) y los medicamentos que favorecen la alcalinización de la orina (citrato potásico, bicarbonato sódico) disminuyen la actividad antibacteriana de la nitrofurantoína.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "Cistite: 100 mg 12/12 h (libertação modificada) ou 50–100 mg 6/6 h, 5 dias.\nProfilaxia: 50–100 mg ao deitar.",
    "proposto": "Cistite aguda não complicada (mulheres): 50–100 mg 8/8 h, 5–7 dias (comprimidos). Libertação modificada: 100 mg 12/12 h, 5 dias (não consta da FT consultada; confirmar).\nProfilaxia: 50–100 mg ao deitar (a FT consultada contraindica tratamentos prolongados >7 dias; confirmar no RCM português antes de manter).",
    "rcm_secao": "4.2, 4.3",
    "citacao": "“50-100 mg (1-2 comprimidos) cada 8 horas durante 5-7 días”; “Tratamientos prolongados, continuos (>7 días) o intermitentes”",
    "classe": "Erro clínico"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "TFG 30–44: apenas curso curto se não houver alternativa; <30: contraindicada.",
    "proposto": "ClCr 30–44: apenas se antecedentes ou suspeita de microrganismos multirresistentes, após avaliar o benefício/risco; <30: contraindicada.",
    "rcm_secao": "4.2, 4.3",
    "citacao": "“La nitrofurantoína está contraindicada en pacientes con un aclaramiento de creatinina (CrCL) inferior a 45/ml/min. Puede considerarse su administración en pacientes con un aclaramiento de creatinina situado entre 30-44 ml/min. exclusivamente en casos de antecedentes o sospecha de infección por microorganismos multirresistentes”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "≥3 meses: 3 mg/kg/dia em 4 tomas; profilaxia 1 mg/kg ao deitar.",
    "proposto": "Raparigas >6 anos e adolescentes: 5–7 mg/kg/dia em 4 tomas, 5–7 dias, sem exceder a dose de adulto. <6 anos: comprimidos inadequados (usar suspensão). <3 meses: contraindicada. (Esquema da ficha atual — ≥3 meses 3 mg/kg/dia; profilaxia 1 mg/kg ao deitar — não consta da FT consultada; confirmar.)",
    "rcm_secao": "4.2, 4.3",
    "citacao": "“La dosis recomendada es de 5-7 mg/kg de peso por día, sin superar la dosis de adulto, repartidas en cuatro tomas durante 5-7 días.”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Evitar no termo.",
    "proposto": "Pode ser usada, exceto nas últimas 2 semanas de gravidez (risco de anemia hemolítica fetal); sem teratogenicidade demonstrada. (Ficha atual: evitar no termo; confirmar o limite no RCM português.)",
    "rcm_secao": "4.6",
    "citacao": "“su uso debe evitarse en las dos últimas semanas de embarazo por el riesgo de anemia hemolítica fetal”",
    "classe": "A confirmar"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "",
    "proposto": "Vestígios no leite materno: evitar em lactentes <3 meses (hemólise) e em lactentes com suspeita ou diagnóstico de défice de G6PD.",
    "rcm_secao": "4.6",
    "citacao": "“el uso de este antibiótico debe ser evitado por la madre en caso lactantes menores de tres meses por el riesgo de hemolisis”",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "Ficha técnica Sporanox 100 mg cápsulas (AEMPS/CIMA, Espanha, nreg 59343), de 28-07-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "itraconazol",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/59343/FT_59343.html",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "nistatina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "Ficha técnica Mycostatin 100.000 UI/ml suspensão oral (AEMPS/CIMA, Espanha, nreg 28262), de 24-07-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "nistatina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/28262/FT_28262.html",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "Ficha técnica Terbinafina Normon 250 mg comprimidos EFG (AEMPS/CIMA, Espanha, nreg 68185), de 05-10-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "terbinafina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/68185/FT_68185.html",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "Ficha técnica Zovirax 200 mg comprimidos dispersáveis (oral) e Aciclovir Accord 250 mg pó para solução injetável e para perfusão (IV) (AEMPS/CIMA, Espanha, nreg 56779 e 62126), de 05-06-2026 e 04-12-2024, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "aciclovir",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/56779/FT_56779.html",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "RCM Tamiflu (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "oseltamivir",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://www.ema.europa.eu/pt/documents/product-information/tamiflu-epar-product-information_pt.pdf",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "Ficha técnica Flagyl 250 mg comprimidos revestidos (oral) e Metronidazol B. Braun 5 mg/ml solução para perfusão (IV) (AEMPS/CIMA, Espanha, nreg 35034 e 59662), de 01-08-2025 e 27-05-2025, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "metronidazol",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/35034/FT_35034.html",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "albendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "Ficha técnica Eskazole 400 mg comprimidos (AEMPS/CIMA, Espanha, nreg 60407), de 02-12-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "albendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/60407/FT_60407.html",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "mebendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "Ficha técnica Lomper 100 mg comprimidos (AEMPS/CIMA, Espanha, nreg 51200), de 20-08-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "mebendazol",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/51200/FT_51200.html",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "ivermectina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "Ficha técnica Ivercare 3 mg comprimidos EFG (AEMPS/CIMA, Espanha, nreg 86297), de 08-01-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "ivermectina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/86297/FT_86297.html",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "Ficha técnica Dolquine 200 mg comprimidos revestidos (AEMPS/CIMA, Espanha, nreg 74904), de 17-10-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "hidroxicloroquina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/74904/FT_74904.html",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "",
    "proposto": "Ficha técnica Furantoína 50 mg comprimidos (AEMPS/CIMA, Espanha, nreg 22974), de 28-02-2019, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  },
  {
    "id": "nitrofurantoina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/22974/FT_22974.html",
    "rcm_secao": "—",
    "citacao": "—",
    "classe": "Formato"
  }
]
```

## Aplicação no PR

- Aplicadas as propostas com citação, exceto: `int` (Fase 3), itens "A confirmar", `marcas`/`apres`, e (só no lote 3) `ind`/`prec`/`pos` da nitrofurantoína — a FT espanhola é de comprimidos e exclui a profilaxia, mas a ficha descreve macrocristais; fica para o RG decidir com o RCM português.
- Fichas continuam **não validadas** até revisão do RG.
