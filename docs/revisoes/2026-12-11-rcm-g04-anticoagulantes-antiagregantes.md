# Revisão das fichas do grupo 4 (anticoagulantes e antiagregantes) contra o RCM da EMA

**Data de consulta:** 11-12-2026 · **Âmbito:** 7 fichas (`dabigatrano`, `edoxabano`, `prasugrel`, `ticagrelor` em `edicao/g04.json`; `clopidogrel`, `apixabano`, `rivaroxabano` em `index.html`, `const B`, linhas 299–301) · **Estado:** relatório para decisão humana; nenhuma ficha foi alterada. Todas as fichas continuam **não validadas** até aprovação do RG.

## Fontes

RCM em português (Anexo I) descarregados da EMA e convertidos com `pdftotext`; comparação feita só com o Anexo I.

| Ficha | PDF (URL) | RCM cobertos | Secção 10 «Data da revisão do texto» | Última renovação da AIM (secção 9) | Data de criação do PDF (metadados) |
|---|---|---|---|---|---|
| `apixabano` | https://www.ema.europa.eu/pt/documents/product-information/eliquis-epar-product-information_pt.pdf | Eliquis 2,5 mg, 5 mg, 0,15 mg granulado em cápsulas e 0,5/1,5/2 mg granulado em saquetas | vazia (só remete para o sítio da EMA) | 11-01-2021 (1.ª AIM 18-05-2011) | 2026-04-07 |
| `rivaroxabano` | https://www.ema.europa.eu/pt/documents/product-information/xarelto-epar-product-information_pt.pdf | Xarelto 2,5, 10, 15, 20 mg, embalagem 15/20 mg e 1 mg/ml granulado | vazia (só remete para o sítio da EMA) | 22-05-2018 (1.ª AIM 30-09-2008) | 2026-07-28 (alt. 2026-08-07) |
| `dabigatrano` | https://www.ema.europa.eu/pt/documents/product-information/pradaxa-epar-product-information_pt.pdf | Pradaxa 75, 110 e 150 mg cápsulas | vazia (só remete para o sítio da EMA) | 08-01-2018 (1.ª AIM 18-03-2008) | 2026-10-08 |
| `edoxabano` | https://www.ema.europa.eu/pt/documents/product-information/lixiana-epar-product-information_pt.pdf | Lixiana 15, 30 e 60 mg | vazia (só remete para o sítio da EMA) | 24-02-2020 (1.ª AIM 19-06-2015) | 2025-05-16 |
| `clopidogrel` | https://www.ema.europa.eu/pt/documents/product-information/plavix-epar-product-information_pt.pdf | Plavix 75 e 300 mg | marcador «&lt;DD month AAAA&gt;», sem data | 19-06-2008 (1.ª AIM 15-07-1998) | 2025-07-02 |
| `prasugrel` | https://www.ema.europa.eu/pt/documents/product-information/efient-epar-product-information_pt.pdf | Efient 5 e 10 mg | marcador «{MM/AAAA}», sem data | 13-11-2013 (1.ª AIM 25-02-2009) | 2025-04-24 (alt. 2025-04-25) |
| `ticagrelor` | https://www.ema.europa.eu/pt/documents/product-information/brilique-epar-product-information_pt.pdf | Brilique 60 mg, 90 mg e 90 mg orodispersível | vazia (só remete para o sítio da EMA) | 17-07-2015 (1.ª AIM 03-12-2010) | 2026-07-29 (alt. 2026-08-05) |

> **Limitação importante.** Em nenhum dos 7 documentos a secção 10 contém uma data de revisão do texto (está vazia ou com marcador por preencher). Por isso **não é possível indicar a data de revisão de cada RCM** a partir do texto. Registam-se a data da última renovação da AIM (secção 9) e a data de criação do PDF, que **não** são a data de revisão. Os PDF de Efient (04/2025), Lixiana (05/2025) e Plavix (07/2025) têm metadados mais antigos do que os restantes; não foi possível confirmar, a partir deste ambiente, se são a versão mais recente em vigor. Antes de fechar a revisão, confirmar a data de revisão na página do medicamento no sítio da EMA.

## Critérios

- **Erro clínico**: dose, contraindicação, intervalo ou antídoto errado, ou dose/contraindicação em falta com risco para o doente.
- **Desatualizado/incompleto**: diverge do RCM ou omite informação do RCM sem risco direto evidente (inclui afirmações mais restritivas do que o RCM e campos vazios).
- **Formato**: campo ausente (`rcm`, `fonte`), apresentações em falta, estrutura.
- Cada discrepância cita a secção do RCM e transcreve a frase relevante. Sem citação é apenas "a confirmar". As propostas usam as abreviaturas da ficha e, para `ir`, o formato «ClCr a–b: …; <c: …».

## Erros clínicos (visão geral)

- `rivaroxabano` · `pos` (index.html): A ficha indica na `ind` a DAC/DAP (2,5 mg) e a prevenção do TEV, mas não dá a dose de 2,5 mg 12/12 h nem a da artroplastia: dose em falta para indicações listadas.
- `rivaroxabano` · `ci` (index.html): Faltam gravidez/amamentação e as contraindicações específicas da dose de 2,5 mg. "Próteses valvulares mecânicas" não consta de 4.3 (4.4: «O tratamento com Xarelto não é recomendado nestes doentes»): mover para `prec`.
- `clopidogrel` · `prec` (index.html): A ficha indica 5 dias; o RCM indica 7 dias (os 5 dias são os do ticagrelor). Erro com impacto em hemorragia cirúrgica.
- `dabigatrano` · `pos` (edicao/g04.json): A `ind` inclui a profilaxia pós-artroplastia, mas a `pos` não tem a dose (cápsulas 75 e 110 mg constam de `apres`): dose em falta. FA e TVP/EP conformes.
- `dabigatrano` · `ci` (edicao/g04.json): A ficha restringe a "IH grave" e a próteses "mecânicas", e omite glecaprevir+pibrentasvir, as lesões de risco hemorrágico e os outros anticoagulantes.
- `edoxabano` · `prec` (edicao/g04.json): A ficha afirma antídoto específico (andexanet alfa «conforme RCM»), o que contradiz o RCM Lixiana. Risco de falsa expectativa de reversão em hemorragia grave. O limiar "ClCr >95" da ficha também não consta do RCM (4.4 diz «ClCr elevada»; a 5.1 refere ClCr >100 ml/min).

## Apixabano (`apixabano`) — index.html

**RCM usado:** Eliquis 2,5 mg, 5 mg, 0,15 mg granulado em cápsulas e 0,5/1,5/2 mg granulado em saquetas (`/tmp/rcm/eliquis.txt`). Secção 10 sem data; última renovação da AIM 11-01-2021. `rcm`: presente (URL EMA correto); `fonte`: ausente. **Estado: não validada.**

**Campos conformes com o RCM:** marcas, apres (comp. 2,5 e 5 mg); ind (4.1: FA, TVP/EP, artroplastia, TEV pediátrico); pos: doses de FA (5 mg; 2,5 mg se ≥2 critérios) e TVP/EP (10 mg 7 dias, 5 mg, 2,5 mg após 6 meses), artroplastia 2,5 mg; ir: ClCr 15–29 FA 2,5 mg 12/12 h; <15 não recomendado (4.2); antídoto andexanet alfa/CCP em `prec` (4.4); int: anticoagulantes, inibidores potentes CYP3A4/gp-P, antiagregantes/AINE/ISRS (4.4/4.5); `rcm` (URL EMA correto).

### Discrepâncias

#### `gr` — Desatualizado/incompleto

- **Atual:** `Contraindicado.`
- **RCM 4.6 (Gravidez):** «Como medida de precaução, é preferível evitar o uso de apixabano durante a gravidez.»
- **Proposto:** `Sem dados em grávidas; preferível evitar.`
- **Nota:** A ficha diz "Contraindicado"; o RCM não contraindica (4.3). Erro por excesso de restrição, sem risco direto.

#### `al` — Desatualizado/incompleto

- **Atual:** _(vazio ou ausente)_
- **RCM 4.6 (Amamentação):** «Não pode ser excluído qualquer risco para as crianças lactentes.» / «Tem que ser tomada uma decisão se sobre a interrupção da amamentação ou se sobre a interrupção/abstenção da terapêutica com apixabano»
- **Proposto:** `Excretado no leite em animais; risco para o lactente não excluído. Decidir entre interromper a amamentação ou a terapêutica.`
- **Nota:** Campo ausente na ficha.

#### `ci` — Desatualizado/incompleto

- **Atual:** `Hemorragia ativa; hepatopatia com coagulopatia; próteses valvulares mecânicas.`
- **RCM 4.3 (Contraindicações) e 4.4 (Doentes com próteses valvulares cardíacas):** 4.3: «Lesão ou condição se considerada um fator de risco para hemorragia major.» e «Tratamento concomitante com qualquer outro agente anticoagulante»; 4.4: «o uso de apixabano não é recomendado neste âmbito» (próteses valvulares)
- **Proposto:** `Hemorragia ativa clinicamente significativa; doença hepática com coagulopatia e risco hemorrágico relevante; lesão/condição com risco significativo de hemorragia major (úlcera GI recente, neoplasia com risco hemorrágico, lesão ou cirurgia cerebral/espinal/oftálmica recente, hemorragia intracraniana recente, varizes esofágicas, MAV, aneurismas); outros anticoagulantes (exceto transição ou HNF para manter cateter/ablação).`
- **Nota:** Próteses valvulares passam para "prec" (não recomendado, 4.4); não são contraindicação em 4.3. Faltam as lesões de risco hemorrágico e os outros anticoagulantes.

#### `pos` — Desatualizado/incompleto

- **Atual:** `FA: 5 mg 12/12 h; 2,5 mg 12/12 h se ≥2 de: idade ≥80 anos, peso ≤60 kg, creatinina ≥1,5 mg/dL.⏎ TEV: 10 mg 12/12 h 7 dias, depois 5 mg 12/12 h; após 6 meses, 2,5 mg 12/12 h.⏎ Artroplastia: 2,5 mg 12/12 h.`
- **RCM 4.2 (Posologia):** «A duração recomendada do tratamento é de 32 a 38 dias.» (anca); «10 a 14 dias» (joelho); «A dose inicial deverá ser tomada 12 a 24 horas após a cirurgia.»
- **Proposto:** `FA: 5 mg 12/12 h; 2,5 mg 12/12 h se ≥2 de: idade ≥80 anos, peso ≤60 kg, creatinina ≥1,5 mg/dL.⏎ TVP/EP: 10 mg 12/12 h durante 7 dias, depois 5 mg 12/12 h; prevenção de recorrência após ≥6 meses: 2,5 mg 12/12 h.⏎ Artroplastia: 2,5 mg 12/12 h, 1.ª dose 12–24 h após a cirurgia (anca 32–38 dias; joelho 10–14 dias).`
- **Nota:** Doses conformes; faltam o início e a duração na profilaxia pós-artroplastia.

#### `ih` — Desatualizado/incompleto

- **Atual:** `Não recomendado na doença grave.`
- **RCM 4.2 (Afeção hepática) e 4.4:** «Deve ser utilizado com precaução em doentes com afeção hepática ligeira a moderada (Child Pugh A ou B). Em doentes com afeção hepática ligeira a moderada não é necessário efetuar ajuste da dose»
- **Proposto:** `Contraindicado se doença hepática com coagulopatia e risco hemorrágico; não recomendado na afeção grave; Child-Pugh A/B: sem ajuste, com precaução (ALT/AST >2× LSN ou bilirrubina ≥1,5× LSN: precaução).`

#### `ped` — Desatualizado/incompleto

- **Atual:** _(vazio ou ausente)_
- **RCM 4.1 e 4.2 (População pediátrica, Tabela 2):** «Tratamento de tromboembolismo venoso (TEV) e prevenção de TEV recorrente em doentes pediátricos com idade de 28 dias a menos de 18 anos.» ; Tabela 2 (≥35 kg): «10 mg duas vezes por dia» dias 1-7, «5 mg duas vezes por dia» dia 8 em diante
- **Proposto:** `TEV (28 dias a <18 anos), após ≥5 dias de anticoagulante parentérico: ≥35 kg: 10 mg 12/12 h 7 dias, depois 5 mg 12/12 h; <35 kg: dose por peso com granulado (cápsulas para abrir/saquetas, ver RCM). Não recomendado se compromisso renal grave.`
- **Nota:** Campo vazio na ficha.

#### `prec` — Desatualizado/incompleto

- **Atual:** `Antídoto: andexanet alfa ou concentrado de complexo protrombínico.`
- **RCM 4.4 (Cirurgia e procedimentos invasivos; Doentes com síndrome antifosfolipídica; EP instável):** «Apixabano deve ser interrompido pelo menos 48 horas antes da cirurgia eletiva ou dos procedimentos invasivos com risco de hemorragia moderado ou elevado.» / «pelo menos 24 horas» (risco baixo)
- **Proposto:** `Antídoto (adultos): andexanet alfa; alternativas: CCP, plasma fresco congelado ou fVIIa. Suspender ≥48 h antes de cirurgia/procedimento de risco moderado ou elevado e ≥24 h se risco baixo. Não recomendado: próteses valvulares, síndrome antifosfolipídica, EP hemodinamicamente instável, inibidores potentes do CYP3A4/gp-P.`
- **Nota:** O antídoto da ficha está conforme (4.4/4.9).

