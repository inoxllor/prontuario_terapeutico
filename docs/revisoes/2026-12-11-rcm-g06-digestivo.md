# Revisão contra RCM/ficha técnica: grupo 6 (Aparelho digestivo)

Data da revisão: 11-12-2026. Âmbito: 25 fichas (23 em `edicao/g06.json`; pantoprazol e metoclopramida em `index.html`). Revisão automatizada; não substitui validação por revisor clínico. Nenhum ficheiro de fichas foi alterado.

## Fontes

Fonte única: CIMA (AEMPS, Espanha), API `/cima/rest/...`, texto das secções 4.1–4.6 e 4.8 da ficha técnica, consultado em 11-12-2026 (os centralizados da EMA de pantoprazol/esomeprazol são de venda livre e não foram usados). As fichas técnicas espanholas podem diferir dos RCM portugueses (indicações, doses, idade mínima): todas as propostas exigem confirmação no RCM português antes de aplicar. Em Espanha não há sucralfato comercializado; Entocort foi substituído por Entocord (mesmo produto) e a mesalazina MMX/Cortiment não tem FT no CIMA. Algumas secções (4.4, 4.5, 4.8) foram lidas só em parte, o que está indicado por ficha.

| Ficha | Medicamento CIMA (nreg), data da FT |
|---|---|
| pantoprazol | Pantecta 40 mg (61001) e 20 mg (62580), 12-09-2023; Pantoprazol Normon 40 mg inj. (69698), 28-12-2022 |
| metoclopramida | Primperan comp. (41446) e inj. (40256), 25-06-2026 |
| omeprazol | Losec 20 mg (58377), 09-06-2026; Omeprazol Normon 40 mg perfusão (67270), 14-09-2026 |
| esomeprazol | Nexium Mups 40 mg (63437), 17-09-2025; Nexium IV (66038), 19-08-2025; Nexium granulado (69980), só 4.2 |
| lansoprazol | Opiren 30 mg (59785), 27-08-2025 |
| famotidina | Famotidina Normon 40 mg (66094), 08-09-2023 |
| sucralfato | sem fonte |
| misoprostol | Cytotec 200 µg (58403), 21-02-2024; Angusta 25 µg (85394), 14-02-2022 |
| alginato-bicarbonato | Gaviscon sobres menta (74728), 17-11-2025 |
| domperidona | Motilium 10 mg (55410), 23-09-2025 |
| lactulose | Duphalac (46197), 06-03-2025 |
| macrogol | Movicol (61494), 17-07-2023; Casenlax 10 g (73081), 28-09-2026 |
| bisacodilo | Dulcolax comp. (28410) e sup. 10 mg (28411), 21-01-2026 |
| plantago-ovata | Plantaben 3,5 g (56342), 06-03-2025 |
| loperamida | Fortasec 2 mg cáps. (56523), 18-05-2026 |
| racecadotril | Tiorfan 100 mg (63286) e Tiorfan Niños 30 mg (64809), 07-05-2025 |
| butilescopolamina | Buscapina 10 mg (18221), 17-11-2026; Buscopresc 20 mg inj. (18220), 27-03-2026 |
| mebeverina | Duspatalin 135 mg (53900), 23-07-2024 |
| brometo-de-otilonio | Otilonio Qualigen 40 mg (79382), 08-06-2023 |
| messalazina | Pentasa 1 g comp. LP (77022), 05-08-2026; Pentasa 1 g granulado (62670), 04-08-2026 |
| sulfassalazina | Salazopyrina 500 mg (39681), 16-12-2022 (secção 4.6 ausente no CIMA) |
| budesonida-oral | Entocord 3 mg (61728), 28-09-2023; Intestifalk Uno 9 mg (75467), 18-01-2022 |
| acido-ursodesoxicolico | Adisocol 500 mg (89784), 25-11-2025; Ursobilane 300 mg (65732), 11-03-2026 |
| pancreatina | Kreon 35 000 U (83862), 01-09-2026 |
| saccharomyces-boulardii | Ultra-Levura 250 mg cáps. (78272), 24-01-2025 |

URL das fichas: `https://cima.aemps.es/cima/dochtml/ft/<nreg>/FT_<nreg>.html`.

Convenção: as propostas em pt-PT estão no bloco JSON final (um registo por id e campo). Os campos `ea` e `prec` propostos são resumos; `int` não é alterado (lacunas apenas relatadas). A classe 'A confirmar' significa que a ficha técnica consultada é de outra formulação ou não permite concluir.

## pantoprazol

Fontes: Pantecta 40 mg (nreg 61001) e Pantecta 20 mg (62580), ambos de 12-09-2023; Pantoprazol Normon 40 mg pó p/ sol. inj. (69698), de 28-12-2022. Comprimidos 20 mg/40 mg e pó para solução injetável (secções 4.1–4.6, 4.8).
- Conforme: ir ("Sem ajuste": «No es necesario el ajuste de dosis en pacientes con deterioro de la función renal»; nota: não usar terapêutica combinada anti-H. pylori na IR); ih (máx. 20 mg/dia em IH grave); posologia base 20–40 mg/dia; H. pylori 2×/dia; ZES.
- Desatualizado/incompleto: ind (falta esofagite, ZES, adolescentes; HDA não consta do RCM), pos, ped (vazio), ci (RCM só hipersensibilidade; nelfinavir mantém-se com sinalização), prec, intx (campo ausente), ea, gr (a ficha diz «Pode ser usado»; o RCM não recomenda por precaução), al (ausente).
- Lacuna em `int`: sem alvo para varfarina (INR), azóis (itraconazol/cetoconazol), atazanavir/erlotinib (a ficha só tem levotiroxina e metotrexato; a levotiroxina não consta de 4.5 desta FT).

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ped (Desatualizado/incompleto); ci (Desatualizado/incompleto); prec (Desatualizado/incompleto); intx (Desatualizado/incompleto); ea (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto).

## metoclopramida

Fontes: Primperan 10 mg comprimidos (nreg 41446) e Primperan 10 mg/2 ml solução injetável (40256), ambos de 25-06-2026.
- Conforme: ir (ClCr 15–60: −50%; <15: −75%: «Aclaramiento de creatinina 15-60 ml/min), la dosis se debe reducir un 50%»); ih (IH grave −50%); dose adulta, máx. 30 mg/dia ou 0,5 mg/kg, 5 dias; contraindicação <1 ano; IV ≥3 min.
- Erro clínico: ci omite epilepsia (CI absoluta no RCM).
- Desatualizado/incompleto: ci (agonistas dopaminérgicos, metemoglobinemia), ind (NVIR; pediatria só NVIQ; falta NVPO IV), pos (intervalo 6 h, 48 h pós-op.), ped (máx. 0,5 mg/kg/24 h, tabela), prec, ea, gr, al (ausente).
- Lacuna em `int`: faltam depressores do SNC/álcool, anticolinérgicos/opioides (antagonismo), digoxina e ciclosporina (alteração da biodisponibilidade) e fármacos que prolongam o QT; os agonistas dopaminérgicos (CI) só aparecem como 'levodopa'.

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ped (Desatualizado/incompleto); ci (Erro clínico); prec (Desatualizado/incompleto); ea (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto).

## omeprazol

Fontes: Losec 20 mg cápsulas (nreg 58377), de 09-06-2026; Omeprazol Normon 40 mg pó p/ perfusão (67270), de 14-09-2026. Secção 4.8 lida só em parte (tabela truncada).
- Conforme: ir ("Sem ajuste"); gr ("Utilizável": «Se puede utilizar omeprazol durante el embarazo»); interação com clopidogrel (desaconselhada) e nelfinavir.
- Desatualizado/incompleto: ind («dispepsia» e HDA não constam), ci (atazanavir está como CI na ficha mas o RCM só 'não recomenda'; falta hipersensibilidade), pos (H. pylori 1 semana, não 10–14 dias; ZES 60 mg inicial; IV 40 mg/dia), ih, ped (limites por peso), al (ausente), ea.
- A confirmar no RCM: prec e intx (já cobrem hipomagnesemia, B12, CYP2C19; confirmar 4.5 para digoxina, tacrolímus, cilostazol, voriconazol e erva-de-São-João, não lidos na íntegra).
- Lacuna em `int`: sem nelfinavir/atazanavir, nem diazepam/fenitoína (referidos em intx).

Propostas: ind (Desatualizado/incompleto); ci (Desatualizado/incompleto); pos (Desatualizado/incompleto); ih (Desatualizado/incompleto); ped (Desatualizado/incompleto); al (Desatualizado/incompleto); ea (Desatualizado/incompleto).

## esomeprazol

Fontes: Nexium Mups 40 mg comprimidos (nreg 63437), de 17-09-2025; Nexium 40 mg pó p/ sol. inj. e perfusão (66038), de 19-08-2025; Nexium 10 mg granulado (69980) só para pediatria 1–11 anos (consultado em 11-12-2026).
- Conforme: ih (máx. 20 mg/dia em IH grave: «no se debe exceder de una dosis máxima de 20 mg»); nelfinavir (CI); dose IV pós-endoscopia 80 mg + 8 mg/h 72 h; H. pylori 7 dias; `int` presente (clopidogrel, itraconazol, metotrexato).
- Desatualizado/incompleto: ind, ea, prec e intx dizem «Como omeprazol» (referência cruzada; reescrever de forma autónoma; ind/ea/prec marcados Formato), pos (falta ZES 40 mg 2×/dia, IV 20–40 mg, continuação 40 mg/dia 4 sem.), ped, gr, al (RCM: não utilizar), ir (precaução na IR grave).
- A confirmar no RCM: intx (4.5 não lida em detalhe; confirmar citalopram/diazepam/clopidogrel/cilostazol/voriconazol).
- Lacuna em `int`: falta nelfinavir (CI) e atazanavir.

Propostas: ind (Formato); pos (Desatualizado/incompleto); ea (Formato); prec (Formato); ci (Desatualizado/incompleto); ir (Desatualizado/incompleto); ped (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto).

## lansoprazol

Fontes: Opiren 30 mg cápsulas (nreg 59785), de 27-08-2025. 4.4, 4.5 e 4.8 lidas parcialmente.
- Conforme: ir (sem ajuste); ih («reducción del 50% de la dosis diaria» em IH moderada/grave).
- Desatualizado/incompleto: ind (falta ZES), pos (H. pylori 7 dias; ZES 60 mg), ci (atazanavir: 4.5 diz «no debe administrarse»; 4.3 só hipersensibilidade; falta nelfinavir), ped (ficha «Uso especializado»; RCM: não recomendado), gr («Utilizável» vs RCM «preferible evitar»), al (ausente), intx.
- A confirmar no RCM: ea («Como os outros IBP» é referência cruzada; reescrever segundo 4.8) e prec.
- Lacuna em `int`: ficha sem lista `int` (pares óbvios: atazanavir/nelfinavir, itraconazol/cetoconazol, digoxina, metotrexato).

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ci (Desatualizado/incompleto); ped (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto); intx (Desatualizado/incompleto).

## famotidina

Fontes: Famotidina Normon 40 mg comprimidos revestidos (nreg 66094), de 08-09-2023 (a de 20 mg tem o mesmo texto).
- Conforme: ir («aclaramiento de creatinina < 50 ml/min ... reduciéndola a la mitad o incrementando el intervalo de dosificación a 36-48 h»; formato 'ClCr <50' aceitável); ci (hipersensibilidade a antagonistas H2); dose de úlcera 40 mg à noite e manutenção 20 mg.
- Desatualizado/incompleto: ind («dispepsia» não consta; falta ZES/esofagite), pos, gr («Utilizável» vs RCM «no se recomienda en el embarazo»), al (ausente).
- A confirmar: ped, ea; ih («Sem ajuste»: não lida a secção 4.2/5.2 sobre IH).
- Lacuna em `int`: ficha sem lista `int`.

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ped (A confirmar); gr (Desatualizado/incompleto); al (Desatualizado/incompleto); ea (A confirmar).

## sucralfato

Sem fonte: o CIMA (AEMPS) não tem sucralfato comercializado (pesquisas por princípio ativo e por nome sem resultados) e não existe produto centralizado na EMA. Ficha não validada; nenhuma correção proposta.
- Campos genéricos a anotar: `ped` («Uso especializado»); `fonte` genérica; sem `al`; sem `rcm`.

## misoprostol

Fontes: Cytotec 200 µg comprimidos (nreg 58403), de 21-02-2024; Angusta 25 µg comprimidos (85394), de 14-02-2022.
- Conforme: ea (diarreia, dor abdominal; hemorragia uterina e contrações); gr (contraindicado; texto menciona só 'fora das indicações obstétricas', ver prec); intx (antiácidos com magnésio); posologia de prevenção de úlcera por AINE.
- Desatualizado/incompleto: ind, pos, ci (hipersensibilidade; planeamento de gravidez; CI do Angusta), ir («Sem ajuste habitual» vs RCM: pode ser necessário ajuste; Angusta CI TFG <15), ped («Não aplicável»), al (ausente), prec.
- A confirmar no RCM: ih (Angusta: considerar dose inferior/intervalo maior na IH; a ficha diz «Sem ajuste habitual»); «interrupção médica da gravidez» não consta de nenhum dos RCM lidos (no CIMA: Misoone 400 µg, não consultado).
- Lacuna em `int`: ficha sem lista `int` (ocitocina/oxitócicos: CI com Angusta; confirmar).

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ci (Desatualizado/incompleto); ir (Desatualizado/incompleto); ped (Desatualizado/incompleto); al (Desatualizado/incompleto); prec (Desatualizado/incompleto).

## alginato-bicarbonato

Fontes: Gaviscon suspensão oral em saquetas sabor menta (nreg 74728; alginato de sódio + carbonato de cálcio + hidrogenocarbonato de sódio), de 17-11-2025. Formulação (saquetas) apenas parcialmente coincidente com a ficha (susp., comprimidos mastigáveis, saquetas); composição dos produtos portugueses a confirmar.
- Conforme: gr (utilizável: «Gaviscon puede ser utilizado durante el embarazo»); intx (intervalo de 2 h com quinolonas, tetraciclinas, levotiroxina, ferro, digoxina, etc. «dejar un intervalo de dos horas»); ind (pirose/refluxo; RCM: adultos e adolescentes ≥12 anos).
- Desatualizado/incompleto: ci (ficha só «Hipersensibilidade»), ped (ficha dá 5–10 mL aos 6–12 anos; RCM não utilizar <12 anos), prec, ir, al (ausente).
- A confirmar: pos (a ficha aceita 2–4 comprimidos e 10–20 mL; o RCM lido é de saquetas), ih («Precaução em ascite»: RCM diz «No se requiere modificación de dosis» na IH), ea (não lida). 
- Nota: a ficha tem 'Alginato de sódio + bicarbonato de sódio' mas a intx refere carbonato de cálcio; o produto lido tem os três componentes.
- Lacuna em `int`: ficha sem lista `int`.

Propostas: ci (Desatualizado/incompleto); ped (Desatualizado/incompleto); pos (A confirmar); prec (Desatualizado/incompleto); ir (Desatualizado/incompleto); al (Desatualizado/incompleto).

## domperidona

