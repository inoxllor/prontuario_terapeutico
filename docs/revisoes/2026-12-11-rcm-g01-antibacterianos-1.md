# Revisão RCM — grupo 1, antibacterianos (lote 1) — 11-12-2026

Âmbito: 14 fichas de `edicao/g01.json`. Revisor: agente (não validado por revisor clínico). Nenhuma ficha foi alterada.

## Fonte e método

- Fonte: API REST do CIMA (AEMPS, Espanha), https://cima.aemps.es/cima/rest/ (pesquisa `medicamentos?practiv1=…`, `docSegmentado/contenido/1?nregistro=…&seccion=4.x`). Escolhida por RG para fármacos de AIM nacional.
- Consulta em 11-12-2026, ≥1 s entre pedidos, só caminhos `/cima/rest/`. Secções lidas: 4.1–4.6 e 4.8.
- Regra de escolha: medicamento de referência comercializado se existir; senão genérico comercializado com a mesma forma/via.
- A FT espanhola pode diferir do RCM português (marcas, apresentações, algumas indicações e posologias); `marcas`/`apres` não foram avaliadas. Cada discrepância cita a secção e a frase em espanhol; sem citação, a classe é “A confirmar”.
- Classes: Erro clínico, Desatualizado/incompleto, Formato, A confirmar. O campo `int` não foi alterado: só são reportadas lacunas.
- Sem FT no CIMA (não validáveis): ampicilina (injetáveis só com prospeto) e flucloxacilina (substância não autorizada em Espanha).

## Fichas e fontes

| id | Medicamento CIMA | nreg | Data FT |
|---|---|---|---|
| benzilpenicilina-benzatinica | Benzetacil 2.400.000 UI pó e solvente para suspensão injetável | 22295 | 19-06-2024 |
| amoxicilina | Clamoxyl 500 mg cápsulas duras | 50239 | 06-06-2025 |
| ampicilina | Britapen 1 g / Gobemicina 1 g (injetáveis) | 48325 / 54341 | — |
| flucloxacilina | (sem medicamento em Espanha) | — | — |
| piperacilina-tazobactam | Piperacilina/Tazobactam Kabi 4 g/0,5 g pó para solução para perfusão | 71601 | 14-04-2026 |
| cefadroxil | Duracef 500 mg cápsulas duras | 55730 | 22-05-2024 |
| cefuroxima | Zinnat 500 mg comprimidos; Cefuroxima Normon 750 mg pó e solvente injetável | 58309 (oral) e 62908 (IV/IM) | 15-10-2026 (oral); 14-07-2023 (IV/IM) |
| cefixima | Denvar 400 mg cápsulas; Denvar 100 mg/5 ml granulado para suspensão oral | 60469 (cápsulas) e 59733 (granulado) | 13-05-2026 (ambas) |
| ceftriaxona | Ceftriaxona Normon 1000 mg pó e solvente para solução injetável e perfusão | 62635 | 13-04-2026 |
| ceftazidima | Ceftazidima Kabi 1 g pó para solução injetável | 71574 | 20-11-2025 |
| cefepima | Cefepima Qilu 1 g pó para solução injetável e perfusão; Cefepima Kabi 1 g | 83635 (e 72750 como confirmação) | 09-12-2024 (Qilu); 24-05-2017 (Kabi) |
| meropenem | Meropenem Kabi 1000 mg pó para solução injetável e perfusão | 72611 | 14-08-2026 |
| imipenem-cilastatina | Imipenem/Cilastatina Kabi 500 mg/500 mg pó para solução para perfusão | 71285 | 27-01-2026 |
| gentamicina | Genta Gobens 40 mg/ml solução injetável e perfusão | 51885 | 14-03-2024 |

## Benzilpenicilina benzatínica (`benzilpenicilina-benzatinica`)

- Fonte: Benzetacil 2.400.000 UI pó e solvente para suspensão injetável, nreg 22295, FT de 19-06-2024, https://cima.aemps.es/cima/dochtml/ft/22295/FT_22295.html
- Medicamento de referência espanhol (Benzetacil); a marca portuguesa (Lentocilin S) tem RCM próprio. Mesma FT cobre as dosagens 600 000, 1,2 e 2,4 MUI.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Faringitis y amigdalitis, Sífilis: primaria y secundaria. Sífilis latente (excepto neurosífilis). Erisipela. Pian o pinta”
  - Atual: Sífilis; faringite estreptocócica; profilaxia da febre reumática.
  - Proposto: Faringite/amigdalite estreptocócica; sífilis primária, secundária e latente (exceto neurossífilis); erisipela; bouba (pian) e pinta. Profilaxia da febre reumática, da glomerulonefrite pós-estreptocócica e da erisipela.
- `pos` (RCM 4.2): “Primaria y secundaria: Adultos y adolescentes: la dosis recomendada es de 2.400.000 UI administrada en dosis única. [‘sífilis latente precoce’ não consta na FT: manter só se o RCM PT a incluir]”
  - Atual: Sífilis primária, secundária ou latente precoce: 2,4 MUI IM dose única. / Sífilis latente tardia: 2,4 MUI IM semanal, 3 semanas. / Faringite: 1,2 MUI IM dose única. / Profilaxia da febre reumática: 1,2 MUI IM cada 3–4 semanas.
  - Proposto: Faringite/amigdalite: 1,2 MUI IM dose única. / Sífilis primária e secundária: 2,4 MUI IM dose única. / Sífilis latente tardia: 2,4 MUI IM 1×/semana, 3 semanas. / Erisipela, bouba ou pinta: 1,2 MUI IM dose única. / Profilaxia da febre reumática, glomerulonefrite pós-estreptocócica e erisipela: 1,2 MUI IM cada 3–4 semanas.
- `ped` (RCM 4.2): “Niños de < 30 kg de peso corporal: 600.000 UI una vez por semana, en dosis única. [ficha atual usa limiar de 27 kg: a confirmar no RCM PT]”
  - Atual: <27 kg: 600 000 UI IM; ≥27 kg: 1,2 MUI IM.
  - Proposto: Faringite, erisipela, bouba/pinta e profilaxia: <30 kg 600 000 UI; >30 kg 1,2 MUI (dose única, ou cada 3–4 semanas na profilaxia). Sífilis: 50 000 UI/kg IM dose única (máx. 2,4 MUI); sífilis congénita sem atingimento neurológico: 50 000 UI/kg dose única.
- `ci` (RCM 4.3): “Este medicamento contiene aceite de cacahuete y/o aceite de soja. No debe utilizarse en caso de alergia al cacahuete o a la soja.”
  - Atual: Hipersensibilidade às penicilinas. Nunca administrar por via IV.
  - Proposto: Hipersensibilidade às penicilinas ou a qualquer excipiente (lecitina de soja: alergia a amendoim ou soja). Nunca administrar por via IV. Evitar se reação alérgica imediata prévia a cefalosporinas.
- `prec` (RCM 4.4): “Si no se puede excluir la afectación neurológica en pacientes con sífilis congénita, se deben usar formas de penicilina que alcanzan un nivel más alto en el líquido cefalorraquídeo.”
  - Atual: Injeção IM profunda, lenta. Vigiar 30 min após a administração.
  - Proposto: Apenas IM profunda, lenta, longe de vasos e nervos; não usar em tecidos com perfusão reduzida (risco de lesão vascular/neurológica). Vigiar ≥30 min após a administração. Reação de Jarisch-Herxheimer na sífilis. Tratamento >5 dias: hemograma e função renal. Se não se puder excluir atingimento neurológico (sífilis congénita, neurossífilis), usar penicilina com maior nível no LCR.
- `intx` (RCM 4.5): “Antiinflamatorios, antirreumáticos y antipiréticos: especialmente indometacina, fenilbutazona y salicilatos en dosis altas, debe señalarse que la excreción se inhibe competitivamente”
  - Atual: A probenecida aumenta as concentrações de penicilina.
  - Proposto: Probenecida e AINE (indometacina, salicilatos em dose alta): ↑ níveis de penicilina. Metotrexato: ↓ excreção, evitar ou monitorizar níveis. Anticoagulantes orais: ↑ efeito e risco hemorrágico. Alopurinol: ↑ exantema. Digoxina: risco de bradicardia. Bacteriostáticos (tetraciclinas, cloranfenicol): possível antagonismo.
- `ir` (RCM 4.2): “En pacientes con insuficiencia renal, deberá ajustarse la dosis en función del grado de severidad de insuficiencia renal.”
  - Atual: Sem ajuste habitual.
  - Proposto: ClCr 60–100: dose normal; 10–59: 75% da dose; <10: 20–50% da dose (máx. 1–3 MUI/dia). Hemodiálise: decidir caso a caso. [valores da tabela da FT inconsistentes: confirmar no RCM PT]
- `ih` (RCM 4.2): “En casos muy graves de insuficiencia hepática y renal, puede haber un retraso en la degradación y excreción de penicilinas.”
  - Atual: Sem ajuste.
  - Proposto: Sem ajuste habitual; na insuficiência hepática e renal muito graves pode haver atraso na degradação e excreção das penicilinas.
- `ea` (RCM 4.8): “Dolor y/o infiltrados en el punto de inyección. / Se han notificado reacciones adversas cutáneas graves SCARs”
  - Atual: Dor no local de injeção, reações de hipersensibilidade incluindo anafilaxia; reação de Jarisch-Herxheimer no tratamento da sífilis.
  - Proposto: Dor ou infiltração no local de injeção, candidíase, náuseas, diarreia, exantema e prurido; reação de Jarisch-Herxheimer na sífilis; hipersensibilidade incluindo anafilaxia e doença do soro; reações cutâneas graves (SJS, NET, DRESS, PEGA); encefalopatia/convulsões com doses altas; nefrite intersticial; discrasias sanguíneas (raras). Injeção intravascular acidental: síndrome de Hoigné.
- `gr` (RCM 4.6): “El uso de BENZETACIL durante el embarazo está indicado siempre y cuando se evalúe el riesgo-beneficio.”
  - Atual: Tratamento de eleição da sífilis na gravidez.
  - Proposto: Usar se benefício superar o risco (RCM); é o tratamento de eleição da sífilis na gravidez (orientações clínicas).
- `al` (RCM 4.6): “La lactancia puede reanudarse 24 horas después de suspender el tratamiento.”
  - Atual: (vazio)
  - Proposto: Excretada no leite; possível sensibilização ou alteração da flora intestinal do lactente. Suspender a amamentação se diarreia, candidíase ou exantema; pode retomar 24 h após terminar o tratamento.

**Conforme**

- ci: contraindicação IV e hipersensibilidade às penicilinas (4.3/4.4).
- intx: probenecida (4.5).
- ir em ‘Sem ajuste habitual’ NÃO conforme (ver abaixo).
- Posologia faringite 1,2 MUI, sífilis tardia 2,4 MUI semanal ×3, profilaxia 1,2 MUI cada 3–4 semanas (4.2).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Amoxicilina (`amoxicilina`)

- Fonte: Clamoxyl 500 mg cápsulas duras, nreg 50239, FT de 06-06-2025, https://cima.aemps.es/cima/dochtml/ft/50239/FT_50239.html
- Referência: Clamoxyl cápsulas (comercializado). Forma oral conforme a ficha; as indicações da FT espanhola podem divergir ligeiramente do RCM português.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Sinusitis bacteriana aguda. Otitis media aguda. Amigdalitis y faringitis estreptocócica aguda. Exacerbaciones agudas de bronquitis crónicas. Neumonía adquirida en la comunidad. Cistitis aguda. Bacteriuria asintomática en el embarazo. Pielonefritis aguda. Fiebre tifoidea y paratifoidea. Abscesos dentales con celulitis diseminada. Infección protésica articular.”
  - Atual: Infeções respiratórias (otite, sinusite, pneumonia da comunidade), erradicação de H. pylori, profilaxia da endocardite, doença de Lyme.
  - Proposto: Sinusite bacteriana aguda; otite média aguda; amigdalite/faringite estreptocócica; exacerbações agudas de bronquite crónica; pneumonia da comunidade; cistite aguda; bacteriúria assintomática na gravidez; pielonefrite aguda; febre tifoide e paratifoide; abcessos dentários com celulite; infeção protésica articular; erradicação de H. pylori; doença de Lyme. Profilaxia da endocardite.
- `ci` (RCM 4.3): “Antecedentes de una reacción de hipersensibilidad inmediata grave (p. ej. anafilaxia) a otro agente beta-lactámico (p. ej. una cefalosporina, carbapenem o monobactámico).”
  - Atual: Hipersensibilidade a beta-lactâmicos.
  - Proposto: Hipersensibilidade às penicilinas ou a qualquer excipiente; antecedentes de reação de hipersensibilidade imediata grave (ex. anafilaxia) a outro beta-lactâmico.
- `prec` (RCM 4.4): “Se debe evitar usar amoxicilina en caso de sospecha de mononucleosis infecciosa”
  - Atual: Evitar na suspeita de mononucleose infecciosa.
  - Proposto: Evitar na suspeita de mononucleose infecciosa. Convulsões possíveis na IR, doses altas ou predisposição. Cristalúria com doses altas: manter hidratação/diurese. PEGA: suspender e não reintroduzir. Reação de Jarisch-Herxheimer na doença de Lyme. Tratamento prolongado: avaliar função renal, hepática e hematológica. Anticoagulantes orais: monitorizar INR.
- `pos` (RCM 4.2): “La cistitis aguda se puede tratar con 3 g dos veces al día, durante un día / Febre tifoidea: De 500 mg a 2 g cada 8 horas”
  - Atual: 500 mg–1 g 8/8 h. / Pneumonia da comunidade: 1 g 8/8 h. / H. pylori: 1 g 12/12 h (em associação). / Profilaxia da endocardite: 2 g dose única 30–60 min antes do procedimento.
  - Proposto: Infeções ORL, respiratórias, urinárias e outras (adultos e ≥40 kg): 250–500 mg 8/8 h ou 750 mg–1 g 12/12 h; graves: 750 mg–1 g 8/8 h. / Pneumonia da comunidade, amigdalite/faringite, exacerbação de bronquite crónica: 500 mg–1 g 8/8 h. / Cistite aguda: 3 g 12/12 h, 1 dia (alternativa). / Febre tifoide/paratifoide: 500 mg–2 g 8/8 h. / Infeção protésica articular: 500 mg–1 g 8/8 h. / H. pylori: 750 mg–1 g 12/12 h, 7 dias (com IBP e outro antibiótico). / Doença de Lyme: precoce 500 mg–1 g 8/8 h (máx. 4 g/dia), 14 dias (10–21); tardia 500 mg–2 g 8/8 h (máx. 6 g/dia), 10–30 dias. / Profilaxia da endocardite: 2 g dose única, 30–60 min antes do procedimento.
- `ir` (RCM 4.2): “En pacientes que están recibiendo hemodiálisis ... 500 mg cada 24 h. Antes de la hemodiálisis se debe administrar una dosis adicional de 500 mg.”
  - Atual: ClCr 10–30: máximo 500 mg 12/12 h; <10: máximo 500 mg 24/24 h.
  - Proposto: ClCr 10–30: máximo 500 mg 12/12 h; <10: máximo 500 mg/dia. Hemodiálise: 500 mg/24 h, com dose adicional de 500 mg antes e outra após cada sessão. Diálise peritoneal: máx. 500 mg/dia.
- `ih` (RCM 4.2): “Dosificar con precaución y monitorizar la función hepática a intervalos regulares (ver secciones 4.4 y 4.8).”
  - Atual: Sem ajuste.
  - Proposto: Dosear com precaução e monitorizar regularmente a função hepática.
- `ped` (RCM 4.2): “De 20 a 90 mg/kg/día en dosis divididas / Solo se deben considerar pautas posológicas de dos veces al día cuando la dosis está en el rango superior.”
  - Atual: 40–90 mg/kg/dia em 2–3 tomas (otite média aguda: 80–90 mg/kg/dia).
  - Proposto: <40 kg: 20–90 mg/kg/dia em doses divididas (amigdalite/faringite: 40–90); 2 tomas/dia só nas doses do limite superior. Febre tifoide: 100 mg/kg/dia em 3 tomas. Lyme: precoce 25–50 mg/kg/dia em 3 tomas, 10–21 dias; tardia 100 mg/kg/dia em 3 tomas, 10–30 dias. Profilaxia da endocardite: 50 mg/kg dose única. ≥40 kg: dose de adulto. [a ficha atual refere ‘otite 80–90 mg/kg/dia’, que não consta na FT: a confirmar]
- `ea` (RCM 4.8): “Cristaluria (incluyendo lesión renal aguda) / Síndrome de Kounis”
  - Atual: Diarreia, náuseas, exantema (frequente na mononucleose infecciosa), reações de hipersensibilidade, colite por C. difficile.
  - Proposto: Diarreia e náuseas (frequentes), exantema; vómitos, urticária e prurido (pouco frequentes); colite associada a antibióticos; reações alérgicas graves (anafilaxia, doença do soro, síndrome de Kounis); reações cutâneas graves (SJS, NET, DRESS, PEGA); convulsões; cristalúria; nefrite intersticial; hepatite e icterícia colestática; discrasias sanguíneas; reação de Jarisch-Herxheimer (Lyme).
- `intx` (RCM 4.5): “No se recomienda el uso concomitante de probenecid.”
  - Atual: (vazio)
  - Proposto: Probenecida: uso concomitante não recomendado (↑ níveis de amoxicilina). Alopurinol: ↑ reações cutâneas alérgicas. Tetraciclinas e outros bacteriostáticos: possível antagonismo. Anticoagulantes orais (acenocumarol, varfarina): ↑ INR, monitorizar. Metotrexato: ↓ excreção, ↑ toxicidade.
- `al` (RCM 4.6): “La amoxicilina se excreta por la leche humana en pequeñas cantidades con posible riesgo de sensibilización.”
  - Atual: (vazio)
  - Proposto: Excretada no leite em pequenas quantidades (risco de sensibilização, diarreia e candidíase no lactente); usar só após avaliação benefício-risco.

**Conforme**

- pos: H. pylori 750 mg–1 g 12/12 h (em associação) e profilaxia da endocardite 2 g dose única 30–60 min antes (4.2).
- ir: ClCr 10–30 máx. 500 mg 12/12 h; <10 máx. 500 mg/dia (4.2) — conforme, só falta hemodiálise.
- ci/prec: mononucleose infecciosa (4.4).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Ampicilina (`ampicilina`)