#### `ea` — Desatualizado/incompleto

- **Atual:** `Hemorragia, anemia, náuseas.`
- **RCM 4.8 (Tabela 3):** «Hemorragia, contusão, epistaxe e hematoma foram reações adversas frequentes»
- **Proposto:** `Hemorragia (epistaxe, GI, hematúria, vaginal), hematomas, contusão, anemia, náuseas.`
- **Nota:** Acrescenta as hemorragias frequentes; "Náuseas" e "anemia" já constam.

#### `int` — Desatualizado/incompleto

- **Atual:** `[["anticoagulante", "não associar anticoagulantes (exceto na transição)", 3], ["cyp3a4-forte", "↑ exposição: evitar inibidores potentes do CYP3A4 e da P-gp", 2], ["antiagregante, aine, isrs", "↑ risco hemorrágico", 2]]`
- **RCM 4.4 e 4.5 (Indutores da CYP3A4 e da P-gp):** «apixabano não é recomendado para o tratamento de TVP e de EP em doentes a receber tratamento sistémico concomitante com indutores potentes de CYP3A4 e P-gp»
- **Proposto:** `["indutor-forte","↓ exposição ~50%: evitar no tratamento de TVP/EP; precaução nas restantes indicações",2]`
- **Nota:** Entrada a acrescentar à lista; a ficha só refere inibidores.

#### `fonte` — Formato

- **Atual:** _(vazio ou ausente)_
- **RCM Cabeçalho do relatório:** RCM Eliquis, EMA (PDF em pt), consultado em 11-12-2026; secção 10 sem data; última renovação 11-01-2021.
- **Proposto:** `RCM Eliquis (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 11-01-2021). Não validada por revisor clínico.`
- **Nota:** Ficha sem `fonte`; `rcm` presente e correto.

### A confirmar no RCM / pela equipa

- Cardioversão, ablação, ICP/SCA na FA (4.2/4.4) não constam da ficha: decidir se entram em `pos`/`prec`.
- Granulado pediátrico <35 kg: doses por peso na Tabela 1 do RCM de Eliquis granulado (não transcritas aqui).

## Rivaroxabano (`rivaroxabano`) — index.html

**RCM usado:** Xarelto 2,5, 10, 15, 20 mg, embalagem 15/20 mg e 1 mg/ml granulado (`/tmp/rcm/xarelto.txt`). Secção 10 sem data; última renovação da AIM 22-05-2018. `rcm`: presente (URL EMA correto); `fonte`: ausente. **Estado: não validada.**

**Campos conformes com o RCM:** marcas, apres (comp. 2,5, 10, 15, 20 mg); pos: FA 20 mg/dia; TVP/EP 15 mg 12/12 h 21 dias, depois 20 mg; 10 ou 20 mg após 6 meses; indicação de tomar 15/20 mg com alimentos; gr: contraindicado (4.3/4.6); int: anticoagulantes, azólicos/inibidores da protease, antiagregantes/AINE/ISRS; antídoto andexanet alfa (4.9); `rcm` (URL EMA correto).

### Discrepâncias

#### `pos` — Erro clínico

- **Atual:** `FA: 20 mg/dia com refeição.⏎ TEV: 15 mg 12/12 h 21 dias, depois 20 mg/dia; após 6 meses, 10 ou 20 mg/dia.⏎ As doses de 15 e 20 mg tomam-se com alimentos.`
- **RCM 4.2 (Xarelto 2,5 mg e 10 mg):** 2,5 mg: «A dose recomendada é de 2,5 mg duas vezes ao dia.»; 10 mg: «A posologia recomendada é de 10 mg de rivaroxabano, administrados, por via oral, uma vez ao dia.»
- **Proposto:** `FA: 20 mg 1×/dia com refeição.⏎ TVP/EP: 15 mg 12/12 h durante 21 dias, depois 20 mg 1×/dia; após ≥6 meses: 10 ou 20 mg 1×/dia.⏎ Profilaxia TEV após artroplastia: 10 mg 1×/dia, 1.ª dose 6–10 h após a cirurgia (anca 5 semanas; joelho 2 semanas).⏎ SCA/DAC/DAP: 2,5 mg 12/12 h com AAS 75–100 mg/dia (SCA: ou AAS + clopidogrel 75 mg/ticlopidina).⏎ Os comprimidos de 15 e 20 mg tomam-se com alimentos.`
- **Nota:** A ficha indica na `ind` a DAC/DAP (2,5 mg) e a prevenção do TEV, mas não dá a dose de 2,5 mg 12/12 h nem a da artroplastia: dose em falta para indicações listadas.

#### `ind` — Desatualizado/incompleto

- **Atual:** `FA não valvular; tratamento e prevenção do TEV; doença coronária/arterial periférica (2,5 mg com AAS).`
- **RCM 4.1 (2,5 mg, 10 mg e 15/20 mg):** «prevenção de acontecimentos aterotrombóticos em doentes adultos após uma síndrome coronária aguda (SCA) com biomarcadores cardíacos elevados» ; «Prevenção do tromboembolismo venoso (TEV) em doentes adultos submetidos a artroplastia eletiva da anca ou joelho.»
- **Proposto:** `FA não valvular; tratamento e prevenção de recorrência de TVP/EP; profilaxia do TEV após artroplastia eletiva da anca ou joelho; prevenção aterotrombótica após SCA com biomarcadores elevados (2,5 mg com AAS ± clopidogrel/ticlopidina) e na DAC/DAP sintomática de alto risco (2,5 mg com AAS); TEV pediátrico.`
- **Nota:** Falta a indicação SCA e a artroplastia.

#### `ci` — Erro clínico

- **Atual:** `Hemorragia ativa; hepatopatia com coagulopatia; próteses valvulares mecânicas.`
- **RCM 4.3 (Contraindicações):** «Gravidez e amamentação (ver secção 4.6).» ; «O tratamento concomitante da SCA com terapêutica antiplaquetária em doentes com acidente vascular cerebral ou acidente isquémico transitório (AIT) anterior»
- **Proposto:** `Hemorragia ativa clinicamente significativa; lesão/condição com risco significativo de hemorragia major; doença hepática com coagulopatia e risco hemorrágico (incl. cirrose Child-Pugh B e C); outros anticoagulantes (exceto transição ou HNF para manter cateter); gravidez e amamentação; 2,5 mg: SCA com AVC/AIT prévio, DAC/DAP com AVC hemorrágico/lacunar prévio ou qualquer AVC no último mês.`
- **Nota:** Faltam gravidez/amamentação e as contraindicações específicas da dose de 2,5 mg. "Próteses valvulares mecânicas" não consta de 4.3 (4.4: «O tratamento com Xarelto não é recomendado nestes doentes»): mover para `prec`.

#### `ih` — Desatualizado/incompleto

- **Atual:** `Contraindicado em Child-Pugh B/C com coagulopatia.`
- **RCM 4.2 (Compromisso hepático) e 4.3:** «Xarelto está contraindicado em doentes com doença hepática associada a coagulopatia e risco de hemorragia clinicamente relevante, incluindo doentes com cirrose com Child Pugh B e C»
- **Proposto:** `Contraindicado se doença hepática com coagulopatia e risco hemorrágico relevante, incluindo cirrose Child-Pugh B e C; Child-Pugh A: sem ajuste.`
- **Nota:** A ficha restringe a contraindicação a "Child-Pugh B/C com coagulopatia"; o RCM inclui B e C expressamente. Child-Pugh A: confirmar na 5.2.

#### `ir` — Desatualizado/incompleto

- **Atual:** `ClCr 15–49: 15 mg/dia na FA; <15: não recomendado.`
- **RCM 4.2 (Compromisso renal, 15/20 mg):** «Em doentes com compromisso renal moderado (taxa de depuração da creatinina de 30 - 49 ml/min) ou grave (15 - 29 ml/min) ... deve considerar-se uma redução da dose de 20 mg uma vez por dia para 15 mg uma vez por dia se o risco avaliado de hemorragia do doente se sobrepõe ao risco de TVP recorrente e EP.»
- **Proposto:** `ClCr 15–49: FA 15 mg/dia; TVP/EP 15 mg 12/12 h nas 3 semanas iniciais e depois considerar 15 mg/dia se o risco hemorrágico prevalecer; 10 mg e 2,5 mg sem ajuste (15–29: precaução); <15: não recomendado.`
- **Nota:** FA conforme; falta TVP/EP. Confirmar com `npm run validar` que o texto livre após ":" é aceite pela calculadora.

#### `ped` — Desatualizado/incompleto

- **Atual:** `Suspensão oral para TEV pediátrico.`
- **RCM 4.2 (População pediátrica, 15/20 mg e granulado):** «Peso corporal entre 30 kg e 50 kg: recomenda-se uma dose de 15 mg de rivaroxabano uma vez por dia.» / «Peso corporal igual ou superior a 50 kg: ... 20 mg ... uma vez por dia.»
- **Proposto:** `TEV (<18 anos), após ≥5 dias de anticoagulante parentérico: 30–<50 kg: 15 mg 1×/dia; ≥50 kg: 20 mg 1×/dia (com alimentos); <30 kg: granulado para suspensão oral 1 mg/mL, dose por peso (ver RCM). Não recomendado se TFG <50 mL/min/1,73 m².`

#### `prec` — Desatualizado/incompleto

- **Atual:** `Antídoto: andexanet alfa ou concentrado de complexo protrombínico.`
- **RCM 4.4 (Doentes com válvulas protésicas; síndrome antifosfolipídica; Interação com outros medicamentos):** «O tratamento com Xarelto não é recomendado nestes doentes.» (válvulas protésicas); «A utilização de Xarelto não é recomendada em doentes a receber tratamento sistémico concomitante com antimicóticos azólicos ... ou inibidores da protease do VIH»
- **Proposto:** `Antídoto: andexanet alfa; alternativas: CCP/CCPA/fVIIa. Não recomendado: próteses valvulares (incl. TAVR recente), síndrome antifosfolipídica, azólicos sistémicos e inibidores da protease do VIH. 2,5 mg: suspender ≥12 h antes de cirurgia; evitar prasugrel/ticagrelor associados.`
- **Nota:** O antídoto da ficha está conforme (4.9).

#### `ea` — Desatualizado/incompleto

- **Atual:** `Hemorragia, anemia.`
- **RCM 4.8 (Quadro 3):** «As reações adversas notificadas com maior frequência ... foram hemorragias ... epistaxe (4,5%) e hemorragia do trato gastrointestinal (3,8%).»
- **Proposto:** `Hemorragia (epistaxe, GI, gengival, urogenital), anemia, hematoma, náuseas, tonturas, cefaleias, prurido/exantema, elevação de transaminases; raras: SSJ/NET e DRESS.`
- **Nota:** Lista atual demasiado curta.

#### `al` — Desatualizado/incompleto

- **Atual:** _(vazio ou ausente)_
- **RCM 4.6 (Amamentação):** «Deste modo, Xarelto é contraindicado durante a amamentação (ver secção 4.3).»
- **Proposto:** `Contraindicado (excretado no leite em animais); decidir entre interromper a amamentação ou a terapêutica.`
- **Nota:** Campo ausente na ficha.

#### `int` — Desatualizado/incompleto

- **Atual:** `[["anticoagulante", "não associar anticoagulantes (exceto na transição)", 3], ["cyp3a4-forte", "↑ exposição: evitar inibidores potentes do CYP3A4 e da P-gp", 2], ["antiagregante, aine, isrs", "↑ risco hemorrágico", 2]]`
- **RCM 4.4 e 4.5 (Indutores do CYP3A4; antiplaquetários):** «a administração concomitante de indutores potentes do CYP3A4 deve ser evitada a menos que o doente seja observado atentamente»
- **Proposto:** `["indutor-forte","↓ níveis (~50% com rifampicina): evitar ou vigiar sinais de trombose",2]`
- **Nota:** Entrada a acrescentar à lista.

#### `apres` — Formato

- **Atual:** `comp. 2,5, 10, 15 e 20 mg`
- **RCM Rubrica 1 do RCM (Xarelto 1 mg/ml granulado para suspensão oral):** «Xarelto 1 mg/ml granulado para suspensão oral»
- **Proposto:** `comp. 2,5, 10, 15 e 20 mg; granulado p/ suspensão oral 1 mg/mL`
- **Nota:** A ficha já refere a suspensão oral em `ped`, mas não em `apres`.

#### `fonte` — Formato

- **Atual:** _(vazio ou ausente)_
- **RCM Cabeçalho do relatório:** RCM Xarelto, EMA (PDF em pt), consultado em 11-12-2026; secção 10 sem data; última renovação 22-05-2018.
- **Proposto:** `RCM Xarelto (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 22-05-2018). Não validada por revisor clínico.`
- **Nota:** `rcm` presente e correto; `fonte` ausente.

### A confirmar no RCM / pela equipa

- Passagem AVK→Xarelto (INR ≤3,0 na FA; ≤2,5 no TEV) e ICP com stent na FA (15 mg ou 10 mg): decidir se entram na ficha (4.2).
- Redução 20→15 mg no TEV com ClCr 15–49: o RCM diz que se baseia em modelos farmacocinéticos.
- Child-Pugh A: confirmar em 5.2.

