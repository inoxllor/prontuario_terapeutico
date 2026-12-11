# Revisão das fichas de antidiabéticos (grupo 8) contra o RCM da EMA

**Data de consulta:** 11-12-2026 · **Âmbito:** 13 fichas — 11 em `edicao/g08.json` (`dapagliflozina`, `sitagliptina`, `linagliptina`, `dulaglutido`, `liraglutido`, `semaglutido`, `tirzepatida`, `pioglitazona`, `insulina-aspartico`, `insulina-degludec`, `insulina-lispro`) e 2 em `index.html` (`const B`, linhas 309–310: `empagliflozina`, `insulina-glargina`) · **Estado:** relatório para decisão humana; nenhuma ficha foi alterada. Todas as fichas continuam **não validadas** até aprovação do RG.

## Fontes e método

- RCM em português (Anexo I) dos PDF oficiais da EMA, extraídos com `pdftotext` em `/tmp/rcm/`: Forxiga, Jardiance, Januvia, Trajenta, Trulicity, Victoza, Ozempic, Rybelsus, Mounjaro, Actos, NovoRapid, Tresiba, Lantus, Humalog. URL-tipo: `https://www.ema.europa.eu/pt/documents/product-information/<marca>-epar-product-information_pt.pdf`.
- O PDF do Jardiance foi descarregado e extraído nesta sessão (`pdftotext -layout`); a primeira tentativa devolveu um ficheiro parcial (40 KB, 7 páginas) e a segunda o documento completo (Anexo I com 2116 linhas).
- Classes: **Erro clínico** (informação clínica errada ou perigosa face ao RCM), **Desatualizado/incompleto**, **Formato**. Cada proposta cita a secção do RCM e uma frase literal; as citações foram verificadas por correspondência de texto nos ficheiros extraídos (0 citações sem correspondência).
- Em todos os RCM lidos a secção 10 («Data da revisão do texto») está vazia, exceto Actos («08/2023»); o `fonte` proposto indica a última renovação da AIM quando existe, como contexto.
- Limitações: tabelas de 4.8 extraídas com colunas intercaladas; as frequências lidas com incerteza estão assinaladas em «A confirmar». RCM de Janumet, Jentadueto, Xigduo, Saxenda, Wegovy, Fiasp, NovoMix, Lyumjev, Humalog Mix, Xultophy, Toujeo e Abasaglar **não** foram lidos (marcas listadas nas fichas).
- Para `int`, os alvos propostos foram verificados contra ids, DCI normalizada/primeira palavra e tags existentes (todos resolvem). `levotiroxina` não tem alvo resolvível: fica só em `intx`.

## `dapagliflozina` — Dapagliflozina

**Ficheiro:** `edicao/g08.json` · **RCM usado:** Forxiga 5 mg e 10 mg comprimidos revestidos (`/tmp/rcm/forxiga.txt`). Secção 10 sem data; última renovação da AIM 28-08-2017. · **Estado:** não validada.

**Conforme com o RCM**