- Fonte: sem ficha técnica utilizável no CIMA
- NÃO VALIDÁVEL no CIMA: os medicamentos injetáveis de ampicilina comercializados em Espanha (Britapen 500 mg/1 g, Gobemicina 250 mg/500 mg/1 g) não têm ficha técnica (tipo 1) disponível na API; só prospeto (tipo 2). Ficha fica ‘não validada’; sem proposta de correção.
- Estado: ficha NÃO VALIDADA (sem fonte oficial consultada); sem propostas.

## Flucloxacilina (`flucloxacilina`)

- Fonte: sem ficha técnica utilizável no CIMA
- NÃO VALIDÁVEL no CIMA: pesquisas por flucloxacilina/Floxapen devolvem 0 resultados (a substância não está autorizada em Espanha; só cloxacilina, outra substância). Sugere-se outra fonte (Infomed/CIMA-equivalente nacional, MRI Product Index/HMA para AIM por reconhecimento mútuo ou Reino Unido/MHRA). Sem proposta de correção.
- Estado: ficha NÃO VALIDADA (sem fonte oficial consultada); sem propostas.

## Piperacilina + tazobactam (`piperacilina-tazobactam`)

- Fonte: Piperacilina/Tazobactam Kabi 4 g/0,5 g pó para solução para perfusão, nreg 71601, FT de 14-04-2026, https://cima.aemps.es/cima/dochtml/ft/71601/FT_71601.html
- Tazocin não consta no CIMA; usado genérico comercializado com a mesma forma/via.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Neumonía grave incluyendo neumonía hospitalaria y asociada a ventilación mecánica ... Nota: no se recomienda el uso para bacteriemia debida a E. coli y K. pneumoniae (no sensible a ceftriaxona) productoras de betalactamasa de espectro extendido”
  - Atual: Pneumonia nosocomial, infeções intra-abdominais, urinárias, pele e tecidos moles complicadas; neutropenia febril.
  - Proposto: Adultos e adolescentes: pneumonia grave (incl. nosocomial e associada a ventilação); ITU complicadas (incl. pielonefrite); infeções intra-abdominais complicadas; pele e tecidos moles complicadas (incl. pé diabético); bacteriemia associada; neutropenia febril. Crianças 2–12 anos: infeções intra-abdominais complicadas e neutropenia febril. Não recomendado em bacteriemia por E. coli/K. pneumoniae ESBL não sensíveis a ceftriaxona.
- `ci` (RCM 4.3): “Antecedentes de reacciones alérgicas agudas graves a cualquier otro principio activo betalactámico (por ejemplo, cefalosporinas, monobactámicos o carbapenémicos).”
  - Atual: Hipersensibilidade a beta-lactâmicos.
  - Proposto: Hipersensibilidade a penicilinas ou a qualquer excipiente; antecedentes de reações alérgicas agudas graves a outro beta-lactâmico (cefalosporinas, monobactâmicos, carbapenemes).
- `pos` (RCM 4.2): “Para la neumonía hospitalaria y las infecciones bacterianas en pacientes neutropénicos, la dosis recomendada es de 4 g de piperacilina/0,5 g de tazobactam administrados cada 6 horas.”
  - Atual: 4,5 g IV 8/8 h; infeções graves ou neutropenia febril: 4,5 g 6/6 h.
  - Proposto: 4 g/0,5 g (4,5 g) IV 8/8 h, em perfusão de 30 min. / Pneumonia grave/nosocomial e neutropenia febril: 4 g/0,5 g 6/6 h (também em outras infeções particularmente graves). / Duração habitual: 5–14 dias.
- `intx` (RCM 4.5): “En su administración concomitante con vecuronio, la piperacilina ha sido relacionada con la prolongación del bloqueo neuromuscular del vecuronio.”
  - Atual: Não misturar com aminoglicosídeos na mesma solução (inativação).
  - Proposto: Relaxantes musculares não despolarizantes (vecurónio): prolongam o bloqueio neuromuscular. Anticoagulantes (heparina, orais): vigiar coagulação. Metotrexato: ↓ eliminação, monitorizar níveis. Probenecida: ↑ semivida. Aminoglicosídeos: inativação na IR grave; não misturar. Vancomicina: ↑ lesão renal aguda.
- `ped` (RCM 4.2): “No se han establecido la seguridad y la eficacia de Piperacilina/Tazobactam en niños de 0 a 2 años.”
  - Atual: 2–12 anos: 100/12,5 mg/kg 8/8 h (máximo 4 g/0,5 g por dose).
  - Proposto: 2–12 anos: infeções intra-abdominais complicadas 100/12,5 mg/kg 8/8 h; neutropenia febril 80/10 mg/kg 6/6 h (máx. 4 g/0,5 g por dose). IR (ClCr ≤50; símbolo ilegível no HTML, a confirmar): 70/8,75 mg/kg 8/8 h. <2 anos: segurança e eficácia não estabelecidas.
- `ea` (RCM 4.8): “Síndrome de Kounis ... Los antibióticos betalactámicos, incluido piperacilina tazobactam, pueden dar lugar a manifestaciones de encefalopatía y convulsiones”
  - Atual: Diarreia, colite por C. difficile, trombocitopenia, hipocaliemia, nefrite intersticial; ↑ lesão renal aguda associada à vancomicina.
  - Proposto: Diarreia (muito frequente); náuseas, vómitos, exantema, prurido, cefaleia, insónia, candidíase; hipocaliemia; trombocitopenia, anemia, leucopenia; colite pseudomembranosa; reações de hipersensibilidade (incl. anafilaxia e síndrome de Kounis); reações cutâneas graves (SJS, NET, DRESS, PEGA); convulsões/encefalopatia; insuficiência renal/nefrite; ↑ transaminases.
- `gr` (RCM 4.6): “Piperacilina/tazobactam sólo se deben utilizar durante el embarazo si está claramente indicado”
  - Atual: Usar se necessário.
  - Proposto: Atravessa a placenta; toxicidade reprodutiva em animais sem teratogenicidade. Usar só se claramente indicado (benefício > risco).
- `al` (RCM 4.6): “La piperacilina se excreta en bajas concentraciones en la leche materna; no se han estudiado las concentraciones de tazobactam en la leche materna.”
  - Atual: (vazio)
  - Proposto: Piperacilina excretada no leite em baixas concentrações; tazobactam não estudado. Tratar só se o benefício superar o risco.

**A confirmar**

- `prec` (RCM 4.2): “Piperacilina/tazobactam 4 g/0,5 g se administra por perfusión intravenosa (a lo largo de 30 minutos).”
  - Atual: Perfusão prolongada (4 h) é uma opção em infeções graves.
  - Proposto: Perfusão IV de 30 min no RCM; perfusão prolongada (4 h) é prática de alguns centros e não consta no RCM espanhol (a confirmar no RCM PT). Vigiar função renal (↑ lesão renal aguda com vancomicina), hemograma, potássio e reações cutâneas graves. Não misturar com aminoglicosídeos na mesma solução.

**Conforme**

- ir: ClCr 20–40 máx. 4,5 g 8/8 h; <20 máx. 4,5 g 12/12 h; hemodiálise +2,25 g após cada sessão (4.2).
- ih: sem ajuste (4.2).
- int: vancomicina ↑ LRA e metotrexato (4.5).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Cefadroxil (`cefadroxil`)

- Fonte: Duracef 500 mg cápsulas duras, nreg 55730, FT de 22-05-2024, https://cima.aemps.es/cima/dochtml/ft/55730/FT_55730.html
- Referência: Duracef (comercializado). Indicações da FT espanhola: faringoamigdalite, pele/tecidos moles não complicadas, ITU não complicada.

**Erro clínico**

- `intx` (RCM 4.5): “El tratamiento con cefadroxilo en combinación con antibióticos aminoglicósidos, polimixina B, colistina o dosis altas de diuréticos del asa debe ser evitado debido a a que la combinación puede potenciar los efectos nefrotóxicos.”
  - Atual: Sem interações clinicamente relevantes descritas.
  - Proposto: Evitar bacteriostáticos (tetraciclina, eritromicina, sulfonamidas, cloranfenicol): antagonismo. Evitar com aminoglicosídeos, polimixina B, colistina ou diuréticos de ansa em dose alta (↑ nefrotoxicidade). Anticoagulantes/antiagregantes: controlar coagulação. Probenecida: ↑ níveis. Colestiramina: ↓ biodisponibilidade.

**Desatualizado/incompleto**

- `pos` (RCM 4.2): “Infecciones del tracto urinario no complicadas | 1000 mg dos veces al día / Infecciones no complicadas de la piel y tejidos blandos | 1000 mg dos veces al día”
  - Atual: 500 mg–1 g 12/12 h; faringite: 1 g/dia, 10 dias.
  - Proposto: Faringoamigdalite: 1 g 1×/dia, 10 dias. / ITU não complicada: 1 g 12/12 h. / Infeções não complicadas da pele e tecidos moles: 1 g 12/12 h.
- `ci` (RCM 4.3): “Historial de reacciones graves a las penicilinas o cualquier otro fármaco beta-lactámico. En niños de 6 años de edad o mayores con un peso de menos de 40 kg con insuficiencia renal o que requieran hemodiálisis.”
  - Atual: Hipersensibilidade a cefalosporinas; anafilaxia a penicilinas.
  - Proposto: Hipersensibilidade a cefalosporinas ou excipientes; antecedentes de reações graves a penicilinas ou a outro beta-lactâmico. Cápsulas de 500 mg: crianças ≥6 anos <40 kg com insuficiência renal ou em hemodiálise.
- `ir` (RCM 4.2): “Los pacientes con hemodiálisis reciben una dosis adicional de 500 mg-1000 mg al final de la hemodiálisis.”
  - Atual: ClCr 25–50: 500 mg 12/12 h; 10–25: 500 mg 24/24 h; <10: 500 mg 36/36 h.
  - Proposto: ClCr 25–50: 1 g dose inicial, depois 500 mg–1 g 12/12 h; 10–24: 1 g inicial, depois 500 mg–1 g 24/24 h; <10: 1 g inicial, depois 500 mg–1 g 36/36 h. Hemodiálise: dose adicional de 500 mg–1 g no fim da sessão.
- `ped` (RCM 4.2): “30 mg/kg/día dividido en dos dosis, vía oral. Dosis máxima 2 gramos al día.”
  - Atual: 30 mg/kg/dia em 2 tomas.
  - Proposto: ≥6 anos e <40 kg: 30 mg/kg/dia em 2 tomas (máx. 2 g/dia). Cápsulas de 500 mg não permitem dose adequada nem são recomendadas <6 anos (usar suspensão oral); contraindicadas se IR ou hemodiálise nesta faixa.
- `gr` (RCM 4.6): “el uso seguro del cefadroxilo durante el embarazo no ha sido establecido.”
  - Atual: Pode ser usado.
  - Proposto: Sem evidência de teratogenicidade em animais; a segurança na gravidez não está estabelecida: usar só se necessário e com vigilância.
- `al` (RCM 4.6): “El cefadroxilo está presente en bajas concentraciones en la leche materna, por lo que en los lactantes es posible la aparición de sensibilización, diarrea o colonización por hongos en la mucosa.”
  - Atual: (vazio)
  - Proposto: Excretado no leite em baixas concentrações: possível sensibilização, diarreia ou candidíase no lactente; vigiar.
- `ea` (RCM 4.8): “Se ha notificado síndrome de Stevens Johnson y eritema multiforme”
  - Atual: Diarreia, náuseas, exantema, hipersensibilidade.
  - Proposto: Náuseas, vómitos, diarreia, dispepsia, dor abdominal, prurido, exantema, urticária (frequentes); candidiose; eosinofilia, neutropenia, trombocitopenia (raras, uso prolongado); anemia hemolítica imune; colite pseudomembranosa; colestase/↑ transaminases; nefrite intersticial; SJS e eritema multiforme; doença do soro; anafilaxia.

**Conforme**

- ind (4.1) e ih ‘sem ajuste’ (4.2).
- pos faringite 1 g 1×/dia, 10 dias (4.2).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Cefuroxima (`cefuroxima`)

- Fonte: Zinnat 500 mg comprimidos; Cefuroxima Normon 750 mg pó e solvente injetável, nreg 58309 (oral) e 62908 (IV/IM), FT de 15-10-2026 (oral); 14-07-2023 (IV/IM), https://cima.aemps.es/cima/dochtml/ft/58309/FT_58309.html
- Duas FT: Zinnat para a via oral (em Espanha só há Zinnat oral); Cefuroxima Normon (genérico) para IV/IM. Proposto rcm = Zinnat; a ligação IV fica em fonte.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Amigdalitis estreptocócica aguda y faringitis. Sinusitis bacteriana aguda. Otitis media aguda. Exacerbación aguda de la enfermedad pulmonar obstructiva crónica. Cistitis. Pielonefritis. [Zinnat] / Infecciones intra-abdominales. Profilaxis antibiótica en cirugía gastrointestinal [Normon IV]”
  - Atual: Infeções respiratórias, ITU, pele e tecidos moles, doença de Lyme; profilaxia cirúrgica (IV).
  - Proposto: Oral: amigdalite/faringite estreptocócica, sinusite bacteriana aguda, otite média aguda, exacerbação aguda de DPOC, cistite, pielonefrite, infeções não complicadas da pele e tecidos moles, doença de Lyme precoce (≥3 meses). IV/IM: pneumonia da comunidade, exacerbação de bronquite crónica, ITU complicadas, celulite/erisipela/feridas infetadas, infeções intra-abdominais; profilaxia cirúrgica (gastrintestinal, ortopédica, cardiovascular, ginecológica).
- `pos` (RCM 4.2): “Exacerbación aguda de la enfermedad pulmonar obstructiva crónica | 500 mg dos veces al día / Profilaxis quirúrgica ... 1.500 mg con la inducción de la anestesia”
  - Atual: Oral: 250–500 mg 12/12 h; Lyme 500 mg 12/12 h, 14–21 dias. / IV: 750 mg–1,5 g 8/8 h.
  - Proposto: Oral: 250 mg 12/12 h (faringite, sinusite, cistite, pielonefrite, pele); 500 mg 12/12 h (otite média aguda, DPOC); Lyme 500 mg 12/12 h, 14 dias (10–21). / IV/IM: pneumonia da comunidade e bronquite: 750 mg 8/8 h; ITU complicada, tecidos moles e intra-abdominais: 1,5 g 8/8 h; infeções graves: 750 mg 6/6 h ou 1,5 g 8/8 h. / Profilaxia cirúrgica: 1,5 g na indução (cirurgia cardiovascular/esofágica: seguida de 750 mg IM 8/8 h durante 24 h).
- `ir` (RCM 4.2): “10-29 ml/min/1,73 m2 | Dosis individual estándar administrada cada 24 horas / <10 ml/min/1,73 m2 | Dosis individual estándar administrada cada 48 horas [Zinnat]. A ficha atual só cobre a via IV e não refere a hemodiálise.”
  - Atual: IV: ClCr 10–20: 750 mg 12/12 h; <10: 750 mg 24/24 h.
  - Proposto: Oral — ClCr ≥30: sem ajuste; 10–29: dose habitual 24/24 h; <10: dose habitual 48/48 h; hemodiálise: dose no fim de cada sessão. IV — ClCr >20: sem ajuste; 10–20: 750 mg 12/12 h; <10: 750 mg 24/24 h; hemodiálise: +750 mg após cada sessão.
- `ped` (RCM 4.2): “15 mg/kg dos veces al día, hasta un máximo de 250 mg dos veces al día”
  - Atual: Oral: 10–15 mg/kg 12/12 h; IV: 30–100 mg/kg/dia em 3–4 tomas.
  - Proposto: Oral (≥3 meses, <40 kg): 10–15 mg/kg 12/12 h, máx. 250 mg por toma; sem experiência <3 meses; comprimidos e suspensão não são bioequivalentes. IV: >3 semanas: 30–100 mg/kg/dia em 3–4 tomas (60 mg/kg/dia na maioria); recém-nascidos (até 3 semanas): 30–100 mg/kg/dia em 2–3 tomas.
- `intx` (RCM 4.5): “Los medicamentos que reducen la acidez gástrica pueden provocar una disminución de la biodisponibilidad de la cefuroxima axetilo”
  - Atual: (vazio)
  - Proposto: Probenecida: não recomendada (↑ níveis). Anticoagulantes orais: ↑ INR. Fármacos que reduzem a acidez gástrica: ↓ biodisponibilidade da forma oral. Doses altas IV com diuréticos de ansa ou nefrotóxicos (aminoglicosídeos): vigiar a função renal. Pode ↓ eficácia dos contracetivos orais combinados.
- `gr` (RCM 4.6): “Zinnat sólo se debe administrar durante el embarazo si el beneficio compensa el riesgo.”
  - Atual: Pode ser usada.
  - Proposto: Dados limitados, sem toxicidade reprodutiva em animais; usar só se o benefício compensar o risco. Atravessa a placenta.
- `al` (RCM 4.6): “Cefuroxima se excreta por la leche materna en pequeñas cantidades.”
  - Atual: (vazio)
  - Proposto: Excretada no leite em pequenas quantidades; sem reações esperadas a doses terapêuticas, mas possível diarreia/candidíase e sensibilização; ponderar benefício/risco.

**Conforme**

- ci (4.3 de ambas).
- ir IV: ClCr 10–20 750 mg 12/12 h; <10 750 mg 24/24 h (4.2 Normon).
- pos IV 750 mg–1,5 g 8/8 h (4.2 Normon).
- prec: tomar após refeições (4.2 Zinnat).
- ih: sem ajuste (4.2).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Cefixima (`cefixima`)

- Fonte: Denvar 400 mg cápsulas; Denvar 100 mg/5 ml granulado para suspensão oral, nreg 60469 (cápsulas) e 59733 (granulado), FT de 13-05-2026 (ambas), https://cima.aemps.es/cima/dochtml/ft/60469/FT_60469.html
- Referência: Denvar. A FT das cápsulas é mais restritiva nas indicações do que a da suspensão (faringite, otite, pneumonia só na suspensão). Gonorreia não consta em nenhuma — pode ser diferença específica de Espanha.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Infecciones ORL: Sinusitis aguda. ... Pielonefritis aguda no complicada. [cápsulas] / Faringitis y amigdalitis ... Otitis media [suspensión]”
  - Atual: ITU, otite média, faringite, bronquite; alternativa na gonorreia não complicada.
  - Proposto: Sinusite aguda; faringite/amigdalite; otite média; bronquite aguda e exacerbação de bronquite crónica; pneumonia; ITU não complicada (incl. pielonefrite aguda não complicada). [Gonorreia não consta na FT espanhola: confirmar no RCM PT antes de manter]