Fontes: Motilium 10 mg comprimidos (nreg 55410), de 23-09-2025. 4.5 e 4.8 não lidos em detalhe.
- Conforme: ind (adultos e adolescentes ≥12 anos e ≥35 kg); pos (10 mg até 3×/dia, máx. 30 mg/dia; duração normalmente ≤1 semana); ir («reducir la frecuencia ... a una o dos veces al día»); ih (CI em IH moderada/grave).
- Erro clínico: ped dá 0,25 mg/kg 3×/dia a <35 kg; o RCM diz que não deve ser usada <35 kg por falta de eficácia.
- Desatualizado/incompleto: ci (feocromocitoma em falta), gr, al (ausente).
- A confirmar no RCM: ea (idade >60 anos e dose >30 mg/dia: consta de 4.4/4.8?).
- Lacuna em `int`: ficha sem lista `int` (inibidores potentes do CYP3A4 e fármacos QT são contraindicados).

Propostas: ped (Erro clínico); ci (Desatualizado/incompleto); al (Desatualizado/incompleto); gr (Desatualizado/incompleto).

## lactulose

Fontes: Duphalac 667 mg/ml solução oral (nreg 46197) e Duphalac 10 g saquetas (60189 mesmo texto), de 06-03-2025.
- Conforme: gr (utilizável: «La lactulosa puede utilizarse durante el embarazo»); ea (flatulência, cólicas, diarreia, desequilíbrio eletrolítico); ir/ih («Sem ajuste»: não referidos em 4.2 do excerto lido, a confirmar).
- Erro clínico: pos da encefalopatia (20–30 mL 2–4×/dia ≈ 13–20 g/dia por toma, ~metade da dose do RCM: 20–30 g = 30–45 mL 3–4×/dia).
- Desatualizado/incompleto: ind (falta amolecimento das fezes em patologia anorretal), ped (completar; encefalopatia sem dados), ci (acrescentar hipersensibilidade/sulfitos e risco de perfuração), al (ausente), prec (hipocaliemia e hipernatremia em tratamento prolongado/doses altas: acrescentar).
- A confirmar: intx (4.5 não lida; a afirmação sobre messalazina não consta do texto consultado).

Propostas: ind (Desatualizado/incompleto); pos (Erro clínico); ped (Desatualizado/incompleto); ci (Desatualizado/incompleto); al (Desatualizado/incompleto).

## macrogol

Fontes: Movicol (macrogol 3350 + eletrólitos) saquetas (nreg 61494), de 17-07-2023; Casenlax 10 g (macrogol 4000) pó p/ sol. oral em saqueta (73081), de 28-09-2026.
- Conforme: ir («No se necesita cambio de dosificación» em Movicol; para preparações intestinais a ficha mantém precaução); gr (utilizável: «Movicol se puede utilizar durante el embarazo»); ea (distensão, dor, náuseas, diarreia).
- Desatualizado/incompleto: ind, pos (Movicol 1–3 saquetas; fecaloma com 6 h), ci (Casenlax acrescenta dor abdominal indeterminada), al (ausente).
- A confirmar: ped (Forlax 4 g/Movicol Pediátrico não lidos); ih (sem referência nos RCM lidos); intx (Movicol: não tomar outros medicamentos orais desde 1 h antes até 1 h depois; antiepiléticos).
- A ficha mistura macrogol 3350+eletrólitos (Movicol) e macrogol 4000 (Forlax/Casenlax), com RCM distintos; as doses não são intermutáveis.
- Lacuna em `int`: ficha sem lista `int`.

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ped (A confirmar); ci (Desatualizado/incompleto); al (Desatualizado/incompleto).

## bisacodilo

Fontes: Dulcolax bisacodilo 5 mg comprimidos gastrorresistentes (nreg 28410) e 10 mg supositórios (28411), ambos de 21-01-2026.
- Conforme: ir/ih (sem referência no RCM lido; manter 'Sem ajuste' como A confirmar); ea e prec (não tomar com leite/antiácidos; uso curto: RCM 4.4 «no debe tomarse de forma continuada»).
- Desatualizado/incompleto: ind, ci (ficha só lista 4; faltam hemorragia digestiva, apendicite, perfuração, hidroeletrolíticas), pos, ped (ficha: «4–10 anos: 5 mg»; RCM: 2–10 anos 5 mg; <2 anos CI), gr, al (ausente).
- A confirmar: intx (4.5 não lida: diuréticos/corticoides e hipocaliemia).
- Lacuna em `int`: ficha sem lista `int`.

Propostas: ind (Desatualizado/incompleto); ci (Desatualizado/incompleto); pos (Desatualizado/incompleto); ped (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto).

## plantago-ovata

Fontes: Plantaben 3,5 g pó efervescente (ispágula; nreg 56342), de 06-03-2025.
- Conforme: ir/ih («No hay recomendaciones especiales»); gr (laxante de 1.ª linha na gravidez coerente com «debería utilizarse antes que otros laxantes»; alterado só para texto fiel ao RCM); ea (flatulência, distensão, obstrução).
- Desatualizado/incompleto: ind (SII e diarreia ligeira não constam do RCM), ped («metade da dose» vs 3–8 g/dia; <6 anos não recomendado), ci (ficha omite 8 situações), intx (loperamida: não associar).
- A confirmar: pos (a ficha diz 1 saqueta 1–3×/dia; o RCM adultos 2–3×/dia); al (RCM: sem efeitos esperados, pode ser utilizado).
- Lacuna em `int`: ficha sem lista `int` (digoxina, lítio, loperamida).

Propostas: ind (Desatualizado/incompleto); pos (A confirmar); ped (Desatualizado/incompleto); ci (Desatualizado/incompleto); intx (Desatualizado/incompleto); gr (Formato).

## loperamida

Fontes: Fortasec 2 mg cápsulas duras (nreg 56523), de 18-05-2026. A ficha cobre também comprimidos orodispersíveis (não lidos).
- Conforme: dose inicial 4 mg e 2 mg após cada dejeção, máx. 16 mg/dia; ir («No se requiere un reajuste de dosis»); QT/torsade em sobredosagem; CI de disenteria/colite ulcerosa/colite pseudomembranosa.
- Desatualizado/incompleto: ind (RCM: só diarreia aguda), pos (limite por peso em >12 anos; duração máx. 2 dias), ih (ficha só 'Precaução'), gr («Evitar no 1.º trimestre» vs RCM não recomendada durante toda a gravidez), al (ausente), prec.
- A confirmar no RCM português: ci/ped. A ficha diz <2 anos contraindicada e <12 anos 'sem orientação médica'; o RCM espanhol de cápsulas contraindica <12 anos. Os RCM portugueses de outras formulações (orodispersível, solução) podem diferir.
- Lacuna em `int`: ficha sem lista `int` (inibidores da gp-P/CYP3A4: ritonavir, itraconazol, quinidina, gemfibrozil: 4.5 não lida).

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ci (A confirmar); ped (A confirmar); ih (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto); prec (Desatualizado/incompleto).

## racecadotril

Fontes: Tiorfan 100 mg cápsulas (nreg 63286, adultos) e Tiorfan Niños 30 mg granulado (64809, crianças ≥13 kg), ambos de 07-05-2025; Tiorfan lactantes 10 mg (64816) não lido.
- Conforme: ci (hipersensibilidade); ea/prec (reações cutâneas e angioedema, IECA); intx (IECA ↑ angioedema: RCM 4.4 refere também ARA II, mTORi, gliptinas); ir/ih («precaução»: «Se recomienda precaución en pacientes con insuficiencia hepática o renal»).
- Desatualizado/incompleto: ind, pos (duração máx. 7 dias), ped (13–27 kg/ >27 kg), gr («Não recomendado»: o RCM diz «no debe administrarse»), al (ausente).
- A confirmar: ped <13 kg (saquetas 10 mg) e ind em lactentes >3 meses (a ficha diz 'adultos e crianças >3 meses'; o RCM de adultos só adultos).
- Lacuna em `int`: ficha sem lista `int` (ARA II, gliptinas, mTORi: angioedema).

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ped (Desatualizado/incompleto); al (Desatualizado/incompleto); gr (Desatualizado/incompleto).

## butilescopolamina

Fontes: Buscapina 10 mg comprimidos revestidos (nreg 18221), de 17-11-2026; Buscopresc 20 mg solução injetável (18220), de 27-03-2026. 4.5 e 4.8 não lidos.
- Conforme: ir/ih («No se requiere ajuste de la dosis»); doses orais e IV; precaução com IV (ficha); ea anticolinérgicos.
- Erro clínico: ci não refere a contraindicação da via IM com anticoagulantes nem hipertrofia prostática/estenoses/estenose pilórica/taquicardia.
- A confirmar: pos paliativo (acima do máx. 100 mg/dia do RCM); ped oral «≥6 anos: 10 mg 3×/dia»; ea e intx (4.5 não lida).
- Desatualizado/incompleto: ind, ped, gr («Usar só se necessário» vs «no se recomienda»), al (ausente).
- Lacuna em `int`: ficha sem lista `int` (anticolinérgicos/antidepressivos tricíclicos; antagonismo com metoclopramida; confirmar em 4.5).

Propostas: ind (Desatualizado/incompleto); ci (Erro clínico); pos (A confirmar); ped (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto).

## mebeverina

Fontes: Duspatalin 135 mg comprimidos revestidos (nreg 53900), de 23-07-2024. A cápsula LP 200 mg da ficha não tem FT lida.
- Conforme: ind (SII: RCM «para el tratamiento síntomático del síndrome del intestino irritable» em adultos); ea (reações cutâneas e angioedema).
- Desatualizado/incompleto: ped, gr («Evitar» vs «No se recomienda»), al (ausente), intx, ea (completar).
- A confirmar: pos (formulação LP 200 mg), ci (a ficha lista íleo paralítico, não constante do RCM lido), ir/ih («Sem ajuste»: RCM «No se han realizados estudios de posología ... disfunción renal y/o hepática»), prec («Sem efeitos anticolinérgicos relevantes»: não consta).
- Lacuna em `int`: ficha sem lista `int`.

Propostas: pos (A confirmar); ci (A confirmar); ped (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto); intx (Desatualizado/incompleto); ea (Desatualizado/incompleto).

## brometo-de-otilonio

Fontes: Otilonio Qualigen 40 mg comprimidos revestidos (nreg 79382, genérico), de 08-06-2023. 4.5 e 4.8 não lidos.
- Conforme: pos (40 mg 2–3×/dia antes das refeições); ea («Raros»: não confirmado, 4.8 não lida).
- Desatualizado/incompleto: ind, pos (duração máx. 4 semanas), ci (obstrução intestinal em falta), prec, ir/ih («Sem ajuste» vs precaução), ped, gr, al (ausente).
- A confirmar: intx («absorção sistémica mínima»; 4.5 não lida).
- Lacuna em `int`: ficha sem lista `int`.

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ci (Desatualizado/incompleto); prec (Desatualizado/incompleto); ir (Desatualizado/incompleto); ih (Desatualizado/incompleto); ped (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto).

## messalazina

Fontes: Pentasa 1 g comprimidos de libertação prolongada (nreg 77022, de 05-08-2026) e Pentasa 1 g granulado (62670, de 04-08-2026). Outras formulações da ficha (supositórios, enemas, espuma, 1,2 g MMX) não lidas.
- Conforme: ci (hipersensibilidade a salicilatos; IR ou IH grave: RCM 4.3 «Pacientes con insuficiencia renal o hepática grave»); ea (cefaleia, náuseas, diarreia, dor abdominal, exantema, DRESS/SSJ/NET); intx (tiopurinas).
- A confirmar: ind (Crohn: não consta); pos (a ficha dá 2,4–4,8 g/dia e manutenção 1,5–2,4 g/dia; o RCM de Pentasa 4 g/dia e 2 g/dia; outras marcas podem diferir); prec (calendário de creatinina «antes, aos 3 meses e depois anualmente»: o RCM lido diz só 'a intervalos regulares').
- Desatualizado/incompleto: ped, ir, intx (tioguanina), gr, al (ausente).
- Lacuna em `int`: ficha sem lista `int` (tiopurinas, varfarina, nefrotóxicos).

Propostas: ind (A confirmar); pos (A confirmar); ped (Desatualizado/incompleto); ir (Desatualizado/incompleto); intx (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto).

## sulfassalazina

Fontes: Salazopyrina 500 mg comprimidos (nreg 39681), de 16-12-2022. A secção 4.6 não existe no documento segmentado do CIMA; a formulação gastrorresistente (EN) e a indicação reumatológica da ficha não estão cobertas por esta FT.
- Conforme: prec (hemograma e provas hepáticas a cada 2 semanas nos primeiros 3 meses, depois mensal e trimestral: «cada dos semanas durante los tres primeros meses ... una vez al mes ... una vez cada tres meses»); ci (sulfonamidas, salicilatos, porfíria, obstrução); ea (hemólise em défice de G6PD: «puede causar hemólisis en pacientes con deficiencia ... G6PD»).
- Erro clínico (a decidir pelo RG): pos (a ficha dá 1–2 g 4×/dia = 4–8 g/dia na fase ativa e manutenção 500 mg 4×/dia = 2 g/dia; a FT espanhola dá 1–2 g/dia e manutenção 1 g/dia; os RCM de outros países podem permitir 3–4 g/dia: confirmar no RCM português); ped (ficha ≥2 anos; FT ≥6 anos, CI <2 anos).
- Desatualizado/incompleto: ind (Crohn «cólica» → «ativa»), ci (falta <2 anos), ir/ih (a ficha diz 'Precaução'), intx.
- A confirmar: gr e al (secção 4.6 não disponível), ea; formulação gastrorresistente e uso reumatológico.
- Lacuna em `int`: ficha sem lista `int` (digoxina, ácido fólico, tiopurinas).

Propostas: ind (Desatualizado/incompleto); pos (Erro clínico); ped (Erro clínico); ci (Desatualizado/incompleto); ir (Desatualizado/incompleto); ih (Desatualizado/incompleto); intx (Desatualizado/incompleto); gr (A confirmar).

## budesonida-oral

Fontes: Entocord 3 mg cápsulas de libertação modificada (nreg 61728, = Entocort), de 28-09-2023; Intestifalk Uno 9 mg granulado gastrorresistente (75467; = Budenofalk Uno), de 18-01-2022. Comprimidos MMX 9 mg (Cortiment) e indicações não cobertas: sem FT no CIMA.
- Conforme: ih/ci (evitar em cirrose: Intestifalk Uno); dose 9 mg/dia de manhã até 8 semanas (Crohn, colite microscópica).
- Desatualizado/incompleto: pos (redução gradual), ped (ficha «≥8 anos: uso especializado»: o RCM Entocord dá 9 mg/dia ≥8 anos e >25 kg; Intestifalk Uno não recomenda), ci, prec, intx, gr, al (ausente).
- A confirmar: ind (colite ulcerosa MMX e hepatite autoimune não cobertas); ea (4.8 não lida em detalhe).
- Lacuna em `int`: ficha sem lista `int` (cetoconazol/itraconazol/ritonavir: evitar).

Propostas: ind (A confirmar); pos (Desatualizado/incompleto); ped (Desatualizado/incompleto); ci (Desatualizado/incompleto); prec (Desatualizado/incompleto); intx (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto).

## acido-ursodesoxicolico