## Dabigatrano etexilato (`dabigatrano`) — edicao/g04.json

**RCM usado:** Pradaxa 75, 110 e 150 mg cápsulas (`/tmp/rcm/pradaxa.txt`). Secção 10 sem data; última renovação da AIM 08-01-2018. `rcm`: ausente; `fonte`: «Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.». **Estado: não validada.**

**Campos conformes com o RCM:** marcas, apres (cáps. 75, 110, 150 mg); pos FA e TVP/EP (150 mg 2×/dia; 110 mg se ≥80 anos ou verapamilo; considerar 110 mg se 75–80 anos, ClCr 30–50, gastrite/esofagite/refluxo, risco hemorrágico); ir: ClCr 30–50 e <30 contraindicado (FA/TVP/EP); ea: hemorragia GI, dispepsia, dor abdominal (frequentes, 4.8); prec: cápsulas não abrir; antídoto idarucizumab (4.4); int: verapamilo 110 mg, amiodarona, indutores a evitar, AINE/ISRS/antiagregantes.

### Discrepâncias

#### `pos` — Erro clínico

- **Atual:** `FA: 150 mg 2×/dia (110 mg 2×/dia se ≥80 anos ou com verapamilo; considerar se 75–80 anos, ClCr 30–50, gastrite/esofagite ou risco hemorrágico).⏎ TEV: 150 mg 2×/dia após ≥5 dias de anticoagulante parentérico.`
- **RCM 4.2 (Posologia, Pradaxa 75 mg e 110 mg; Tabela 1):** «uma única cápsula de 110 mg de dabigatrano etexilato» no dia da cirurgia, depois «220 mg ... tomados uma vez ao dia»; «10 dias» (joelho), «28-35 dias» (anca); com ClCr 30-50 ml/min, verapamilo, amiodarona, quinidina ou idade ≥75 anos: «150 mg ... uma vez ao dia»
- **Proposto:** `FA: 150 mg 2×/dia; 110 mg 2×/dia se ≥80 anos ou com verapamilo (considerar 110 mg se 75–80 anos, ClCr 30–50, gastrite/esofagite/refluxo ou risco hemorrágico).⏎ TVP/EP: 150 mg 2×/dia após ≥5 dias de anticoagulante parentérico (mesmas regras de redução).⏎ Artroplastia: 110 mg 1–4 h após a cirurgia, depois 220 mg 1×/dia (joelho 10 dias; anca 28–35 dias); se ClCr 30–50, verapamilo/amiodarona/quinidina ou ≥75 anos: 75 mg inicial, depois 150 mg 1×/dia.`
- **Nota:** A `ind` inclui a profilaxia pós-artroplastia, mas a `pos` não tem a dose (cápsulas 75 e 110 mg constam de `apres`): dose em falta. FA e TVP/EP conformes.

#### `ci` — Erro clínico

- **Atual:** `ClCr <30; hemorragia ativa; próteses valvulares mecânicas; IH grave; inibidores potentes da gp-P (cetoconazol sistémico, ciclosporina, itraconazol, dronedarona).`
- **RCM 4.3 (Contraindicações):** «Compromisso hepático ou doença hepática com previsível impacto na sobrevivência» ; «tratamento de associação com dose fixa de glecaprevir + pibrentasvir» ; «Próteses valvulares cardíacas que requeiram tratamento anticoagulante»
- **Proposto:** `ClCr <30 (adultos) ou TFGe <50 mL/min/1,73 m² (crianças); hemorragia ativa clinicamente significativa; lesão/condição com risco significativo de hemorragia major; outros anticoagulantes (exceto transição ou HNF para cateter/ablação); doença hepática com previsível impacto na sobrevivência; cetoconazol sistémico, ciclosporina, itraconazol, dronedarona, glecaprevir+pibrentasvir; próteses valvulares cardíacas que requeiram anticoagulação.`
- **Nota:** A ficha restringe a "IH grave" e a próteses "mecânicas", e omite glecaprevir+pibrentasvir, as lesões de risco hemorrágico e os outros anticoagulantes.

#### `ih` — Desatualizado/incompleto

- **Atual:** `Contraindicado se IH com impacto na sobrevida ou transaminases >2× LSN.`
- **RCM 4.3 e 4.4 (Compromisso hepático):** «não se recomenda a utilização de dabigatrano etexilato nesta população. É contraindicado no compromisso hepático ou doença hepática que possa ter qualquer impacto na sobrevivência»
- **Proposto:** `Contraindicado se compromisso/doença hepática com impacto previsível na sobrevivência; ALT/AST >2× LSN: não recomendado (excluídos dos ensaios).`
- **Nota:** A ficha dá ALT/AST >2× LSN como contraindicação; o RCM diz "não se recomenda".

#### `ir` — Desatualizado/incompleto

- **Atual:** `ClCr 30–50: 150 mg 2×/dia ou 110 mg 2×/dia se alto risco hemorrágico; <30: contraindicado.`
- **RCM 4.2 (Compromisso renal; Tabela 1, Pradaxa 75 mg):** «Nos doentes com compromisso renal moderado (ClCr 30-50 ml/min), a dose recomendada ... é também de 300 mg ... para os doentes com elevado risco de hemorragia, deve ser considerada uma redução da dose ... para 220 mg»
- **Proposto:** `ClCr 30–50: FA/TVP/EP 150 mg 2×/dia (110 mg 2×/dia se alto risco hemorrágico); artroplastia 150 mg 1×/dia; <30: contraindicado.`
- **Nota:** FA/TVP/EP conformes; falta a artroplastia (150 mg 1×/dia).

#### `ped` — Desatualizado/incompleto

- **Atual:** `Formulações pediátricas para TEV (uso especializado).`
- **RCM 4.1 e 4.2 (População pediátrica, Tabela 2/3):** «Tratamento de TEV e prevenção de TEV recorrentes em doentes pediátricos dos 8 até menos de 18 anos de idade.»
- **Proposto:** `TEV, 8–<18 anos, cápsulas inteiras, após ≥5 dias de anticoagulante parentérico; 12/12 h, por peso e idade: 11–<13 kg: 75 mg; 13–<21 kg: 110 mg; 21–<31 kg: 150 mg; 31–<41 kg: 185 mg; 41–<51 kg: 220 mg; 51–<61 kg: 260 mg; ≥61 kg: 300 mg (limites de idade por escalão na tabela do RCM). TFGe <50 mL/min/1,73 m²: contraindicado.`
- **Nota:** A ficha remete para "formulações pediátricas", mas o RCM tem dose por cápsulas de 75/110/150 mg.

#### `ind` — Desatualizado/incompleto

- **Atual:** `Prevenção de AVC e embolia sistémica na FA não valvular; tratamento e prevenção de recorrência de TVP/TEP; profilaxia de TEV após artroplastia da anca ou joelho.`
- **RCM 4.1 (População pediátrica):** «Tratamento de acontecimentos tromboembólicos venosos (TEV) e prevenção de TEV recorrentes em doentes pediátricos dos 8 até menos de 18 anos de idade.»
- **Proposto:** `Prevenção de AVC e embolismo sistémico na FA não valvular; tratamento da TVP/EP e prevenção da recorrência (adultos); profilaxia primária do TEV após artroplastia total da anca ou joelho; TEV em doentes pediátricos dos 8 aos <18 anos.`

#### `prec` — Desatualizado/incompleto

- **Atual:** `Cápsulas não devem ser abertas. Antídoto: idarucizumab. Avaliar função renal antes e pelo menos anualmente (mais se ClCr <60 ou >75 anos).`
- **RCM 4.2 (Avaliação da função renal) e 4.4 (Interação com indutores da gp-P; IBP):** «A função renal deve ser avaliada durante o tratamento ... pelo menos uma vez por ano» em «doentes com compromisso renal ligeiro a moderado e em doentes com idade superior a 75 anos»
- **Proposto:** `Cápsulas não devem ser abertas. Antídoto: idarucizumab (adultos). Avaliar a ClCr antes do início e pelo menos 1×/ano se compromisso renal ligeiro a moderado ou >75 anos (e sempre que suspeita de deterioração). Evitar indutores da gp-P. Pode ponderar-se IBP para reduzir hemorragia GI.`
- **Nota:** O limiar "ClCr <60" não consta do RCM.

#### `gr` — Desatualizado/incompleto

- **Atual:** `Contraindicado.`
- **RCM 4.6 (Gravidez e amamentação):** «Pradaxa não deve ser utilizado durante a gravidez, exceto se for claramente necessário.» / «A amamentação deve ser interrompida durante o tratamento com Pradaxa.»
- **Proposto:** `Não utilizar, exceto se claramente necessário (dados limitados; toxicidade reprodutiva em animais).`
- **Nota:** O RCM não o contraindica (4.3). Excesso de restrição, sem risco direto.

#### `al` — Desatualizado/incompleto

- **Atual:** _(vazio ou ausente)_
- **RCM 4.6 (Amamentação):** «A amamentação deve ser interrompida durante o tratamento com Pradaxa.»
- **Proposto:** `Interromper a amamentação durante o tratamento (sem dados no recém-nascido).`
- **Nota:** Campo ausente na ficha.

#### `int` — Desatualizado/incompleto

- **Atual:** `[["verapamilo", "↑ níveis (dose 110 mg 2×/dia)", 2], ["amiodarona", "↑ níveis", 2], ["indutor-forte", "↓ níveis (evitar)", 3], ["antiagregante", "↑ risco hemorrágico", 2], ["aine", "↑ risco hemorrágico", 2], ["isrs", "↑ risco hemorrágico", 2]]`
- **RCM 4.3 e 4.5 (Tabela 8):** «Utilização concomitante contraindicada»: cetoconazol, dronedarona, itraconazol, ciclosporina, glecaprevir + pibrentasvir; ticagrelor: «AUC e Cmax do dabigatrano foram aumentadas em 1,73 vezes e 1,95 vezes»
- **Proposto:** `["cetoconazol, itraconazol, ciclosporina, dronedarona","contraindicado (inibidores fortes da gp-P)",3]; ["quinidina","↑ níveis (sem ajuste de dose)",2]; ["ticagrelor","↑ níveis; dar ticagrelor de carga 2 h após dabigatrano",2]`
- **Nota:** A ficha só tem estas contraindicações no texto livre `intx`. O alvo "antiagregante" não consta do vocabulário de tags: validar com `npm run validar`.

#### `rcm` — Formato

- **Atual:** _(vazio ou ausente)_
- **RCM —:** —
- **Proposto:** `https://www.ema.europa.eu/pt/documents/product-information/pradaxa-epar-product-information_pt.pdf`
- **Nota:** Campo ausente.

#### `fonte` — Formato

- **Atual:** `Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.`
- **RCM Cabeçalho do relatório:** RCM Pradaxa, EMA (PDF em pt), consultado em 11-12-2026; secção 10 sem data; última renovação 08-01-2018.
- **Proposto:** `RCM Pradaxa (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 08-01-2018). Não validada por revisor clínico.`
- **Nota:** A `fonte` atual ("Redigida a partir de informação clínica geral") deixa a ficha como não validada.

### A confirmar no RCM / pela equipa

- «ClCr <60»: não consta de 4.2/4.4; propõe-se retirar (confirmar).
- Alvo "antiagregante" e "isrs" em `int`: confirmar contra o vocabulário de tags e os ids (`npm run validar`).
- Doses de ClCr 51–80 na artroplastia: sem ajuste (a confirmar na tabela 1 do RCM de 75/110 mg).

## Edoxabano (`edoxabano`) — edicao/g04.json

**RCM usado:** Lixiana 15, 30 e 60 mg (`/tmp/rcm/lixiana.txt`). Secção 10 sem data; última renovação da AIM 24-02-2020. `rcm`: ausente; `fonte`: «Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.». **Estado: não validada.**

**Campos conformes com o RCM:** marcas Lixiana, apres (comp. 15, 30, 60 mg); pos: 60 mg/dia; 30 mg se ClCr 15–50, ≤60 kg ou ciclosporina/dronedarona/eritromicina/cetoconazol; TEV após ≥5 dias de parentérico (4.2); ir: ClCr 15–50 30 mg; <15 não recomendado (4.2); ih: ligeira/moderada sem ajuste; grave não recomendado (4.2); gr: contraindicado (4.3/4.6); ea: epistaxe, hematúria, anemia, hemorragias (4.8); int: ciclosporina (30 mg), antiagregantes, AINE, ISRS.

### Discrepâncias

#### `prec` — Erro clínico

- **Atual:** `Na FA, eficácia reduzida com ClCr >95 mL/min (usar só após avaliação). Antídoto específico: andexanet alfa (aprovado para inibidores do Xa, conforme RCM) ou concentrado de complexo protrombínico.`
- **RCM 4.4 (Risco hemorrágico) e 4.9 (Sobredosagem):** «Não está disponível um agente de reversão anticoagulante específico para o edoxabano» (4.4); «Não está disponível um antídoto específico que antagonize o efeito farmacodinâmico do edoxabano.» (4.9)
- **Proposto:** `Sem antídoto específico (o RCM não refere andexanet alfa). Hemorragia com risco de vida não controlada: CCP de 4 fatores 50 UI/kg; considerar fVIIa (experiência limitada); carvão ativado se sobredosagem recente. Não dialisável. Função renal (ClCr) antes do início; eficácia reduzida na FA com ClCr elevada (usar só após avaliação individual).`
- **Nota:** A ficha afirma antídoto específico (andexanet alfa «conforme RCM»), o que contradiz o RCM Lixiana. Risco de falsa expectativa de reversão em hemorragia grave. O limiar "ClCr >95" da ficha também não consta do RCM (4.4 diz «ClCr elevada»; a 5.1 refere ClCr >100 ml/min).