- `ci` (RCM 4.3): “Hipersensibilidad al principio activo, a otras cefalosporinas, cefamicinas o a alguno de los excipientes incluidos en la sección 6.1.”
  - Atual: Hipersensibilidade a cefalosporinas; anafilaxia a penicilinas.
  - Proposto: Hipersensibilidade a cefixima, outras cefalosporinas, cefamicinas ou excipientes. Precaução (não contraindicação formal) em anafilaxia prévia a penicilinas.
- `intx` (RCM 4.5): “Anticoagulantes cumarínicos: pueden aumentar el tiempo de protombina, con o sin hemorragia.”
  - Atual: (vazio)
  - Proposto: Aminoglicosídeos, colistina, polimixina, cloranfenicol, diuréticos potentes (furosemida, ácido etacrínico): ↑ risco de lesão renal. Nifedipina: ↑ biodisponibilidade (sem ajuste). Cumarínicos: ↑ tempo de protrombina, monitorizar. Falsos positivos de cetonas/glicose urinárias (métodos redutores) e de Coombs.
- `ir` (RCM 4.2): “En pacientes hemodializados, la posología de cefixima no deberá exceder tampoco los 200 mg/día.”
  - Atual: ClCr <20: 200 mg/dia.
  - Proposto: ClCr <20: reduzir para metade (200 mg/dia). Hemodiálise: máx. 200 mg/dia.
- `ped` (RCM 4.2): “La dosis máxima recomendada no deberá exceder de 12 mg/kg/día.”
  - Atual: ≥6 meses: 8 mg/kg/dia em 1–2 tomas.
  - Proposto: 6 meses–12 anos: 8 mg/kg/dia em 1 toma ou 4 mg/kg 12/12 h (máx. 12 mg/kg/dia); usar suspensão (cápsulas pouco adequadas). Não recomendado <6 meses.
- `gr` (RCM 4.6): “sólo se recomienda su uso en mujeres embarazadas si el médico así lo considera después de valorar cuidadosamente el beneficio-riesgo, especialmente durante el primer trimestre de embarazo.”
  - Atual: Pode ser usada.
  - Proposto: Dados clínicos insuficientes; sem efeitos nocivos em animais. Usar só após avaliação cuidadosa benefício-risco, sobretudo no 1.º trimestre.
- `al` (RCM 4.6): “No se recomienda el uso de Denvar en mujeres durante la lactancia, a menos que el médico así lo considere después de valorar el beneficio-riesgo.”
  - Atual: (vazio)
  - Proposto: Não se sabe se é excretada no leite; não recomendada, salvo se o benefício superar o risco.
- `ea` (RCM 4.8): “Necrólisis epidérmica tóxica, síndrome de Stevens-Johnson, eritema exudativo multiforme / Síndrome DRESS”
  - Atual: Diarreia (frequente), dor abdominal, cefaleias.
  - Proposto: Diarreia, fezes moles (frequentes); dor abdominal, náuseas, vómitos, cefaleia, exantema, urticária; ↑ reversível de enzimas hepáticas; eosinofilia; colite associada a antibióticos; reações cutâneas graves (NET, SJS, DRESS); anemia hemolítica, pancitopenia; hepatite; nefrite intersticial; encefalopatia.

**A confirmar**

- `pos` (RCM 4.2): “En mujeres con cistitis aguda no complicada se recomienda una dosis de 400 mg diarios, en toma única, durante 3 días.”
  - Atual: 400 mg/dia em 1 toma (ou 200 mg 12/12 h). / Gonorreia (alternativa à ceftriaxona): 400–800 mg dose única.
  - Proposto: 400 mg 1×/dia (ou 200 mg 12/12 h), 10 dias. / Cistite aguda não complicada na mulher: 400 mg/dia, 3 dias. / [Gonorreia 400–800 mg dose única: não consta na FT espanhola; a confirmar no RCM PT]

**Conforme**

- pos 400 mg/dia (4.2).
- ped 8 mg/kg/dia em 1–2 tomas (4.2 suspensão).
- ih: sem ajuste (4.2).
- ir ClCr <20: 200 mg/dia (4.2).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Ceftriaxona (`ceftriaxona`)

- Fonte: Ceftriaxona Normon 1000 mg pó e solvente para solução injetável e perfusão, nreg 62635, FT de 13-04-2026, https://cima.aemps.es/cima/dochtml/ft/62635/FT_62635.html
- Rocephin não consta no CIMA; usado genérico comercializado.

**Erro clínico**

- `ir` (RCM 4.2): “Solo en la insuficiencia renal preterminal (aclaramiento de creatinina < 10 ml/min) no se debe sobrepasar la dosis de 2 g de ceftriaxona diarios.”
  - Atual: Sem ajuste; máximo 2 g/dia se insuficiência renal e hepática graves.
  - Proposto: ClCr ≥10: sem ajuste da dose; <10: não exceder 2 g/dia. Diálise (hemodiálise ou peritoneal): sem dose suplementar. Insuficiência renal e hepática graves em simultâneo: vigilância clínica estreita.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Meningitis bacteriana Neumonía adquirida en la comunidad Neumonía adquirida en el hospital Otitis media aguda Infecciones intraabdominales ... Gonorrea Sífilis Endocarditis bacteriana”
  - Atual: Pneumonia, meningite, infeções intra-abdominais (com metronidazol), pielonefrite, gonorreia, doença de Lyme disseminada; profilaxia da PBE na HDA do cirrótico.
  - Proposto: Meningite bacteriana; pneumonia da comunidade e nosocomial; otite média aguda; infeções intra-abdominais; ITU complicadas (incl. pielonefrite); infeções osteoarticulares; pele e tecidos moles complicadas; gonorreia; sífilis; endocardite bacteriana; exacerbação de DPOC; doença de Lyme disseminada (estádios II e III); neutropenia febril; bacteriemia associada; profilaxia cirúrgica pré-operatória.
- `pos` (RCM 4.2): “Gonorrea | 500 mg en una dosis intramuscular única.”
  - Atual: 1–2 g IV ou IM 24/24 h. / Meningite: 2 g 12/12 h. / Gonorreia: 1 g IM dose única. / Profilaxia da PBE na HDA: 1 g/dia.
  - Proposto: Adultos e crianças ≥50 kg: 1–2 g 1×/dia (PAC, DPOC, intra-abdominais, ITU complicada); 2 g/dia (pneumonia nosocomial, pele, osteoarticular); 2–4 g/dia (neutropenia febril, endocardite, meningite). Doses >2 g/dia: considerar 12/12 h. / Otite média aguda: 1–2 g IM dose única. / Profilaxia cirúrgica: 2 g dose única pré-operatória. / Gonorreia: 500 mg IM dose única (RCM espanhol; a ficha atual diz 1 g — confirmar no RCM PT e nas orientações nacionais). / Sífilis: 500 mg–1 g/dia; neurossífilis 2 g/dia, 10–14 dias. / Doença de Lyme disseminada: 2 g/dia, 14–21 dias.
- `ci` (RCM 4.3): “Neonatos prematuros hasta una edad posmenstrual de 41 semanas (edad gestacional + edad cronológica). / Las soluciones de ceftriaxona que contengan lidocaína no se deben administrar nunca por vía intravenosa.”
  - Atual: Hipersensibilidade a cefalosporinas; anafilaxia a penicilinas. Recém-nascidos com hiperbilirrubinemia ou a receber cálcio IV.
  - Proposto: Hipersensibilidade a cefalosporinas; hipersensibilidade grave prévia (ex. anafilaxia) a outro beta-lactâmico. Recém-nascidos prematuros até 41 semanas de idade pós-menstrual; recém-nascidos de termo (≤28 dias) com hiperbilirrubinemia, icterícia, hipoalbuminemia ou acidose, ou que necessitem de cálcio IV. Soluções com lidocaína nunca por via IV.
- `ih` (RCM 4.2): “No hay datos de estudios en pacientes con insuficiencia hepática grave”
  - Atual: Sem ajuste isolado.
  - Proposto: Sem ajuste na IH ligeira a moderada com função renal normal; sem dados na IH grave (vigilância clínica estreita).
- `ped` (RCM 4.2): “Población pediátrica: neonatos de 0 a 14 días ... 20-50 mg/kg ... Una vez al día”
  - Atual: 50–80 mg/kg/dia; meningite 100 mg/kg/dia (máximo 4 g).
  - Proposto: Neonatos 0–14 dias: 20–50 mg/kg/dia (máx. 50 mg/kg/dia). 15 dias–12 anos (<50 kg): 50–80 mg/kg/dia; pele, osteoarticular, neutropenia: 50–100 mg/kg (máx. 4 g); meningite e endocardite: 80–100 mg/kg (máx. 4 g). ≥50 kg: dose de adulto. IV em neonatos: perfusão de 60 min.
- `prec` (RCM 4.5): “en pacientes que no sean neonatos, las soluciones de ceftriaxona y las soluciones que contengan calcio se pueden administrar de forma secuencial, una después de otra, si los catéteres de perfusión se lavan abundantemente”
  - Atual: Não misturar nem administrar em simultâneo na mesma linha com soluções com cálcio.
  - Proposto: Não usar diluentes com cálcio (Ringer, Hartmann) nem administrar em simultâneo com soluções com cálcio na mesma linha; fora do período neonatal é permitida administração sequencial se a linha for lavada entre perfusões. Lidocaína como solvente só para via IM.
- `intx` (RCM 4.5): “El uso concomitante con anticoagulantes orales puede aumentar el efecto anti-vitamina K y el riesgo de hemorragia.”
  - Atual: (vazio)
  - Proposto: Cálcio IV: precipitação (ver prec). Anticoagulantes orais: ↑ efeito anti-vitamina K, monitorizar INR. Aminoglicosídeos: vigiar níveis e função renal. Cloranfenicol: antagonismo in vitro. Probenecida: não reduz a eliminação. Coombs e galactosemia falsos positivos; glicosúria por métodos enzimáticos.
- `gr` (RCM 4.6): “La ceftriaxona solamente se debe administrar durante el embarazo, particularmente en el primer trimestre, si los beneficios esperados son mayores que los riesgos.”
  - Atual: Pode ser usada.
  - Proposto: Atravessa a placenta; dados limitados, sem efeitos nocivos em animais. Usar só se o benefício superar o risco, sobretudo no 1.º trimestre.
- `al` (RCM 4.6): “La ceftriaxona pasa a la leche materna en concentraciones bajas, pero en dosis terapéuticas no es de esperar ningún efecto en el lactante.”
  - Atual: (vazio)
  - Proposto: Excretada no leite em baixas concentrações; sem efeitos esperados a doses terapêuticas, mas possível diarreia, candidíase e sensibilização; decidir entre amamentar e tratar.

**A confirmar**

- `pos` (RCM 4.1/4.2): (sem citação: não encontrada na FT)
  - Atual: 1–2 g IV ou IM 24/24 h. / Meningite: 2 g 12/12 h. / Gonorreia: 1 g IM dose única. / Profilaxia da PBE na HDA: 1 g/dia.
  - Proposto: [Linha ‘Profilaxia da PBE na HDA: 1 g/dia’] não consta nas indicações nem na posologia da FT; indicação baseada em orientações clínicas: manter com a nota ‘fora do RCM’ ou confirmar no RCM PT.

**Conforme**

- int: calcio-iv (4.3/4.5) e varfarina (4.5).
- pos adultos 1–2 g/dia e meningite 2–4 g/dia (4.2).
- ped 50–80 mg/kg/dia; meningite 100 mg/kg (máx. 4 g) (4.2).
- ea (4.8).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Ceftazidima (`ceftazidima`)

- Fonte: Ceftazidima Kabi 1 g pó para solução injetável, nreg 71574, FT de 20-11-2025, https://cima.aemps.es/cima/dochtml/ft/71574/FT_71574.html
- Fortam não consta no CIMA; usado genérico comercializado IM/IV.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Neumonía nosocomial Infecciones broncopulmonares en fibrosis quística Meningitis bacteriana Otitis media supurativa crónica Otitis externa maligna”
  - Atual: Infeções por Pseudomonas aeruginosa; neutropenia febril; pneumonia nosocomial.
  - Proposto: Pneumonia nosocomial; infeções broncopulmonares na fibrose quística; meningite bacteriana; otite média supurativa crónica; otite externa maligna; ITU, pele e tecidos moles e intra-abdominais complicadas; infeções osteoarticulares; peritonite associada a DPCA; bacteriemia associada; neutropenia febril; profilaxia perioperatória na RTU da próstata. Espetro restrito a Gram-negativos aeróbios: associar outros antibacterianos quando necessário.
- `pos` (RCM 4.2): “Infecciones bronco-pulmonares en fibrosis quística | 100 a 150 mg/kg/día cada 8 h, máximo 9 g al día / la dosis diaria normalmente no debe exceder de 3 g en los mayores de 80 años”
  - Atual: 1–2 g IV 8/8 h.
  - Proposto: Adultos e ≥40 kg: 1–2 g 8/8 h (pneumonia nosocomial, meningite, osteoarticular, pele, intra-abdominais, bacteriemia). / Neutropenia febril: 2 g 8/8 h. / Fibrose quística broncopulmonar: 100–150 mg/kg/dia 8/8 h (máx. 9 g/dia). / ITU complicada: 1–2 g 8/8 h ou 12/12 h. / Profilaxia na RTU da próstata: 1 g na indução da anestesia e 1 g ao retirar a algália. / >80 anos: dose diária habitualmente ≤3 g.
- `ir` (RCM 4.2): “Se debe administrar una dosis de carga inicial de 1 g. / Tras cada periodo de hemodiálisis, la dosis de mantenimiento de ceftazidima recomendada ... debe repetirse.”
  - Atual: ClCr 31–50: 1 g 12/12 h; 16–30: 1 g 24/24 h; 6–15: 500 mg 24/24 h; <6: 500 mg 48/48 h.
  - Proposto: Dose de carga inicial 1 g. ClCr 31–50: 1 g 12/12 h; 16–30: 1 g 24/24 h; 6–15: 500 mg 24/24 h; <6: 500 mg 48/48 h. Infeções graves: aumentar a dose unitária em 50% ou a frequência. Hemodiálise: repetir a dose de manutenção após cada sessão.
- `ped` (RCM 4.2): “25 - 60 mg/kg/día divididos en dos dosis”
  - Atual: 100–150 mg/kg/dia em 3 tomas (máximo 6 g).
  - Proposto: ≥2 meses e <40 kg: 100–150 mg/kg/dia em 3 tomas (máx. 6 g/dia; neutropenia 150 mg/kg/dia). Neonatos e lactentes ≤2 meses: 25–60 mg/kg/dia em 2 tomas (semivida 3–4× a do adulto).
- `ih` (RCM 4.2): “No hay datos en pacientes con insuficiencia hepática grave”
  - Atual: Sem ajuste.
  - Proposto: Sem ajuste na IH ligeira a moderada; sem dados na IH grave (monitorização clínica estreita).
- `intx` (RCM 4.5): “Cloranfenicol es antagonista in vitro de ceftazidima y otras cefalosporinas.”
  - Atual: (vazio)
  - Proposto: Doses altas com nefrotóxicos: pode alterar a função renal. Cloranfenicol: antagonismo in vitro. Estudos de interação só com probenecida e furosemida.
- `gr` (RCM 4.6): “Ceftazidima Kabi sólo debe emplearse en mujeres embarazadas cuando el beneficio supere el riesgo.”
  - Atual: Pode ser usada.
  - Proposto: Dados limitados, sem efeitos nocivos em animais; usar só se o benefício superar o risco.
- `al` (RCM 4.6): “Ceftazidima se puede usar durante la lactancia.”
  - Atual: (vazio)
  - Proposto: Excretada no leite em pequenas quantidades; sem efeitos previstos no lactente a doses terapêuticas: pode ser usada.

**Conforme**

- ci (4.3).
- ir: escalões 31–50, 16–30, 6–15, <6 e doses (4.2 tabela 3).
- pos 1–2 g 8/8 h (4.2).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Cefepima (`cefepima`)

- Fonte: Cefepima Qilu 1 g pó para solução injetável e perfusão; Cefepima Kabi 1 g, nreg 83635 (e 72750 como confirmação), FT de 09-12-2024 (Qilu); 24-05-2017 (Kabi), https://cima.aemps.es/cima/dochtml/ft/83635/FT_83635.html
- Maxipime não consta no CIMA. Escolhida a ficha mais recente (Qilu); a da Kabi (2017) é antiga. As duas só referem 2 g como dose adulto (12/12 h e 8/8 h).

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Bacteriemia asociada ... Neumonía aguda. Infecciones complicadas del tracto urinario. Infección de la cavidad abdominal, lo que incluye peritonitis. ... Infecciones de la vesícula biliar y las vías biliares.”
  - Atual: Pneumonia nosocomial, neutropenia febril, infeções por Gram-negativos incluindo Pseudomonas.
  - Proposto: Adultos: bacteriemia associada; pneumonia aguda; ITU complicadas; infeção intra-abdominal incl. peritonite; infeções da vesícula e vias biliares; tratamento empírico de febre com neutropenia. Crianças: bacteriemia associada, pneumonia, ITU complicadas, meningite bacteriana, neutropenia febril. [Ficha Kabi 2017: pneumonia nosocomial, ITU, intra-abdominais complicadas e neutropenia febril]
- `pos` (RCM 4.2): “Infecciones graves ... 2 g cada 12 horas | Infecciones muy graves ... 2 g cada 8 horas”
  - Atual: 1–2 g IV 12/12 h; neutropenia febril ou Pseudomonas: 2 g 8/8 h.
  - Proposto: Infeções graves (sépsis, pneumonia, ITU complicada, vias biliares): 2 g 12/12 h. / Infeções muito graves (intra-abdominais incl. peritonite) e neutropenia febril empírica: 2 g 8/8 h. / Duração habitual 7–10 dias (neutropenia: 7 dias ou até resolução). [A opção ‘1 g 12/12 h’ e ‘Pseudomonas: 2 g 8/8 h’ da ficha atual não constam nestas FT: a confirmar no RCM PT]