Fontes: Adisocol 500 mg cápsulas duras (nreg 89784; genérico de ursodesoxicólico 250/500 mg), de 25-11-2025; Ursobilane 300 mg cápsulas (65732), de 11-03-2026. 4.4, 4.5 e 4.8 não lidas (a cápsula Adisocol 4.4/4.8 truncada).
- Conforme: ind principal (CBP; cálculos); dose de dissolução 8–10 mg/kg; colestiramina e antiácidos de alumínio (não confirmados; 4.5 não lida); ir («No es necesario el ajuste de dosis» em Ursobilane).
- Erro clínico (a decidir pelo RG): gr diz «Usado na colestase intra-hepática da gravidez» e a ficha não alerta para a restrição do RCM («no debe utilizarse durante el embarazo a menos que sea claramente necesario»); proposta mantém a nota de uso off-label.
- Desatualizado/incompleto: ind (fibrose quística; litotrícia), pos (a ficha 13–15 mg/kg em 2–4 tomas e 8–12 mg/kg: dentro da gama do Ursobilane 13–15, mas o Adisocol 12–16 e 8–10), ped (fibrose quística), ci (úlcera ativa), al.
- A confirmar: al (Adisocol 4.6: «Según los pocos casos documentados de mujeres en período de lactancia, los niveles de ácido ursodesoxicólico...»; Ursobilane 4.3 contraindica a lactação: discordância entre FT); ih («Precaução em doença hepática avançada»).
- Lacuna em `int`: ficha sem lista `int`.

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ped (Desatualizado/incompleto); ci (Desatualizado/incompleto); gr (Erro clínico); prec (A confirmar).

## pancreatina

Fontes: Kreon 35 000 U cápsulas duras gastrorresistentes (nreg 83862), de 01-09-2026 (a FT espanhola só tem a dosagem de 35 000 U; a ficha lista 10 000, 25 000 e 40 000 U).
- Conforme: ind (insuficiência pancreática exócrina: fibrose quística, pancreatite crónica, pancreatectomia, cancro do pâncreas); ci (hipersensibilidade); ir/ih (sem referência no RCM lido: 'Sem ajuste' a confirmar).
- Desatualizado/incompleto: pos (a ficha dá 25 000–50 000 U/refeição e 10 000–25 000 por merenda: RCM 25 000–80 000 U e metade), ped (ficha «1000–2500 U/kg»: RCM 1000 U/kg <4 anos; 500 U/kg ≥4 anos), prec, gr, al (ausente).
- A confirmar: ci («hipersensibilidade a proteínas porcinas»: o RCM refere só 'princípio ativo ou excipientes'), ea (4.8 não lida em detalhe).
- Lacuna em `int`: ficha sem lista `int`.

Propostas: pos (Desatualizado/incompleto); ped (Desatualizado/incompleto); prec (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto); intx (A confirmar).

## saccharomyces-boulardii

Fontes: Ultra-Levura 250 mg cápsulas duras (nreg 78272), de 24-01-2025. Saquetas não lidas (nregs 78258/86878).
- Conforme: ea (fungemia/sepsis em cateter venoso central, críticos ou imunodeprimidos); prec (não abrir cápsulas junto de doentes com cateter, luvas); intx (antifúngicos).
- Desatualizado/incompleto: ind (fica 'adjuvante' vs RCM «tratamiento sintomático»), pos (duas tomas; precauções térmicas), ci (estado crítico; hipersensibilidade a leveduras: confere), gr («Dados limitados»: o RCM pede avaliação benefício/risco), al (ausente).
- A confirmar: ped («Mesma dose (saquetas)»: RCM de cápsulas >12 anos).
- Lacuna em `int`: ficha sem lista `int`.

Propostas: ind (Desatualizado/incompleto); pos (Desatualizado/incompleto); ped (A confirmar); ci (Desatualizado/incompleto); intx (Desatualizado/incompleto); gr (Desatualizado/incompleto); al (Desatualizado/incompleto).

## Resumo em números

- Fichas revistas: 25 (24 com fonte CIMA; 1 sem fonte: sucralfato).
- Propostas (registos no JSON): 162, em 24 fichas.
  - Desatualizado/incompleto: 134
  - Erro clínico: 7
  - Formato: 4
  - A confirmar: 17