#### `ci` — Desatualizado/incompleto

- **Atual:** `Hemorragia ativa; doença hepática com coagulopatia; HTA grave não controlada; próteses valvulares mecânicas; gravidez e aleitamento.`
- **RCM 4.3 (Contraindicações) e 4.4 (Válvulas cardíacas prostéticas):** 4.3: «Lesão ou afeção que se considere como estando associada a um risco significativo de hemorragia major.»; 4.4: «a utilização de edoxabano nestes doentes não é recomendada» (válvulas mecânicas)
- **Proposto:** `Hemorragia ativa clinicamente significativa; doença hepática com coagulopatia e risco hemorrágico; lesão/condição com risco significativo de hemorragia major; hipertensão grave não controlada; outros anticoagulantes (exceto transição ou HNF para cateter); gravidez e amamentação.`
- **Nota:** Próteses mecânicas passam para `prec` (não recomendado; também 3 meses após bioprótese e estenose mitral moderada-grave).

#### `int` — Desatualizado/incompleto

- **Atual:** `[["ciclosporina", "↑ níveis (30 mg/dia)", 2], ["indutor-forte", "↓ níveis (evitar)", 2], ["antiagregante", "↑ risco hemorrágico", 2], ["aine", "↑ risco hemorrágico", 2], ["isrs", "↑ risco hemorrágico", 2]]`
- **RCM 4.5 (Indutores da gp-P):** «O edoxabano deve ser utilizado com precaução quando coadministrado com indutores da gp-P.»
- **Proposto:** `["indutor-forte","↓ níveis: usar com precaução",2]`
- **Nota:** A ficha diz "evitar"; o RCM diz "precaução". Rever igualmente o texto de `intx` ("indutores (evitar)"). Acrescentar também: AAS >100 mg e AINE crónicos não recomendados.

#### `ped` — Desatualizado/incompleto

- **Atual:** `Não estabelecido.`
- **RCM 4.2 (População pediátrica):** «O edoxabano não é recomendado para utilização em crianças e adolescentes desde o nascimento até aos 18 anos de idade, com acontecimento de TEV ... dado que a eficácia não foi estabelecida.»
- **Proposto:** `Não recomendado (<18 anos; eficácia não estabelecida no TEV).`

#### `al` — Desatualizado/incompleto

- **Atual:** _(vazio ou ausente)_
- **RCM 4.6 (Amamentação):** «Deste modo, Lixiana é contraindicado durante a amamentação (ver secção 4.3).»
- **Proposto:** `Contraindicado (excretado no leite em animais); decidir entre interromper a amamentação ou a terapêutica.`
- **Nota:** Campo ausente na ficha.

#### `rcm` — Formato

- **Atual:** _(vazio ou ausente)_
- **RCM —:** —
- **Proposto:** `https://www.ema.europa.eu/pt/documents/product-information/lixiana-epar-product-information_pt.pdf`
- **Nota:** Campo ausente.

#### `fonte` — Formato

- **Atual:** `Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.`
- **RCM Cabeçalho do relatório:** RCM Lixiana, EMA (PDF em pt), consultado em 11-12-2026; secção 10 sem data; última renovação 24-02-2020.
- **Proposto:** `RCM Lixiana (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 24-02-2020). Não validada por revisor clínico.`

### A confirmar no RCM / pela equipa

- «ClCr >95 mL/min» na ficha: o RCM 4.4 diz apenas «ClCr elevada» e a 5.1 usa «ClCr > 100 ml/min»; propõe-se retirar o valor.
- Marca "Roteas": não consta do RCM Lixiana; confirmar o RCM próprio (EMA) antes de a manter.
- Ficha não refere a utilização de 15 mg só na transição para AVK (4.4).

## Clopidogrel (`clopidogrel`) — index.html

**RCM usado:** Plavix 75 e 300 mg (`/tmp/rcm/plavix.txt`). Secção 10 sem data; última renovação da AIM 19-06-2008. `rcm`: presente (URL EMA correto); `fonte`: ausente. **Estado: não validada.**

**Campos conformes com o RCM:** pos: 75 mg/dia; cargas 300–600 mg existem (mas ver Desatualizado); ci: hemorragia ativa e IH grave (4.3); int: omeprazol/esomeprazol (preferir pantoprazol) e anticoagulantes (4.5); `rcm` (URL EMA correto).

### Discrepâncias

#### `prec` — Erro clínico

- **Atual:** `Suspender 5 dias antes de cirurgia eletiva.`
- **RCM 4.4 (Hemorragias e perturbações hematológicas):** «o clopidogrel deverá ser interrompido 7 dias antes da cirurgia»
- **Proposto:** `Suspender 7 dias antes de cirurgia eletiva se não for desejável efeito antiplaquetário. Evitar anticoagulantes orais, omeprazol/esomeprazol e outros inibidores fortes/moderados do CYP2C19. PTT e hemofilia adquirida (muito raras).`
- **Nota:** A ficha indica 5 dias; o RCM indica 7 dias (os 5 dias são os do ticagrelor). Erro com impacto em hemorragia cirúrgica.

#### `pos` — Desatualizado/incompleto

- **Atual:** `75 mg/dia.⏎ Carga: 300–600 mg.`
- **RCM 4.2 (Posologia):** «Para doentes, tratados clinicamente, com idade superior a 75 anos o clopidogrel deve ser iniciado sem dose de carga.» ; «O uso da dose de carga de 600 mg ... não é recomendado em doentes com síndrome coronária aguda sem elevação do segmento ST e ≥75 anos» (4.4)
- **Proposto:** `Prevenção secundária (EAM recente, AVC isquémico, DAP): 75 mg/dia.⏎ SCA sem elevação de ST: carga 300 ou 600 mg (600 mg só <75 anos se ICP), depois 75 mg/dia com AAS ≤100 mg; até 12 meses.⏎ EAMCEST tratado clinicamente: carga 300 mg (sem carga se >75 anos), depois 75 mg/dia com AAS, ≥4 semanas.⏎ EAMCEST com ICP: carga 600 mg (300 mg se ICP ≤24 h após fibrinolítico), depois 75 mg/dia com AAS 75–100 mg, até 12 meses.⏎ AIT risco moderado-elevado/AVC minor (≤24 h): carga 300 mg, depois 75 mg/dia com AAS 75–100 mg durante 21 dias.⏎ FA sem possibilidade de AVK: 75 mg/dia com AAS 75–100 mg.`
- **Nota:** Carga de "300–600 mg" sem indicação nem restrição por idade pode levar a carga de 600 mg em ≥75 anos.

#### `ind` — Desatualizado/incompleto

- **Atual:** `SCA, pós-angioplastia, AVC isquémico, doença arterial periférica.`
- **RCM 4.1 (Indicações terapêuticas):** «Doentes adultos com enfarte de miocárdio (ocorrido num período compreendido entre alguns dias e menos de 35 dias), acidente vascular cerebral isquémico (... entre 7 dias e menos de 6 meses) ou doença arterial periférica estabelecida.»
- **Proposto:** `Prevenção secundária de acontecimentos aterotrombóticos: EAM recente (<35 dias), AVC isquémico (7 dias–6 meses), DAP; SCA sem e com elevação de ST (com AAS); AIT de risco moderado-elevado ou AVC minor (com AAS, ≤24 h); FA com fator de risco sem possibilidade de AVK e baixo risco hemorrágico (com AAS).`

#### `ir` — Desatualizado/incompleto

- **Atual:** `Sem ajuste.`
- **RCM 4.2 e 4.4 (Compromisso renal):** «A experiência terapêutica em doentes com compromisso renal é limitada»; «deverá, portanto, ser utilizado com precaução»
- **Proposto:** `Sem ajuste posológico; experiência limitada: usar com precaução.`

#### `ih` — Desatualizado/incompleto

- **Atual:** `Contraindicado na doença grave.`
- **RCM 4.2, 4.3 e 4.4 (Compromisso hepático):** «Compromisso hepático grave.» (4.3); «doença hepática moderada, que podem ter diátese hemorrágica, é limitada»
- **Proposto:** `Contraindicado se grave; moderada (risco de diátese hemorrágica): experiência limitada, precaução.`

#### `ped` — Desatualizado/incompleto

- **Atual:** _(vazio ou ausente)_
- **RCM 4.2 (População pediátrica):** «O clopidogrel não deve ser utilizado em crianças por motivos de eficácia»
- **Proposto:** `Não utilizar em crianças (<18 anos): eficácia não demonstrada.`
- **Nota:** Campo vazio na ficha.

#### `gr` — Desatualizado/incompleto

- **Atual:** `Sem dados suficientes; usar se essencial.`
- **RCM 4.6 (Gravidez):** «é preferível não usar clopidogrel durante a gravidez como medida de precaução»
- **Proposto:** `Sem dados clínicos; preferível não usar.`
- **Nota:** Redação "usar se essencial" não consta do RCM.

#### `al` — Desatualizado/incompleto

- **Atual:** _(vazio ou ausente)_
- **RCM 4.6 (Amamentação):** «Como medida de precaução, a amamentação não deve ser continuada durante o tratamento com Plavix.»
- **Proposto:** `Não amamentar durante o tratamento (excreção no leite em animais; dados humanos desconhecidos).`
- **Nota:** Campo ausente na ficha.

#### `ea` — Desatualizado/incompleto

- **Atual:** `Hemorragia, dispepsia, exantema; PTT rara.`
- **RCM 4.4 e 4.8 (Tabela de reações adversas):** «Foi notificada muito raramente Púrpura Trombocitopénica Trombótica (PTT)»
- **Proposto:** `Hemorragia (GI, epistaxe, hematoma), dispepsia, dor abdominal, diarreia, exantema; PTT e hemofilia adquirida (muito raras); hipersensibilidade cruzada entre tienopiridinas.`
- **Nota:** A ficha classifica a PTT como "rara"; o RCM indica "muito rara".

#### `int` — Desatualizado/incompleto

- **Atual:** `[["omeprazol, esomeprazol", "↓ ativação do clopidogrel: preferir pantoprazol", 2], ["anticoagulante", "↑ risco hemorrágico", 2]]`
- **RCM 4.4 e 4.5 (Inibidores do CYP2C19; CYP2C8):** «o uso concomitante de inibidores fortes ou moderados de CYP2C19 deve ser desencorajado» (omeprazol, esomeprazol, fluvoxamina, fluoxetina, moclobemida, voriconazol, fluconazol, ...) ; «aumentar a exposição à repaglinida»
- **Proposto:** `["fluoxetina, fluvoxamina","↓ ativação do clopidogrel (inibidores do CYP2C19): desencorajar",2]; ["repaglinida","↑ níveis (inibição do CYP2C8): precaução",2]`
- **Nota:** Entradas a acrescentar. A entrada omeprazol/esomeprazol está conforme. Confirmar se a gravidade 2 do par com anticoagulantes é intencional (RCM: «não é recomendada»).

#### `apres` — Formato

- **Atual:** `comp. 75 mg`
- **RCM Rubrica 1 e 4.2 (Plavix 300 mg):** «Os comprimidos de 300 mg de clopidogrel são para ser administrado como dose de carga.»
- **Proposto:** `comp. 75 e 300 mg`
- **Nota:** Plavix 300 mg faz parte do RCM.

#### `fonte` — Formato

- **Atual:** _(vazio ou ausente)_
- **RCM Cabeçalho do relatório:** RCM Plavix, EMA (PDF em pt), consultado em 11-12-2026; secção 10 com marcador «<DD month AAAA>» (sem data); última renovação 19-06-2008.
- **Proposto:** `RCM Plavix (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 19-06-2008). Não validada por revisor clínico.`
- **Nota:** `rcm` presente e correto; `fonte` ausente.

### A confirmar no RCM / pela equipa

- Gravidade 2 do par clopidogrel–anticoagulantes: o RCM diz «não é recomendada» (4.5); ponderar gravidade 3.
- Inibidores do CYP2C19 (lista completa em 4.5) e VIH com TAR potenciada (desencorajar): decidir se entram na `int`.

## Prasugrel (`prasugrel`) — edicao/g04.json

**RCM usado:** Efient 5 e 10 mg (`/tmp/rcm/efient.txt`). Secção 10 sem data; última renovação da AIM 13-11-2013. `rcm`: ausente; `fonte`: «Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.». **Estado: não validada.**

**Campos conformes com o RCM:** marcas, apres (comp. 5 e 10 mg); ind (4.1); pos: carga 60 mg, 10 mg/dia; 5 mg se <60 kg ou ≥75 anos; ci: hemorragia ativa, AVC/AIT prévio, IH grave (4.3); prec: ≥75 anos, <60 kg, suspender ≥7 dias antes de cirurgia (4.2/4.4); gr: só se benefício justificar (4.6); ea (4.8); int: anticoagulantes, AINE.

### Discrepâncias

#### `pos` — Desatualizado/incompleto