- `ci` (RCM 4.3): “Hipersensibilidad a la clase de antibióticos de las cefalosporinas o a cualquier otro antibiótico betalactámico (p. ej., penicilinas, monobactámicos o carbapenémicos).”
  - Atual: Hipersensibilidade a cefalosporinas; anafilaxia a penicilinas.
  - Proposto: Hipersensibilidade a cefepima, a qualquer cefalosporina ou a qualquer outro beta-lactâmico (penicilinas, monobactâmicos, carbapenemes).
- `ir` (RCM 4.2): “1 g de cefepima el primer día de tratamiento y 500 mg de cefepima/día en cada uno de los días subsiguientes”
  - Atual: ClCr 30–50: 2 g 24/24 h (ou 2 g 12/12 h no esquema de 8/8 h); 11–29: 1–2 g 24/24 h; ≤10: 0,5–1 g 24/24 h.
  - Proposto: ClCr 30–50: 2 g 24/24 h (grave) ou 2 g 12/12 h (muito grave); 11–29: 1 g 24/24 h (grave) ou 2 g 24/24 h (muito grave); <11: 500 mg 24/24 h (grave) ou 1 g 24/24 h (muito grave). Hemodiálise: 1 g no 1.º dia e 500 mg/dia (neutropenia febril: 1 g/dia), dado após a diálise.
- `ped` (RCM 4.2): “La dosis en niños no debe sobrepasar la dosis máxima de adultos (2 g cada 8 horas).”
  - Atual: >2 meses: 50 mg/kg 8/8 a 12/12 h.
  - Proposto: 2 meses–12 anos e <40 kg: 50 mg/kg 12/12 h (infeções graves: 8/8 h; sépsis, meningite, neutropenia febril: 50 mg/kg 8/8 h), máx. 2 g/dose; 1–2 meses: 30 mg/kg 12/12 h ou 8/8 h (Qilu; a FT Kabi refere dados insuficientes <2 meses: a confirmar). >40 kg: dose de adulto.
- `intx` (RCM 4.5): “El uso simultáneo con antibióticos bacteriostáticos podría afectar al mecanismo de acción de los antibióticos betalactámicos.”
  - Atual: (vazio)
  - Proposto: Bacteriostáticos podem antagonizar os beta-lactâmicos. Nefrotóxicos (aminoglicosídeos, diuréticos potentes): vigiar função renal. Cumarínicos: possível potenciação. Coombs e glicosúria falsos positivos com métodos não enzimáticos. [Os dois primeiros itens vêm da FT Kabi; a Qilu refere ‘no se han realizado estudios’]
- `gr` (RCM 4.6): “únicamente se debe usar cefepima después de una cuidadosa evaluación beneficio-riesgo, especialmente en los tres primeros meses de embarazo.”
  - Atual: Usar se necessário.
  - Proposto: Atravessa a placenta; dados insuficientes. Usar só após avaliação cuidadosa benefício-risco, sobretudo no 1.º trimestre.
- `al` (RCM 4.6): “los lactantes alimentados con leche materna se podría producir diarrea, candidiasis o erupción, con lo que se debe interrumpir la lactancia.”
  - Atual: (vazio)
  - Proposto: Excretada no leite: usar só após avaliação estrita benefício-risco; se surgir diarreia, candidíase ou exantema no lactente, interromper a amamentação.

**Formato**

- `ir` (RCM —): (sem citação)
  - Atual: ClCr 30–50: 2 g 24/24 h (ou 2 g 12/12 h no esquema de 8/8 h); 11–29: 1–2 g 24/24 h; ≤10: 0,5–1 g 24/24 h.
  - Proposto: (formato) Substituir ‘≤10’ por ‘<11’ para escalões contínuos sem sobreposição com ‘11–29’; verificar com a calculadora.

**Conforme**

- ir: ClCr 30–50, 11–29, ≤10 (4.2 Qilu) — conforme em valores.
- ih: sem ajuste (4.2).
- prec: neurotoxicidade na IR (4.4).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Meropenem (`meropenem`)

- Fonte: Meropenem Kabi 1000 mg pó para solução injetável e perfusão, nreg 72611, FT de 14-08-2026, https://cima.aemps.es/cima/dochtml/ft/72611/FT_72611.html
- Meronem I.V. 500 mg consta como não comercializado; usado genérico.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Neumonía grave, incluyendo neumonía adquirida en el hospital y asociada a ventilación - Infecciones broncopulmonares en fibrosis quística - Infecciones complicadas del tracto urinario”
  - Atual: Infeções graves por Gram-negativos multirresistentes (ESBL), pneumonia nosocomial, intra-abdominais, meningite, neutropenia febril.
  - Proposto: Adultos e crianças >3 meses: pneumonia grave (incl. nosocomial e associada a ventilação); infeções broncopulmonares na fibrose quística; ITU complicadas; intra-abdominais complicadas; infeções intra e pós-parto; pele e tecidos moles complicadas; meningite bacteriana aguda; bacteriemia associada; neutropenia febril. [‘Gram-negativos multirresistentes (ESBL)’ não é indicação da FT: a confirmar]
- `pos` (RCM 4.2): “Meningitis bacteriana aguda 2 g / Tratamiento de pacientes con neutropenia febril 1 g”
  - Atual: 1 g IV 8/8 h; meningite ou fibrose quística: 2 g 8/8 h.
  - Proposto: 500 mg ou 1 g IV 8/8 h (pneumonia grave, ITU complicada, intra-abdominais, intra e pós-parto, pele). / Fibrose quística e meningite bacteriana aguda: 2 g 8/8 h. / Neutropenia febril: 1 g 8/8 h. / Microrganismos menos sensíveis ou infeções muito graves: até 2 g 8/8 h.
- `ci` (RCM 4.3): “Hipersensibilidad grave (por ejemplo reacción anafiláctica, reacción cutánea grave) a cualquier otro tipo de agente antibacteriano betalactámico”
  - Atual: Hipersensibilidade a carbapenemes; anafilaxia a outros beta-lactâmicos.
  - Proposto: Hipersensibilidade a carbapenemes; hipersensibilidade grave (anafilaxia, reação cutânea grave) a outros beta-lactâmicos.
- `ped` (RCM 4.2): “los limitados datos de farmacocinética sugieren que 20 mg/kg cada 8 horas puede ser un régimen apropiado”
  - Atual: 10–20 mg/kg 8/8 h; meningite 40 mg/kg 8/8 h.
  - Proposto: 3 meses–11 anos (até 50 kg): 10 ou 20 mg/kg 8/8 h; fibrose quística e meningite: 40 mg/kg 8/8 h; neutropenia febril: 20 mg/kg 8/8 h. >50 kg: dose de adulto. <3 meses: segurança/eficácia não estabelecidas (20 mg/kg 8/8 h sugerido por dados limitados).
- `intx` (RCM 4.5): “la co-administración de ácido valproico/valproato de sodio/valpromida con agentes carbapenemes no se considera manejable, y por tanto debe evitarse”
  - Atual: (vazio)
  - Proposto: Valproato/valproato de sódio/valpromida: ↓ 60–100% dos níveis em ~2 dias; evitar. Probenecida: ↑ semivida e níveis de meropenem (precaução). Anticoagulantes orais: ↑ INR, monitorizar.
- `gr` (RCM 4.6): “Como medida de precaución, es preferible evitar el uso de meropenem durante el embarazo.”
  - Atual: Usar se necessário.
  - Proposto: Dados insuficientes; como precaução, preferível evitar na gravidez.
- `al` (RCM 4.6): “Meropenem Kabi no debe utilizarse en mujeres en periodo de lactancia a menos que el beneficio potencial para la madre justifique el riesgo potencial para el bebé.”
  - Atual: (vazio)
  - Proposto: Pequenas quantidades excretadas no leite; não usar na amamentação, salvo se o benefício para a mãe justificar o risco para o lactente.

**Formato**

- `ir` (RCM 4.2): “Dosis (basada en un rango de “unidad” de dosis de 500 mg o 1 g o 2 g)”
  - Atual: ClCr 26–50: 1 g 12/12 h; 10–25: 500 mg 12/12 h; <10: 500 mg 24/24 h.
  - Proposto: (formato) A ficha expressa doses fixas (1 g/500 mg), mas o RCM ajusta a ‘unidade de dose’ da indicação (500 mg, 1 g ou 2 g): reescrever em fração da dose habitual.

**A confirmar**

- `ir` (RCM 4.2): “10 -25 media unidad de dosis cada 12 horas  < 10 media unidad de dosis cada 12 horas”
  - Atual: ClCr 26–50: 1 g 12/12 h; 10–25: 500 mg 12/12 h; <10: 500 mg 24/24 h.
  - Proposto: ClCr 26–50: dose habitual 12/12 h; 10–25: metade da dose habitual 12/12 h; <10: metade da dose habitual (FT Kabi: 12/12 h; a ficha atual e o modelo da UE usam 24/24 h — a confirmar no RCM PT). Hemodiálise: dose após cada sessão.
- `prec` (RCM 4.2): “Meropenem se administra normalmente por perfusión intravenosa durante aproximadamente 15 a 30 minutos”
  - Atual: Perfusão prolongada (3 h) é uma opção.
  - Proposto: Perfusão IV de 15–30 min (ou bólus de 5 min até 1 g). A perfusão prolongada (3 h) não consta no RCM espanhol: a confirmar no RCM PT. Evitar valproato; vigiar transaminases e bilirrubina, convulsões e colite.

**Conforme**

- int: valproato (4.5).
- ih: sem ajuste (4.2).
- ped: 10–20 mg/kg 8/8 h e 40 mg/kg meningite (4.2).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Imipenem + cilastatina (`imipenem-cilastatina`)

- Fonte: Imipenem/Cilastatina Kabi 500 mg/500 mg pó para solução para perfusão, nreg 71285, FT de 27-01-2026, https://cima.aemps.es/cima/dochtml/ft/71285/FT_71285.html
- Tienam não consta no CIMA; usado genérico. A tabela 1 de ajuste renal vem com caracteres ilegíveis no HTML (símbolos ≥/<); valores lidos por inferência — confirmar.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Infecciones intra-abdominales complicadas - Neumonía grave, incluidas neumonía hospitalaria y asociada a ventilación - Infecciones intraparto y postparto”
  - Atual: Infeções graves polimicrobianas e por Gram-negativos multirresistentes.
  - Proposto: Adultos e crianças ≥1 ano: infeções intra-abdominais complicadas; pneumonia grave (incl. nosocomial e associada a ventilação); infeções intra e pós-parto; ITU complicadas; pele e tecidos moles complicadas; neutropenia febril; bacteriemia associada.
- `pos` (RCM 4.2): “se administren 1.000 mg/1.000 mg cada seis horas. ... La total diaria máxima no debe exceder de 4.000 mg/4.000 mg por día.”
  - Atual: 500 mg IV 6/6 h ou 1 g 6/6–8/8 h (máximo 4 g/dia).
  - Proposto: 500 mg/500 mg IV 6/6 h ou 1 g/1 g 8/8 h ou 6/6 h (máx. 4 g/dia). Microrganismos menos sensíveis (ex. P. aeruginosa) e infeções muito graves (neutropenia febril): 1 g 6/6 h. Perfusão: ≤500 mg em 20–30 min; >500 mg em 40–60 min.
- `ir` (RCM 4.2): “Estos pacientes no deben recibir Imipenem/Cilastatina Kabi a menos que se instaure hemodiálisis en el plazo de 48 horas.”
  - Atual: Esquema de 2 g/dia: ClCr 60–89: 400 mg 6/6 h; 30–59: 300 mg 6/6 h; 15–29: 200 mg 6/6 h; <15: não usar sem hemodiálise.
  - Proposto: Escolher a dose diária habitual e reduzir segundo a ClCr. 2 g/dia: ClCr 60–89: 400 mg 6/6 h; 30–59: 300 mg 6/6 h; 15–29: 200 mg 6/6 h. 3 g/dia: 60–89: 500 mg 6/6 h; 30–59: 500 mg 8/8 h; 15–29: 500 mg 12/12 h. 4 g/dia: 60–89: 750 mg 8/8 h; 30–59: 500 mg 6/6 h; 15–29: 500 mg 12/12 h. <15: não usar, salvo hemodiálise em 48 h (dose de 15–29, após a sessão e 12/12 h). [tabela do HTML com símbolos ilegíveis: confirmar valores no RCM]
- `ped` (RCM 4.2): “los datos clínicos son insuficientes para recomendar una dosificación a niños de menos de 1 año de edad.”
  - Atual: ≥1 ano: 15–25 mg/kg 6/6 h.
  - Proposto: ≥1 ano: 15/15 ou 25/25 mg/kg 6/6 h (25/25 se P. aeruginosa ou infeção muito grave). <1 ano e crianças com IR (creatinina >2 mg/dl): dados insuficientes.
- `ci` (RCM 4.3): “Hipersensibilidad grave (p. ej., reacción anafiláctica, reacción cutánea intensa) a cualquier otro tipo de agente antibacteriano betalactámico”
  - Atual: Hipersensibilidade a carbapenemes; anafilaxia a outros beta-lactâmicos.
  - Proposto: Hipersensibilidade a carbapenemes ou excipientes; hipersensibilidade grave (anafilaxia, reação cutânea intensa) a outros beta-lactâmicos.
- `intx` (RCM 4.5): “Se han notificado convulsiones generalizadas en pacientes que recibieron ganciclovir y imipenem/cilastatina.”
  - Atual: (vazio)
  - Proposto: Ganciclovir: convulsões generalizadas, não associar salvo benefício > risco. Valproato: não recomendado (níveis subterapêuticos). Anticoagulantes orais: ↑ INR. Probenecida: ↑ mínimo dos níveis de imipenem.
- `gr` (RCM 4.6): “Los estudios en monas gestantes han demostrado toxicidad reproductiva”
  - Atual: Usar se necessário.
  - Proposto: Toxicidade reprodutiva em macacas gestantes; risco humano desconhecido. Usar só se o benefício justificar o risco fetal.
- `al` (RCM 4.6): “Imipenem y cilastatina se excretan en la leche materna en pequeñas cantidades.”
  - Atual: (vazio)
  - Proposto: Excretados no leite em pequenas quantidades, com pouca absorção oral; ponderar o benefício da amamentação face ao risco para o lactente.

**A confirmar**

- `prec` (RCM 4.4): “se insta al cumplimiento estricto de las pautas de dosis recomendadas especialmente en estos pacientes”
  - Atual: Preferir meropenem se doença do SNC.
  - Proposto: ‘Preferir meropenem se doença do SNC’ não consta no RCM espanhol, que pede cumprimento estrito da dose em doentes com patologia do SNC ou IR: a confirmar no RCM PT.

**Conforme**

- ir para 2 g/dia (60–89, 30–59, 15–29, <15) (4.2).
- pos 500 mg 6/6 h ou 1 g 6/6–8/8 h, máx. 4 g/dia (4.2).
- ped ≥1 ano 15–25 mg/kg 6/6 h (4.2).
- int: valproato (4.5).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Gentamicina (`gentamicina`)

- Fonte: Genta Gobens 40 mg/ml solução injetável e perfusão, nreg 51885, FT de 14-03-2024, https://cima.aemps.es/cima/dochtml/ft/51885/FT_51885.html
- Única gentamicina injetável com FT no CIMA com estas apresentações; texto atualizado segundo o modelo europeu recente.

**Erro clínico**

- `pos` (RCM 4.2): “La dosis diaria recomendada en adolescentes y adultos con función renal normal es de 3 a 6 mg/kg de peso corporal por día, en 1 (preferente) o hasta 2 dosis únicas.”
  - Atual: 5–7 mg/kg IV 24/24 h (dose única diária). / Endocardite (sinergia): 3 mg/kg/dia.
  - Proposto: 3–6 mg/kg/dia IV ou IM, em 1 toma (preferível) ou até 2; 6 mg/kg/dia em infeções graves ou menor sensibilidade. Duração 7–10 dias. / Endocardite e outras situações em que a dose única diária não é recomendada: doses divididas, com doseamentos.
- `prec` (RCM 4.2): “no se recomienda la dosificación de gentamicina en pacientes con inmunidad debilitada (por ejemplo, neutropenia), insuficiencia renal grave, ascitis, endocarditis bacteriana, pacientes con quemaduras extensas (más del 20 % de la piel) ni en el embarazo.”
  - Atual: Dose única diária. Doseamento sérico (vale indetetável/<1 mg/L). Usar peso ajustado no obeso. Evitar tratamentos >5–7 dias.
  - Proposto: Dose única diária NÃO recomendada em imunodeprimidos (ex. neutropenia), IR grave, ascite, endocardite bacteriana, queimaduras >20% e gravidez. Duração 7–10 dias. Vale (antes da dose seguinte) ≤1 µg/mL em dose única diária (≤2 µg/mL se 2 doses/dia); pico (30–90 min) <12 µg/mL. Obesos: peso ideal + 40% do excesso. Precaução em doenças neuromusculares (ex. Parkinson), surdez prévia e IR avançada.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “cuando los agentes antimicrobianos menos tóxicos no son eficaces. ... para todas las indicaciones, excepto las infecciones complicadas del tracto urinario, solo deben usarse en combinación con otros antibióticos relevantes”
  - Atual: Infeções graves por Gram-negativos (sépsis urinária, pielonefrite), endocardite (sinergia), neutropenia febril.
  - Proposto: Infeções graves por bactérias sensíveis quando antimicrobianos menos tóxicos não são eficazes. Exceto ITU complicadas, usar só em associação com outro antibiótico (sobretudo beta-lactâmico ou ativo em anaeróbios). Usos: ITU complicadas e recorrentes; infeções nosocomiais do trato respiratório inferior (pneumonia grave); intra-abdominais (peritonite); pele e tecidos moles (queimaduras graves); septicemia e bacteriemia; endocardite bacteriana; infeções cirúrgicas. [‘Neutropenia febril’ não consta na FT: a confirmar]
- `ci` (RCM 4.3): “Hipersensibilidad al principio activo, otros aminoglucósidos o a alguno de los excipientes incluidos en la sección 6.1. Miastenia gravis.”
  - Atual: Miastenia gravis.
  - Proposto: Hipersensibilidade à gentamicina, a outros aminoglicosídeos ou a excipientes; miastenia gravis.