```json
[
 {
  "id": "pantoprazol",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "DRGE, úlcera péptica, erradicação de H. pylori, gastroproteção, hemorragia digestiva alta.",
  "proposto": "Adultos e adolescentes ≥12 anos: DRGE sintomática; esofagite de refluxo (tratamento e prevenção de recidivas).\nAdultos: úlcera gástrica e duodenal; erradicação de H. pylori (em associação com antibióticos); síndrome de Zollinger-Ellison e outros estados hipersecretores patológicos; prevenção de úlceras gastroduodenais induzidas por AINE não seletivos em doentes de risco.\nHemorragia digestiva alta (uso em urgência; não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Prevención de úlceras gastroduodenales inducidas por fármacos antiinflamatorios no esteroideos (AINEs) no selectivos, en pacientes de riesgo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pantoprazol",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "20–40 mg/dia antes do pequeno-almoço.\nH. pylori: 40 mg 12/12 h.\nHDA: 80 mg IV em bólus, depois 40 mg 12/12 h (ou perfusão).",
  "proposto": "DRGE sintomática e prevenção de úlcera por AINE: 20 mg/dia, 1 h antes de uma refeição principal.\nEsofagite de refluxo, úlcera gástrica ou duodenal: 40 mg/dia (em casos individuais até 80 mg/dia); duodenal ~2 semanas (+2 se necessário), gástrica e esofagite ~4 semanas (+4 se necessário).\nH. pylori: 40 mg 2×/dia com dois antibióticos, 7 dias (até 14).\nZollinger-Ellison: 80 mg/dia inicial, ajustar; >80 mg/dia dividir em 2 tomas.\nIV (se a via oral não for apropriada): 40 mg/dia, 2–15 min; Zollinger-Ellison 80 mg/dia; passar à via oral logo que possível.\nHemorragia digestiva alta: 80 mg IV em bólus, depois 40 mg 12/12 h ou perfusão (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "La dosis intravenosa recomendada es un vial de Pantoprazol NORMON (40 mg de pantoprazol) al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pantoprazol",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "Oral: não recomendado <12 anos; ≥12 anos apenas DRGE/esofagite de refluxo (20–40 mg/dia). IV: não recomendado <18 anos.",
  "rcm_secao": "4.2",
  "citacao": "No se recomienda el uso de Pantecta en niños menores de 12 años",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pantoprazol",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Hipersensibilidade aos benzimidazóis substituídos; associação com nelfinavir.",
  "proposto": "Hipersensibilidade ao pantoprazol, a benzimidazóis substituídos ou a algum excipiente. Associação com nelfinavir (não consta do RCM; confirmar). Atazanavir e outros inibidores da protease do VIH: associação não recomendada (ver interações).",
  "rcm_secao": "4.3",
  "citacao": "Hipersensibilidad al principio activo, a los benzimidazoles sustituidos o a alguno de los excipientes",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pantoprazol",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Rever a indicação no uso prolongado.",
  "proposto": "Excluir malignidade perante sinais de alarme (perda de peso, vómitos recorrentes, disfagia, hematémese, anemia, melena): pode mascarar sintomas. Uso prolongado (>1 ano): vigilância regular; hipomagnesemia (doseamento prévio se uso prolongado ou com digoxina/diuréticos); défice de vitamina B12; fraturas; risco de infeção por Salmonella, Campylobacter e C. difficile; lúpus cutâneo subagudo; reações cutâneas graves (suspender). IH grave: vigiar enzimas hepáticas. Interromper ≥5 dias antes de medir cromogranina A.",
  "rcm_secao": "4.4",
  "citacao": "El tratamiento con Pantecta puede aumentar el riesgo de infecciones gastrointestinales causadas por bacterias como la Salmonella, Campylobacter y C. difficile.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pantoprazol",
  "ficheiro": "index.html",
  "campo": "intx",
  "atual": "",
  "proposto": "Absorção dependente do pH reduzida (cetoconazol, itraconazol, posaconazol, erlotinib). Inibidores da protease do VIH (atazanavir): associação não recomendada; se inevitável, vigilância e não exceder 20 mg/dia de pantoprazol. Varfarina/fenprocumom: vigiar INR. Metotrexato em dose alta: pode ser necessário suspender temporariamente o pantoprazol.",
  "rcm_secao": "4.5",
  "citacao": "puede ser necesaria una retirada temporal de pantoprazol",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pantoprazol",
  "ficheiro": "index.html",
  "campo": "ea",
  "atual": "Cefaleias, diarreia; uso prolongado: hipomagnesemia, défice de B12, fraturas, C. difficile.",
  "proposto": "Frequentes: pólipos das glândulas fúndicas (benignos). Pouco frequentes: cefaleia, tonturas, diarreia, náuseas/vómitos, distensão, obstipação, boca seca, dor abdominal, exantema, prurido, aumento de enzimas hepáticas, fraturas (anca, punho, coluna), astenia, perturbações do sono. Raras: agranulocitose, hipersensibilidade (incl. anafilaxia), hiperlipidemia, depressão, alterações do gosto, angioedema, ginecomastia. Frequência desconhecida: hiponatremia, hipomagnesemia, hipocalcemia, hipocaliemia, colite microscópica, nefrite tubulointersticial, SSJ/NET/DRESS, lúpus cutâneo subagudo.",
  "rcm_secao": "4.8",
  "citacao": "Nefritis tubulointersticial (NTI) (con posible evolución a insuficiencia renal)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pantoprazol",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Pode ser usado.",
  "proposto": "Não recomendado por precaução (sem malformações em 300–1000 gravidezes; toxicidade reprodutiva em animais).",
  "rcm_secao": "4.6",
  "citacao": "Como medida de precaución, no se recomienda tomar Pantecta durante el embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pantoprazol",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Excreção no leite materno descrita; risco para o lactente não pode ser excluído. Decidir entre interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "No puede excluirse que exista un riesgo para los recién nacidos/bebes.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoclopramida",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Náuseas e vómitos (pós-operatórios, quimioterapia, enxaqueca).",
  "proposto": "Adultos: prevenção de náuseas e vómitos retardados induzidos por quimioterapia; prevenção de náuseas e vómitos induzidos por radioterapia; tratamento sintomático de náuseas e vómitos, incluindo os da enxaqueca aguda (pode associar-se a analgésicos orais para melhorar a absorção); IV: prevenção de náuseas e vómitos pós-operatórios.\nCrianças 1–18 anos: prevenção de náuseas e vómitos retardados induzidos por quimioterapia, como 2.ª linha.",
  "rcm_secao": "4.1",
  "citacao": "Prevención de náuseas y vómitos retardados inducidos por quimioterapia (NVIQ) como opción de segunda línea.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoclopramida",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "10 mg até 3 vezes/dia; máximo 30 mg/dia (0,5 mg/kg/dia).\nDuração máxima 5 dias.",
  "proposto": "Adultos: 10 mg até 3×/dia; máximo 30 mg/dia ou 0,5 mg/kg/dia; intervalo mínimo de 6 h entre tomas, mesmo se vómito.\nDuração máxima: 5 dias (náuseas/vómitos pós-operatórios: 48 h).\nIV: bólus lento (>3 min); passar à via oral logo que possível.",
  "rcm_secao": "4.2",
  "citacao": "La dosis máxima diaria recomendada es de 30 mg o 0,5 mg/kg de peso corporal.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoclopramida",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "1–18 anos: 0,1–0,15 mg/kg até 3 vezes/dia, apenas em 2.ª linha. Contraindicada abaixo de 1 ano.",
  "proposto": "1–18 anos (só prevenção de náuseas e vómitos retardados da quimioterapia, 2.ª linha): 0,1–0,15 mg/kg até 3×/dia (máx. 0,5 mg/kg/24 h; 10–14 kg: 1 mg; 15–19 kg: 2 mg; 20–29 kg: 2,5 mg; 30–60 kg: 5 mg; >60 kg: 10 mg); máx. 5 dias. Comprimidos não adequados <61 kg. Contraindicada <1 ano.",
  "rcm_secao": "4.2",
  "citacao": "La dosis máxima en 24 horas es 0,5 mg/kg de peso corporal.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoclopramida",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Obstrução ou hemorragia GI, feocromocitoma, Parkinson, discinesia tardia prévia, associação com levodopa, idade <1 ano.",
  "proposto": "Hipersensibilidade; hemorragia, obstrução mecânica ou perfuração GI; feocromocitoma (suspeito ou confirmado); antecedentes de discinesia tardia por neurolépticos ou metoclopramida; epilepsia; doença de Parkinson; associação com levodopa ou agonistas dopaminérgicos; antecedentes de metemoglobinemia com metoclopramida ou défice de NADH citocromo b5 redutase; idade <1 ano.",
  "rcm_secao": "4.3",
  "citacao": "Epilepsia (aumento de la frecuencia e intensidad de las crisis)",
  "classe": "Erro clínico"
 },
 {
  "id": "metoclopramida",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Risco de efeitos extrapiramidais; administração IV lenta (≥3 min).",
  "proposto": "Perturbações extrapiramidais (sobretudo crianças e jovens, dose alta; podem surgir após uma só toma): suspender. Tratamento máx. 3 meses (discinesia tardia, sobretudo idosos). Síndrome maligno dos neurolépticos; metemoglobinemia (suspender definitivamente). Efeitos cardiovasculares graves (bradicardia, paragem, prolongamento QT) sobretudo IV: cuidado em idosos, alterações de condução, QT longo, desequilíbrio eletrolítico, bradicardia e fármacos que prolongam o QT; bólus IV lento (>3 min). Respeitar intervalo ≥6 h.",
  "rcm_secao": "4.4",
  "citacao": "Las dosis intravenosas se deben administrar en bolo lento (al menos durante más de 3 minutos)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoclopramida",
  "ficheiro": "index.html",
  "campo": "ea",
  "atual": "Sonolência, acatisia, distonia aguda, discinesia tardia.",
  "proposto": "Muito frequentes: sonolência. Frequentes: perturbações extrapiramidais, parkinsonismo, acatisia, depressão, hipotensão (sobretudo IV), diarreia, astenia. Pouco frequentes: distonia, discinesia, alucinações, hiperprolactinemia, amenorreia, bradicardia, hipersensibilidade. Raras: convulsões (sobretudo em epiléticos), galactorreia, confusão. Frequência desconhecida: discinesia tardia, síndrome maligno dos neurolépticos, metemoglobinemia, anafilaxia, bloqueio AV, paragem cardíaca, QT prolongado/torsade de pointes, ideação suicida.",
  "rcm_secao": "4.8",
  "citacao": "Trastornos extrapiramidales$ (especialmente en niños y adultos jóvenes",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoclopramida",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Pode ser usada.",
  "proposto": "Pode ser usada se clinicamente necessária (>1000 gravidezes sem malformações); evitar no fim da gravidez (síndrome extrapiramidal no recém-nascido) e vigiar o recém-nascido.",
  "rcm_secao": "4.6",
  "citacao": "Se debe evitar la administración de metoclopramida al final del embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoclopramida",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada no leite em nível baixo; não recomendada durante a amamentação (considerar interrupção).",
  "rcm_secao": "4.6",
  "citacao": "no se recomienda metoclopramida durante la lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "omeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Doença de refluxo gastroesofágico; úlcera péptica gástrica e duodenal; erradicação do Helicobacter pylori (associação); prevenção e tratamento de lesões por AINE; síndrome de Zollinger-Ellison; dispepsia.",
  "proposto": "Adultos: tratamento e prevenção de recidiva de úlcera duodenal e gástrica; erradicação de H. pylori na úlcera péptica (com antibióticos); tratamento de úlceras gástricas e duodenais associadas a AINE e sua prevenção em doentes de risco; esofagite de refluxo; controlo a longo prazo da DRGE curada; DRGE sintomática; síndrome de Zollinger-Ellison.\nCrianças ≥1 ano e ≥10 kg: esofagite de refluxo; pirose e regurgitação ácida da DRGE. Crianças >4 anos e adolescentes: úlcera duodenal por H. pylori (com antibióticos).\nIV (alternativa à via oral, só adultos): mesmas indicações.\nDispepsia: não consta do RCM; confirmar.",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento del síndrome de Zollinger‑Ellison",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "omeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Associação com nelfinavir ou atazanavir.",
  "proposto": "Hipersensibilidade ao omeprazol, a benzimidazóis substituídos ou a algum excipiente; associação com nelfinavir. (Atazanavir: associação não recomendada, não contraindicada.)",
  "rcm_secao": "4.3",
  "citacao": "no debe administrarse de forma concomitante con nelfinavir",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "omeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "DRGE/úlcera: 20–40 mg/dia, 4–8 semanas; manutenção 10–20 mg/dia.\nH. pylori: 20 mg 2×/dia com antibióticos (10–14 dias).\nProteção com AINE: 20 mg/dia.\nHemorragia digestiva alta (IV): 80 mg bólus, depois 40 mg cada 12 h (ou perfusão 8 mg/h).",
  "proposto": "Úlcera duodenal: 20 mg/dia, 2 semanas (+2 se necessário; 40 mg se má resposta, 4 semanas); prevenção de recidiva: 20 mg/dia (10 mg pode bastar; até 40 mg).\nÚlcera gástrica: 20 mg/dia, 4 semanas (+4; 40 mg se má resposta, 8 semanas).\nH. pylori: 20 mg 2×/dia com antibióticos (claritromicina+amoxicilina ou metronidazol/tinidazol), 1 semana.\nÚlcera ou prevenção associada a AINE: 20 mg/dia.\nEsofagite de refluxo: 20 mg/dia 4 semanas (grave 40 mg, 8 semanas); manutenção 10 mg/dia (até 20–40 mg).\nDRGE sintomática: 20 mg/dia (10 mg pode bastar).\nZollinger-Ellison: 60 mg/dia inicial, ajustar (20–120 mg); >80 mg/dia dividir em 2 tomas.\nIV (se a via oral não for possível): 40 mg/dia em perfusão de 20–30 min; Zollinger-Ellison 60 mg/dia inicial (>60 mg dividir em 2).\nHemorragia digestiva alta (IV): 80 mg em bólus, depois 40 mg 12/12 h ou 8 mg/h (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "Losec 20 mg + 500 mg de claritromicina + 1 000 mg de amoxicilina, cada uno de ellos dos veces al día durante una semana",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "omeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ih",
  "atual": "Máx. 20 mg/dia em IH grave.",
  "proposto": "IH: 10–20 mg/dia pode ser suficiente.",
  "rcm_secao": "4.2",
  "citacao": "En pacientes con insuficiencia hepática una dosis diaria de 10 mg a 20 mg puede ser suficiente",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "omeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "≥1 ano: 10–20 mg/dia conforme peso.",
  "proposto": "≥1 ano e 10–20 kg: 10 mg/dia (até 20 mg); ≥2 anos e >20 kg: 20 mg/dia (até 40 mg); esofagite de refluxo 4–8 semanas, pirose/regurgitação 2–4 semanas. Úlcera duodenal por H. pylori (>4 anos): 15–30 kg omeprazol 10 mg + amoxicilina 25 mg/kg + claritromicina 7,5 mg/kg 2×/dia, 1 semana; 31–40 kg omeprazol 20 mg com doses fixas de antibióticos (rever RCM). IV: sem dados em crianças.",
  "rcm_secao": "4.2",
  "citacao": "≥ 2 años de edad > 20 kg 20 mg una vez al día. En caso necesario, puede aumentarse la dosis a 40 mg una vez al día",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "omeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado no leite materno, mas improvável que afete o lactente com doses terapêuticas.",
  "rcm_secao": "4.6",
  "citacao": "no es probable que afecte al niño cuando se utilizan dosis terapéuticas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "omeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ea",
  "atual": "Cefaleia, dor abdominal, diarreia, náuseas; uso prolongado: hipomagnesiemia, défice de B12, fraturas, infeção por Clostridioides difficile, pneumonia; nefrite intersticial; lúpus cutâneo subagudo.",
  "proposto": "Frequentes: cefaleia, dor abdominal, obstipação, diarreia, flatulência, náuseas/vómitos, pólipos das glândulas fúndicas (benignos). Pouco frequentes: insónia, tonturas, parestesias, sonolência, vertigem. Raras: leucopenia, trombocitopenia, hipersensibilidade (angioedema, anafilaxia), hiponatremia, confusão, depressão, broncospasmo, boca seca. Muito raras: agranulocitose, pancitopenia. Frequência desconhecida: hipomagnesemia, colite microscópica, reações cutâneas graves (SSJ, NET, DRESS, PEGA).",
  "rcm_secao": "4.8",
  "citacao": "reacciones adversas cutáneas graves (SCAR) que incluyen el síndrome de Stevens-Johnson",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "esomeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Como omeprazol: DRGE, úlcera, H. pylori, prevenção de lesões por AINE, Zollinger-Ellison; prevenção de recidiva hemorrágica após endoscopia (IV).",
  "proposto": "Adultos: DRGE (esofagite erosiva, prevenção de recidivas, tratamento sintomático); com antibióticos: cicatrização de úlcera duodenal por H. pylori e prevenção de recidiva de úlcera péptica por H. pylori; cicatrização de úlceras gástricas associadas a AINE e prevenção de úlceras gástricas e duodenais por AINE em doentes de risco; continuação da prevenção da recidiva hemorrágica de úlcera péptica após tratamento IV; síndrome de Zollinger-Ellison.\nAdolescentes ≥12 anos: DRGE; com antibióticos, úlcera duodenal por H. pylori. Crianças 1–11 anos (granulado): DRGE.\nIV (se a via oral não for possível): DRGE com esofagite/sintomas graves, úlceras associadas a AINE e sua prevenção; prevenção da recidiva hemorrágica após endoscopia terapêutica por úlcera péptica aguda; também 1–18 anos na DRGE.",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento de continuación de la prevención del resangrado por úlcera péptica inducida por vía intravenosa",
  "classe": "Formato"
 },
 {
  "id": "esomeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "DRGE: 40 mg/dia 4–8 semanas; manutenção 20 mg/dia.\nH. pylori: 20 mg 2×/dia.\nPós-endoscopia (hemorragia): 80 mg IV bólus + 8 mg/h durante 72 h.",
  "proposto": "Esofagite erosiva: 40 mg/dia 4 semanas (+4 se necessário); manutenção: 20 mg/dia; DRGE sintomática: 20 mg/dia (a pedido possível).\nH. pylori: 20 mg 2×/dia com amoxicilina 1 g e claritromicina 500 mg 2×/dia, 7 dias.\nÚlcera gástrica por AINE: 20 mg/dia 4–8 semanas; prevenção em doentes de risco: 20 mg/dia.\nContinuação após prevenção IV de recidiva hemorrágica: 40 mg/dia 4 semanas.\nZollinger-Ellison: 40 mg 2×/dia inicial, ajustar (a maioria 80–160 mg/dia).\nIV (via oral impossível): 20–40 mg/dia (esofagite 40 mg; DRGE sintomática 20 mg).\nPós-endoscopia por hemorragia de úlcera: 80 mg em bólus (30 min) + 8 mg/h durante 72 h.",
  "rcm_secao": "4.2",
  "citacao": "se administrarán 80 mg en perfusión rápida (en bolo) durante 30 minutos seguidos de 8 mg/h en perfusión intravenosa continua durante 3 días",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "esomeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ea",
  "atual": "Como omeprazol.",
  "proposto": "Frequentes: cefaleia, dor abdominal, diarreia, náuseas, flatulência. Raras: leucopenia, trombocitopenia, hipersensibilidade (angioedema, anafilaxia), hiponatremia. Muito raras: agranulocitose, pancitopenia. Frequência desconhecida: hipomagnesemia (grave pode causar hipocalcemia), colite microscópica, reações cutâneas graves, lúpus cutâneo subagudo. Rever a lista completa no RCM (4.8).",
  "rcm_secao": "4.8",
  "citacao": "Cefalea, dolor abdominal, diarrea y náuseas son algunas de las reacciones adversas que han sido notificadas más frecuentemente",
  "classe": "Formato"
 },
 {
  "id": "esomeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "prec",
  "atual": "Como omeprazol.",
  "proposto": "Excluir malignidade perante sinais de alarme (perda de peso, vómitos recorrentes, disfagia, hematémese, melena). Uso prolongado (>1 ano): vigilância regular. Hipomagnesemia (doseamento prévio se uso prolongado ou com digoxina/diuréticos), défice de B12, fraturas, infeção por C. difficile. Tratamento a pedido: contactar o médico se os sintomas mudarem. Confirmar restante em 4.4.",
  "rcm_secao": "4.4",
  "citacao": "deberá descartarse la posibilidad de un proceso maligno",
  "classe": "Formato"
 },
 {
  "id": "esomeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Associação com nelfinavir.",
  "proposto": "Hipersensibilidade ao esomeprazol, a benzimidazóis substituídos ou a algum excipiente; associação com nelfinavir.",
  "rcm_secao": "4.3",
  "citacao": "Esomeprazol no debe utilizarse de forma concomitante con nelfinavir",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "esomeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Sem ajuste; precaução na IR grave (experiência limitada).",
  "rcm_secao": "4.2",
  "citacao": "dichos pacientes deben ser tratados con precaución",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "esomeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "≥1 ano: 10–20 mg/dia conforme peso.",
  "proposto": "Comprimidos: ≥12 anos (DRGE: 40 mg/dia 4 semanas na esofagite; 20 mg/dia manutenção ou sintomática). 1–11 anos (granulado, ≥10 kg): esofagite erosiva 10–<20 kg 10 mg/dia, ≥20 kg 10 ou 20 mg/dia, 8 semanas; DRGE sintomática 10 mg/dia até 8 semanas. Úlcera duodenal por H. pylori (>4 anos): <30 kg esomeprazol 10 mg + amoxicilina 25 mg/kg + claritromicina 7,5 mg/kg 2×/dia, 1 semana.",
  "rcm_secao": "4.2",
  "citacao": "10 mg una vez al día durante 8 semanas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "esomeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Dados clínicos com esomeprazol insuficientes; dados com omeprazol (racémico) sem malformações nem fetotoxicidade. Usar com precaução.",
  "rcm_secao": "4.6",
  "citacao": "Se debe tener precaución cuando se prescriba a mujeres embarazadas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "esomeprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se o esomeprazol é excretado no leite; não deve ser utilizado durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "Esomeprazol no debe utilizarse durante la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lansoprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "DRGE; úlcera péptica; H. pylori; prevenção de lesões por AINE.",
  "proposto": "Adultos: tratamento de úlcera duodenal e gástrica; esofagite de refluxo (tratamento e profilaxia); erradicação de H. pylori (com antibióticos) em úlceras associadas; úlceras gástricas e duodenais benignas associadas a AINE (tratamento) e profilaxia em doentes de risco; DRGE sintomática; síndrome de Zollinger-Ellison.",
  "rcm_secao": "4.1",
  "citacao": "Síndrome de Zollinger-Ellison",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lansoprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "DRGE/úlcera: 30 mg/dia 4–8 semanas; manutenção 15 mg/dia.\nH. pylori: 30 mg 2×/dia.",
  "proposto": "Úlcera duodenal: 30 mg/dia, 2 semanas (+2 se necessário).\nÚlcera gástrica e esofagite de refluxo: 30 mg/dia, 4 semanas (+4 se necessário).\nProfilaxia da esofagite de refluxo: 15 mg/dia (até 30 mg).\nH. pylori: 30 mg 2×/dia, 7 dias, com claritromicina 250–500 mg 2×/dia + amoxicilina 1 g 2×/dia (ou metronidazol 400–500 mg 2×/dia).\nÚlcera por AINE: tratamento 30 mg/dia (confirmar duração no RCM); profilaxia em doentes de risco (>65 anos ou antecedentes de úlcera): 15 mg/dia (30 mg se falha).\nDRGE sintomática: 15 ou 30 mg/dia.\nZollinger-Ellison: 60 mg/dia inicial, ajustar (já usado até 180 mg/dia; >120 mg dividir em 2 tomas).\nIdosos: não exceder 30 mg/dia salvo razões clínicas importantes.",
  "rcm_secao": "4.2",
  "citacao": "La dosis inicial recomendada es de 60 mg una vez al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lansoprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Associação com atazanavir.",
  "proposto": "Hipersensibilidade ao lansoprazol ou a algum excipiente. Não administrar com inibidores da protease do VIH (atazanavir, nelfinavir) (RCM 4.5; não consta de 4.3).",
  "rcm_secao": "4.3",
  "citacao": "Lansoprazol no debe administrarse conjuntamente con inhibidores de la proteasa del VIH, tales como atazanavir y nelfinavir",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lansoprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Não recomendado em crianças (experiência clínica limitada; achados em crias de animais).",
  "rcm_secao": "4.2",
  "citacao": "OPIREN no está recomendado para su uso en niños",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lansoprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Preferível evitar por precaução (dados limitados ou inexistentes).",
  "rcm_secao": "4.6",
  "citacao": "es preferible evitar el uso de lansoprazol durante el embarazo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lansoprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite humano (excretado no leite animal). Decidir entre manter ou suspender a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "Se desconoce si lansoprazol se excreta en la leche materna.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lansoprazol",
  "ficheiro": "edicao/g06.json",
  "campo": "intx",
  "atual": "Fármacos dependentes do pH; teofilina (↓ ligeiro); tacrolímus (↑).",
  "proposto": "Inibidores da protease do VIH (atazanavir, nelfinavir): não administrar em simultâneo. Cetoconazol e itraconazol: evitar (concentrações subterapêuticas). Digoxina: pode aumentar os níveis, vigiar. Metotrexato em dose alta: considerar suspender temporariamente. Varfarina: vigiar INR (confirmar em 4.5). Teofilina (↓ ligeiro) e tacrolímus (↑): confirmar em 4.5.",
  "rcm_secao": "4.5",
  "citacao": "La administración de lansoprazol puede dar lugar a concentraciones subterapéuticas de ketoconazol y de itraconazol, por lo que debe evitarse su asociación.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "famotidina",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "DRGE ligeira; úlcera péptica; dispepsia; pré-medicação anti-histamínica H2 em reações de hipersensibilidade (adjuvante).",
  "proposto": "Adultos: úlcera duodenal; úlcera gástrica benigna; síndromes hipersecretores (Zollinger-Ellison); prevenção de recidiva de úlcera duodenal e gástrica benigna; DRGE sintomática sem resposta a medidas higieno-dietéticas e antiácidos; esofagite de refluxo.\nPré-medicação anti-histamínica H2 em reações de hipersensibilidade (adjuvante) (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento sintomático de la enfermedad por reflujo gastroesofágico (ERGE) que no ha respondido a las medidas higiénico-dietéticas y a los antiácidos.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "famotidina",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "Úlcera: 40 mg ao deitar 4–8 semanas; manutenção 20 mg.\nDRGE: 20–40 mg 2×/dia.",
  "proposto": "Úlcera duodenal ou gástrica benigna: 40 mg à noite (ou 20 mg 12/12 h na duodenal), 4–8 semanas.\nManutenção: 20 mg à noite.\nDRGE sintomática: 20 mg 2×/dia.\nEsofagite de refluxo: 40 mg 2×/dia.\nZollinger-Ellison: 20 mg 6/6 h inicial, ajustar.",
  "rcm_secao": "4.2",
  "citacao": "Para el tratamiento de la esofagitis por reflujo gastroesofágico, la dosis recomendada es de 40 mg de famotidina dos veces al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "famotidina",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "0,5 mg/kg/dia (uso especializado).",
  "proposto": "Segurança e eficácia não estabelecidas em crianças (RCM). 0,5 mg/kg/dia, uso especializado (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "la seguridad y eficacia de famotidina en niños no ha",
  "classe": "A confirmar"
 },
 {
  "id": "famotidina",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Não recomendada na gravidez; só se absolutamente necessária.",
  "rcm_secao": "4.6",
  "citacao": "Famotidina no se recomienda en el embarazo y sólo debería ser prescrito si fuera absolutamente necesario.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "famotidina",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada no leite materno: suspender o tratamento ou interromper a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "Las madres lactantes deben suspender el tratamiento con famotidina o interrumpir la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "famotidina",
  "ficheiro": "edicao/g06.json",
  "campo": "ea",
  "atual": "Cefaleia, tonturas, obstipação ou diarreia; confusão em idosos e IR.",
  "proposto": "Frequentes: cefaleia (~5%), tonturas, diarreia, obstipação. Poucos frequentes: náuseas, vómitos, desconforto ou distensão abdominal, boca seca, flatulência, exantema, prurido, anorexia, fadiga, artralgia, cãibras. Raras: urticária, ictericia colestática, anafilaxia, angioedema, alterações psíquicas reversíveis (depressão, ansiedade, agitação, confusão, alucinações), alopecia, aumento de enzimas hepáticas; necrólise epidérmica tóxica (descrita com antagonistas H2). Confirmar escalões de frequência no RCM (símbolos ilegíveis no texto obtido).",
  "rcm_secao": "4.8",
  "citacao": "Trastornos psíquicos reversibles incluyendo depresión, trastornos de ansiedad, agitación, confusión y alucinaciones",
  "classe": "A confirmar"
 },
 {
  "id": "misoprostol",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Prevenção de úlcera por AINE (uso atualmente raro); indução do trabalho de parto (25 µg); interrupção médica da gravidez e preparação do colo (formulações próprias).",
  "proposto": "Prevenção de lesões gastrointestinais induzidas por AINE em doentes sob tratamento prolongado com AINE (uso atualmente raro); tratamento da úlcera duodenal.\nIndução do trabalho de parto (25 µg; Angusta, em meio hospitalar, a partir da semana 37).\nInterrupção médica da gravidez e preparação do colo (formulações próprias; não consta dos RCM consultados; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "el tratamiento de la úlcera duodenal.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "misoprostol",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "Prevenção de úlcera por AINE: 200 µg 2–4×/dia.\nObstetrícia: conforme protocolo e formulação.",
  "proposto": "Prevenção de úlcera por AINE: 200 µg 2–4×/dia, durante ou após as refeições e ao deitar (máx. 400–800 µg/dia).\nÚlcera duodenal: 200 µg 4×/dia, mínimo 4 semanas (até 8).\nIndução do parto (Angusta 25 µg, só hospital): 25 µg por via oral de 2/2 h ou 50 µg de 4/4 h; máx. 200 µg/24 h; aguardar 4 h após a última dose antes de ocitocina.\nOutros usos obstétricos: conforme protocolo e formulação (não consta dos RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "El régimen posológico recomendado de Angusta es 25 microgramos por vía oral cada dos horas o 50 microgramos por vía oral cada cuatro horas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "misoprostol",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Gravidez (indicação gástrica) e mulheres em idade fértil sem contraceção eficaz; em obstetrícia conforme protocolo.",
  "proposto": "Mulheres em idade fértil sem contraceção eficaz; grávidas, mulheres em que não se possa excluir gravidez ou que planeiem engravidar (indicação gástrica); hipersensibilidade a misoprostol ou outras prostaglandinas. Angusta: parto iniciado, sofrimento fetal, fármacos oxitócicos, lesão/cirurgia uterina prévia (incl. cesariana), anomalias uterinas, placenta prévia ou hemorragia vaginal inexplicada, má apresentação fetal, IR com TFG <15 mL/min/1,73 m².",
  "rcm_secao": "4.3",
  "citacao": "En pacientes con insuficiencia renal (RFG <15 ml/min/1,73 m2).",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "misoprostol",
  "ficheiro": "edicao/g06.json",
  "campo": "ir",
  "atual": "Sem ajuste habitual.",
  "proposto": "Pode ser necessário ajuste; na IR grave iniciar com doses baixas. Angusta: contraindicado se TFG <15 mL/min/1,73 m².",
  "rcm_secao": "4.2",
  "citacao": "En pacientes con insuficiencia renal grave se debe iniciar el tratamiento con dosis bajas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "misoprostol",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "Não aplicável.",
  "proposto": "Segurança e eficácia não estabelecidas <18 anos.",
  "rcm_secao": "4.2",
  "citacao": "No se ha establecido la seguridad y eficacia en niños menores de 18 años.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "misoprostol",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Misoprostol/metabolitos detetados em lactentes; Cytotec não deve ser utilizado durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "Cytotec no debe utilizarse durante la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "misoprostol",
  "ficheiro": "edicao/g06.json",
  "campo": "prec",
  "atual": "Abortivo e teratogénico. Uso obstétrico só em meio hospitalar.",
  "proposto": "Teratogénico e abortivo (risco ~3× de malformações no 1.º trimestre; síndrome de Moebius): excluir gravidez antes de iniciar e garantir contraceção. Diarreia: tomar com alimentos e evitar antiácidos com magnésio; vigiar DII e risco de desidratação. Precaução na doença coronária, cerebrovascular ou vascular periférica grave (hipotensão). Uso obstétrico só em meio hospitalar com monitorização fetal e uterina.",
  "rcm_secao": "4.4",
  "citacao": "misoprostol debe tomarse con alimentos y debe evitarse la utilización de medicamentos antiácidos que contengan magnesio",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alginato-bicarbonato",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Hipersensibilidade.",
  "proposto": "Hipersensibilidade aos componentes; IR grave; hipercalcemia ou situações que a provocam; antecedentes de hipofosfatemia; hipercalciúria; nefrolitíase por cálculos de cálcio.",
  "rcm_secao": "4.3",
  "citacao": "Insuficiencia renal grave / Hipercalcemia, o condiciones que provocan hipercalcemia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alginato-bicarbonato",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "≥12 anos: dose de adulto; 6–12 anos: 5–10 mL.",
  "proposto": "<12 anos: não utilizar, salvo critério médico (RCM Gaviscon saquetas). ≥12 anos: dose de adulto.",
  "rcm_secao": "4.2",
  "citacao": "No utilizar en niños menores de 12 años, salvo criterio médico.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alginato-bicarbonato",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "10–20 mL ou 2–4 comprimidos após as refeições e ao deitar (até 4×/dia).",
  "proposto": "1–2 saquetas (10–20 mL) conforme necessário, de preferência após as refeições e ao deitar; máximo 8 saquetas em 24 h. Reavaliar se os sintomas persistirem >7 dias. (Comprimidos mastigáveis: confirmar no RCM do produto.)",
  "rcm_secao": "4.2",
  "citacao": "de 1 a 2 sobres según necesidad. Como máximo 8 sobres en 24 horas.",
  "classe": "A confirmar"
 },
 {
  "id": "alginato-bicarbonato",
  "ficheiro": "edicao/g06.json",
  "campo": "prec",
  "atual": "Conteúdo de sódio (e cálcio): precaução em IC, HTA, IR e dietas hipossalinas.",
  "proposto": "Evitar uso prolongado (hipercalcemia, nefrocalcinose, cálculos renais, síndrome leite-alcalino); alto teor de sódio (≈285 mg por 2 saquetas): dietas hipossalinas. Precaução na IR ligeira/moderada (monitorizar cálcio, fosfato, magnésio), obstipação, hemorroidas e sarcoidose. Não tomar com grandes quantidades de leite.",
  "rcm_secao": "4.4",
  "citacao": "Gaviscon tiene un elevado contenido en sodio.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alginato-bicarbonato",
  "ficheiro": "edicao/g06.json",
  "campo": "ir",
  "atual": "Precaução (sódio).",
  "proposto": "IR grave: contraindicado. IR ligeira/moderada: precaução e monitorização do cálcio, fosfato e magnésio; atenção ao sódio.",
  "rcm_secao": "4.2",
  "citacao": "Insuficiencia renal grave",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alginato-bicarbonato",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Pode ser utilizado durante a amamentação, se tomado conforme recomendado e durante curto período.",
  "rcm_secao": "4.6",
  "citacao": "Gaviscon puede ser utilizado durante la lactancia si se toma de acuerdo con las recomendaciones y durante un periodo de tiempo corto.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "domperidona",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "≥35 kg: dose de adulto; <35 kg: 0,25 mg/kg até 3×/dia (suspensão).",
  "proposto": "Não deve ser utilizada em crianças <12 anos nem em adolescentes ≥12 anos com <35 kg (sem eficácia demonstrada). ≥12 anos e ≥35 kg: dose de adulto.",
  "rcm_secao": "4.2",
  "citacao": "Motilium no debe utilizarse en niños menores de 12 años ni en adolescentes mayores de 12 años y que pesen menos de 35 kg",
  "classe": "Erro clínico"
 },
 {
  "id": "domperidona",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Prolongamento do QT, alterações eletrolíticas significativas, doença cardíaca (IC); IH moderada/grave; prolactinoma; hemorragia ou obstrução GI; associação com inibidores potentes do CYP3A4 ou fármacos que prolongam o QT.",
  "proposto": "Hipersensibilidade; prolactinoma; hemorragia, obstrução mecânica ou perfuração GI; IH moderada ou grave; prolongamento conhecido dos intervalos de condução cardíaca (QTc), alterações eletrolíticas significativas ou cardiopatia (ex.: IC); associação com fármacos que prolongam o QT (exceto apomorfina) ou com inibidores potentes do CYP3A4; feocromocitoma (confirmado ou suspeito).",
  "rcm_secao": "4.3",
  "citacao": "confirmación o sospecha de feocromocitoma debido al riesgo de episodios graves de hipertensión.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "domperidona",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada no leite (<0,1% da dose materna); efeitos adversos, sobretudo cardíacos, não podem ser excluídos. Decidir entre interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "No se puede descartar la aparición de efectos adversos, en particular efectos cardíacos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "domperidona",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Usar só se os benefícios esperados justificarem (dados limitados; toxicidade reprodutiva em ratos com dose tóxica materna).",
  "rcm_secao": "4.6",
  "citacao": "Motilium debe ser únicamente utilizado durante el embarazo cuando los beneficios terapéuticos esperados lo justifiquen.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lactulose",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Obstipação; encefalopatia hepática (tratamento e prevenção).",
  "proposto": "Tratamento da obstipação; amolecimento das fezes e facilitação da defecação em doenças do reto e ânus (hemorroidas, fissura anal, fístulas, abcessos anais, úlceras solitárias, pós-cirurgia retoanal); tratamento e prevenção da encefalopatia hepática portossistémica.",
  "rcm_secao": "4.1",
  "citacao": "Ablandamiento de las heces y facilitación de la defecación en pacientes con entidades nosológicas que afecten al recto y ano",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lactulose",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "Obstipação: 15–30 mL/dia (até 45 mL), ajustar.\nEncefalopatia hepática: 20–30 mL 2–4×/dia, titulando para 2–3 dejeções moles/dia; enema de retenção 300 mL em 700 mL de água.",
  "proposto": "Obstipação (adultos): inicial 10–30 g/dia (15–45 mL), manutenção 10–20 g/dia (15–30 mL), 1 toma ou 2; efeito em 2–3 dias.\nEncefalopatia hepática: inicial 20–30 g (30–45 mL) 3–4×/dia; manutenção para 2–3 dejeções moles/dia.\nEnema de retenção 300 mL em 700 mL de água (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "La dosis inicial es de 20 – 30 g, que corresponden a 30 - 45 ml de solución oral, administrados de 3 a 4 veces al día.",
  "classe": "Erro clínico"
 },
 {
  "id": "lactulose",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "<1 ano: 5 mL/dia; 1–6 anos: 5–10 mL; 7–14 anos: 10–15 mL.",
  "proposto": "Obstipação (manutenção): >14 anos 15–30 mL/dia (inicial até 45 mL); 7–14 anos 10–15 mL/dia (inicial 15 mL); 1–6 anos 5–10 mL/dia; <1 ano até 5 mL/dia. Encefalopatia hepática: segurança e eficácia não estabelecidas.",
  "rcm_secao": "4.2",
  "citacao": "La seguridad y eficacia en población pediátrica (de recién nacidos a 18 años) con encefalopatía portosistémica no se ha establecido.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lactulose",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Galactosemia; obstrução ou perfuração GI.",
  "proposto": "Hipersensibilidade à lactulose, excipientes ou resíduos (sulfitos) de fabrico; galactosemia; obstrução, perfuração ou risco de perfuração GI.",
  "rcm_secao": "4.3",
  "citacao": "Obstrucción, perforación o riesgo de perforación gastrointestinal.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lactulose",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Pode ser usada se necessário (exposição sistémica insignificante).",
  "rcm_secao": "4.6",
  "citacao": "Se puede considerar el uso de lactulosa durante la lactancia en caso necesario.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "macrogol",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Obstipação crónica; fecaloma; preparação intestinal para colonoscopia ou cirurgia (formulações próprias).",
  "proposto": "Tratamento da obstipação crónica; resolução de fecaloma (obstipação refratária com carga fecal no reto e/ou cólon) (Movicol). Casenlax (macrogol 4000): tratamento sintomático da obstipação em adultos e crianças >8 anos (máx. 3 meses em crianças).\nPreparação intestinal para colonoscopia ou cirurgia (formulações próprias; não consta dos RCM consultados; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento sintomático del estreñimiento en adultos y niños mayores de 8 años.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "macrogol",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "Obstipação: 1–2 saquetas/dia (Movicol 13,8 g ou Forlax 10 g).\nFecaloma: 8 saquetas de Movicol/dia durante até 3 dias.\nPreparação: conforme produto.",
  "proposto": "Obstipação crónica: Movicol 1–3 saquetas/dia em doses divididas (uso prolongado: 1–2/dia), tratamento normalmente ≤2 semanas, repetível; Casenlax/Forlax 10 g: 1–2 saquetas/dia, de manhã (dose pode ser 1 saqueta em dias alternados). Cada saqueta de Movicol em 125 mL de água.\nFecaloma: Movicol 8 saquetas/dia, todas em 6 h, até 3 dias; se função cardiovascular comprometida, dividir (máx. 2 saquetas por hora).\nPreparação: conforme produto.",
  "rcm_secao": "4.2",
  "citacao": "Adultos, adolescentes y personas de edad avanzada: 8 sobres al día. Todos deberán consumirse dentro de un periodo de tiempo de 6 horas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "macrogol",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "Movicol Pediátrico ≥2 anos (6,9 g); Forlax 4 g ≥6 meses.",
  "proposto": "Movicol: <12 anos não recomendado (existem apresentações pediátricas: Movicol Pediátrico ≥2 anos, 6,9 g). Casenlax 10 g: crianças >8 anos, 1–2 saquetas/dia (1 em dias alternados), máx. 3 meses. Forlax 4 g ≥6 meses: confirmar no RCM.",
  "rcm_secao": "4.2",
  "citacao": "Niños (menores de 12 años): No recomendado. Existen presentaciones de Movicol para niños.",
  "classe": "A confirmar"
 },
 {
  "id": "macrogol",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Obstrução ou perfuração intestinal; íleo; doença inflamatória intestinal grave; megacólon tóxico.",
  "proposto": "Obstrução ou perfuração intestinal por alterações estruturais ou funcionais da parede, íleo; inflamação aguda do trato intestinal (doença de Crohn, colite ulcerosa, megacólon tóxico); hipersensibilidade. Casenlax: também dor abdominal de causa indeterminada e DII grave/megacólon com estenose sintomática; contém dióxido de enxofre (reações alérgicas e broncospasmo).",
  "rcm_secao": "4.3",
  "citacao": "Síndromes abdominales dolorosos de causa indeterminada.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "macrogol",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Pode ser utilizado durante a amamentação (exposição sistémica insignificante).",
  "rcm_secao": "4.6",
  "citacao": "Movicol puede ser utilizado durante la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisacodilo",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Obstipação ocasional; preparação intestinal para exames.",
  "proposto": "Alívio sintomático da obstipação ocasional em adultos, adolescentes e crianças >10 anos (comprimidos também 2–10 anos).\nPreparação intestinal para exames (não consta dos RCM consultados; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Alivio sintomático del estreñimiento ocasional para adultos, adolescentes y niños mayores de 10 años.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisacodilo",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Obstrução intestinal, abdómen agudo, doença inflamatória intestinal aguda, desidratação grave.",
  "proposto": "Hipersensibilidade; dor abdominal de origem desconhecida; obstrução intestinal; íleo paralítico; apendicite; perfuração intestinal; hemorragia digestiva; doença inflamatória intestinal (colite ulcerosa, Crohn); perturbações hidroeletrolíticas (desidratação); crianças <2 anos (comprimidos) ou <10 anos (supositório 10 mg); supositório: hemorroidas e/ou fissuras anais.",
  "rcm_secao": "4.3",
  "citacao": "Trastornos del metabolismo hídrico y electrolítico.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisacodilo",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "Oral: 5–10 mg ao deitar (efeito em 6–12 h).\nSupositório: 10 mg (efeito em 15–60 min).",
  "proposto": "Oral: 5–10 mg ao deitar (efeito em ~10 h); começar pela dose mais baixa; não tomar com leite, antiácidos ou IBP.\nSupositório: 10 mg/dia (efeito em 10–30 min).\nReavaliar se sem dejeção 12 h após a dose máxima ou sintomas >7 dias.",
  "rcm_secao": "4.2",
  "citacao": "1 – 2 comprimidos (5 mg – 10 mg de bisacodilo) al día antes de acostarse.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisacodilo",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "4–10 anos: 5 mg; supositório 5 mg.",
  "proposto": "Comprimidos: >10 anos 5–10 mg ao deitar; 2–10 anos 5 mg (obstipação crónica só sob supervisão médica); <2 anos contraindicado. Supositório 10 mg: só ≥10 anos (supositório 5 mg: confirmar no RCM do produto).",
  "rcm_secao": "4.2",
  "citacao": "Niños de 2 a 10 años: 1 comprimido (5 mg de bisacodilo) al día antes de acostarse.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisacodilo",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Utilizável ocasionalmente.",
  "proposto": "Não deve ser administrado na gravidez, exceto se os benefícios superarem os riscos (dados insuficientes; absorção pequena).",
  "rcm_secao": "4.6",
  "citacao": "el bisacodilo no debe ser administrado durante el embarazo, excepto cuando el médico estime que los beneficios superen los posibles riesgos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisacodilo",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Pode ser administrado durante a amamentação (o metabolito ativo e os glucuronidos não são excretados no leite).",
  "rcm_secao": "4.6",
  "citacao": "DulcoLax puede administrarse durante la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "plantago-ovata",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Obstipação (sobretudo com dieta pobre em fibra); síndrome do intestino irritável; hemorroidas e fissura anal (amolecimento das fezes); diarreia ligeira.",
  "proposto": "Tratamento sintomático da obstipação; facilitar a defecação em evacuações dolorosas (pós-cirurgia retal/anal, fissuras anais, hemorroides).\nSíndrome do intestino irritável; diarreia ligeira (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Para facilitar la deposición de las heces en casos de deposiciones dolorosas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "plantago-ovata",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "1 saqueta 1–3×/dia com bastante água.",
  "proposto": "Adultos e crianças >12 anos: 1 saqueta (3,5 g) 2–3×/dia (7–11 g/dia de casca de ispágula), com ≥200 mL de água fria seguidos de outro copo; 1–2 L de líquidos por dia; não imediatamente antes de deitar.",
  "rcm_secao": "4.2",
  "citacao": "7-11 g de Ispaghula husk al día (lo que equivale a 1 sobre de 2 a 3 veces al día)",
  "classe": "A confirmar"
 },
 {
  "id": "plantago-ovata",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "6–12 anos: metade da dose.",
  "proposto": "6–12 anos: 3–8 g/dia (1 saqueta 1–2×/dia); <6 anos: não recomendado.",
  "rcm_secao": "4.2",
  "citacao": "Niños de 6 a 12 años de edad 3-8 g de Ispaghula husk al día",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "plantago-ovata",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Obstrução intestinal, fecaloma, disfagia, estenoses GI.",
  "proposto": "Hipersensibilidade; obstrução intestinal (possível ou existente), estenose do trato digestivo, impactação fecal, atonia do cólon, íleo, paralisia intestinal ou megacólon; doenças do esófago e cárdia; dificuldades de deglutição; dor abdominal, náuseas ou vómitos; diabetes mellitus difícil de regular; hemorragia retal não diagnosticada; impossibilidade de defecar após laxante.",
  "rcm_secao": "4.3",
  "citacao": "Diabetes mellitus difícil de regular.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "plantago-ovata",
  "ficheiro": "edicao/g06.json",
  "campo": "intx",
  "atual": "Reduz absorção de fármacos tomados simultaneamente (separar 1–2 h).",
  "proposto": "Digitálicos e sais de lítio: tomar ≥1 h antes da ispágula (associação não recomendada). Antidiarreicos e inibidores da motilidade (difenoxilato, loperamida, opioides): não associar (risco de obstrução intestinal). Reduz a absorção de outros fármacos (confirmar intervalo em 4.5).",
  "rcm_secao": "4.5",
  "citacao": "No administrar conjuntamente con antidiarreicos y productos inhibidores de la motilidad intestinal (difenoxilato, loperamida, opiáceos…)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "plantago-ovata",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Laxante de 1.ª linha na gravidez.",
  "proposto": "Pode ser utilizada se a alteração da dieta não for possível; preferível a outros laxantes; não exceder as doses.",
  "rcm_secao": "4.6",
  "citacao": "El uso de este medicamento debería utilizarse antes que otros laxantes",
  "classe": "Formato"
 },
 {
  "id": "loperamida",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Diarreia aguda não complicada (incluindo diarreia do viajante sem febre nem sangue); diarreia crónica (sintomático).",
  "proposto": "Tratamento sintomático da diarreia aguda (ocasional) em adultos e crianças >12 anos.\nDiarreia crónica (sintomático) e diarreia do viajante sem febre nem sangue (não constam do RCM lido; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "para el tratamiento sintomático de la diarrea aguda (ocasional)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "loperamida",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "4 mg inicial, depois 2 mg após cada dejeção não formada (máx. 16 mg/dia; sem prescrição 12 mg/dia). Diarreia do viajante: até 2 dias, associar antibiótico se moderada a grave.",
  "proposto": "Adultos: 4 mg inicial, depois 2 mg após cada dejeção diarreica; máx. 16 mg/dia (8 cápsulas); suspender se sem melhoria em 48 h. Sem prescrição: máx. 12 mg/dia (não consta do RCM; confirmar). Diarreia do viajante: até 2 dias; associar antibiótico se moderada a grave (não consta do RCM; confirmar).\n>12 anos: 2 mg inicial e 2 mg após cada dejeção; máx. diário por peso (≥27 kg: 4 cápsulas; ≥34 kg: 5; ≥40 kg: 6; ≥47 kg: 7); duração máx. 2 dias.",
  "rcm_secao": "4.2",
  "citacao": "No tomar más de 8 cápsulas (16 mg de loperamida) al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "loperamida",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Diarreia com sangue ou febre alta (disenteria); colite pseudomembranosa ou associada a antibióticos; colite ulcerosa aguda; <2 anos (conforme RCM, <12 anos sem prescrição).",
  "proposto": "Hipersensibilidade; crianças <12 anos (cápsulas); como tratamento principal em disenteria aguda (sangue nas fezes e febre >38 °C), colite ulcerosa aguda, colite pseudomembranosa associada a antibióticos de largo espectro, enterocolite bacteriana por organismos invasivos (Salmonella, Shigella, Campylobacter); quando se deva evitar a inibição do peristaltismo (risco de sub-íleo, megacólon): suspender perante obstipação, distensão ou sub-íleo.",
  "rcm_secao": "4.3",
  "citacao": "Niños menores de 12 años de edad.",
  "classe": "A confirmar"
 },
 {
  "id": "loperamida",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "<12 anos: não recomendada sem orientação médica; <2 anos contraindicada.",
  "proposto": "Cápsulas: >12 anos, com limite diário por peso (ver posologia); <12 anos contraindicada (RCM Fortasec). Outras formulações (orodispersível): confirmar no RCM.",
  "rcm_secao": "4.2",
  "citacao": "Niños menores de 12 años de edad.",
  "classe": "A confirmar"
 },
 {
  "id": "loperamida",
  "ficheiro": "edicao/g06.json",
  "campo": "ih",
  "atual": "Precaução.",
  "proposto": "Precaução (redução do metabolismo de primeira passagem; risco de toxicidade do SNC).",
  "rcm_secao": "4.2",
  "citacao": "debe usarse con precaución en estos pacientes dada la reducción del metabolismo de primer paso",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "loperamida",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Evitar no 1.º trimestre.",
  "proposto": "Não recomendada durante a gravidez.",
  "rcm_secao": "4.6",
  "citacao": "No se recomienda administrar este medicamento durante el embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "loperamida",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não recomendada durante a amamentação (pequenas quantidades no leite).",
  "rcm_secao": "4.6",
  "citacao": "No se recomienda en mujeres en período de lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "loperamida",
  "ficheiro": "edicao/g06.json",
  "campo": "prec",
  "atual": "Não exceder dose máxima (cardiotoxicidade). Hidratação.",
  "proposto": "Tratamento apenas sintomático; reposição de líquidos e eletrólitos (sobretudo idosos). Não exceder a dose nem a duração (sobredosagem: prolongamento do QT, QRS, torsades de pointes, por vezes fatal; pode desmascarar síndrome de Brugada). Doentes com SIDA: suspender perante distensão abdominal. Abuso como substituto de opioides.",
  "rcm_secao": "4.4",
  "citacao": "Se han notificado acontecimientos cardiacos, como prolongación del intervalo QT, complejo QRS y torsades de pointes, asociados a sobredosis.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "racecadotril",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Diarreia aguda (adjuvante da reidratação), em adultos e crianças >3 meses.",
  "proposto": "Tratamento sintomático da diarreia aguda em adultos (cápsulas) e crianças (saquetas, com reidratação oral) quando o tratamento causal não é possível; se possível, pode ser complementar. Lactentes >3 meses (saquetas de 10 mg): confirmar no RCM.",
  "rcm_secao": "4.1",
  "citacao": "para el tratamiento sintomático de la diarrea aguda en el adulto cuando no es posible el tratamiento causal",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "racecadotril",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "100 mg inicial, depois 100 mg 3×/dia até 7 dias (parar após 2 dejeções normais).",
  "proposto": "Adultos: 100 mg inicialmente (qualquer hora), depois 100 mg 3×/dia, de preferência antes das refeições principais; até 2 dejeções normais; máx. 7 dias.",
  "rcm_secao": "4.2",
  "citacao": "El tratamiento no debe prolongarse más de 7 días.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "racecadotril",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "1,5 mg/kg/toma 3×/dia (saquetas de 10 mg <13 kg, 30 mg ≥13 kg).",
  "proposto": "Crianças ≥13 kg (saquetas 30 mg): 1,5 mg/kg/toma 3×/dia: 13–27 kg 1 saqueta de 30 mg 3×/dia; >27 kg 2 saquetas 3×/dia; até 2 dejeções normais, máx. 7 dias. <13 kg (saquetas 10 mg) e lactentes: confirmar no RCM; sem ensaios <3 meses.",
  "rcm_secao": "4.2",
  "citacao": "Niños de 13 kg a 27 kg: un sobre de 30 mg 3 veces al día",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "racecadotril",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não deve ser administrado durante a amamentação (sem dados sobre excreção no leite).",
  "rcm_secao": "4.6",
  "citacao": "este medicamento no debe administrarse a mujeres durante el periodo de lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "racecadotril",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Não recomendado.",
  "proposto": "Não administrar na gravidez (sem estudos clínicos específicos).",
  "rcm_secao": "4.6",
  "citacao": "racecadotrilo no debe administrarse a mujeres embarazadas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "butilescopolamina",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Espasmos e cólicas do trato GI, biliar e geniturinário; adjuvante em procedimentos diagnósticos; secreções terminais em cuidados paliativos.",
  "proposto": "Oral: alívio sintomático da dor abdominal ligeira a moderada associada a espasmos (cólicas) do trato GI em adultos e adolescentes >12 anos.\nInjetável: espasmos agudos do trato GI, biliar e geniturinário (cólica biliar e renal); adjuvante em procedimentos diagnósticos e terapêuticos em que o espasmo é um problema (endoscopia gastroduodenal, radiologia), adultos e adolescentes >12 anos, crianças e lactentes.\nSecreções terminais em cuidados paliativos (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Espasmos agudos del tracto gastrointestinal, biliar y genitourinario, incluyendo cólico biliar y renal",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "butilescopolamina",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Glaucoma de ângulo fechado não tratado; retenção urinária com obstrução; taquiarritmias; megacólon; miastenia gravis; íleo paralítico.",
  "proposto": "Hipersensibilidade; glaucoma de ângulo fechado não tratado; hipertrofia da próstata; retenção urinária por patologia uretroprostática; estenose mecânica do trato GI; estenose do piloro; íleo paralítico ou obstrutivo; taquicardia; megacólon; miastenia gravis. Via IM contraindicada em doentes sob anticoagulantes (hematomas): usar via SC ou IV.",
  "rcm_secao": "4.3",
  "citacao": "Buscopresc administrada por inyección intramuscular está contraindicada en pacientes que están siendo tratados con medicamentos anticoagulantes",
  "classe": "Erro clínico"
 },
 {
  "id": "butilescopolamina",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "Oral: 10–20 mg 3–5×/dia.\nIV/IM/SC: 20 mg, repetir (máx. 100 mg/dia).\nPaliativos (secreções): 20 mg SC cada 4–8 h ou 60–120 mg/24 h em perfusão.",
  "proposto": "Oral: 10–20 mg (1–2 comprimidos) 3–5×/dia; máx. 100 mg/dia; reavaliar se a dor persistir >3 dias.\nIV lenta/IM/SC: 20–40 mg, várias vezes ao dia (máx. 100 mg/dia).\nPaliativos (secreções): 20 mg SC de 4–8 h ou 60–120 mg/24 h em perfusão (não consta do RCM; 120 mg/24 h excede o máximo de 100 mg/dia do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "La dosis diaria máxima no debe sobrepasar los 100 mg.",
  "classe": "A confirmar"
 },
 {
  "id": "butilescopolamina",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "≥6 anos: 10 mg 3×/dia.",
  "proposto": "Oral: <6 anos não indicado; 6–12 anos só sob supervisão médica (10 mg 3×/dia: não consta do RCM; confirmar). Injetável: crianças e lactentes, casos graves: 0,3–0,6 mg/kg IV lenta/IM/SC várias vezes ao dia; máx. 1,5 mg/kg/dia.",
  "rcm_secao": "4.2",
  "citacao": "La dosis diaria máxima no debe sobrepasar 1,5 mg/kg de peso corporal.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "butilescopolamina",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Não recomendado por precaução (dados limitados).",
  "rcm_secao": "4.6",
  "citacao": "no se recomienda el uso de este medicamento durante el embarazo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "butilescopolamina",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Informação insuficiente sobre excreção no leite; anticolinérgicos podem inibir a lactação; preferível evitar.",
  "rcm_secao": "4.6",
  "citacao": "es preferible evitar el uso de Buscopresc durante el embarazo y la lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "mebeverina",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "200 mg 2×/dia (LP) ou 135 mg 3×/dia, 20 min antes das refeições.",
  "proposto": "135 mg (1 comprimido) 3×/dia, ~20 min antes das refeições, com ≥100 mL de água, sem mastigar; sem limite de duração. Cápsulas LP 200 mg 2×/dia: confirmar no RCM do produto.",
  "rcm_secao": "4.2",
  "citacao": "Un comprimido, 3 veces al día, (correspondiente a 135 mg x 3) aproximadamente 20 minutos antes de las comidas.",
  "classe": "A confirmar"
 },
 {
  "id": "mebeverina",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Íleo paralítico.",
  "proposto": "Hipersensibilidade à mebeverina ou a algum excipiente. (Íleo paralítico: não consta de 4.3 do RCM Duspatalin 135; confirmar.)",
  "rcm_secao": "4.3",
  "citacao": "Hipersensibilidad al principio activo o a alguno de los excipientes incluidos en la sección 6.1.",
  "classe": "A confirmar"
 },
 {
  "id": "mebeverina",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "Não recomendada.",
  "proposto": "Não recomendada em <18 anos (sem dados de segurança e eficácia).",
  "rcm_secao": "4.2",
  "citacao": "No se recomienda la administración de este medicamento a niños y adolescentes menores de 18 años",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "mebeverina",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Não se recomenda durante a gravidez (dados limitados ou inexistentes).",
  "rcm_secao": "4.6",
  "citacao": "No se recomienda utilizar Duspatalin durante el embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "mebeverina",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretada no leite; não deve ser administrada durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "Duspatalin no se debe administrar durante la lactanc",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "mebeverina",
  "ficheiro": "edicao/g06.json",
  "campo": "intx",
  "atual": "Sem interações relevantes.",
  "proposto": "Sem estudos de interação, exceto com álcool (sem interação).",
  "rcm_secao": "4.5",
  "citacao": "No se han realizado estudios de interacción con otros medicamentos, salvo con alcohol.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "mebeverina",
  "ficheiro": "edicao/g06.json",
  "campo": "ea",
  "atual": "Raros: reações cutâneas, angioedema.",
  "proposto": "Frequência desconhecida: reações alérgicas (sobretudo cutâneas): urticária, angioedema, edema facial, exantema; hipersensibilidade (reações anafiláticas).",
  "rcm_secao": "4.8",
  "citacao": "Urticaria, angioedema, edema facial, exantema.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-otilonio",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Síndrome do intestino irritável; espasmos dolorosos do cólon.",
  "proposto": "Tratamento de estados espásticos e discinesias gastrointestinais em adultos (incl. síndrome do intestino irritável: não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Otilonio comprimidos recubiertos con película está indicado para el tratamiento de estados espásticos y discinesias gastrointestinales en adultos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-otilonio",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "40 mg 2–3×/dia antes das refeições.",
  "proposto": "40 mg 2–3×/dia, 20 min antes das refeições, com meio copo de água; duração máxima 4 semanas.",
  "rcm_secao": "4.2",
  "citacao": "La duración máxima del tratamiento es de 4 semanas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-otilonio",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Hipersensibilidade.",
  "proposto": "Hipersensibilidade ao brometo de otilónio ou a algum excipiente; obstrução intestinal.",
  "rcm_secao": "4.3",
  "citacao": "Obstrucción intestinal.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-otilonio",
  "ficheiro": "edicao/g06.json",
  "campo": "prec",
  "atual": "Glaucoma, hiperplasia prostática, estenose pilórica (efeito anticolinérgico local).",
  "proposto": "Precaução em doentes polimedicados ou idosos, glaucoma, hipertrofia da próstata, estenose pilórica, IH ou IR, taquicardia, IC, hipertiroidismo, colite ulcerosa e refluxo esofágico.",
  "rcm_secao": "4.4",
  "citacao": "pacientes con glaucoma, hipertrofia de próstata, estenosis pilórica, insuficiencia hepática o renal, taquicardia, insuficiencia cardíaca, hipertiroidismo, colitis ulcerosa y reflujo esofágico",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-otilonio",
  "ficheiro": "edicao/g06.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Precaução (sem recomendação de ajuste no RCM).",
  "rcm_secao": "4.4",
  "citacao": "insuficiencia hepática o renal",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-otilonio",
  "ficheiro": "edicao/g06.json",
  "campo": "ih",
  "atual": "Sem ajuste.",
  "proposto": "Precaução (sem recomendação de ajuste no RCM).",
  "rcm_secao": "4.4",
  "citacao": "insuficiencia hepática o renal",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-otilonio",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "Não recomendado.",
  "proposto": "Não deve ser usado em crianças e adolescentes (não estudado).",
  "rcm_secao": "4.2",
  "citacao": "el producto no debe emplearse en niños ni adolescentes",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-otilonio",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Não se recomenda durante a gravidez (sem dados).",
  "rcm_secao": "4.6",
  "citacao": "No se recomienda utilizar este medicamento durante el embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-otilonio",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite; não se recomenda durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "No se recomienda el uso de este medicamento durante la lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "messalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Colite ulcerosa ligeira a moderada (indução e manutenção); doença de Crohn ileocólica ligeira (eficácia limitada).",
  "proposto": "Colite ulcerosa ligeira a moderada: tratamento da fase aguda (granulado/outras formulações) e manutenção da remissão (comprimidos 1 g: só manutenção).\nDoença de Crohn ileocólica ligeira (não consta dos RCM Pentasa lidos; confirmar no RCM de cada formulação).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento de mantenimiento de la colitis ulcerosa.",
  "classe": "A confirmar"
 },
 {
  "id": "messalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "Colite ulcerosa ativa: 2,4–4,8 g/dia oral (1×/dia possível) + 1 g/dia retal.\nManutenção: 1,5–2,4 g/dia.\nProctite: supositório 1 g/dia.",
  "proposto": "Colite ulcerosa ativa: dose individualizada até 4 g/dia, em toma única ou dividida em 2–4 doses (Pentasa granulado); 2,4–4,8 g/dia e 1 g/dia retal: confirmar no RCM de cada produto.\nManutenção: 2 g/dia numa toma (Pentasa); 1,5–2,4 g/dia: confirmar no RCM de cada produto.\nProctite: supositório 1 g/dia (confirmar no RCM).",
  "rcm_secao": "4.2",
  "citacao": "Dosis ajustada individualmente, hasta 4 g de mesalazina una vez al día o dividida en 2-4 dosis.",
  "classe": "A confirmar"
 },
 {
  "id": "messalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "≥6 anos: 30–50 mg/kg/dia (ativa), 15–30 mg/kg/dia (manutenção).",
  "proposto": "≥6 anos: fase aguda 30–50 mg/kg/dia em doses divididas (máx. 75 mg/kg/dia, até 4 g/dia); manutenção 15–30 mg/kg/dia (máx. 2 g/dia); ≤40 kg metade da dose do adulto, >40 kg dose de adulto. <6 anos: segurança e eficácia não estabelecidas.",
  "rcm_secao": "4.2",
  "citacao": "Dosis máxima: 75 mg/kg/día a dosis divididas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "messalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "ir",
  "atual": "Contraindicada em IR grave; precaução em ligeira/moderada.",
  "proposto": "Não recomendado na IR (monitorizar creatinina sérica e urina por fita reativa, sobretudo no início); contraindicado na IR grave; suspender se a função renal se deteriorar.",
  "rcm_secao": "4.4",
  "citacao": "No se recomienda el uso de Pentasa en pacientes con insuficiencia renal.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "messalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "intx",
  "atual": "Azatioprina e mercaptopurina (mielotoxicidade); varfarina (↓ efeito); lactulose (↓ libertação).",
  "proposto": "Azatioprina, 6-mercaptopurina e tioguanina: maior mielossupressão (monitorizar leucócitos e ajustar tiopurinas). Varfarina: possível ↓ do efeito anticoagulante (evidência fraca). Outros nefrotóxicos: monitorizar a função renal com maior frequência. Lactulose (↓ libertação): não consta do RCM; confirmar.",
  "rcm_secao": "4.5",
  "citacao": "podría disminuir el efecto anticoagulante de la warfarina",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "messalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Utilizar com precaução na gravidez e só se o benefício superar o risco, por decisão do especialista (atravessa a placenta).",
  "rcm_secao": "4.6",
  "citacao": "Pentasa se debe utilizar con precaución durante el embarazo y la lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "messalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Mesalazina e acetil-mesalazina passam para o leite; precaução e só se o benefício superar o risco; se o lactente tiver diarreia, interromper a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "En caso de que el lactante presente diarrea, la lactancia deberá interrumpirse.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfassalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Colite ulcerosa; doença de Crohn cólica; artrite reumatoide e espondiloartrites (formulação gastrorresistente).",
  "proposto": "Colite ulcerosa (tratamento de episódios agudos e manutenção da remissão); doença de Crohn ativa.\nArtrite reumatoide e espondiloartrites (formulação gastrorresistente; não consta da FT lida; confirmar no RCM da formulação EN).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento de los episodios agudos y mantenimiento de la remisión de la colitis ulcerosa. Tratamiento de la enfermedad de Crohn activa.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfassalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "Colite ulcerosa: 1–2 g 4×/dia na fase ativa; manutenção 500 mg 4×/dia.\nArtrite reumatoide: 500 mg/dia, aumentar semanalmente até 1 g 2–3×/dia.",
  "proposto": "Colite ulcerosa, fase aguda: ataque grave 1–2 g/dia (2–4 comprimidos) em 2–4 tomas; ataque ligeiro a moderado 1 g/dia em 2 tomas; aumentar gradualmente nas primeiras semanas em doentes sem tratamento prévio.\nManutenção: 1 g/dia em 2 tomas (indefinidamente; em agravamento 1–2 g/dia em 2–4 tomas).\nArtrite reumatoide (formulação EN): 500 mg/dia, aumentar semanalmente até 1 g 2–3×/dia (não consta da FT lida; confirmar no RCM).",
  "rcm_secao": "4.2",
  "citacao": "Ataques graves: 1.000 – 2.000 mg (2-4 comprimidos) al día divididos en 2-4 tomas al día.",
  "classe": "Erro clínico"
 },
 {
  "id": "sulfassalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "≥2 anos: 40–60 mg/kg/dia (ativa).",
  "proposto": "≥6 anos: fase aguda 40–60 mg/kg/dia em 3–6 tomas; profilaxia de recidivas 20–30 mg/kg/dia em 3–6 tomas (só se for possível com comprimidos inteiros). Contraindicada <2 anos (kernicterus).",
  "rcm_secao": "4.2",
  "citacao": "Uso en niños (a partir de 6 años): 40-60 mg/kg/día divididos en 3-6 tomas.",
  "classe": "Erro clínico"
 },
 {
  "id": "sulfassalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Hipersensibilidade a sulfonamidas ou salicilatos; porfíria; obstrução intestinal ou urinária.",
  "proposto": "Hipersensibilidade à sulfassalazina, aos seus metabolitos, a sulfonamidas ou salicilatos ou a excipientes; porfíria aguda intermitente; obstrução intestinal ou urinária; crianças <2 anos (kernicterus).",
  "rcm_secao": "4.3",
  "citacao": "Niños menores de 2 años por el riesgo de Kernicterus.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfassalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "ir",
  "atual": "Precaução; evitar em IR grave.",
  "proposto": "Não administrar na IR, salvo se o benefício compensar o risco; avaliar função renal e urina ao início e mensalmente nos primeiros 3 meses.",
  "rcm_secao": "4.4",
  "citacao": "Sulfasalazina no deberá administrarse a pacientes con deterioro de la función hepática o renal o con discrasias sanguíneas, a menos que el beneficio potencial para el paciente compense el riesgo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfassalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "ih",
  "atual": "Precaução.",
  "proposto": "Não administrar na IH, salvo se o benefício compensar o risco; provas hepáticas a cada 2 semanas nos primeiros 3 meses.",
  "rcm_secao": "4.4",
  "citacao": "Sulfasalazina no deberá administrarse a pacientes con deterioro de la función hepática o renal",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfassalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "intx",
  "atual": "Azatioprina e mercaptopurina (mielotoxicidade); reduz absorção de digoxina e ácido fólico; metotrexato.",
  "proposto": "Ácido fólico: inibição da absorção e do metabolismo (administrar ácido fólico ou folínico). Digoxina: ↓ absorção. Antibióticos (ampicilina, neomicina, rifamicina, etambutol): podem reduzir o efeito da sulfassalazina. Ferro (confirmar efeito em 4.5). Azatioprina/mercaptopurina (mielotoxicidade) e metotrexato: confirmar em 4.5.",
  "rcm_secao": "4.5",
  "citacao": "Digoxina / Se han descrito casos de reducción en la absorción de digoxina",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfassalazina",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Utilizável (com ácido fólico 5 mg).",
  "proposto": "A confirmar (secção 4.6 ausente da FT consultada). Suplementar com ácido fólico.",
  "rcm_secao": "4.6",
  "citacao": "",
  "classe": "A confirmar"
 },
 {
  "id": "budesonida-oral",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Doença de Crohn ileal e/ou cólon ascendente ligeira a moderada; colite microscópica; colite ulcerosa ligeira a moderada (MMX); hepatite autoimune (Budenofalk).",
  "proposto": "Indução da remissão na doença de Crohn ligeira a moderada com envolvimento do íleo e/ou cólon ascendente; indução da remissão na colite microscópica ativa (adultos ≥18 anos).\nColite ulcerosa ligeira a moderada (MMX) e hepatite autoimune (Budenofalk): não constam dos RCM lidos; confirmar no RCM de cada produto.",
  "rcm_secao": "4.1",
  "citacao": "Inducción de la remisión de colitis microscópica.",
  "classe": "A confirmar"
 },
 {
  "id": "budesonida-oral",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "Crohn e colite microscópica: 9 mg/dia de manhã durante 8 semanas, depois reduzir.\nColite ulcerosa (MMX): 9 mg/dia até 8 semanas.",
  "proposto": "Crohn e colite microscópica: 9 mg/dia numa toma de manhã (Intestifalk Uno: ~30 min antes do pequeno-almoço), até 8 semanas; efeito completo em 2–4 semanas (colite microscópica: remissão em 2–6 semanas). Não suspender abruptamente: reduzir (Intestifalk Uno: dias alternados durante 2 semanas).\nColite ulcerosa (MMX): 9 mg/dia até 8 semanas (não consta dos RCM lidos; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "La duración del tratamiento debe limitarse a 8 semanas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-oral",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "≥8 anos (Crohn): uso especializado.",
  "proposto": "Crohn ativo ≥8 anos e >25 kg: 9 mg/dia de manhã até 8 semanas (experiência limitada; Entocord cápsulas); colite microscópica: não estabelecida. Intestifalk Uno granulado: não recomendado em crianças e adolescentes.",
  "rcm_secao": "4.2",
  "citacao": "La dosis diaria recomendada en niños de 8 años de edad en adelante, con un peso corporal de más de 25 kg",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-oral",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Cirrose hepática (↑ biodisponibilidade sistémica, conforme formulação).",
  "proposto": "Hipersensibilidade; cirrose hepática (Intestifalk Uno; no RCM Entocord apenas hipersensibilidade).",
  "rcm_secao": "4.3",
  "citacao": "Intestifalk Uno 9 mg granulado no se debe adinistrar en caso de pacientes con: ... cirrosis hepática.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-oral",
  "ficheiro": "edicao/g06.json",
  "campo": "prec",
  "atual": "Elevado efeito de primeira passagem; inibidores do CYP3A4 aumentam exposição.",
  "proposto": "Efeitos de corticoide sistémico possíveis (Cushing, glaucoma, supressão suprarrenal ao substituir corticoide sistémico): precaução em infeção/tuberculose, hipertensão, diabetes, osteoporose, úlcera péptica, glaucoma, cataratas. Inibidores do CYP3A4 aumentam várias vezes a exposição.",
  "rcm_secao": "4.4",
  "citacao": "Cuando se sustituye un tratamiento glucocorticosteroide sistémico con un mayor efecto sistémico por Entocord cápsulas, los pacientes podrían presentar supresión adrenocortical.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-oral",
  "ficheiro": "edicao/g06.json",
  "campo": "intx",
  "atual": "Inibidores potentes do CYP3A4 e toranja.",
  "proposto": "Cetoconazol, itraconazol, inibidores da protease do VIH (CYP3A4): aumentam várias vezes a exposição; evitar (se inevitável, intervalo máximo entre tomas e considerar reduzir a dose). Estrogénios/contracetivos orais: podem aumentar corticoides. Toranja: confirmar em 4.5.",
  "rcm_secao": "4.5",
  "citacao": "Debe evitarse esta combinación ya que no hay datos que avalen una recomendación de posología.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-oral",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Usar só se necessária.",
  "proposto": "Evitar, salvo se imprescindível; ponderar benefício materno/risco fetal (anomalias de desenvolvimento em animais).",
  "rcm_secao": "4.6",
  "citacao": "debe evitarse su administración durante el embarazo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-oral",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada no leite; com doses terapêuticas só são previsíveis efeitos menores no lactente (dose estimada ~0,3% da materna). Decidir sobre interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "solo son previsibles efectos menores en el lactante",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-ursodesoxicolico",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Colangite biliar primária; dissolução de cálculos biliares de colesterol radiotransparentes em vesícula funcionante; colestase intra-hepática da gravidez (off-label); prevenção de litíase após cirurgia bariátrica.",
  "proposto": "Adultos: dissolução de cálculos biliares de colesterol radiotransparentes (preferencialmente ≤2 cm) em vesícula funcionante, em doentes que recusam ou não têm indicação cirúrgica; adjuvante antes e depois da litotrícia; colangite biliar primária.\nCrianças e adolescentes 6–18 anos: doença hepatobiliar associada à fibrose quística.\nColestase intra-hepática da gravidez e prevenção de litíase após cirurgia bariátrica: não constam dos RCM lidos (off-label); confirmar.",
  "rcm_secao": "4.1",
  "citacao": "Colangitis biliar primaria (CBP, también conocida como cirrosis biliar primaria).",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-ursodesoxicolico",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "Colangite biliar primária: 13–15 mg/kg/dia em 2–4 tomas ou ao deitar.\nDissolução de cálculos: 8–12 mg/kg/dia ao deitar (6–24 meses).",
  "proposto": "Dissolução de cálculos: 8–10 mg/kg/dia, em 2 tomas após o pequeno-almoço e o jantar ou ao deitar; 6 meses a 2 anos; manter 3–4 meses após dissolução confirmada por ecografia.\nColangite biliar primária (estádios I–III): 12–16 mg/kg/dia, em doses divididas nos 3 primeiros meses; depois, se a função hepática melhorar, toma única à noite.",
  "rcm_secao": "4.2",
  "citacao": "La dosis diaria depende del peso corporal y oscila entre 12 y 16 mg/kg  de peso corporal de ácido ursodesoxicólico.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-ursodesoxicolico",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "Atresia biliar e outras colestases: uso especializado.",
  "proposto": "Fibrose quística (6–18 anos): 20 mg/kg/dia em 2–3 doses, podendo subir até 30 mg/kg/dia. Atresia biliar com portoenterostomia falhada ou sem recuperação do fluxo biliar: contraindicado.",
  "rcm_secao": "4.2",
  "citacao": "20 mg/kg/día de ácido ursodesoxicólico en 2 a 3 dosis divididas, con un aumento de hasta 30 mg/kg/día si es necesario.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-ursodesoxicolico",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Colecistite ou colangite aguda; obstrução biliar; vesícula não funcionante; cálculos calcificados; cólicas biliares frequentes.",
  "proposto": "Hipersensibilidade ao ácido ursodesoxicólico/ácidos biliares ou a excipientes; inflamação aguda da vesícula ou vias biliares; oclusão das vias biliares; episódios frequentes de cólica biliar; cálculos calcificados radiopacos; deterioração da contratilidade da vesícula; úlceras gástricas ou duodenais ativas; crianças com atresia biliar com portoenterostomia falhada.",
  "rcm_secao": "4.3",
  "citacao": "Úlceras gástricas y duodenales activas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-ursodesoxicolico",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Usado na colestase intra-hepática da gravidez (off-label).",
  "proposto": "Não utilizar na gravidez salvo se claramente necessário (toxicidade reprodutiva em animais na fase inicial). Mulheres em idade fértil: contraceção fiável não hormonal ou com baixa dose de estrogénio; excluir gravidez antes de iniciar. (Uso na colestase intra-hepática da gravidez: não consta do RCM; confirmar.)",
  "rcm_secao": "4.6",
  "citacao": "ácido ursodesoxicólico no debe utilizarse durante el embarazo a menos que sea claramente necesario",
  "classe": "Erro clínico"
 },
 {
  "id": "acido-ursodesoxicolico",
  "ficheiro": "edicao/g06.json",
  "campo": "prec",
  "atual": "Provas hepáticas nos primeiros meses.",
  "proposto": "Contracetivos orais hormonais podem aumentar a litíase biliar. Monitorizar o tamanho dos cálculos (ecografia/radiografia a cada 3–4 meses ou 6 meses). Provas hepáticas nos primeiros meses (confirmar em 4.4).",
  "rcm_secao": "4.6",
  "citacao": "los anticonceptivos orales hormonales pueden aumentar la litiasis biliar",
  "classe": "A confirmar"
 },
 {
  "id": "pancreatina",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "25 000–50 000 U de lipase por refeição principal e 10 000–25 000 U por merenda; ajustar pela esteatorreia.",
  "proposto": "Individualizar; começar pela dose mais baixa e aumentar gradualmente. Durante ou imediatamente após as refeições, cápsulas inteiras com líquido.\nFibrose quística: 500 U de lipase/kg/refeição (adolescentes e adultos); máx. 2500 U/kg/refeição, 10 000 U/kg/dia ou 4000 U/g de gordura ingerida.\nOutras causas de insuficiência pancreática exócrina (adultos): ~25 000–80 000 U de lipase por refeição principal e metade por merenda; ajustar pela esteatorreia.",
  "rcm_secao": "4.2",
  "citacao": "La dosis necesaria para una comida oscila entre alrededor de 25 000 a 80 000 U. Ph.Eur de lipasa y la mitad de la dosis individual para los refrigerios.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pancreatina",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "Fibrose quística: 1000–2500 U lipase/kg por refeição.",
  "proposto": "Fibrose quística: início com 1000 U de lipase/kg/refeição se <4 anos e 500 U/kg/refeição se ≥4 anos; máx. 2500 U/kg/refeição, 10 000 U/kg/dia ou 4000 U/g de gordura. Pode ser necessário usar cápsulas com menos unidades de lipase.",
  "rcm_secao": "4.2",
  "citacao": "500 U. Ph.Eur de lipasa por kilogramo de peso corporal por comida en niños a partir de cuatro años",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pancreatina",
  "ficheiro": "edicao/g06.json",
  "campo": "prec",
  "atual": "Tomar durante as refeições. Em fibrose quística evitar >10 000 U lipase/kg/dia.",
  "proposto": "Colonopatia fibrosante (estenose da válvula ileocecal e cólon) com doses altas na fibrose quística (sobretudo >10 000 U de lipase/kg/dia): avaliar sintomas abdominais novos. Reações anafiláticas raras. Tomar durante ou após as refeições, cápsulas inteiras.",
  "rcm_secao": "4.4",
  "citacao": "especialmente si el paciente toma más de 10 000 unidades de Ph.Eur  de lipasa por kilogramo de peso corporal al día",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pancreatina",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Pode ser utilizada se necessário para apoio nutricional adequado da grávida com insuficiência pancreática exócrina.",
  "rcm_secao": "4.6",
  "citacao": "Este producto medicinal se puede utilizar durante el embarazo si es necesario para proporcionar apoyo nutricional adecuado",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pancreatina",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Pode ser utilizada durante a amamentação (exposição sistémica insignificante).",
  "rcm_secao": "4.6",
  "citacao": "Kreon se puede utilizar durante la lactancia materna.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pancreatina",
  "ficheiro": "edicao/g06.json",
  "campo": "intx",
  "atual": "Sem interações relevantes (pode reduzir absorção de ácido fólico).",
  "proposto": "RCM: sem estudos de interação. (A redução da absorção de ácido fólico referida na ficha não consta do texto consultado; confirmar.)",
  "rcm_secao": "4.5",
  "citacao": "No se han realizado estudios de interacciones.",
  "classe": "A confirmar"
 },
 {
  "id": "saccharomyces-boulardii",
  "ficheiro": "edicao/g06.json",
  "campo": "ind",
  "atual": "Prevenção da diarreia associada a antibióticos; adjuvante na diarreia aguda.",
  "proposto": "Adultos e crianças >12 anos: tratamento sintomático de diarreias agudas inespecíficas; prevenção e tratamento sintomático da diarreia associada a antibióticos.",
  "rcm_secao": "4.1",
  "citacao": "para el tratamiento sintomático de las diarreas agudas inespecíficas y en la prevención y tratamiento sintomático de los procesos diarreicos producidos por la administración de antibióticos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "saccharomyces-boulardii",
  "ficheiro": "edicao/g06.json",
  "campo": "pos",
  "atual": "250–500 mg 1–2×/dia, durante o antibiótico e alguns dias após.",
  "proposto": "250–500 mg/dia distribuídos em 2 tomas (manhã e noite), de preferência antes das refeições, com a dose eficaz mais baixa; não misturar com bebidas ou alimentos muito quentes (>50 ºC), gelados ou com álcool. Reavaliar se a diarreia persistir >2 dias ou surgir sangue/febre.",
  "rcm_secao": "4.2",
  "citacao": "de 250 a 500 mg al día distribuidos en dos tomas (mañana y noche)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "saccharomyces-boulardii",
  "ficheiro": "edicao/g06.json",
  "campo": "ped",
  "atual": "Mesma dose (saquetas).",
  "proposto": "Cápsulas: >12 anos, dose de adulto. <12 anos: não indicado (cápsulas); saquetas: confirmar no RCM.",
  "rcm_secao": "4.1",
  "citacao": "en adultos y niños mayores de 12 años",
  "classe": "A confirmar"
 },
 {
  "id": "saccharomyces-boulardii",
  "ficheiro": "edicao/g06.json",
  "campo": "ci",
  "atual": "Cateter venoso central; imunodepressão grave; alergia a leveduras.",
  "proposto": "Hipersensibilidade ao princípio ativo ou aos excipientes; hipersensibilidade a leveduras (sobretudo Saccharomyces boulardii); doentes com cateter venoso central, em estado crítico ou imunodeprimidos (risco de fungemia).",
  "rcm_secao": "4.3",
  "citacao": "Pacientes con un catéter venoso central; pacientes en estado crítico o pacientes inmunodeprimidos, debido a un riesgo de fungemia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "saccharomyces-boulardii",
  "ficheiro": "edicao/g06.json",
  "campo": "intx",
  "atual": "Antifúngicos sistémicos ou orais inativam a levedura.",
  "proposto": "Não administrar com antifúngicos orais ou sistémicos (levedura viva). Não misturar com bebidas ou alimentos muito quentes (>50 ºC), gelados ou com álcool.",
  "rcm_secao": "4.5",
  "citacao": "No debe administrarse conjuntamente con tratamientos antifúngicos orales o sistémicos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "saccharomyces-boulardii",
  "ficheiro": "edicao/g06.json",
  "campo": "gr",
  "atual": "Dados limitados.",
  "proposto": "Sem dados; avaliar a relação benefício/risco antes de utilizar.",
  "rcm_secao": "4.6",
  "citacao": "hay que evaluar la relación beneficio/riesgo antes de tomar este medicamento durante el embarazo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "saccharomyces-boulardii",
  "ficheiro": "edicao/g06.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem dados; apesar de não ser absorvido, avaliar a relação benefício/risco antes de utilizar.",
  "rcm_secao": "4.6",
  "citacao": "es preferible evaluar la relación beneficio-riesgo antes de utilizarlo durante la lactancia",
  "classe": "Desatualizado/incompleto"
 }
]
```

## Aplicação no PR

- Aplicadas as propostas com citação, exceto: `int` (Fase 3), itens "A confirmar", `marcas`/`apres` e notas de formato sem texto.
- Fichas continuam **não validadas** até revisão do RG.