- **Atual:** `Carga 60 mg, depois 10 mg 1×/dia (5 mg se <60 kg ou ≥75 anos) durante até 12 meses.`
- **RCM 4.2 (Posologia):** «Em doentes com AI/ EAMSEST, aos quais é efetuada uma angiografia coronária nas 48 horas após o internamento, a dose de carga só deverá ser administrada na altura da ICP» ; «Os doentes que tomam Efient devem tomar também AAS diariamente (75 mg a 325 mg por dia).»
- **Proposto:** `Carga 60 mg, depois 10 mg 1×/dia com AAS 75–325 mg/dia; 5 mg 1×/dia se <60 kg ou ≥75 anos (se usado). EAMSEST com angiografia ≤48 h: carga só na altura da ICP. Duração recomendada: 12 meses.`
- **Nota:** Doses conformes; falta o momento da carga no EAMSEST e a associação com AAS.

#### `ih` — Desatualizado/incompleto

- **Atual:** `Contraindicado em IH grave.`
- **RCM 4.2 e 4.3 (Afeção hepática):** «Não é necessário um ajuste da dose em doentes com afeção hepática ligeira a moderada (classe A e B de Child Pugh)... Efient está contraindicado em doentes com afeção hepática grave (Child Pugh classe C).»
- **Proposto:** `Child-Pugh A/B: sem ajuste (experiência limitada, precaução na moderada); Child-Pugh C: contraindicado.`

#### `ir` — Desatualizado/incompleto

- **Atual:** `Sem ajuste; experiência limitada em IR terminal.`
- **RCM 4.2 (Compromisso renal) e 4.4:** «Não é necessário um ajuste da dose em doentes com compromisso renal, incluindo doentes com doença renal em fase terminal ... A experiência terapêutica ... é limitada»
- **Proposto:** `Sem ajuste, incluindo doença renal terminal; experiência limitada: precaução (risco hemorrágico).`
- **Nota:** Conforme no essencial; texto ligeiramente expandido.

#### `ped` — Desatualizado/incompleto

- **Atual:** `Não recomendado.`
- **RCM 4.2 (População pediátrica):** «A segurança e eficácia de Efient em crianças com idade inferior a 18 anos não foram estabelecidas.»
- **Proposto:** `Segurança e eficácia não estabelecidas (<18 anos).`
- **Nota:** "Não recomendado" não consta do RCM.

#### `al` — Desatualizado/incompleto

- **Atual:** _(vazio ou ausente)_
- **RCM 4.6 (Amamentação):** «Não é recomendada a utilização de prasugrel durante a amamentação.»
- **Proposto:** `Não recomendado durante a amamentação (excreção no leite em animais).`
- **Nota:** Campo ausente na ficha.

#### `int` — Desatualizado/incompleto

- **Atual:** `[["anticoagulante", "↑ risco hemorrágico", 3], ["aine", "↑ risco hemorrágico", 2]]`
- **RCM 4.4 e 4.5 (Morfina e outros opioides; varfarina):** «os dados indicam a possibilidade de uma redução da eficácia de prasugrel em doentes coadministrados com prasugrel e morfina»
- **Proposto:** `["morfina, opioides","atraso/↓ absorção e eficácia: considerar inibidor P2Y12 parentérico",2]; ["varfarina","↑ risco hemorrágico: precaução",2]`
- **Nota:** Entradas a acrescentar.

#### `rcm` — Formato

- **Atual:** _(vazio ou ausente)_
- **RCM —:** —
- **Proposto:** `https://www.ema.europa.eu/pt/documents/product-information/efient-epar-product-information_pt.pdf`
- **Nota:** Campo ausente.

#### `fonte` — Formato

- **Atual:** `Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.`
- **RCM Cabeçalho do relatório:** RCM Efient, EMA (PDF em pt), consultado em 11-12-2026; secção 10 com marcador «{MM/AAAA}» (sem data); última renovação 13-11-2013.
- **Proposto:** `RCM Efient (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 13-11-2013). Não validada por revisor clínico.`

### A confirmar no RCM / pela equipa

- Gravidade 3 do par prasugrel–anticoagulantes: o RCM diz «precaução» (4.5); alinhar com a política de gravidades.
- Duração: o RCM «recomenda-se» 12 meses; a ficha diz "até 12 meses".

## Ticagrelor (`ticagrelor`) — edicao/g04.json

**RCM usado:** Brilique 60 mg, 90 mg e 90 mg orodispersível (`/tmp/rcm/brilique.txt`). Secção 10 sem data; última renovação da AIM 17-07-2015. `rcm`: ausente; `fonte`: «Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.». **Estado: não validada.**

**Campos conformes com o RCM:** marcas, ind (4.1; 60 mg ≥1 ano pós-EAM); pos: carga 180 mg, 90 mg 2×/dia 12 meses; 60 mg 2×/dia; ci: hemorragia ativa, HIC prévia, IH grave, inibidores potentes CYP3A4 (4.3); ih: moderada precaução; grave contraindicado; gr: não recomendado (4.6); ea: dispneia, hemorragia, hiperuricemia, bradiarritmias, tonturas (4.8); int: inibidores potentes CYP3A4 (contraindicado), indutores, sinvastatina/lovastatina >40 mg, digoxina (4.5); ped (4.2).

### Discrepâncias

#### `prec` — Desatualizado/incompleto

- **Atual:** `AAS associado não deve exceder 100 mg/dia (reduz eficácia). Suspender 5 dias antes de cirurgia. Precaução em asma/DPOC e bradicardia.`
- **RCM 4.2 (Posologia) e 4.4 (Outros):** «uma dose diária de manutenção baixa de AAS de 75-150 mg» ; «não é recomendada a administração concomitante de ticagrelor com a dose de manutenção elevada (> 300 mg) de AAS»
- **Proposto:** `AAS associado: 75–150 mg/dia (não >300 mg). Suspender 5 dias antes de cirurgia eletiva. Precaução em asma/DPOC, bradicardia/bloqueio AV, hiperuricemia/gota, hepática moderada. Monitorizar a creatinina 1 mês após o início na SCA.`
- **Nota:** A ficha limita o AAS a 100 mg/dia; o RCM permite 75–150 mg. Restrição não prevista no RCM.

#### `pos` — Desatualizado/incompleto

- **Atual:** `SCA: carga 180 mg, depois 90 mg 2×/dia durante 12 meses (com AAS 75–100 mg).⏎ Pós-EAM >1 ano: 60 mg 2×/dia.`
- **RCM 4.2 (Posologia):** «A descontinuação de AAS pode ser considerada após 3 meses em doentes com SCA que foram submetidos a um procedimento de intervenção coronária percutânea (ICP) e que apresentem um risco acrescido de hemorragia.» ; «O tratamento também pode ser iniciado até 2 anos desde o EM»
- **Proposto:** `SCA: carga 180 mg, depois 90 mg 2×/dia durante 12 meses, com AAS 75–150 mg/dia (após ICP com risco hemorrágico elevado pode considerar-se parar o AAS aos 3 meses e manter ticagrelor em monoterapia 9 meses).⏎ EAM há ≥1 ano e risco aterotrombótico elevado: 60 mg 2×/dia com AAS; pode iniciar-se até 2 anos após o EAM.`

#### `ir` — Desatualizado/incompleto

- **Atual:** `Sem ajuste; não recomendado em diálise.`
- **RCM 4.2 (Compromisso renal) e 5.2:** «Não é necessário qualquer ajuste da dose em doentes com compromisso renal» ; (5.2) «ticagrelor não é dialisável»
- **Proposto:** `Sem ajuste posológico (incl. hemodiálise; ticagrelor não é dialisável). Monitorizar a creatinina (pode aumentar) 1 mês após o início na SCA, sobretudo ≥75 anos, ClCr reduzida ou com ARA.`
- **Nota:** A restrição "não recomendado em diálise" não consta de 4.2/4.4.

#### `al` — Desatualizado/incompleto

- **Atual:** _(vazio ou ausente)_
- **RCM 4.6 (Amamentação):** «Deve ser tomada uma decisão sobre a descontinuação da amamentação ou descontinuação/abstenção da terapêutica com ticagrelor»
- **Proposto:** `Excretado no leite em animais; decidir entre interromper a amamentação ou a terapêutica.`
- **Nota:** Campo ausente na ficha.

#### `int` — Desatualizado/incompleto

- **Atual:** `[["cyp3a4-forte", "↑ níveis (contraindicado)", 3], ["indutor-forte", "↓ eficácia", 2], ["sinvastatina", "↑ níveis (máx. 40 mg)", 2], ["digoxina", "↑ níveis de digoxina", 1], ["anticoagulante", "↑ risco hemorrágico", 3], ["aine", "↑ risco hemorrágico", 2]]`
- **RCM 4.5 (Rosuvastatina; opioides; ISRS):** «ticagrelor aumenta a Cmax de rosuvastatina em aproximadamente 2,5 vezes e a AUC em aproximadamente 2,4 vezes, o que pode resultar num risco aumentado de miopatia»
- **Proposto:** `["rosuvastatina","↑ níveis (BCRP): risco de miopatia; ponderar benefício",2]; ["morfina, opioides","↓ exposição ao ticagrelor",1]; ["isrs","↑ risco hemorrágico: precaução",2]`
- **Nota:** Entradas a acrescentar.

#### `apres` — Formato

- **Atual:** `comp. 60, 90 mg`
- **RCM Rubrica 1 do RCM (Brilique 90 mg comprimidos orodispersíveis):** «Brilique 90 mg comprimidos orodispersíveis»
- **Proposto:** `comp. 60, 90 mg; comp. orodispersíveis 90 mg`

#### `rcm` — Formato

- **Atual:** _(vazio ou ausente)_
- **RCM —:** —
- **Proposto:** `https://www.ema.europa.eu/pt/documents/product-information/brilique-epar-product-information_pt.pdf`
- **Nota:** Campo ausente.

#### `fonte` — Formato

- **Atual:** `Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.`
- **RCM Cabeçalho do relatório:** RCM Brilique, EMA (PDF em pt), consultado em 11-12-2026; secção 10 sem data; última renovação 17-07-2015.
- **Proposto:** `RCM Brilique (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 17-07-2015). Não validada por revisor clínico.`

### A confirmar no RCM / pela equipa

- Ciclosporina (↑ ticagrelor 2,3×/2,8×) e verapamilo/quinidina (precaução): decidir se entram na `int`.
- Gravidade 3 do par ticagrelor–anticoagulantes: o RCM diz «precaução» (4.4/4.5).

## Resumo em números

| Ficha | Discrepâncias | Erro clínico | Desatualizado/incompleto | Formato | Campos conformes (grupos) | A confirmar |
|---|---|---|---|---|---|---|
| `apixabano` | 10 | 0 | 9 | 1 | 7 | 2 |
| `rivaroxabano` | 12 | 2 | 8 | 2 | 6 | 3 |
| `dabigatrano` | 12 | 2 | 8 | 2 | 6 | 3 |
| `edoxabano` | 7 | 1 | 4 | 2 | 7 | 3 |
| `clopidogrel` | 12 | 1 | 9 | 2 | 4 | 2 |
| `prasugrel` | 8 | 0 | 6 | 2 | 8 | 2 |
| `ticagrelor` | 8 | 0 | 5 | 3 | 8 | 2 |
| **Total** | **69** | **6** | **49** | **14** | **46** | **17** |

- Fichas revistas: 7. Fichas com RCM correto em `rcm`: 3 (as de `index.html`); `rcm` em falta: 4 (as de `g04.json`).
- Fichas sem fonte oficial validada (listadas como "não validadas"): 7 de 7 (4 com `fonte` genérica «Redigida a partir de informação clínica geral…», 3 sem `fonte`).
- Campos vazios: `ped` em `clopidogrel` e `apixabano`. Campo `al` ausente nas 7 fichas.
- Datas de revisão do texto obtidas do RCM: 0 de 7 (secção 10 sem data em todos).
- `npm run validar`: sem erros estruturais; não verifica o conteúdo clínico.

## Anexo — correções propostas (JSON)