- `ped` (RCM 4.2): “La dosis diaria recomendada en niños más mayores (de 2 a 12 años) con función renal normal es de 3 a 6 mg/kg de peso corporal por día”
  - Atual: 7 mg/kg/dia em dose única (>1 mês).
  - Proposto: Recém-nascidos: 4–7 mg/kg/dia em dose única. Lactentes após o 1.º mês: 4,5–7,5 mg/kg/dia em 1 (preferível) ou 2 doses. 2–12 anos: 3–6 mg/kg/dia em 1 (preferível) ou 2 doses. Não dar às crianças que precisem de menos de 40 mg (frasco 2 ml de 20 mg/ml), 80 mg (40 mg/ml) ou 240 mg (80 mg/ml).
- `intx` (RCM 4.5): “Los aminoglucósidos pueden aumentar el efecto dañino para los riñones del metoxiflurano.”
  - Atual: (vazio)
  - Proposto: Relaxantes musculares e éter: ↑ bloqueio neuromuscular (cloreto de cálcio pode reverter). Metoxiflurano: nefropatia grave. Nefrotóxicos/ototóxicos (anfotericina B, colistina, ciclosporina, cisplatina, vancomicina, outros aminoglicosídeos, algumas cefalosporinas, diuréticos de ansa): ↑ toxicidade; cisplatina até 3–4 semanas depois. Carbenicilina na IR grave: ↓ semivida da gentamicina.
- `gr` (RCM 4.6): “la gentamicina no debe usarse durante el embarazo a menos que se trate de una indicación que ponga en peligro la vida y si no hay alternativas de tratamiento disponibles.”
  - Atual: Evitar (ototoxicidade fetal).
  - Proposto: Atravessa a placenta; risco de lesão renal e do ouvido interno fetal. Não usar, salvo indicação com risco de vida sem alternativa; vigiar função renal e auditiva do recém-nascido.
- `al` (RCM 4.6): “La gentamicina se excreta en la leche materna, y se detectó en concentraciones bajas en el suero de los niños amamantados.”
  - Atual: (vazio)
  - Proposto: Excretada no leite em baixas concentrações (detetada no soro do lactente); possível diarreia, candidíase e sensibilização; decidir suspender a amamentação ou o tratamento.

**A confirmar**

- `ir` (RCM 4.2): “La dosis normal recomendada después de la diálisis es de 1 a 1,7 mg/kg de peso corporal.”
  - Atual: ClCr ≥60: 24/24 h; 40–59: 36/36 h; 20–39: 48/48 h (nomograma de dose única diária, com doseamentos).
  - Proposto: Reduzir a dose ou alargar o intervalo, sempre com doseamentos séricos (intervalo ≈ intervalo normal × 100/ClCr). Com 80 mg (60 mg se <60 kg): ClCr ≥73: 8/8 h; 30–72: 12/12 h; 12–29: 24/24 h; 6–11: 48/48 h. Hemodiálise: 1–1,7 mg/kg após cada sessão, ajustada ao doseamento. [O nomograma de dose única diária da ficha atual não consta no RCM: a confirmar]

**Conforme**

- ih: sem ajuste (4.2).
- ea: nefro/ototoxicidade e bloqueio neuromuscular (4.4/4.8).
- int: relaxantes musculares e nefrotóxicos (4.5).

- `rcm` e `fonte`: em falta; proposta no bloco JSON.

## Lacunas no campo `int` (só relato)

- benzilpenicilina-benzatinica: só metotrexato; a FT refere ainda AINE/probenecida, anticoagulantes orais, alopurinol, digoxina, tetraciclinas/cloranfenicol (4.5).
- piperacilina-tazobactam: faltam bloqueadores neuromusculares não despolarizantes (vecurónio), anticoagulantes, probenecida; aminoglicosídeos só aparecem em `intx`.
- cefadroxil: `int` vazio, mas a FT (4.5) manda evitar aminoglicosídeos, polimixina B, colistina, diuréticos de ansa e bacteriostáticos.
- cefuroxima: faltam varfarina/anticoagulantes orais, probenecida, diuréticos de ansa/nefrotóxicos; “ibp” cobre só parte dos redutores da acidez (FT: qualquer fármaco que reduza a acidez gástrica).
- cefixima: faltam nefrotóxicos (aminoglicosídeos, colistina, diuréticos potentes) e nifedipina.
- meropenem: faltam probenecida e anticoagulantes orais (valproato presente).
- imipenem-cilastatina: falta ganciclovir (convulsões) e anticoagulantes orais.
- gentamicina: faltam metoxiflurano, cisplatina, anfotericina B, colistina; alvo composto “diuretico-ansa, vancomicina, ciclosporina, nefrotoxico” depende de a tag `nefrotoxico` existir noutras fichas.
- ceftriaxona, ceftazidima, cefepima, amoxicilina, ampicilina, flucloxacilina: sem lacunas claras face à FT consultada (ampicilina/flucloxacilina não validáveis). Nota: a FT Qilu da cefepima declara que não foram feitos estudos de interação; a interação cefepima–aminoglicosídeo vem da FT Kabi (4.5).

## Resumo em números

- Fichas revistas: 14 (12 confrontadas com FT do CIMA; 2 não validáveis: ampicilina, flucloxacilina).
- Propostas no JSON: 134 (incl. 24 de `rcm`/`fonte`).
- Erro clínico: 4
- Desatualizado/incompleto: 97
- Formato: 26
- A confirmar: 7
- Fichas sem fonte oficial consultada/validada: 14 (todas continuam “não validadas por revisor clínico”; 2 sem qualquer fonte).
- Campos em falta: `al` em 14/14 (proposto em 12); `rcm` e `fonte` em 14/14 (propostos em 12); `intx` vazio em 11 fichas (todas exceto benzilpenicilina, piperacilina-tazobactam e cefadroxil; esta última afirma indevidamente ‘sem interações’, ver Erro clínico).

## Correções propostas (JSON)

