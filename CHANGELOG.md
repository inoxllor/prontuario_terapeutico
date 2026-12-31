# Registo de alterações

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-PT/1.1.0/). Datas em AAAA-MM-DD.

## [Por publicar]

- **Marcas e apresentações do Infomed de 28-12-2026** nas fichas por validar (substitui o PR 171) e relatórios de cobertura atualizados. A sincronização deixa de retirar da ficha um medicamento que continua comercializado (Mavenclad, OncoTICE, Viant e outros) e deixa de juntar vacinas de tipo diferente, como a recombinante e a viva atenuada do chikungunya. As associações sem RCM deixam de criar fichas vazias. O texto clínico não muda.
- **Uma indicação por linha em 16 fichas validadas** (aprovado pelo RG, 31-12-2026): cefuroxima, ceftriaxona, ácido valproico, verapamilo, labetalol, nitroglicerina, ácido tranexâmico, filgrastim, esomeprazol, metilprednisolona, desmopressina, progesterona, denosumab, tacrolímus, fondaparinux e tenecteplase. A indicação passa para antes da dose, para a tabela mostrar uma por linha. Nenhuma dose muda e as fichas continuam validadas. Antes e depois em `docs/revisoes/2026-12-31-uma-indicacao-por-linha.md`. As linhas de um grupo ficam recuadas, para não se confundirem com a indicação seguinte.
- **Ficha mais rápida de consultar** (v2; D63): a posologia aparece uma só vez, com o ajuste renal ao lado e agrupado por via ou indicação; pode escrever-se a ClCr ou a TFGe sem abrir a calculadora; as contraindicações ficam por cima da dose; as ações reduzem-se a favorito, RCM e «⋯»; as interações mostram os nomes por extenso. O texto das fichas não muda.
- **Destaque renal do doente** (segurança; v1 e v2; D62): cada dose destacada diz a via, a indicação ou a população a que pertence (cefuroxima, aciclovir, entecavir, ácido zoledrónico, ceftolozano + tazobactam e outras), as doses deixam de aparecer cortadas em parênteses («<10 (incl. DPCA…») e os intervalos «≥30 a ≤50» passam a ser lidos inteiros. O foscarneto, com escalões por quilo de peso, deixa de ser destacado. O texto das fichas não muda.
- **Agentes do Claude Code mais económicos** (pedido do RG, 31-12-2026): `code-reviewer` passa a correr sempre em Sonnet, limite de passos (`maxTurns`) nos três agentes de qualidade, `effort` alto no `conferente-fonte` e baixo no `accessibility-tester`. Os quatro agentes do VoltAgent foram reescritos: saem as listas genéricas e o contexto desatualizado (site sem build, v2 por publicar) e ficam só as verificações próprias do Prontuário. Nenhuma ficha nem o site mudam.
- **Correções face à fonte em 3 fichas por validar** (pedido do RG, 30-12-2026): metformina + pioglitazona (dose só para TFG ≥90, acidose láctica com TFG <60, contraceção, doença mitocondrial, texto por traduzir), cefazolina (contradição do RCM abaixo dos 3 meses, atitudes que não constam da 4.5) e trandolapril (dose inicial em doentes de raça negra, estenose da artéria renal, AINE na insuficiência cardíaca).
- **Documentação das fontes** (D31, D59): `README.md`, `CLINICAL_SAFETY.md`, `CLAUDE.md` e `docs/INTEGRACAO-APIS-MEDICAMENTOS.md` passam a dizer o mesmo: CIMA como fonte principal da posologia, RCM português confrontado sempre que exista e leitura automática do Infomed pelos scripts de `scripts/infomed/`. Nenhuma ficha muda.
- **Via oral deixa de aparecer em medicamentos só injetáveis** (D64): cerca de 50 fichas mostravam «Via: PO» por causa da pré-medicação ou de outro fármaco do esquema (paclitaxel, bortezomib, docetaxel). Nas duas versões.
- **Últimas dez fichas da fila** (D56): valganciclovir, paclitaxel, carmustina, pegaspargase, glucarpidase, iodixanol, lauromacrogol 400, erdosteína, glicerofosfato de sódio e aminolevulinato de metilo. O Gemini não conseguiu resumi-las (tabelas ilegíveis ou conferência recusada) e foram escritas pelo Claude a partir do RCM português. No paclitaxel, a fonte guardada só tinha a forma ligada à albumina: juntou-se o RCM da forma convencional, e a ficha separa as duas, que não se trocam. Por validar.
- **Décimo lote das fichas novas** (D56): mais 122 fichas, sobretudo de oncologia (anticorpos monoclonais, imunoterapia, anticorpos biespecíficos e conjugados, hormonoterapia, terapêuticas dirigidas, radiofármacos terapêuticos). Resumo do Gemini; a posologia foi comparada pelo Claude com as secções 4.2 e 4.3 e quase toda reescrita antes de publicar, com os esquemas de escalonamento, as reduções de dose, a pré-medicação e a distinção entre formulações IV e SC. Erros corrigidos, entre outros: prova da tuberculina com «SC ou IM» quando é só intradérmica, doses IV e SC do nivolumab misturadas, dias do bortezomib trocados na associação com pomalidomida. Por validar.
- **Nono lote das fichas novas** (D56): mais 82 fichas de oncologia (citotóxicos clássicos e inibidores de cinases). Resumo do Gemini; a posologia foi comparada pelo Claude com as secções 4.2 e 4.3 e quase toda reescrita antes de publicar, com as tabelas de redução de dose e as doses pediátricas por superfície corporal ou peso. Erros corrigidos, entre outros: capmatinib com metade da dose diária (400 mg/dia em vez de 400 mg 2×/dia), vandetanib pediátrico com o esquema alternado errado, lorlatinib com um máximo de 250 mg/dia que não existe, crizotinib pediátrico com cápsulas trocadas. Por validar.
- **Oitavo lote das fichas novas** (D56): mais 29 fichas, quase todas de diagnóstico (radiofármacos, gases para provas de função respiratória), com ar medicinal, dióxido de carbono, trabectedina, dibotermina alfa e solução de conservação de órgãos. Resumo do Gemini; a posologia foi comparada pelo Claude com as secções 4.2 e 4.3 e reescrita antes de publicar. Erros corrigidos, entre outros: contraindicação do samário-153 com «6 meses» em vez de 6 semanas, máximo do tálio-201 com dois valores, critérios de sangue e de fígado da trabectedina em falta, gases inalados com «PO». Por validar.
- **Sétimo lote das fichas novas** (D56): mais 63 fichas de especialidade (biológicos e imunossupressores, esclerose múltipla, psoríase e doença inflamatória intestinal) e de diagnóstico (contrastes e radiofármacos). Resumo do Gemini; a posologia foi comparada pelo Claude com as secções 4.2 e 4.3 e reescrita antes de publicar. Erros corrigidos, entre outros: contraste arterial escrito como IV, primeiras doses de pegcetacoplano no adolescente, dose suplementar de eculizumab após plasma fresco, doses pediátricas no campo dos adultos, avisos de risco do tofacitinib e do filgotinib em falta. No iobitridol, cinco exames ficam sem dose porque a tabela do RCM não se lê com segurança. Por validar.
- **Sexto lote das fichas novas** (D56): mais 67 fichas de especialidade (VIH, hemofilia, fibrose quística, asma grave, hormona de crescimento, enzimas de substituição, doenças do ciclo da ureia, quelantes). Resumo do Gemini; a posologia foi comparada pelo Claude com as secções 4.2 e 4.3 e reescrita antes de publicar. Erros corrigidos, entre outros: níveis de fator VIII e IX escritos como doses, componentes trocados em duas associações da fibrose quística, doses pediátricas da hormona de crescimento no campo dos adultos, dose do pasireotido na insuficiência hepática em falta. Por validar.
- **Quinto lote das fichas novas** (D56): mais 134 fichas de uso hospitalar e especializado (antivirais, anestesia e dor, fatores da coagulação, doenças raras, nutrição parentérica, injeções oculares, antídotos, vacinas, imunoglobulinas e gases). Resumo do Gemini; a posologia foi comparada pelo Claude com as secções 4.2 e 4.3 e reescrita antes de publicar. Erros corrigidos, entre outros: níveis de fator VIII e IX escritos como doses, máximo diário de nutrição parentérica escrito como dose habitual, spray bucal com «PO», tabelas de plaquetas em falta, doses pediátricas misturadas com as dos adultos. Por validar.
- **Quarto lote das fichas novas** (D56): mais 96 fichas, sobretudo hospitalares (antibióticos e antifúngicos IV, anestésicos, inotrópicos, estimuladores da eritropoiese) e colírios. Resumo do Gemini; a posologia foi comparada pelo Claude com as secções 4.2 e 4.3 e reescrita antes de publicar. Erros corrigidos, entre outros: levobupivacaína epidural escrita como IV, dose de ceftazidima + avibactam acima do RCM na insuficiência renal, dose de alogliptina acima do máximo com TFG 45–59, isavuconazol pediátrico com o peso trocado, tabelas de conversão em falta em dois estimuladores da eritropoiese. Por validar.
- **Terceiro lote das fichas novas** (D56): mais 50 fichas de uso corrente (inaladores para DPOC e asma, laxantes, antidiabéticos, saúde da mulher, osteoporose, pele). Resumo do Gemini; a posologia foi comparada pelo Claude com as secções 4.2 e 4.3 e reescrita antes de publicar. Erros corrigidos, entre outros: duas doses por via oral que são inaladas, uma dose injetável com «PO», formoterol e glicopirrónio trocados numa associação tripla, metade da dose de floroglucinol + simeticone. Por validar.
- A conferência automática aceita a dosagem do nome do medicamento e deixa de pedir mg nas linhas de dose esquecida.
- **Fichas novas** (D56): perampanel e ácido bempedoico + ezetimiba, com a posologia comparada pelo Claude com a secção 4.2. Por validar.
- O tradutor passa a usar também as outras versões gratuitas do Gemini (cada uma tem a sua quota diária), porque as duas fixas só davam cerca de 50 fichas por dia. A conferência com a fonte é a mesma.
- **Segundo lote das fichas novas** (D56): mais 24 associações e substâncias comercializadas em Portugal, quase todas do grupo 3 em uso corrente. Resumo do Gemini, com a posologia comparada pelo Claude com as secções 4.2 e 4.3 e corrigida em 22 fichas antes de publicar (entre outras, amlodipina + candesartan com as doses trocadas e ramipril + amlodipina com uma dosagem que não existe). Por validar.
- O tradutor e a conferência passam a conhecer a DCI e as dosagens dos medicamentos da EMA, cujo RCM guardado só trazia a marca (418 fichas em espera).
- **Cinarizina e codeína** (validadas): doses iguais ao RCM português, por decisão do RG (29-12-2026). Cinarizina na cinetose: repetir 25 mg cada 8 h (era 12,5 mg). Codeína na tosse: 10–20 mg cada 6 h, máx. 4 tomas/dia (era 15–30 mg cada 6–8 h); dos 12 aos 18 anos, 5–10 mg; a dose em comprimidos de 28,7 mg fica só para a dor.
- **Documento de origem das doses** (pedido do RG): 20 fichas validadas passam a citar em `fonte` o documento que sustenta a apresentação ou indicação que faltava (15 com RCM português do Infomed, 4 com ficha técnica espanhola, 1 só com recomendação clínica). Onde a dose não vem em nenhum RCM, a fonte diz isso e indica a recomendação clínica (5 fichas). Nenhuma dose muda e as fichas continuam validadas.
- **Últimas 9 fichas sem texto**, escritas pelo Claude a partir da fonte guardada, por validar: ácido niflúmico, apraclonidina, estramustina, everolímus, inclisiran, neostigmina, nirmatrelvir + ritonavir, sirolímus e vedolizumab. O everolímus separa as doses de transplante das de oncologia (a fonte guardada só tinha a oncologia, e os comprimidos indicados na ficha são os do transplante). Nirmatrelvir + ritonavir passa a cruzar no verificador com os fármacos contraindicados ou a evitar segundo o RCM. Ácido niflúmico: a fonte contradiz-se (1500 e 1000 mg/dia); ficou 1000 mg/dia.
- **Primeiro lote das fichas novas** (D56): 24 substâncias e associações comercializadas em Portugal, mais o texto de ribavirina, dexmedetomidina, lisdexanfetamina e isoprenalina. Resumo do Gemini, com a posologia comparada pelo Claude com a secção 4.2; corrigidas 20 fichas antes de publicar (entre outras, ribavirina com a dose diária escrita como dose por toma e rosuvastatina + amlodipina + perindopril com duas doses trocadas). Por validar.
- A conferência automática recusa a dose do dia inteiro escrita como dose por toma, e o tradutor abre outro PR quando o anterior é junto a meio da execução.
- **Adrenalina** (validada): a linha da crise aguda de asma não tinha a dose; passa a ter 0,3–0,5 mg IM ou SC, da ficha técnica já citada, com aprovação do RG (29-12-2026).
- **Calculadoras: valores-limite** (v2; função renal também na v1; D58):
  - números mal escritos ou ambíguos deixam de ser adivinhados («1 200» era lido como 1; «1O0» como 1) e o campo explica o que fazer;
  - um máximo que não se lê já não passa por «sem máximo»;
  - creatinina com a unidade trocada, altura em metros e peso impossível não dão resultado e dizem o que confirmar; a v1 deixa de calcular a função renal de crianças;
  - uma ClCr de 29,6 aparece como «29,6» e não como «30», para bater certo com o escalão destacado; um valor exato sem escalão («>30» e «<30») fica no de menor função renal;
  - CURB-65 e NEWS2 recusam TA em cmHg («12/8») e SpO₂ em fração.
- **Rede fraca** (v2): com uma cópia já guardada, o site espera 2 s pela rede em vez de 6 s e mostra a cópia, com a data. Em 3G lenta, a dose aparece em 8,5 s em vez de 15,5 s.
- **Substâncias comercializadas em Portugal sem ficha** (pedido do RG, D56): fonte em português guardada e lista de espera por prioridade (uso corrente, hospitalar, especialidade, diagnóstico e gases, oncologia). Cada ficha só entra no site quando o tradutor já escreveu o texto e a conferência com a fonte passou. 21 das 729 já tinham ficha com outro nome. Fonte guardada para 703 das 708; o tradutor aguenta melhor a sobrecarga dos modelos gratuitos.
- **Verificador de interações: pares contraindicados deixam de passar em silêncio** (v2 e v1; simulação de interações graves, D57). Em 721 pares proibidos pela secção 4.3 dos documentos oficiais ou por uma lista publicada, 59 não tinham aviso nenhum (ex.: vardenafil + nitroglicerina). Correções:
  - 144 fichas recebem as etiquetas de classe em falta (AINE, IECA, IMAO, nitratos…), a partir do código ATC; nenhum texto clínico muda;
  - só a lista de uma ficha validada, com mais do que a entrada automática do QT, permite dizer «sem interações registadas»;
  - nas associações conta cada componente;
  - a v2 cita a frase da ficha quando as contraindicações, interações ou precauções nomeiam o outro fármaco ou a classe dele.
- As interações propostas automaticamente passam a ser conferidas com a secção 4.5 (alvo, sentido do efeito e gravidade) antes de entrarem num PR (D55). O PR 166 foi fechado por ter erros clínicos; nenhuma interação dele chegou ao site.

- Texto clínico escrito em 15 fichas que ainda não o tinham (resumo do Gemini, revisto pelo Claude com a fonte): ácido salicílico + ácido láctico, ácido salicílico + fluorouracilo, carbetocina, cefazolina, finerenona, flurbiprofeno (garganta), mifepristona, omalizumab, petidina, reboxetina, remdesivir, remifentanilo, triptorrelina, ulipristal e vortioxetina. Por validar. A verificação passa a recusar rótulos vazios («Máx.: …»).
- Colquicina (validada): a prevenção de recaídas fica limitada a 2 mg em 24 h, por decisão do RG (29-12-2026).

- 17 fichas novas de medicamentos comercializados em Portugal que faltavam (pedido do RG): carbetocina, cefazolina, dexmedetomidina, finerenona, inclisiran, isoprenalina, lisdexanfetamina, mifepristona, neostigmina, nirmatrelvir + ritonavir, omalizumab, petidina, remdesivir, remifentanilo, ulipristal, vedolizumab e vortioxetina. O texto clínico é resumido pelo tradutor a partir da fonte guardada (RCM português; na neostigmina, ficha técnica espanhola). Por validar.

- **Melhorias da simulação de consulta** (v2, D53; nenhum texto de ficha alterado):
  - verificador e comparador aceitam marcas, perguntam quando há várias fichas e avisam quando não encontram o nome;
  - calculadora de dose por peso (mg/kg) com dose máxima e volume; ligação a partir da pediatria;
  - calculadora da ClCr logo a seguir às doses, com atalho no topo da posologia;
  - notas de trabalho da posologia («não consta do RCM; confirmar») em rodapé, com sinal na linha da dose;
  - fichas com o mesmo nome distinguidas pela via; marcas sem a nota de proveniência do Infomed nas listas;
  - telemóvel com menos conteúdo antes da dose; aviso clínico que encurta depois de lido;
  - lista por partes de 100, com a posição guardada ao voltar da ficha; Enter abre a sugestão única;
  - pesquisa pronta antes de chegarem as fichas completas; impressão compacta; correções de acessibilidade.
- **Sinónimos e siglas na pesquisa** da v2 (`sinonimos.json`, lista aceite pelo RG a 29-12-2026; D54): «MTX», «IBP», «ITU», «epinefrina»…
- **Princípio ativo em vez da marca** nos textos clínicos de 314 fichas não validadas e 42 validadas (regra do RG, D51), sem mudar doses. O tradutor e a verificação automática passam a recusar marcas. «Cardiopatias» passa a «doença cardíaca».
- **Cinco decisões do RG em fichas validadas** (29-12-2026): cloreto de potássio IV com máx. 10 mEq/h por via periférica e 20 mEq/h por via central, com ECG contínuo acima de 10; adrenalina na anafilaxia repetida após 5 min; colquicina no acesso de gota com 1 mg e 0,5 mg 1 h depois (máx. 2 mg em 24 h); ceftriaxona 1 g IM na gonorreia não complicada; fenitoína com carga de 18 mg/kg.
- Texto clínico escrito em 10 fichas que ainda não o tinham: citrulina, dapoxetina, dexametasona + gentamicina + tetrizolina, imunoglobulina humana contra a hepatite B, lenograstim, lisado de colibacilos, loprazolam, paracetamol + propifenazona + cafeína, saquinavir e tetracosactido. Por validar.
- Cobertura medida pelos medicamentos comercializados em Portugal (Infomed) e não só pela lista do Despacho de 2014 (D52): 933 de 1662 substâncias e associações têm ficha (56,1 %). O relatório lista as 729 em falta.
- Pesquisa por indicação (D50): «asma» sugere os fármacos com asma nas indicações, com a frase da ficha à vista, e já não o Ringer lactato (por causa de «plasma»). Os resultados mostram primeiro o nome, depois a indicação. Vale para a v2 e a v1 (na v1, só a lista de resultados). Nenhum texto de ficha alterado.
- Quatro falhas de segurança do programa corrigidas na v2 e na v1 (simulação de consulta de 29-12-2026; D49). Nenhum texto de ficha alterado:
  - o escalão renal já não confunde idade, peso, dose, percentagem ou creatinina com a ClCr (na enoxaparina, um doente com ClCr 117 via a regra de ≥75 anos) e lê intervalos como «30-<50» e «≥50 a <80»;
  - o cartão mostra todas as regras do escalão do doente, por indicação, seguidas do texto completo da ficha;
  - o verificador e o comparador dizem «Não foi possível verificar» quando uma das fichas não tem lista de interações, e o verificador mostra o texto das duas;
  - a idade, o peso e a creatinina aparecem junto ao escalão, apagam-se com «Novo doente» e só duram a sessão do separador.

- **Budesonida + formoterol** (validada): posologia em µg, incluindo a MART, a partir do RCM português do Gibiter Easyhaler 160/4,5 enviado pelo RG (29-12-2026). Doses inalteradas; o RCM confirma as da dosagem 160/4,5 e não se transpõe para 80/4,5 nem 320/9. Acrescentados, por decisão do RG, quatro pontos do mesmo RCM: segunda dose de manutenção na MART, limite de 6 inalações de uma só vez, MART não recomendada com inibidores potentes do CYP3A4 e lactose.

- Mais 77 posologias longas encurtadas (não validadas), uma linha por indicação e com os números da fonte. **Ispagula (Cenat)**: a dose para a obesidade (10 g 3×/dia) não estava na FT e saiu; fica o máximo de 15 g/dia. Associações para a hipertensão com uma linha por dosagem.

- Nova forma da posologia (D48) também nas fichas validadas, por escolha do RG (29-12-2026): 201 fichas mudam só de escrita e continuam validadas; em 12 delas a dose passa a mg ou µg, calculada a partir da dosagem da própria ficha. «8/8 h» passa a «cada 8 h» em todas. Ficam sem dosagem, por confirmar no RCM, budesonida + formoterol (MART) e beclometasona + formoterol (asma e DPOC).
- 79 posologias longas de fármacos de uso corrente encurtadas, uma linha por indicação, com os mesmos números (não validadas).
- **Gluconato ferroso** reescrito a partir da FT do próprio sal (Losferron, CIMA nreg 65479). Tinha a dose, as marcas e a fonte do sulfato ferroso (Ferro-Gradumet). O Infomed deixa de atribuir a um sal de ferro as marcas de outro.

- Posologia na mesma forma e com os mg à vista em 660 fichas não validadas (D48; pedido do RG, 29-12-2026), com regras fixas e sem IA (`scripts/normalizar_posologia.py`). Dosagem por unidade em `docs/cobertura/composicao-por-unidade.json`. Doses inalteradas, exceto duas correções pela fonte: **cloxazolam** (1 comprimido de 1 ou 2 mg por toma, e não 1–2 comprimidos) e **flunarizina** (acrescentada a manutenção). Gluconato ferroso: nota de que o RCM usado é de sulfato ferroso. Retirado `norma-posologia.yml`, que usava um modelo gratuito. Nenhuma ficha validada alterada.

- Validadas pelo RG (29-12-2026), por escolha em cartão para cada ficha: **Oto-Synalar N** (acetonido de fluocinolona + neomicina + polimixina B), **Onglinex** (cistina + piridoxina, a partir do folheto) e **Synalar N** (acetonido de fluocinolona + neomicina, a partir do resumo do indice.eu, D46). Texto clínico inalterado.

- Posologia com as mg à vista (pedido do RG, 29-12-2026) em três fichas não validadas: cistina + piridoxina (6 cápsulas = 1800 mg + 300 mg por dia), e a composição na posologia do Synalar N e do Oto-Synalar N. Doses inalteradas. Dimicina oral registada como sem fonte (P16).

- Ficha nova, por validar: **acetonido de fluocinolona + neomicina** (Synalar N creme), a partir de um resumo do indice.eu com a origem citada (D46). Saem da lista de DCI em falta a bacitracina isolada e a bacitracina + neomicina para a pele, sem medicamento comercializado em Portugal (decisão do RG, 29-12-2026). Cistina + piridoxina (Onglinex): máximo de 6 cápsulas por dia, com aviso de neuropatia (decisão do RG).

- Duas fichas novas, por validar, a partir de documentos enviados pelo RG (29-12-2026): **acetonido de fluocinolona + neomicina + polimixina B** auricular (RCM do Oto-Synalar N) e **cistina + piridoxina** (folheto do Onglinex; D45). Secções guardadas em `docs/revisoes/infomed/2026-12-29-secoes-documentos-rg.json.gz`.

- Conferência das posologias mais exigente (26-12-2026; D38): recusa «sem recomendações» na insuficiência renal ou hepática quando a secção 4.3 a contraindica, «Não recomendado/Contraindicado» sem escolher o termo e remissões para a FT. Encontradas na revisão das primeiras 80 fichas; 30 voltam à fila. Zanamivir: texto pediátrico corrigido (não validado).

- Reconciliação (pedido do RG, 26-12-2026; D40): dados do #140 passados para a versão atual — marcas e apresentações do Infomed (21-12-2026, não validadas) em 518 fichas não validadas e 28 RCM portugueses; fontes novas para saquinavir, peginterferão alfa-2b, ácido alendrónico + colecalciferol e aliscireno + hidroclorotiazida. A reconciliação semanal passa a manter um só PR. Nenhuma ficha validada alterada; nenhum texto clínico alterado.

- Reservas para quando o Gemini ficar sem quota (pedido do RG, 26-12-2026; D39): cadeia Gemini → Gemma 4 → OpenRouter → Groq, com a mesma conferência com a fonte, e segunda execução diária. OpenRouter e Groq precisam de chave nos segredos do repositório. Nenhuma ficha alterada.

- Posologias em falta (pedido do RG, 26-12-2026; D38): o tradutor Gemini passa a acumular as fichas num só PR (`gemini/posologia`) em vez de refazer as mesmas todos os dias, confere cada resumo com a fonte (`scripts/verificar_posologia.py`) e recusa os que têm doses fora da fonte, «sem recomendações» indevidas, diálise esquecida ou fonte vazia. Quando a quota do modelo principal acaba, usa logo o de reserva. O Infomed procura primeiro as fichas sem nenhuma fonte.
- Correções a partir da mesma fonte, não validadas: **entecavir** (o ajuste renal dizia «A FT não indica»; passa a ter os escalões da FT, cuja tabela só existe como imagem), zidovudina (diálise), efavirenz (doses com voriconazol e rifampicina), lamivudina (1.ª dose e crianças na insuficiência renal) e campos de insuficiência renal ou hepática que diziam «sem recomendações» em mais 9 fichas do grupo 1. Dapsona e saquinavir voltam a rascunho: a fonte guardada não tem texto. Mais 16 fichas do grupo 1 com posologia, entre elas a benzilpenicilina potássica com todas as indicações do RCM.

- Revisão clínica por lotes (D34): uma ficha só entra num lote, e só pode ser validada, com texto também em precauções, interações, gravidez e aleitamento (antes estes quatro campos não eram verificados); ao validar, a frase «não revisto por humano» sai também dos resumos feitos a partir de RCM em português. Nenhuma ficha alterada.

- Correção clínica pedida pelo RG (26-12-2026), por rever: arteméter + lumefantrina passa a ter as contraindicações do RCM português (fármacos que prolongam o QT, substratos do CYP2D6, doença cardíaca, alterações eletrolíticas) e o verificador dá gravidade 3 nessas associações (antes 2 no QT e nada no CYP2D6); ligação ao RCM substituída. Clemastina: contraindicada na gravidez, no aleitamento e, nos comprimidos, em crianças <6 anos. Doses inalteradas.

- Mais 33 fichas-rascunho de DCI não comercializadas em Portugal mas comercializadas em França (22, BDPM) ou na Chéquia (11, SÚKL), a partir do RCM desses países (pedido do RG, 24-12-2026; D37). Novo `scripts/rascunhos_ue.py`, que confirma a comercialização antes de criar a ficha; lista em `docs/cobertura/comercializadas-ue.json`; etiqueta `rascunho-ue`, lida pelo tradutor Gemini.

- Fichas para DCI sem medicamento comercializado em Portugal mas comercializadas em Espanha (pedido do RG, 24-12-2026; D37): 15 fichas-rascunho a partir da FT da CIMA (oxerrutinas, uroquinase, ispagula tegumento + semente, ciproterona + valerato de estradiol, norgestrel + valerato de estradiol, ácido mefenâmico, sulfureto de selénio, óxido de zinco + amido, óxido de zinco + talco, óleo essencial de hortelã, eritromicina + acetato de zinco, centela cutânea e oral, dexametasona + neomicina + polimixina B oftálmica e buserrelina). Cada ficha diz que o medicamento não é comercializado em Portugal; texto clínico por traduzir (Gemini) e por validar.

- Precauções, interações e aleitamento preenchidos em 29 fichas validadas que os tinham vazios (pedido do RG, 26-12-2026), a partir do RCM português ou da FT citada. Com as decisões do RG sobre 11 pontos em que as fontes divergiam (gravidez na sulfassalazina, sucralfato, gluconato de cálcio e ampicilina, entre outros). Textos revistos e aprovados pelo RG em 26-12-2026; doses inalteradas. Relatório em `docs/revisoes/2026-12-26-campos-em-falta-29-fichas.md`.

- Verificador: 54 fármacos que prolongam o QT passam a ter a etiqueta `qt` e o alerta correspondente (p. ex. ofloxacina, sertralina, donepezilo, metoclopramida), e 15 diuréticos avisam do risco de hipocaliemia com esses fármacos (D43, decisão do RG). `npm run validar` recusa uma etiqueta `qt` sem alerta; os bots das posologias e das interações conservam-nos. O bot das interações, que deixara de arrancar com o #155, volta a funcionar e usa as mesmas reservas gratuitas. Doses inalteradas. Fontes em `docs/revisoes/2026-12-26-etiqueta-qt.md`.

- Lista de DCI sem ficha, em todos os grupos (pedido do RG, 24-12-2026; v1 e v2): as DCI com ficha noutro grupo ou com outro nome passam a ter ligação para essa ficha; as que não têm medicamento comercializado em Portugal (`docs/cobertura/`, Infomed) passam para uma nota à parte, sem convite para preencher; em «ainda sem ficha» ficam só as que faltam. A lista acompanha a reconciliação semanal.
- Correção de apresentação do ajuste renal (v1 e v2): o ponto de «máx.» era lido como fim de frase e a dose ficava numa linha separada do seu escalão («Diálise peritoneal: máx» / «500 mg/dia»). Afetava 20 fichas; na pregabalina e na solifenacina podia destacar um escalão que não era o do doente. Texto das fichas inalterado.
- Polimento da interface (pedido do RG, 24-12-2026): abrir uma ficha no PC já não esconde o cabeçalho; o filtro dos Índices deixa de sair do cartão no telemóvel; versão no cabeçalho lida do `package.json` (mostrava 2.0); ícones de traço na barra inferior; seta nas secções que abrem e fecham; doses sem quebra a meio e termos com «/» partidos na barra; subsituações das tabelas completas com a dose a negrito; espaçamento de campos e títulos uniforme; plurais por extenso.

## [3.0.0] — 2026-12-20 — Versão 3.0

Todos os critérios da 3.0 do `ROADMAP.md` cumpridos: testes manuais com leitor de ecrã e no iPhone feitos pelo RG; 20 casos de referência do verificador de interações aprovados pelo RG; ligação ao RCM em todas as fichas exceto 5 sem fonte encontrada, aceites pelo RG como exceção. O servidor (módulos institucionais) fica para as Fases 5–6 (D27). Inclui as alterações abaixo, desde a 2.0.0.

- Ligação ao RCM (pedido do RG, 20-12-2026): 250 das 262 fichas sem `rcm` passam a ter ligação. 210 fichas `rascunho-infomed` já citavam o RCM português na `fonte` (MED ID) e recebem a ligação direta ao PDF no Infomed; 37 associações e outras fichas recebem o RCM português de um medicamento comercializado com a mesma substância, forma e via (Infomed), e 3 o RCM da EMA (Exforge, Adrovance), com nota na `fonte` de que o texto ainda não foi conferido com esse RCM; propiltiouracilo e nimesulida ligam à fonte já citada (HPRA, EMA). Cada PDF foi descarregado para confirmar a ligação. Texto clínico inalterado. `scripts/infomed/rcm.py` passa a preencher `rcm` nas fichas que trata. Depois, por decisão do RG, mais 7: as 5 validadas redigidas sem RCM recebem o RCM português (Infomed) com nota de texto não conferido, paracetamol + ácido ascórbico a FT espanhola (CIMA) e aliscireno + hidroclorotiazida o RCM da EMA. Ficam 5 sem ligação, sem fonte encontrada (`docs/revisoes/2026-12-20-ligacoes-rcm.md`).
- Verificador de interações: os 20 casos de referência (tarefa 3.5) foram aprovados pelo RG a 20-12-2026; critério da 3.0 marcado no `ROADMAP.md`. Fica para a 3.0 só a ligação ao RCM em todas as fichas.
- Versão 3.0: o RG fez o teste manual com leitor de ecrã e o teste no iPhone (instalação como app e uso offline) a 20-12-2026; critérios marcados no `ROADMAP.md`. Contagem de fichas sem ligação ao RCM atualizada (262).
- Teste da posologia em tabela: a normalização juntava a linha seguinte a um rótulo terminado em «:», o que fazia falhar o texto do tradutor Gemini com «Rótulo:» seguido de lista (perdeu-se a tradução de 19 plantas a 19-12). Passa a comparar linha a linha; novo caso de teste.
- Tradutor Gemini: as execuções diárias de 17 a 19-12 foram canceladas aos 60 min (o Gemini leva 1–3 min por ficha) e perdiam todo o trabalho sem abrir PR. Novo `--tempo-max` (3600 s no workflow): pára antes do limite e abre o PR com o que traduziu; job com 90 min.
- D32 (decisão do RG, 19-12-2026): fontes da posologia das plantas medicinais — HMPC e RCM português primeiro; depois monografias da OMS; MSKCC «About Herbs», NIH/NCCIH e MedlinePlus para posologia em falta, interações e segurança; Cochrane/PubMed só para eficácia.
- Correspondências confirmadas pelo RG (19-12-2026): «Nomegestrol» (8.5.1.3) → ficha estradiol + nomegestrol (só existe em associação em Portugal); «Vacina adsorvida pneumocócica» (18.1) → ficha da vacina pneumocócica conjugada. Cobertura 97,4 % (1083 de 1112: a DCI «Sene» do PT, antes excluída por não ter medicamento comercializado, passou a contar como «ficha noutro grupo» por causa da nova ficha de sene no grupo 21).
- Plantas medicinais, lote 2 (pedido do RG, 19-12-2026): 22 fichas `rascunho-hmpc` no grupo 21 a partir das monografias da UE do HMPC/EMA em vigor (camomila, sene, equinácea, gengibre, alcaçuz, uva-ursina, castanheiro-da-índia, pilriteiro, passiflora, melissa, lúpulo, cimicífuga, alcachofra, hera, pelargónio, rodiola, alho, garra-do-diabo, agnocasto, lavanda, curcuma, tomilho). Novo `scripts/ema/hmpc.py`; o tradutor Gemini passa a traduzir e resumir as monografias HMPC separando uso bem estabelecido de uso tradicional. Nada validado. Total 1189 (`docs/revisoes/2026-12-19-plantas-medicinais-lote2.md`).
- Fichas novas para as últimas DCI do PT sem ficha (pedido do RG, 19-12-2026): 6 fichas-rascunho — peginterferão alfa-2a, vacina contra o papilomavírus, vacina viva contra o rotavírus e vacina contra o meningococo B (RCM da EMA em português), acetonido de fluocinolona (FT CIMA Synalar) e salicilato de dietilamina + mirtecaína (FT CIMA Algesal pomada; em Portugal é creme, assinalado). `scripts/ema/rcm_pt.py` deixa de cortar secções em remissões («4.2 e 5.1.»). Total 1167; cobertura 97,3 % (1081 de 1111); 8 sem ficha, 4 delas à espera de decisão do RG (`docs/revisoes/2026-12-19-fichas-novas-lote.md`).
- DCI do PT com nome truncado (decisões do RG, 18-12-2026): 3 fichas `rascunho-infomed` (Vitaminas do complexo B + ácido → Dagravit 8; Vitaminas do complexo B + cálcio → Dodepar, indicação a confirmar; Prednisolona + neomicina → Meocil); «Bicarbonato de sódio + cloreto» (11.3.2.4) passa a contar como coberta pela ficha dos sais de reidratação oral (`docs/cobertura/correspondencias.json`, lida por `scripts/cobertura.mjs`); 4 excluídas com motivo (3.7, 13.2.1, 13.7, 15.1.1). Cobertura 96,8 % (1075 de 1111).
- Fichas para as DCI do PT ainda sem ficha (pedido do RG, 18-12-2026): 51 fichas `rascunho-infomed` a partir do RCM português (Infomed), casadas à mão com o catálogo do Infomed (nomes truncados, gralhas, sal e associações que a correspondência automática não apanhava). Quando a DCI do PT só existe em Portugal numa associação, a fonte diz qual e que a ficha não se aplica a outra formulação; quando o medicamento está noutro grupo farmacoterapêutico, fica a indicação a confirmar. Nada validado. Total 1158; cobertura 96,1 % (1071 de 1115 relevantes); 22 sem ficha (8 com nome truncado para o RG, 14 sem RCM no Infomed).
- Cobertura (decisão do RG de 17-12-2026): as DCI do PT sem ficha e sem medicamento autorizado e comercializado em Portugal (catálogo do Infomed, nem sozinhas nem em associação) saem da contagem, mas continuam listadas no relatório e voltam a contar se forem comercializadas. Verificação direta no Infomed das 223 (pesquisa por substância com variantes de grafia e sal): 19 estavam comercializadas (nomes truncados, gralhas ou sal diferente na lista do PT), 2 noutra forma e 8 ficam a confirmar; todas continuam a contar (`docs/cobertura/comercializadas-verificadas.json`). 194 excluídas; cobertura 91,3 % (1017 de 1114 relevantes).
- Fichas para DCI do PT em vigor noutras formas ou associações (pedido do RG, 17-12-2026): 77 fichas `rascunho-infomed` com RCM português (7 sem RCM no Infomed), 3 da CIMA (netilmicina colírio, dexametasona + netilmicina, hidrocortisona + bacitracina + neomicina) e cetoconazol para a síndrome de Cushing (EMA, 8.2). DCI com AIM retirada na UE (telitromicina, PAS, indinavir, nelfinavir, estavudina) não levam ficha. Marcas e apresentações do Infomed nas fichas novas, não validadas. Total 1106; cobertura 77,8 %.
- Infomed ligado à reconciliação semanal (D31; acesso autorizado pelo Infarmed): catálogo dos medicamentos autorizados e comercializados por subgrupo, marcas e apresentações preenchidas nas fichas não validadas («Infomed, data; não validado»), RCM português para as fichas-rascunho e fichas novas `rascunho-infomed` para DCI do PT sem ficha. Correspondência por substância e sal, via e subgrupo (o piloto escolhia o 1.º resultado). Relatório `docs/infomed/sincronizacao.md`.
- CodeRabbit retirado (D30): saem `.coderabbit.yaml` e os workflows `coderabbit-pedir-revisao.yml` e `gemini-coderabbit.yml`; o PR-Agent (Qodo com Gemini) fica como revisor automático.
- Textos do site (v1 e v2): as referências ao «Prontuário 11.ª edição»/«Prontuário 2013» passam a «Classificação farmacoterapêutica (Despacho 4742/2014)» (aprovado pelo RG a 17-12-2026). A estrutura de grupos/subgrupos não muda; a lista de DCI do PT 11 fica só como fonte interna da reconciliação, a par da CIMA e da EMA.
- Reconciliação integral e automática (D29): workflow semanal `reconciliacao-integral.yml` (CIMA, associações, EMA, triagem) e relatório de cobertura por grupo `docs/cobertura/cobertura.md` (`scripts/cobertura.mjs`), com estado das fichas e campos por confirmar. Critério de DCI relevante em `docs/cobertura/excluidas.json`. Primeiro relatório: 845 de 1308 DCI com ficha (64,6 %).
- Ficha nova da mefloquina (1.4.2) a partir do RCM português de Mephaquin Lactab 250 mg (Teva; aprovado em 21-09-2024), enviado pelo RG; não validada. ATC P01BC02 (OMS). Total 930.
- 5 bots novos (D28): associações a partir dos componentes (38 fichas `rascunho-componentes`, mesma via), RCM em português da EMA (aliscireno, ganirrelix, degarrelix, `rascunho-ema`; o tradutor Gemini passa a resumir também estes), verificação semanal de ligações partidas, interações propostas pelo Gemini a partir da secção 4.5 e Dependabot. Total 929. Relatório em `docs/revisoes/2026-12-17-bots-associacoes-ema.md`.
- Rumo à 3.0 (aprovado pelo RG a 17-12-2026; servidor retirado dos critérios, fica para as Fases 5–6): a v2 passa a ler as fichas no esquema v2 (convertidas no build, texto igual em todas as fichas, teste `dados-v2.test.ts`); cada ficha publicada tem versão, data e autor (`versoes.json`, `scripts/versoes.mjs`), mostrados em «Fonte e histórico»; revisão de usabilidade no telemóvel com alvos de toque ≥24 px (ligações do RCM, Infomed, Formulário Nacional, ATC, rodapé, título, caixa «Arredondar Cr») e teste Playwright. Relatório em `docs/revisoes/2026-12-17-usabilidade-telemovel.md`.
- Triagem das 580 DCI do PT sem FT na CIMA (`scripts/triagem_sem_cima.py`, relatório `docs/revisoes/2026-12-17-triagem-sem-cima.md`): 71 com grafia espanhola diferente, 69 rejeitadas pelos filtros do bot, 12 com medicamento na EMA, 200 sem fonte (RCM português), 228 associações (36 com todos os componentes já com ficha). Tradução Gemini sobe para 40 fichas por dia.
- 63 fichas-rascunho de associações a partir da CIMA (mesmas regras de D25); 228 associações sem FT na CIMA listadas, não inventadas. Total 813. Relatório em `docs/revisoes/2026-12-17-associacoes-rascunho-cima.md`. O tradutor Gemini aceita vários ficheiros de secções.
- 256 fichas-rascunho novas a partir da CIMA (fármacos simples do PT em falta): DCI, grupo/subgrupo, ATC e vias da CIMA, ligação à FT; texto clínico por redigir («consultar a FT, secção 4.x»), marcas e apresentações a confirmar; etiqueta `rascunho-cima`; nenhuma validada. Novo `scripts/gerar_rascunhos_cima.py`; texto espanhol das secções 4.x em `docs/revisoes/cima/`. 352 DCI sem FT na CIMA listadas, não inventadas. Total 750. Relatório em `docs/revisoes/2026-12-17-fichas-rascunho-cima.md`.
- Fichas novas, grupo 1, lote 1 (não validadas, FT espanhola do CIMA via bot): fenoximetilpenicilina, pivmecilinam, cefoxitina, cefditoreno, minociclina, espiramicina, roxitromicina e norfloxacina; total 492. Relatório em `docs/revisoes/2026-12-14-fichas-novas-g1-lote1.md`.
- Colquicina revista com o RCM português (Colchicine IP 1 mg, importação paralela n.º 5903844): posologia, IR/IH, pediatria, contraindicações, precauções, reações adversas, gravidez e aleitamento alinhados com o RCM; pericardite e esquema de dose baixa mantidos e marcados «não consta do RCM português»; interações acrescentadas (`inibidor-pgp`, amiodarona, ticagrelor; azitromicina passa a grave). A ficha deixa de estar validada (mudou a fonte). Relatório e pontos para o RG em `docs/revisoes/2026-12-14-rcm-colquicina-pt.md`.

- Reconciliação das fichas com a lista do PT 11.ª ed.: novo `scripts/reconciliar.mjs` (duplicações, DCI em falta por grupo, fichas fora do PT, comparação com uma lista externa) e relatório `docs/revisoes/2026-12-14-reconciliacao.md`. Duplicado `colquicina` (lote 1) retirado; fica `colchicina` (validada) com a DCI «Colquicina (colchicina)», sem outras alterações; total 484 fichas.
- Bot da CIMA corrigido: o inventário parte da reconciliação com o PT (`reconciliar.mjs --inventario`, com `id_sugerido` único e filtro `--grupo`; antes marcava como pendentes as fichas já existentes); a pesquisa usa o princípio ativo (`practiv1`) com a grafia espanhola e só aceita o mesmo princípio ativo, o mesmo número de componentes, o mesmo sal e uma via compatível com o grupo/subgrupo; erros HTTP ficam registados; opção `--secoes` descarrega o texto das secções 4.1–4.9 da FT.

- Correções (revisão do CodeRabbit nos PR 37 e 38): o escalão renal já não lê a idade nem outros números antes de «ClCr/TFG» como limite (oseltamivir «≥13 anos: ClCr 31–60», teicoplanina, azul de metileno), na v1 e na v2, com testes; contraste do texto secundário no tema claro (`--mut` #5B6472, ≥5:1 também sobre `--soft`); foco visível no cabeçalho; rótulo «Tema» volta a ser legível no contraste claro; etiqueta de gravidade alta legível nos temas escuros. Texto das fichas inalterado.
- Fonte Inter servida localmente (`@fontsource-variable/inter`), também sem rede; antes caía para a fonte do sistema.
- Design da proposta A (escolhida pelo RG a 13-12-2026): cabeçalho compacto (logótipo e pesquisa na mesma linha; no telemóvel o tema passa para «Mais»); topo da ficha mais denso (caminho, nome, marcas · apresentações); a posologia passa a uma tabela indicação/dose dos adultos com a 1.ª linha em destaque (4 visíveis, «Mostrar todas») e cartões de insuficiência renal, insuficiência hepática, gravidez e pediatria (texto longo recolhido a 3 linhas com «Ver tudo», sem cortar texto). O estado dos dados só aparece na lista (ou sempre que não há rede).
- Removido `scripts/relatorio-vias.mjs` (desde o PR 27 todas as fichas têm o campo `vias` preenchido; a revisão clínica das vias continua a ser registada ficha a ficha).

- Fichas novas, lote 2 (não validadas, a partir da FT espanhola do CIMA): terbutalina, aprepitant, clorazepato dipotássico, cloropromazina e amissulprida. ATC da OMS em `atc.json`. Relatório em `docs/revisoes/2026-12-12-fichas-novas-lote2.md`. Total de fichas: 485.

- Novo grupo 22 **Em investigação: psicadélicos** (D23), fora da classificação do Prontuário, com 8 fichas não validadas: psilocibina, MDMA, LSD, ibogaína, ayahuasca/DMT, 5-MeO-DMT, mescalina e 2C-B/NBOMe (toxicologia). Cada ficha mostra o aviso "Sem AIM em Portugal/UE"; doses só de protocolos de ensaio; foco em intoxicação, QT e interações (IMAO, serotoninérgicos, lítio, CYP2D6). Fontes: ensaios publicados e reguladores, MAPS como complemento. Relatório em `docs/revisoes/2026-12-12-psicadelicos-lote1.md`. Total de fichas: 480.

- Vigilância mensal da EMA (D22): workflow `ema-novidades.yml` abre um issue no dia 1 de cada mês com os medicamentos autorizados, pareceres positivos e retirados dos últimos 35 dias e se já têm ficha (`scripts/ema/novidades.py`). Também pode ser corrido à mão (Actions → Run workflow).

- Ficha nova **vibegrom** (Obgemsa 75 mg, 7.4.2.2, bexiga hiperativa) a partir do RCM PT da EMA enviado pelo RG; não validada. ATC G04BD15.

- Novo grupo 21 **Plantas medicinais** (D21), fora da classificação do Prontuário, com as 3 primeiras fichas a partir das monografias da UE do HMPC/EMA: hipericão, valeriana e ginkgo (não validadas). O hipericão entra no verificador como indutor enzimático (contraindicações da monografia) e serotoninérgico; o ginkgo com anticoagulantes, antiagregantes, dabigatrano, nifedipina e efavirenz. ATC da OMS em `atc.json`. Relatório em `docs/revisoes/2026-12-12-plantas-lote1.md`.

- Lighthouse CI em cada pull request (telemóvel, sobre o site montado): acessibilidade, desempenho, boas práticas e SEO, só informativo, nunca bloqueia o merge. Primeira medição local: v2 desempenho 58 (deslocamento de layout CLS 0,87), acessibilidade 100, boas práticas 100, SEO 90; v1 desempenho 88.

- Fichas novas, lote 1 (9 DCI do Prontuário 11.ª ed. que não tinham ficha): cefotaxima, aztreonam, eritromicina, rifaximina, dalteparina, nadroparina, tirofibano, glibenclamida, colquicina. Texto a partir das fichas técnicas da AEMPS/CIMA (fonte e data em cada ficha), não validadas pelo RG; ATC da OMS em `atc.json`. Relatório em `docs/revisoes/2026-12-12-fichas-novas-lote1.md`. O total de fichas esperado pelos testes passa a estar num só sítio (`tests/total-fichas.mjs`).

- Tarefa 4.3: separador **Comparar** (e botão "Comparar" em cada ficha) com 2–3 fármacos lado a lado: grupo, subgrupo, ATC e marcas no cabeçalho; posologia, insuficiência renal e hepática, crianças, apresentações, indicações, reações adversas, contraindicações, precauções, gravidez, aleitamento e interações. Texto copiado das fichas sem alterações; campos vazios mostram "Informação não disponível ou não validada."; opção "só os campos diferentes"; resumo das interações e duplicações entre os fármacos. A seleção fica no endereço (`#/comparar?ids=…`) para se poder guardar ou partilhar.

- A ficha (v2) abre no separador Posologia, que passa a ser o primeiro, e mostra por baixo do nome uma faixa de resumo para prescrição, fixa ao descer: vias, primeira linha da posologia do adulto e alerta de ajuste renal com o escalão do doente (texto da ficha, sem alterações). Pedido do RG: o site serve sobretudo de apoio à prescrição.

- Fase 3 (verificador de interações): cada alerta mostra gravidade (grave/moderada/ligeira, mapeamento D15, também na monografia em vez de "Evitar/Ajustar/Menor"), consequência, mecanismo, recomendação e fonte (ficha de origem, com ligação ao RCM quando existe). Mecanismo e recomendação aparecem como "Informação não disponível ou não validada." até haver fonte. Novo aviso de possível duplicação terapêutica (mesma substância ou subgrupo químico ATC, ou mesma classe de uma lista fechada). 20 casos de referência propostos ao RG e 465 pares com gravidade diferente nos dois sentidos em `docs/revisoes/interacoes-2026-12-11.md`. Nenhum texto clínico alterado.

- Calculadoras da Fase 4: textos de interpretação e casos de referência aprovados pelo RG (2026-12-11); o aviso "em revisão clínica" passa a indicar a data da revisão.

- Fase 4 (calculadoras): novo separador **Calculadoras** com função renal (Cockcroft-Gault, CKD-EPI 2021), IMC (classes da OMS), CHA₂DS₂-VASc e CHA₂DS₂-VA (Lip 2010; ESC 2024), HAS-BLED (Pisters 2010), CURB-65 (Lim 2003, ureia em mmol/L ou mg/dL) e NEWS2 (RCP 2017, escalas 1 e 2 de SpO₂). Cada uma mostra versão, limitações e referências com ligação; aviso de que os textos de interpretação estão em revisão clínica. Os valores das escalas não ficam guardados. Lógica em `app/src/domain/escalas.ts`; 70 testes unitários com os limites das tabelas publicadas (`tests/unit/v2/escalas.test.ts`) e teste de interface.
- Pesquisa por código ATC: completo ("J01CA04") ou parcial ("C09AA" lista todos os IECA simples), e pelo nome da substância no índice da OMS ("amoxicillin"). Não se aplica a fichas novas do utilizador. Sem `atc.json` a pesquisa fica igual à da v1 (testado).

- Separador Posologia (v2) em tabelas, proposta B escolhida pelo RG: adultos em "Situação / Dose", insuficiência renal em tabela de escalões com barra de ClCr/TFGe e o escalão do doente destacado a partir da calculadora (que passa a partilhar os valores com a tabela). O texto clínico não muda: só é dividido em colunas no primeiro ": " (`app/src/domain/posologia.ts`; teste verifica que o texto de todas as fichas se reconstrói sem alterações).

- Datas mostradas no site (v2 e v1) passam a DD-MM-AAAA (p. ex. "revista em 09-12-2026", "atualizadas … em 11-12-2026, 08:48"), a pedido do RG. Os ficheiros de dados continuam a guardar AAAA-MM-DD. Funções em `app/src/domain/datas.ts` (v2) e `dmy`/`dataPT` no `index.html` (v1).

- Tarefa 2.3: códigos ATC nas 459 fichas (`atc.json`), copiados do índice ATC/DDD da OMS (atualizado em 2026-01-20, consultado em 2026-12-10) e cruzados com os medicamentos de autorização centralizada da EMA (97 coincidem, 10 com código diferente na EMA, explicado na nota, 352 sem produto na EMA). Todos "não validados". A monografia mostra o código com ligação à OMS, fonte e datas. Validação em `npm run validar`; testes unitários e de interface. Relatório para revisão em `docs/revisoes/atc-2026-12-11.md`.

- Tarefa 2.1: esquema v2 com proveniência e estado de validação por campo, conversão v1 ⇄ v2 sem perda (testada nas 459 fichas). Tudo fica "não validada"; ATC, monitorização, mecanismo e recomendação ficam vazios até haver fonte. Gravidade 3/2/1 → grave/moderada/ligeira (validado pelo RG).
- Tarefa 2.2 (v1): campos sem dados mostram "Informação não disponível ou não validada." (insuficiência renal e hepática, crianças, gravidez, posologia, interações).

## [2.0.0] — 2026-12-10 — Tarefa 1.8: a versão 2.0 passa a ser a principal

### Alterado
- O endereço principal (https://inoxllor.github.io/prontuario_terapeutico/) passa a abrir a v2. A versão anterior continua disponível em `/v1/`. Os endereços `/v2/…` redirecionam para a raiz, mantendo a ficha aberta (`#/ficha/…`).
- As fichas acrescentadas, o tema, a calculadora, os favoritos e o histórico mantêm-se (mesmo armazenamento no navegador).
- Quem tinha a aplicação instalada passa a abrir a v2: o service worker da raiz é substituído pelo da v2 na primeira visita com ligação; continua a funcionar sem ligação.
- Os testes de interface passam a correr sobre o site montado tal como é publicado (`_site/`).

### Dados
- Nenhuma ficha alterada. `index.html` e as fichas continuam na raiz do repositório; a publicação coloca a v1 em `/v1/`.

## [1.5.0] — 2026-12-10 — Tarefas 1.6 (acessibilidade) e 1.7 (IndexedDB)

### Acrescentado
- Testes automáticos de acessibilidade (axe-core, WCAG 2.0/2.1 A e AA) em 8 páginas da v2 × 4 temas (claro, escuro, alto contraste claro, oceano) × desktop e telemóvel: sem violações.
- v2: favoritos e histórico passam para IndexedDB (migração automática do localStorage na primeira utilização).
- v2: registo de alterações às fichas em IndexedDB (criada, editada com os campos alterados, removida, reposta, importada; data e versões anterior e nova), visível no separador "Fonte" de cada ficha.
- v2: cópia de segurança das fichas do utilizador em IndexedDB.

### Corrigido
- v1: caixa de importação de JSON sem rótulo acessível (única violação axe encontrada na v1).

## [1.4.0] — 2026-12-10 — v2: paridade com a v1 e tarefas 1.4 e 1.5

### Acrescentado (v2, `/v2/`)
- Navegação por grupos e subgrupos (subgrupos recolhíveis no telemóvel) e lista das DCI do Prontuário (11.ª ed.) ainda sem ficha, com atalho para o formulário já preenchido.
- Separador Índices: por grupo, gravidez, aleitamento e pediatria, com filtros e categorias (mesmas regras da v1, verificadas ficha a ficha).
- Formulário para acrescentar, editar, remover ou repor fichas; exportar (copiar ou descarregar) e importar JSON com validação. As fichas do utilizador são as mesmas na v1 e na v2 (mesmo armazenamento).
- Os 12 temas da v1; a escolha é partilhada entre as duas versões.
- PWA própria da v2: instalável e utilizável sem ligação, com aviso quando mostra a cópia local.
- Pesquisa tolerante a erros de escrita (Fuse.js) quando não há resultados exatos, com aviso "resultados aproximados"; sugestões automáticas enquanto se escreve (teclado e toque); filtro por via de administração.
- Favoritos e histórico de fichas vistas (neste navegador).
- Ligação "Saltar para o conteúdo" e navegação por teclado nas sugestões e separadores.

### Testes
- Paridade v1 ↔ v2 em todas as fichas: subgrupo, DCI sem ficha, ordenação, categorias dos Índices.
- Vitest 38, Playwright 70 (35 cenários × desktop e telemóvel).

## [1.3.0] — 2026-12-10 — Fase 1, tarefas 1.2 e 1.3: v2 em pré-visualização e vias de administração

### Acrescentado
- **Vias de administração na posologia** (pedido do RG), na v1 e na v2. Campo novo opcional `vias` (vocabulário: PO, SL, IV, IM, SC, inalatória, nasal, tópica, oftálmica, auricular, retal, vaginal, transdérmica), validado pelo `npm run validar` e editável no formulário. Sem o campo, as vias são deduzidas só do texto da própria ficha (apresentações e posologia) e mostradas como "deduzidas… não validadas"; sem nada deduzível aparece "Informação não disponível ou não validada.". Relatório para revisão: `docs/revisoes/2026-12-10-vias-deduzidas.md` (443 fichas com vias deduzidas, 16 sem nenhuma).
- **v2 (pré-visualização)** em `app/` (React 19, TypeScript strict, Vite 8, Tailwind 4), compilada para `/v2/`: lista e pesquisa, monografia com separadores acessíveis (teclado), aviso de estado de validação em cada ficha, "Informação não disponível ou não validada." em campos vazios, calculadora renal (partilha os valores com a v1), verificador de interações, tema claro/escuro, indicação da origem e data dos dados.
- Lógica clínica em TypeScript (`app/src/domain/`): função renal, escalões de ajuste, interações, vias. Testes de paridade com a v1 (mesmos casos de referência; vias comparadas ficha a ficha).
- `scripts/extrair-base.mjs`: prepara os dados da v2 a partir da v1 sem a alterar.
- Testes: Vitest 32, Playwright 54 (v1 + PWA + v2, desktop e telemóvel).

### Acrescentado (publicação)
- Workflow `.github/workflows/publicar.yml`: em cada push para `main` valida, testa, compila e publica no GitHub Pages a v1 (raiz) e a v2 (`/v2/`). Requer a origem do Pages em "GitHub Actions".

### Corrigido
- Service worker: deixou de tratar como página da v1 qualquer navegação no mesmo âmbito (evita guardar a v2 no lugar da v1).

### Dados
- Nenhuma ficha alterada.

## [1.2.0] — 2026-12-10 — Fase 1, tarefa 1.1: PWA

### Acrescentado
- Aplicação instalável (PWA): `manifest.webmanifest`, ícones em `icons/` (gerados por `scripts/gerar-icones.mjs`), botão "Instalar no dispositivo" quando o navegador o permite.
- Funcionamento offline: service worker (`sw.js`) guarda a página, os 21 ficheiros de fichas e os tipos de letra; página e fichas são pedidas primeiro à rede (limite de 6 s) e só sem rede se usa a cópia local.
- Indicação da origem e data dos dados por baixo da barra de estado: "Fichas atualizadas a partir do servidor em …", ou aviso "Sem ligação: a mostrar a cópia local das fichas obtida em …", ou aviso de lista incompleta quando algum ficheiro de fichas não carregou (antes falhava em silêncio).
- Atualização automática das fichas quando a ligação volta.
- Testes: `tests/e2e/pwa.spec.mjs` (manifest, com rede, sem rede, ficheiro em falta) e teste unitário que garante que o service worker guarda os mesmos ficheiros que a página carrega.

### Dados
- Nenhuma ficha alterada.

## [1.1.0] — 2026-12-10 — Fase 0

### Acrescentado
- Validação estrutural de todas as fichas (`npm run validar`): campos obrigatórios, tipos, ids únicos entre origens, subgrupo PT existente e do grupo certo, formato das interações, ligação RCM só `https://`. Avisos não bloqueantes: sem RCM, sem aleitamento, marcas "(confirmar)", ajuste renal sem ClCr/TFG.
- Testes unitários (Vitest, 12) e de interface (Playwright, 13 cenários × desktop e telemóvel).
- CI no GitHub Actions: validação, testes e auditoria de dependências em cada pull request.
- Documentação: ARCHITECTURE, ROADMAP, DATA_MODEL, CLINICAL_SAFETY, TESTING, CHANGELOG, decisões técnicas e problemas conhecidos.
- Servidor local de desenvolvimento (`npm run serve`).

### Alterado
- Calculadora renal: quando o valor calculado não corresponde a nenhum escalão da ficha, o texto deixa de dizer "não há ajuste indicado" e passa a avisar que isso não significa que o ajuste seja desnecessário.

### Dados
- Nenhuma ficha alterada.

## [1.0.0] — 2026-12-10

Versão anterior à Fase 0: 459 fichas, 20 grupos e subgrupos PT, pesquisa, Índices (grupo, gravidez, aleitamento, pediatria), verificador de interações, calculadora renal, 12 temas, formulário com exportação/importação JSON (PRs #1–#5).