```json
[
 {
  "id": "apixabano",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Contraindicado.",
  "proposto": "Sem dados em grávidas; preferível evitar.",
  "rcm_secao": "4.6 (Gravidez)",
  "citacao": "«Como medida de precaução, é preferível evitar o uso de apixabano durante a gravidez.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "apixabano",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado no leite em animais; risco para o lactente não excluído. Decidir entre interromper a amamentação ou a terapêutica.",
  "rcm_secao": "4.6 (Amamentação)",
  "citacao": "«Não pode ser excluído qualquer risco para as crianças lactentes.» / «Tem que ser tomada uma decisão se sobre a interrupção da amamentação ou se sobre a interrupção/abstenção da terapêutica com apixabano»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "apixabano",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Hemorragia ativa; hepatopatia com coagulopatia; próteses valvulares mecânicas.",
  "proposto": "Hemorragia ativa clinicamente significativa; doença hepática com coagulopatia e risco hemorrágico relevante; lesão/condição com risco significativo de hemorragia major (úlcera GI recente, neoplasia com risco hemorrágico, lesão ou cirurgia cerebral/espinal/oftálmica recente, hemorragia intracraniana recente, varizes esofágicas, MAV, aneurismas); outros anticoagulantes (exceto transição ou HNF para manter cateter/ablação).",
  "rcm_secao": "4.3 (Contraindicações) e 4.4 (Doentes com próteses valvulares cardíacas)",
  "citacao": "4.3: «Lesão ou condição se considerada um fator de risco para hemorragia major.» e «Tratamento concomitante com qualquer outro agente anticoagulante»; 4.4: «o uso de apixabano não é recomendado neste âmbito» (próteses valvulares)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "apixabano",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "FA: 5 mg 12/12 h; 2,5 mg 12/12 h se ≥2 de: idade ≥80 anos, peso ≤60 kg, creatinina ≥1,5 mg/dL.\nTEV: 10 mg 12/12 h 7 dias, depois 5 mg 12/12 h; após 6 meses, 2,5 mg 12/12 h.\nArtroplastia: 2,5 mg 12/12 h.",
  "proposto": "FA: 5 mg 12/12 h; 2,5 mg 12/12 h se ≥2 de: idade ≥80 anos, peso ≤60 kg, creatinina ≥1,5 mg/dL.\nTVP/EP: 10 mg 12/12 h durante 7 dias, depois 5 mg 12/12 h; prevenção de recorrência após ≥6 meses: 2,5 mg 12/12 h.\nArtroplastia: 2,5 mg 12/12 h, 1.ª dose 12–24 h após a cirurgia (anca 32–38 dias; joelho 10–14 dias).",
  "rcm_secao": "4.2 (Posologia)",
  "citacao": "«A duração recomendada do tratamento é de 32 a 38 dias.» (anca); «10 a 14 dias» (joelho); «A dose inicial deverá ser tomada 12 a 24 horas após a cirurgia.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "apixabano",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Não recomendado na doença grave.",
  "proposto": "Contraindicado se doença hepática com coagulopatia e risco hemorrágico; não recomendado na afeção grave; Child-Pugh A/B: sem ajuste, com precaução (ALT/AST >2× LSN ou bilirrubina ≥1,5× LSN: precaução).",
  "rcm_secao": "4.2 (Afeção hepática) e 4.4",
  "citacao": "«Deve ser utilizado com precaução em doentes com afeção hepática ligeira a moderada (Child Pugh A ou B). Em doentes com afeção hepática ligeira a moderada não é necessário efetuar ajuste da dose»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "apixabano",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "TEV (28 dias a <18 anos), após ≥5 dias de anticoagulante parentérico: ≥35 kg: 10 mg 12/12 h 7 dias, depois 5 mg 12/12 h; <35 kg: dose por peso com granulado (cápsulas para abrir/saquetas, ver RCM). Não recomendado se compromisso renal grave.",
  "rcm_secao": "4.1 e 4.2 (População pediátrica, Tabela 2)",
  "citacao": "«Tratamento de tromboembolismo venoso (TEV) e prevenção de TEV recorrente em doentes pediátricos com idade de 28 dias a menos de 18 anos.» ; Tabela 2 (≥35 kg): «10 mg duas vezes por dia» dias 1-7, «5 mg duas vezes por dia» dia 8 em diante",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "apixabano",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Antídoto: andexanet alfa ou concentrado de complexo protrombínico.",
  "proposto": "Antídoto (adultos): andexanet alfa; alternativas: CCP, plasma fresco congelado ou fVIIa. Suspender ≥48 h antes de cirurgia/procedimento de risco moderado ou elevado e ≥24 h se risco baixo. Não recomendado: próteses valvulares, síndrome antifosfolipídica, EP hemodinamicamente instável, inibidores potentes do CYP3A4/gp-P.",
  "rcm_secao": "4.4 (Cirurgia e procedimentos invasivos; Doentes com síndrome antifosfolipídica; EP instável)",
  "citacao": "«Apixabano deve ser interrompido pelo menos 48 horas antes da cirurgia eletiva ou dos procedimentos invasivos com risco de hemorragia moderado ou elevado.» / «pelo menos 24 horas» (risco baixo)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "apixabano",
  "ficheiro": "index.html",
  "campo": "ea",
  "atual": "Hemorragia, anemia, náuseas.",
  "proposto": "Hemorragia (epistaxe, GI, hematúria, vaginal), hematomas, contusão, anemia, náuseas.",
  "rcm_secao": "4.8 (Tabela 3)",
  "citacao": "«Hemorragia, contusão, epistaxe e hematoma foram reações adversas frequentes»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "apixabano",
  "ficheiro": "index.html",
  "campo": "int",
  "atual": "[[\"anticoagulante\", \"não associar anticoagulantes (exceto na transição)\", 3], [\"cyp3a4-forte\", \"↑ exposição: evitar inibidores potentes do CYP3A4 e da P-gp\", 2], [\"antiagregante, aine, isrs\", \"↑ risco hemorrágico\", 2]]",
  "proposto": "[\"indutor-forte\",\"↓ exposição ~50%: evitar no tratamento de TVP/EP; precaução nas restantes indicações\",2]",
  "rcm_secao": "4.4 e 4.5 (Indutores da CYP3A4 e da P-gp)",
  "citacao": "«apixabano não é recomendado para o tratamento de TVP e de EP em doentes a receber tratamento sistémico concomitante com indutores potentes de CYP3A4 e P-gp»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "apixabano",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "RCM Eliquis (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 11-01-2021). Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho do relatório",
  "citacao": "RCM Eliquis, EMA (PDF em pt), consultado em 11-12-2026; secção 10 sem data; última renovação 11-01-2021.",
  "classe": "Formato"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "FA: 20 mg/dia com refeição.\nTEV: 15 mg 12/12 h 21 dias, depois 20 mg/dia; após 6 meses, 10 ou 20 mg/dia.\nAs doses de 15 e 20 mg tomam-se com alimentos.",
  "proposto": "FA: 20 mg 1×/dia com refeição.\nTVP/EP: 15 mg 12/12 h durante 21 dias, depois 20 mg 1×/dia; após ≥6 meses: 10 ou 20 mg 1×/dia.\nProfilaxia TEV após artroplastia: 10 mg 1×/dia, 1.ª dose 6–10 h após a cirurgia (anca 5 semanas; joelho 2 semanas).\nSCA/DAC/DAP: 2,5 mg 12/12 h com AAS 75–100 mg/dia (SCA: ou AAS + clopidogrel 75 mg/ticlopidina).\nOs comprimidos de 15 e 20 mg tomam-se com alimentos.",
  "rcm_secao": "4.2 (Xarelto 2,5 mg e 10 mg)",
  "citacao": "2,5 mg: «A dose recomendada é de 2,5 mg duas vezes ao dia.»; 10 mg: «A posologia recomendada é de 10 mg de rivaroxabano, administrados, por via oral, uma vez ao dia.»",
  "classe": "Erro clínico"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "FA não valvular; tratamento e prevenção do TEV; doença coronária/arterial periférica (2,5 mg com AAS).",
  "proposto": "FA não valvular; tratamento e prevenção de recorrência de TVP/EP; profilaxia do TEV após artroplastia eletiva da anca ou joelho; prevenção aterotrombótica após SCA com biomarcadores elevados (2,5 mg com AAS ± clopidogrel/ticlopidina) e na DAC/DAP sintomática de alto risco (2,5 mg com AAS); TEV pediátrico.",
  "rcm_secao": "4.1 (2,5 mg, 10 mg e 15/20 mg)",
  "citacao": "«prevenção de acontecimentos aterotrombóticos em doentes adultos após uma síndrome coronária aguda (SCA) com biomarcadores cardíacos elevados» ; «Prevenção do tromboembolismo venoso (TEV) em doentes adultos submetidos a artroplastia eletiva da anca ou joelho.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Hemorragia ativa; hepatopatia com coagulopatia; próteses valvulares mecânicas.",
  "proposto": "Hemorragia ativa clinicamente significativa; lesão/condição com risco significativo de hemorragia major; doença hepática com coagulopatia e risco hemorrágico (incl. cirrose Child-Pugh B e C); outros anticoagulantes (exceto transição ou HNF para manter cateter); gravidez e amamentação; 2,5 mg: SCA com AVC/AIT prévio, DAC/DAP com AVC hemorrágico/lacunar prévio ou qualquer AVC no último mês.",
  "rcm_secao": "4.3 (Contraindicações)",
  "citacao": "«Gravidez e amamentação (ver secção 4.6).» ; «O tratamento concomitante da SCA com terapêutica antiplaquetária em doentes com acidente vascular cerebral ou acidente isquémico transitório (AIT) anterior»",
  "classe": "Erro clínico"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Contraindicado em Child-Pugh B/C com coagulopatia.",
  "proposto": "Contraindicado se doença hepática com coagulopatia e risco hemorrágico relevante, incluindo cirrose Child-Pugh B e C; Child-Pugh A: sem ajuste.",
  "rcm_secao": "4.2 (Compromisso hepático) e 4.3",
  "citacao": "«Xarelto está contraindicado em doentes com doença hepática associada a coagulopatia e risco de hemorragia clinicamente relevante, incluindo doentes com cirrose com Child Pugh B e C»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "ClCr 15–49: 15 mg/dia na FA; <15: não recomendado.",
  "proposto": "ClCr 15–49: FA 15 mg/dia; TVP/EP 15 mg 12/12 h nas 3 semanas iniciais e depois considerar 15 mg/dia se o risco hemorrágico prevalecer; 10 mg e 2,5 mg sem ajuste (15–29: precaução); <15: não recomendado.",
  "rcm_secao": "4.2 (Compromisso renal, 15/20 mg)",
  "citacao": "«Em doentes com compromisso renal moderado (taxa de depuração da creatinina de 30 - 49 ml/min) ou grave (15 - 29 ml/min) ... deve considerar-se uma redução da dose de 20 mg uma vez por dia para 15 mg uma vez por dia se o risco avaliado de hemorragia do doente se sobrepõe ao risco de TVP recorrente e EP.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "Suspensão oral para TEV pediátrico.",
  "proposto": "TEV (<18 anos), após ≥5 dias de anticoagulante parentérico: 30–<50 kg: 15 mg 1×/dia; ≥50 kg: 20 mg 1×/dia (com alimentos); <30 kg: granulado para suspensão oral 1 mg/mL, dose por peso (ver RCM). Não recomendado se TFG <50 mL/min/1,73 m².",
  "rcm_secao": "4.2 (População pediátrica, 15/20 mg e granulado)",
  "citacao": "«Peso corporal entre 30 kg e 50 kg: recomenda-se uma dose de 15 mg de rivaroxabano uma vez por dia.» / «Peso corporal igual ou superior a 50 kg: ... 20 mg ... uma vez por dia.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Antídoto: andexanet alfa ou concentrado de complexo protrombínico.",
  "proposto": "Antídoto: andexanet alfa; alternativas: CCP/CCPA/fVIIa. Não recomendado: próteses valvulares (incl. TAVR recente), síndrome antifosfolipídica, azólicos sistémicos e inibidores da protease do VIH. 2,5 mg: suspender ≥12 h antes de cirurgia; evitar prasugrel/ticagrelor associados.",
  "rcm_secao": "4.4 (Doentes com válvulas protésicas; síndrome antifosfolipídica; Interação com outros medicamentos)",
  "citacao": "«O tratamento com Xarelto não é recomendado nestes doentes.» (válvulas protésicas); «A utilização de Xarelto não é recomendada em doentes a receber tratamento sistémico concomitante com antimicóticos azólicos ... ou inibidores da protease do VIH»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "ea",
  "atual": "Hemorragia, anemia.",
  "proposto": "Hemorragia (epistaxe, GI, gengival, urogenital), anemia, hematoma, náuseas, tonturas, cefaleias, prurido/exantema, elevação de transaminases; raras: SSJ/NET e DRESS.",
  "rcm_secao": "4.8 (Quadro 3)",
  "citacao": "«As reações adversas notificadas com maior frequência ... foram hemorragias ... epistaxe (4,5%) e hemorragia do trato gastrointestinal (3,8%).»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicado (excretado no leite em animais); decidir entre interromper a amamentação ou a terapêutica.",
  "rcm_secao": "4.6 (Amamentação)",
  "citacao": "«Deste modo, Xarelto é contraindicado durante a amamentação (ver secção 4.3).»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "int",
  "atual": "[[\"anticoagulante\", \"não associar anticoagulantes (exceto na transição)\", 3], [\"cyp3a4-forte\", \"↑ exposição: evitar inibidores potentes do CYP3A4 e da P-gp\", 2], [\"antiagregante, aine, isrs\", \"↑ risco hemorrágico\", 2]]",
  "proposto": "[\"indutor-forte\",\"↓ níveis (~50% com rifampicina): evitar ou vigiar sinais de trombose\",2]",
  "rcm_secao": "4.4 e 4.5 (Indutores do CYP3A4; antiplaquetários)",
  "citacao": "«a administração concomitante de indutores potentes do CYP3A4 deve ser evitada a menos que o doente seja observado atentamente»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "apres",
  "atual": "comp. 2,5, 10, 15 e 20 mg",
  "proposto": "comp. 2,5, 10, 15 e 20 mg; granulado p/ suspensão oral 1 mg/mL",
  "rcm_secao": "Rubrica 1 do RCM (Xarelto 1 mg/ml granulado para suspensão oral)",
  "citacao": "«Xarelto 1 mg/ml granulado para suspensão oral»",
  "classe": "Formato"
 },
 {
  "id": "rivaroxabano",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "RCM Xarelto (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 22-05-2018). Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho do relatório",
  "citacao": "RCM Xarelto, EMA (PDF em pt), consultado em 11-12-2026; secção 10 sem data; última renovação 22-05-2018.",
  "classe": "Formato"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Suspender 5 dias antes de cirurgia eletiva.",
  "proposto": "Suspender 7 dias antes de cirurgia eletiva se não for desejável efeito antiplaquetário. Evitar anticoagulantes orais, omeprazol/esomeprazol e outros inibidores fortes/moderados do CYP2C19. PTT e hemofilia adquirida (muito raras).",
  "rcm_secao": "4.4 (Hemorragias e perturbações hematológicas)",
  "citacao": "«o clopidogrel deverá ser interrompido 7 dias antes da cirurgia»",
  "classe": "Erro clínico"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "75 mg/dia.\nCarga: 300–600 mg.",
  "proposto": "Prevenção secundária (EAM recente, AVC isquémico, DAP): 75 mg/dia.\nSCA sem elevação de ST: carga 300 ou 600 mg (600 mg só <75 anos se ICP), depois 75 mg/dia com AAS ≤100 mg; até 12 meses.\nEAMCEST tratado clinicamente: carga 300 mg (sem carga se >75 anos), depois 75 mg/dia com AAS, ≥4 semanas.\nEAMCEST com ICP: carga 600 mg (300 mg se ICP ≤24 h após fibrinolítico), depois 75 mg/dia com AAS 75–100 mg, até 12 meses.\nAIT risco moderado-elevado/AVC minor (≤24 h): carga 300 mg, depois 75 mg/dia com AAS 75–100 mg durante 21 dias.\nFA sem possibilidade de AVK: 75 mg/dia com AAS 75–100 mg.",
  "rcm_secao": "4.2 (Posologia)",
  "citacao": "«Para doentes, tratados clinicamente, com idade superior a 75 anos o clopidogrel deve ser iniciado sem dose de carga.» ; «O uso da dose de carga de 600 mg ... não é recomendado em doentes com síndrome coronária aguda sem elevação do segmento ST e ≥75 anos» (4.4)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "SCA, pós-angioplastia, AVC isquémico, doença arterial periférica.",
  "proposto": "Prevenção secundária de acontecimentos aterotrombóticos: EAM recente (<35 dias), AVC isquémico (7 dias–6 meses), DAP; SCA sem e com elevação de ST (com AAS); AIT de risco moderado-elevado ou AVC minor (com AAS, ≤24 h); FA com fator de risco sem possibilidade de AVK e baixo risco hemorrágico (com AAS).",
  "rcm_secao": "4.1 (Indicações terapêuticas)",
  "citacao": "«Doentes adultos com enfarte de miocárdio (ocorrido num período compreendido entre alguns dias e menos de 35 dias), acidente vascular cerebral isquémico (... entre 7 dias e menos de 6 meses) ou doença arterial periférica estabelecida.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Sem ajuste posológico; experiência limitada: usar com precaução.",
  "rcm_secao": "4.2 e 4.4 (Compromisso renal)",
  "citacao": "«A experiência terapêutica em doentes com compromisso renal é limitada»; «deverá, portanto, ser utilizado com precaução»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Contraindicado na doença grave.",
  "proposto": "Contraindicado se grave; moderada (risco de diátese hemorrágica): experiência limitada, precaução.",
  "rcm_secao": "4.2, 4.3 e 4.4 (Compromisso hepático)",
  "citacao": "«Compromisso hepático grave.» (4.3); «doença hepática moderada, que podem ter diátese hemorrágica, é limitada»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "Não utilizar em crianças (<18 anos): eficácia não demonstrada.",
  "rcm_secao": "4.2 (População pediátrica)",
  "citacao": "«O clopidogrel não deve ser utilizado em crianças por motivos de eficácia»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Sem dados suficientes; usar se essencial.",
  "proposto": "Sem dados clínicos; preferível não usar.",
  "rcm_secao": "4.6 (Gravidez)",
  "citacao": "«é preferível não usar clopidogrel durante a gravidez como medida de precaução»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Não amamentar durante o tratamento (excreção no leite em animais; dados humanos desconhecidos).",
  "rcm_secao": "4.6 (Amamentação)",
  "citacao": "«Como medida de precaução, a amamentação não deve ser continuada durante o tratamento com Plavix.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "ea",
  "atual": "Hemorragia, dispepsia, exantema; PTT rara.",
  "proposto": "Hemorragia (GI, epistaxe, hematoma), dispepsia, dor abdominal, diarreia, exantema; PTT e hemofilia adquirida (muito raras); hipersensibilidade cruzada entre tienopiridinas.",
  "rcm_secao": "4.4 e 4.8 (Tabela de reações adversas)",
  "citacao": "«Foi notificada muito raramente Púrpura Trombocitopénica Trombótica (PTT)»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "int",
  "atual": "[[\"omeprazol, esomeprazol\", \"↓ ativação do clopidogrel: preferir pantoprazol\", 2], [\"anticoagulante\", \"↑ risco hemorrágico\", 2]]",
  "proposto": "[\"fluoxetina, fluvoxamina\",\"↓ ativação do clopidogrel (inibidores do CYP2C19): desencorajar\",2]; [\"repaglinida\",\"↑ níveis (inibição do CYP2C8): precaução\",2]",
  "rcm_secao": "4.4 e 4.5 (Inibidores do CYP2C19; CYP2C8)",
  "citacao": "«o uso concomitante de inibidores fortes ou moderados de CYP2C19 deve ser desencorajado» (omeprazol, esomeprazol, fluvoxamina, fluoxetina, moclobemida, voriconazol, fluconazol, ...) ; «aumentar a exposição à repaglinida»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "apres",
  "atual": "comp. 75 mg",
  "proposto": "comp. 75 e 300 mg",
  "rcm_secao": "Rubrica 1 e 4.2 (Plavix 300 mg)",
  "citacao": "«Os comprimidos de 300 mg de clopidogrel são para ser administrado como dose de carga.»",
  "classe": "Formato"
 },
 {
  "id": "clopidogrel",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "RCM Plavix (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 19-06-2008). Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho do relatório",
  "citacao": "RCM Plavix, EMA (PDF em pt), consultado em 11-12-2026; secção 10 com marcador «<DD month AAAA>» (sem data); última renovação 19-06-2008.",
  "classe": "Formato"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "FA: 150 mg 2×/dia (110 mg 2×/dia se ≥80 anos ou com verapamilo; considerar se 75–80 anos, ClCr 30–50, gastrite/esofagite ou risco hemorrágico).\nTEV: 150 mg 2×/dia após ≥5 dias de anticoagulante parentérico.",
  "proposto": "FA: 150 mg 2×/dia; 110 mg 2×/dia se ≥80 anos ou com verapamilo (considerar 110 mg se 75–80 anos, ClCr 30–50, gastrite/esofagite/refluxo ou risco hemorrágico).\nTVP/EP: 150 mg 2×/dia após ≥5 dias de anticoagulante parentérico (mesmas regras de redução).\nArtroplastia: 110 mg 1–4 h após a cirurgia, depois 220 mg 1×/dia (joelho 10 dias; anca 28–35 dias); se ClCr 30–50, verapamilo/amiodarona/quinidina ou ≥75 anos: 75 mg inicial, depois 150 mg 1×/dia.",
  "rcm_secao": "4.2 (Posologia, Pradaxa 75 mg e 110 mg; Tabela 1)",
  "citacao": "«uma única cápsula de 110 mg de dabigatrano etexilato» no dia da cirurgia, depois «220 mg ... tomados uma vez ao dia»; «10 dias» (joelho), «28-35 dias» (anca); com ClCr 30-50 ml/min, verapamilo, amiodarona, quinidina ou idade ≥75 anos: «150 mg ... uma vez ao dia»",
  "classe": "Erro clínico"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "ClCr <30; hemorragia ativa; próteses valvulares mecânicas; IH grave; inibidores potentes da gp-P (cetoconazol sistémico, ciclosporina, itraconazol, dronedarona).",
  "proposto": "ClCr <30 (adultos) ou TFGe <50 mL/min/1,73 m² (crianças); hemorragia ativa clinicamente significativa; lesão/condição com risco significativo de hemorragia major; outros anticoagulantes (exceto transição ou HNF para cateter/ablação); doença hepática com previsível impacto na sobrevivência; cetoconazol sistémico, ciclosporina, itraconazol, dronedarona, glecaprevir+pibrentasvir; próteses valvulares cardíacas que requeiram anticoagulação.",
  "rcm_secao": "4.3 (Contraindicações)",
  "citacao": "«Compromisso hepático ou doença hepática com previsível impacto na sobrevivência» ; «tratamento de associação com dose fixa de glecaprevir + pibrentasvir» ; «Próteses valvulares cardíacas que requeiram tratamento anticoagulante»",
  "classe": "Erro clínico"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "ih",
  "atual": "Contraindicado se IH com impacto na sobrevida ou transaminases >2× LSN.",
  "proposto": "Contraindicado se compromisso/doença hepática com impacto previsível na sobrevivência; ALT/AST >2× LSN: não recomendado (excluídos dos ensaios).",
  "rcm_secao": "4.3 e 4.4 (Compromisso hepático)",
  "citacao": "«não se recomenda a utilização de dabigatrano etexilato nesta população. É contraindicado no compromisso hepático ou doença hepática que possa ter qualquer impacto na sobrevivência»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "ir",
  "atual": "ClCr 30–50: 150 mg 2×/dia ou 110 mg 2×/dia se alto risco hemorrágico; <30: contraindicado.",
  "proposto": "ClCr 30–50: FA/TVP/EP 150 mg 2×/dia (110 mg 2×/dia se alto risco hemorrágico); artroplastia 150 mg 1×/dia; <30: contraindicado.",
  "rcm_secao": "4.2 (Compromisso renal; Tabela 1, Pradaxa 75 mg)",
  "citacao": "«Nos doentes com compromisso renal moderado (ClCr 30-50 ml/min), a dose recomendada ... é também de 300 mg ... para os doentes com elevado risco de hemorragia, deve ser considerada uma redução da dose ... para 220 mg»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "Formulações pediátricas para TEV (uso especializado).",
  "proposto": "TEV, 8–<18 anos, cápsulas inteiras, após ≥5 dias de anticoagulante parentérico; 12/12 h, por peso e idade: 11–<13 kg: 75 mg; 13–<21 kg: 110 mg; 21–<31 kg: 150 mg; 31–<41 kg: 185 mg; 41–<51 kg: 220 mg; 51–<61 kg: 260 mg; ≥61 kg: 300 mg (limites de idade por escalão na tabela do RCM). TFGe <50 mL/min/1,73 m²: contraindicado.",
  "rcm_secao": "4.1 e 4.2 (População pediátrica, Tabela 2/3)",
  "citacao": "«Tratamento de TEV e prevenção de TEV recorrentes em doentes pediátricos dos 8 até menos de 18 anos de idade.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "Prevenção de AVC e embolia sistémica na FA não valvular; tratamento e prevenção de recorrência de TVP/TEP; profilaxia de TEV após artroplastia da anca ou joelho.",
  "proposto": "Prevenção de AVC e embolismo sistémico na FA não valvular; tratamento da TVP/EP e prevenção da recorrência (adultos); profilaxia primária do TEV após artroplastia total da anca ou joelho; TEV em doentes pediátricos dos 8 aos <18 anos.",
  "rcm_secao": "4.1 (População pediátrica)",
  "citacao": "«Tratamento de acontecimentos tromboembólicos venosos (TEV) e prevenção de TEV recorrentes em doentes pediátricos dos 8 até menos de 18 anos de idade.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Cápsulas não devem ser abertas. Antídoto: idarucizumab. Avaliar função renal antes e pelo menos anualmente (mais se ClCr <60 ou >75 anos).",
  "proposto": "Cápsulas não devem ser abertas. Antídoto: idarucizumab (adultos). Avaliar a ClCr antes do início e pelo menos 1×/ano se compromisso renal ligeiro a moderado ou >75 anos (e sempre que suspeita de deterioração). Evitar indutores da gp-P. Pode ponderar-se IBP para reduzir hemorragia GI.",
  "rcm_secao": "4.2 (Avaliação da função renal) e 4.4 (Interação com indutores da gp-P; IBP)",
  "citacao": "«A função renal deve ser avaliada durante o tratamento ... pelo menos uma vez por ano» em «doentes com compromisso renal ligeiro a moderado e em doentes com idade superior a 75 anos»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Contraindicado.",
  "proposto": "Não utilizar, exceto se claramente necessário (dados limitados; toxicidade reprodutiva em animais).",
  "rcm_secao": "4.6 (Gravidez e amamentação)",
  "citacao": "«Pradaxa não deve ser utilizado durante a gravidez, exceto se for claramente necessário.» / «A amamentação deve ser interrompida durante o tratamento com Pradaxa.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Interromper a amamentação durante o tratamento (sem dados no recém-nascido).",
  "rcm_secao": "4.6 (Amamentação)",
  "citacao": "«A amamentação deve ser interrompida durante o tratamento com Pradaxa.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "int",
  "atual": "[[\"verapamilo\", \"↑ níveis (dose 110 mg 2×/dia)\", 2], [\"amiodarona\", \"↑ níveis\", 2], [\"indutor-forte\", \"↓ níveis (evitar)\", 3], [\"antiagregante\", \"↑ risco hemorrágico\", 2], [\"aine\", \"↑ risco hemorrágico\", 2], [\"isrs\", \"↑ risco hemorrágico\", 2]]",
  "proposto": "[\"cetoconazol, itraconazol, ciclosporina, dronedarona\",\"contraindicado (inibidores fortes da gp-P)\",3]; [\"quinidina\",\"↑ níveis (sem ajuste de dose)\",2]; [\"ticagrelor\",\"↑ níveis; dar ticagrelor de carga 2 h após dabigatrano\",2]",
  "rcm_secao": "4.3 e 4.5 (Tabela 8)",
  "citacao": "«Utilização concomitante contraindicada»: cetoconazol, dronedarona, itraconazol, ciclosporina, glecaprevir + pibrentasvir; ticagrelor: «AUC e Cmax do dabigatrano foram aumentadas em 1,73 vezes e 1,95 vezes»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/pradaxa-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "dabigatrano",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Pradaxa (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 08-01-2018). Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho do relatório",
  "citacao": "RCM Pradaxa, EMA (PDF em pt), consultado em 11-12-2026; secção 10 sem data; última renovação 08-01-2018.",
  "classe": "Formato"
 },
 {
  "id": "edoxabano",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Na FA, eficácia reduzida com ClCr >95 mL/min (usar só após avaliação). Antídoto específico: andexanet alfa (aprovado para inibidores do Xa, conforme RCM) ou concentrado de complexo protrombínico.",
  "proposto": "Sem antídoto específico (o RCM não refere andexanet alfa). Hemorragia com risco de vida não controlada: CCP de 4 fatores 50 UI/kg; considerar fVIIa (experiência limitada); carvão ativado se sobredosagem recente. Não dialisável. Função renal (ClCr) antes do início; eficácia reduzida na FA com ClCr elevada (usar só após avaliação individual).",
  "rcm_secao": "4.4 (Risco hemorrágico) e 4.9 (Sobredosagem)",
  "citacao": "«Não está disponível um agente de reversão anticoagulante específico para o edoxabano» (4.4); «Não está disponível um antídoto específico que antagonize o efeito farmacodinâmico do edoxabano.» (4.9)",
  "classe": "Erro clínico"
 },
 {
  "id": "edoxabano",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Hemorragia ativa; doença hepática com coagulopatia; HTA grave não controlada; próteses valvulares mecânicas; gravidez e aleitamento.",
  "proposto": "Hemorragia ativa clinicamente significativa; doença hepática com coagulopatia e risco hemorrágico; lesão/condição com risco significativo de hemorragia major; hipertensão grave não controlada; outros anticoagulantes (exceto transição ou HNF para cateter); gravidez e amamentação.",
  "rcm_secao": "4.3 (Contraindicações) e 4.4 (Válvulas cardíacas prostéticas)",
  "citacao": "4.3: «Lesão ou afeção que se considere como estando associada a um risco significativo de hemorragia major.»; 4.4: «a utilização de edoxabano nestes doentes não é recomendada» (válvulas mecânicas)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "edoxabano",
  "ficheiro": "edicao/g04.json",
  "campo": "int",
  "atual": "[[\"ciclosporina\", \"↑ níveis (30 mg/dia)\", 2], [\"indutor-forte\", \"↓ níveis (evitar)\", 2], [\"antiagregante\", \"↑ risco hemorrágico\", 2], [\"aine\", \"↑ risco hemorrágico\", 2], [\"isrs\", \"↑ risco hemorrágico\", 2]]",
  "proposto": "[\"indutor-forte\",\"↓ níveis: usar com precaução\",2]",
  "rcm_secao": "4.5 (Indutores da gp-P)",
  "citacao": "«O edoxabano deve ser utilizado com precaução quando coadministrado com indutores da gp-P.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "edoxabano",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "Não estabelecido.",
  "proposto": "Não recomendado (<18 anos; eficácia não estabelecida no TEV).",
  "rcm_secao": "4.2 (População pediátrica)",
  "citacao": "«O edoxabano não é recomendado para utilização em crianças e adolescentes desde o nascimento até aos 18 anos de idade, com acontecimento de TEV ... dado que a eficácia não foi estabelecida.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "edoxabano",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicado (excretado no leite em animais); decidir entre interromper a amamentação ou a terapêutica.",
  "rcm_secao": "4.6 (Amamentação)",
  "citacao": "«Deste modo, Lixiana é contraindicado durante a amamentação (ver secção 4.3).»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "edoxabano",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/lixiana-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "edoxabano",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Lixiana (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 24-02-2020). Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho do relatório",
  "citacao": "RCM Lixiana, EMA (PDF em pt), consultado em 11-12-2026; secção 10 sem data; última renovação 24-02-2020.",
  "classe": "Formato"
 },
 {
  "id": "prasugrel",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "Carga 60 mg, depois 10 mg 1×/dia (5 mg se <60 kg ou ≥75 anos) durante até 12 meses.",
  "proposto": "Carga 60 mg, depois 10 mg 1×/dia com AAS 75–325 mg/dia; 5 mg 1×/dia se <60 kg ou ≥75 anos (se usado). EAMSEST com angiografia ≤48 h: carga só na altura da ICP. Duração recomendada: 12 meses.",
  "rcm_secao": "4.2 (Posologia)",
  "citacao": "«Em doentes com AI/ EAMSEST, aos quais é efetuada uma angiografia coronária nas 48 horas após o internamento, a dose de carga só deverá ser administrada na altura da ICP» ; «Os doentes que tomam Efient devem tomar também AAS diariamente (75 mg a 325 mg por dia).»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "prasugrel",
  "ficheiro": "edicao/g04.json",
  "campo": "ih",
  "atual": "Contraindicado em IH grave.",
  "proposto": "Child-Pugh A/B: sem ajuste (experiência limitada, precaução na moderada); Child-Pugh C: contraindicado.",
  "rcm_secao": "4.2 e 4.3 (Afeção hepática)",
  "citacao": "«Não é necessário um ajuste da dose em doentes com afeção hepática ligeira a moderada (classe A e B de Child Pugh)... Efient está contraindicado em doentes com afeção hepática grave (Child Pugh classe C).»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "prasugrel",
  "ficheiro": "edicao/g04.json",
  "campo": "ir",
  "atual": "Sem ajuste; experiência limitada em IR terminal.",
  "proposto": "Sem ajuste, incluindo doença renal terminal; experiência limitada: precaução (risco hemorrágico).",
  "rcm_secao": "4.2 (Compromisso renal) e 4.4",
  "citacao": "«Não é necessário um ajuste da dose em doentes com compromisso renal, incluindo doentes com doença renal em fase terminal ... A experiência terapêutica ... é limitada»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "prasugrel",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "Não recomendado.",
  "proposto": "Segurança e eficácia não estabelecidas (<18 anos).",
  "rcm_secao": "4.2 (População pediátrica)",
  "citacao": "«A segurança e eficácia de Efient em crianças com idade inferior a 18 anos não foram estabelecidas.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "prasugrel",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não recomendado durante a amamentação (excreção no leite em animais).",
  "rcm_secao": "4.6 (Amamentação)",
  "citacao": "«Não é recomendada a utilização de prasugrel durante a amamentação.»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "prasugrel",
  "ficheiro": "edicao/g04.json",
  "campo": "int",
  "atual": "[[\"anticoagulante\", \"↑ risco hemorrágico\", 3], [\"aine\", \"↑ risco hemorrágico\", 2]]",
  "proposto": "[\"morfina, opioides\",\"atraso/↓ absorção e eficácia: considerar inibidor P2Y12 parentérico\",2]; [\"varfarina\",\"↑ risco hemorrágico: precaução\",2]",
  "rcm_secao": "4.4 e 4.5 (Morfina e outros opioides; varfarina)",
  "citacao": "«os dados indicam a possibilidade de uma redução da eficácia de prasugrel em doentes coadministrados com prasugrel e morfina»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "prasugrel",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/efient-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "prasugrel",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Efient (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 13-11-2013). Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho do relatório",
  "citacao": "RCM Efient, EMA (PDF em pt), consultado em 11-12-2026; secção 10 com marcador «{MM/AAAA}» (sem data); última renovação 13-11-2013.",
  "classe": "Formato"
 },
 {
  "id": "ticagrelor",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "AAS associado não deve exceder 100 mg/dia (reduz eficácia). Suspender 5 dias antes de cirurgia. Precaução em asma/DPOC e bradicardia.",
  "proposto": "AAS associado: 75–150 mg/dia (não >300 mg). Suspender 5 dias antes de cirurgia eletiva. Precaução em asma/DPOC, bradicardia/bloqueio AV, hiperuricemia/gota, hepática moderada. Monitorizar a creatinina 1 mês após o início na SCA.",
  "rcm_secao": "4.2 (Posologia) e 4.4 (Outros)",
  "citacao": "«uma dose diária de manutenção baixa de AAS de 75-150 mg» ; «não é recomendada a administração concomitante de ticagrelor com a dose de manutenção elevada (> 300 mg) de AAS»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ticagrelor",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "SCA: carga 180 mg, depois 90 mg 2×/dia durante 12 meses (com AAS 75–100 mg).\nPós-EAM >1 ano: 60 mg 2×/dia.",
  "proposto": "SCA: carga 180 mg, depois 90 mg 2×/dia durante 12 meses, com AAS 75–150 mg/dia (após ICP com risco hemorrágico elevado pode considerar-se parar o AAS aos 3 meses e manter ticagrelor em monoterapia 9 meses).\nEAM há ≥1 ano e risco aterotrombótico elevado: 60 mg 2×/dia com AAS; pode iniciar-se até 2 anos após o EAM.",
  "rcm_secao": "4.2 (Posologia)",
  "citacao": "«A descontinuação de AAS pode ser considerada após 3 meses em doentes com SCA que foram submetidos a um procedimento de intervenção coronária percutânea (ICP) e que apresentem um risco acrescido de hemorragia.» ; «O tratamento também pode ser iniciado até 2 anos desde o EM»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ticagrelor",
  "ficheiro": "edicao/g04.json",
  "campo": "ir",
  "atual": "Sem ajuste; não recomendado em diálise.",
  "proposto": "Sem ajuste posológico (incl. hemodiálise; ticagrelor não é dialisável). Monitorizar a creatinina (pode aumentar) 1 mês após o início na SCA, sobretudo ≥75 anos, ClCr reduzida ou com ARA.",
  "rcm_secao": "4.2 (Compromisso renal) e 5.2",
  "citacao": "«Não é necessário qualquer ajuste da dose em doentes com compromisso renal» ; (5.2) «ticagrelor não é dialisável»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ticagrelor",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado no leite em animais; decidir entre interromper a amamentação ou a terapêutica.",
  "rcm_secao": "4.6 (Amamentação)",
  "citacao": "«Deve ser tomada uma decisão sobre a descontinuação da amamentação ou descontinuação/abstenção da terapêutica com ticagrelor»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ticagrelor",
  "ficheiro": "edicao/g04.json",
  "campo": "int",
  "atual": "[[\"cyp3a4-forte\", \"↑ níveis (contraindicado)\", 3], [\"indutor-forte\", \"↓ eficácia\", 2], [\"sinvastatina\", \"↑ níveis (máx. 40 mg)\", 2], [\"digoxina\", \"↑ níveis de digoxina\", 1], [\"anticoagulante\", \"↑ risco hemorrágico\", 3], [\"aine\", \"↑ risco hemorrágico\", 2]]",
  "proposto": "[\"rosuvastatina\",\"↑ níveis (BCRP): risco de miopatia; ponderar benefício\",2]; [\"morfina, opioides\",\"↓ exposição ao ticagrelor\",1]; [\"isrs\",\"↑ risco hemorrágico: precaução\",2]",
  "rcm_secao": "4.5 (Rosuvastatina; opioides; ISRS)",
  "citacao": "«ticagrelor aumenta a Cmax de rosuvastatina em aproximadamente 2,5 vezes e a AUC em aproximadamente 2,4 vezes, o que pode resultar num risco aumentado de miopatia»",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ticagrelor",
  "ficheiro": "edicao/g04.json",
  "campo": "apres",
  "atual": "comp. 60, 90 mg",
  "proposto": "comp. 60, 90 mg; comp. orodispersíveis 90 mg",
  "rcm_secao": "Rubrica 1 do RCM (Brilique 90 mg comprimidos orodispersíveis)",
  "citacao": "«Brilique 90 mg comprimidos orodispersíveis»",
  "classe": "Formato"
 },
 {
  "id": "ticagrelor",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/brilique-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "ticagrelor",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Brilique (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 17-07-2015). Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho do relatório",
  "citacao": "RCM Brilique, EMA (PDF em pt), consultado em 11-12-2026; secção 10 sem data; última renovação 17-07-2015.",
  "classe": "Formato"
 }
]
```
## Aplicação no PR

- Aplicadas às fichas as 62 propostas com citação do RCM, exceto as de `int`.
- As 7 propostas de `int` (interações estruturadas) **não foram aplicadas**: ficam para a Fase 3 (modelo de interações), para não colidir com esse trabalho. O texto livre `intx` não foi alterado.
- Todas as fichas continuam **não validadas** até revisão do RG; o campo `fonte` diz qual o RCM usado e a data de consulta.