```json
[
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Sífilis; faringite estreptocócica; profilaxia da febre reumática.",
    "proposto": "Faringite/amigdalite estreptocócica; sífilis primária, secundária e latente (exceto neurossífilis); erisipela; bouba (pian) e pinta. Profilaxia da febre reumática, da glomerulonefrite pós-estreptocócica e da erisipela.",
    "rcm_secao": "4.1",
    "citacao": "Faringitis y amigdalitis, Sífilis: primaria y secundaria. Sífilis latente (excepto neurosífilis). Erisipela. Pian o pinta",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "Sífilis primária, secundária ou latente precoce: 2,4 MUI IM dose única.\nSífilis latente tardia: 2,4 MUI IM semanal, 3 semanas.\nFaringite: 1,2 MUI IM dose única.\nProfilaxia da febre reumática: 1,2 MUI IM cada 3–4 semanas.",
    "proposto": "Faringite/amigdalite: 1,2 MUI IM dose única.\nSífilis primária e secundária: 2,4 MUI IM dose única.\nSífilis latente tardia: 2,4 MUI IM 1×/semana, 3 semanas.\nErisipela, bouba ou pinta: 1,2 MUI IM dose única.\nProfilaxia da febre reumática, glomerulonefrite pós-estreptocócica e erisipela: 1,2 MUI IM cada 3–4 semanas.",
    "rcm_secao": "4.2",
    "citacao": "Primaria y secundaria: Adultos y adolescentes: la dosis recomendada es de 2.400.000 UI administrada en dosis única. [‘sífilis latente precoce’ não consta na FT: manter só se o RCM PT a incluir]",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "<27 kg: 600 000 UI IM; ≥27 kg: 1,2 MUI IM.",
    "proposto": "Faringite, erisipela, bouba/pinta e profilaxia: <30 kg 600 000 UI; >30 kg 1,2 MUI (dose única, ou cada 3–4 semanas na profilaxia). Sífilis: 50 000 UI/kg IM dose única (máx. 2,4 MUI); sífilis congénita sem atingimento neurológico: 50 000 UI/kg dose única.",
    "rcm_secao": "4.2",
    "citacao": "Niños de < 30 kg de peso corporal: 600.000 UI una vez por semana, en dosis única. [ficha atual usa limiar de 27 kg: a confirmar no RCM PT]",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade às penicilinas. Nunca administrar por via IV.",
    "proposto": "Hipersensibilidade às penicilinas ou a qualquer excipiente (lecitina de soja: alergia a amendoim ou soja). Nunca administrar por via IV. Evitar se reação alérgica imediata prévia a cefalosporinas.",
    "rcm_secao": "4.3",
    "citacao": "Este medicamento contiene aceite de cacahuete y/o aceite de soja. No debe utilizarse en caso de alergia al cacahuete o a la soja.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Injeção IM profunda, lenta. Vigiar 30 min após a administração.",
    "proposto": "Apenas IM profunda, lenta, longe de vasos e nervos; não usar em tecidos com perfusão reduzida (risco de lesão vascular/neurológica). Vigiar ≥30 min após a administração. Reação de Jarisch-Herxheimer na sífilis. Tratamento >5 dias: hemograma e função renal. Se não se puder excluir atingimento neurológico (sífilis congénita, neurossífilis), usar penicilina com maior nível no LCR.",
    "rcm_secao": "4.4",
    "citacao": "Si no se puede excluir la afectación neurológica en pacientes con sífilis congénita, se deben usar formas de penicilina que alcanzan un nivel más alto en el líquido cefalorraquídeo.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "A probenecida aumenta as concentrações de penicilina.",
    "proposto": "Probenecida e AINE (indometacina, salicilatos em dose alta): ↑ níveis de penicilina. Metotrexato: ↓ excreção, evitar ou monitorizar níveis. Anticoagulantes orais: ↑ efeito e risco hemorrágico. Alopurinol: ↑ exantema. Digoxina: risco de bradicardia. Bacteriostáticos (tetraciclinas, cloranfenicol): possível antagonismo.",
    "rcm_secao": "4.5",
    "citacao": "Antiinflamatorios, antirreumáticos y antipiréticos: especialmente indometacina, fenilbutazona y salicilatos en dosis altas, debe señalarse que la excreción se inhibe competitivamente",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Sem ajuste habitual.",
    "proposto": "ClCr 60–100: dose normal; 10–59: 75% da dose; <10: 20–50% da dose (máx. 1–3 MUI/dia). Hemodiálise: decidir caso a caso. [valores da tabela da FT inconsistentes: confirmar no RCM PT]",
    "rcm_secao": "4.2",
    "citacao": "En pacientes con insuficiencia renal, deberá ajustarse la dosis en función del grado de severidad de insuficiencia renal.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Sem ajuste.",
    "proposto": "Sem ajuste habitual; na insuficiência hepática e renal muito graves pode haver atraso na degradação e excreção das penicilinas.",
    "rcm_secao": "4.2",
    "citacao": "En casos muy graves de insuficiencia hepática y renal, puede haber un retraso en la degradación y excreción de penicilinas.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Dor no local de injeção, reações de hipersensibilidade incluindo anafilaxia; reação de Jarisch-Herxheimer no tratamento da sífilis.",
    "proposto": "Dor ou infiltração no local de injeção, candidíase, náuseas, diarreia, exantema e prurido; reação de Jarisch-Herxheimer na sífilis; hipersensibilidade incluindo anafilaxia e doença do soro; reações cutâneas graves (SJS, NET, DRESS, PEGA); encefalopatia/convulsões com doses altas; nefrite intersticial; discrasias sanguíneas (raras). Injeção intravascular acidental: síndrome de Hoigné.",
    "rcm_secao": "4.8",
    "citacao": "Dolor y/o infiltrados en el punto de inyección. / Se han notificado reacciones adversas cutáneas graves SCARs",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Tratamento de eleição da sífilis na gravidez.",
    "proposto": "Usar se benefício superar o risco (RCM); é o tratamento de eleição da sífilis na gravidez (orientações clínicas).",
    "rcm_secao": "4.6",
    "citacao": "El uso de BENZETACIL durante el embarazo está indicado siempre y cuando se evalúe el riesgo-beneficio.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada no leite; possível sensibilização ou alteração da flora intestinal do lactente. Suspender a amamentação se diarreia, candidíase ou exantema; pode retomar 24 h após terminar o tratamento.",
    "rcm_secao": "4.6",
    "citacao": "La lactancia puede reanudarse 24 horas después de suspender el tratamiento.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/22295/FT_22295.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "benzilpenicilina-benzatinica",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Benzetacil (AEMPS/CIMA, Espanha, nreg 22295), de 19-06-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções respiratórias (otite, sinusite, pneumonia da comunidade), erradicação de H. pylori, profilaxia da endocardite, doença de Lyme.",
    "proposto": "Sinusite bacteriana aguda; otite média aguda; amigdalite/faringite estreptocócica; exacerbações agudas de bronquite crónica; pneumonia da comunidade; cistite aguda; bacteriúria assintomática na gravidez; pielonefrite aguda; febre tifoide e paratifoide; abcessos dentários com celulite; infeção protésica articular; erradicação de H. pylori; doença de Lyme. Profilaxia da endocardite.",
    "rcm_secao": "4.1",
    "citacao": "Sinusitis bacteriana aguda. Otitis media aguda. Amigdalitis y faringitis estreptocócica aguda. Exacerbaciones agudas de bronquitis crónicas. Neumonía adquirida en la comunidad. Cistitis aguda. Bacteriuria asintomática en el embarazo. Pielonefritis aguda. Fiebre tifoidea y paratifoidea. Abscesos dentales con celulitis diseminada. Infección protésica articular.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade a beta-lactâmicos.",
    "proposto": "Hipersensibilidade às penicilinas ou a qualquer excipiente; antecedentes de reação de hipersensibilidade imediata grave (ex. anafilaxia) a outro beta-lactâmico.",
    "rcm_secao": "4.3",
    "citacao": "Antecedentes de una reacción de hipersensibilidad inmediata grave (p. ej. anafilaxia) a otro agente beta-lactámico (p. ej. una cefalosporina, carbapenem o monobactámico).",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Evitar na suspeita de mononucleose infecciosa.",
    "proposto": "Evitar na suspeita de mononucleose infecciosa. Convulsões possíveis na IR, doses altas ou predisposição. Cristalúria com doses altas: manter hidratação/diurese. PEGA: suspender e não reintroduzir. Reação de Jarisch-Herxheimer na doença de Lyme. Tratamento prolongado: avaliar função renal, hepática e hematológica. Anticoagulantes orais: monitorizar INR.",
    "rcm_secao": "4.4",
    "citacao": "Se debe evitar usar amoxicilina en caso de sospecha de mononucleosis infecciosa",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "500 mg–1 g 8/8 h.\nPneumonia da comunidade: 1 g 8/8 h.\nH. pylori: 1 g 12/12 h (em associação).\nProfilaxia da endocardite: 2 g dose única 30–60 min antes do procedimento.",
    "proposto": "Infeções ORL, respiratórias, urinárias e outras (adultos e ≥40 kg): 250–500 mg 8/8 h ou 750 mg–1 g 12/12 h; graves: 750 mg–1 g 8/8 h.\nPneumonia da comunidade, amigdalite/faringite, exacerbação de bronquite crónica: 500 mg–1 g 8/8 h.\nCistite aguda: 3 g 12/12 h, 1 dia (alternativa).\nFebre tifoide/paratifoide: 500 mg–2 g 8/8 h.\nInfeção protésica articular: 500 mg–1 g 8/8 h.\nH. pylori: 750 mg–1 g 12/12 h, 7 dias (com IBP e outro antibiótico).\nDoença de Lyme: precoce 500 mg–1 g 8/8 h (máx. 4 g/dia), 14 dias (10–21); tardia 500 mg–2 g 8/8 h (máx. 6 g/dia), 10–30 dias.\nProfilaxia da endocardite: 2 g dose única, 30–60 min antes do procedimento.",
    "rcm_secao": "4.2",
    "citacao": "La cistitis aguda se puede tratar con 3 g dos veces al día, durante un día / Febre tifoidea: De 500 mg a 2 g cada 8 horas",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr 10–30: máximo 500 mg 12/12 h; <10: máximo 500 mg 24/24 h.",
    "proposto": "ClCr 10–30: máximo 500 mg 12/12 h; <10: máximo 500 mg/dia. Hemodiálise: 500 mg/24 h, com dose adicional de 500 mg antes e outra após cada sessão. Diálise peritoneal: máx. 500 mg/dia.",
    "rcm_secao": "4.2",
    "citacao": "En pacientes que están recibiendo hemodiálisis ... 500 mg cada 24 h. Antes de la hemodiálisis se debe administrar una dosis adicional de 500 mg.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Sem ajuste.",
    "proposto": "Dosear com precaução e monitorizar regularmente a função hepática.",
    "rcm_secao": "4.2",
    "citacao": "Dosificar con precaución y monitorizar la función hepática a intervalos regulares (ver secciones 4.4 y 4.8).",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "40–90 mg/kg/dia em 2–3 tomas (otite média aguda: 80–90 mg/kg/dia).",
    "proposto": "<40 kg: 20–90 mg/kg/dia em doses divididas (amigdalite/faringite: 40–90); 2 tomas/dia só nas doses do limite superior. Febre tifoide: 100 mg/kg/dia em 3 tomas. Lyme: precoce 25–50 mg/kg/dia em 3 tomas, 10–21 dias; tardia 100 mg/kg/dia em 3 tomas, 10–30 dias. Profilaxia da endocardite: 50 mg/kg dose única. ≥40 kg: dose de adulto. [a ficha atual refere ‘otite 80–90 mg/kg/dia’, que não consta na FT: a confirmar]",
    "rcm_secao": "4.2",
    "citacao": "De 20 a 90 mg/kg/día en dosis divididas / Solo se deben considerar pautas posológicas de dos veces al día cuando la dosis está en el rango superior.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Diarreia, náuseas, exantema (frequente na mononucleose infecciosa), reações de hipersensibilidade, colite por C. difficile.",
    "proposto": "Diarreia e náuseas (frequentes), exantema; vómitos, urticária e prurido (pouco frequentes); colite associada a antibióticos; reações alérgicas graves (anafilaxia, doença do soro, síndrome de Kounis); reações cutâneas graves (SJS, NET, DRESS, PEGA); convulsões; cristalúria; nefrite intersticial; hepatite e icterícia colestática; discrasias sanguíneas; reação de Jarisch-Herxheimer (Lyme).",
    "rcm_secao": "4.8",
    "citacao": "Cristaluria (incluyendo lesión renal aguda) / Síndrome de Kounis",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Probenecida: uso concomitante não recomendado (↑ níveis de amoxicilina). Alopurinol: ↑ reações cutâneas alérgicas. Tetraciclinas e outros bacteriostáticos: possível antagonismo. Anticoagulantes orais (acenocumarol, varfarina): ↑ INR, monitorizar. Metotrexato: ↓ excreção, ↑ toxicidade.",
    "rcm_secao": "4.5",
    "citacao": "No se recomienda el uso concomitante de probenecid.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada no leite em pequenas quantidades (risco de sensibilização, diarreia e candidíase no lactente); usar só após avaliação benefício-risco.",
    "rcm_secao": "4.6",
    "citacao": "La amoxicilina se excreta por la leche humana en pequeñas cantidades con posible riesgo de sensibilización.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/50239/FT_50239.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "amoxicilina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Clamoxyl 500 mg cápsulas duras (AEMPS/CIMA, Espanha, nreg 50239), de 06-06-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Pneumonia nosocomial, infeções intra-abdominais, urinárias, pele e tecidos moles complicadas; neutropenia febril.",
    "proposto": "Adultos e adolescentes: pneumonia grave (incl. nosocomial e associada a ventilação); ITU complicadas (incl. pielonefrite); infeções intra-abdominais complicadas; pele e tecidos moles complicadas (incl. pé diabético); bacteriemia associada; neutropenia febril. Crianças 2–12 anos: infeções intra-abdominais complicadas e neutropenia febril. Não recomendado em bacteriemia por E. coli/K. pneumoniae ESBL não sensíveis a ceftriaxona.",
    "rcm_secao": "4.1",
    "citacao": "Neumonía grave incluyendo neumonía hospitalaria y asociada a ventilación mecánica ... Nota: no se recomienda el uso para bacteriemia debida a E. coli y K. pneumoniae (no sensible a ceftriaxona) productoras de betalactamasa de espectro extendido",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade a beta-lactâmicos.",
    "proposto": "Hipersensibilidade a penicilinas ou a qualquer excipiente; antecedentes de reações alérgicas agudas graves a outro beta-lactâmico (cefalosporinas, monobactâmicos, carbapenemes).",
    "rcm_secao": "4.3",
    "citacao": "Antecedentes de reacciones alérgicas agudas graves a cualquier otro principio activo betalactámico (por ejemplo, cefalosporinas, monobactámicos o carbapenémicos).",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "4,5 g IV 8/8 h; infeções graves ou neutropenia febril: 4,5 g 6/6 h.",
    "proposto": "4 g/0,5 g (4,5 g) IV 8/8 h, em perfusão de 30 min.\nPneumonia grave/nosocomial e neutropenia febril: 4 g/0,5 g 6/6 h (também em outras infeções particularmente graves).\nDuração habitual: 5–14 dias.",
    "rcm_secao": "4.2",
    "citacao": "Para la neumonía hospitalaria y las infecciones bacterianas en pacientes neutropénicos, la dosis recomendada es de 4 g de piperacilina/0,5 g de tazobactam administrados cada 6 horas.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Perfusão prolongada (4 h) é uma opção em infeções graves.",
    "proposto": "Perfusão IV de 30 min no RCM; perfusão prolongada (4 h) é prática de alguns centros e não consta no RCM espanhol (a confirmar no RCM PT). Vigiar função renal (↑ lesão renal aguda com vancomicina), hemograma, potássio e reações cutâneas graves. Não misturar com aminoglicosídeos na mesma solução.",
    "rcm_secao": "4.2",
    "citacao": "Piperacilina/tazobactam 4 g/0,5 g se administra por perfusión intravenosa (a lo largo de 30 minutos).",
    "classe": "A confirmar"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "Não misturar com aminoglicosídeos na mesma solução (inativação).",
    "proposto": "Relaxantes musculares não despolarizantes (vecurónio): prolongam o bloqueio neuromuscular. Anticoagulantes (heparina, orais): vigiar coagulação. Metotrexato: ↓ eliminação, monitorizar níveis. Probenecida: ↑ semivida. Aminoglicosídeos: inativação na IR grave; não misturar. Vancomicina: ↑ lesão renal aguda.",
    "rcm_secao": "4.5",
    "citacao": "En su administración concomitante con vecuronio, la piperacilina ha sido relacionada con la prolongación del bloqueo neuromuscular del vecuronio.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "2–12 anos: 100/12,5 mg/kg 8/8 h (máximo 4 g/0,5 g por dose).",
    "proposto": "2–12 anos: infeções intra-abdominais complicadas 100/12,5 mg/kg 8/8 h; neutropenia febril 80/10 mg/kg 6/6 h (máx. 4 g/0,5 g por dose). IR (ClCr ≤50; símbolo ilegível no HTML, a confirmar): 70/8,75 mg/kg 8/8 h. <2 anos: segurança e eficácia não estabelecidas.",
    "rcm_secao": "4.2",
    "citacao": "No se han establecido la seguridad y la eficacia de Piperacilina/Tazobactam en niños de 0 a 2 años.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Diarreia, colite por C. difficile, trombocitopenia, hipocaliemia, nefrite intersticial; ↑ lesão renal aguda associada à vancomicina.",
    "proposto": "Diarreia (muito frequente); náuseas, vómitos, exantema, prurido, cefaleia, insónia, candidíase; hipocaliemia; trombocitopenia, anemia, leucopenia; colite pseudomembranosa; reações de hipersensibilidade (incl. anafilaxia e síndrome de Kounis); reações cutâneas graves (SJS, NET, DRESS, PEGA); convulsões/encefalopatia; insuficiência renal/nefrite; ↑ transaminases.",
    "rcm_secao": "4.8",
    "citacao": "Síndrome de Kounis ... Los antibióticos betalactámicos, incluido piperacilina tazobactam, pueden dar lugar a manifestaciones de encefalopatía y convulsiones",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Usar se necessário.",
    "proposto": "Atravessa a placenta; toxicidade reprodutiva em animais sem teratogenicidade. Usar só se claramente indicado (benefício > risco).",
    "rcm_secao": "4.6",
    "citacao": "Piperacilina/tazobactam sólo se deben utilizar durante el embarazo si está claramente indicado",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Piperacilina excretada no leite em baixas concentrações; tazobactam não estudado. Tratar só se o benefício superar o risco.",
    "rcm_secao": "4.6",
    "citacao": "La piperacilina se excreta en bajas concentraciones en la leche materna; no se han estudiado las concentraciones de tazobactam en la leche materna.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/71601/FT_71601.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "piperacilina-tazobactam",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Piperacilina/Tazobactam Kabi 4 g/0,5 g (AEMPS/CIMA, Espanha, nreg 71601), de 14-04-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "cefadroxil",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "500 mg–1 g 12/12 h; faringite: 1 g/dia, 10 dias.",
    "proposto": "Faringoamigdalite: 1 g 1×/dia, 10 dias.\nITU não complicada: 1 g 12/12 h.\nInfeções não complicadas da pele e tecidos moles: 1 g 12/12 h.",
    "rcm_secao": "4.2",
    "citacao": "Infecciones del tracto urinario no complicadas | 1000 mg dos veces al día / Infecciones no complicadas de la piel y tejidos blandos | 1000 mg dos veces al día",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefadroxil",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade a cefalosporinas; anafilaxia a penicilinas.",
    "proposto": "Hipersensibilidade a cefalosporinas ou excipientes; antecedentes de reações graves a penicilinas ou a outro beta-lactâmico. Cápsulas de 500 mg: crianças ≥6 anos <40 kg com insuficiência renal ou em hemodiálise.",
    "rcm_secao": "4.3",
    "citacao": "Historial de reacciones graves a las penicilinas o cualquier otro fármaco beta-lactámico. En niños de 6 años de edad o mayores con un peso de menos de 40 kg con insuficiencia renal o que requieran hemodiálisis.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefadroxil",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "Sem interações clinicamente relevantes descritas.",
    "proposto": "Evitar bacteriostáticos (tetraciclina, eritromicina, sulfonamidas, cloranfenicol): antagonismo. Evitar com aminoglicosídeos, polimixina B, colistina ou diuréticos de ansa em dose alta (↑ nefrotoxicidade). Anticoagulantes/antiagregantes: controlar coagulação. Probenecida: ↑ níveis. Colestiramina: ↓ biodisponibilidade.",
    "rcm_secao": "4.5",
    "citacao": "El tratamiento con cefadroxilo en combinación con antibióticos aminoglicósidos, polimixina B, colistina o dosis altas de diuréticos del asa debe ser evitado debido a a que la combinación puede potenciar los efectos nefrotóxicos.",
    "classe": "Erro clínico"
  },
  {
    "id": "cefadroxil",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr 25–50: 500 mg 12/12 h; 10–25: 500 mg 24/24 h; <10: 500 mg 36/36 h.",
    "proposto": "ClCr 25–50: 1 g dose inicial, depois 500 mg–1 g 12/12 h; 10–24: 1 g inicial, depois 500 mg–1 g 24/24 h; <10: 1 g inicial, depois 500 mg–1 g 36/36 h. Hemodiálise: dose adicional de 500 mg–1 g no fim da sessão.",
    "rcm_secao": "4.2",
    "citacao": "Los pacientes con hemodiálisis reciben una dosis adicional de 500 mg-1000 mg al final de la hemodiálisis.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefadroxil",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "30 mg/kg/dia em 2 tomas.",
    "proposto": "≥6 anos e <40 kg: 30 mg/kg/dia em 2 tomas (máx. 2 g/dia). Cápsulas de 500 mg não permitem dose adequada nem são recomendadas <6 anos (usar suspensão oral); contraindicadas se IR ou hemodiálise nesta faixa.",
    "rcm_secao": "4.2",
    "citacao": "30 mg/kg/día dividido en dos dosis, vía oral. Dosis máxima 2 gramos al día.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefadroxil",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usado.",
    "proposto": "Sem evidência de teratogenicidade em animais; a segurança na gravidez não está estabelecida: usar só se necessário e com vigilância.",
    "rcm_secao": "4.6",
    "citacao": "el uso seguro del cefadroxilo durante el embarazo no ha sido establecido.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefadroxil",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretado no leite em baixas concentrações: possível sensibilização, diarreia ou candidíase no lactente; vigiar.",
    "rcm_secao": "4.6",
    "citacao": "El cefadroxilo está presente en bajas concentraciones en la leche materna, por lo que en los lactantes es posible la aparición de sensibilización, diarrea o colonización por hongos en la mucosa.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefadroxil",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Diarreia, náuseas, exantema, hipersensibilidade.",
    "proposto": "Náuseas, vómitos, diarreia, dispepsia, dor abdominal, prurido, exantema, urticária (frequentes); candidiose; eosinofilia, neutropenia, trombocitopenia (raras, uso prolongado); anemia hemolítica imune; colite pseudomembranosa; colestase/↑ transaminases; nefrite intersticial; SJS e eritema multiforme; doença do soro; anafilaxia.",
    "rcm_secao": "4.8",
    "citacao": "Se ha notificado síndrome de Stevens Johnson y eritema multiforme",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefadroxil",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/55730/FT_55730.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "cefadroxil",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Duracef 500 mg cápsulas duras (AEMPS/CIMA, Espanha, nreg 55730), de 22-05-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "cefuroxima",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções respiratórias, ITU, pele e tecidos moles, doença de Lyme; profilaxia cirúrgica (IV).",
    "proposto": "Oral: amigdalite/faringite estreptocócica, sinusite bacteriana aguda, otite média aguda, exacerbação aguda de DPOC, cistite, pielonefrite, infeções não complicadas da pele e tecidos moles, doença de Lyme precoce (≥3 meses). IV/IM: pneumonia da comunidade, exacerbação de bronquite crónica, ITU complicadas, celulite/erisipela/feridas infetadas, infeções intra-abdominais; profilaxia cirúrgica (gastrintestinal, ortopédica, cardiovascular, ginecológica).",
    "rcm_secao": "4.1",
    "citacao": "Amigdalitis estreptocócica aguda y faringitis. Sinusitis bacteriana aguda. Otitis media aguda. Exacerbación aguda de la enfermedad pulmonar obstructiva crónica. Cistitis. Pielonefritis. [Zinnat] / Infecciones intra-abdominales. Profilaxis antibiótica en cirugía gastrointestinal [Normon IV]",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefuroxima",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "Oral: 250–500 mg 12/12 h; Lyme 500 mg 12/12 h, 14–21 dias.\nIV: 750 mg–1,5 g 8/8 h.",
    "proposto": "Oral: 250 mg 12/12 h (faringite, sinusite, cistite, pielonefrite, pele); 500 mg 12/12 h (otite média aguda, DPOC); Lyme 500 mg 12/12 h, 14 dias (10–21).\nIV/IM: pneumonia da comunidade e bronquite: 750 mg 8/8 h; ITU complicada, tecidos moles e intra-abdominais: 1,5 g 8/8 h; infeções graves: 750 mg 6/6 h ou 1,5 g 8/8 h.\nProfilaxia cirúrgica: 1,5 g na indução (cirurgia cardiovascular/esofágica: seguida de 750 mg IM 8/8 h durante 24 h).",
    "rcm_secao": "4.2",
    "citacao": "Exacerbación aguda de la enfermedad pulmonar obstructiva crónica | 500 mg dos veces al día / Profilaxis quirúrgica ... 1.500 mg con la inducción de la anestesia",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefuroxima",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "IV: ClCr 10–20: 750 mg 12/12 h; <10: 750 mg 24/24 h.",
    "proposto": "Oral — ClCr ≥30: sem ajuste; 10–29: dose habitual 24/24 h; <10: dose habitual 48/48 h; hemodiálise: dose no fim de cada sessão. IV — ClCr >20: sem ajuste; 10–20: 750 mg 12/12 h; <10: 750 mg 24/24 h; hemodiálise: +750 mg após cada sessão.",
    "rcm_secao": "4.2",
    "citacao": "10-29 ml/min/1,73 m2 | Dosis individual estándar administrada cada 24 horas / <10 ml/min/1,73 m2 | Dosis individual estándar administrada cada 48 horas [Zinnat]. A ficha atual só cobre a via IV e não refere a hemodiálise.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefuroxima",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "Oral: 10–15 mg/kg 12/12 h; IV: 30–100 mg/kg/dia em 3–4 tomas.",
    "proposto": "Oral (≥3 meses, <40 kg): 10–15 mg/kg 12/12 h, máx. 250 mg por toma; sem experiência <3 meses; comprimidos e suspensão não são bioequivalentes. IV: >3 semanas: 30–100 mg/kg/dia em 3–4 tomas (60 mg/kg/dia na maioria); recém-nascidos (até 3 semanas): 30–100 mg/kg/dia em 2–3 tomas.",
    "rcm_secao": "4.2",
    "citacao": "15 mg/kg dos veces al día, hasta un máximo de 250 mg dos veces al día",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefuroxima",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Probenecida: não recomendada (↑ níveis). Anticoagulantes orais: ↑ INR. Fármacos que reduzem a acidez gástrica: ↓ biodisponibilidade da forma oral. Doses altas IV com diuréticos de ansa ou nefrotóxicos (aminoglicosídeos): vigiar a função renal. Pode ↓ eficácia dos contracetivos orais combinados.",
    "rcm_secao": "4.5",
    "citacao": "Los medicamentos que reducen la acidez gástrica pueden provocar una disminución de la biodisponibilidad de la cefuroxima axetilo",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefuroxima",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usada.",
    "proposto": "Dados limitados, sem toxicidade reprodutiva em animais; usar só se o benefício compensar o risco. Atravessa a placenta.",
    "rcm_secao": "4.6",
    "citacao": "Zinnat sólo se debe administrar durante el embarazo si el beneficio compensa el riesgo.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefuroxima",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada no leite em pequenas quantidades; sem reações esperadas a doses terapêuticas, mas possível diarreia/candidíase e sensibilização; ponderar benefício/risco.",
    "rcm_secao": "4.6",
    "citacao": "Cefuroxima se excreta por la leche materna en pequeñas cantidades.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefuroxima",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/58309/FT_58309.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "cefuroxima",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Zinnat 500 mg comprimidos (nreg 58309, 15-10-2026) e Cefuroxima Normon 750 mg (nreg 62908, 14-07-2023; urlHtml https://cima.aemps.es/cima/dochtml/ft/62908/FT_62908.html) (AEMPS/CIMA, Espanha, nreg 58309), de 15-10-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "ITU, otite média, faringite, bronquite; alternativa na gonorreia não complicada.",
    "proposto": "Sinusite aguda; faringite/amigdalite; otite média; bronquite aguda e exacerbação de bronquite crónica; pneumonia; ITU não complicada (incl. pielonefrite aguda não complicada). [Gonorreia não consta na FT espanhola: confirmar no RCM PT antes de manter]",
    "rcm_secao": "4.1",
    "citacao": "Infecciones ORL: Sinusitis aguda. ... Pielonefritis aguda no complicada. [cápsulas] / Faringitis y amigdalitis ... Otitis media [suspensión]",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "400 mg/dia em 1 toma (ou 200 mg 12/12 h).\nGonorreia (alternativa à ceftriaxona): 400–800 mg dose única.",
    "proposto": "400 mg 1×/dia (ou 200 mg 12/12 h), 10 dias.\nCistite aguda não complicada na mulher: 400 mg/dia, 3 dias.\n[Gonorreia 400–800 mg dose única: não consta na FT espanhola; a confirmar no RCM PT]",
    "rcm_secao": "4.2",
    "citacao": "En mujeres con cistitis aguda no complicada se recomienda una dosis de 400 mg diarios, en toma única, durante 3 días.",
    "classe": "A confirmar"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade a cefalosporinas; anafilaxia a penicilinas.",
    "proposto": "Hipersensibilidade a cefixima, outras cefalosporinas, cefamicinas ou excipientes. Precaução (não contraindicação formal) em anafilaxia prévia a penicilinas.",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad al principio activo, a otras cefalosporinas, cefamicinas o a alguno de los excipientes incluidos en la sección 6.1.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Aminoglicosídeos, colistina, polimixina, cloranfenicol, diuréticos potentes (furosemida, ácido etacrínico): ↑ risco de lesão renal. Nifedipina: ↑ biodisponibilidade (sem ajuste). Cumarínicos: ↑ tempo de protrombina, monitorizar. Falsos positivos de cetonas/glicose urinárias (métodos redutores) e de Coombs.",
    "rcm_secao": "4.5",
    "citacao": "Anticoagulantes cumarínicos: pueden aumentar el tiempo de protombina, con o sin hemorragia.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr <20: 200 mg/dia.",
    "proposto": "ClCr <20: reduzir para metade (200 mg/dia). Hemodiálise: máx. 200 mg/dia.",
    "rcm_secao": "4.2",
    "citacao": "En pacientes hemodializados, la posología de cefixima no deberá exceder tampoco los 200 mg/día.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "≥6 meses: 8 mg/kg/dia em 1–2 tomas.",
    "proposto": "6 meses–12 anos: 8 mg/kg/dia em 1 toma ou 4 mg/kg 12/12 h (máx. 12 mg/kg/dia); usar suspensão (cápsulas pouco adequadas). Não recomendado <6 meses.",
    "rcm_secao": "4.2",
    "citacao": "La dosis máxima recomendada no deberá exceder de 12 mg/kg/día.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usada.",
    "proposto": "Dados clínicos insuficientes; sem efeitos nocivos em animais. Usar só após avaliação cuidadosa benefício-risco, sobretudo no 1.º trimestre.",
    "rcm_secao": "4.6",
    "citacao": "sólo se recomienda su uso en mujeres embarazadas si el médico así lo considera después de valorar cuidadosamente el beneficio-riesgo, especialmente durante el primer trimestre de embarazo.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Não se sabe se é excretada no leite; não recomendada, salvo se o benefício superar o risco.",
    "rcm_secao": "4.6",
    "citacao": "No se recomienda el uso de Denvar en mujeres durante la lactancia, a menos que el médico así lo considere después de valorar el beneficio-riesgo.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Diarreia (frequente), dor abdominal, cefaleias.",
    "proposto": "Diarreia, fezes moles (frequentes); dor abdominal, náuseas, vómitos, cefaleia, exantema, urticária; ↑ reversível de enzimas hepáticas; eosinofilia; colite associada a antibióticos; reações cutâneas graves (NET, SJS, DRESS); anemia hemolítica, pancitopenia; hepatite; nefrite intersticial; encefalopatia.",
    "rcm_secao": "4.8",
    "citacao": "Necrólisis epidérmica tóxica, síndrome de Stevens-Johnson, eritema exudativo multiforme / Síndrome DRESS",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/60469/FT_60469.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "cefixima",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Denvar 400 mg cápsulas (nreg 60469, 13-05-2026; suspensão nreg 59733, 13-05-2026) (AEMPS/CIMA, Espanha, nreg 60469), de 13-05-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Pneumonia, meningite, infeções intra-abdominais (com metronidazol), pielonefrite, gonorreia, doença de Lyme disseminada; profilaxia da PBE na HDA do cirrótico.",
    "proposto": "Meningite bacteriana; pneumonia da comunidade e nosocomial; otite média aguda; infeções intra-abdominais; ITU complicadas (incl. pielonefrite); infeções osteoarticulares; pele e tecidos moles complicadas; gonorreia; sífilis; endocardite bacteriana; exacerbação de DPOC; doença de Lyme disseminada (estádios II e III); neutropenia febril; bacteriemia associada; profilaxia cirúrgica pré-operatória.",
    "rcm_secao": "4.1",
    "citacao": "Meningitis bacteriana Neumonía adquirida en la comunidad Neumonía adquirida en el hospital Otitis media aguda Infecciones intraabdominales ... Gonorrea Sífilis Endocarditis bacteriana",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "1–2 g IV ou IM 24/24 h.\nMeningite: 2 g 12/12 h.\nGonorreia: 1 g IM dose única.\nProfilaxia da PBE na HDA: 1 g/dia.",
    "proposto": "Adultos e crianças ≥50 kg: 1–2 g 1×/dia (PAC, DPOC, intra-abdominais, ITU complicada); 2 g/dia (pneumonia nosocomial, pele, osteoarticular); 2–4 g/dia (neutropenia febril, endocardite, meningite). Doses >2 g/dia: considerar 12/12 h.\nOtite média aguda: 1–2 g IM dose única.\nProfilaxia cirúrgica: 2 g dose única pré-operatória.\nGonorreia: 500 mg IM dose única (RCM espanhol; a ficha atual diz 1 g — confirmar no RCM PT e nas orientações nacionais).\nSífilis: 500 mg–1 g/dia; neurossífilis 2 g/dia, 10–14 dias.\nDoença de Lyme disseminada: 2 g/dia, 14–21 dias.",
    "rcm_secao": "4.2",
    "citacao": "Gonorrea | 500 mg en una dosis intramuscular única.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "1–2 g IV ou IM 24/24 h.\nMeningite: 2 g 12/12 h.\nGonorreia: 1 g IM dose única.\nProfilaxia da PBE na HDA: 1 g/dia.",
    "proposto": "[Linha ‘Profilaxia da PBE na HDA: 1 g/dia’] não consta nas indicações nem na posologia da FT; indicação baseada em orientações clínicas: manter com a nota ‘fora do RCM’ ou confirmar no RCM PT.",
    "rcm_secao": "4.1/4.2",
    "citacao": "(sem citação: não encontrada na FT)",
    "classe": "A confirmar"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade a cefalosporinas; anafilaxia a penicilinas. Recém-nascidos com hiperbilirrubinemia ou a receber cálcio IV.",
    "proposto": "Hipersensibilidade a cefalosporinas; hipersensibilidade grave prévia (ex. anafilaxia) a outro beta-lactâmico. Recém-nascidos prematuros até 41 semanas de idade pós-menstrual; recém-nascidos de termo (≤28 dias) com hiperbilirrubinemia, icterícia, hipoalbuminemia ou acidose, ou que necessitem de cálcio IV. Soluções com lidocaína nunca por via IV.",
    "rcm_secao": "4.3",
    "citacao": "Neonatos prematuros hasta una edad posmenstrual de 41 semanas (edad gestacional + edad cronológica). / Las soluciones de ceftriaxona que contengan lidocaína no se deben administrar nunca por vía intravenosa.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Sem ajuste; máximo 2 g/dia se insuficiência renal e hepática graves.",
    "proposto": "ClCr ≥10: sem ajuste da dose; <10: não exceder 2 g/dia. Diálise (hemodiálise ou peritoneal): sem dose suplementar. Insuficiência renal e hepática graves em simultâneo: vigilância clínica estreita.",
    "rcm_secao": "4.2",
    "citacao": "Solo en la insuficiencia renal preterminal (aclaramiento de creatinina < 10 ml/min) no se debe sobrepasar la dosis de 2 g de ceftriaxona diarios.",
    "classe": "Erro clínico"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Sem ajuste isolado.",
    "proposto": "Sem ajuste na IH ligeira a moderada com função renal normal; sem dados na IH grave (vigilância clínica estreita).",
    "rcm_secao": "4.2",
    "citacao": "No hay datos de estudios en pacientes con insuficiencia hepática grave",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "50–80 mg/kg/dia; meningite 100 mg/kg/dia (máximo 4 g).",
    "proposto": "Neonatos 0–14 dias: 20–50 mg/kg/dia (máx. 50 mg/kg/dia). 15 dias–12 anos (<50 kg): 50–80 mg/kg/dia; pele, osteoarticular, neutropenia: 50–100 mg/kg (máx. 4 g); meningite e endocardite: 80–100 mg/kg (máx. 4 g). ≥50 kg: dose de adulto. IV em neonatos: perfusão de 60 min.",
    "rcm_secao": "4.2",
    "citacao": "Población pediátrica: neonatos de 0 a 14 días ... 20-50 mg/kg ... Una vez al día",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Não misturar nem administrar em simultâneo na mesma linha com soluções com cálcio.",
    "proposto": "Não usar diluentes com cálcio (Ringer, Hartmann) nem administrar em simultâneo com soluções com cálcio na mesma linha; fora do período neonatal é permitida administração sequencial se a linha for lavada entre perfusões. Lidocaína como solvente só para via IM.",
    "rcm_secao": "4.5",
    "citacao": "en pacientes que no sean neonatos, las soluciones de ceftriaxona y las soluciones que contengan calcio se pueden administrar de forma secuencial, una después de otra, si los catéteres de perfusión se lavan abundantemente",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Cálcio IV: precipitação (ver prec). Anticoagulantes orais: ↑ efeito anti-vitamina K, monitorizar INR. Aminoglicosídeos: vigiar níveis e função renal. Cloranfenicol: antagonismo in vitro. Probenecida: não reduz a eliminação. Coombs e galactosemia falsos positivos; glicosúria por métodos enzimáticos.",
    "rcm_secao": "4.5",
    "citacao": "El uso concomitante con anticoagulantes orales puede aumentar el efecto anti-vitamina K y el riesgo de hemorragia.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usada.",
    "proposto": "Atravessa a placenta; dados limitados, sem efeitos nocivos em animais. Usar só se o benefício superar o risco, sobretudo no 1.º trimestre.",
    "rcm_secao": "4.6",
    "citacao": "La ceftriaxona solamente se debe administrar durante el embarazo, particularmente en el primer trimestre, si los beneficios esperados son mayores que los riesgos.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada no leite em baixas concentrações; sem efeitos esperados a doses terapêuticas, mas possível diarreia, candidíase e sensibilização; decidir entre amamentar e tratar.",
    "rcm_secao": "4.6",
    "citacao": "La ceftriaxona pasa a la leche materna en concentraciones bajas, pero en dosis terapéuticas no es de esperar ningún efecto en el lactante.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/62635/FT_62635.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "ceftriaxona",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Ceftriaxona Normon 1000 mg IV (AEMPS/CIMA, Espanha, nreg 62635), de 13-04-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "ceftazidima",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções por Pseudomonas aeruginosa; neutropenia febril; pneumonia nosocomial.",
    "proposto": "Pneumonia nosocomial; infeções broncopulmonares na fibrose quística; meningite bacteriana; otite média supurativa crónica; otite externa maligna; ITU, pele e tecidos moles e intra-abdominais complicadas; infeções osteoarticulares; peritonite associada a DPCA; bacteriemia associada; neutropenia febril; profilaxia perioperatória na RTU da próstata. Espetro restrito a Gram-negativos aeróbios: associar outros antibacterianos quando necessário.",
    "rcm_secao": "4.1",
    "citacao": "Neumonía nosocomial Infecciones broncopulmonares en fibrosis quística Meningitis bacteriana Otitis media supurativa crónica Otitis externa maligna",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftazidima",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "1–2 g IV 8/8 h.",
    "proposto": "Adultos e ≥40 kg: 1–2 g 8/8 h (pneumonia nosocomial, meningite, osteoarticular, pele, intra-abdominais, bacteriemia).\nNeutropenia febril: 2 g 8/8 h.\nFibrose quística broncopulmonar: 100–150 mg/kg/dia 8/8 h (máx. 9 g/dia).\nITU complicada: 1–2 g 8/8 h ou 12/12 h.\nProfilaxia na RTU da próstata: 1 g na indução da anestesia e 1 g ao retirar a algália.\n>80 anos: dose diária habitualmente ≤3 g.",
    "rcm_secao": "4.2",
    "citacao": "Infecciones bronco-pulmonares en fibrosis quística | 100 a 150 mg/kg/día cada 8 h, máximo 9 g al día / la dosis diaria normalmente no debe exceder de 3 g en los mayores de 80 años",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftazidima",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr 31–50: 1 g 12/12 h; 16–30: 1 g 24/24 h; 6–15: 500 mg 24/24 h; <6: 500 mg 48/48 h.",
    "proposto": "Dose de carga inicial 1 g. ClCr 31–50: 1 g 12/12 h; 16–30: 1 g 24/24 h; 6–15: 500 mg 24/24 h; <6: 500 mg 48/48 h. Infeções graves: aumentar a dose unitária em 50% ou a frequência. Hemodiálise: repetir a dose de manutenção após cada sessão.",
    "rcm_secao": "4.2",
    "citacao": "Se debe administrar una dosis de carga inicial de 1 g. / Tras cada periodo de hemodiálisis, la dosis de mantenimiento de ceftazidima recomendada ... debe repetirse.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftazidima",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "100–150 mg/kg/dia em 3 tomas (máximo 6 g).",
    "proposto": "≥2 meses e <40 kg: 100–150 mg/kg/dia em 3 tomas (máx. 6 g/dia; neutropenia 150 mg/kg/dia). Neonatos e lactentes ≤2 meses: 25–60 mg/kg/dia em 2 tomas (semivida 3–4× a do adulto).",
    "rcm_secao": "4.2",
    "citacao": "25 - 60 mg/kg/día divididos en dos dosis",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftazidima",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Sem ajuste.",
    "proposto": "Sem ajuste na IH ligeira a moderada; sem dados na IH grave (monitorização clínica estreita).",
    "rcm_secao": "4.2",
    "citacao": "No hay datos en pacientes con insuficiencia hepática grave",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftazidima",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Doses altas com nefrotóxicos: pode alterar a função renal. Cloranfenicol: antagonismo in vitro. Estudos de interação só com probenecida e furosemida.",
    "rcm_secao": "4.5",
    "citacao": "Cloranfenicol es antagonista in vitro de ceftazidima y otras cefalosporinas.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftazidima",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usada.",
    "proposto": "Dados limitados, sem efeitos nocivos em animais; usar só se o benefício superar o risco.",
    "rcm_secao": "4.6",
    "citacao": "Ceftazidima Kabi sólo debe emplearse en mujeres embarazadas cuando el beneficio supere el riesgo.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftazidima",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada no leite em pequenas quantidades; sem efeitos previstos no lactente a doses terapêuticas: pode ser usada.",
    "rcm_secao": "4.6",
    "citacao": "Ceftazidima se puede usar durante la lactancia.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ceftazidima",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/71574/FT_71574.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "ceftazidima",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Ceftazidima Kabi 1 g (AEMPS/CIMA, Espanha, nreg 71574), de 20-11-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Pneumonia nosocomial, neutropenia febril, infeções por Gram-negativos incluindo Pseudomonas.",
    "proposto": "Adultos: bacteriemia associada; pneumonia aguda; ITU complicadas; infeção intra-abdominal incl. peritonite; infeções da vesícula e vias biliares; tratamento empírico de febre com neutropenia. Crianças: bacteriemia associada, pneumonia, ITU complicadas, meningite bacteriana, neutropenia febril. [Ficha Kabi 2017: pneumonia nosocomial, ITU, intra-abdominais complicadas e neutropenia febril]",
    "rcm_secao": "4.1",
    "citacao": "Bacteriemia asociada ... Neumonía aguda. Infecciones complicadas del tracto urinario. Infección de la cavidad abdominal, lo que incluye peritonitis. ... Infecciones de la vesícula biliar y las vías biliares.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "1–2 g IV 12/12 h; neutropenia febril ou Pseudomonas: 2 g 8/8 h.",
    "proposto": "Infeções graves (sépsis, pneumonia, ITU complicada, vias biliares): 2 g 12/12 h.\nInfeções muito graves (intra-abdominais incl. peritonite) e neutropenia febril empírica: 2 g 8/8 h.\nDuração habitual 7–10 dias (neutropenia: 7 dias ou até resolução). [A opção ‘1 g 12/12 h’ e ‘Pseudomonas: 2 g 8/8 h’ da ficha atual não constam nestas FT: a confirmar no RCM PT]",
    "rcm_secao": "4.2",
    "citacao": "Infecciones graves ... 2 g cada 12 horas | Infecciones muy graves ... 2 g cada 8 horas",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade a cefalosporinas; anafilaxia a penicilinas.",
    "proposto": "Hipersensibilidade a cefepima, a qualquer cefalosporina ou a qualquer outro beta-lactâmico (penicilinas, monobactâmicos, carbapenemes).",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad a la clase de antibióticos de las cefalosporinas o a cualquier otro antibiótico betalactámico (p. ej., penicilinas, monobactámicos o carbapenémicos).",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr 30–50: 2 g 24/24 h (ou 2 g 12/12 h no esquema de 8/8 h); 11–29: 1–2 g 24/24 h; ≤10: 0,5–1 g 24/24 h.",
    "proposto": "ClCr 30–50: 2 g 24/24 h (grave) ou 2 g 12/12 h (muito grave); 11–29: 1 g 24/24 h (grave) ou 2 g 24/24 h (muito grave); <11: 500 mg 24/24 h (grave) ou 1 g 24/24 h (muito grave). Hemodiálise: 1 g no 1.º dia e 500 mg/dia (neutropenia febril: 1 g/dia), dado após a diálise.",
    "rcm_secao": "4.2",
    "citacao": "1 g de cefepima el primer día de tratamiento y 500 mg de cefepima/día en cada uno de los días subsiguientes",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr 30–50: 2 g 24/24 h (ou 2 g 12/12 h no esquema de 8/8 h); 11–29: 1–2 g 24/24 h; ≤10: 0,5–1 g 24/24 h.",
    "proposto": "(formato) Substituir ‘≤10’ por ‘<11’ para escalões contínuos sem sobreposição com ‘11–29’; verificar com a calculadora.",
    "rcm_secao": "—",
    "citacao": "(sem citação)",
    "classe": "Formato"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": ">2 meses: 50 mg/kg 8/8 a 12/12 h.",
    "proposto": "2 meses–12 anos e <40 kg: 50 mg/kg 12/12 h (infeções graves: 8/8 h; sépsis, meningite, neutropenia febril: 50 mg/kg 8/8 h), máx. 2 g/dose; 1–2 meses: 30 mg/kg 12/12 h ou 8/8 h (Qilu; a FT Kabi refere dados insuficientes <2 meses: a confirmar). >40 kg: dose de adulto.",
    "rcm_secao": "4.2",
    "citacao": "La dosis en niños no debe sobrepasar la dosis máxima de adultos (2 g cada 8 horas).",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Bacteriostáticos podem antagonizar os beta-lactâmicos. Nefrotóxicos (aminoglicosídeos, diuréticos potentes): vigiar função renal. Cumarínicos: possível potenciação. Coombs e glicosúria falsos positivos com métodos não enzimáticos. [Os dois primeiros itens vêm da FT Kabi; a Qilu refere ‘no se han realizado estudios’]",
    "rcm_secao": "4.5",
    "citacao": "El uso simultáneo con antibióticos bacteriostáticos podría afectar al mecanismo de acción de los antibióticos betalactámicos.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Usar se necessário.",
    "proposto": "Atravessa a placenta; dados insuficientes. Usar só após avaliação cuidadosa benefício-risco, sobretudo no 1.º trimestre.",
    "rcm_secao": "4.6",
    "citacao": "únicamente se debe usar cefepima después de una cuidadosa evaluación beneficio-riesgo, especialmente en los tres primeros meses de embarazo.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada no leite: usar só após avaliação estrita benefício-risco; se surgir diarreia, candidíase ou exantema no lactente, interromper a amamentação.",
    "rcm_secao": "4.6",
    "citacao": "los lactantes alimentados con leche materna se podría producir diarrea, candidiasis o erupción, con lo que se debe interrumpir la lactancia.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/83635/FT_83635.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "cefepima",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Cefepima Qilu 1 g (nreg 83635, 09-12-2024; confrontada com Cefepima Kabi nreg 72750, 24-05-2017) (AEMPS/CIMA, Espanha, nreg 83635), de 09-12-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções graves por Gram-negativos multirresistentes (ESBL), pneumonia nosocomial, intra-abdominais, meningite, neutropenia febril.",
    "proposto": "Adultos e crianças >3 meses: pneumonia grave (incl. nosocomial e associada a ventilação); infeções broncopulmonares na fibrose quística; ITU complicadas; intra-abdominais complicadas; infeções intra e pós-parto; pele e tecidos moles complicadas; meningite bacteriana aguda; bacteriemia associada; neutropenia febril. [‘Gram-negativos multirresistentes (ESBL)’ não é indicação da FT: a confirmar]",
    "rcm_secao": "4.1",
    "citacao": "Neumonía grave, incluyendo neumonía adquirida en el hospital y asociada a ventilación - Infecciones broncopulmonares en fibrosis quística - Infecciones complicadas del tracto urinario",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "1 g IV 8/8 h; meningite ou fibrose quística: 2 g 8/8 h.",
    "proposto": "500 mg ou 1 g IV 8/8 h (pneumonia grave, ITU complicada, intra-abdominais, intra e pós-parto, pele).\nFibrose quística e meningite bacteriana aguda: 2 g 8/8 h.\nNeutropenia febril: 1 g 8/8 h.\nMicrorganismos menos sensíveis ou infeções muito graves: até 2 g 8/8 h.",
    "rcm_secao": "4.2",
    "citacao": "Meningitis bacteriana aguda 2 g / Tratamiento de pacientes con neutropenia febril 1 g",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr 26–50: 1 g 12/12 h; 10–25: 500 mg 12/12 h; <10: 500 mg 24/24 h.",
    "proposto": "ClCr 26–50: dose habitual 12/12 h; 10–25: metade da dose habitual 12/12 h; <10: metade da dose habitual (FT Kabi: 12/12 h; a ficha atual e o modelo da UE usam 24/24 h — a confirmar no RCM PT). Hemodiálise: dose após cada sessão.",
    "rcm_secao": "4.2",
    "citacao": "10 -25 media unidad de dosis cada 12 horas  < 10 media unidad de dosis cada 12 horas",
    "classe": "A confirmar"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr 26–50: 1 g 12/12 h; 10–25: 500 mg 12/12 h; <10: 500 mg 24/24 h.",
    "proposto": "(formato) A ficha expressa doses fixas (1 g/500 mg), mas o RCM ajusta a ‘unidade de dose’ da indicação (500 mg, 1 g ou 2 g): reescrever em fração da dose habitual.",
    "rcm_secao": "4.2",
    "citacao": "Dosis (basada en un rango de “unidad” de dosis de 500 mg o 1 g o 2 g)",
    "classe": "Formato"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade a carbapenemes; anafilaxia a outros beta-lactâmicos.",
    "proposto": "Hipersensibilidade a carbapenemes; hipersensibilidade grave (anafilaxia, reação cutânea grave) a outros beta-lactâmicos.",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad grave (por ejemplo reacción anafiláctica, reacción cutánea grave) a cualquier otro tipo de agente antibacteriano betalactámico",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Perfusão prolongada (3 h) é uma opção.",
    "proposto": "Perfusão IV de 15–30 min (ou bólus de 5 min até 1 g). A perfusão prolongada (3 h) não consta no RCM espanhol: a confirmar no RCM PT. Evitar valproato; vigiar transaminases e bilirrubina, convulsões e colite.",
    "rcm_secao": "4.2",
    "citacao": "Meropenem se administra normalmente por perfusión intravenosa durante aproximadamente 15 a 30 minutos",
    "classe": "A confirmar"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "10–20 mg/kg 8/8 h; meningite 40 mg/kg 8/8 h.",
    "proposto": "3 meses–11 anos (até 50 kg): 10 ou 20 mg/kg 8/8 h; fibrose quística e meningite: 40 mg/kg 8/8 h; neutropenia febril: 20 mg/kg 8/8 h. >50 kg: dose de adulto. <3 meses: segurança/eficácia não estabelecidas (20 mg/kg 8/8 h sugerido por dados limitados).",
    "rcm_secao": "4.2",
    "citacao": "los limitados datos de farmacocinética sugieren que 20 mg/kg cada 8 horas puede ser un régimen apropiado",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Valproato/valproato de sódio/valpromida: ↓ 60–100% dos níveis em ~2 dias; evitar. Probenecida: ↑ semivida e níveis de meropenem (precaução). Anticoagulantes orais: ↑ INR, monitorizar.",
    "rcm_secao": "4.5",
    "citacao": "la co-administración de ácido valproico/valproato de sodio/valpromida con agentes carbapenemes no se considera manejable, y por tanto debe evitarse",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Usar se necessário.",
    "proposto": "Dados insuficientes; como precaução, preferível evitar na gravidez.",
    "rcm_secao": "4.6",
    "citacao": "Como medida de precaución, es preferible evitar el uso de meropenem durante el embarazo.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Pequenas quantidades excretadas no leite; não usar na amamentação, salvo se o benefício para a mãe justificar o risco para o lactente.",
    "rcm_secao": "4.6",
    "citacao": "Meropenem Kabi no debe utilizarse en mujeres en periodo de lactancia a menos que el beneficio potencial para la madre justifique el riesgo potencial para el bebé.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/72611/FT_72611.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "meropenem",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Meropenem Kabi 1000 mg (AEMPS/CIMA, Espanha, nreg 72611), de 14-08-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções graves polimicrobianas e por Gram-negativos multirresistentes.",
    "proposto": "Adultos e crianças ≥1 ano: infeções intra-abdominais complicadas; pneumonia grave (incl. nosocomial e associada a ventilação); infeções intra e pós-parto; ITU complicadas; pele e tecidos moles complicadas; neutropenia febril; bacteriemia associada.",
    "rcm_secao": "4.1",
    "citacao": "Infecciones intra-abdominales complicadas - Neumonía grave, incluidas neumonía hospitalaria y asociada a ventilación - Infecciones intraparto y postparto",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "500 mg IV 6/6 h ou 1 g 6/6–8/8 h (máximo 4 g/dia).",
    "proposto": "500 mg/500 mg IV 6/6 h ou 1 g/1 g 8/8 h ou 6/6 h (máx. 4 g/dia). Microrganismos menos sensíveis (ex. P. aeruginosa) e infeções muito graves (neutropenia febril): 1 g 6/6 h. Perfusão: ≤500 mg em 20–30 min; >500 mg em 40–60 min.",
    "rcm_secao": "4.2",
    "citacao": "se administren 1.000 mg/1.000 mg cada seis horas. ... La total diaria máxima no debe exceder de 4.000 mg/4.000 mg por día.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Esquema de 2 g/dia: ClCr 60–89: 400 mg 6/6 h; 30–59: 300 mg 6/6 h; 15–29: 200 mg 6/6 h; <15: não usar sem hemodiálise.",
    "proposto": "Escolher a dose diária habitual e reduzir segundo a ClCr. 2 g/dia: ClCr 60–89: 400 mg 6/6 h; 30–59: 300 mg 6/6 h; 15–29: 200 mg 6/6 h. 3 g/dia: 60–89: 500 mg 6/6 h; 30–59: 500 mg 8/8 h; 15–29: 500 mg 12/12 h. 4 g/dia: 60–89: 750 mg 8/8 h; 30–59: 500 mg 6/6 h; 15–29: 500 mg 12/12 h. <15: não usar, salvo hemodiálise em 48 h (dose de 15–29, após a sessão e 12/12 h). [tabela do HTML com símbolos ilegíveis: confirmar valores no RCM]",
    "rcm_secao": "4.2",
    "citacao": "Estos pacientes no deben recibir Imipenem/Cilastatina Kabi a menos que se instaure hemodiálisis en el plazo de 48 horas.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "≥1 ano: 15–25 mg/kg 6/6 h.",
    "proposto": "≥1 ano: 15/15 ou 25/25 mg/kg 6/6 h (25/25 se P. aeruginosa ou infeção muito grave). <1 ano e crianças com IR (creatinina >2 mg/dl): dados insuficientes.",
    "rcm_secao": "4.2",
    "citacao": "los datos clínicos son insuficientes para recomendar una dosificación a niños de menos de 1 año de edad.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade a carbapenemes; anafilaxia a outros beta-lactâmicos.",
    "proposto": "Hipersensibilidade a carbapenemes ou excipientes; hipersensibilidade grave (anafilaxia, reação cutânea intensa) a outros beta-lactâmicos.",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad grave (p. ej., reacción anafiláctica, reacción cutánea intensa) a cualquier otro tipo de agente antibacteriano betalactámico",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Preferir meropenem se doença do SNC.",
    "proposto": "‘Preferir meropenem se doença do SNC’ não consta no RCM espanhol, que pede cumprimento estrito da dose em doentes com patologia do SNC ou IR: a confirmar no RCM PT.",
    "rcm_secao": "4.4",
    "citacao": "se insta al cumplimiento estricto de las pautas de dosis recomendadas especialmente en estos pacientes",
    "classe": "A confirmar"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Ganciclovir: convulsões generalizadas, não associar salvo benefício > risco. Valproato: não recomendado (níveis subterapêuticos). Anticoagulantes orais: ↑ INR. Probenecida: ↑ mínimo dos níveis de imipenem.",
    "rcm_secao": "4.5",
    "citacao": "Se han notificado convulsiones generalizadas en pacientes que recibieron ganciclovir y imipenem/cilastatina.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Usar se necessário.",
    "proposto": "Toxicidade reprodutiva em macacas gestantes; risco humano desconhecido. Usar só se o benefício justificar o risco fetal.",
    "rcm_secao": "4.6",
    "citacao": "Los estudios en monas gestantes han demostrado toxicidad reproductiva",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretados no leite em pequenas quantidades, com pouca absorção oral; ponderar o benefício da amamentação face ao risco para o lactente.",
    "rcm_secao": "4.6",
    "citacao": "Imipenem y cilastatina se excretan en la leche materna en pequeñas cantidades.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/71285/FT_71285.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "imipenem-cilastatina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Imipenem/Cilastatina Kabi 500 mg/500 mg (AEMPS/CIMA, Espanha, nreg 71285), de 27-01-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções graves por Gram-negativos (sépsis urinária, pielonefrite), endocardite (sinergia), neutropenia febril.",
    "proposto": "Infeções graves por bactérias sensíveis quando antimicrobianos menos tóxicos não são eficazes. Exceto ITU complicadas, usar só em associação com outro antibiótico (sobretudo beta-lactâmico ou ativo em anaeróbios). Usos: ITU complicadas e recorrentes; infeções nosocomiais do trato respiratório inferior (pneumonia grave); intra-abdominais (peritonite); pele e tecidos moles (queimaduras graves); septicemia e bacteriemia; endocardite bacteriana; infeções cirúrgicas. [‘Neutropenia febril’ não consta na FT: a confirmar]",
    "rcm_secao": "4.1",
    "citacao": "cuando los agentes antimicrobianos menos tóxicos no son eficaces. ... para todas las indicaciones, excepto las infecciones complicadas del tracto urinario, solo deben usarse en combinación con otros antibióticos relevantes",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "5–7 mg/kg IV 24/24 h (dose única diária).\nEndocardite (sinergia): 3 mg/kg/dia.",
    "proposto": "3–6 mg/kg/dia IV ou IM, em 1 toma (preferível) ou até 2; 6 mg/kg/dia em infeções graves ou menor sensibilidade. Duração 7–10 dias.\nEndocardite e outras situações em que a dose única diária não é recomendada: doses divididas, com doseamentos.",
    "rcm_secao": "4.2",
    "citacao": "La dosis diaria recomendada en adolescentes y adultos con función renal normal es de 3 a 6 mg/kg de peso corporal por día, en 1 (preferente) o hasta 2 dosis únicas.",
    "classe": "Erro clínico"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Dose única diária. Doseamento sérico (vale indetetável/<1 mg/L). Usar peso ajustado no obeso. Evitar tratamentos >5–7 dias.",
    "proposto": "Dose única diária NÃO recomendada em imunodeprimidos (ex. neutropenia), IR grave, ascite, endocardite bacteriana, queimaduras >20% e gravidez. Duração 7–10 dias. Vale (antes da dose seguinte) ≤1 µg/mL em dose única diária (≤2 µg/mL se 2 doses/dia); pico (30–90 min) <12 µg/mL. Obesos: peso ideal + 40% do excesso. Precaução em doenças neuromusculares (ex. Parkinson), surdez prévia e IR avançada.",
    "rcm_secao": "4.2",
    "citacao": "no se recomienda la dosificación de gentamicina en pacientes con inmunidad debilitada (por ejemplo, neutropenia), insuficiencia renal grave, ascitis, endocarditis bacteriana, pacientes con quemaduras extensas (más del 20 % de la piel) ni en el embarazo.",
    "classe": "Erro clínico"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Miastenia gravis.",
    "proposto": "Hipersensibilidade à gentamicina, a outros aminoglicosídeos ou a excipientes; miastenia gravis.",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad al principio activo, otros aminoglucósidos o a alguno de los excipientes incluidos en la sección 6.1. Miastenia gravis.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr ≥60: 24/24 h; 40–59: 36/36 h; 20–39: 48/48 h (nomograma de dose única diária, com doseamentos).",
    "proposto": "Reduzir a dose ou alargar o intervalo, sempre com doseamentos séricos (intervalo ≈ intervalo normal × 100/ClCr). Com 80 mg (60 mg se <60 kg): ClCr ≥73: 8/8 h; 30–72: 12/12 h; 12–29: 24/24 h; 6–11: 48/48 h. Hemodiálise: 1–1,7 mg/kg após cada sessão, ajustada ao doseamento. [O nomograma de dose única diária da ficha atual não consta no RCM: a confirmar]",
    "rcm_secao": "4.2",
    "citacao": "La dosis normal recomendada después de la diálisis es de 1 a 1,7 mg/kg de peso corporal.",
    "classe": "A confirmar"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "7 mg/kg/dia em dose única (>1 mês).",
    "proposto": "Recém-nascidos: 4–7 mg/kg/dia em dose única. Lactentes após o 1.º mês: 4,5–7,5 mg/kg/dia em 1 (preferível) ou 2 doses. 2–12 anos: 3–6 mg/kg/dia em 1 (preferível) ou 2 doses. Não dar às crianças que precisem de menos de 40 mg (frasco 2 ml de 20 mg/ml), 80 mg (40 mg/ml) ou 240 mg (80 mg/ml).",
    "rcm_secao": "4.2",
    "citacao": "La dosis diaria recomendada en niños más mayores (de 2 a 12 años) con función renal normal es de 3 a 6 mg/kg de peso corporal por día",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Relaxantes musculares e éter: ↑ bloqueio neuromuscular (cloreto de cálcio pode reverter). Metoxiflurano: nefropatia grave. Nefrotóxicos/ototóxicos (anfotericina B, colistina, ciclosporina, cisplatina, vancomicina, outros aminoglicosídeos, algumas cefalosporinas, diuréticos de ansa): ↑ toxicidade; cisplatina até 3–4 semanas depois. Carbenicilina na IR grave: ↓ semivida da gentamicina.",
    "rcm_secao": "4.5",
    "citacao": "Los aminoglucósidos pueden aumentar el efecto dañino para los riñones del metoxiflurano.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Evitar (ototoxicidade fetal).",
    "proposto": "Atravessa a placenta; risco de lesão renal e do ouvido interno fetal. Não usar, salvo indicação com risco de vida sem alternativa; vigiar função renal e auditiva do recém-nascido.",
    "rcm_secao": "4.6",
    "citacao": "la gentamicina no debe usarse durante el embarazo a menos que se trate de una indicación que ponga en peligro la vida y si no hay alternativas de tratamiento disponibles.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada no leite em baixas concentrações (detetada no soro do lactente); possível diarreia, candidíase e sensibilização; decidir suspender a amamentação ou o tratamento.",
    "rcm_secao": "4.6",
    "citacao": "La gentamicina se excreta en la leche materna, y se detectó en concentraciones bajas en el suero de los niños amamantados.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/51885/FT_51885.html",
    "rcm_secao": "—",
    "citacao": "(ligação à FT no CIMA; não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "gentamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Genta Gobens 40 mg/ml (AEMPS/CIMA, Espanha, nreg 51885), de 14-03-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados CIMA: docs[].fecha)",
    "classe": "Formato"
  }
]
```

## Aplicação no PR

- Fonte: fichas técnicas espanholas (AEMPS/CIMA), escolhidas pelo RG para AIM nacional; cada `fonte` diz "Confirmar no RCM português".
- Aplicadas 123 propostas. Não aplicadas: as 7 "A confirmar", as notas de formato sem texto, `ir` da benzilpenicilina benzatínica (tabela da FT inconsistente) e `ir` do imipenem (símbolos ilegíveis no HTML), e qualquer mudança a `marcas`/`apres` (específicas de Espanha).
- Sem ficha técnica no CIMA: ampicilina e flucloxacilina (por rever com outra fonte, p. ex. MRI Product Index).
- Fichas continuam **não validadas** até revisão do RG.