- `apres` (5 e 10 mg): coincide com a rubrica 1.
- `ci` (hipersensibilidade): coincide com 4.3.
- `pos` (10 mg 1×/dia nas três indicações): coincide com 4.2 (só formato).
- `ped` DM2 ≥10 anos: coincide com 4.2 (completar IC/DRC).

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/forxiga-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Forxiga (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.`.
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «Forxiga é indicado em adultos e crianças com idade igual ou superior a 10 anos para o tratamento da diabetes mellitus tipo 2»  
  Atual: `Diabetes tipo 2; insuficiência cardíaca (qualquer FE); doença renal crónica.`  
  Proposto: `Diabetes tipo 2 em adultos e crianças ≥10 anos (monoterapia se metformina inapropriada por intolerância; ou em associação com outros antidiabéticos); insuficiência cardíaca crónica sintomática (adultos); doença renal crónica (adultos).`
- `ea` — *Desatualizado/incompleto* — RCM 4.8 (Tabela 1): «As reações adversas mais frequentemente notificadas em todos os estudos clínicos foram as infeções genitais.»  
  Atual: `Infeções genitais micóticas, infeção urinária, poliúria, depleção de volume, hipotensão; cetoacidose diabética euglicémica (rara); gangrena de Fournier (rara); aumento inicial da creatinina.`  
  Proposto: `Muito frequente: hipoglicemia (com sulfonilureia ou insulina). Frequentes: vulvovaginite, balanite e infeções genitais; infeção urinária; tonturas; erupção cutânea; dorsalgia; poliúria; disúria; ↑ hematócrito; dislipidemia; ↓ inicial da depuração da creatinina. Pouco frequentes: depleção de volume, …`
- `prec` — *Desatualizado/incompleto* — RCM 4.4: «O tratamento deve ser interrompido em doentes hospitalizados para intervenções cirúrgicas major ou devido a doenças agudas graves.»  
  Atual: `Suspender 3 dias antes de cirurgia major, em jejum prolongado ou doença aguda grave (cetoacidose euglicémica). Rever diuréticos (depleção de volume).`  
  Proposto: `Não usar na DM1. Interromper em doentes hospitalizados para cirurgia major ou doença aguda grave e monitorizar cetonas (preferir cetonemia); reiniciar quando as cetonas normalizarem e o doente estiver estável. Suspeitar de cetoacidose perante náuseas, vómitos, dor abdominal, sede, dispneia, confusão…`
- `intx` — *Desatualizado/incompleto* — RCM 4.5: «A dapagliflozina pode aumentar o efeito diurético da tiazida e dos diuréticos da ansa»  
  Atual: `Diuréticos (depleção de volume); insulina e sulfonilureias (hipoglicemia); lítio (↓ níveis).`  
  Proposto: `Diuréticos da ansa e tiazidas (↑ diurese; depleção de volume e hipotensão); insulina e sulfonilureias (hipoglicemia: considerar reduzir a dose destes); lítio (pode ↓ litemia: monitorizar); teste 1,5-AG não fiável.`
- `int` — *Desatualizado/incompleto* — RCM 4.5: «A dapagliflozina poderá aumentar a excreção renal de lítio e os níveis de lítio no sangue poderão diminuir.»  
  Atual: `[["diuretico-ansa", "depleção de volume", 2], ["insulina", "↑ risco de hipoglicemia", 2], ["sulfonilureia", "↑ risco de hipoglicemia", 2], ["litio", "↓ níveis de lítio", 2]]`  
  Proposto: `[["diuretico-ansa", "↑ efeito diurético: depleção de volume/hipotensão", 2], ["diuretico-tiazida", "↑ efeito diurético: depleção de volume/hipotensão", 2], ["insulina", "↑ risco de hipoglicemia: considerar reduzir a dose", 2], ["sulfonilureia", "↑ risco de hipoglicemia: considerar reduzir a dose", 2…`
- `pos` — *Formato* — RCM 4.2: «A dose recomendada é de 10 mg de dapagliflozina uma vez por dia.»  
  Atual: `10 mg 1×/dia (DM2, IC, DRC).`  
  Proposto: `DM2: 10 mg 1×/dia. / Insuficiência cardíaca: 10 mg 1×/dia. / Doença renal crónica: 10 mg 1×/dia.`
- `ir` — *Desatualizado/incompleto* — RCM 4.2: «Devido à experiência limitada, não é recomendado iniciar o tratamento com dapagliflozina em doentes com TFG < 25 ml/min.»  
  Atual: `Iniciar se TFG ≥25 (IC/DRC) e manter até diálise; o efeito hipoglicemiante diminui com TFG <45.`  
  Proposto: `TFG ≥45: sem ajuste; 25–44: sem ajuste de dose, mas eficácia hipoglicemiante reduzida (considerar outro antidiabético na DM2); <25: não iniciar (experiência limitada).`
- `ih` — *Desatualizado/incompleto* — RCM 4.2: «Em doentes com compromisso hepático grave, recomenda-se uma dose inicial de 5 mg. Se for bem tolerada, a dose pode ser aumentada para 10 mg»  
  Atual: `Grave: iniciar 5 mg.`  
  Proposto: `Ligeira/moderada: sem ajuste; grave: iniciar 5 mg e, se bem tolerada, aumentar para 10 mg.`
- `ped` — *Desatualizado/incompleto* — RCM 4.2: «A segurança e eficácia de dapagliflozina para o tratamento da insuficiência cardíaca ou para o tratamento da doença renal crónica em crianças < 18 anos não foram ainda estabelecidas.»  
  Atual: `DM2 ≥10 anos: 10 mg.`  
  Proposto: `DM2 ≥10 anos: 10 mg 1×/dia, sem ajuste. Insuficiência cardíaca e DRC <18 anos: segurança e eficácia não estabelecidas.`
- `gr` — *Desatualizado/incompleto* — RCM 4.6: «Pelo que, não se recomenda a utilização de dapagliflozina durante o segundo e terceiro trimestres de gravidez.»  
  Atual: `Evitar.`  
  Proposto: `Não recomendada no 2.º e 3.º trimestres (toxicidade renal em ratos); suspender quando se deteta gravidez.`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «A dapagliflozina não deve ser utilizada durante a amamentação.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Não utilizar durante a amamentação (excreção no leite em animais; risco não excluído).`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `marcas`: Xigduo (associação com metformina) e genéricos têm RCM próprio; confirmar nesses RCM.
- `ir`: «manter até diálise» não consta de 4.2; só 4.8 refere que no DAPA-CKD «O tratamento foi continuado se a TFGe caísse para níveis abaixo de 25». Confirmar em 4.2/5.1.
- `prec`: o «3 dias antes de cirurgia» não consta deste RCM (4.4 diz apenas interromper em doentes hospitalizados para cirurgia major); confirmar se a versão do RCM em vigor (Infomed) acrescenta intervalo.
- `ea`: frequências de angioedema/nefrite tubulointersticial lidas de tabela com extração imperfeita (pdftotext); confirmar no PDF.

## `sitagliptina` — Sitagliptina

**Ficheiro:** `edicao/g08.json` · **RCM usado:** Januvia 25, 50 e 100 mg comprimidos revestidos (`/tmp/rcm/januvia.txt`). Secção 10 sem data; última renovação da AIM 23-02-2012. · **Estado:** não validada.

**Conforme com o RCM**

- `apres` (25, 50, 100 mg), `ci` (hipersensibilidade), `pos` (100 mg 1×/dia): conformes com 4.2/4.3.
- `ir`: valores 50 mg (TFG 30–44) e 25 mg (<30) conformes; só completar.
- `int` sulfonilureia e insulina: conformes com 4.2/4.4.

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/januvia-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Januvia (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.`.
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «Em doentes adultos com diabetes mellitus tipo 2, Januvia está indicado para melhorar o controlo da glicemia»  
  Atual: `Diabetes tipo 2.`  
  Proposto: `Diabetes tipo 2 (adultos): monoterapia se metformina inapropriada (contraindicação/intolerância); associada a metformina, sulfonilureia ou tiazolidinediona (dupla), a sulfonilureia+metformina ou tiazolidinediona+metformina (tripla), ou como adjuvante da insulina (com ou sem metformina).`
- `ea` — *Desatualizado/incompleto* — RCM 4.8 (Tabela 1): «pancreatite aguda *,†,‡                                                         Frequência desconhecida»  
  Atual: `Cefaleia, nasofaringite; pancreatite aguda (rara); penfigoide bolhoso; artralgias.`  
  Proposto: `Frequentes: hipoglicemia (com sulfonilureia ou insulina), cefaleia. Pouco frequentes: tonturas, obstipação, prurido. Rara: trombocitopenia. Frequência desconhecida: pancreatite aguda (incl. necrosante/hemorrágica, fatal), hipersensibilidade (anafilaxia, angioedema, síndrome de Stevens-Johnson, vascu…`
- `prec` — *Desatualizado/incompleto* — RCM 4.4: «Januvia não deve ser usado em doentes com diabetes mellitus tipo 1 ou para o tratamento da cetoacidose diabética.»  
  Atual: `Suspender se dor abdominal sugestiva de pancreatite. Neutro no peso; não causa hipoglicemia em monoterapia.`  
  Proposto: `Não usar na DM1 nem na cetoacidose diabética. Pancreatite aguda: suspender se suspeita; não reiniciar se confirmada; precaução se história. Hipersensibilidade grave (nos primeiros 3 meses): suspender. Penfigoide bolhoso: suspender. Com sulfonilureia ou insulina considerar dose menor destes. Avaliar …`
- `intx` — *Desatualizado/incompleto* — RCM 4.5: «os doentes com risco de toxicidade de digoxina devem ser monitorizados quando sitagliptina e digoxina são administradas concomitantemente.»  
  Atual: `Sulfonilureias e insulina (hipoglicemia: reduzir dose destes); digoxina (↑ ligeiro).`  
  Proposto: `Sulfonilureias e insulina (hipoglicemia: considerar reduzir a dose destes); digoxina (↑ ligeiro da exposição: vigiar se risco de toxicidade).`
- `int` — *Desatualizado/incompleto* — RCM 4.5: «a AUC plasmática da digoxina foi aumentada, em média, em cerca de 11 %»  
  Atual: `[["sulfonilureia", "↑ risco de hipoglicemia", 2], ["insulina", "↑ risco de hipoglicemia", 2]]`  
  Proposto: `[["sulfonilureia", "↑ risco de hipoglicemia", 2], ["insulina", "↑ risco de hipoglicemia", 2], ["digitalico", "↑ ligeiro da exposição à digoxina (AUC ~11%): vigiar se risco de toxicidade", 1]]`
- `ir` — *Formato* — RCM 4.2: «Para doentes com compromisso renal moderado (TFG ≥ 30 a < 45 ml/min), a dose de Januvia é 50 mg uma vez por dia.»  
  Atual: `TFG 30–44: 50 mg/dia; <30: 25 mg/dia.`  
  Proposto: `TFG ≥45: sem ajuste; 30–44: 50 mg/dia; <30 (incl. hemodiálise/diálise peritoneal): 25 mg/dia.`
- `ih` — *Desatualizado/incompleto* — RCM 4.2: «Januvia não foi estudado em doentes com compromisso hepático grave e deve ser exercida precaução»  
  Atual: `Sem ajuste em ligeira/moderada.`  
  Proposto: `Ligeiro/moderado: sem ajuste; grave: não estudada, usar com precaução.`
- `ped` — *Desatualizado/incompleto* — RCM 4.2: «A sitagliptina não deve ser usada em crianças e adolescentes dos 10 aos 17 anos de idade devido a eficácia insuficiente.»  
  Atual: `Não recomendada.`  
  Proposto: `Não utilizar dos 10 aos 17 anos (eficácia insuficiente); não estudada <10 anos.`
- `gr` — *Desatualizado/incompleto* — RCM 4.6: «Devido à ausência de dados no ser humano, Januvia não deve ser utilizado durante a gravidez.»  
  Atual: `Evitar.`  
  Proposto: `Não utilizar (dados insuficientes; toxicidade reprodutiva em animais).`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «Januvia não deve ser utilizada durante a amamentação.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Não utilizar durante a amamentação (excreção no leite em animais).`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `marcas`: Janumet (com metformina) e genéricos têm RCM próprio.
- `int`: o alvo `digitalico` é a tag existente mais próxima de digoxina (não há ficha `digoxina` resolvível); confirmar vocabulário.

## `linagliptina` — Linagliptina

**Ficheiro:** `edicao/g08.json` · **RCM usado:** Trajenta 5 mg comprimidos revestidos (`/tmp/rcm/trajenta.txt`). Secção 10 sem data; última renovação da AIM 22-03-2016. · **Estado:** não validada.

**Conforme com o RCM**

- `apres` (5 mg), `ci`, `pos` (5 mg 1×/dia), `ir` (sem ajuste), `int` (indutores fortes da P-gp/CYP3A4 ↓ eficácia; sulfonilureia/insulina), `gr` («Evitar»: 4.6 «preferível evitar»): conformes.

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/trajenta-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Trajenta (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 22-03-2016). Não validada por revisor clínico.`.
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «Trajenta é indicado em adultos com diabetes mellitus tipo 2 como adjuvante da dieta e do exercício»  
  Atual: `Diabetes tipo 2.`  
  Proposto: `Diabetes tipo 2 (adultos): monoterapia se metformina inadequada por intolerância ou contraindicada por compromisso renal; em associação com outros antidiabéticos, incl. insulina.`
- `ea` — *Desatualizado/incompleto* — RCM 4.8 (Tabela 1): «Hipoglicemia1                                                    muito frequente»  
  Atual: `Nasofaringite, tosse; pancreatite (rara); penfigoide bolhoso.`  
  Proposto: `Muito frequente: hipoglicemia (com metformina + sulfonilureia). Frequente: ↑ lipase. Pouco frequentes: nasofaringite, tosse, hipersensibilidade, obstipação (com insulina), erupção cutânea, ↑ amilase. Raros: pancreatite, penfigoide bolhoso, angioedema, urticária.`
- `prec` — *Desatualizado/incompleto* — RCM 4.4: «A linagliptina não deve ser utilizada em doentes com diabetes tipo 1 ou para o tratamento da cetoacidose diabética.»  
  Atual: `Excreção biliar: sem ajuste renal (útil na DRC).`  
  Proposto: `Não usar na DM1 nem na cetoacidose diabética. Pancreatite aguda: suspender se suspeita; não reiniciar se confirmada; precaução se história. Penfigoide bolhoso: suspender. Com sulfonilureia ou insulina considerar dose menor destes. Sem ajuste renal (útil na DRC).`
- `ih` — *Desatualizado/incompleto* — RCM 4.2: «embora não exista experiência clínica com estes doentes»  
  Atual: `Sem ajuste.`  
  Proposto: `Sem ajuste (estudos farmacocinéticos); sem experiência clínica em compromisso hepático.`
- `ped` — *Desatualizado/incompleto* — RCM 4.2: «Um ensaio clínico não estabeleceu a eficácia em doentes pediátricos dos 10 aos 17 anos de idade»  
  Atual: `Não recomendada.`  
  Proposto: `Não recomendada (eficácia não demonstrada dos 10 aos 17 anos); não estudada <10 anos.`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «Tem de ser tomada uma decisão sobre a descontinuação da amamentação ou a descontinuação/abstenção da terapêutica com linagliptina»  
  Atual: *(vazio/ausente)*  
  Proposto: `Decidir entre suspender a amamentação ou o tratamento (excreção no leite em animais; risco não excluído).`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `marcas`: Jentadueto (com metformina) tem RCM próprio.
- `prec` «Excreção biliar»: a via de eliminação consta de 5.2 (não lida em detalhe); a ausência de ajuste renal consta de 4.2.

## `dulaglutido` — Dulaglutido

**Ficheiro:** `edicao/g08.json` · **RCM usado:** Trulicity 0,75, 1,5, 3 e 4,5 mg solução injetável em caneta (`/tmp/rcm/trulicity.txt`). Secção 10 sem data; última renovação da AIM 23-08-2019. · **Estado:** não validada.

**Conforme com o RCM**

- `apres`, `ci`, `ih` (sem ajuste): conformes.
- `int` insulina e sulfonilureia: conforme com 4.4/4.8 (hipoglicemia); sem outras interações com relevância clínica em 4.5.

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/trulicity-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Trulicity (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 23-08-2019). Não validada por revisor clínico.`.
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «Trulicity é indicado para o tratamento de doentes com 10 ou mais anos de idade com diabetes mellitus tipo 2»  
  Atual: `Diabetes tipo 2; redução do risco cardiovascular.`  
  Proposto: `Diabetes tipo 2 em adultos e crianças ≥10 anos: monoterapia se metformina contraindicada ou inadequada por intolerância; em associação com outros antidiabéticos.`
- `ea` — *Desatualizado/incompleto* — RCM 4.8 (Tabela 1): «As reações adversas notificadas com maior frequência nos ensaios clínicos foram de foro gastrointestinal, incluindo náuseas, vómitos e diarreia.»  
  Atual: `Náuseas, vómitos, diarreia, dor abdominal; pancreatite (rara); colelitíase.`  
  Proposto: `Muito frequentes: náuseas, diarreia, vómitos, dor abdominal, hipoglicemia (com insulina, sulfonilureia ou metformina). Frequentes: ↓ apetite, dispepsia, obstipação, flatulência, distensão abdominal, DRGE, eructação, fadiga, taquicardia sinusal, BAV de 1.º grau. Pouco frequentes: desidratação, hipers…`
- `prec` — *Desatualizado/incompleto* — RCM 4.4: «O dulaglutido não deve ser utilizado em doentes com diabetes mellitus tipo 1 ou no tratamento da cetoacidose diabética.»  
  Atual: `Como semaglutido.`  
  Proposto: `Não usar na DM1 nem na cetoacidose (não substitui a insulina; cetoacidose se a insulina for reduzida rapidamente). Não recomendado em doença gastrointestinal grave, incl. gastroparésia grave. Risco de aspiração em anestesia geral/sedação profunda. Desidratação (pode causar lesão renal). Pancreatite …`
- `pos` — *Desatualizado/incompleto* — RCM 4.2: «A dose recomendada é de 0,75 mg uma vez por semana.»  
  Atual: `1,5 mg SC 1×/semana (0,75 mg em populações vulneráveis); aumentar até 3–4,5 mg.`  
  Proposto: `Monoterapia: 0,75 mg SC 1×/semana. / Associação: 1,5 mg SC 1×/semana; se necessário, 3 mg e depois 4,5 mg após ≥4 semanas em cada dose (máx. 4,5 mg/semana). / Crianças ≥10 anos: 0,75 mg 1×/semana; pode aumentar-se para 1,5 mg após ≥4 semanas (máx. 1,5 mg/semana).`
- `ir` — *Desatualizado/incompleto* — RCM 4.2: «Não é necessário um ajuste da dose em doentes com compromisso renal ligeiro, moderado ou grave (TFGe < 90 a ≥ 15 ml/min/1,73m2).»  
  Atual: `Sem ajuste.`  
  Proposto: `TFG 15–89: sem ajuste; <15: não recomendado (experiência muito limitada).`
- `ped` — *Desatualizado/incompleto* — RCM 4.2: «A dose máxima é de 1,5 mg uma vez por semana.»  
  Atual: `≥10 anos: 0,75 mg/semana.`  
  Proposto: `≥10 anos: 0,75 mg/semana; pode aumentar-se para 1,5 mg após ≥4 semanas (máx. 1,5 mg/semana). <10 anos: não estabelecida.`
- `gr` — *Desatualizado/incompleto* — RCM 4.6: «Por isso, não se recomenda a utilização de dulaglutido durante a gravidez.»  
  Atual: `Evitar.`  
  Proposto: `Não recomendado (toxicidade reprodutiva em animais; dados escassos).`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «O dulaglutido não deve ser utilizado durante a amamentação.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Não utilizar durante a amamentação (risco não excluído).`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `ind`: «redução do risco cardiovascular» só aparece em 5.1; não está em 4.1 (ver proposta).
- `prec` «Como semaglutido»: o RCM Trulicity não contém advertência sobre carcinoma medular da tiroide/MEN2 em 4.4 (apenas tumores de células C em roedores, 5.3); confirmar se se pretende manter a precaução.

## `liraglutido` — Liraglutido

**Ficheiro:** `edicao/g08.json` · **RCM usado:** Victoza 6 mg/mL solução injetável em caneta (`/tmp/rcm/victoza.txt`). Secção 10 sem data; última renovação da AIM 11-04-2014. · **Estado:** não validada.

**Conforme com o RCM**

- `apres`, `ci`, `ir` («Sem ajuste; doença renal terminal não recomendado»), `ih` (grave: não recomendada), `pos` DM2 (0,6 mg → 1,2 mg → máx. 1,8 mg), `ped` DM2 ≥10 anos: conformes com 4.2/4.3.

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/victoza-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Victoza (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 11-04-2014). Não validada por revisor clínico.`.
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «Victoza é indicado no tratamento de adultos, adolescentes e crianças com 10 anos de idade ou mais com diabetes mellitus tipo 2»  
  Atual: `Diabetes tipo 2; obesidade (Saxenda).`  
  Proposto: `Diabetes tipo 2 em adultos, adolescentes e crianças ≥10 anos (Victoza): monoterapia se metformina inapropriada por intolerância/contraindicação; em adição a outros antidiabéticos. Obesidade (Saxenda): RCM próprio.`
- `ea` — *Desatualizado/incompleto* — RCM 4.8 (Quadro 1): «náuseas e diarreia foram muito frequentes, enquanto vómitos, obstipação, dores abdominais e dispepsia foram frequentes»  
  Atual: `Náuseas, vómitos, diarreia; pancreatite (rara); colelitíase; taquicardia.`  
  Proposto: `Muito frequentes: náuseas, diarreia. Frequentes: vómitos, dispepsia, dor abdominal superior, obstipação, gastrite, flatulência, hipoglicemia, ↓ apetite, cefaleia, tonturas, ↑ ritmo cardíaco, nasofaringite, bronquite, erupção cutânea, fadiga, reações no local de injeção, ↑ lipase e amilase. Pouco fre…`
- `prec` — *Desatualizado/incompleto* — RCM 4.4: «Existe uma experiência limitada em doentes com doença inflamatória do intestino e gastroparesia diabética.»  
  Atual: `Como semaglutido.`  
  Proposto: `Não usar na DM1 nem na cetoacidose (não substitui a insulina). Não recomendado em IC classe IV NYHA, doença inflamatória intestinal e gastroparesia diabética (experiência limitada). Pancreatite aguda: suspender se suspeita; não reiniciar se confirmada. Doença tiroideia pré-existente: precaução (bóci…`
- `intx` — *Desatualizado/incompleto* — RCM 4.5: «é recomendada a monitorização mais frequente da RNI»  
  Atual: `Insulina e sulfonilureias.`  
  Proposto: `Insulina e sulfonilureias (hipoglicemia); varfarina e outros cumarínicos (monitorizar o INR mais frequentemente ao iniciar).`
- `int` — *Desatualizado/incompleto* — RCM 4.5: «Após o início do tratamento com liraglutido em doentes a tomarem varfarina ou outros derivados da cumarina, é recomendada a monitorização mais frequente da RNI»  
  Atual: `[["insulina", "↑ risco de hipoglicemia", 2], ["sulfonilureia", "↑ risco de hipoglicemia", 2]]`  
  Proposto: `[["insulina", "↑ risco de hipoglicemia", 2], ["sulfonilureia", "↑ risco de hipoglicemia", 2], ["varfarina", "monitorizar INR mais frequentemente ao iniciar", 1]]`
- `gr` — *Desatualizado/incompleto* — RCM 4.6: «O liraglutido não deve ser utilizado durante a gravidez, sendo recomendada, em alternativa, a utilização de insulina.»  
  Atual: `Evitar.`  
  Proposto: `Não utilizar (toxicidade reprodutiva em animais); preferir insulina; suspender se planeia ou ocorre gravidez.`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «Victoza não deve ser utilizado durante a amamentação.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Não utilizar durante a amamentação (falta de experiência; ↓ crescimento neonatal em ratinhos).`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `marcas`/`ind`/`pos`/`ped` de obesidade (Saxenda, 3 mg/dia, ≥12 anos): fora do RCM Victoza; confirmar no RCM Saxenda.
- `ea`: frequência de pancreatite no Quadro 1 (colunas «Raras/Muito raras/Desconhecida») ambígua na extração; confirmar no PDF.
- `prec` «Como semaglutido»: o RCM Victoza só refere precaução em doença tiroideia pré-existente (bócio), não carcinoma medular/MEN2.

## `semaglutido` — Semaglutido

**Ficheiro:** `edicao/g08.json` · **RCM usado:** Ozempic 0,25/0,5/1/2 mg (`/tmp/rcm/ozempic.txt`) e Rybelsus 1,5/4/9/25/50 mg (`/tmp/rcm/rybelsus.txt`). Secção 10 sem data em ambos; última renovação da AIM Ozempic 21-09-2022, Rybelsus 22-11-2024. · **Estado:** não validada.

**Conforme com o RCM**

- `ci` (hipersensibilidade): conforme.
- `ih` («Sem ajuste; precaução em grave»): conforme com 4.2.

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/ozempic-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Ozempic e RCM Rybelsus (EMA), consultados em 11-12-2026; data de revisão do texto não indicada nos documentos. Não validada por revisor clínico.`.
- `apres` — *Erro clínico* — RCM 1. Nome do medicamento (Rybelsus): «Rybelsus 1,5 mg comprimidos Rybelsus 4 mg comprimidos Rybelsus 9 mg comprimidos Rybelsus 25 mg comprimidos Rybelsus 50 mg comprimidos»  
  Atual: `caneta SC 0,25, 0,5, 1, 2 mg/semana; comp. 3, 7, 14 mg (formulações orais mais recentes conforme RCM); Wegovy até 2,4 mg/semana`  
  Proposto: `Ozempic: solução injetável SC em caneta ou seringa pré-cheia (0,25, 0,5, 1 e 2 mg/semana). Rybelsus: comp. 1,5, 4, 9, 25 e 50 mg.`
- `pos` — *Erro clínico* — RCM 4.2 (Rybelsus e Ozempic): «A dose inicial de semaglutido é de 1,5 mg uma vez por dia, durante um mês. Após um mês, a dose deve ser aumentada para uma dose de manutenção de 4 mg uma vez por dia.»  
  Atual: `SC: 0,25 mg/semana 4 semanas, depois 0,5 mg; aumentar até 1–2 mg/semana (Wegovy até 2,4 mg). / Oral: 3 mg/dia 30 dias, depois 7 mg, até 14 mg, em jejum com ≤120 mL de água, 30 min antes de comer.`  
  Proposto: `Ozempic (SC): 0,25 mg 1×/semana durante 4 semanas; depois 0,5 mg; se necessário 1 mg após ≥4 semanas e 2 mg após ≥4 semanas com 1 mg (máx. 2 mg/semana; 0,25 mg não é dose de manutenção). / Rybelsus (oral): 1,5 mg 1×/dia durante 1 mês; depois 4 mg; se necessário 9, 25 e 50 mg, com ≥1 mês em cada dose…`
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «Ozempic é indicado no tratamento de adultos com diabetes mellitus tipo 2 insuficientemente controlada»  
  Atual: `Diabetes tipo 2; obesidade/excesso de peso com comorbilidade (Wegovy); redução do risco cardiovascular.`  
  Proposto: `Diabetes tipo 2 em adultos (Ozempic, Rybelsus): monoterapia se metformina inapropriada por intolerância/contraindicação; em associação com outros antidiabéticos. (Obesidade: Wegovy, RCM próprio.)`
- `ea` — *Desatualizado/incompleto* — RCM 4.8 (Quadro 1): «As reações adversas mais frequentemente notificadas nos ensaios clínicos foram as perturbações gastrointestinais»  
  Atual: `Náuseas, vómitos, diarreia, obstipação (sobretudo na titulação); colelitíase; pancreatite (rara); agravamento de retinopatia diabética com descida rápida da HbA1c; perda de massa muscular.`  
  Proposto: `Muito frequentes: náuseas, diarreia; hipoglicemia (com insulina ou sulfonilureia). Frequentes: vómitos, dor abdominal, distensão, obstipação, dispepsia, gastrite, DRGE, eructação, flatulência, tonturas, cefaleia, ↓ apetite, fadiga, ↑ lipase e amilase, ↓ peso, colelitíase (SC), complicações da retino…`
- `prec` — *Desatualizado/incompleto* — RCM 4.4: «Dados de estudos epidemiológicos indicam um aumento do risco de neuropatia ótica isquémica anterior não arterítica (NOIAN) durante o tratamento com semaglutido.»  
  Atual: `Antecedentes pessoais/familiares de carcinoma medular da tiroide ou MEN2 (precaução). Retinopatia. Aspiração em anestesia (esvaziamento gástrico lento). Desidratação com vómitos (lesão renal).`  
  Proposto: `Não usar na cetoacidose diabética (não substitui a insulina). Não recomendado em IC classe IV NYHA nem na gastroparesia grave. Pancreatite aguda: suspender se suspeita; não reiniciar se confirmada. NOIAN: perda súbita de visão exige exame oftalmológico; suspender se confirmada. Retinopatia diabética…`
- `intx` — *Desatualizado/incompleto* — RCM 4.5: «Deve ser considerada a monitorização de parâmetros da função tiroideia em doentes tratados simultaneamente com semaglutido e levotiroxina.»  
  Atual: `Insulina e sulfonilureias (hipoglicemia); atraso do esvaziamento gástrico altera absorção oral (varfarina: vigiar INR; contracetivos orais com vómitos).`  
  Proposto: `Insulina e sulfonilureias (hipoglicemia: reduzir dose destes); varfarina e outros cumarínicos (monitorizar INR com frequência ao iniciar); levotiroxina oral (↑ AUC 33%: monitorizar função tiroideia); atraso do esvaziamento gástrico pode alterar a absorção de outros fármacos orais (Rybelsus: aguardar…`
- `int` — *Desatualizado/incompleto* — RCM 4.5: «Após o início do tratamento com semaglutido em doentes a tomar varfarina ou outros derivados da cumarina, é recomendada a monitorização frequente da INR.»  
  Atual: `[["insulina", "↑ risco de hipoglicemia", 2], ["sulfonilureia", "↑ risco de hipoglicemia", 2], ["varfarina", "vigiar INR", 1]]`  
  Proposto: `[["insulina", "↑ risco de hipoglicemia: reduzir dose", 2], ["sulfonilureia", "↑ risco de hipoglicemia: reduzir dose", 2], ["varfarina", "monitorizar INR com frequência ao iniciar (↓ INR notificada com acenocumarol)", 1]]`
- `ir` — *Desatualizado/incompleto* — RCM 4.2: «A experiência com a utilização de semaglutido em doentes com doença renal terminal é limitada. Deve haver precaução durante o tratamento destes doentes com semaglutido oral»  
  Atual: `Sem ajuste; dados limitados em doença renal terminal.`  
  Proposto: `Sem ajuste (ligeira, moderada ou grave); doença renal terminal: experiência limitada (precaução com a forma oral).`
- `ped` — *Desatualizado/incompleto* — RCM 4.2: «A segurança e eficácia de Rybelsus em crianças e adolescentes com idade inferior a 18 anos não foram estabelecidas.»  
  Atual: `Obesidade ≥12 anos (Wegovy).`  
  Proposto: `Ozempic e Rybelsus: <18 anos, segurança e eficácia não estabelecidas. (Wegovy: RCM próprio.)`
- `gr` — *Desatualizado/incompleto* — RCM 4.6: «Por conseguinte, o semaglutido não deve ser utilizado durante a gravidez.»  
  Atual: `Contraindicado (suspender 2 meses antes da conceção).`  
  Proposto: `Não utilizar na gravidez (toxicidade reprodutiva em animais; dados limitados); suspender ≥2 meses antes de gravidez planeada; contraceção em mulheres com potencial para engravidar. Não consta de 4.3 como contraindicação.`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «o semaglutido não deve ser utilizado durante a amamentação.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Não utilizar durante a amamentação (risco não excluído; excretado no leite em ratos).`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `marcas`/`apres`/`pos`/`ind`/`ped` de Wegovy (obesidade, até 2,4 mg): não coberto pelos RCM lidos; rever no RCM Wegovy.
- `prec`: «carcinoma medular da tiroide/MEN2 (precaução)» não consta de 4.4 de Ozempic nem de Rybelsus (só tumores de células C em roedores, 5.3); confirmar se mantém.
- `ea` «perda de massa muscular»: não consta de 4.8; confirmar ou retirar.
- `rcm`: a ficha cobre dois RCM (Ozempic e Rybelsus); o campo admite uma só ligação; URL do Rybelsus: https://www.ema.europa.eu/pt/documents/product-information/rybelsus-epar-product-information_pt.pdf.

## `tirzepatida` — Tirzepatida

**Ficheiro:** `edicao/g08.json` · **RCM usado:** Mounjaro 2,5–15 mg solução injetável em caneta, frasco e KwikPen (`/tmp/rcm/mounjaro.txt`). Secção 10 sem data; renovação da AIM não indicada no extrato. · **Estado:** não validada.

**Conforme com o RCM**

- `ci` (hipersensibilidade) e `ih` (sem ajuste): conformes.

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/mounjaro-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Mounjaro (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.`.
- `apres` — *Formato* — RCM 1. Nome do medicamento: «Mounjaro 2,5 mg/dose KwikPen solução injetável em caneta pré-cheia»  
  Atual: `caneta SC 2,5, 5, 7,5, 10, 12,5, 15 mg`  
  Proposto: `Solução injetável SC: caneta pré-cheia e frasco para injetáveis (2,5, 5, 7,5, 10, 12,5 e 15 mg); KwikPen multidose (2,5 a 15 mg/dose; 4 doses por caneta).`
- `ind` — *Erro clínico* — RCM 4.1: «Para os resultados dos ensaios clínicos relativos à apneia obstrutiva do sono (AOS) e insuficiência cardíaca com fração de ejeção preservada (ICFEp), ver secção 5.1.»  
  Atual: `Diabetes tipo 2; obesidade/excesso de peso com comorbilidade; apneia obstrutiva do sono com obesidade (conforme RCM).`  
  Proposto: `Diabetes tipo 2 em adultos e crianças ≥10 anos (monoterapia se metformina inadequada; em associação com outros antidiabéticos); controlo do peso em adultos com IMC ≥30 ou ≥27 com pelo menos uma comorbilidade relacionada com o peso. Apneia obstrutiva do sono e ICFEp: apenas dados em 5.1, não constam …`
- `ea` — *Desatualizado/incompleto* — RCM 4.8 (Tabela 1): «A incidência de náuseas, diarreia e vómitos foi superior durante o período de titulação da dose, diminuindo ao longo do tempo»  
  Atual: `Náuseas, diarreia, vómitos, obstipação, diminuição do apetite; pancreatite (rara); colelitíase.`  
  Proposto: `Muito frequentes: náuseas, diarreia, vómitos, dor abdominal, obstipação, fadiga; hipoglicemia (DM2 com sulfonilureia ou insulina); ↓ apetite. Frequentes: dispepsia, distensão abdominal, eructação, flatulência, DRGE, tonturas, hipotensão, queda de cabelo, reações no local de injeção, ↑ frequência car…`
- `prec` — *Desatualizado/incompleto* — RCM 4.4: «A tirzepatida não foi estudada em doentes com história de pancreatite, e deve ser utilizada com precaução nestes doentes.»  
  Atual: `Como agonistas GLP-1. Reduz eficácia de contracetivos orais (usar método não oral ou de barreira 4 semanas após início e após cada aumento).`  
  Proposto: `Pancreatite: não estudada com história de pancreatite (precaução); suspender se suspeita; não reiniciar se confirmada. Doença gastrointestinal grave, incl. gastroparesia grave: precaução. Desidratação por efeitos GI (sobretudo idosos): risco de lesão renal aguda. Retinopatia diabética: monitorizar. …`
- `intx` — *Desatualizado/incompleto* — RCM 4.5: «recomenda-se monitorizar os doentes a receber medicamentos orais com um índice terapêutico estreito»  
  Atual: `Contracetivos orais (↓ absorção); insulina e sulfonilureias.`  
  Proposto: `Insulina e sulfonilureias (hipoglicemia: reduzir dose destes); contracetivos orais (↓ transitória de Cmax/AUC; sem ajuste de dose); atraso do esvaziamento gástrico: monitorizar fármacos orais de índice terapêutico estreito.`
- `int` — *Desatualizado/incompleto* — RCM 4.5: «Esta redução na exposição após uma dose única de tirzepatida não é considerada clinicamente relevante. Não é necessário ajustar a dose dos contracetivos orais.»  
  Atual: `[["contracetivo-hormonal", "↓ eficácia dos contracetivos orais", 2], ["insulina", "↑ risco de hipoglicemia", 2], ["sulfonilureia", "↑ risco de hipoglicemia", 2]]`  
  Proposto: `[["contracetivo-hormonal", "↓ transitória da absorção (Cmax EE −59%, AUC −20%); sem ajuste de dose segundo o RCM", 1], ["insulina", "↑ risco de hipoglicemia: reduzir dose", 2], ["sulfonilureia", "↑ risco de hipoglicemia: reduzir dose", 2]]`
- `pos` — *Desatualizado/incompleto* — RCM 4.2: «A dose máxima é de 15 mg uma vez por semana.»  
  Atual: `2,5 mg SC 1×/semana 4 semanas, depois aumentar 2,5 mg cada ≥4 semanas até 5–15 mg.`  
  Proposto: `Adultos: 2,5 mg SC 1×/semana durante 4 semanas; depois 5 mg; se necessário, +2,5 mg após ≥4 semanas na mesma dose (manutenção 5, 10 ou 15 mg; máx. 15 mg/semana). / Crianças ≥10 anos (DM2): manutenção 5 ou 10 mg (máx. 10 mg/semana).`
- `ir` — *Desatualizado/incompleto* — RCM 4.2: «Não é necessário um ajuste da dose em doentes com compromisso renal incluindo doença renal em estado terminal (DRET).»  
  Atual: `Sem ajuste.`  
  Proposto: `Sem ajuste, incl. doença renal terminal; experiência limitada em compromisso grave/terminal: precaução.`
- `ih` — *Desatualizado/incompleto* — RCM 4.2: «A experiência com a utilização de tirzepatida em doentes com compromisso hepático grave é limitada.»  
  Atual: `Sem ajuste.`  
  Proposto: `Sem ajuste; experiência limitada em compromisso grave: precaução.`
- `ped` — *Erro clínico* — RCM 4.2: «A dose máxima é de 10 mg uma vez por semana.»  
  Atual: `Não estabelecida.`  
  Proposto: `DM2 ≥10 anos: manutenção 5 ou 10 mg/semana (máx. 10 mg); precaução ao subir para 10 mg se <60 kg. <10 anos (DM2) e <18 anos (controlo do peso): não estabelecida.`
- `gr` — *Erro clínico* — RCM 4.6: «Tirzepatida não é recomendada durante a gravidez e em mulheres com potencial para engravidar que não utilizam métodos contracetivos.»  
  Atual: `Contraindicada.`  
  Proposto: `Não recomendada na gravidez nem em mulheres com potencial para engravidar sem contraceção; suspender ≥1 mês antes de gravidez planeada. Não consta de 4.3 como contraindicação.`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «Em geral, a tirzepatida pode ser considerada para uso durante a amamentação.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Pode ser considerada durante a amamentação (tirzepatida indetetável a muito baixa no leite).`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `prec`/`int` contracetivos orais: a recomendação da ficha («método não oral ou de barreira 4 semanas…») consta de versões anteriores do RCM; o PDF lido (4.5) diz que a redução «não é considerada clinicamente relevante». Confirmar a versão em vigor no Infomed antes de aplicar.
- `ind` AOS/ICFEp: confirmar se o Infomed (versão nacional) já os inclui em 4.1.

## `pioglitazona` — Pioglitazona

**Ficheiro:** `edicao/g08.json` · **RCM usado:** Actos 15, 30 e 45 mg comprimidos (`/tmp/rcm/actos.txt`). Secção 10: «08/2023»; última renovação da AIM 31-08-2010. · **Estado:** não validada.

**Conforme com o RCM**

- `apres` (15, 30, 45 mg), `ir` («Sem ajuste (não em diálise)»: 4.2 «a pioglitazona não deve ser utilizada nesses doentes»), `ih` (contraindicada), `ped` (não recomendada; <18 anos não estabelecida): conformes.

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/actos-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Actos (EMA), consultado em 11-12-2026; data de revisão do texto 08/2023. Não validada por revisor clínico.`.
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «A pioglitazona está indicada como tratamento de segunda ou terceira linha da diabetes mellitus tipo 2»  
  Atual: `Diabetes tipo 2 (2.ª/3.ª linha); off-label: esteato-hepatite não alcoólica.`  
  Proposto: `Diabetes tipo 2 em adultos, 2.ª ou 3.ª linha: monoterapia se metformina inadequada; com metformina; com sulfonilureia (só se metformina contraindicada/não tolerada); tripla com metformina + sulfonilureia; com insulina (se metformina inadequada). Reavaliar aos 3–6 meses e suspender se resposta inadeq…`
- `ea` — *Desatualizado/incompleto* — RCM 4.8 (tabela): «cancro da bexiga            pouco        pouco         pouco         pouco         pouco»  
  Atual: `Aumento de peso, edema, insuficiência cardíaca; fraturas (mulheres); possível aumento do risco de cancro da bexiga; anemia.`  
  Proposto: `Frequentes: infeção respiratória alta, anemia, hipoestesia, distúrbios visuais, IC (com insulina), hipoglicemia (com sulfonilureia/insulina). Pouco frequentes: sinusite, insónia, cancro da bexiga. Retenção de líquidos com aumento de peso e edema; fraturas ósseas em mulheres (ver 4.4). Muito raras: d…`
- `ci` — *Erro clínico* — RCM 4.3: «insuficiência cardíaca ou história de insuficiência cardíaca (NYHA graus I a IV)»  
  Atual: `Insuficiência cardíaca (qualquer classe); IH; cetoacidose; cancro da bexiga ou hematúria não investigada.`  
  Proposto: `Hipersensibilidade; insuficiência cardíaca ou história de IC (NYHA I–IV); compromisso hepático; cetoacidose diabética; cancro da bexiga ou história prévia de cancro da bexiga; hematúria macroscópica não investigada.`
- `prec` — *Desatualizado/incompleto* — RCM 4.4: «As enzimas hepáticas devem ser verificadas antes do início da terapêutica com pioglitazona em todos os doentes.»  
  Atual: `Reavaliar ao fim de 3–6 meses. Provas hepáticas.`  
  Proposto: `Medir enzimas hepáticas antes de iniciar (não iniciar se ALT >2,5× LSN ou doença hepática); parar se ALT persistentemente >3× LSN ou icterícia. Retenção de líquidos/IC: iniciar com dose mais baixa se fatores de risco ou idosos; vigiar peso e edema, sobretudo com insulina ou AINE. Avaliar fatores de …`
- `intx` — *Desatualizado/incompleto* — RCM 4.5: «A administração concomitante de pioglitazona com gemfibrozil (um inibidor do citocromo P450 2C8) originou um aumento de 3 vezes na AUC da pioglitazona.»  
  Atual: `Gemfibrozil (↑ níveis, CYP2C8); rifampicina (↓); insulina (edema e IC).`  
  Proposto: `Gemfibrozil (↑ AUC ~3×, CYP2C8: considerar reduzir a dose); rifampicina (↓ AUC 54%: pode ser necessário aumentar a dose); insulina e AINE (edema e IC).`
- `int` — *Desatualizado/incompleto* — RCM 4.5: «A coadministração de pioglitazona com rifampicina (um indutor do citocromo P450 2C8) originou uma diminuição de 54% na AUC da pioglitazona.»  
  Atual: `[["gemfibrozil", "↑ níveis de pioglitazona", 2], ["insulina", "↑ edema e IC", 2]]`  
  Proposto: `[["gemfibrozil", "↑ AUC ~3× (CYP2C8): considerar reduzir a dose de pioglitazona", 2], ["rifampicina", "↓ AUC 54%: pode ser necessário aumentar a dose", 2], ["insulina", "↑ edema e risco de IC", 2], ["aine", "edema periférico e IC notificados", 1]]`
- `pos` — *Desatualizado/incompleto* — RCM 4.2: «O tratamento com pioglitazona pode ser iniciado em doses de 15 mg ou de 30 mg uma vez por dia. A dose pode ser aumentada progressivamente até 45 mg uma vez por dia.»  
  Atual: `15–30 mg 1×/dia; máx. 45 mg.`  
  Proposto: `Iniciar com 15 ou 30 mg 1×/dia; aumentar progressivamente até 45 mg 1×/dia (máx.). Idosos: iniciar com a dose mais baixa. Com insulina: manter a dose de insulina; reduzir se hipoglicemia.`
- `gr` — *Desatualizado/incompleto* — RCM 4.6: «não devendo a pioglitazona ser utilizada na gravidez.»  
  Atual: `Contraindicada.`  
  Proposto: `Não utilizar (dados humanos inadequados; ↓ crescimento fetal em animais).`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «A pioglitazona não deve, por isso, ser administrada a mulheres que se encontram a amamentar.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Não administrar a mulheres que amamentam.`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `ind` «off-label: esteato-hepatite não alcoólica»: não consta do RCM; decisão editorial.
- `ir`: o RCM refere «depuração da creatinina > 4 ml/min» (provável gralha do texto original, 5.2); não transcrever esse valor.
- `ea`: frequências de fraturas, edema e aumento de peso não verificadas na tabela (extração parcial); confirmar.

## `insulina-aspartico` — Insulina aspártico

**Ficheiro:** `edicao/g08.json` · **RCM usado:** NovoRapid 100 U/mL (frasco, Penfill, FlexPen, InnoLet, FlexTouch, PumpCart) (`/tmp/rcm/novorapid.txt`). Secção 10 sem data; última renovação da AIM 30-04-2009. · **Estado:** não validada.

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/novorapid-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM NovoRapid (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 30-04-2009). Não validada por revisor clínico.`.
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «NovoRapid está indicado no tratamento da diabetes mellitus em adultos, adolescentes e crianças com 1 ano de idade ou mais.»  
  Atual: `Diabetes mellitus (insulina prandial e correção); perfusão IV em cetoacidose e hiperglicemia hospitalar (alternativa à insulina humana).`  
  Proposto: `Diabetes mellitus em adultos, adolescentes e crianças ≥1 ano (insulina prandial e de correção).`
- `ea` — *Desatualizado/incompleto* — RCM 4.8: «Doenças do metabolismo e da Muito frequentes – Hipoglicemia*»  
  Atual: `Hipoglicemia; lipodistrofia; hipocaliemia; reações locais; aumento de peso.`  
  Proposto: `Muito frequente: hipoglicemia. Pouco frequentes: urticária, erupção cutânea, anomalias de refração, retinopatia diabética, lipodistrofia, reações no local de injeção, edema. Rara: neuropatia periférica dolorosa. Muito rara: reação anafilática. Frequência desconhecida: amiloidose cutânea.`
- `ci` — *Desatualizado/incompleto* — RCM 4.3 e 4.4: «Hipersensibilidade à substância ativa ou a qualquer um dos excipientes (ver secção 6.1).»  
  Atual: `Hipoglicemia.`  
  Proposto: `Hipersensibilidade à insulina aspártico ou aos excipientes. Não injetar durante hipoglicemia ou suspeita de hipoglicemia.`
- `prec` — *Desatualizado/incompleto* — RCM 4.4: «Devido ao início de ação mais rápido, NovoRapid deve, geralmente, ser administrado imediatamente antes da refeição.»  
  Atual: `Injetar 0–15 min antes da refeição (Fiasp até 20 min após o início). Rodar locais de injeção. Ajustar em doença aguda e exercício.`  
  Proposto: `Administrar imediatamente antes da refeição (ou logo após, se necessário). Rodar locais de injeção (lipodistrofia, amiloidose cutânea). Hipoglicemia pode ocorrer mais cedo do que com insulina humana solúvel. Pioglitazona: risco de IC. Ajustar em doença, exercício, alteração da dieta e viagens com mu…`
- `intx` — *Desatualizado/incompleto* — RCM 4.5: «Os bloqueadores beta podem mascarar os sintomas de hipoglicemia.»  
  Atual: `Bloqueadores beta (mascaram hipoglicemia); corticoides, tiazidas (hiperglicemia); sulfonilureias, GLP-1 e iSGLT2 (hipoglicemia aditiva); álcool.`  
  Proposto: `↓ necessidades de insulina: antidiabéticos orais, IMAO, betabloqueantes, IECA, salicilatos, esteroides anabolizantes, sulfonamidas. ↑ necessidades: contracetivos orais, tiazidas, glucocorticoides, hormonas tiroideias, simpaticomiméticos, hormona do crescimento, danazol. Betabloqueantes podem mascara…`
- `int` — *Desatualizado/incompleto* — RCM 4.5: «As seguintes substâncias podem aumentar as necessidades de insulina do doente: Contracetivos orais, tiazidas, glucocorticoides, hormonas tiroideias, simpaticomiméticos, hormona do crescimento e danazol.»  
  Atual: `[["betabloqueante", "mascara hipoglicemia", 1], ["corticoide", "hiperglicemia", 1], ["sulfonilureia", "hipoglicemia aditiva", 2]]`  
  Proposto: `[["betabloqueante", "podem mascarar sintomas de hipoglicemia e ↓ necessidades de insulina", 1], ["corticoide", "↑ necessidades de insulina (hiperglicemia)", 1], ["diuretico-tiazida", "↑ necessidades de insulina", 1], ["contracetivo-hormonal", "↑ necessidades de insulina", 1], ["sulfonilureia", "↑ ri…`
- `pos` — *Desatualizado/incompleto* — RCM 4.2: «As necessidades individuais de insulina nos adultos e crianças são normalmente entre 0,5 e 1,0 unidade/kg/dia. Num regime de tratamento basal-bólus, 50–70% destas necessidades podem ser cobertas por NovoRapid»  
  Atual: `Individualizada; esquema basal-bólus: dose prandial ~50% da dose diária total, distribuída pelas refeições, mais correção (fator de sensibilidade). Bomba de insulina. / IV: 0,05–0,1 U/kg/h em protocolos.`  
  Proposto: `SC: individualizada; necessidades habituais 0,5–1,0 U/kg/dia; no esquema basal-bólus, 50–70% cobertos por NovoRapid, o restante por insulina de ação intermédia ou prolongada. Administrar imediatamente antes da refeição. / Bomba (CSII): frasco ou PumpCart; não misturar com outra insulina. / IV (só fr…`
- `ir` — *Formato* — RCM 4.2: «O compromisso renal ou hepático pode reduzir as necessidades de insulina do doente.»  
  Atual: `Necessidades diminuem; vigiar glicemias.`  
  Proposto: `Necessidades podem diminuir; intensificar a monitorização da glicemia e ajustar a dose.`
- `ped` — *Desatualizado/incompleto* — RCM 4.2: «NovoRapid pode ser utilizado em crianças e adolescentes com 1 ano de idade ou mais como tratamento preferencial em relação à insulina humana solúvel»  
  Atual: `Individualizada.`  
  Proposto: `≥1 ano: pode ser utilizada (preferível à insulina humana solúvel se interessar início rápido de ação); <1 ano: não estabelecida.`
- `gr` — *Formato* — RCM 4.6: «NovoRapid (insulina aspártico) pode ser utilizado durante a gravidez.»  
  Atual: `Utilizável.`  
  Proposto: `Pode ser utilizada (dados de ensaios sem efeitos adversos); necessidades ↓ no 1.º trimestre e ↑ no 2.º/3.º; intensificar monitorização.`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «Não há restrições para o tratamento com NovoRapid durante o aleitamento.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Sem restrições; pode ser necessário ajustar a dose.`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `marcas`: Fiasp e NovoMix 30 têm RCM próprios (o «até 20 min após o início da refeição» do Fiasp e a bifásica não foram verificados).
- `pos` IV «0,05–0,1 U/kg/h em protocolos»: não consta do RCM (só concentrações de perfusão 0,05–1,0 U/mL); manter apenas se houver protocolo hospitalar de referência.
- `ea` «hipocaliemia» e «aumento de peso»: não constam da tabela de 4.8 do NovoRapid (retirados na proposta); confirmar se se pretende manter como efeito de classe.
- `tags`: `corticoide`, `ieca`, `imao`, `diuretico-tiazida` e `contracetivo-hormonal` existem no vocabulário; o alvo `glitazona` é tag existente.

## `insulina-degludec` — Insulina degludec

**Ficheiro:** `edicao/g08.json` · **RCM usado:** Tresiba 100 U/mL FlexPen, FlexTouch, Penfill e 200 U/mL FlexTouch (`/tmp/rcm/tresiba.txt`). Secção 10 sem data; última renovação da AIM 21-09-2017. · **Estado:** não validada.

**Conforme com o RCM**

- `ped` (≥1 ano): conforme com 4.1/4.2.
- `prec` «Duração >42 h» (5.1) e «intervalo mínimo de 8 h entre doses» (4.2): conformes.

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/tresiba-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Tresiba (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 21-09-2017). Não validada por revisor clínico.`.
- `apres` — *Desatualizado/incompleto* — RCM 1. Nome do medicamento: «Tresiba 200 unidades/ml FlexTouch solução injetável em caneta pré-cheia»  
  Atual: `caneta 100 U/mL e 200 U/mL`  
  Proposto: `FlexPen 100 U/mL; FlexTouch 100 e 200 U/mL; Penfill (cartucho) 100 U/mL.`
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «Tratamento da diabetes mellitus em adultos, adolescentes e crianças a partir de 1 ano de idade.»  
  Atual: `Diabetes mellitus (insulina basal de ação ultralonga).`  
  Proposto: `Diabetes mellitus em adultos, adolescentes e crianças ≥1 ano (insulina basal 1×/dia).`
- `ea` — *Desatualizado/incompleto* — RCM 4.8: «Doenças do metabolismo e da nutrição                   Muito frequentes Hipoglicemia»  
  Atual: `Hipoglicemia (menor noturna que glargina U100), reações locais, lipodistrofia.`  
  Proposto: `Muito frequente: hipoglicemia. Frequentes: reações no local de injeção. Pouco frequentes: lipodistrofia, edema periférico. Raras: hipersensibilidade, urticária. Frequência desconhecida: amiloidose cutânea.`
- `ci` — *Desatualizado/incompleto* — RCM 4.3: «Hipersensibilidade à substância ativa ou a qualquer um dos excipientes mencionados na secção 6.1.»  
  Atual: `Hipoglicemia.`  
  Proposto: `Hipersensibilidade à insulina degludec ou aos excipientes.`
- `prec` — *Desatualizado/incompleto* — RCM 4.2: «Tresiba não pode ser administrado por via intravenosa, uma vez que pode originar uma hipoglicemia grave.»  
  Atual: `Duração >42 h; flexibilidade no horário (intervalo mínimo de 8 h entre doses). Titular a cada 3–4 dias.`  
  Proposto: `Ação >42 h; flexibilidade no horário (intervalo mínimo de 8 h entre doses). Apenas SC: não administrar por via IV (hipoglicemia grave) nem IM; não utilizar em bombas de perfusão; não retirar do cartucho para seringa. Rodar locais de injeção. Ajustar a dose pela glicemia em jejum.`
- `pos` — *Desatualizado/incompleto* — RCM 4.2: «A dose diária inicial recomendada é de 10 unidades, seguida de ajustes da posologia a nível individual.»  
  Atual: `DM2: 10 U/dia (ou 0,1–0,2 U/kg), titular por glicemia em jejum. DM1: 1/3–1/2 da dose diária total.`  
  Proposto: `DM2: iniciar 10 U/dia SC, 1×/dia (qualquer hora, de preferência à mesma hora), ajustando pela glicemia plasmática em jejum; ao adicionar a um agonista GLP-1: 10 U/dia. / DM1: 1×/dia com insulina prandial; ajuste individual. / Transição: de basal 1×/dia, unidade a unidade (DM2); de basal 2×/dia ou gl…`
- `intx` — *Desatualizado/incompleto* — RCM 4.5: «Os bloqueadores beta podem ocultar os sintomas de hipoglicemia.»  
  Atual: `Como outras insulinas.`  
  Proposto: `↓ necessidades de insulina: antidiabéticos orais, agonistas GLP-1, IMAO, betabloqueantes, IECA, salicilatos, esteroides anabolizantes, sulfonamidas. ↑ necessidades: contracetivos orais, tiazidas, glucocorticoides, hormonas tiroideias, simpaticomiméticos, hormona do crescimento, danazol. Betabloquean…`
- `int` — *Desatualizado/incompleto* — RCM 4.5: «Antidiabéticos orais, agonistas de recetores GLP-1, inibidores da monoaminoxidase (IMAOs), bloqueadores beta, inibidores da enzima de conversão da angiotensina (IECAs), salicilatos, esteroides anabolizantes e sulfonamidas.»  
  Atual: `[["betabloqueante", "mascara hipoglicemia", 1], ["corticoide", "hiperglicemia", 1], ["sulfonilureia", "hipoglicemia aditiva", 2]]`  
  Proposto: `[["betabloqueante", "podem ocultar sintomas de hipoglicemia e ↓ necessidades de insulina", 1], ["corticoide", "↑ necessidades de insulina (hiperglicemia)", 1], ["diuretico-tiazida", "↑ necessidades de insulina", 1], ["contracetivo-hormonal", "↑ necessidades de insulina", 1], ["sulfonilureia", "↑ ris…`
- `ir` — *Desatualizado/incompleto* — RCM 4.2: «Tresiba pode ser utilizado nos doentes com compromisso renal e hepático.»  
  Atual: `Necessidades diminuem.`  
  Proposto: `Pode ser utilizada; intensificar a monitorização da glicose e ajustar a dose individualmente.`
- `ih` — *Desatualizado/incompleto* — RCM 4.2: «Deverá intensificar-se a monitorização da glicose e ajustar-se a dose de insulina a nível individual»  
  Atual: `Necessidades podem diminuir.`  
  Proposto: `Pode ser utilizada; intensificar a monitorização da glicose e ajustar a dose individualmente.`
- `gr` — *Desatualizado/incompleto* — RCM 4.6: «O tratamento com Tresiba pode ser considerado durante a gravidez, se clinicamente necessário.»  
  Atual: `Dados crescentes; utilizável se necessária.`  
  Proposto: `Pode ser considerada se clinicamente necessário (>400 gravidezes expostas sem malformações nem toxicidade fetal/neonatal).`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «Não são esperados quaisquer efeitos metabólicos sobre os recém-nascidos/lactentes amamentados.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Sem experiência clínica; não são esperados efeitos metabólicos no lactente.`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `marcas`: Xultophy (com liraglutido) tem RCM próprio.
- `prec`/`ea` «menos hipoglicemia noturna que glargina U100» e «Titular a cada 3–4 dias»: não constam de 4.2/4.8; a comparação de hipoglicemia noturna está em 5.1 (ensaios); confirmar.
- `pos` «0,1–0,2 U/kg» e «1/3–1/2 da dose diária total (DM1)»: não constam do RCM; retirados na proposta.

## `insulina-lispro` — Insulina lispro

**Ficheiro:** `edicao/g08.json` · **RCM usado:** Humalog 100 U/mL (frasco, cartucho, KwikPen, Junior KwikPen; primeiro Anexo I do PDF) e Humalog 200 U/mL KwikPen (`/tmp/rcm/humalog.txt`, ficheiro com vários RCM). Data de revisão: campo vazio; última renovação da AIM 30-04-2006. · **Estado:** não validada.

**Conforme com o RCM**

- `ci` inclui «Hipoglicemia»: conforme com 4.3 deste RCM (único dos quatro insulínicos revistos em que é contraindicação).

**Discrepâncias e propostas**

- `rcm` — *Formato* — ausente/genérico; proposto: `https://www.ema.europa.eu/pt/documents/product-information/humalog-epar-product-information_pt.pdf`.
- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Humalog (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 30-04-2006). Não validada por revisor clínico.`.
- `apres` — *Desatualizado/incompleto* — RCM 1. Nome do medicamento: «Humalog 100 unidades/ml Junior KwikPen, solução injetável em caneta pré-cheia»  
  Atual: `caneta/cartucho/frasco 100 U/mL e 200 U/mL`  
  Proposto: `Humalog 100 U/mL: frasco, cartucho, KwikPen (1–60 U, passos de 1 U) e Junior KwikPen (0,5–30 U, passos de 0,5 U); Humalog 200 U/mL KwikPen.`
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «Para o tratamento de adultos e crianças com diabetes mellitus que necessitam de insulina para manter a homeostase normal da glucose.»  
  Atual: `Diabetes mellitus (insulina prandial).`  
  Proposto: `Diabetes mellitus em adultos e crianças que necessitam de insulina para manter a homeostase da glucose; estabilização inicial da diabetes. (Humalog 200 U/mL: só adultos.)`
- `ea` — *Desatualizado/incompleto* — RCM 4.8: «Alergia local»  
  Atual: `Hipoglicemia; lipodistrofia; hipocaliemia; reações locais.`  
  Proposto: `Frequente: alergia local no local de administração. Pouco frequente: lipodistrofia. Rara: alergia sistémica (anafilaxia). Frequência desconhecida: amiloidose cutânea. Hipoglicemia (efeito mais frequente; sem frequência específica); edema.`
- `ci` — *Desatualizado/incompleto* — RCM 4.3: «Hipersensibilidade à substância ativa ou a qualquer um dos excipientes mencionados na secção 6.1.»  
  Atual: `Hipoglicemia.`  
  Proposto: `Hipersensibilidade à insulina lispro ou aos excipientes; hipoglicemia.`
- `prec` — *Desatualizado/incompleto* — RCM 4.2 e 4.4 (Humalog 200 U/mL KwikPen): «Humalog 200 unidades/ml KwikPen deve ser reservado para o tratamento de doentes com diabetes que necessitem de doses diárias superiores a 20 unidades de insulina de ação rápida.»  
  Atual: `Atenção às concentrações de 200 U/mL (só em caneta própria). Como insulina aspártico.`  
  Proposto: `Humalog 200 U/mL KwikPen: só em adultos com necessidades >20 U/dia de insulina de ação rápida; não retirar da caneta (seringa), não usar em bomba nem por via IV (risco de sobredosagem e hipoglicemia grave). Verificar sempre o rótulo (concentrações/insulinas diferentes). Administrar pouco antes da re…`
- `intx` — *Formato* — RCM 4.5: «As necessidades de insulina podem aumentar com a administração de medicamentos com atividade hiperglicemiante, tais como, contracetivos orais, corticosteroides ou terapêutica de substituição da hormona da tiroide, danazol, estimulantes beta-2»  
  Atual: `Como insulina aspártico.`  
  Proposto: `↑ necessidades: contracetivos orais, corticosteroides, hormonas tiroideias, danazol, estimulantes beta-2. ↓ necessidades: antidiabéticos orais, salicilatos, sulfonamidas, IMAO, ISRS, IECA, ARA, betabloqueantes, octreótido, álcool. Pioglitazona: IC.`
- `int` — *Desatualizado/incompleto* — RCM 4.5: «As necessidades de insulina podem diminuir na presença de medicamentos com atividade hipoglicemiante, tais como hipoglicemiantes orais, salicilatos»  
  Atual: `[["betabloqueante", "mascara hipoglicemia", 1], ["corticoide", "hiperglicemia", 1], ["sulfonilureia", "hipoglicemia aditiva", 2]]`  
  Proposto: `[["betabloqueante", "↓ necessidades de insulina; podem atenuar os sinais de alerta de hipoglicemia", 1], ["corticoide", "↑ necessidades de insulina (hiperglicemia)", 1], ["contracetivo-hormonal", "↑ necessidades de insulina", 1], ["sulfonilureia", "↑ risco de hipoglicemia (hipoglicemiantes orais ↓ n…`
- `pos` — *Desatualizado/incompleto* — RCM 4.2: «O Humalog pode ser administrado pouco tempo antes das refeições. Quando necessário o Humalog pode ser administrado logo após as refeições.»  
  Atual: `Individualizada (0–15 min antes das refeições).`  
  Proposto: `SC: dose determinada pelo médico, de acordo com as necessidades; administrar pouco tempo antes das refeições (ou logo após, se necessário); duração de ação 2–5 h. Pode associar-se a insulina de ação prolongada ou sulfonilureias orais. / Bomba (ISCI): frasco ou cartucho compatível. / IV (só frasco 10…`
- `ir` — *Formato* — RCM 4.2: «As necessidades de insulina podem estar diminuídas na presença de compromisso renal.»  
  Atual: `Necessidades diminuem.`  
  Proposto: `Necessidades podem diminuir.`
- `ih` — *Desatualizado/incompleto* — RCM 4.2: «em doentes com compromisso hepático crónico, um agravamento da insulinorresistência, pode levar a um aumento das necessidades de insulina»  
  Atual: `Necessidades podem diminuir.`  
  Proposto: `Necessidades podem diminuir (↓ neoglucogénese e catabolismo da insulina); na doença hepática crónica, a insulinorresistência pode ↑ as necessidades.`
- `ped` — *Desatualizado/incompleto* — RCM 4.2: «Humalog pode ser usado em adolescentes e crianças»  
  Atual: `Individualizada.`  
  Proposto: `Pode ser usada em crianças e adolescentes (Humalog 200 U/mL: só adultos).`
- `gr` — *Formato* — RCM 4.6: «Dados sobre um grande número de exposições durante a gravidez, não indicam quaisquer efeitos adversos da insulina lispro na gravidez ou na saúde do feto/recém-nascido.»  
  Atual: `Utilizável.`  
  Proposto: `Pode ser utilizada (grande número de exposições sem efeitos adversos); necessidades ↓ no 1.º trimestre e ↑ no 2.º/3.º.`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «Pode ser necessário ajustar a dose de insulina e/ou a dieta em doentes com diabetes que estejam a amamentar.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Compatível; pode ser necessário ajustar a dose de insulina e/ou a dieta.`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `marcas`: Lyumjev (RCM não presente no PDF) e Humalog Mix25/Mix50 (RCM próprios, presentes no mesmo PDF) não foram revistos aqui.
- `pos` «0–15 min antes das refeições»: o RCM diz apenas «pouco tempo antes»; retirado o intervalo numérico.

## `empagliflozina` — Empagliflozina

**Ficheiro:** `index.html (const B, linha 309)` · **RCM usado:** Jardiance 10 mg e 25 mg comprimidos revestidos (`/tmp/rcm/jardiance.txt`, descarregado e extraído nesta sessão). Secção 10 sem data; última renovação da AIM 14-02-2019. · **Estado:** não validada.

**Conforme com o RCM**

- `rcm`: URL correto (já presente).
- `apres` (10 e 25 mg), `ci` (hipersensibilidade) e `gr` («Evitar»: 4.6 «é preferível evitar a utilização de Jardiance durante a gravidez»): conformes.

**Discrepâncias e propostas**

- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Jardiance (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.`.
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «Jardiance é indicado em adultos e crianças com idade igual ou superior a 10 anos para o tratamento da diabetes mellitus tipo 2»  
  Atual: `Diabetes tipo 2; insuficiência cardíaca; doença renal crónica.`  
  Proposto: `Diabetes tipo 2 em adultos e crianças ≥10 anos (monoterapia se metformina inapropriada por intolerância; ou em associação com outros antidiabéticos); insuficiência cardíaca crónica sintomática (adultos); doença renal crónica (adultos).`
- `pos` — *Erro clínico* — RCM 4.2: «Em doentes tolerantes à empagliflozina 10 mg, uma vez por dia, que apresentem uma TFGe ≥ 60 ml/min/1,73 m2 e necessitem de um melhor controlo glicémico, a dose pode ser aumentada até 25 mg, uma vez por dia.»  
  Atual: `10 mg/dia (até 25 mg na DM2). / IC e DRC: 10 mg/dia.`  
  Proposto: `DM2: 10 mg 1×/dia; se tolerada e TFGe ≥60, pode aumentar-se para 25 mg 1×/dia (máx.). / Insuficiência cardíaca: 10 mg 1×/dia. / Doença renal crónica: 10 mg 1×/dia.`
- `ir` — *Erro clínico* — RCM 4.2: «Em doentes com uma TFGe < 60 ml/min/1,73 m2, a dose diária de empagliflozina é de 10 mg.»  
  Atual: `Não iniciar com TFG <20.`  
  Proposto: `TFG ≥60: sem ajuste (até 25 mg na DM2); 20–59: máx. 10 mg/dia (eficácia hipoglicemiante reduzida <45 e provavelmente ausente <30); <20: não iniciar (experiência limitada).`
- `ih` — *Desatualizado/incompleto* — RCM 4.2: «a utilização de empagliflozina nesta população não é recomendada»  
  Atual: `Não recomendada na doença grave.`  
  Proposto: `Sem ajuste; compromisso grave: não recomendada (exposição aumentada, experiência limitada).`
- `ped` — *Desatualizado/incompleto* — RCM 4.2: «Não existem dados disponíveis em crianças com uma TFGe < 60 ml/min/1,73 m² e em crianças com idade inferior a 10 anos.»  
  Atual: `DM2 a partir dos 10 anos.`  
  Proposto: `DM2 ≥10 anos: iniciar 10 mg 1×/dia; pode aumentar-se para 25 mg se necessário (sem dados com TFGe <60). Insuficiência cardíaca e DRC <18 anos: não estabelecida.`
- `prec` — *Desatualizado/incompleto* — RCM 4.4: «O tratamento deve ser interrompido em doentes hospitalizados para intervenções cirúrgicas major ou»  
  Atual: `Suspender 3 dias antes de cirurgia programada e em doença aguda grave (cetoacidose euglicémica).`  
  Proposto: `Não usar na DM1. Interromper em doentes hospitalizados para cirurgia major ou doença aguda grave (cetoacidose: pode ocorrer com glicemia pouco elevada; não reiniciar após cetoacidose prévia com iSGLT2 sem causa resolvida). Vigiar volémia (idosos ≥75 anos, diuréticos, anti-hipertensores). Suspender s…`
- `ea` — *Desatualizado/incompleto* — RCM 4.8 (Tabela 1): «A reação adversa notificada com mais frequência foi a hipoglicemia quando a empagliflozina foi utilizada com sulfonilureia ou insulina»  
  Atual: `Infeções genitais micóticas, poliúria, depleção de volume, cetoacidose.`  
  Proposto: `Muito frequente: hipoglicemia (com sulfonilureia ou insulina). Frequentes: infeções genitais (candidíase vaginal, vulvovaginite, balanite), infeção urinária (incl. pielonefrite e urosepsis), micção aumentada, sede, obstipação, prurido, erupção cutânea, ↑ lípidos séricos; depleção de volume. Raros: c…`
- `int` — *Formato* — RCM 4.5: «O tratamento concomitante com indutores conhecidos das enzimas UGT não é recomendado devido ao risco potencial de diminuição da eficácia.»  
  Atual: `[["diuretico-ansa", "depleção de volume / hipotensão", 1], ["insulina, sulfonilureia", "hipoglicemia: considerar reduzir a dose", 1]]`  
  Proposto: `[["diuretico-ansa", "↑ efeito diurético: depleção de volume/hipotensão", 2], ["diuretico-tiazida", "↑ efeito diurético: depleção de volume/hipotensão", 2], ["insulina", "↑ risco de hipoglicemia: considerar reduzir a dose", 2], ["sulfonilureia", "↑ risco de hipoglicemia: considerar reduzir a dose", 2…`
- `intx` — *Desatualizado/incompleto* — RCM 4.5: «A empagliflozina pode aumentar o efeito diurético das tiazidas e dos diuréticos da ansa»  
  Atual: *(vazio/ausente)*  
  Proposto: `Diuréticos da ansa e tiazidas (↑ diurese; depleção de volume); insulina e sulfonilureias (hipoglicemia: considerar reduzir a dose destes); lítio (pode ↓ litemia); indutores das UGT (rifampicina, fenitoína): possível ↓ de eficácia.`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «Jardiance não deve ser utilizado durante a amamentação.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Não utilizar durante a amamentação (excreção no leite em animais; risco não excluído).`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `prec`: «3 dias antes de cirurgia» não consta deste RCM; confirmar versão em vigor.
- `ea`: frequências exatas de urticária, angioedema, ↑ hematócrito, disúria e depleção de volume a confirmar na tabela 1 (extração imperfeita).
- `int`: o alvo composto `"insulina, sulfonilureia"` não resolve para nenhum id/tag (ver proposta com alvos separados).

## `insulina-glargina` — Insulina glargina

**Ficheiro:** `index.html (const B, linha 310)` · **RCM usado:** Lantus 100 U/mL (frasco, cartucho, SoloStar) (`/tmp/rcm/lantus.txt`). Secção 10 sem data; última renovação da AIM 17-02-2015. · **Estado:** não validada.

**Conforme com o RCM**

- `rcm`: URL correto (já presente).
- `ir`/`ih` («podem diminuir»): conformes com 4.2.
- `ped` (a partir dos 2 anos, 100 U/mL): conforme com 4.1/4.2.

**Discrepâncias e propostas**

- `fonte` — *Formato* — ausente/genérico; proposto: `RCM Lantus (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 17-02-2015). Não validada por revisor clínico.`.
- `apres` — *Desatualizado/incompleto* — RCM 1. Nome do medicamento: «Lantus SoloStar 100 unidades/ml solução injetável numa caneta pré-cheia»  
  Atual: `canetas pré-cheias 100 U/mL e 300 U/mL`  
  Proposto: `Lantus 100 U/mL: frasco, cartucho e caneta pré-cheia SoloStar. (Toujeo 300 U/mL e Abasaglar: RCM próprios.)`
- `ind` — *Desatualizado/incompleto* — RCM 4.1: «Para o tratamento da diabetes mellitus em adultos, adolescentes e crianças de 2 anos de idade ou mais.»  
  Atual: `Diabetes tipo 1 e 2.`  
  Proposto: `Diabetes mellitus em adultos, adolescentes e crianças ≥2 anos.`
- `pos` — *Desatualizado/incompleto* — RCM 4.2: «os doentes que mudam o seu regime de insulina basal de duas vezes ao dia de insulina NPH para o regime de uma vez por dia com Lantus devem reduzir 20-30% a sua dose diária de insulina basal durante as primeiras semanas de tratamento.»  
  Atual: `DM2: iniciar 10 U/dia ou 0,1–0,2 U/kg; titular 2 U a cada 3 dias até glicemia em jejum no alvo. / As concentrações 100 e 300 U/mL não são bioequivalentes.`  
  Proposto: `SC 1×/dia, à mesma hora todos os dias; dose e horário ajustados individualmente (na DM2 pode associar-se a antidiabéticos orais). / Transição de NPH 2×/dia: ↓20–30% da dose basal diária nas primeiras semanas. / Transição de glargina 300 U/mL: ↓ ~20% da dose. / Lantus (100 U/mL) e Toujeo (300 U/mL) n…`
- `ci` — *Desatualizado/incompleto* — RCM 4.3: «Hipersensibilidade à substância ativa ou a qualquer um dos excipientes mencionados na secção 6.1.»  
  Atual: `Hipoglicemia; hipersensibilidade à insulina glargina.`  
  Proposto: `Hipersensibilidade à insulina glargina ou aos excipientes.`
- `prec` — *Desatualizado/incompleto* — RCM 4.2 e 4.4: «O Lantus não deve ser administrado por via intravenosa.»  
  Atual: `Ensinar reconhecimento e tratamento da hipoglicemia.`  
  Proposto: `Apenas SC: não administrar por via IV (hipoglicemia grave); não misturar nem diluir. Não é a insulina de escolha na cetoacidose diabética (usar insulina de ação curta IV). Rodar locais de injeção (lipodistrofia, amiloidose cutânea). Mudança de tipo/marca de insulina sob vigilância médica. Ensinar re…`
- `ea` — *Desatualizado/incompleto* — RCM 4.8: «A hipoglicemia (muito frequente), normalmente a reação adversa mais frequente da terapêutica com insulina»  
  Atual: `Hipoglicemia, ganho ponderal, lipodistrofia no local de injeção.`  
  Proposto: `Muito frequente: hipoglicemia. Frequentes: lipohipertrofia, reações no local de injeção. Pouco frequente: lipoatrofia. Raros: reações alérgicas, perturbações visuais, retinopatia, edema. Muito raras: disgeusia, mialgia. Frequência desconhecida: amiloidose cutânea. (Ganho ponderal não consta da tabel…`
- `intx` — *Desatualizado/incompleto* — RCM 4.5: «As substâncias que podem aumentar o efeito de redução da glicemia e aumentar a suscetibilidade à hipoglicemia, incluem medicamentos antidiabéticos orais»  
  Atual: *(vazio/ausente)*  
  Proposto: `↑ efeito hipoglicemiante: antidiabéticos orais, IECA, disopiramida, fibratos, fluoxetina, IMAO, pentoxifilina, propoxifeno, salicilatos, sulfonamidas. ↓ efeito: corticosteroides, danazol, diazóxido, diuréticos, glucagom, isoniazida, estrogénios e progestagénios, fenotiazinas, somatropina, simpaticom…`
- `int` — *Desatualizado/incompleto* — RCM 4.5: «Os beta-bloqueadores, clonidina, sais de lítio ou bebidas alcoólicas tanto podem potenciar como atenuar o efeito hipoglicemiante da insulina.»  
  Atual: `[["betabloqueante", "mascara sinais de hipoglicemia", 1]]`  
  Proposto: `[["betabloqueante", "podem potenciar ou atenuar o efeito hipoglicemiante e mascarar sinais de hipoglicemia", 1], ["sulfonilureia", "↑ risco de hipoglicemia (antidiabéticos orais)", 2], ["ieca", "↑ efeito hipoglicemiante", 1], ["imao", "↑ efeito hipoglicemiante", 1], ["fluoxetina", "↑ efeito hipoglic…`
- `gr` — *Formato* — RCM 4.6: «Se clinicamente necessário, pode ser considerado o uso de Lantus durante a gravidez.»  
  Atual: `Pode ser usada.`  
  Proposto: `Pode ser considerada se clinicamente necessário (>1000 gravidezes sem efeitos adversos específicos); necessidades ↓ no 1.º trimestre, ↑ no 2.º/3.º e ↓ rapidamente após o parto.`
- `al` — *Desatualizado/incompleto* — RCM 4.6: «As mulheres a amamentar podem necessitar de ajustes da dose de insulina e da dieta.»  
  Atual: *(vazio/ausente)*  
  Proposto: `Compatível (peptídeo digerido no trato GI do lactente); pode ser necessário ajustar a dose de insulina e a dieta.`

**A confirmar no RCM / fora do âmbito dos RCM lidos**

- `marcas`: Abasaglar (100 U/mL) e Toujeo (300 U/mL) têm RCM próprio; `apres` e a posologia inicial «10 U/dia ou 0,1–0,2 U/kg; titular 2 U a cada 3 dias» não constam do RCM Lantus; confirmar nos RCM de Toujeo/Abasaglar antes de reintroduzir.
- `ea` «ganho ponderal»: não consta da tabela de 4.8 do Lantus.

## Resumo em números

| Indicador | Valor |
|---|---|
| Fichas revistas | 13 (11 em `g08.json`, 2 em `index.html`) |
| Propostas de correção (entradas no JSON) | 154 |
| Erro clínico | 8 |
| Desatualizado/incompleto | 112 |
| Formato | 34 |
| Fichas sem `fonte` oficial (não validadas) | 13 (todas; `fonte` atual genérico ou ausente) |
| Fichas sem `rcm` | 11 (todas as de `g08.json`; as de `index.html` já o têm) |
| Fichas sem `al` (aleitamento) | 13 (todas; proposto em todas) |
| Fichas com `intx`/`int` corrigidos | 11 |

**Por ficha**

| Ficha | Erro clínico | Desatualizado/incompleto | Formato |
|---|---|---|---|
| `dapagliflozina` | 0 | 10 | 3 |
| `sitagliptina` | 0 | 9 | 3 |
| `linagliptina` | 0 | 6 | 2 |
| `dulaglutido` | 0 | 8 | 2 |
| `liraglutido` | 0 | 7 | 2 |
| `semaglutido` | 2 | 9 | 2 |
| `tirzepatida` | 3 | 8 | 3 |
| `pioglitazona` | 1 | 8 | 2 |
| `insulina-aspartico` | 0 | 9 | 4 |
| `insulina-degludec` | 0 | 12 | 2 |
| `insulina-lispro` | 0 | 10 | 5 |
| `empagliflozina` | 2 | 7 | 2 |
| `insulina-glargina` | 0 | 9 | 2 |

**Erros clínicos**

- `empagliflozina` · `pos` — RCM 4.2.
- `empagliflozina` · `ir` — RCM 4.2.
- `semaglutido` · `apres` — RCM 1. Nome do medicamento (Rybelsus).
- `semaglutido` · `pos` — RCM 4.2 (Rybelsus e Ozempic).
- `tirzepatida` · `ind` — RCM 4.1.
- `tirzepatida` · `ped` — RCM 4.2.
- `tirzepatida` · `gr` — RCM 4.6.
- `pioglitazona` · `ci` — RCM 4.3.

## Correções propostas (JSON)

Lista completa; para `int` o campo `proposto` é a lista nova completa. Campos ausentes aparecem com `atual` vazio.

```json
[
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/forxiga-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Forxiga (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "10.    DATA DA REVISÃO DO TEXTO",
  "classe": "Formato"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes tipo 2; insuficiência cardíaca (qualquer FE); doença renal crónica.",
  "proposto": "Diabetes tipo 2 em adultos e crianças ≥10 anos (monoterapia se metformina inapropriada por intolerância; ou em associação com outros antidiabéticos); insuficiência cardíaca crónica sintomática (adultos); doença renal crónica (adultos).",
  "rcm_secao": "4.1",
  "citacao": "Forxiga é indicado em adultos e crianças com idade igual ou superior a 10 anos para o tratamento da diabetes mellitus tipo 2",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Infeções genitais micóticas, infeção urinária, poliúria, depleção de volume, hipotensão; cetoacidose diabética euglicémica (rara); gangrena de Fournier (rara); aumento inicial da creatinina.",
  "proposto": "Muito frequente: hipoglicemia (com sulfonilureia ou insulina). Frequentes: vulvovaginite, balanite e infeções genitais; infeção urinária; tonturas; erupção cutânea; dorsalgia; poliúria; disúria; ↑ hematócrito; dislipidemia; ↓ inicial da depuração da creatinina. Pouco frequentes: depleção de volume, sede, obstipação, boca seca, noctúria, ↑ creatinina e ureia. Raros: cetoacidose diabética (DM2). Raros/muito raros: fasciite necrotizante do períneo (gangrena de Fournier; o RCM diz «rara» em 4.4 e coloca-a em «muito raros» na Tabela 1), nefrite tubulointersticial, angioedema.",
  "rcm_secao": "4.8 (Tabela 1)",
  "citacao": "As reações adversas mais frequentemente notificadas em todos os estudos clínicos foram as infeções genitais.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Suspender 3 dias antes de cirurgia major, em jejum prolongado ou doença aguda grave (cetoacidose euglicémica). Rever diuréticos (depleção de volume).",
  "proposto": "Não usar na DM1. Interromper em doentes hospitalizados para cirurgia major ou doença aguda grave e monitorizar cetonas (preferir cetonemia); reiniciar quando as cetonas normalizarem e o doente estiver estável. Suspeitar de cetoacidose perante náuseas, vómitos, dor abdominal, sede, dispneia, confusão ou fadiga, mesmo com glicemia <14 mmol/L; não reiniciar após cetoacidose prévia com iSGLT2 sem causa resolvida. Risco de depleção de volume/hipotensão (idosos, anti-hipertensores, diuréticos): vigiar volémia. Suspender se suspeita de gangrena de Fournier; considerar interromper em pielonefrite/urosepsis. Cuidados preventivos dos pés (↑ amputações com iSGLT2). Monitorizar hematócrito. Testes de glucose urinária positivos; 1,5-AG não fiável.",
  "rcm_secao": "4.4",
  "citacao": "O tratamento deve ser interrompido em doentes hospitalizados para intervenções cirúrgicas major ou devido a doenças agudas graves.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "intx",
  "atual": "Diuréticos (depleção de volume); insulina e sulfonilureias (hipoglicemia); lítio (↓ níveis).",
  "proposto": "Diuréticos da ansa e tiazidas (↑ diurese; depleção de volume e hipotensão); insulina e sulfonilureias (hipoglicemia: considerar reduzir a dose destes); lítio (pode ↓ litemia: monitorizar); teste 1,5-AG não fiável.",
  "rcm_secao": "4.5",
  "citacao": "A dapagliflozina pode aumentar o efeito diurético da tiazida e dos diuréticos da ansa",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "int",
  "atual": [
   [
    "diuretico-ansa",
    "depleção de volume",
    2
   ],
   [
    "insulina",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "litio",
    "↓ níveis de lítio",
    2
   ]
  ],
  "proposto": [
   [
    "diuretico-ansa",
    "↑ efeito diurético: depleção de volume/hipotensão",
    2
   ],
   [
    "diuretico-tiazida",
    "↑ efeito diurético: depleção de volume/hipotensão",
    2
   ],
   [
    "insulina",
    "↑ risco de hipoglicemia: considerar reduzir a dose",
    2
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia: considerar reduzir a dose",
    2
   ],
   [
    "litio",
    "pode ↓ litemia: monitorizar",
    2
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "A dapagliflozina poderá aumentar a excreção renal de lítio e os níveis de lítio no sangue poderão diminuir.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "10 mg 1×/dia (DM2, IC, DRC).",
  "proposto": "DM2: 10 mg 1×/dia.\nInsuficiência cardíaca: 10 mg 1×/dia.\nDoença renal crónica: 10 mg 1×/dia.",
  "rcm_secao": "4.2",
  "citacao": "A dose recomendada é de 10 mg de dapagliflozina uma vez por dia.",
  "classe": "Formato"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Iniciar se TFG ≥25 (IC/DRC) e manter até diálise; o efeito hipoglicemiante diminui com TFG <45.",
  "proposto": "TFG ≥45: sem ajuste; 25–44: sem ajuste de dose, mas eficácia hipoglicemiante reduzida (considerar outro antidiabético na DM2); <25: não iniciar (experiência limitada).",
  "rcm_secao": "4.2",
  "citacao": "Devido à experiência limitada, não é recomendado iniciar o tratamento com dapagliflozina em doentes com TFG < 25 ml/min.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Grave: iniciar 5 mg.",
  "proposto": "Ligeira/moderada: sem ajuste; grave: iniciar 5 mg e, se bem tolerada, aumentar para 10 mg.",
  "rcm_secao": "4.2",
  "citacao": "Em doentes com compromisso hepático grave, recomenda-se uma dose inicial de 5 mg. Se for bem tolerada, a dose pode ser aumentada para 10 mg",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "DM2 ≥10 anos: 10 mg.",
  "proposto": "DM2 ≥10 anos: 10 mg 1×/dia, sem ajuste. Insuficiência cardíaca e DRC <18 anos: segurança e eficácia não estabelecidas.",
  "rcm_secao": "4.2",
  "citacao": "A segurança e eficácia de dapagliflozina para o tratamento da insuficiência cardíaca ou para o tratamento da doença renal crónica em crianças < 18 anos não foram ainda estabelecidas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Não recomendada no 2.º e 3.º trimestres (toxicidade renal em ratos); suspender quando se deteta gravidez.",
  "rcm_secao": "4.6",
  "citacao": "Pelo que, não se recomenda a utilização de dapagliflozina durante o segundo e terceiro trimestres de gravidez.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dapagliflozina",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não utilizar durante a amamentação (excreção no leite em animais; risco não excluído).",
  "rcm_secao": "4.6",
  "citacao": "A dapagliflozina não deve ser utilizada durante a amamentação.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "fonte",
  "atual": "",
  "proposto": "RCM Jardiance (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "10.    DATA DA REVISÃO DO TEXTO",
  "classe": "Formato"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "ind",
  "atual": "Diabetes tipo 2; insuficiência cardíaca; doença renal crónica.",
  "proposto": "Diabetes tipo 2 em adultos e crianças ≥10 anos (monoterapia se metformina inapropriada por intolerância; ou em associação com outros antidiabéticos); insuficiência cardíaca crónica sintomática (adultos); doença renal crónica (adultos).",
  "rcm_secao": "4.1",
  "citacao": "Jardiance é indicado em adultos e crianças com idade igual ou superior a 10 anos para o tratamento da diabetes mellitus tipo 2",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "pos",
  "atual": "10 mg/dia (até 25 mg na DM2).\nIC e DRC: 10 mg/dia.",
  "proposto": "DM2: 10 mg 1×/dia; se tolerada e TFGe ≥60, pode aumentar-se para 25 mg 1×/dia (máx.).\nInsuficiência cardíaca: 10 mg 1×/dia.\nDoença renal crónica: 10 mg 1×/dia.",
  "rcm_secao": "4.2",
  "citacao": "Em doentes tolerantes à empagliflozina 10 mg, uma vez por dia, que apresentem uma TFGe ≥ 60 ml/min/1,73 m2 e necessitem de um melhor controlo glicémico, a dose pode ser aumentada até 25 mg, uma vez por dia.",
  "classe": "Erro clínico"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "ir",
  "atual": "Não iniciar com TFG <20.",
  "proposto": "TFG ≥60: sem ajuste (até 25 mg na DM2); 20–59: máx. 10 mg/dia (eficácia hipoglicemiante reduzida <45 e provavelmente ausente <30); <20: não iniciar (experiência limitada).",
  "rcm_secao": "4.2",
  "citacao": "Em doentes com uma TFGe < 60 ml/min/1,73 m2, a dose diária de empagliflozina é de 10 mg.",
  "classe": "Erro clínico"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "ih",
  "atual": "Não recomendada na doença grave.",
  "proposto": "Sem ajuste; compromisso grave: não recomendada (exposição aumentada, experiência limitada).",
  "rcm_secao": "4.2",
  "citacao": "a utilização de empagliflozina nesta população não é recomendada",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "ped",
  "atual": "DM2 a partir dos 10 anos.",
  "proposto": "DM2 ≥10 anos: iniciar 10 mg 1×/dia; pode aumentar-se para 25 mg se necessário (sem dados com TFGe <60). Insuficiência cardíaca e DRC <18 anos: não estabelecida.",
  "rcm_secao": "4.2",
  "citacao": "Não existem dados disponíveis em crianças com uma TFGe < 60 ml/min/1,73 m² e em crianças com idade inferior a 10 anos.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "prec",
  "atual": "Suspender 3 dias antes de cirurgia programada e em doença aguda grave (cetoacidose euglicémica).",
  "proposto": "Não usar na DM1. Interromper em doentes hospitalizados para cirurgia major ou doença aguda grave (cetoacidose: pode ocorrer com glicemia pouco elevada; não reiniciar após cetoacidose prévia com iSGLT2 sem causa resolvida). Vigiar volémia (idosos ≥75 anos, diuréticos, anti-hipertensores). Suspender se suspeita de gangrena de Fournier; infeções urinárias complicadas (pielonefrite/urosepsis): interromper temporariamente. Cuidados preventivos dos pés (amputações). Monitorizar hematócrito.",
  "rcm_secao": "4.4",
  "citacao": "O tratamento deve ser interrompido em doentes hospitalizados para intervenções cirúrgicas major ou",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "ea",
  "atual": "Infeções genitais micóticas, poliúria, depleção de volume, cetoacidose.",
  "proposto": "Muito frequente: hipoglicemia (com sulfonilureia ou insulina). Frequentes: infeções genitais (candidíase vaginal, vulvovaginite, balanite), infeção urinária (incl. pielonefrite e urosepsis), micção aumentada, sede, obstipação, prurido, erupção cutânea, ↑ lípidos séricos; depleção de volume. Raros: cetoacidose; fasciite necrotizante do períneo (gangrena de Fournier); nefrite tubulointersticial. Outros (frequência a confirmar na Tabela 1): disúria, urticária, angioedema, ↑ hematócrito, ↑ creatinina/↓ TFG.",
  "rcm_secao": "4.8 (Tabela 1)",
  "citacao": "A reação adversa notificada com mais frequência foi a hipoglicemia quando a empagliflozina foi utilizada com sulfonilureia ou insulina",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "int",
  "atual": [
   [
    "diuretico-ansa",
    "depleção de volume / hipotensão",
    1
   ],
   [
    "insulina, sulfonilureia",
    "hipoglicemia: considerar reduzir a dose",
    1
   ]
  ],
  "proposto": [
   [
    "diuretico-ansa",
    "↑ efeito diurético: depleção de volume/hipotensão",
    2
   ],
   [
    "diuretico-tiazida",
    "↑ efeito diurético: depleção de volume/hipotensão",
    2
   ],
   [
    "insulina",
    "↑ risco de hipoglicemia: considerar reduzir a dose",
    2
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia: considerar reduzir a dose",
    2
   ],
   [
    "litio",
    "pode ↓ litemia: monitorizar",
    2
   ],
   [
    "indutor-forte",
    "indutores das UGT (rifampicina, fenitoína): possível ↓ de eficácia; monitorizar glicemia",
    1
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "O tratamento concomitante com indutores conhecidos das enzimas UGT não é recomendado devido ao risco potencial de diminuição da eficácia.",
  "classe": "Formato"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "intx",
  "atual": "",
  "proposto": "Diuréticos da ansa e tiazidas (↑ diurese; depleção de volume); insulina e sulfonilureias (hipoglicemia: considerar reduzir a dose destes); lítio (pode ↓ litemia); indutores das UGT (rifampicina, fenitoína): possível ↓ de eficácia.",
  "rcm_secao": "4.5",
  "citacao": "A empagliflozina pode aumentar o efeito diurético das tiazidas e dos diuréticos da ansa",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "empagliflozina",
  "ficheiro": "index.html (const B)",
  "campo": "al",
  "atual": "",
  "proposto": "Não utilizar durante a amamentação (excreção no leite em animais; risco não excluído).",
  "rcm_secao": "4.6",
  "citacao": "Jardiance não deve ser utilizado durante a amamentação.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/januvia-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Januvia (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "10.   DATA DA REVISÃO DO TEXTO",
  "classe": "Formato"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes tipo 2.",
  "proposto": "Diabetes tipo 2 (adultos): monoterapia se metformina inapropriada (contraindicação/intolerância); associada a metformina, sulfonilureia ou tiazolidinediona (dupla), a sulfonilureia+metformina ou tiazolidinediona+metformina (tripla), ou como adjuvante da insulina (com ou sem metformina).",
  "rcm_secao": "4.1",
  "citacao": "Em doentes adultos com diabetes mellitus tipo 2, Januvia está indicado para melhorar o controlo da glicemia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Cefaleia, nasofaringite; pancreatite aguda (rara); penfigoide bolhoso; artralgias.",
  "proposto": "Frequentes: hipoglicemia (com sulfonilureia ou insulina), cefaleia. Pouco frequentes: tonturas, obstipação, prurido. Rara: trombocitopenia. Frequência desconhecida: pancreatite aguda (incl. necrosante/hemorrágica, fatal), hipersensibilidade (anafilaxia, angioedema, síndrome de Stevens-Johnson, vasculite cutânea), penfigoide bolhoso, doença pulmonar intersticial, vómitos, artralgia, mialgia, dorsalgia, artropatia, insuficiência renal aguda.",
  "rcm_secao": "4.8 (Tabela 1)",
  "citacao": "pancreatite aguda *,†,‡                                                         Frequência desconhecida",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Suspender se dor abdominal sugestiva de pancreatite. Neutro no peso; não causa hipoglicemia em monoterapia.",
  "proposto": "Não usar na DM1 nem na cetoacidose diabética. Pancreatite aguda: suspender se suspeita; não reiniciar se confirmada; precaução se história. Hipersensibilidade grave (nos primeiros 3 meses): suspender. Penfigoide bolhoso: suspender. Com sulfonilureia ou insulina considerar dose menor destes. Avaliar função renal antes de iniciar e periodicamente. Neutra no peso; sem hipoglicemia em monoterapia.",
  "rcm_secao": "4.4",
  "citacao": "Januvia não deve ser usado em doentes com diabetes mellitus tipo 1 ou para o tratamento da cetoacidose diabética.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "intx",
  "atual": "Sulfonilureias e insulina (hipoglicemia: reduzir dose destes); digoxina (↑ ligeiro).",
  "proposto": "Sulfonilureias e insulina (hipoglicemia: considerar reduzir a dose destes); digoxina (↑ ligeiro da exposição: vigiar se risco de toxicidade).",
  "rcm_secao": "4.5",
  "citacao": "os doentes com risco de toxicidade de digoxina devem ser monitorizados quando sitagliptina e digoxina são administradas concomitantemente.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "int",
  "atual": [
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "insulina",
    "↑ risco de hipoglicemia",
    2
   ]
  ],
  "proposto": [
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "insulina",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "digitalico",
    "↑ ligeiro da exposição à digoxina (AUC ~11%): vigiar se risco de toxicidade",
    1
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "a AUC plasmática da digoxina foi aumentada, em média, em cerca de 11 %",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "TFG 30–44: 50 mg/dia; <30: 25 mg/dia.",
  "proposto": "TFG ≥45: sem ajuste; 30–44: 50 mg/dia; <30 (incl. hemodiálise/diálise peritoneal): 25 mg/dia.",
  "rcm_secao": "4.2",
  "citacao": "Para doentes com compromisso renal moderado (TFG ≥ 30 a < 45 ml/min), a dose de Januvia é 50 mg uma vez por dia.",
  "classe": "Formato"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Sem ajuste em ligeira/moderada.",
  "proposto": "Ligeiro/moderado: sem ajuste; grave: não estudada, usar com precaução.",
  "rcm_secao": "4.2",
  "citacao": "Januvia não foi estudado em doentes com compromisso hepático grave e deve ser exercida precaução",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Não recomendada.",
  "proposto": "Não utilizar dos 10 aos 17 anos (eficácia insuficiente); não estudada <10 anos.",
  "rcm_secao": "4.2",
  "citacao": "A sitagliptina não deve ser usada em crianças e adolescentes dos 10 aos 17 anos de idade devido a eficácia insuficiente.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Não utilizar (dados insuficientes; toxicidade reprodutiva em animais).",
  "rcm_secao": "4.6",
  "citacao": "Devido à ausência de dados no ser humano, Januvia não deve ser utilizado durante a gravidez.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sitagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não utilizar durante a amamentação (excreção no leite em animais).",
  "rcm_secao": "4.6",
  "citacao": "Januvia não deve ser utilizada durante a amamentação.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "linagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/trajenta-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "linagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Trajenta (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 22-03-2016). Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "Data da última renovação: 22 de março de 2016",
  "classe": "Formato"
 },
 {
  "id": "linagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes tipo 2.",
  "proposto": "Diabetes tipo 2 (adultos): monoterapia se metformina inadequada por intolerância ou contraindicada por compromisso renal; em associação com outros antidiabéticos, incl. insulina.",
  "rcm_secao": "4.1",
  "citacao": "Trajenta é indicado em adultos com diabetes mellitus tipo 2 como adjuvante da dieta e do exercício",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "linagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Nasofaringite, tosse; pancreatite (rara); penfigoide bolhoso.",
  "proposto": "Muito frequente: hipoglicemia (com metformina + sulfonilureia). Frequente: ↑ lipase. Pouco frequentes: nasofaringite, tosse, hipersensibilidade, obstipação (com insulina), erupção cutânea, ↑ amilase. Raros: pancreatite, penfigoide bolhoso, angioedema, urticária.",
  "rcm_secao": "4.8 (Tabela 1)",
  "citacao": "Hipoglicemia1                                                    muito frequente",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "linagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Excreção biliar: sem ajuste renal (útil na DRC).",
  "proposto": "Não usar na DM1 nem na cetoacidose diabética. Pancreatite aguda: suspender se suspeita; não reiniciar se confirmada; precaução se história. Penfigoide bolhoso: suspender. Com sulfonilureia ou insulina considerar dose menor destes. Sem ajuste renal (útil na DRC).",
  "rcm_secao": "4.4",
  "citacao": "A linagliptina não deve ser utilizada em doentes com diabetes tipo 1 ou para o tratamento da cetoacidose diabética.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "linagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Sem ajuste.",
  "proposto": "Sem ajuste (estudos farmacocinéticos); sem experiência clínica em compromisso hepático.",
  "rcm_secao": "4.2",
  "citacao": "embora não exista experiência clínica com estes doentes",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "linagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Não recomendada.",
  "proposto": "Não recomendada (eficácia não demonstrada dos 10 aos 17 anos); não estudada <10 anos.",
  "rcm_secao": "4.2",
  "citacao": "Um ensaio clínico não estabeleceu a eficácia em doentes pediátricos dos 10 aos 17 anos de idade",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "linagliptina",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Decidir entre suspender a amamentação ou o tratamento (excreção no leite em animais; risco não excluído).",
  "rcm_secao": "4.6",
  "citacao": "Tem de ser tomada uma decisão sobre a descontinuação da amamentação ou a descontinuação/abstenção da terapêutica com linagliptina",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dulaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/trulicity-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "dulaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Trulicity (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 23-08-2019). Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "Data da última renovação: 23 agosto 2019",
  "classe": "Formato"
 },
 {
  "id": "dulaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes tipo 2; redução do risco cardiovascular.",
  "proposto": "Diabetes tipo 2 em adultos e crianças ≥10 anos: monoterapia se metformina contraindicada ou inadequada por intolerância; em associação com outros antidiabéticos.",
  "rcm_secao": "4.1",
  "citacao": "Trulicity é indicado para o tratamento de doentes com 10 ou mais anos de idade com diabetes mellitus tipo 2",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dulaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Náuseas, vómitos, diarreia, dor abdominal; pancreatite (rara); colelitíase.",
  "proposto": "Muito frequentes: náuseas, diarreia, vómitos, dor abdominal, hipoglicemia (com insulina, sulfonilureia ou metformina). Frequentes: ↓ apetite, dispepsia, obstipação, flatulência, distensão abdominal, DRGE, eructação, fadiga, taquicardia sinusal, BAV de 1.º grau. Pouco frequentes: desidratação, hipersensibilidade, disgeusia, colelitíase, colecistite, reações no local de injeção. Raros: pancreatite aguda, esvaziamento gástrico retardado, anafilaxia, angioedema.",
  "rcm_secao": "4.8 (Tabela 1)",
  "citacao": "As reações adversas notificadas com maior frequência nos ensaios clínicos foram de foro gastrointestinal, incluindo náuseas, vómitos e diarreia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dulaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Como semaglutido.",
  "proposto": "Não usar na DM1 nem na cetoacidose (não substitui a insulina; cetoacidose se a insulina for reduzida rapidamente). Não recomendado em doença gastrointestinal grave, incl. gastroparésia grave. Risco de aspiração em anestesia geral/sedação profunda. Desidratação (pode causar lesão renal). Pancreatite aguda: suspender se suspeita; não reiniciar se confirmada. Com sulfonilureia ou insulina: reduzir dose destes.",
  "rcm_secao": "4.4",
  "citacao": "O dulaglutido não deve ser utilizado em doentes com diabetes mellitus tipo 1 ou no tratamento da cetoacidose diabética.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dulaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "1,5 mg SC 1×/semana (0,75 mg em populações vulneráveis); aumentar até 3–4,5 mg.",
  "proposto": "Monoterapia: 0,75 mg SC 1×/semana.\nAssociação: 1,5 mg SC 1×/semana; se necessário, 3 mg e depois 4,5 mg após ≥4 semanas em cada dose (máx. 4,5 mg/semana).\nCrianças ≥10 anos: 0,75 mg 1×/semana; pode aumentar-se para 1,5 mg após ≥4 semanas (máx. 1,5 mg/semana).",
  "rcm_secao": "4.2",
  "citacao": "A dose recomendada é de 0,75 mg uma vez por semana.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dulaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "TFG 15–89: sem ajuste; <15: não recomendado (experiência muito limitada).",
  "rcm_secao": "4.2",
  "citacao": "Não é necessário um ajuste da dose em doentes com compromisso renal ligeiro, moderado ou grave (TFGe < 90 a ≥ 15 ml/min/1,73m2).",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dulaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "≥10 anos: 0,75 mg/semana.",
  "proposto": "≥10 anos: 0,75 mg/semana; pode aumentar-se para 1,5 mg após ≥4 semanas (máx. 1,5 mg/semana). <10 anos: não estabelecida.",
  "rcm_secao": "4.2",
  "citacao": "A dose máxima é de 1,5 mg uma vez por semana.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dulaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Não recomendado (toxicidade reprodutiva em animais; dados escassos).",
  "rcm_secao": "4.6",
  "citacao": "Por isso, não se recomenda a utilização de dulaglutido durante a gravidez.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dulaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não utilizar durante a amamentação (risco não excluído).",
  "rcm_secao": "4.6",
  "citacao": "O dulaglutido não deve ser utilizado durante a amamentação.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "liraglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/victoza-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "liraglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Victoza (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 11-04-2014). Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "Data da última renovação: 11 de abril de 2014",
  "classe": "Formato"
 },
 {
  "id": "liraglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes tipo 2; obesidade (Saxenda).",
  "proposto": "Diabetes tipo 2 em adultos, adolescentes e crianças ≥10 anos (Victoza): monoterapia se metformina inapropriada por intolerância/contraindicação; em adição a outros antidiabéticos. Obesidade (Saxenda): RCM próprio.",
  "rcm_secao": "4.1",
  "citacao": "Victoza é indicado no tratamento de adultos, adolescentes e crianças com 10 anos de idade ou mais com diabetes mellitus tipo 2",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "liraglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Náuseas, vómitos, diarreia; pancreatite (rara); colelitíase; taquicardia.",
  "proposto": "Muito frequentes: náuseas, diarreia. Frequentes: vómitos, dispepsia, dor abdominal superior, obstipação, gastrite, flatulência, hipoglicemia, ↓ apetite, cefaleia, tonturas, ↑ ritmo cardíaco, nasofaringite, bronquite, erupção cutânea, fadiga, reações no local de injeção, ↑ lipase e amilase. Pouco frequentes: colelitíase, colecistite, desidratação, esvaziamento gástrico retardado, compromisso/insuficiência renal aguda, urticária, prurido, disgeusia. Pancreatite; reações anafiláticas (raras); amiloidose cutânea (frequência desconhecida).",
  "rcm_secao": "4.8 (Quadro 1)",
  "citacao": "náuseas e diarreia foram muito frequentes, enquanto vómitos, obstipação, dores abdominais e dispepsia foram frequentes",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "liraglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Como semaglutido.",
  "proposto": "Não usar na DM1 nem na cetoacidose (não substitui a insulina). Não recomendado em IC classe IV NYHA, doença inflamatória intestinal e gastroparesia diabética (experiência limitada). Pancreatite aguda: suspender se suspeita; não reiniciar se confirmada. Doença tiroideia pré-existente: precaução (bócio). Hipoglicemia com sulfonilureia/insulina: reduzir dose destes. Desidratação (lesão renal). Risco de aspiração em anestesia geral/sedação profunda. Alternar locais de injeção (amiloidose cutânea).",
  "rcm_secao": "4.4",
  "citacao": "Existe uma experiência limitada em doentes com doença inflamatória do intestino e gastroparesia diabética.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "liraglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "intx",
  "atual": "Insulina e sulfonilureias.",
  "proposto": "Insulina e sulfonilureias (hipoglicemia); varfarina e outros cumarínicos (monitorizar o INR mais frequentemente ao iniciar).",
  "rcm_secao": "4.5",
  "citacao": "é recomendada a monitorização mais frequente da RNI",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "liraglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "int",
  "atual": [
   [
    "insulina",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia",
    2
   ]
  ],
  "proposto": [
   [
    "insulina",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "varfarina",
    "monitorizar INR mais frequentemente ao iniciar",
    1
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "Após o início do tratamento com liraglutido em doentes a tomarem varfarina ou outros derivados da cumarina, é recomendada a monitorização mais frequente da RNI",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "liraglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Não utilizar (toxicidade reprodutiva em animais); preferir insulina; suspender se planeia ou ocorre gravidez.",
  "rcm_secao": "4.6",
  "citacao": "O liraglutido não deve ser utilizado durante a gravidez, sendo recomendada, em alternativa, a utilização de insulina.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "liraglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não utilizar durante a amamentação (falta de experiência; ↓ crescimento neonatal em ratinhos).",
  "rcm_secao": "4.6",
  "citacao": "Victoza não deve ser utilizado durante a amamentação.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/ozempic-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Ozempic e RCM Rybelsus (EMA), consultados em 11-12-2026; data de revisão do texto não indicada nos documentos. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "10.   DATA DA REVISÃO DO TEXTO",
  "classe": "Formato"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "apres",
  "atual": "caneta SC 0,25, 0,5, 1, 2 mg/semana; comp. 3, 7, 14 mg (formulações orais mais recentes conforme RCM); Wegovy até 2,4 mg/semana",
  "proposto": "Ozempic: solução injetável SC em caneta ou seringa pré-cheia (0,25, 0,5, 1 e 2 mg/semana). Rybelsus: comp. 1,5, 4, 9, 25 e 50 mg.",
  "rcm_secao": "1. Nome do medicamento (Rybelsus)",
  "citacao": "Rybelsus 1,5 mg comprimidos Rybelsus 4 mg comprimidos Rybelsus 9 mg comprimidos Rybelsus 25 mg comprimidos Rybelsus 50 mg comprimidos",
  "classe": "Erro clínico"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "SC: 0,25 mg/semana 4 semanas, depois 0,5 mg; aumentar até 1–2 mg/semana (Wegovy até 2,4 mg).\nOral: 3 mg/dia 30 dias, depois 7 mg, até 14 mg, em jejum com ≤120 mL de água, 30 min antes de comer.",
  "proposto": "Ozempic (SC): 0,25 mg 1×/semana durante 4 semanas; depois 0,5 mg; se necessário 1 mg após ≥4 semanas e 2 mg após ≥4 semanas com 1 mg (máx. 2 mg/semana; 0,25 mg não é dose de manutenção).\nRybelsus (oral): 1,5 mg 1×/dia durante 1 mês; depois 4 mg; se necessário 9, 25 e 50 mg, com ≥1 mês em cada dose (máx. 50 mg/dia; 1 comprimido por dia). Tomar em jejum (≥8 h), engolir inteiro com ≤120 mL de água e aguardar ≥30 min antes de comer, beber ou tomar outros medicamentos orais.",
  "rcm_secao": "4.2 (Rybelsus e Ozempic)",
  "citacao": "A dose inicial de semaglutido é de 1,5 mg uma vez por dia, durante um mês. Após um mês, a dose deve ser aumentada para uma dose de manutenção de 4 mg uma vez por dia.",
  "classe": "Erro clínico"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes tipo 2; obesidade/excesso de peso com comorbilidade (Wegovy); redução do risco cardiovascular.",
  "proposto": "Diabetes tipo 2 em adultos (Ozempic, Rybelsus): monoterapia se metformina inapropriada por intolerância/contraindicação; em associação com outros antidiabéticos. (Obesidade: Wegovy, RCM próprio.)",
  "rcm_secao": "4.1",
  "citacao": "Ozempic é indicado no tratamento de adultos com diabetes mellitus tipo 2 insuficientemente controlada",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Náuseas, vómitos, diarreia, obstipação (sobretudo na titulação); colelitíase; pancreatite (rara); agravamento de retinopatia diabética com descida rápida da HbA1c; perda de massa muscular.",
  "proposto": "Muito frequentes: náuseas, diarreia; hipoglicemia (com insulina ou sulfonilureia). Frequentes: vómitos, dor abdominal, distensão, obstipação, dispepsia, gastrite, DRGE, eructação, flatulência, tonturas, cefaleia, ↓ apetite, fadiga, ↑ lipase e amilase, ↓ peso, colelitíase (SC), complicações da retinopatia diabética (SC), disestesia (oral). Pouco frequentes: ↑ frequência cardíaca, esvaziamento gástrico retardado, disgeusia, hipersensibilidade; pancreatite aguda (pouco frequente SC; rara oral). Raros: reação anafilática, neuropatia ótica isquémica anterior não arterítica (NOIAN). Frequência desconhecida: obstrução intestinal, angioedema.",
  "rcm_secao": "4.8 (Quadro 1)",
  "citacao": "As reações adversas mais frequentemente notificadas nos ensaios clínicos foram as perturbações gastrointestinais",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Antecedentes pessoais/familiares de carcinoma medular da tiroide ou MEN2 (precaução). Retinopatia. Aspiração em anestesia (esvaziamento gástrico lento). Desidratação com vómitos (lesão renal).",
  "proposto": "Não usar na cetoacidose diabética (não substitui a insulina). Não recomendado em IC classe IV NYHA nem na gastroparesia grave. Pancreatite aguda: suspender se suspeita; não reiniciar se confirmada. NOIAN: perda súbita de visão exige exame oftalmológico; suspender se confirmada. Retinopatia diabética: precaução, sobretudo com insulina (2 mg SC e 25/50 mg oral não recomendados se retinopatia não controlada/instável). Hipoglicemia com sulfonilureia/insulina: reduzir dose destes. Desidratação com vómitos/diarreia (lesão renal). Risco de aspiração em anestesia geral/sedação profunda. Oral: absorção muito variável (resposta inferior à esperada).",
  "rcm_secao": "4.4",
  "citacao": "Dados de estudos epidemiológicos indicam um aumento do risco de neuropatia ótica isquémica anterior não arterítica (NOIAN) durante o tratamento com semaglutido.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "intx",
  "atual": "Insulina e sulfonilureias (hipoglicemia); atraso do esvaziamento gástrico altera absorção oral (varfarina: vigiar INR; contracetivos orais com vómitos).",
  "proposto": "Insulina e sulfonilureias (hipoglicemia: reduzir dose destes); varfarina e outros cumarínicos (monitorizar INR com frequência ao iniciar); levotiroxina oral (↑ AUC 33%: monitorizar função tiroideia); atraso do esvaziamento gástrico pode alterar a absorção de outros fármacos orais (Rybelsus: aguardar ≥30 min antes de outros medicamentos orais). Sem efeito clinicamente relevante nos contracetivos orais.",
  "rcm_secao": "4.5",
  "citacao": "Deve ser considerada a monitorização de parâmetros da função tiroideia em doentes tratados simultaneamente com semaglutido e levotiroxina.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "int",
  "atual": [
   [
    "insulina",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "varfarina",
    "vigiar INR",
    1
   ]
  ],
  "proposto": [
   [
    "insulina",
    "↑ risco de hipoglicemia: reduzir dose",
    2
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia: reduzir dose",
    2
   ],
   [
    "varfarina",
    "monitorizar INR com frequência ao iniciar (↓ INR notificada com acenocumarol)",
    1
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "Após o início do tratamento com semaglutido em doentes a tomar varfarina ou outros derivados da cumarina, é recomendada a monitorização frequente da INR.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Sem ajuste; dados limitados em doença renal terminal.",
  "proposto": "Sem ajuste (ligeira, moderada ou grave); doença renal terminal: experiência limitada (precaução com a forma oral).",
  "rcm_secao": "4.2",
  "citacao": "A experiência com a utilização de semaglutido em doentes com doença renal terminal é limitada. Deve haver precaução durante o tratamento destes doentes com semaglutido oral",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Obesidade ≥12 anos (Wegovy).",
  "proposto": "Ozempic e Rybelsus: <18 anos, segurança e eficácia não estabelecidas. (Wegovy: RCM próprio.)",
  "rcm_secao": "4.2",
  "citacao": "A segurança e eficácia de Rybelsus em crianças e adolescentes com idade inferior a 18 anos não foram estabelecidas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Contraindicado (suspender 2 meses antes da conceção).",
  "proposto": "Não utilizar na gravidez (toxicidade reprodutiva em animais; dados limitados); suspender ≥2 meses antes de gravidez planeada; contraceção em mulheres com potencial para engravidar. Não consta de 4.3 como contraindicação.",
  "rcm_secao": "4.6",
  "citacao": "Por conseguinte, o semaglutido não deve ser utilizado durante a gravidez.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "semaglutido",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não utilizar durante a amamentação (risco não excluído; excretado no leite em ratos).",
  "rcm_secao": "4.6",
  "citacao": "o semaglutido não deve ser utilizado durante a amamentação.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/mounjaro-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Mounjaro (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "10.   DATA DA REVISÃO DO TEXTO",
  "classe": "Formato"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "apres",
  "atual": "caneta SC 2,5, 5, 7,5, 10, 12,5, 15 mg",
  "proposto": "Solução injetável SC: caneta pré-cheia e frasco para injetáveis (2,5, 5, 7,5, 10, 12,5 e 15 mg); KwikPen multidose (2,5 a 15 mg/dose; 4 doses por caneta).",
  "rcm_secao": "1. Nome do medicamento",
  "citacao": "Mounjaro 2,5 mg/dose KwikPen solução injetável em caneta pré-cheia",
  "classe": "Formato"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes tipo 2; obesidade/excesso de peso com comorbilidade; apneia obstrutiva do sono com obesidade (conforme RCM).",
  "proposto": "Diabetes tipo 2 em adultos e crianças ≥10 anos (monoterapia se metformina inadequada; em associação com outros antidiabéticos); controlo do peso em adultos com IMC ≥30 ou ≥27 com pelo menos uma comorbilidade relacionada com o peso. Apneia obstrutiva do sono e ICFEp: apenas dados em 5.1, não constam como indicação.",
  "rcm_secao": "4.1",
  "citacao": "Para os resultados dos ensaios clínicos relativos à apneia obstrutiva do sono (AOS) e insuficiência cardíaca com fração de ejeção preservada (ICFEp), ver secção 5.1.",
  "classe": "Erro clínico"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Náuseas, diarreia, vómitos, obstipação, diminuição do apetite; pancreatite (rara); colelitíase.",
  "proposto": "Muito frequentes: náuseas, diarreia, vómitos, dor abdominal, obstipação, fadiga; hipoglicemia (DM2 com sulfonilureia ou insulina); ↓ apetite. Frequentes: dispepsia, distensão abdominal, eructação, flatulência, DRGE, tonturas, hipotensão, queda de cabelo, reações no local de injeção, ↑ frequência cardíaca, ↑ lipase/amilase/calcitonina, hipersensibilidade. Pouco frequentes: colelitíase, colecistite, pancreatite aguda, esvaziamento gástrico retardado, disgeusia, disestesia. Raros: reação anafilática, angioedema.",
  "rcm_secao": "4.8 (Tabela 1)",
  "citacao": "A incidência de náuseas, diarreia e vómitos foi superior durante o período de titulação da dose, diminuindo ao longo do tempo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Como agonistas GLP-1. Reduz eficácia de contracetivos orais (usar método não oral ou de barreira 4 semanas após início e após cada aumento).",
  "proposto": "Pancreatite: não estudada com história de pancreatite (precaução); suspender se suspeita; não reiniciar se confirmada. Doença gastrointestinal grave, incl. gastroparesia grave: precaução. Desidratação por efeitos GI (sobretudo idosos): risco de lesão renal aguda. Retinopatia diabética: monitorizar. Risco de aspiração em anestesia geral/sedação profunda. Hipoglicemia com sulfonilureia/insulina: reduzir dose destes. Contracetivos orais: sem ajuste de dose.",
  "rcm_secao": "4.4",
  "citacao": "A tirzepatida não foi estudada em doentes com história de pancreatite, e deve ser utilizada com precaução nestes doentes.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "intx",
  "atual": "Contracetivos orais (↓ absorção); insulina e sulfonilureias.",
  "proposto": "Insulina e sulfonilureias (hipoglicemia: reduzir dose destes); contracetivos orais (↓ transitória de Cmax/AUC; sem ajuste de dose); atraso do esvaziamento gástrico: monitorizar fármacos orais de índice terapêutico estreito.",
  "rcm_secao": "4.5",
  "citacao": "recomenda-se monitorizar os doentes a receber medicamentos orais com um índice terapêutico estreito",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "int",
  "atual": [
   [
    "contracetivo-hormonal",
    "↓ eficácia dos contracetivos orais",
    2
   ],
   [
    "insulina",
    "↑ risco de hipoglicemia",
    2
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia",
    2
   ]
  ],
  "proposto": [
   [
    "contracetivo-hormonal",
    "↓ transitória da absorção (Cmax EE −59%, AUC −20%); sem ajuste de dose segundo o RCM",
    1
   ],
   [
    "insulina",
    "↑ risco de hipoglicemia: reduzir dose",
    2
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia: reduzir dose",
    2
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "Esta redução na exposição após uma dose única de tirzepatida não é considerada clinicamente relevante. Não é necessário ajustar a dose dos contracetivos orais.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "2,5 mg SC 1×/semana 4 semanas, depois aumentar 2,5 mg cada ≥4 semanas até 5–15 mg.",
  "proposto": "Adultos: 2,5 mg SC 1×/semana durante 4 semanas; depois 5 mg; se necessário, +2,5 mg após ≥4 semanas na mesma dose (manutenção 5, 10 ou 15 mg; máx. 15 mg/semana).\nCrianças ≥10 anos (DM2): manutenção 5 ou 10 mg (máx. 10 mg/semana).",
  "rcm_secao": "4.2",
  "citacao": "A dose máxima é de 15 mg uma vez por semana.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Sem ajuste, incl. doença renal terminal; experiência limitada em compromisso grave/terminal: precaução.",
  "rcm_secao": "4.2",
  "citacao": "Não é necessário um ajuste da dose em doentes com compromisso renal incluindo doença renal em estado terminal (DRET).",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Sem ajuste.",
  "proposto": "Sem ajuste; experiência limitada em compromisso grave: precaução.",
  "rcm_secao": "4.2",
  "citacao": "A experiência com a utilização de tirzepatida em doentes com compromisso hepático grave é limitada.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Não estabelecida.",
  "proposto": "DM2 ≥10 anos: manutenção 5 ou 10 mg/semana (máx. 10 mg); precaução ao subir para 10 mg se <60 kg. <10 anos (DM2) e <18 anos (controlo do peso): não estabelecida.",
  "rcm_secao": "4.2",
  "citacao": "A dose máxima é de 10 mg uma vez por semana.",
  "classe": "Erro clínico"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Contraindicada.",
  "proposto": "Não recomendada na gravidez nem em mulheres com potencial para engravidar sem contraceção; suspender ≥1 mês antes de gravidez planeada. Não consta de 4.3 como contraindicação.",
  "rcm_secao": "4.6",
  "citacao": "Tirzepatida não é recomendada durante a gravidez e em mulheres com potencial para engravidar que não utilizam métodos contracetivos.",
  "classe": "Erro clínico"
 },
 {
  "id": "tirzepatida",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Pode ser considerada durante a amamentação (tirzepatida indetetável a muito baixa no leite).",
  "rcm_secao": "4.6",
  "citacao": "Em geral, a tirzepatida pode ser considerada para uso durante a amamentação.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/actos-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Actos (EMA), consultado em 11-12-2026; data de revisão do texto 08/2023. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "10.   DATA DA REVISÃO DO TEXTO 08/2023",
  "classe": "Formato"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes tipo 2 (2.ª/3.ª linha); off-label: esteato-hepatite não alcoólica.",
  "proposto": "Diabetes tipo 2 em adultos, 2.ª ou 3.ª linha: monoterapia se metformina inadequada; com metformina; com sulfonilureia (só se metformina contraindicada/não tolerada); tripla com metformina + sulfonilureia; com insulina (se metformina inadequada). Reavaliar aos 3–6 meses e suspender se resposta inadequada. (Esteato-hepatite não alcoólica: utilização fora do RCM.)",
  "rcm_secao": "4.1",
  "citacao": "A pioglitazona está indicada como tratamento de segunda ou terceira linha da diabetes mellitus tipo 2",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Aumento de peso, edema, insuficiência cardíaca; fraturas (mulheres); possível aumento do risco de cancro da bexiga; anemia.",
  "proposto": "Frequentes: infeção respiratória alta, anemia, hipoestesia, distúrbios visuais, IC (com insulina), hipoglicemia (com sulfonilureia/insulina). Pouco frequentes: sinusite, insónia, cancro da bexiga. Retenção de líquidos com aumento de peso e edema; fraturas ósseas em mulheres (ver 4.4). Muito raras: disfunção hepatocelular. Frequência desconhecida: hipersensibilidade e reações alérgicas, edema macular.",
  "rcm_secao": "4.8 (tabela)",
  "citacao": "cancro da bexiga            pouco        pouco         pouco         pouco         pouco",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Insuficiência cardíaca (qualquer classe); IH; cetoacidose; cancro da bexiga ou hematúria não investigada.",
  "proposto": "Hipersensibilidade; insuficiência cardíaca ou história de IC (NYHA I–IV); compromisso hepático; cetoacidose diabética; cancro da bexiga ou história prévia de cancro da bexiga; hematúria macroscópica não investigada.",
  "rcm_secao": "4.3",
  "citacao": "insuficiência cardíaca ou história de insuficiência cardíaca (NYHA graus I a IV)",
  "classe": "Erro clínico"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Reavaliar ao fim de 3–6 meses. Provas hepáticas.",
  "proposto": "Medir enzimas hepáticas antes de iniciar (não iniciar se ALT >2,5× LSN ou doença hepática); parar se ALT persistentemente >3× LSN ou icterícia. Retenção de líquidos/IC: iniciar com dose mais baixa se fatores de risco ou idosos; vigiar peso e edema, sobretudo com insulina ou AINE. Avaliar fatores de risco de cancro da bexiga e investigar hematúria macroscópica antes de iniciar. Risco de fraturas (mulheres). Edema macular: avaliação oftalmológica se alteração visual. Reavaliar aos 3–6 meses. Pode restabelecer a ovulação no SOP.",
  "rcm_secao": "4.4",
  "citacao": "As enzimas hepáticas devem ser verificadas antes do início da terapêutica com pioglitazona em todos os doentes.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "intx",
  "atual": "Gemfibrozil (↑ níveis, CYP2C8); rifampicina (↓); insulina (edema e IC).",
  "proposto": "Gemfibrozil (↑ AUC ~3×, CYP2C8: considerar reduzir a dose); rifampicina (↓ AUC 54%: pode ser necessário aumentar a dose); insulina e AINE (edema e IC).",
  "rcm_secao": "4.5",
  "citacao": "A administração concomitante de pioglitazona com gemfibrozil (um inibidor do citocromo P450 2C8) originou um aumento de 3 vezes na AUC da pioglitazona.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "int",
  "atual": [
   [
    "gemfibrozil",
    "↑ níveis de pioglitazona",
    2
   ],
   [
    "insulina",
    "↑ edema e IC",
    2
   ]
  ],
  "proposto": [
   [
    "gemfibrozil",
    "↑ AUC ~3× (CYP2C8): considerar reduzir a dose de pioglitazona",
    2
   ],
   [
    "rifampicina",
    "↓ AUC 54%: pode ser necessário aumentar a dose",
    2
   ],
   [
    "insulina",
    "↑ edema e risco de IC",
    2
   ],
   [
    "aine",
    "edema periférico e IC notificados",
    1
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "A coadministração de pioglitazona com rifampicina (um indutor do citocromo P450 2C8) originou uma diminuição de 54% na AUC da pioglitazona.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "15–30 mg 1×/dia; máx. 45 mg.",
  "proposto": "Iniciar com 15 ou 30 mg 1×/dia; aumentar progressivamente até 45 mg 1×/dia (máx.). Idosos: iniciar com a dose mais baixa. Com insulina: manter a dose de insulina; reduzir se hipoglicemia.",
  "rcm_secao": "4.2",
  "citacao": "O tratamento com pioglitazona pode ser iniciado em doses de 15 mg ou de 30 mg uma vez por dia. A dose pode ser aumentada progressivamente até 45 mg uma vez por dia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Contraindicada.",
  "proposto": "Não utilizar (dados humanos inadequados; ↓ crescimento fetal em animais).",
  "rcm_secao": "4.6",
  "citacao": "não devendo a pioglitazona ser utilizada na gravidez.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "pioglitazona",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não administrar a mulheres que amamentam.",
  "rcm_secao": "4.6",
  "citacao": "A pioglitazona não deve, por isso, ser administrada a mulheres que se encontram a amamentar.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/novorapid-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM NovoRapid (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 30-04-2009). Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "Data da última renovação: 30 de Abril de 2009",
  "classe": "Formato"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes mellitus (insulina prandial e correção); perfusão IV em cetoacidose e hiperglicemia hospitalar (alternativa à insulina humana).",
  "proposto": "Diabetes mellitus em adultos, adolescentes e crianças ≥1 ano (insulina prandial e de correção).",
  "rcm_secao": "4.1",
  "citacao": "NovoRapid está indicado no tratamento da diabetes mellitus em adultos, adolescentes e crianças com 1 ano de idade ou mais.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Hipoglicemia; lipodistrofia; hipocaliemia; reações locais; aumento de peso.",
  "proposto": "Muito frequente: hipoglicemia. Pouco frequentes: urticária, erupção cutânea, anomalias de refração, retinopatia diabética, lipodistrofia, reações no local de injeção, edema. Rara: neuropatia periférica dolorosa. Muito rara: reação anafilática. Frequência desconhecida: amiloidose cutânea.",
  "rcm_secao": "4.8",
  "citacao": "Doenças do metabolismo e da Muito frequentes – Hipoglicemia*",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Hipoglicemia.",
  "proposto": "Hipersensibilidade à insulina aspártico ou aos excipientes. Não injetar durante hipoglicemia ou suspeita de hipoglicemia.",
  "rcm_secao": "4.3 e 4.4",
  "citacao": "Hipersensibilidade à substância ativa ou a qualquer um dos excipientes (ver secção 6.1).",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Injetar 0–15 min antes da refeição (Fiasp até 20 min após o início). Rodar locais de injeção. Ajustar em doença aguda e exercício.",
  "proposto": "Administrar imediatamente antes da refeição (ou logo após, se necessário). Rodar locais de injeção (lipodistrofia, amiloidose cutânea). Hipoglicemia pode ocorrer mais cedo do que com insulina humana solúvel. Pioglitazona: risco de IC. Ajustar em doença, exercício, alteração da dieta e viagens com mudança de fuso horário. Em bomba não misturar com outra insulina; em seringa só com NPH (NovoRapid primeiro).",
  "rcm_secao": "4.4",
  "citacao": "Devido ao início de ação mais rápido, NovoRapid deve, geralmente, ser administrado imediatamente antes da refeição.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "intx",
  "atual": "Bloqueadores beta (mascaram hipoglicemia); corticoides, tiazidas (hiperglicemia); sulfonilureias, GLP-1 e iSGLT2 (hipoglicemia aditiva); álcool.",
  "proposto": "↓ necessidades de insulina: antidiabéticos orais, IMAO, betabloqueantes, IECA, salicilatos, esteroides anabolizantes, sulfonamidas. ↑ necessidades: contracetivos orais, tiazidas, glucocorticoides, hormonas tiroideias, simpaticomiméticos, hormona do crescimento, danazol. Betabloqueantes podem mascarar a hipoglicemia; octreótido/lanreótido e álcool: efeito variável. Pioglitazona: IC.",
  "rcm_secao": "4.5",
  "citacao": "Os bloqueadores beta podem mascarar os sintomas de hipoglicemia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "int",
  "atual": [
   [
    "betabloqueante",
    "mascara hipoglicemia",
    1
   ],
   [
    "corticoide",
    "hiperglicemia",
    1
   ],
   [
    "sulfonilureia",
    "hipoglicemia aditiva",
    2
   ]
  ],
  "proposto": [
   [
    "betabloqueante",
    "podem mascarar sintomas de hipoglicemia e ↓ necessidades de insulina",
    1
   ],
   [
    "corticoide",
    "↑ necessidades de insulina (hiperglicemia)",
    1
   ],
   [
    "diuretico-tiazida",
    "↑ necessidades de insulina",
    1
   ],
   [
    "contracetivo-hormonal",
    "↑ necessidades de insulina",
    1
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia (antidiabéticos orais ↓ necessidades de insulina)",
    2
   ],
   [
    "ieca",
    "↓ necessidades de insulina",
    1
   ],
   [
    "imao",
    "↓ necessidades de insulina",
    1
   ],
   [
    "glitazona",
    "retenção de líquidos: risco de IC",
    2
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "As seguintes substâncias podem aumentar as necessidades de insulina do doente: Contracetivos orais, tiazidas, glucocorticoides, hormonas tiroideias, simpaticomiméticos, hormona do crescimento e danazol.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Individualizada; esquema basal-bólus: dose prandial ~50% da dose diária total, distribuída pelas refeições, mais correção (fator de sensibilidade). Bomba de insulina.\nIV: 0,05–0,1 U/kg/h em protocolos.",
  "proposto": "SC: individualizada; necessidades habituais 0,5–1,0 U/kg/dia; no esquema basal-bólus, 50–70% cobertos por NovoRapid, o restante por insulina de ação intermédia ou prolongada. Administrar imediatamente antes da refeição.\nBomba (CSII): frasco ou PumpCart; não misturar com outra insulina.\nIV (só frasco, por profissionais de saúde): perfusão a 0,05–1,0 U/mL em NaCl 0,9% ou glicose 5–10%; monitorizar a glicemia.",
  "rcm_secao": "4.2",
  "citacao": "As necessidades individuais de insulina nos adultos e crianças são normalmente entre 0,5 e 1,0 unidade/kg/dia. Num regime de tratamento basal-bólus, 50–70% destas necessidades podem ser cobertas por NovoRapid",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Necessidades diminuem; vigiar glicemias.",
  "proposto": "Necessidades podem diminuir; intensificar a monitorização da glicemia e ajustar a dose.",
  "rcm_secao": "4.2",
  "citacao": "O compromisso renal ou hepático pode reduzir as necessidades de insulina do doente.",
  "classe": "Formato"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Individualizada.",
  "proposto": "≥1 ano: pode ser utilizada (preferível à insulina humana solúvel se interessar início rápido de ação); <1 ano: não estabelecida.",
  "rcm_secao": "4.2",
  "citacao": "NovoRapid pode ser utilizado em crianças e adolescentes com 1 ano de idade ou mais como tratamento preferencial em relação à insulina humana solúvel",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Pode ser utilizada (dados de ensaios sem efeitos adversos); necessidades ↓ no 1.º trimestre e ↑ no 2.º/3.º; intensificar monitorização.",
  "rcm_secao": "4.6",
  "citacao": "NovoRapid (insulina aspártico) pode ser utilizado durante a gravidez.",
  "classe": "Formato"
 },
 {
  "id": "insulina-aspartico",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem restrições; pode ser necessário ajustar a dose.",
  "rcm_secao": "4.6",
  "citacao": "Não há restrições para o tratamento com NovoRapid durante o aleitamento.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/humalog-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Humalog (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 30-04-2006). Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "Data da última renovação: 30 de abril de 2006",
  "classe": "Formato"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "apres",
  "atual": "caneta/cartucho/frasco 100 U/mL e 200 U/mL",
  "proposto": "Humalog 100 U/mL: frasco, cartucho, KwikPen (1–60 U, passos de 1 U) e Junior KwikPen (0,5–30 U, passos de 0,5 U); Humalog 200 U/mL KwikPen.",
  "rcm_secao": "1. Nome do medicamento",
  "citacao": "Humalog 100 unidades/ml Junior KwikPen, solução injetável em caneta pré-cheia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes mellitus (insulina prandial).",
  "proposto": "Diabetes mellitus em adultos e crianças que necessitam de insulina para manter a homeostase da glucose; estabilização inicial da diabetes. (Humalog 200 U/mL: só adultos.)",
  "rcm_secao": "4.1",
  "citacao": "Para o tratamento de adultos e crianças com diabetes mellitus que necessitam de insulina para manter a homeostase normal da glucose.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Hipoglicemia; lipodistrofia; hipocaliemia; reações locais.",
  "proposto": "Frequente: alergia local no local de administração. Pouco frequente: lipodistrofia. Rara: alergia sistémica (anafilaxia). Frequência desconhecida: amiloidose cutânea. Hipoglicemia (efeito mais frequente; sem frequência específica); edema.",
  "rcm_secao": "4.8",
  "citacao": "Alergia local",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Hipoglicemia.",
  "proposto": "Hipersensibilidade à insulina lispro ou aos excipientes; hipoglicemia.",
  "rcm_secao": "4.3",
  "citacao": "Hipersensibilidade à substância ativa ou a qualquer um dos excipientes mencionados na secção 6.1.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Atenção às concentrações de 200 U/mL (só em caneta própria). Como insulina aspártico.",
  "proposto": "Humalog 200 U/mL KwikPen: só em adultos com necessidades >20 U/dia de insulina de ação rápida; não retirar da caneta (seringa), não usar em bomba nem por via IV (risco de sobredosagem e hipoglicemia grave). Verificar sempre o rótulo (concentrações/insulinas diferentes). Administrar pouco antes da refeição (ou logo após, se necessário). Rodar locais de injeção (lipodistrofia, amiloidose cutânea). Pioglitazona: risco de IC. Betabloqueantes e diabetes prolongada podem atenuar os sinais de alerta de hipoglicemia.",
  "rcm_secao": "4.2 e 4.4 (Humalog 200 U/mL KwikPen)",
  "citacao": "Humalog 200 unidades/ml KwikPen deve ser reservado para o tratamento de doentes com diabetes que necessitem de doses diárias superiores a 20 unidades de insulina de ação rápida.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "intx",
  "atual": "Como insulina aspártico.",
  "proposto": "↑ necessidades: contracetivos orais, corticosteroides, hormonas tiroideias, danazol, estimulantes beta-2. ↓ necessidades: antidiabéticos orais, salicilatos, sulfonamidas, IMAO, ISRS, IECA, ARA, betabloqueantes, octreótido, álcool. Pioglitazona: IC.",
  "rcm_secao": "4.5",
  "citacao": "As necessidades de insulina podem aumentar com a administração de medicamentos com atividade hiperglicemiante, tais como, contracetivos orais, corticosteroides ou terapêutica de substituição da hormona da tiroide, danazol, estimulantes beta-2",
  "classe": "Formato"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "int",
  "atual": [
   [
    "betabloqueante",
    "mascara hipoglicemia",
    1
   ],
   [
    "corticoide",
    "hiperglicemia",
    1
   ],
   [
    "sulfonilureia",
    "hipoglicemia aditiva",
    2
   ]
  ],
  "proposto": [
   [
    "betabloqueante",
    "↓ necessidades de insulina; podem atenuar os sinais de alerta de hipoglicemia",
    1
   ],
   [
    "corticoide",
    "↑ necessidades de insulina (hiperglicemia)",
    1
   ],
   [
    "contracetivo-hormonal",
    "↑ necessidades de insulina",
    1
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia (hipoglicemiantes orais ↓ necessidades de insulina)",
    2
   ],
   [
    "ieca",
    "↓ necessidades de insulina",
    1
   ],
   [
    "ara",
    "↓ necessidades de insulina",
    1
   ],
   [
    "imao",
    "↓ necessidades de insulina",
    1
   ],
   [
    "isrs",
    "↓ necessidades de insulina",
    1
   ],
   [
    "glitazona",
    "retenção de líquidos: risco de IC",
    2
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "As necessidades de insulina podem diminuir na presença de medicamentos com atividade hipoglicemiante, tais como hipoglicemiantes orais, salicilatos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "Individualizada (0–15 min antes das refeições).",
  "proposto": "SC: dose determinada pelo médico, de acordo com as necessidades; administrar pouco tempo antes das refeições (ou logo após, se necessário); duração de ação 2–5 h. Pode associar-se a insulina de ação prolongada ou sulfonilureias orais.\nBomba (ISCI): frasco ou cartucho compatível.\nIV (só frasco 100 U/mL): perfusão a 0,1–1,0 U/mL em NaCl 0,9% ou glicose 5%; monitorizar a glicemia.",
  "rcm_secao": "4.2",
  "citacao": "O Humalog pode ser administrado pouco tempo antes das refeições. Quando necessário o Humalog pode ser administrado logo após as refeições.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Necessidades diminuem.",
  "proposto": "Necessidades podem diminuir.",
  "rcm_secao": "4.2",
  "citacao": "As necessidades de insulina podem estar diminuídas na presença de compromisso renal.",
  "classe": "Formato"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Necessidades podem diminuir.",
  "proposto": "Necessidades podem diminuir (↓ neoglucogénese e catabolismo da insulina); na doença hepática crónica, a insulinorresistência pode ↑ as necessidades.",
  "rcm_secao": "4.2",
  "citacao": "em doentes com compromisso hepático crónico, um agravamento da insulinorresistência, pode levar a um aumento das necessidades de insulina",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "ped",
  "atual": "Individualizada.",
  "proposto": "Pode ser usada em crianças e adolescentes (Humalog 200 U/mL: só adultos).",
  "rcm_secao": "4.2",
  "citacao": "Humalog pode ser usado em adolescentes e crianças",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Pode ser utilizada (grande número de exposições sem efeitos adversos); necessidades ↓ no 1.º trimestre e ↑ no 2.º/3.º.",
  "rcm_secao": "4.6",
  "citacao": "Dados sobre um grande número de exposições durante a gravidez, não indicam quaisquer efeitos adversos da insulina lispro na gravidez ou na saúde do feto/recém-nascido.",
  "classe": "Formato"
 },
 {
  "id": "insulina-lispro",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Compatível; pode ser necessário ajustar a dose de insulina e/ou a dieta.",
  "rcm_secao": "4.6",
  "citacao": "Pode ser necessário ajustar a dose de insulina e/ou a dieta em doentes com diabetes que estejam a amamentar.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/tresiba-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Tresiba (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 21-09-2017). Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "Data da última renovação: 21 de setembro de 2017",
  "classe": "Formato"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "apres",
  "atual": "caneta 100 U/mL e 200 U/mL",
  "proposto": "FlexPen 100 U/mL; FlexTouch 100 e 200 U/mL; Penfill (cartucho) 100 U/mL.",
  "rcm_secao": "1. Nome do medicamento",
  "citacao": "Tresiba 200 unidades/ml FlexTouch solução injetável em caneta pré-cheia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "ind",
  "atual": "Diabetes mellitus (insulina basal de ação ultralonga).",
  "proposto": "Diabetes mellitus em adultos, adolescentes e crianças ≥1 ano (insulina basal 1×/dia).",
  "rcm_secao": "4.1",
  "citacao": "Tratamento da diabetes mellitus em adultos, adolescentes e crianças a partir de 1 ano de idade.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "ea",
  "atual": "Hipoglicemia (menor noturna que glargina U100), reações locais, lipodistrofia.",
  "proposto": "Muito frequente: hipoglicemia. Frequentes: reações no local de injeção. Pouco frequentes: lipodistrofia, edema periférico. Raras: hipersensibilidade, urticária. Frequência desconhecida: amiloidose cutânea.",
  "rcm_secao": "4.8",
  "citacao": "Doenças do metabolismo e da nutrição                   Muito frequentes Hipoglicemia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "ci",
  "atual": "Hipoglicemia.",
  "proposto": "Hipersensibilidade à insulina degludec ou aos excipientes.",
  "rcm_secao": "4.3",
  "citacao": "Hipersensibilidade à substância ativa ou a qualquer um dos excipientes mencionados na secção 6.1.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "prec",
  "atual": "Duração >42 h; flexibilidade no horário (intervalo mínimo de 8 h entre doses). Titular a cada 3–4 dias.",
  "proposto": "Ação >42 h; flexibilidade no horário (intervalo mínimo de 8 h entre doses). Apenas SC: não administrar por via IV (hipoglicemia grave) nem IM; não utilizar em bombas de perfusão; não retirar do cartucho para seringa. Rodar locais de injeção. Ajustar a dose pela glicemia em jejum.",
  "rcm_secao": "4.2",
  "citacao": "Tresiba não pode ser administrado por via intravenosa, uma vez que pode originar uma hipoglicemia grave.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "pos",
  "atual": "DM2: 10 U/dia (ou 0,1–0,2 U/kg), titular por glicemia em jejum. DM1: 1/3–1/2 da dose diária total.",
  "proposto": "DM2: iniciar 10 U/dia SC, 1×/dia (qualquer hora, de preferência à mesma hora), ajustando pela glicemia plasmática em jejum; ao adicionar a um agonista GLP-1: 10 U/dia.\nDM1: 1×/dia com insulina prandial; ajuste individual.\nTransição: de basal 1×/dia, unidade a unidade (DM2); de basal 2×/dia ou glargina 300 U/mL: considerar ↓20%; DM1: considerar ↓20%.\nAo adicionar agonista GLP-1 a Tresiba: reduzir Tresiba 20%.",
  "rcm_secao": "4.2",
  "citacao": "A dose diária inicial recomendada é de 10 unidades, seguida de ajustes da posologia a nível individual.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "intx",
  "atual": "Como outras insulinas.",
  "proposto": "↓ necessidades de insulina: antidiabéticos orais, agonistas GLP-1, IMAO, betabloqueantes, IECA, salicilatos, esteroides anabolizantes, sulfonamidas. ↑ necessidades: contracetivos orais, tiazidas, glucocorticoides, hormonas tiroideias, simpaticomiméticos, hormona do crescimento, danazol. Betabloqueantes podem ocultar a hipoglicemia; octreótido/lanreótido e álcool: efeito variável.",
  "rcm_secao": "4.5",
  "citacao": "Os bloqueadores beta podem ocultar os sintomas de hipoglicemia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "int",
  "atual": [
   [
    "betabloqueante",
    "mascara hipoglicemia",
    1
   ],
   [
    "corticoide",
    "hiperglicemia",
    1
   ],
   [
    "sulfonilureia",
    "hipoglicemia aditiva",
    2
   ]
  ],
  "proposto": [
   [
    "betabloqueante",
    "podem ocultar sintomas de hipoglicemia e ↓ necessidades de insulina",
    1
   ],
   [
    "corticoide",
    "↑ necessidades de insulina (hiperglicemia)",
    1
   ],
   [
    "diuretico-tiazida",
    "↑ necessidades de insulina",
    1
   ],
   [
    "contracetivo-hormonal",
    "↑ necessidades de insulina",
    1
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia (antidiabéticos orais ↓ necessidades de insulina)",
    2
   ],
   [
    "agonista-glp1",
    "↓ necessidades de insulina; reduzir Tresiba 20% ao adicionar GLP-1",
    2
   ],
   [
    "ieca",
    "↓ necessidades de insulina",
    1
   ],
   [
    "imao",
    "↓ necessidades de insulina",
    1
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "Antidiabéticos orais, agonistas de recetores GLP-1, inibidores da monoaminoxidase (IMAOs), bloqueadores beta, inibidores da enzima de conversão da angiotensina (IECAs), salicilatos, esteroides anabolizantes e sulfonamidas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "ir",
  "atual": "Necessidades diminuem.",
  "proposto": "Pode ser utilizada; intensificar a monitorização da glicose e ajustar a dose individualmente.",
  "rcm_secao": "4.2",
  "citacao": "Tresiba pode ser utilizado nos doentes com compromisso renal e hepático.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "ih",
  "atual": "Necessidades podem diminuir.",
  "proposto": "Pode ser utilizada; intensificar a monitorização da glicose e ajustar a dose individualmente.",
  "rcm_secao": "4.2",
  "citacao": "Deverá intensificar-se a monitorização da glicose e ajustar-se a dose de insulina a nível individual",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "gr",
  "atual": "Dados crescentes; utilizável se necessária.",
  "proposto": "Pode ser considerada se clinicamente necessário (>400 gravidezes expostas sem malformações nem toxicidade fetal/neonatal).",
  "rcm_secao": "4.6",
  "citacao": "O tratamento com Tresiba pode ser considerado durante a gravidez, se clinicamente necessário.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-degludec",
  "ficheiro": "edicao/g08.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem experiência clínica; não são esperados efeitos metabólicos no lactente.",
  "rcm_secao": "4.6",
  "citacao": "Não são esperados quaisquer efeitos metabólicos sobre os recém-nascidos/lactentes amamentados.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "fonte",
  "atual": "",
  "proposto": "RCM Lantus (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento (última renovação da AIM: 17-02-2015). Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "Data da última renovação: 17 de fevereiro de 2015",
  "classe": "Formato"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "apres",
  "atual": "canetas pré-cheias 100 U/mL e 300 U/mL",
  "proposto": "Lantus 100 U/mL: frasco, cartucho e caneta pré-cheia SoloStar. (Toujeo 300 U/mL e Abasaglar: RCM próprios.)",
  "rcm_secao": "1. Nome do medicamento",
  "citacao": "Lantus SoloStar 100 unidades/ml solução injetável numa caneta pré-cheia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "ind",
  "atual": "Diabetes tipo 1 e 2.",
  "proposto": "Diabetes mellitus em adultos, adolescentes e crianças ≥2 anos.",
  "rcm_secao": "4.1",
  "citacao": "Para o tratamento da diabetes mellitus em adultos, adolescentes e crianças de 2 anos de idade ou mais.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "pos",
  "atual": "DM2: iniciar 10 U/dia ou 0,1–0,2 U/kg; titular 2 U a cada 3 dias até glicemia em jejum no alvo.\nAs concentrações 100 e 300 U/mL não são bioequivalentes.",
  "proposto": "SC 1×/dia, à mesma hora todos os dias; dose e horário ajustados individualmente (na DM2 pode associar-se a antidiabéticos orais).\nTransição de NPH 2×/dia: ↓20–30% da dose basal diária nas primeiras semanas.\nTransição de glargina 300 U/mL: ↓ ~20% da dose.\nLantus (100 U/mL) e Toujeo (300 U/mL) não são bioequivalentes nem diretamente permutáveis.",
  "rcm_secao": "4.2",
  "citacao": "os doentes que mudam o seu regime de insulina basal de duas vezes ao dia de insulina NPH para o regime de uma vez por dia com Lantus devem reduzir 20-30% a sua dose diária de insulina basal durante as primeiras semanas de tratamento.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "ci",
  "atual": "Hipoglicemia; hipersensibilidade à insulina glargina.",
  "proposto": "Hipersensibilidade à insulina glargina ou aos excipientes.",
  "rcm_secao": "4.3",
  "citacao": "Hipersensibilidade à substância ativa ou a qualquer um dos excipientes mencionados na secção 6.1.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "prec",
  "atual": "Ensinar reconhecimento e tratamento da hipoglicemia.",
  "proposto": "Apenas SC: não administrar por via IV (hipoglicemia grave); não misturar nem diluir. Não é a insulina de escolha na cetoacidose diabética (usar insulina de ação curta IV). Rodar locais de injeção (lipodistrofia, amiloidose cutânea). Mudança de tipo/marca de insulina sob vigilância médica. Ensinar reconhecimento e tratamento da hipoglicemia. Pioglitazona: risco de IC.",
  "rcm_secao": "4.2 e 4.4",
  "citacao": "O Lantus não deve ser administrado por via intravenosa.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "ea",
  "atual": "Hipoglicemia, ganho ponderal, lipodistrofia no local de injeção.",
  "proposto": "Muito frequente: hipoglicemia. Frequentes: lipohipertrofia, reações no local de injeção. Pouco frequente: lipoatrofia. Raros: reações alérgicas, perturbações visuais, retinopatia, edema. Muito raras: disgeusia, mialgia. Frequência desconhecida: amiloidose cutânea. (Ganho ponderal não consta da tabela 4.8.)",
  "rcm_secao": "4.8",
  "citacao": "A hipoglicemia (muito frequente), normalmente a reação adversa mais frequente da terapêutica com insulina",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "intx",
  "atual": "",
  "proposto": "↑ efeito hipoglicemiante: antidiabéticos orais, IECA, disopiramida, fibratos, fluoxetina, IMAO, pentoxifilina, propoxifeno, salicilatos, sulfonamidas. ↓ efeito: corticosteroides, danazol, diazóxido, diuréticos, glucagom, isoniazida, estrogénios e progestagénios, fenotiazinas, somatropina, simpaticomiméticos, hormonas tiroideias, antipsicóticos atípicos (clozapina, olanzapina), inibidores da protease. Betabloqueantes, clonidina, lítio e álcool: efeito variável; simpaticolíticos podem mascarar os sinais de contrarregulação adrenérgica.",
  "rcm_secao": "4.5",
  "citacao": "As substâncias que podem aumentar o efeito de redução da glicemia e aumentar a suscetibilidade à hipoglicemia, incluem medicamentos antidiabéticos orais",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "int",
  "atual": [
   [
    "betabloqueante",
    "mascara sinais de hipoglicemia",
    1
   ]
  ],
  "proposto": [
   [
    "betabloqueante",
    "podem potenciar ou atenuar o efeito hipoglicemiante e mascarar sinais de hipoglicemia",
    1
   ],
   [
    "sulfonilureia",
    "↑ risco de hipoglicemia (antidiabéticos orais)",
    2
   ],
   [
    "ieca",
    "↑ efeito hipoglicemiante",
    1
   ],
   [
    "imao",
    "↑ efeito hipoglicemiante",
    1
   ],
   [
    "fluoxetina",
    "↑ efeito hipoglicemiante",
    1
   ],
   [
    "corticoide",
    "↓ efeito hipoglicemiante",
    1
   ],
   [
    "diuretico",
    "↓ efeito hipoglicemiante",
    1
   ],
   [
    "contracetivo-hormonal",
    "estrogénios/progestagénios: ↓ efeito hipoglicemiante",
    1
   ],
   [
    "antipsicotico",
    "antipsicóticos atípicos (clozapina, olanzapina): ↓ efeito hipoglicemiante",
    1
   ],
   [
    "litio",
    "pode potenciar ou atenuar o efeito hipoglicemiante",
    1
   ]
  ],
  "rcm_secao": "4.5",
  "citacao": "Os beta-bloqueadores, clonidina, sais de lítio ou bebidas alcoólicas tanto podem potenciar como atenuar o efeito hipoglicemiante da insulina.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "gr",
  "atual": "Pode ser usada.",
  "proposto": "Pode ser considerada se clinicamente necessário (>1000 gravidezes sem efeitos adversos específicos); necessidades ↓ no 1.º trimestre, ↑ no 2.º/3.º e ↓ rapidamente após o parto.",
  "rcm_secao": "4.6",
  "citacao": "Se clinicamente necessário, pode ser considerado o uso de Lantus durante a gravidez.",
  "classe": "Formato"
 },
 {
  "id": "insulina-glargina",
  "ficheiro": "index.html (const B)",
  "campo": "al",
  "atual": "",
  "proposto": "Compatível (peptídeo digerido no trato GI do lactente); pode ser necessário ajustar a dose de insulina e a dieta.",
  "rcm_secao": "4.6",
  "citacao": "As mulheres a amamentar podem necessitar de ajustes da dose de insulina e da dieta.",
  "classe": "Desatualizado/incompleto"
 }
]
```

## Notas para aplicação

- As propostas de `int` e `intx` devem ser aplicadas em conjunto (o texto livre `intx` deve refletir a lista estruturada).
- Antes de aplicar `prec`/`int` da tirzepatida (contracetivos) e `prec` dos iSGLT2 (intervalo pré-cirúrgico), confirmar a versão em vigor no Infomed.
- `ind`/`pos` de Wegovy, Saxenda, Toujeo e obesidade em geral ficam por rever com os RCM respetivos.
## Aplicação no PR

- Aplicadas 143 propostas com citação do RCM (EMA). Não aplicadas: as 11 propostas de `int` (ficam para a Fase 3).
- Por decidir pelo RG (texto da ficha alinhado com o RCM lido, mas a confirmar): tirzepatida e contracetivos orais; iSGLT2 "suspender 3 dias antes de cirurgia" (substituído pelo texto do RCM).
- Fichas continuam **não validadas** até revisão do RG.
