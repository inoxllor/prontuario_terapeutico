# Revisão RCM — grupo 1, antibacterianos (lote 2) — 11-12-2026

Âmbito: 14 fichas de `edicao/g01.json` (amicacina, cotrimoxazol, levofloxacina, moxifloxacina, clindamicina, linezolida, vancomicina, teicoplanina, isoniazida, rifampicina, pirazinamida, etambutol, ertapenem, daptomicina). Revisor: agente (não validado por revisor clínico). Nenhuma ficha foi alterada.

## Fontes e método

- Ertapenem e daptomicina: RCM em português da EMA (Anexo I, `pdftotext -layout`), descarregado em 11-12-2026 para `/tmp/rcm/`. Nenhum dos dois documentos indica data de revisão do texto (secção 10 sem data).
- Restantes 12: fichas técnicas espanholas (AEMPS/CIMA), fonte escolhida pelo RG para AIM nacional. API `cima/rest/` (pesquisa `medicamentos?practiv1=…&comerc=1`; `docSegmentado/contenido/1?nregistro=…&seccion=4.x`), ≥1 s entre pedidos, `curl -m 60`, sem usar `*.do`/`*.jsp`. Secções 4.1–4.6 e 4.8 descarregadas para cada nreg.
- Regra de escolha: medicamento de referência comercializado se existir; senão genérico comercializado; forma oral e IV quando a ficha cobre ambas.
- A FT espanhola pode diferir do RCM português (indicações, doses, contraindicações). `marcas`/`apres` não foram avaliadas. O campo `int` não foi alterado: só se relatam lacunas.
- Limitações: a tabela 4.8 de levofloxacina, moxifloxacina, clindamicina, linezolida e teicoplanina só foi consultada por amostragem (classe “A confirmar”, sem alteração). O HTML do CIMA mostra “?” no lugar de alguns símbolos (≥, µ); quando isso afetou um valor, está assinalado. As FT IV de levofloxacina (nreg 69386) e moxifloxacina (nreg 78972, só 4.2) não foram comparadas em pormenor.
- Classes: Erro clínico, Desatualizado/incompleto, Formato, A confirmar. Em “A confirmar” o texto proposto é o atual (sem alteração).
- Para dados de `rcm`: nas fichas com duas FT (cotrimoxazol, clindamicina, isoniazida, rifampicina) propõe-se a ligação da forma oral; a IV está listada na secção da ficha.

## Fichas e fontes

| id | Documento | nreg | Data |
|---|---|---|---|
| ertapenem | RCM Invanz (EMA) | — | não indicada |
| daptomicina | RCM Cubicin (EMA) | — | não indicada |
| amicacina | Amikacina Normon 500 mg/2 ml | 57012 | 05-06-2023 |
| cotrimoxazol | Septrin Forte (oral); Soltrim (IV) | 58501; 54920 | 20-07-2026; 20-02-2026 |
| levofloxacina | Levofloxacino Normon 500 mg comp. | 69697 | 06-11-2026 |
| moxifloxacina | Moxifloxacino Normon 400 mg comp. | 81027 | 09-12-2026 |
| clindamicina | Dalacin 150 mg cáps. (oral); Clindamicina Normon 600 mg/4 ml (IV) | 49152; 63669 | 18-11-2026; 06-06-2023 |
| linezolida | Zyvoxid 600 mg comp. | 64109 | 23-11-2026 |
| vancomicina | Vancomicina Normon 1000 mg (IV/oral); Vangozyr 125 mg (4.1–4.3) | 85651; 90305 | 26-02-2026; 22-09-2026 |
| teicoplanina | Targocid 400 mg | 58922 | 12-06-2025 |
| isoniazida | Cemidon B6 300/50 mg (oral, com piridoxina); Cemidon 60 mg/ml (inj.) | 63335; 18697 | 14-10-2026; 07-08-2025 |
| rifampicina | Rifaldin 300 mg cáps.; Rifaldin 600 mg (IV) | 46029; 56487 | 28-04-2026 |
| pirazinamida | Pirazinamida Prodes 250 mg | 43418 | 12-12-2022 |
| etambutol | Myambutol 400 mg | 44430 | 15-07-2024 |

## Ertapenem (`ertapenem`)

- Fonte: RCM Invanz 1 g pó para concentrado para solução para perfusão (EMA, Anexo I; PDF de 34 páginas), https://www.ema.europa.eu/pt/documents/product-information/invanz-epar-product-information_pt.pdf. Data de revisão do texto: não indicada no documento (secção 10 sem data).
- AIM centralizada; RCM em português. Só o Anexo I foi lido.

**Erro clínico**

- `ir` (RCM 4.2): “Os dados existentes sobre segurança e eficácia do ertapenem em doentes com compromisso renal grave são inadequados para apoiar uma recomendação posológica. Consequentemente, o ertapenem não deve ser usado nestes doentes / Em doentes que tenham depuração da creatinina > 30 ml/min/1,73 m2, não é necessário qualquer ajustamento posológico.”
  - Atual: ClCr ≤30: 500 mg 24/24 h.
  - Proposto: ClCr >30: sem ajuste; ≤30: não usar (dados insuficientes); hemodiálise: não usar (RCM). Esquema 500 mg 24/24 h para ClCr ≤30: não consta do RCM da UE; confirmar.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Infeções intra-abdominais • Pneumonia adquirida na comunidade • Infeções ginecológicas agudas • Infeções do pé diabético na pele e tecidos moles / INVANZ está indicado em adultos para a profilaxia de infeção no local de intervenção cirúrgica após cirurgia colorectal eletiva”
  - Atual: Infeções intra-abdominais, pneumonia da comunidade, pé diabético, infeções por enterobactérias ESBL. Sem atividade útil contra Pseudomonas, Acinetobacter e enterococos.
  - Proposto: Quando é necessária terapêutica parentérica (adultos e crianças ≥3 meses): infeções intra-abdominais, pneumonia da comunidade, infeções ginecológicas agudas, infeções do pé diabético da pele e tecidos moles. Profilaxia da infeção do local cirúrgico após cirurgia colorretal eletiva (adultos). Infeções por enterobactérias ESBL; sem atividade útil contra Pseudomonas, Acinetobacter e enterococos (não consta do RCM; confirmar).
- `ea` (RCM 4.8): “diarreia (4,8 %), complicações na veia onde foi administrada a perfusão (4,5 %) e náusea (2,8 %)”
  - Atual: Diarreia, flebite, cefaleias; convulsões.
  - Proposto: Frequentes: diarreia, náuseas, vómitos, cefaleias, flebite/tromboflebite e complicações na veia perfundida, erupção cutânea, prurido, ↑ ALT/AST/fosfatase alcalina e ↑ plaquetas. Pouco frequentes: convulsões, tonturas, sonolência, candidíase, enterocolite pseudomembranosa. Desconhecido: anafilaxia, encefalopatia, alucinações, alteração do estado mental, DRESS, PEGA.
- `ci` (RCM 4.3): “Hipersensibilidade grave (ex. reações anafiláticas, reação cutânea grave) a qualquer outro tipo de agentes antibacterianos beta-lactâmicos (ex. penicilinas ou cefalosporinas).”
  - Atual: Hipersensibilidade a carbapenemes; anafilaxia a outros beta-lactâmicos.
  - Proposto: Hipersensibilidade ao ertapenem ou aos excipientes; hipersensibilidade a qualquer outro carbapeneme; hipersensibilidade grave (ex. anafilaxia, reação cutânea grave) a outros beta-lactâmicos (penicilinas, cefalosporinas).
- `prec` (RCM 4.4): “Não é recomendada a utilização concomitante de ertapenem e ácido valpróico/valproato de sódio / As convulsões ocorreram mais frequentemente em doentes idosos e em doentes com doenças pré-existentes do sistema nervoso central (SNC) (por ex., lesões cerebrais ou história de crises convulsivas) e/ou função renal comprometida.”
  - Atual: (vazio)
  - Proposto: Evitar associação com valproato. Convulsões: mais frequentes em idosos, doença prévia do SNC e IR. Encefalopatia (mioclonia, convulsões, confusão), com maior risco na IR: considerar suspender. Reações de hipersensibilidade graves (pesquisar alergia a beta-lactâmicos). Colite associada a antibióticos; superinfeção. Cirurgias >4 h: possível exposição subótima. Experiência limitada em infeções graves, APACHE II ≥15 e osteomielite do pé diabético. Contém ≈137 mg de sódio por 1 g.
- `intx` (RCM 4.5): “a utilização de ertapenem e ácido valpróico/valproato de sódio não é recomendada, devendo ser consideradas alternativas terapêuticas antibacterianas ou anticonvulsivas”
  - Atual: (vazio)
  - Proposto: Ácido valproico/valproato: os carbapenemes reduzem os níveis séricos (por vezes abaixo do terapêutico), com risco de perda de controlo das convulsões; associação não recomendada, considerar alternativa antibacteriana ou anticonvulsivante. Interações por inibição da P-gp ou do CYP improváveis.
- `pos` (RCM 4.2): “A dose de INVANZ é de 1 grama (g) administrado uma vez por dia por via intravenosa / INVANZ deve ser administrado por perfusão durante um período de 30 minutos.”
  - Atual: 1 g IV ou IM 24/24 h.
  - Proposto: Tratamento (adultos e adolescentes 13–17 anos): 1 g IV 24/24 h, em perfusão de 30 min; duração habitual 3–14 dias. Profilaxia cirúrgica colorretal (adultos): 1 g IV em dose única, terminada até 1 h antes da incisão. Via IM: não consta do RCM; confirmar.
- `ped` (RCM 4.2): “Lactentes e crianças (3 meses a 12 anos de idade): A dose de INVANZ é de 15 mg/kg administrado duas vezes por dia (de modo a não exceder 1 g/dia) por via intravenosa / Adultos e adolescentes (13 a 17 anos de idade): A dose de INVANZ é de 1 grama (g) administrado uma vez por dia”
  - Atual: 3 meses–12 anos: 15 mg/kg 12/12 h (máximo 1 g/dia).
  - Proposto: 3 meses–12 anos: 15 mg/kg IV 12/12 h (máximo 1 g/dia). 13–17 anos: dose de adulto (1 g/dia). <3 meses: segurança e eficácia não estabelecidas. Sem dados em crianças com IR.
- `gr` (RCM 4.6): “o ertapenem não deve ser usado durante a gravidez, exceto se o possível benefício ultrapassar o potencial risco para o feto”
  - Atual: Usar se necessário.
  - Proposto: Não usar, exceto se o benefício ultrapassar o risco para o feto (sem estudos controlados; estudos em animais sem efeitos nefastos).
- `al` (RCM 4.6): “O ertapenem é excretado no leite humano. Devido à potencial ocorrência de efeitos adversos nos lactentes, as mães não deverão amamentar os seus recém-nascidos enquanto lhes estiver a ser administrado ertapenem.”
  - Atual: (vazio)
  - Proposto: Excretado no leite humano; não amamentar durante o tratamento.

**Conforme**

- pos: dose de 1 g/24 h (4.2).
- ih: sem ajuste (4.2: “Não é recomendado qualquer ajustamento posológico em doentes com função hepática comprometida”).
- ped: 15 mg/kg 12/12 h, máximo 1 g/dia, 3 meses–12 anos (4.2).
- int: valproato (4.5), gravidade 3 adequada.
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Nenhuma lacuna: o RCM só refere o valproato.

## Daptomicina (`daptomicina`)

- Fonte: RCM Cubicin 350 mg e 500 mg pó para solução injetável ou para perfusão (EMA, Anexo I; PDF de 55 páginas), https://www.ema.europa.eu/pt/documents/product-information/cubicin-epar-product-information_pt.pdf. Data de revisão do texto: não indicada no documento (secção 10 sem data).
- AIM centralizada; RCM em português. Só o Anexo I foi lido.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Doentes adultos e pediátricos (1 a 17 anos de idade) com bacteriemia por Staphylococcus aureus (SAB). Em adultos, a utilização em bacteriemia deve estar associada com EID ou com ICPTM, enquanto que em doentes pediátricos, a utilização em bacteriemia deve estar associada com ICPTM. / Doentes adultos com endocardite infeciosa do lado direito do coração (EID) causada por Staphylococcus aureus.”
  - Atual: Infeções complicadas da pele, bacteriemia e endocardite direita por S. aureus. Não usar na pneumonia (inativada pelo surfactante).
  - Proposto: Infeções complicadas da pele e tecidos moles (ICPTM; adultos e crianças 1–17 anos). Endocardite infeciosa do lado direito por S. aureus (adultos). Bacteriemia por S. aureus (adultos: associada a endocardite direita ou a ICPTM; crianças: associada a ICPTM). Ativa apenas contra Gram-positivos: associar outro antibacteriano se houver suspeita de Gram-negativos ou anaeróbios. Não usar na pneumonia (ineficaz; inativada pelo surfactante: este mecanismo não consta do RCM, confirmar).
- `ea` (RCM 4.8): “Reações adversas notificadas menos frequentemente, mas mais graves, incluem reações de hipersensibilidade, pneumonia eosinofílica (surgindo ocasionalmente como pneumonia de organização), reação a fármaco com eosinofilia e sintomas sistémicos (DRESS), angiedema e rabdomiólise.”
  - Atual: ↑ CK, miopatia, rabdomiólise; pneumonia eosinofílica; neuropatia.
  - Proposto: Frequentes: infeções fúngicas e urinárias, candidíase, anemia, cefaleia, tonturas, ansiedade, insónia, náuseas, vómitos, diarreia, dor abdominal, obstipação, erupção cutânea, prurido, ↑ CPK, testes hepáticos anormais, reações no local de perfusão, pirexia. Graves: hipersensibilidade/anafilaxia, miopatia e rabdomiólise, pneumonia eosinofílica, DRESS e outras reações cutâneas graves, nefrite tubulointersticial, neuropatia periférica, diarreia por C. difficile.
- `prec` (RCM 4.4/4.5): “Cubicin não deve ser administrado a doentes que estão a tomar outros medicamentos associados a miopatia a não ser que se considere que o benefício para o doente supera o risco. / Recomenda-se que, durante o tratamento com Cubicin, sejam temporariamente interrompidos, se possível, outros medicamentos associados a miopatia a não ser que os benefícios da administração concomitante superem o risco.”
  - Atual: CK semanal; suspender estatinas durante o tratamento.
  - Proposto: CPK no início e pelo menos 1×/semana; a cada 2–3 dias nas 2 primeiras semanas se IR (ClCr <80) ou fármacos miopáticos; a cada 2 dias se sintomas musculares. Interromper se sintomas musculares inexplicados com CPK >5× LSN. Estatinas, fibratos e ciclosporina: interromper temporariamente, se possível; se a associação for inevitável, CPK mais de 1×/semana. Vigiar função renal (ClCr <80, nefrotóxicos). Obesidade (IMC >40): ↑ AUC em 42%, precaução, sem redução de dose. Reações cutâneas graves (DRESS, SSJ, NET): suspender e nunca reintroduzir. Pneumonia eosinofílica: suspender. Falso ↑ TP/INR com alguns reagentes.
- `intx` (RCM 4.5): “a daptomicina é eliminada principalmente por filtração renal e, portanto, os níveis plasmáticos podem aumentar durante a coadministração com medicamentos que diminuem a filtração renal (ex., AINEs e inibidores da COX-2)”
  - Atual: (vazio)
  - Proposto: Estatinas e outros fármacos associados a miopatia: ↑ CPK e rabdomiólise (ver precauções). AINE e inibidores da COX-2: ↑ níveis (↓ filtração renal) e efeito renal aditivo. Tobramicina: interação desconhecida com a dose aprovada, precaução. Varfarina: experiência limitada, monitorizar a anticoagulação nos primeiros dias. Sem metabolismo relevante pelo CYP450.
- `pos` (RCM 4.2): “ICPTM não associada a SAB: Cubicin 4 mg/kg é administrado uma vez de 24 em 24 horas durante 7-14 dias ou até à resolução da infeção / EID causada por Staphylococcus aureus conhecida ou suspeita: Cubicin 6 mg/kg é administrado uma vez de 24 em 24 horas.”
  - Atual: Pele: 4 mg/kg IV 24/24 h. / Bacteriemia/endocardite: 6 mg/kg 24/24 h (frequentemente 8–12 mg/kg).
  - Proposto: ICPTM sem bacteriemia: 4 mg/kg IV 24/24 h, 7–14 dias. / ICPTM com bacteriemia por S. aureus: 6 mg/kg 24/24 h. / Endocardite direita por S. aureus: 6 mg/kg 24/24 h. / Bacteriemia/endocardite: 8–12 mg/kg (não consta do RCM; confirmar). / Perfusão de 30 min ou injeção IV de 2 min. Não administrar mais de 1×/dia.
- `ir` (RCM 4.2): “< 30 ml/min 4 mg/kg de 48 em 48 horas / Cubicin deve apenas ser utilizado em doentes adultos com qualquer grau de compromisso renal (CrCl < 80 ml/min) quando se considera que o benefício clínico se sobrepõe ao risco potencial.”
  - Atual: ClCr <30: mesma dose de 48/48 h.
  - Proposto: ClCr ≥30: dose habitual (4 ou 6 mg/kg 24/24 h); <30: mesma dose de 48/48 h, também em hemodiálise e DPCA (administrar após a diálise). ClCr <80: usar só se o benefício superar o risco; vigiar resposta, função renal e CPK.
- `ih` (RCM 4.2): “Não existem dados relativos a doentes com afeção hepática grave (Classe C de Child-Pugh). Portanto, devem tomar-se precauções”
  - Atual: Sem ajuste na doença ligeira a moderada.
  - Proposto: Sem ajuste na doença ligeira a moderada (Child-Pugh A–B); sem dados na doença grave (Child-Pugh C): precaução.
- `ped` (RCM 4.2): “Doentes pediátricos com menos de um ano de idade não devem receber Cubicin devido ao risco de potenciais efeitos nos sistemas muscular, neuromuscular e/ou nervoso”
  - Atual: 1–17 anos: 5–12 mg/kg/dia conforme idade.
  - Proposto: 1–17 anos, perfusão IV 24/24 h. ICPTM sem bacteriemia: 12–17 anos 5 mg/kg; 7–11 anos 7 mg/kg; 2–6 anos 9 mg/kg; 1–<2 anos 10 mg/kg. ICPTM com bacteriemia por S. aureus: 12–17 anos 7 mg/kg; 7–11 anos 9 mg/kg; 1–6 anos 12 mg/kg. Perfusão de 30 min (7–17 anos) ou 60 min (1–6 anos). <1 ano: não usar. Posologia na IR pediátrica não estabelecida.
- `gr` (RCM 4.6): “Cubicin não deve ser utilizado durante a gravidez a menos que tal seja claramente necessário, isto é, apenas se o benefício esperado superar o possível risco.”
  - Atual: Usar se necessária.
  - Proposto: Não usar, exceto se claramente necessário (sem dados clínicos; estudos em animais sem efeitos nefastos).
- `al` (RCM 4.6): “enquanto não se obtiver mais experiência, a amamentação deve ser descontinuada quando Cubicin é administrado a mulheres a amamentar”
  - Atual: (vazio)
  - Proposto: Excreção no leite em baixa concentração (um caso descrito); o RCM recomenda descontinuar a amamentação durante o tratamento.

**Conforme**

- ci: hipersensibilidade à substância ativa ou aos excipientes (4.3), única contraindicação.
- pos: 4 mg/kg (ICPTM) e 6 mg/kg (bacteriemia/endocardite) 24/24 h (4.2).
- ind: não usar na pneumonia (4.4: “Cubicin não se encontra indicado no tratamento da pneumonia”).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): AINE/inibidores da COX-2 (↓ filtração renal, 4.5) e varfarina/tobramicina (precaução, 4.5) não constam de `int`; só consta a estatina. Fibratos e ciclosporina (4.4) também não.

## Amicacina (`amicacina`)

- Fonte: Amikacina Normon 500 mg/2 ml solución inyectable y para perfusión EFG, nreg 57012, FT de 05-06-2023, https://cima.aemps.es/cima/dochtml/ft/57012/FT_57012.html
- Genérico comercializado (não foi identificado medicamento de referência comercializado com a mesma via). A FT espanhola pode divergir do RCM português. O HTML mostra “?” no lugar de alguns símbolos (≥, µ).

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Está indicado en el tratamiento de corta duración de infecciones graves, causadas por microorganismos sensibles / Infecciones de la piel, huesos, tejidos blandos y articulaciones. / Infecciones en quemados.”
  - Atual: Infeções graves por Gram-negativos resistentes à gentamicina; micobactérias.
  - Proposto: Tratamento de curta duração de infeções graves por microrganismos sensíveis: sépsis (incl. neonatal), infeções respiratórias graves, do SNC (incl. meningite), intra-abdominais (incl. peritonite), da pele, ossos, tecidos moles e articulações, em queimados, pós-cirúrgicas, urinárias complicadas e recidivantes. Gram-negativos resistentes à gentamicina; micobactérias (não constam do RCM; confirmar).
- `ea` (RCM 4.8): “Nefrotoxicidad*, aumento de creatinina sérica, albuminuria, presencia en la orina de cilindros, leucocitos o eritrocitos, azotemia y oliguria / Pérdida de audición antes de que la pérdida de audición clínica pueda detectarse mediante pruebas audiométricas”
  - Atual: Nefrotoxicidade, ototoxicidade, bloqueio neuromuscular.
  - Proposto: Muito frequentes: nefrotoxicidade (↑ creatinina, albuminúria, cilindrúria, azotemia, oligúria), ototoxicidade (perda de audição, geralmente irreversível, por vezes sem sintomas durante o tratamento), neurotoxicidade/bloqueio neuromuscular (paralisia muscular aguda, apneia, formigueiro, espasmos, convulsões), pirexia. Pouco frequentes: cefaleia, tremor, náuseas, vómitos, exantema, artralgia, parestesia. Raras: anemia, eosinofilia, hipotensão, hipomagnesemia.
- `ci` (RCM 4.3): “Hipersensibilidad a amikacina o a alguno de los excipientes incluidos en la sección 6.1. / Se puede contraindicar su uso en pacientes con historial de hipersensibilidad o reacciones graves a aminoglucósidos”
  - Atual: Miastenia gravis.
  - Proposto: Hipersensibilidade à amicacina ou aos excipientes (inclui metabissulfito); pode contraindicar-se se houver hipersensibilidade ou reação grave prévia a aminoglicosídeos (reatividade cruzada). Miastenia gravis: o RCM trata-a como precaução (4.4), não como contraindicação; confirmar.
- `prec` (RCM 4.4): “Los pacientes deben ser bien hidratados durante el tratamiento y la función renal debe controlarse antes de comenzar el tratamiento y diariamente durante el mismo, en especial en pacientes de edad avanzada. / No se ha establecido la seguridad en tratamientos prolongados más allá de 14 días.”
  - Atual: Dose única diária com doseamentos séricos; peso ajustado no obeso.
  - Proposto: Dose única diária com doseamentos séricos (evitar pico >35 µg/mL e vale >10 µg/mL); peso ajustado no obeso (não consta do RCM; confirmar). Hidratação; função renal antes e diariamente; audiometrias seriadas se possível; segurança além de 14 dias não estabelecida. Evitar outros aminoglicosídeos e diuréticos potentes (furosemida, ácido etacrínico). Precaução em miastenia gravis e parkinson, e em anomalias vestibulares/cocleares. Mutações do ADN mitocondrial (A1555G): ↑ risco de ototoxicidade; considerar alternativas. Prematuros e neonatos: precaução. Contém metabissulfito.
- `intx` (RCM 4.5): “Bloqueantes neuromusculares (pancuronio, tubocurarina): hay estudios en los que se ha registrado potenciación de la acción del bloqueante neuromuscular, con casos de parálisis respiratoria / Diuréticos del asa(ácido etacrínico, furosemida) hay estudios con otros aminoglucósidos (estreptomicina, gentamicina, kanamicina) en los que se ha registrado potenciación de la ototoxicidad”
  - Atual: (vazio)
  - Proposto: Beta-lactâmicos (penicilinas, cefalosporinas): inativação mútua in vitro, relevante sobretudo na IR grave; não misturar. Diuréticos de ansa: ↑ ototoxicidade. Bloqueadores neuromusculares e anestésicos gerais: ↑ bloqueio neuromuscular. Anfotericina B, cefalosporinas (cefalotina), clindamicina (gentamicina), cisplatino: ↑ nefrotoxicidade. Polimixinas/colistina: ↑ bloqueio neuromuscular (apneia). Indometacina: ↓ depuração renal. Ácido clodrónico: hipocalcemia e hipomagnesemia.
- `pos` (RCM 4.2): “La dosis intramuscular o intravenosa (perfusión intravenosa lenta), recomendada para adultos, es de 15 mg/kg/día, dividida en 2 ó 3 dosis iguales administradas a intervalos equivalentes, es decir, 7,5 mg/kg cada 12 h ó 5 mg/kg cada 8 h. El tratamiento en pacientes de gran masa corporal no debe sobrepasar 1,5 gramos/día. / En pacientes con función renal normal reflejada por un aclaramiento de creatinina ? 50 ml/min, se les puede administrar una dosis única diaria intravenosa (perfusión intravenosa lenta) de 15 mg/kg/día”
  - Atual: 15–20 mg/kg IV 24/24 h.
  - Proposto: 15 mg/kg/dia IM ou IV (perfusão lenta de 30–60 min; nunca em bólus) em 2–3 doses iguais (7,5 mg/kg 12/12 h ou 5 mg/kg 8/8 h); máximo 1,5 g/dia em doentes de grande massa corporal. Dose única diária de 15 mg/kg possível se ClCr ≥50 mL/min (bacteriemia, sépsis, infeções respiratórias, ITU complicadas, intra-abdominais, neutropenia febril). 20 mg/kg/dia no adulto: não consta do RCM; confirmar. Doseamentos séricos sempre que possível.
- `ir` (RCM 4.2): “En pacientes con insuficiencia renal demostrada por un aclaramiento de creatinina < 50 ml/min, no se recomienda la administración de la dosis total diaria en una sóla administración, porque los pacientes quedarían expuestos a altas concentraciones séricas. / el intervalo de dosificación para una dosis normal ... puede ser calculada multiplicando el valor de la creatinina sérica del paciente por 9”
  - Atual: ClCr ≥60: 24/24 h; 40–59: 36/36 h; 20–39: 48/48 h (com doseamentos).
  - Proposto: ClCr ≥50: dose única diária possível; <50: não usar dose única diária; dose de carga de 7,5 mg/kg e manutenção 12/12 h proporcional à ClCr (dose de manutenção = ClCr observada ÷ ClCr normal × dose de carga) ou 7,5 mg/kg com intervalo (h) = creatinina sérica (mg/dL) × 9. Com doseamentos séricos. Esquema anterior da ficha (24/24 h se ≥60; 36/36 h se 40–59; 48/48 h se 20–39) não consta do RCM; confirmar.
- `ped` (RCM Población pediátrica 4.2): “La dosis intramuscular o intravenosa (perfusión intravenosa lenta) recomendada en niños es de 15 mg/kg/día, que se pueden administrar: 15 mg/kg, una vez al día; 7,5 mg/kg, dos veces al día; o 5 mg/kg, tres veces al día. / En recién nacidos debe administrarse como dosis de carga 10 mg/kg para seguir con 7,5 mg/kg cada 12 h.”
  - Atual: 15–20 mg/kg/dia em dose única.
  - Proposto: <12 anos: 15 mg/kg/dia IM ou IV lenta, em 1 toma, 7,5 mg/kg 12/12 h ou 5 mg/kg 8/8 h. Dose única de 20 mg/kg/dia IV se ≥4 semanas (bacteriemia, sépsis, infeções respiratórias, ITU complicadas, intra-abdominais, neutropenia febril). Prematuros: 7,5 mg/kg 12/12 h. Recém-nascidos: carga de 10 mg/kg, depois 7,5 mg/kg 12/12 h. >2 semanas: 7,5 mg/kg 12/12 h ou 5 mg/kg 8/8 h.
- `gr` (RCM 4.6): “A pesar de que su uso no es recomendable en mujeres embarazadas, el beneficio terapéutico a alcanzar puede ser eventualmente superior al riesgo potencial teratógeno”
  - Atual: Evitar.
  - Proposto: Evitar (os aminoglicosídeos atravessam a placenta; risco de lesão fetal, incl. surdez); usar só se o benefício superar o risco, com rigoroso controlo clínico.
- `al` (RCM 4.6): “No se tienen datos sobre la excreción por la leche materna. Como regla general se recomienda que las mujeres en tratamiento con amikacina suspendan la lactancia”
  - Atual: (vazio)
  - Proposto: Sem dados sobre excreção no leite; em regra, suspender a amamentação durante o tratamento.

**A confirmar**

- `ih` (RCM 4.2): “(sem citação: o RCM não refere função hepática)”
  - Atual: Sem ajuste.
  - Proposto: sem alteração até confirmação.

**Conforme**

- ci/prec: miastenia gravis e doença neuromuscular como risco de bloqueio (4.4; ver nota em ci).
- int: diuréticos de ansa, bloqueadores neuromusculares, nefrotóxicos (4.5).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int` (4.5): beta-lactâmicos (inativação), anfotericina B, cisplatino, indometacina/AINE, polimixinas/colistina, anestésicos gerais, ácido clodrónico, clindamicina.

## Sulfametoxazol + trimetoprim (cotrimoxazol) (`cotrimoxazol`)

- Fonte: Septrin Forte 160 mg/800 mg comprimidos (referência oral comercializada), nreg 58501, FT de 20-07-2026, https://cima.aemps.es/cima/dochtml/ft/58501/FT_58501.html; Soltrim 160 mg/800 mg pó e solução para solução injetável (IV), nreg 54920, FT de 20-02-2026, https://cima.aemps.es/cima/dochtml/ft/54920/FT_54920.html
- As duas FT divergem em contraindicações (gravidez, aleitamento, IR e IH graves só na forma IV), indicações e doses; as propostas indicam a origem.

**Erro clínico**

- `ci` (RCM 4.3): “No se debe administrar en combinación con dofetilida (ver sección 4.5). / Niños prematuros y niños a término menores de 6 semanas. / Pacientes con sospecha o diagnóstico confirmado de porfiria aguda.”
  - Atual: Hipersensibilidade a sulfonamidas; insuficiência hepática grave; discrasias sanguíneas; idade <6 semanas.
  - Proposto: Hipersensibilidade a sulfonamidas, trimetoprim, cotrimoxazol ou excipientes; idade <6 semanas (prematuros e recém-nascidos de termo); porfiria aguda; associação com dofetilida (arritmias, QT longo, torsade de pointes). Forma IV (Soltrim): também anemia megaloblástica por défice de folato, insuficiência renal grave, insuficiência hepática grave, gravidez e aleitamento. Discrasias sanguíneas: não consta do RCM; confirmar.
- `ped` (RCM 4.2): “Lactantes y niños menores de 12 años (las dosis se aproximan a 6 mg de trimetoprima/ 30 mg de sulfametoxazol/kg/24 horas): 6 semanas a 5 meses: 20 mg de trimetoprima/ 100 mg de sulfametoxazol/ 12 horas”
  - Atual: ≥6 semanas: 6/30 mg/kg (trimetoprim/sulfametoxazol) 12/12 h.
  - Proposto: Dose total ≈6 mg/kg/dia de trimetoprim e 30 mg/kg/dia de sulfametoxazol, em 2 tomas (≈3/15 mg/kg 12/12 h). Por idade (trimetoprim/sulfametoxazol, 12/12 h): 6 semanas–5 meses 20/100 mg; 6 meses–5 anos 40/200 mg; 6–12 anos 80/400 mg. Pneumocistose: 20 mg/kg/dia de trimetoprim em ≥2 tomas (oral) ou 15–20 mg/kg/dia em 3–4 doses (IV, ≥2 meses). Profilaxia: 150 mg/m²/dia de trimetoprim em 2 tomas (máx. 320/1600 mg/dia). IV (2 meses–12 anos): 3,2/16 mg/kg 12/12 h. <6 semanas: contraindicado.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Tratamiento y prevención de la neumonía producida por Pneumocystis jiroveci (P. carinii). / Profilaxis primaria de la Toxoplasmosis. / Nocardiosis. / Melioidosis. / Soltrim: Listeriosis / Tratamiento de infecciones por cepas de Staphylococcus aureus resistentes a meticilina (MRSA) como osteomielitis y artritis séptica o infecciones de la piel y de los tejidos blandos.”
  - Atual: ITU, pneumocistose (tratamento e profilaxia), toxoplasmose (profilaxia), infeções por S. aureus (pele), Stenotrophomonas, Nocardia.
  - Proposto: Tratamento e prevenção da pneumonia por Pneumocystis jirovecii; profilaxia primária da toxoplasmose; nocardiose; melioidose. Quando os antibacterianos de 1.ª linha são inadequados: otite média aguda, exacerbações agudas de bronquite crónica, ITU aguda não complicada (cistite, pielonefrite), diarreia infeciosa, tratamento da toxoplasmose, granuloma inguinal (donovanose), brucelose. Forma IV: também listeriose e infeções por MRSA (osteomielite, artrite séptica, pele e tecidos moles). Stenotrophomonas: não consta do RCM; confirmar.
- `ea` (RCM 4.8): “Muy frecuentes: Hiperpotasemia / Muy raras: Elevación de transaminasas séricas, elevación de los niveles de bilirrubina, ictericia colestática, necrosis hepática”
  - Atual: Exantema, SSJ/NET, náuseas, hipercaliemia, hiponatremia, mielossupressão, hepatite; ↑ creatinina sem ↓ da filtração.
  - Proposto: Exantema, SSJ/NET, náuseas, hipercaliemia (muito frequente), hiponatremia, mielossupressão (neutropenia, trombocitopenia, agranulocitose), hepatite e necrose hepática (muito raras), nefrite intersticial, cristalúria, hipoglicemia, hemólise no défice de G6PD, rabdomiólise (doses altas); ↑ creatinina sem ↓ da filtração. Reações mais frequentes e graves em doentes com VIH/SIDA e idosos.
- `prec` (RCM 4.4): “Se aconseja realizar recuentos sanguíneos mensualmente cuando se administra Septrin durante periodos prolongados, o cuando se administra a pacientes con déficit de folato o a pacientes de edad avanzada / En pacientes con riesgo de hiperpotasemia e hiponatremia se recomienda una monitorización cuidadosa del potasio y sodio sérico.”
  - Atual: Hidratação. Ionograma e hemograma em tratamentos prolongados ou doses altas. Precaução no défice de G6PD.
  - Proposto: Ionograma e hemograma (mensal) em tratamentos prolongados, doses altas, défice de folato ou idosos; folinato de cálcio 5–10 mg/dia se alterações hematológicas. Reduzir a dose na IR. Hemólise no défice de G6PD. Monitorizar K+ e Na+ em risco de hiperpotassemia/hiponatremia (IR, idosos, hipoaldosteronismo, doses altas). Lesão hepática grave: cuidado (absorção/metabolismo alterados). Interfere com doseamentos de metotrexato (método competitivo) e ↓ aparente da ClCr (secreção tubular de creatinina). Hidratação: não consta do RCM; confirmar.
- `intx` (RCM 4.5): “Co-trimoxazol potencia la actividad anticoagulante de warfarina, a través de la inhibición estereoselectiva de su metabolismo. / La administración concomitante de dofetilida y trimetoprima está contraindicada (ver sección 4.3).”
  - Atual: (vazio)
  - Proposto: Dofetilida: contraindicado (↑ níveis, QT longo). Varfarina: ↑ INR. Fenitoína: ↑ semivida e níveis. Sulfonilureias: potenciação (vigiar glicemia). Metotrexato e outros antifolatos (pirimetamina >25 mg/semana): ↑ mielossupressão e anemia megaloblástica. Ciclosporina: agravamento reversível da função renal. Digoxina, procainamida, amantadina: ↑ níveis. Fármacos hipercaliemiantes (IECA, diuréticos poupadores de potássio): hipercaliemia. Diuréticos tiazídicos em idosos: trombocitopenia e hiponatremia. Tacrolimus, zidovudina, lamivudina, dapsona, rifampicina (IV): ↑ níveis.
- `pos` (RCM 4.2): “Adultos y niños mayores de 12 años: 160 mg de trimetoprima/800 mg de sulfametoxazol/12 horas / Adultos y niños:20 mg de trimetoprima y 100 mg de sulfametoxazol por kg de peso por día, en dos o más dosis divididas durante dos semanas. / Soltrim: El tratamiento se debe prolongar durante un período de tratamiento total de como mínimo 2 semanas, siendo el período recomendado de 21 días.”
  - Atual: 800/160 mg 12/12 h (cistite na mulher: 3 dias). / Pneumocistose: 15–20 mg/kg/dia de trimetoprim em 3–4 tomas, 21 dias. / Profilaxia da pneumocistose: 800/160 mg/dia ou 3 vezes/semana.
  - Proposto: Infeções (adultos e >12 anos): 800/160 mg 12/12 h; cistite e diarreia não complicadas: 3 dias. Forma IV, infeções graves: até 1600/320 mg 2–4×/dia. / Pneumocistose, tratamento: 15–20 mg/kg/dia de trimetoprim em 3–4 tomas, 21 dias (RCM oral: 20 mg/kg/dia em ≥2 tomas, 2 semanas; IV: mínimo 2 semanas, recomendados 21 dias). / Profilaxia da pneumocistose: 800/160 mg/dia, 3 vezes/semana em dias alternados, ou 2 vezes/dia 3 dias/semana. / Profilaxia primária da toxoplasmose: 400/80 mg/dia, 800/160 mg/dia ou 800/160 mg 3 vezes/semana. / Toxoplasmose, tratamento: 5 mg/kg de trimetoprim 12/12 h, 6 semanas. / Nocardiose: 10–15 mg/kg/dia de trimetoprim em ≥2 tomas, 3–6 meses. / Brucelose: 800/160 mg 12/12 h, 6 semanas. Donovanose: 800/160 mg 12/12 h, ≥3 semanas. / Melioidose: 8 mg/kg de trimetoprim 12/12 h (máx. 320 mg), 3–6 meses.
- `gr` (RCM 4.6): “co-trimoxazol debe evitarse en el embarazo, a menos que el beneficio potencial de la madre sea mayor que el riesgo potencial del feto, pudiéndose considerar un suplemento con dosis elevadas de folato / Soltrim: Soltrim está contraindicado en el embarazo (ver sección 4.3).”
  - Atual: Evitar no 1.º trimestre (antifolato) e no termo (kernicterus).
  - Proposto: Evitar (antagonista do folato: ↑ risco de aborto e malformações, sobretudo no 1.º trimestre; kernicterus no termo, pela competição do sulfametoxazol com a bilirrubina); usar só se o benefício superar o risco, considerando folato em dose elevada (até 4–5 mg/dia). Contraindicado na forma IV (Soltrim, ES).
- `al` (RCM 4.6): “Trimetoprima y sulfametoxazol se excretan en la leche materna. / Cuando los niños tienen, o están en riesgo particular de desarrollar hiperbilirrubinemia, son prematuros o tienen deficiencia de glucosa-6-fosfato deshidrogenasa (G-6-PD), debe evitarse la administración de co-trimoxazol en madres lactantes.”
  - Atual: (vazio)
  - Proposto: Excretados no leite; evitar se o lactente for prematuro, tiver ou estiver em risco de hiperbilirrubinemia ou tiver défice de G6PD. Contraindicado na forma IV (Soltrim, ES).

**Formato**

- `ir` (RCM 4.2): “> 30 Dosis estándar / 15-30 La mitad de la dosis estándar / < 15 No se recomienda / Si la concentración de sulfametoxazol total sobrepasa 150 microgramos/ml, debe interrumpirse el tratamiento hasta que el valor esté por debajo de 120 microgramos/ml.”
  - Atual: ClCr 15–30: metade da dose; <15: não recomendado.
  - Proposto: ClCr >30: dose habitual; 15–30: metade da dose; <15: não recomendado. Doseamento de sulfametoxazol total cada 2–3 dias (12 h após a dose): interromper se >150 µg/mL até <120 µg/mL. Forma IV: não administrar com creatinina sérica >2 mg/dL.

**A confirmar**

- `ih` (RCM 4.3/4.4): “Soltrim 4.3: Insuficiencia hepática grave. / Septrin 4.4: En el tratamiento de pacientes con lesión grave del parénquima hepático, se debe tener cuidado / As duas FT divergem (contraindicada na forma IV; só cuidado na oral): confirmar no RCM português qual das redações se aplica.”
  - Atual: Contraindicado na doença grave.
  - Proposto: sem alteração até confirmação.

**Conforme**

- pos: dose standard 800/160 mg 12/12 h, cistite 3 dias, profilaxia da pneumocistose (4.2).
- ir: ClCr 15–30 metade da dose; <15 não recomendado (4.2).
- ci: <6 semanas (4.3).
- prec: G6PD, ionograma, hemograma (4.4).
- int: varfarina, metotrexato, IECA/K-poupadores, sulfonilureia, fenitoína (4.5).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int` (4.5): dofetilida (contraindicada; tag `qt` não resolve), ciclosporina, digoxina, procainamida/amantadina, tacrolimus, pirimetamina, diuréticos tiazídicos em idosos, zidovudina/lamivudina, dapsona.

## Levofloxacina (`levofloxacina`)

- Fonte: Levofloxacino Normon 500 mg comprimidos recubiertos con película EFG, nreg 69697, FT de 06-11-2026, https://cima.aemps.es/cima/dochtml/ft/69697/FT_69697.html
- Tavanic não consta como comercializado; usado genérico comercializado. A forma IV (nreg 69386, FT de 03-04-2025) foi descarregada mas não comparada frase a frase; secção 4.8 só por amostragem.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Pielonefritis aguda e infecciones del tracto urinario complicadas (ver sección 4.4). / Prostatitis bacteriana crónica. / Ántrax por inhalación / En las infecciones abajo mencionadas, levofloxacino sólo se debe utilizar cuando no se considere apropiado el uso de otros antibacterianos recomendados de forma habitual”
  - Atual: Pneumonia da comunidade (quando não há alternativa), pielonefrite, prostatite, tuberculose multirresistente. Reservar para quando não há alternativa adequada.
  - Proposto: Pielonefrite aguda e ITU complicadas; prostatite bacteriana crónica; ântrax por inalação (profilaxia pós-exposição e tratamento). Só quando outros antibacterianos habituais são inadequados: sinusite bacteriana aguda, exacerbação aguda de DPOC (incl. bronquite), pneumonia da comunidade, infeções complicadas da pele e tecidos moles, cistite não complicada. Tuberculose multirresistente: não consta do RCM; confirmar. Reservar para quando não há alternativa adequada.
- `ci` (RCM 4.3): “En pacientes con hipersensibilidad a levofloxacino u otras quinolonas o a alguno de los excipientes incluidos en la sección 6.1. / En pacientes con epilepsia. / En pacientes con antecedentes de trastornos del tendón relacionados con la administración de fluoroquinolonas.”
  - Atual: Epilepsia; antecedentes de tendinopatia por quinolonas; gravidez e aleitamento; idade <18 anos.
  - Proposto: Hipersensibilidade à levofloxacina, a outras quinolonas ou aos excipientes; epilepsia; antecedentes de tendinopatia por fluoroquinolonas; crianças e adolescentes em crescimento (<18 anos); gravidez; aleitamento.
- `prec` (RCM 4.4): “Se debe evitar el uso de levofloxacino en pacientes que hayan experimentado con anterioridad reacciones adversas graves con el uso de medicamentos que contienen quinolonas o fluoroquinolonas / Ante el primer signo de tendinitis (p. ej., tumefacción dolorosa, inflamación), se debe interrumpir el tratamiento con levofloxacino”
  - Atual: Alertas de segurança das quinolonas: não usar em infeções ligeiras ou autolimitadas.
  - Proposto: Alertas de segurança das quinolonas: não usar em infeções ligeiras ou autolimitadas; evitar se reação grave prévia a quinolonas; reações incapacitantes e potencialmente irreversíveis (tendões, músculos, articulações, SNC). Suspender ao primeiro sinal de tendinite. Mioclonia (idosos, IR com dose não ajustada). C. difficile. Convulsões; psicose; hipo/hiperglicemia (diabéticos, idosos); fotossensibilização; QT longo (fatores de risco); G6PD (hemólise); SCAR; hipersensibilidade; INR com antagonistas da vitamina K. Ajustar a dose na IR. Evitar em MRSA.
- `intx` (RCM 4.5): “Sales de hierro, sales de zinc, antiácidos que contienen magnesio o aluminio, didanosina: La absorción de levofloxacino disminuye significativamente / Antagonistas de la vitamina K: Se han notificado incrementos en las pruebas de coagulación (PT/INR) y/o sangrado”
  - Atual: (vazio)
  - Proposto: Sais de ferro e zinco, antiácidos com magnésio/alumínio, didanosina: ↓ absorção (separar ≥2 h). Sucralfato: ↓ biodisponibilidade (dar sucralfato 2 h depois). Teofilina e AINE (fenbufeno): ↓ marcada do limiar convulsivo. Probenecida e cimetidina: ↓ depuração renal (precaução na IR). Antagonistas da vitamina K: ↑ INR e hemorragia. Ciclosporina: ↑ semivida em 33%. Fármacos que prolongam o QT (antiarrítmicos IA/III, tricíclicos, macrólidos, antipsicóticos): precaução.
- `pos` (RCM 4.2): “Neumonía adquirida en la comunidad | 500 mg una o dos veces al día | 7 - 14 días / Cistitis no complicadas | 250 mg una vez al día | 3 días / Prostatitis bacteriana crónica | 500 mg una vez al día | 28 días / Ántrax por inhalación | 500 mg una vez al día | 8 semanas”
  - Atual: 500 mg 24/24 h (pneumonia grave: 500 mg 12/12 h). / Pielonefrite: 500 mg/dia, 7–10 dias.
  - Proposto: Pielonefrite aguda: 500 mg 24/24 h, 7–10 dias. / ITU complicada: 500 mg 24/24 h, 7–14 dias. / Cistite não complicada: 250 mg 24/24 h, 3 dias. / Pneumonia da comunidade: 500 mg 24/24 h ou 12/12 h, 7–14 dias. / Sinusite aguda: 500 mg 24/24 h, 10–14 dias. Exacerbação de DPOC: 500 mg 24/24 h, 7–10 dias. / Pele e tecidos moles complicadas: 500 mg 24/24 h ou 12/12 h, 7–14 dias. / Prostatite crónica: 500 mg 24/24 h, 28 dias. / Ântrax por inalação: 500 mg 24/24 h, 8 semanas.
- `al` (RCM 4.6): “Levofloxacino está contraindicado en mujeres en periodo de lactancia.”
  - Atual: (vazio)
  - Proposto: Contraindicada (sem dados suficientes sobre a excreção no leite; risco de lesão da cartilagem articular em crescimento).

**Formato**

- `ir` (RCM 4.2): “Aclaramiento de creatinina 50 - 20 ml/min: dosis inicial 500 mg, después 250 mg/24 h; 19 - 10 ml/min: después 125 mg/24 h; <10 ml/min (incluyendo hemodiálisis y DPCA): después 125 mg/24 h / 1 No se precisan dosis adicionales tras hemodiálisis o diálisis peritoneal continua ambulatoria (DPCA)”
  - Atual: Esquema de 500 mg/dia: 1.ª dose de 500 mg; depois ClCr 20–50: 250 mg 24/24 h; 10–19: 125 mg 24/24 h; <10: 125 mg 24/24 h.
  - Proposto: ClCr 20–50: 250 mg 24/24 h; 10–19: 125 mg 24/24 h; <10: 125 mg 24/24 h (esquema de 500 mg/dia, com 1.ª dose de 500 mg; ClCr >50: sem ajuste). Esquema de 500 mg 12/12 h: 1.ª dose 500 mg; depois 250 mg 12/12 h (20–50), 125 mg 12/12 h (10–19), 125 mg 24/24 h (<10). Esquema de 250 mg/dia: 1.ª dose 250 mg; depois 125 mg 24/24 h (20–50) e 125 mg 48/48 h (<20). Sem dose adicional após hemodiálise ou DPCA.

**A confirmar**

- `ea` (RCM 4.8): “(sem citação: tabela 4.8 só consultada por amostragem)”
  - Atual: Náuseas, diarreia; tendinite e rotura de tendão, neuropatia, efeitos neuropsiquiátricos, aneurisma e disseção da aorta, QT longo, disglicemia, fotossensibilidade.
  - Proposto: sem alteração até confirmação.

**Conforme**

- ih: sem ajuste, levofloxacina não se metaboliza em quantidade importante no fígado (4.2).
- ped: contraindicada em crianças e adolescentes em crescimento (4.2/4.3).
- gr: “no debe utilizarse levofloxacino en mujeres embarazadas” (4.6): ficha “Contraindicada”.
- pos: 500 mg 24/24 h; pielonefrite 7–10 dias (4.2).
- ir: esquema de 500 mg/dia com 1.ª dose de 500 mg, 250/125/125 mg (4.2).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int` (4.5): ferro/zinco (a `catioes` cobre antiácidos), sucralfato, teofilina e AINE (convulsões), probenecida/cimetidina, ciclosporina.

## Moxifloxacina (`moxifloxacina`)

- Fonte: Moxifloxacino Normon 400 mg comprimidos recubiertos con película EFG, nreg 81027, FT de 09-12-2026, https://cima.aemps.es/cima/dochtml/ft/81027/FT_81027.html; secção 4.2 da forma IV: Moxifloxacino Kabi 400 mg/250 ml, nreg 78972, FT de 01-07-2025.
- Avelox não consta como comercializado; usado genérico comercializado. Secção 4.8 só por amostragem.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Sinusitis bacteriana aguda. / Exacerbación aguda de la enfermedad pulmonar obstructiva crónica (incluyendo bronquitis). / Neumonía adquirida en la comunidad, excepto casos graves. / Moxifloxacino no debe ser utilizado para iniciar el tratamiento de ningún tipo de infección de piel y tejidos blandos”
  - Atual: Pneumonia da comunidade e exacerbações quando outros antibióticos não são adequados; tuberculose (2.ª linha).
  - Proposto: Adultos ≥18 anos, só quando outros antibacterianos habituais são inadequados: sinusite bacteriana aguda; exacerbação aguda de DPOC (incl. bronquite); pneumonia da comunidade (exceto graves); doença inflamatória pélvica ligeira a moderada sem abcesso (em associação com outro antibacteriano); infeções complicadas da pele e tecidos moles (só para completar tratamento após moxifloxacina IV, não para iniciar). Tuberculose (2.ª linha): não consta do RCM; confirmar.
- `ci` (RCM 4.3): “Hipersensibilidad a moxifloxacino, otras quinolonas o a alguno de los excipientes incluidos en la sección 6.1. / Embarazo y lactancia (ver sección 4.6). / Pacientes menores de 18 años. / Pacientes con historia de trastornos en los tendones asociada al tratamiento con quinolonas. / Moxifloxacino no debe administrarse simultáneamente con otros medicamentos que prolonguen el intervalo QT (ver sección 4.5).”
  - Atual: QT longo, bradicardia, IC com FE reduzida, hipocaliemia; insuficiência hepática grave (Child-Pugh C) ou transaminases >5× LSN; gravidez; idade <18 anos.
  - Proposto: Hipersensibilidade à moxifloxacina, a outras quinolonas ou aos excipientes; gravidez e aleitamento; idade <18 anos; antecedentes de tendinopatia por quinolonas; QT longo congénito ou adquirido documentado; alterações eletrolíticas (hipocaliemia não corrigida); bradicardia clinicamente relevante; IC clinicamente relevante com FE reduzida; antecedentes de arritmias sintomáticas; uso simultâneo de outros fármacos que prolonguem o QT; insuficiência hepática grave (Child-Pugh C) ou transaminases >5× LSN.
- `pos` (RCM 4.2): “Un comprimido recubierto con película de 400 mg una vez al día. / No debe excederse la dosis (400 mg una vez al día) ni la duración del tratamiento recomendadas para cada indicación. / Exacerbación aguda de la enfermedad pulmonar obstructiva crónica (incluyendo bronquitis): 5-10 días. / Neumonía adquirida en la comunidad: 10 días. / Sinusitis bacteriana aguda: 7 días. / Enfermedad inflamatoria pélvica leve a moderada: 14 días.”
  - Atual: 400 mg 24/24 h.
  - Proposto: 400 mg 24/24 h, oral ou IV (perfusão de 60 min); não exceder a dose nem a duração. / Exacerbação de DPOC: 5–10 dias. Pneumonia da comunidade: 10 dias (IV+oral: 7–14 dias). Sinusite aguda: 7 dias. Doença inflamatória pélvica: 14 dias. Pele e tecidos moles complicadas (IV+oral): 7–21 dias.
- `al` (RCM 4.6): “la lactancia materna está contraindicada durante el tratamiento con moxifloxacino (ver sección 4.3)”
  - Atual: (vazio)
  - Proposto: Contraindicada (pequenas quantidades passam para o leite; risco de lesão da cartilagem articular em crescimento).

**A confirmar**

- `prec` (RCM 4.4): “(sem citação: secção 4.4 não lida em pormenor; confirmar hepatotoxicidade, SCAR, tendinite, C. difficile, disglicemia e QT)”
  - Atual: ECG se fatores de risco. Alertas de segurança das quinolonas.
  - Proposto: sem alteração até confirmação.
- `ea` (RCM 4.8): “(sem citação: tabela 4.8 só consultada por amostragem)”
  - Atual: Náuseas, diarreia, tonturas; QT longo; hepatotoxicidade; efeitos de classe das quinolonas.
  - Proposto: sem alteração até confirmação.

**Conforme**

- ir: “No se requiere ajuste de dosis en pacientes con insuficiencia renal de leve a grave” (4.2): ficha “Sem ajuste”.
- ih: “Los datos en pacientes con insuficiencia hepática son escasos (ver sección 4.3)”; contraindicada Child-Pugh C (4.3).
- ped: contraindicada <18 anos (4.2/4.3).
- gr: “moxifloxacino no debe utilizarse en mujeres embarazadas” (4.6).
- pos: 400 mg 24/24 h (4.2).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int` (4.5): não lida em pormenor. A tag `qt` cobre os fármacos que prolongam o QT.

## Clindamicina (`clindamicina`)

- Fonte: Dalacin 150 mg cápsulas duras (referência oral comercializada), nreg 49152, FT de 18-11-2026, https://cima.aemps.es/cima/dochtml/ft/49152/FT_49152.html; Clindamicina Normon 600 mg/4 ml solução injetável EFG (IV/IM), nreg 63669, FT de 06-06-2023, https://cima.aemps.es/cima/dochtml/ft/63669/FT_63669.html
- Oral: medicamento de referência. IV: genérico comercializado (Dalacin injetável não identificado). Secção 4.8 só por amostragem.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Neumonía adquirida en la comunidad causada por Staphylococcus aureus. / Neumonía por aspiración. / Faringoamigdalitis aguda causada por estreptococo del grupo A (S. pyogenes). / Infecciones odontógenas. / Osteomielitis. / Vaginosis bacteriana. / IV: Infecciones intraabdominales, tales como peritonitis y abscesos intraabdominales. / Sepsis”
  - Atual: Infeções da pele e tecidos moles, osteoarticulares, abcessos e aspiração, infeções ginecológicas; toxoplasmose (com pirimetamina); adjuvante no choque tóxico (↓ produção de toxinas).
  - Proposto: Infeções graves por microrganismos sensíveis. Oral (adultos): pneumonia da comunidade por S. aureus, pneumonia de aspiração, empiema, abcesso pulmonar, faringoamigdalite por S. pyogenes, infeções odontogénicas, infeções da pele e tecidos moles, osteomielite, vaginose bacteriana, doença inflamatória pélvica; sinusite aguda (crianças >1 mês). IV: infeções do trato respiratório inferior, pele e tecidos moles, intra-abdominais, osteoarticulares, sépsis, infeções do trato genital feminino (com antibiótico ativo contra Gram-negativos aeróbios). Pneumonia por Pneumocystis jirovecii (com primaquina) e encefalite toxoplásmica (com pirimetamina) em doentes com VIH. Adjuvante no choque tóxico (↓ produção de toxinas): não consta do RCM; confirmar. Não usar em infeções do SNC (fraca penetração no LCR).
- `ci` (RCM 4.3): “También está contraindicado en pacientes con antecedentes de colitis asociada a antibióticos (ver sección 4.4). / Este medicamento está contraindicado en pacientes con antecedentes de hipersensibilidad al principio activo, a lincomicina o a alguno de los excipientes”
  - Atual: Hipersensibilidade à clindamicina ou lincomicina.
  - Proposto: Hipersensibilidade à clindamicina, à lincomicina ou aos excipientes; antecedentes de colite associada a antibióticos (forma oral).
- `prec` (RCM 4.4): “Clindamicina debe ser administrada con precaución a pacientes con antecedentes de enfermedad gastrointestinal, especialmente diarrea, colitis ulcerosa, enteritis regional o colitis asociada a antibióticos / clindamicina no debe ser utilizada en el tratamiento de infecciones del Sistema Nervioso Central (por ejemplo, meningitis) dada su escasa penetración en el LCR.”
  - Atual: Suspender perante diarreia significativa.
  - Proposto: Suspender perante diarreia significativa (colite por C. difficile pode surgir semanas após o tratamento). Precaução em antecedentes gastrointestinais (colite ulcerosa, enterite regional); evitar na estase intestinal. Não usar em infeções do SNC. Evitar em recém-nascidos, sobretudo prematuros, salvo estrito critério médico. Função hepática e renal e hemograma periódicos em tratamentos prolongados e em crianças; vigiar a função renal se IR prévia ou nefrotóxicos. Superinfeção (leveduras). Verificar hipersensibilidade prévia.
- `intx` (RCM 4.5): “Se han notificado casos de incremento en los valores de las pruebas de coagulación (TP/INR) y/o sangrado, en pacientes que estaban siendo tratados concomitantemente con clindamicina y un antagonista de la vitamina K / La vacuna oral contra el tifus se inactive con la administración concomitante de agentes antibacterianos.”
  - Atual: (vazio)
  - Proposto: Antagonistas da vitamina K: ↑ TP/INR e/ou hemorragia; monitorizar. Bloqueadores neuromusculares (tubocurarina, pancurónio, suxametónio): potenciação do bloqueio. Vacina oral contra a febre tifoide: inativada; evitar clindamicina 3 dias antes e depois. Inibidores do CYP3A4/3A5: ↓ depuração da clindamicina.
- `pos` (RCM 4.2): “La dosis recomendada en adultos es de 600 a 1.800 mg al día divididos en 2, 3 o 4 dosis iguales en función de la gravedad / IV: En situaciones de riesgo vital se han administrado dosis de hasta 4,8 g/día por vía intravenosa, aunque la dosis máxima recomendada es de 2,7 g/día. / No se recomienda la administración de más de 600 mg en inyección única por esta vía”
  - Atual: Oral: 150–450 mg 6/6 h (frequentemente 300 mg 8/8 h). / IV: 600–900 mg 8/8 h.
  - Proposto: Oral: 600–1800 mg/dia em 2–4 tomas (150–450 mg 6/6 h; frequentemente 300 mg 8/8 h). Faringoamigdalite por S. pyogenes: 300 mg 2×/dia, 10 dias. / IV/IM: 1,2–1,8 g/dia (moderadas) ou 2,4–2,7 g/dia (graves) em 2–4 doses (600–900 mg 8/8 h); máximo recomendado 2,7 g/dia (até 4,8 g/dia em risco vital); IM: máx. 600 mg por injeção; perfusão IV, nunca em bólus. / Doença inflamatória pélvica: 900 mg IV 8/8 h, depois 450–600 mg oral 6/6 h (total 10–14 dias). / Pneumocistose (VIH): 300–450 mg oral 6/6 h com primaquina, 21 dias. Toxoplasmose cerebral (VIH): 600–1200 mg 6/6 h IV ou oral, depois 300–600 mg oral 6/6 h, com pirimetamina.
- `ir` (RCM 4.2): “En general no se requiere ajuste de dosis excepto en casos de deterioro grave de la función renal (ver sección 4.4). / En pacientes con insuficiencia renal no se precisa ajuste de dosis. (oral)”
  - Atual: Sem ajuste.
  - Proposto: Sem ajuste (forma oral). Forma IV: sem ajuste, exceto na disfunção renal muito grave com alterações metabólicas (pode ser necessário reduzir a dose).
- `ped` (RCM 4.2): “La dosis recomendada en niños mayores de 1 mes es de 8 a 25 mg/kg/día dividido en 3 o 4 dosis iguales. / IV: Para recién nacidos la dosis recomendada es de 15 a 20 mg/Kg/día, fraccionada en 3 ó 4 dosis iguales”
  - Atual: 8–25 mg/kg/dia em 3–4 tomas (IV 20–40 mg/kg/dia).
  - Proposto: Oral (>1 mês; só se engolirem cápsulas): 8–25 mg/kg/dia em 3–4 tomas. IV/IM: lactentes e crianças 20–40 mg/kg/dia em 3–4 doses; recém-nascidos 15–20 mg/kg/dia em 3–4 doses (prematuros de baixo peso: 15 mg/kg/dia). Dose pelo peso total, mesmo na obesidade.
- `gr` (RCM 4.6): “Por tanto, no debe utilizarse clindamicina durante el embarazo a menos que sea estrictamente necesario.”
  - Atual: Pode ser usada se necessária.
  - Proposto: Não usar, exceto se estritamente necessário (atravessa a placenta; sem aumento de anomalias congénitas com uso no 2.º e 3.º trimestres; sem estudos adequados no 1.º trimestre).
- `al` (RCM 4.6): “Si se requiere la administración oral o intravenosa de clindamicina en una madre en periodo de lactancia, no hay razón para discontinuar la lactancia, pero sería preferible el uso de otro medicamento.”
  - Atual: (vazio)
  - Proposto: Excretada no leite (<0,5–3,8 µg/mL); pode causar diarreia, sangue nas fezes ou exantema no lactente. Sem razão para interromper a amamentação, mas preferível outro fármaco; ponderar benefício-risco.

**A confirmar**

- `ea` (RCM 4.8): “(sem citação: tabela 4.8 só consultada por amostragem)”
  - Atual: Diarreia e colite por C. difficile (risco elevado), exantema, ↑ transaminases.
  - Proposto: sem alteração até confirmação.

**Conforme**

- ih: oral “no se precisa ajuste”; IV “excepto deterioro grave” (4.2): ficha “Precaução na doença grave”.
- pos: IV 600–900 mg 8/8 h dentro do máximo recomendado de 2,7 g/dia (4.2).
- ped: 8–25 mg/kg/dia oral; 20–40 mg/kg/dia IV (4.2).
- ci: lincomicina (4.3).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int` (4.5): antagonistas da vitamina K (↑ INR), vacina oral da febre tifoide, inibidores do CYP3A4.

## Linezolida (`linezolida`)

- Fonte: Zyvoxid 600 mg comprimidos recubiertos con película (referência comercializada), nreg 64109, FT de 23-11-2026, https://cima.aemps.es/cima/dochtml/ft/64109/FT_64109.html; a FT da solução para perfusão (Zyvoxid 2 mg/ml, nreg 64106, de 23-11-2026) partilha o texto de posologia (verificado em 4.2).
- Medicamento de referência. Secção 4.8 só por amostragem.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Zyvoxid está indicado para el tratamiento de la neumonía nosocomial y de la neumonía adquirida en la comunidad en adultos, cuando se tenga la certeza o se sospeche que estén causadas por bacterias grampositivas sensibles a linezolid. / El tratamiento con linezolid debe iniciarse únicamente en el ámbito hospitalario y tras la valoración por un médico especialista, como un microbiólogo o un especialista en enfermedades infecciosas.”
  - Atual: Pneumonia e infeções da pele por Gram-positivos resistentes (MRSA, VRE); tuberculose multirresistente.
  - Proposto: Adultos, por bactérias Gram-positivas sensíveis: pneumonia nosocomial; pneumonia da comunidade; infeções complicadas da pele e tecidos moles (só com confirmação microbiológica). Inativa contra Gram-negativos. Iniciar apenas em meio hospitalar e após avaliação por especialista (microbiologista ou infeciologista). MRSA e VRE; tuberculose multirresistente: não constam do RCM 4.1; confirmar.
- `ci` (RCM 4.3): “Linezolid no debe usarse en pacientes que estén tomando medicamentos que inhiban las monoamino oxidasas A o B (p.ej. fenelzina, isocarboxazida, selegilina, moclobemida) ni durante las dos semanas siguientes a la toma dicha medicación. / A menos que se disponga de los medios necesarios para realizar un estrecho control y monitorización de la tensión arterial, linezolid no se administrará a pacientes con las siguientes condiciones clínicas basales o que estén en tratamiento con los siguientes medicamentos”
  - Atual: Uso de IMAO nas 2 semanas anteriores.
  - Proposto: Hipersensibilidade à linezolida ou aos excipientes; IMAO A ou B (fenelzina, isocarboxazida, selegilina, moclobemida) ou nas 2 semanas seguintes. Salvo monitorização apertada da pressão arterial: hipertensão não controlada, feocromocitoma, síndrome carcinoide, tirotoxicose, doença bipolar, alterações psicoafetivas, estado confusional agudo; e uso de ISRS, antidepressivos tricíclicos, triptanos, simpaticomiméticos (incl. broncodilatadores adrenérgicos, pseudoefedrina, fenilpropanolamina), vasopressores (epinefrina, norepinefrina), dopaminérgicos (dopamina, dobutamina), petidina ou buspirona. Aleitamento: interromper antes e durante o tratamento.
- `prec` (RCM 4.4): “Se recomienda además, un hemograma completo semanal (incluyendo hemoglobina, plaquetas, recuento leucocitario absoluto y fórmula) a los pacientes que reciban linezolid, independientemente de su hemograma basal. / La duración máxima del tratamiento es de 28 días.”
  - Atual: Hemograma semanal. Evitar alimentos ricos em tiramina. Vigiar a acuidade visual em tratamentos longos.
  - Proposto: Hemograma completo semanal. Duração máxima 28 dias (mielossupressão, anemia, neuropatia periférica e ótica, acidose láctica mais frequentes além disso). Evitar alimentos e bebidas muito ricos em tiramina (queijo curado, extratos de levedura, bebidas fermentadas). Vigiar a acuidade visual e a visão das cores em tratamentos longos; risco de neuropatia acrescido com antimicobacterianos. Síndrome serotoninérgico com fármacos serotoninérgicos (ISRS, opioides). Hipoglicemia em diabéticos tratados com insulina/hipoglicemiantes; hiponatremia/SIADH (vigiar Na+ em idosos); rabdomiólise; convulsões; acidose láctica (náuseas/vómitos recorrentes, ↓ bicarbonato). Colite associada a antibióticos. Excesso de mortalidade em infeções vasculares relacionadas com cateter por Gram-positivos num ensaio.
- `intx` (RCM 4.5): “Linezolid es un inhibidor reversible no selectivo de la monoamino oxidasa (IMAO). / Linezolid aumentó el efecto hipertensivo producido por la pseudoefedrina y el hidrocloruro de fenilpropanolamina en voluntarios sanos normotensos.”
  - Atual: (vazio)
  - Proposto: IMAO: contraindicado (incl. nas 2 semanas seguintes). Simpaticomiméticos (pseudoefedrina, fenilpropanolamina), vasopressores, dopaminérgicos: ↑ pressão arterial. ISRS, tricíclicos, triptanos, petidina, buspirona, opioides, dextrometorfano: síndrome serotoninérgico (contraindicado salvo monitorização). Tiramina: evitar grandes quantidades. Rifampicina: ↓ Cmax e AUC da linezolida. Varfarina: ↓ ligeira do INR. Sem metabolismo pelo CYP450 e sem inibição das isoformas CYP clinicamente relevantes.
- `pos` (RCM 4.2): “Las dosis recomendadas son idénticas para la solución para perfusión, los comprimidos y el granulado para suspensión oral: Neumonía nosocomial | 600 mg 2 veces al día | 10-14 días consecutivos / La duración máxima del tratamiento es de 28 días.”
  - Atual: 600 mg 12/12 h oral ou IV.
  - Proposto: 600 mg 12/12 h, oral ou IV (biodisponibilidade oral ≈100%). Pneumonia nosocomial: 10–14 dias consecutivos; a duração para pneumonia da comunidade e infeções da pele consta de células fundidas na tabela do RCM e deve ser confirmada. Duração máxima 28 dias. Sem aumento de dose na bacteriemia. Hemodiálise: administrar após a diálise.
- `ped` (RCM 4.2): “No se ha establecido la seguridad y eficacia de linezolid en niños menores de 18 años. ... no se puede hacer una recomendación posológica.”
  - Atual: <12 anos: 10 mg/kg 8/8 h.
  - Proposto: <18 anos: segurança e eficácia não estabelecidas; o RCM não faz recomendação posológica. <12 anos: 10 mg/kg 8/8 h (não consta do RCM; uso fora de indicação; confirmar).
- `ih` (RCM 4.2): “No se requiere ajustar la dosis. Sin embargo, debido a que los datos clínicos son limitados, se recomienda utilizar linezolid en estos pacientes solamente si el beneficio esperado supera el riesgo teórico”
  - Atual: Precaução na doença grave.
  - Proposto: Sem ajuste; dados clínicos limitados: usar só se o benefício superar o risco teórico.
- `gr` (RCM 4.6): “Linezolid no debe utilizarse durante el embarazo, a menos que sea claramente necesario.”
  - Atual: Evitar.
  - Proposto: Evitar; usar só se claramente necessário (dados limitados; toxicidade reprodutiva em animais).
- `al` (RCM 4.6): “la lactancia debe interrumpirse antes y durante todo el tratamiento”
  - Atual: (vazio)
  - Proposto: Passa provavelmente para o leite (dados em animais): interromper a amamentação antes e durante o tratamento.

**Formato**

- `ir` (RCM 4.2): “Insuficiencia renal grave (es decir, CLCR < 30 ml/min): No se requiere un ajuste de dosis en estos pacientes. Ya que se desconoce la relevancia clínica que tiene la exposición de estos pacientes a concentraciones altas (hasta 10 veces) de los dos metabolitos principales de linezolid / linezolid se administrará después de la diálisis en los pacientes que reciban dicho tratamiento.”
  - Atual: Sem ajuste (metabolitos acumulam; vigiar).
  - Proposto: ClCr ≥30: sem ajuste; <30: sem ajuste, mas os dois metabolitos principais acumulam (até 10×; relevância clínica desconhecida): usar com especial precaução, só se o benefício superar o risco. Hemodiálise: administrar após a diálise (≈30% da dose removida em 3 h).

**A confirmar**

- `ea` (RCM 4.8): “(sem citação: tabela 4.8 só consultada por amostragem)”
  - Atual: Mielossupressão (sobretudo >14 dias), neuropatia periférica e ótica (>28 dias), acidose láctica, hipoglicemia, diarreia.
  - Proposto: sem alteração até confirmação.

**Conforme**

- ih: ver proposta (ficha “Precaução na doença grave”).
- pos: 600 mg 12/12 h oral ou IV (4.2).
- int: serotoninérgicos e simpaticomiméticos (4.3/4.5); tag `imao` coerente.
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int` (4.5): rifampicina (↓ níveis de linezolida), vasopressores/dopaminérgicos, petidina/buspirona/dextrometorfano (cobertos só se tiverem a tag `serotoninergico`).

## Vancomicina (`vancomicina`)

- Fonte: Vancomicina Normon 1000 mg pó para concentrado para solução para perfusão EFG (IV e oral), nreg 85651, FT de 26-02-2026, https://cima.aemps.es/cima/dochtml/ft/85651/FT_85651.html; cápsulas: Vangozyr 125 mg, nreg 90305, FT de 22-09-2026, https://cima.aemps.es/cima/dochtml/ft/90305/FT_90305.html (secções 4.1–4.3 lidas).
- Genérico comercializado com as formas IV e oral na mesma FT. Secção 4.8 só por amostragem.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “La vancomicina está indicada en todos los grupos de edad para el tratamiento de las siguientes infecciones: infecciones complicadas de la piel y los tejidos blandos (IPPBc). / infecciones en los huesos y las articulaciones. / neumonía adquirida en la comunidad (NAC). / neumonía intrahospitalaria (NAH), incluyendo la neumonía asociada a la ventilación mecánica (NAV). / endocarditis infecciosa. / La vancomicina también está indicada en todos los grupos de edad para la profilaxis antibacteriana perioperatoria en pacientes con alto riesgo de desarrollar endocarditis bacteriana”
  - Atual: Infeções graves por Gram-positivos (MRSA, endocardite, meningite, bacteriemia); oral na colite por C. difficile.
  - Proposto: IV (todas as idades): infeções complicadas da pele e tecidos moles, ossos e articulações, pneumonia da comunidade, pneumonia nosocomial (incl. associada ao ventilador), endocardite infeciosa; profilaxia perioperatória em doentes com alto risco de endocardite bacteriana. Oral: infeção por Clostridioides difficile (cápsulas ≥12 anos). Bacteriemia e meningite: não constam do RCM 4.1; confirmar.
- `ea` (RCM 4.8): “Las reacciones adversas más frecuentes son flebitis, reacciones pseudo-alérgicas y enrojecimiento de la parte superior del cuerpo (“síndrome del cuello rojo”) en relación con una perfusión intravenosa demasiado rápida.”
  - Atual: Nefrotoxicidade, ototoxicidade, reação à perfusão (rubor, prurido, hipotensão), neutropenia, flebite.
  - Proposto: Flebite, reações pseudoalérgicas e rubor da parte superior do corpo (síndrome do pescoço vermelho) com perfusão rápida; ↑ ALT/AST; nefrotoxicidade; ototoxicidade (perda transitória ou permanente da audição, vertigem, acufenos); hipotensão; neutropenia; hipersensibilidade e anafilaxia; síndrome de Kounis; reações cutâneas graves (DRESS, PEGA, SSJ, NET).
- `ci` (RCM 4.3): “Hipersensibilidad al principio activo o a alguno de los excipientes incluidos en la sección 6.1 (ver sección 4.4). / La vancomicina no debe administrarse por vía intramuscular, debido al riesgo de necrosis en el lugar de la administración.”
  - Atual: Hipersensibilidade à vancomicina.
  - Proposto: Hipersensibilidade à vancomicina ou aos excipientes (reatividade cruzada possível com teicoplanina). Não administrar por via IM (necrose no local).
- `prec` (RCM 4.4): “La vancomicina debe perfundirse lentamente en una solución diluida (2,5 a 5,0 mg/ml) a una velocidad no superior a 10 mg/min y durante un período no inferior a 60 minutos / Se debe evitar el uso de vancomicina en pacientes con pérdida de audición previa.”
  - Atual: Perfusão ≥60 min (≤10 mg/min). Doseamentos: AUC 400–600 mg·h/L (ou vale 10–20 mg/L). Oral não é absorvida.
  - Proposto: Perfusão ≥60 min (≤10 mg/min; 2,5–5 mg/mL); bólus rápido causa hipotensão e síndrome do pescoço vermelho. Doseamentos séricos para ajustar a dose; alvo AUC 400–600 mg·h/L (ou vale 10–20 mg/L) não consta do RCM; confirmar. Oral não é absorvida de forma relevante (exceto doença inflamatória intestinal/colite grave: monitorizar níveis). Evitar se perda auditiva prévia; vigiar função renal e audição, hemograma e leucócitos em tratamentos prolongados. Alterar locais de perfusão (tromboflebite). SCAR: suspender.
- `intx` (RCM 4.5): “El uso tópico o sistémico, secuencial o concurrente, de otros medicamentos potencialmente ototóxicos o nefrotóxicos, como anfotericina B, aminoglucósidos, bacitracina, polimixina B, colistina, cisplatino, viomicina, piperacilina/tazobactam, diuréticos del asa y los AINE puede aumentar la toxi”
  - Atual: (vazio)
  - Proposto: Anfotericina B, aminoglicosídeos, bacitracina, polimixina B, colistina, cisplatino, piperacilina/tazobactam, diuréticos de ansa, AINE: ↑ nefro e ototoxicidade. Anestésicos: ↑ reações da perfusão (eritema, rubor, anafilactoides); perfundir ≥60 min antes da indução. Oral: considerar suspender antimotilidade e IBP.
- `pos` (RCM 4.2): “La dosis recomendada es de 15 a 20 mg/kg de peso corporal cada 8 a 12 horas (no exceder 2 g por dosis). / Para el primer episodio de una infección no grave por Clostridioides difficile (ICD), la dosis recomendada de vancomicina es de 125 mg cada 6 horas durante 10 días. En caso de enfermedad grave o complicada esta dosis puede incrementarse a 500 mg cada 6 horas durante 10 días. La dosis máxima diaria no debe exceder los 2 g.”
  - Atual: IV: 15–20 mg/kg 8/8 a 12/12 h; doentes graves: dose de carga 25–30 mg/kg. Ajustar por doseamentos. / Oral (C. difficile): 125 mg 6/6 h, 10 dias.
  - Proposto: IV (≥12 anos): 15–20 mg/kg 8/8 a 12/12 h (máximo 2 g por dose); doentes graves: dose de carga 25–30 mg/kg. Ajustar por doseamentos. Duração: pele e tecidos moles 7–14 dias (necrosante 4–6 semanas); osso e articulações e endocardite 4–6 semanas; pneumonia 7–14 dias. Profilaxia perioperatória: 15 mg/kg antes da indução. / Oral (C. difficile): 125 mg 6/6 h, 10 dias; doença grave ou complicada: até 500 mg 6/6 h (máx. 2 g/dia). Recidivas múltiplas: 125 mg 6/6 h, 10 dias, seguida de redução gradual ou régime intermitente (125–500 mg/dia cada 2–3 dias, ≥3 semanas).
- `ped` (RCM 4.2): “Lactantes y niños de edades comprendidas entre un mes y menores de 12 años. La dosis recomendada es de 10 a 15 mg/kg de peso corporal cada 6 horas / Recién nacidos, lactantes y niños menores de 12 años (oral): La dosis recomendada de vancomicina es de 10 mg/kg por vía oral cada 6 horas durante 10 días.”
  - Atual: 15 mg/kg 6/6 h; ajustar por doseamentos.
  - Proposto: IV: 1 mês–<12 anos 10–15 mg/kg 6/6 h; ≥12 anos como adulto. Recém-nascidos 15 mg/kg a cada 24 h (idade pós-menstrual <29 sem), 12 h (29–35 sem) ou 8 h (>35 sem), com aconselhamento de especialista. Ajustar por doseamentos; na IR, ajustar pela TFG (Schwartz). Oral (C. difficile): 10 mg/kg 6/6 h, 10 dias (máx. 2 g/dia); as cápsulas só se usam a partir dos 12 anos.
- `gr` (RCM 4.6): “Puede ser necesario un aumento significativo de la dosis para conseguir concentraciones séricas terapéuticas en las mujeres embarazadas (ver sección 4.6). / Se han realizado estudios teratológicos con dosis 5 veces superior a la humana en ratas”
  - Atual: Usar se necessária, com doseamentos.
  - Proposto: Usar se necessária, com doseamentos (pode ser necessário aumentar significativamente a dose; sem evidência de dano fetal em animais).
- `al` (RCM 4.6): “La vancomicina hidrocloruro se excreta en la leche humana. Se deben tomar precauciones al administrar vancomicina a mujeres en período de lactancia.”
  - Atual: (vazio)
  - Proposto: Excretada no leite humano; precaução. É pouco provável que o lactente absorva quantidade significativa pelo trato gastrointestinal.

**Formato**

- `ir` (RCM 4.2): “La dosis inicial para pacientes adultos es generalmente de 15 a 20 mg/kg, que se puede administrar cada 24 horas si el aclaramiento de creatinina está entre 20 y 49 ml/min. / En pacientes con insuficiencia renal leve o moderada, la dosis inicial no debe reducirse. En pacientes con insuficiencia renal grave, es preferible prolongar el intervalo de administración en lugar de administrar dosis diarias inferiores.”
  - Atual: Ajustar o intervalo e a dose por doseamentos (ex.: ClCr 20–49: 24/24 h). Oral: sem ajuste.
  - Proposto: ClCr ≥50: dose inicial sem redução; 20–49: 15–20 mg/kg 24/24 h; <20 ou terapêutica de substituição renal: esquema segundo doseamentos séricos e função renal residual (preferir prolongar o intervalo a reduzir a dose diária). Doentes críticos: dose inicial 25–30 mg/kg sem redução. Pouco dialisável em hemodiálise intermitente; membranas de alto fluxo e CRRT requerem dose de reposição. Oral: sem ajuste, exceto se houver absorção substancial (doença inflamatória intestinal, colite pseudomembranosa).

**Conforme**

- ih: “No es necesario ajustar la dosis en pacientes con insuficiencia hepática” (4.2).
- pos: dose de carga 25–30 mg/kg e oral 125 mg 6/6 h × 10 dias (4.2).
- int: piperacilina-tazobactam, aminoglicosídeos, diuréticos de ansa, nefrotóxicos (4.5).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int` (4.5): anfotericina B, bacitracina, polimixina B/colistina, cisplatino, AINE (nefro/ototoxicidade), anestésicos (reações à perfusão).

## Teicoplanina (`teicoplanina`)

- Fonte: Targocid 400 mg pó e solvente para solução injetável e para perfusão (referência comercializada), nreg 58922, FT de 12-06-2025, https://cima.aemps.es/cima/dochtml/ft/58922/FT_58922.html
- Medicamento de referência. Secção 4.8 só por amostragem.

**Erro clínico**

- `prec` (RCM 4.2): “Para endocarditis u otras infecciones graves, los niveles mínimos de teicoplanina de 15-30 ml cuando se miden por HPLC, o 30-40 mg/l cuando se miden por el método de Inmunoensayo de Polarización Fluorescente (FPIA). / Infecciones de los huesos y articulaciones | 12 mg/kg ... | >20 mg/l”
  - Atual: Doseamento do vale (≥15–20 mg/L; ≥30 mg/L na endocardite e osteomielite).
  - Proposto: Doseamento do vale no estado estacionário após a dose de carga e semanal na manutenção. Alvos (FPIA): >15 mg/L na pele, pneumonia e ITU; >20 mg/L em osso e articulações; 30–40 mg/L (>30 mg/L na manutenção) na endocardite. Por HPLC: ≥10 mg/L na maioria das infeções e 15–30 mg/L na endocardite e infeções graves. Vigiar função renal e audição (nefro e ototoxicidade), sobretudo com doses de carga altas ou fármacos nefro/ototóxicos. Tratamento ≤4 meses. Não misturar com aminoglicosídeos na mesma seringa.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “infecciones complicadas de la piel y tejidos blandos, / infecciones de los huesos y articulaciones, / neumonía nosocomial, / neumonía adquirida en la comunidad, / infecciones complicadas del tracto urinario, / endocarditis infecciosa, / peritonitis asociada a diálisis peritoneal continua ambulatoria (DPCA), / bacteriemia / Targocid también está indicado como tratamiento alternativo oral para infecciones por Clostridum difficile asociadas con diarrea y colitis.”
  - Atual: Infeções por Gram-positivos (pele, osso, endocardite, bacteriemia); oral na colite por C. difficile.
  - Proposto: Adultos e crianças desde o nascimento, por via parentérica: infeções complicadas da pele e tecidos moles, ossos e articulações, pneumonia nosocomial e da comunidade, ITU complicadas, endocardite infeciosa, peritonite associada a DPCA, bacteriemia associada às indicações anteriores. Via oral: alternativa na colite/diarreia por C. difficile. Associar a outros antibacterianos quando apropriado.
- `intx` (RCM 4.5): “Teicoplanina debe utilizarse con cuidado conjuntamente o secuencialmente con otros medicamentos con potencial nefrotóxico y/o neurotóxico/ototóxico conocido. / Las soluciones de teicoplanina y aminoglucósidos son incompatibles y no se deben mezclar para la inyección”
  - Atual: (vazio)
  - Proposto: Aminoglicosídeos, colistina, anfotericina B, ciclosporina, cisplatino, furosemida, ácido etacrínico: usar com cuidado (↑ nefro e ototoxicidade). Aminoglicosídeos: incompatíveis na mesma solução injetável (compatíveis no líquido de diálise na peritonite por DPCA). Sem estudos específicos de interação.
- `pos` (RCM 4.2): “Infecciones complicadas de la piel y tejidos blandos / Neumonía / Infecciones complicadas del tracto urinario | 6 mg/kg peso corporal cada12 horas para 3 administraciones intravenosas o intramusculares / Infecciones de los huesos y articulaciones | 12 mg/kg de peso corporal cada12 horas para 3 a 5 administraciones intravenosas / Endocarditis infecciosa | 12 mg/kg ... para 3 a 5 administraciones”
  - Atual: Carga: 6–12 mg/kg IV 12/12 h, 3–5 doses; manutenção: 6–12 mg/kg 24/24 h.
  - Proposto: Pele e tecidos moles, pneumonia, ITU complicada: carga 6 mg/kg 12/12 h × 3 doses IV/IM; manutenção 6 mg/kg 24/24 h. / Osso e articulações: carga 12 mg/kg 12/12 h × 3–5 doses IV; manutenção 12 mg/kg 24/24 h. / Endocardite infeciosa: carga 12 mg/kg 12/12 h × 3–5 doses IV; manutenção 12 mg/kg 24/24 h. / C. difficile (via oral): 100–200 mg 2×/dia, 7–14 dias. / Dose pelo peso real. Endocardite: duração habitual ≥21 dias; não exceder 4 meses. IV em bólus de 3–5 min ou perfusão de 30 min; IM possível.
- `ped` (RCM 4.2): “Neonatos y lactantes de hasta 2 meses de edad: Dosis de carga: Una única dosis de 16 mg/kg ... Dosis de mantenimiento: Una sola dosis de 8 mg/kg / Niños (2 meses a 12 años): Dosis de carga: Una única dosis de 10 mg/kg de peso corporal, administrada por vía intravenosa cada 12 horas, repetida 3 veces. Dosis de mantenimiento: Una única dosis de 6-10 mg/kg”
  - Atual: Carga 10 mg/kg 12/12 h × 3; depois 6–10 mg/kg/dia.
  - Proposto: Neonatos e lactentes até 2 meses: carga 16 mg/kg IV no 1.º dia; manutenção 8 mg/kg IV 1×/dia (só perfusão). 2 meses–12 anos: carga 10 mg/kg 12/12 h × 3; manutenção 6–10 mg/kg/dia. >12 anos: como adultos.
- `gr` (RCM 4.6): “teicoplanina no se debe utilizar durante el embarazo excepto si fuese claramente necesario. No se puede excluir un riesgo potencial de daño en el oído interno o renal en el feto”
  - Atual: Usar se necessária.
  - Proposto: Não usar, exceto se claramente necessária (dados limitados; ↑ natimortalidade e mortalidade neonatal em ratos com doses altas; não se exclui lesão do ouvido interno ou renal no feto).
- `al` (RCM 4.6): “No se conoce si teicoplanina se excreta en la leche humana.”
  - Atual: (vazio)
  - Proposto: Desconhece-se se é excretada no leite humano; decidir entre manter/interromper a amamentação ou o tratamento, ponderando o benefício para a criança e para a mãe.

**Formato**

- `ir` (RCM 4.2): “En insuficiencia renal de leve a moderada (aclaramiento de creatinina 30-80 ml/min): la dosis de mantenimiento debe ser reducida a la mitad / En insuficiencia renal grave (aclaramiento de creatinina menos de 30 ml/min) y en pacientes hemodializados: la dosis debe ser un tercio de la dosis habitual”
  - Atual: A partir do 5.º dia: ClCr 30–80: metade da dose diária; <30: um terço da dose.
  - Proposto: Sem ajuste até ao 4.º dia; a partir do 5.º dia (ajustar o vale a ≥10 mg/L por HPLC ou ≥15 mg/L por FPIA): ClCr >80: sem ajuste; 30–80: metade da dose de manutenção (em dias alternados ou metade da dose diária); <30 e hemodiálise: um terço da dose (a dose unitária a cada 3 dias ou um terço da dose diária). A teicoplanina não é removida por hemodiálise. DPCA: carga IV de 6 mg/kg e 20 mg/L no líquido de diálise.

**A confirmar**

- `ea` (RCM 4.8): “(sem citação: tabela 4.8 só consultada por amostragem)”
  - Atual: Exantema, febre, ↑ transaminases e creatinina, trombocitopenia, ototoxicidade.
  - Proposto: sem alteração até confirmação.

**Conforme**

- ci: hipersensibilidade à teicoplanina ou excipientes (4.3).
- ih: sem referência no RCM, ficha “Sem ajuste”.
- ir: a partir do 4.º dia/5.º dia, 30–80 metade, <30 um terço (4.2); só falta ClCr >80 e hemodiálise.
- pos: carga 6–12 mg/kg 12/12 h; manutenção 24/24 h (4.2).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): A gravidade do par aminoglicosídeo/nefrotóxicos (1) parece baixa face ao aviso do RCM 4.5 (usar com cuidado). Em falta: ciclosporina, cisplatino, anfotericina B (cobertos só se tiverem a tag `nefrotoxico`).

## Isoniazida (`isoniazida`)

- Fonte: Cemidon B6 300 mg/50 mg comprimidos (isoniazida + piridoxina), nreg 63335, FT de 14-10-2026, https://cima.aemps.es/cima/dochtml/ft/63335/FT_63335.html; Cemidon 60 mg/ml solução injetável (isoniazida isolada), nreg 18697, FT de 07-08-2025, https://cima.aemps.es/cima/dochtml/ft/18697/FT_18697.html
- Em Espanha não há isoniazida oral isolada comercializada; a forma oral é associação com piridoxina (Cemidon B6). A FT injetável é a única de isoniazida isolada. Posologia, ci e restantes secções são idênticas nas duas. Secção 4.8 em tabela, lida de forma parcial.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Tratamiento curativo de la tuberculosis activa pulmonar o extrapulmonar. / Tratamiento de la primoinfección tuberculosa sintomática. / Excepcionalmente, tratamiento de infecciones por mycobacterias atípicas sensibles / Quimioprofilaxis: Primoinfección tuberculosa asintomática caracterizada por el viraje de la reacción cutánea tuberculínica. / ... Contacto con un tuberculoso bacilífero o infección tuberculosa latente”
  - Atual: Tuberculose (em associação); tratamento da infeção latente.
  - Proposto: Tratamento da tuberculose ativa pulmonar ou extrapulmonar (em associação) e da primoinfeção tuberculosa sintomática; excecionalmente, micobactérias atípicas sensíveis (em associação). Quimioprofilaxia: primoinfeção assintomática (viragem tuberculínica), infeção tuberculosa latente, contacto com doente bacilífero, pessoas em risco de reativação (crianças, imunossuprimidos, corticoides), antecedentes de tuberculose tratada na era pré-quimioterapia.
- `ea` (RCM 4.8): “Neuropatía periférica. Neuritis óptica. Convulsiones. / Lupus eritomatoso sistémico, síndrome tipo lupus. / Incremento de las enzimas hepáticas.”
  - Atual: Hepatotoxicidade, neuropatia periférica (prevenível com piridoxina), exantema, síndrome lúpico.
  - Proposto: Hepatotoxicidade (risco ↑ com a idade, sobretudo >35 anos; pode ser grave ou fatal), ↑ enzimas hepáticas, neuropatia periférica (prevenível com piridoxina), neurite ótica, convulsões, excitação neuropsíquica, exantema (NET, DRESS, SSJ, PEGA), síndrome lúpico, anemia hemolítica, agranulocitose, eosinofilia, hipoglicemia, pancreatite aguda, artralgias e mialgias.
- `ci` (RCM 4.3): “Hipersensibilidad conocida a los principios activos o a alguno de los excipientes incluidos en la sección 6.1. / Insuficiencia hepática grave”
  - Atual: Doença hepática aguda; hepatite prévia por isoniazida.
  - Proposto: Hipersensibilidade à isoniazida ou aos excipientes; insuficiência hepática grave. Doença hepática aguda; hepatite prévia por isoniazida: não constam do RCM 4.3; confirmar.
- `prec` (RCM 4.4): “Hepatotoxicidad: ... semanal el primer mes y después mensual los meses siguientes, de las transaminasas / Una elevación moderada (<3 veces la normalidad) de las transaminasas no necesita una interrupción del tratamiento. Si el aumento de los niveles es más importante, será necesario interrumpir el tratamiento inmediatamente.”
  - Atual: Associar piridoxina 25–50 mg/dia. Transaminases basais e em doentes de risco.
  - Proposto: Transaminases semanais no 1.º mês e depois mensais (risco maior nos 3 primeiros meses, com rifampicina e pirazinamida); elevação <3× LSN não obriga a interromper, acima disso interromper de imediato. Monitorização apertada em alcoolismo ativo. Exame neurológico regular (neuropatia periférica; atenção ao álcool). Convulsões possíveis (acetiladores lentos, predisposição). Associar piridoxina 25–50 mg/dia (não consta do RCM da forma injetável; a forma oral B6 já a contém; confirmar). Reações cutâneas graves (SSJ, NET, DRESS, PEGA): suspender e não reintroduzir. Injetável contém metabissulfito.
- `intx` (RCM 4.5): “Asociaciones desaconsejadas: Carbamazepina: aumento de las concentraciones plasmáticas de carbamazepina con signos de sobredosis. / Disulfiram: alteraciones del comportamiento y de la coordinación. / Rifampicina (y, por extrapolación, otros inductores enzimáticos): aumento de la hepatotoxicidad de la isoniazida”
  - Atual: (vazio)
  - Proposto: Desaconselhados: carbamazepina (↑ níveis, sobredosagem), dissulfiram (alterações do comportamento e coordenação), levodopa com piridoxina (perde efeito; não com carbidopa-levodopa). Antiácidos de alumínio: ↓ absorção (separar >2 h). Anestésicos halogenados: ↑ hepatotoxicidade (suspender antes de cirurgia programada). Anticoagulantes cumarínicos: ↑ níveis. Corticoides (prednisolona): ↓ níveis de isoniazida. Cetoconazol: ↓ níveis (espaçar ≥12 h). Fenitoína: ↑ níveis. Pirazinamida e rifampicina: ↑ hepatotoxicidade. Paracetamol: ↑ hepatotoxicidade (não consta do RCM; confirmar).
- `pos` (RCM 4.2): “5 mg/Kg (4-6 mg/Kg) diarios, hasta un máximo de 300 mg. / ó 10 mg/Kg tres veces por semana. / ó 15 mg/kg dos veces por semana. / Profilaxis: 300 mg al día, durante seis meses como mínimo.”
  - Atual: 5 mg/kg/dia (máximo 300 mg) em jejum. / Infeção latente: 300 mg/dia, 6–9 meses.
  - Proposto: Tuberculose (em associação), adultos e >45 kg: 5 mg/kg/dia (4–6), máximo 300 mg, em toma única diária, em jejum (30 min antes ou 2 h após as refeições); alternativas: 10 mg/kg 3×/semana ou 15 mg/kg 2×/semana. Esquema: 3 antituberculosos ≥2 meses, depois 2 fármacos 4 meses. / Quimioprofilaxia/infeção latente: 300 mg/dia, ≥6 meses (6–9 meses: o limite de 9 meses não consta do RCM; confirmar). / Forma injetável: IM ou IV lenta (3–5 min).
- `ir` (RCM 4.4): “Insuficiencia renal grave: reducir la dosis y adaptar la posología a partir de la isoniazidemia. / Se ajustará la dosis en caso de afección hepática crónica o insuficiencia renal grave.”
  - Atual: Sem ajuste.
  - Proposto: Insuficiência renal grave: reduzir a dose e adaptar a posologia pelos níveis séricos de isoniazida (RCM sem valores de ClCr). Sem ajuste nos restantes graus (não consta do RCM; confirmar).
- `ih` (RCM 4.2/4.3): “Se ajustará la dosis en caso de afección hepática crónica o insuficiencia renal grave. / Insuficiencia hepática grave (4.3)”
  - Atual: Evitar na doença ativa; vigiar.
  - Proposto: Contraindicada na insuficiência hepática grave; ajustar a dose na doença hepática crónica. Evitar na doença ativa; vigiar (não consta do RCM; confirmar).
- `ped` (RCM 4.2): “La dosis recomendada en niños con peso ≤ 45 kg es de 10 (7-15) mg/kg día. ... La dosis máxima diaria no debe superar los 300 mg. / La seguridad y eficacia de isoniazida en niños menores de tres meses de edad no ha sido establecida.”
  - Atual: 10 mg/kg/dia (máximo 300 mg).
  - Proposto: ≤45 kg: 10 mg/kg/dia (7–15), máximo 300 mg/dia (dose mais alta nas formas graves, ex. meningite tuberculosa). Profilaxia em <5 anos ou imunodeprimidos: 7–15 mg/kg/dia (máx. 300 mg), ≥6 meses. <3 meses: sem dados. Cemidon B6 comprimidos: dosagem fixa não permite acertos em crianças <5, <15 ou <30 kg (50/15, 150/25, 300/50 mg).
- `gr` (RCM 4.6): “No se debe administrar isoniazida en caso de embarazo excepto cuando los beneficios potenciales superen los posibles riesgos asociados con el tratamiento.”
  - Atual: Pode ser usada, com piridoxina.
  - Proposto: Atravessa a placenta; sem malformações aparentes; usar só se o benefício superar o risco. Piridoxina associada (não consta do RCM; confirmar).
- `al` (RCM 4.6): “Debido a que existe un riesgo potencial de falta de acetilación en el recién nacido y teniendo en cuenta la neurotoxicidad y la hepatotoxicidad de la isoniazida, Cemidon no está recomendado durante la lactancia.”
  - Atual: (vazio)
  - Proposto: Excretada no leite em concentrações semelhantes às plasmáticas (≈ metade da dose terapêutica do lactente); não recomendada durante a amamentação (risco de neurotoxicidade e hepatotoxicidade; imaturidade da acetilação).

**Conforme**

- pos: 5 mg/kg/dia, máximo 300 mg (4.2).
- ped: 10 mg/kg/dia, máximo 300 mg (4.2).
- int: carbamazepina e fenitoína (4.5).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int` (4.5): dissulfiram, levodopa+piridoxina, antiácidos de alumínio, anestésicos halogenados, cumarínicos, corticoides, cetoconazol, pirazinamida, rifampicina. O par com paracetamol (gravidade 1) não consta do RCM.

## Rifampicina (`rifampicina`)

- Fonte: Rifaldin 300 mg cápsulas (oral; Rimactan 300 mg, nreg 49034, também comercializado), nreg 46029, FT de 28-04-2026, https://cima.aemps.es/cima/dochtml/ft/46029/FT_46029.html; Rifaldin 600 mg pó e solvente para solução para perfusão (IV), nreg 56487, FT de 28-04-2026, https://cima.aemps.es/cima/dochtml/ft/56487/FT_56487.html
- Rifadin não consta como comercializado em Espanha; usada a rifampicina equivalente (Rifaldin). Secção 4.8 só por amostragem.

**Erro clínico**

- `ci` (RCM 4.3): “Pacientes con enfermedad hepática activa. / En combinación con: la asociación saquinavir/ritonavir o elvitegravir/cobicistat. / Atazanavir, darunavir, fosamprenavir, tipranavir, rilpivirina o dolutegravir/rilpivirina. / Nifedipino, nimodipino, nisoldipino o nitrendipino. / Voriconazol. / Administración concomitante con medicamentos fuertemente afectados por el potencial de la rifampicina para inducir enzimas metabolizadoras de fármacos y transportadores como: lurasidona, sofosbuvir, antirretrovirales: cabotegravir, fostemsavir y lenacapavir”
  - Atual: Icterícia; associação com saquinavir/ritonavir.
  - Proposto: Hipersensibilidade às rifamicinas ou aos excipientes; doença hepática ativa. Associação com: saquinavir/ritonavir, elvitegravir/cobicistat, atazanavir, darunavir, fosamprenavir, tipranavir, rilpivirina (e dolutegravir/rilpivirina), cabotegravir, fostemsavir, lenacapavir; nifedipina, nimodipina, nisoldipina, nitrendipina; voriconazol; glecaprevir/pibrentasvir, elbasvir/grazoprevir; artemeter/lumefantrina; lurasidona; sofosbuvir; BCG de cultura viva dessecada. Icterícia: não consta do RCM 4.3; confirmar.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Tuberculosis en todas sus formas (en asociación con otros agentes tuberculostáticos). / Brucelosis. / Erradicación de meningococos en portadores asintomáticos, no enfermos (no está indicado en el tratamiento de la infección meningocócica establecida). / Infecciones en las que se ha demostrado previamente la sensibilidad a rifaldin, y cuando no fuera oportuno administrar al paciente otros antibióticos o quimioterápicos”
  - Atual: Tuberculose (em associação), lepra, infeções estafilocócicas de próteses (em associação), profilaxia da meningite meningocócica.
  - Proposto: Tuberculose em todas as formas (em associação); brucelose; erradicação de meningococos em portadores assintomáticos (não na infeção meningocócica estabelecida); infeções por microrganismos de sensibilidade demonstrada quando não é oportuno usar outros antibióticos (alergia ou contraindicação). Lepra e infeções estafilocócicas de próteses (em associação): não constam do RCM; confirmar.
- `ea` (RCM 4.4/4.8): “La rifampicina puede causar coagulopatía dependiente de vitamina K y sangrado grave (ver sección 4.8). / Frecuentes: Elevación de la bilirrubina en sangre, elevación de la aspartato aminotransferasa, elevación de la alanina aminotransferasa.”
  - Atual: Coloração laranja da urina, lágrimas e lentes de contacto; hepatotoxicidade; síndrome gripal; trombocitopenia.
  - Proposto: Coloração laranja da urina, lágrimas e lentes de contacto; hepatotoxicidade (↑ transaminases e bilirrubina); síndrome gripal e pirexia; trombocitopenia com ou sem púrpura (sobretudo na terapêutica intermitente); náuseas, vómitos; cefaleia, tonturas; reação paradoxal; coagulopatia dependente de vitamina K com hemorragia grave; reações de hipersensibilidade (incl. renal após interrupção e reinício).
- `prec` (RCM 4.4): “A los pacientes adultos tratados con rifampicina deben realizárseles mediciones basales de los enzimas hepáticos, bilirrubina, creatinina sérica, recuento sanguíneo completo y recuento plaquetario antes de comenzar el tratamiento y al menos una vez al mes a lo largo del mismo. / La rifampicina sólo se administrará en casos de necesidad a pacientes con alteraciones de la función hepática o junto con otros medicamentos hepatotóxicos, con precaución y bajo estricta supervisión médica.”
  - Atual: Indutor potente do CYP3A4, CYP2C9 e P-gp: rever toda a medicação. Transaminases.
  - Proposto: Indutor potente do CYP3A4, CYP2C9 e P-gp (e de outras enzimas e transportadores): rever toda a medicação. Antes e ≥1×/mês: enzimas hepáticas, bilirrubina, creatinina, hemograma e plaquetas. Doença hepática ou fármacos hepatotóxicos: só se necessário e sob estrita vigilância. Coagulopatia dependente de vitamina K: monitorizar e considerar vitamina K. Terapêutica intermitente (<2–3 administrações/semana): risco de reação imunológica/anafilaxia. Hiperbilirrubinemia isolada nos primeiros dias. Reação de hipersensibilidade renal ao retomar após interrupção.
- `intx` (RCM 4.5): “La rifampicina está contraindicada con medicamentos fuertemente afectados por su potencial para inducir enzimas metabolizadoras de fármacos y transportadores como: lurasidona, sofosbuvir, antirretrovirales: cabotegravir, fostemsavir y lenacapavir. / La administración concomitante de rifampicina con halotano o isoniazida aumenta el potencial de hepatotoxicidad. Debe evitarse el uso concomitante de rifampicina y halotano.”
  - Atual: (vazio)
  - Proposto: Contraindicados: saquinavir/ritonavir, lurasidona, sofosbuvir, cabotegravir, fostemsavir, lenacapavir (ver ci). Não recomendados: etravirina, nevirapina, inibidores da protease; maraviroc (ajuste de dose). Halotano: evitar; isoniazida e paracetamol: ↑ hepatotoxicidade. Cefazolina e cefalosporinas com cadeia lateral N-metiltiotetrazol: evitar (coagulopatia). Contracetivos hormonais: ↓ eficácia (usar método não hormonal). Indução enzimática potente: ↓ exposição a muitos fármacos (anticoagulantes, corticoides, estatinas, levotiroxina, etc.; ver tabela do RCM).
- `pos` (RCM 4.2): “Tuberculosis: 10 mg/kg/día, sin superar los 600 mg/día, en una sola toma. Dosis diaria habitual: Pacientes de menos de 50 kg, 450 mg; pacientes de 50 kg o más, 600 mg. / Brucelosis: ... 600-900 mg/día, más doxiciclina ... 45 días. / Portadores de meningococos: 600 mg cada 12 horas durante 2 días consecutivos. / Otras infecciones no tuberculosas: 450-600 mg/día. En casos graves puede aumentarse a 900-1.200 mg/día, en 2 administraciones.”
  - Atual: 10 mg/kg/dia (máximo 600 mg) em jejum. / Profilaxia meningocócica: 600 mg 12/12 h, 2 dias.
  - Proposto: Tuberculose (em associação): 10 mg/kg/dia, máximo 600 mg, toma única em jejum (450 mg se <50 kg; 600 mg se ≥50 kg). / Brucelose: 600–900 mg/dia com doxiciclina 200 mg/dia, 45 dias. / Profilaxia meningocócica: 600 mg 12/12 h, 2 dias. / Outras infeções sensíveis: 450–600 mg/dia; graves até 900–1200 mg/dia em 2 tomas. / IV (600 mg): tuberculose 600 mg/dia; outras infeções 900–1200 mg/dia em 2 perfusões lentas (1–3 h); só perfusão IV, nunca IM ou SC.
- `ih` (RCM 4.3/4.2 (IV)): “Pacientes con enfermedad hepática activa. / (IV) En pacientes con función hepática disminuida, no se superará la dosis de 8 mg/kg peso/día.”
  - Atual: Precaução; evitar se icterícia.
  - Proposto: Contraindicada na doença hepática ativa. Função hepática diminuída: só se necessário, sob estrita vigilância; IV: não exceder 8 mg/kg/dia. Evitar se icterícia (não consta do RCM; confirmar).
- `ped` (RCM 4.2): “Niños ≥ 3 meses: Posología: 15 (10-20) mg/Kg ... La dosis máxima diaria no debe superar la dosis diaria recomendada para los adultos. Niños < 3 meses: No se dispone de datos suficientes”
  - Atual: 10–20 mg/kg/dia (máximo 600 mg).
  - Proposto: ≥3 meses: 15 (10–20) mg/kg/dia (máximo: dose do adulto, 600 mg); dose mais baixa na desnutrição grave, mais alta nas formas graves (ex. meningite tuberculosa). <3 meses: sem dados suficientes.
- `gr` (RCM 4.6): “Cuando se administra durante las últimas semanas de la gestación, la rifampicina puede provocar hemorragias post-parto en madre y post-natales en hijo, situaciones en la que está indicado el tratamiento con vitamina K. / se debe recomendar a las mujeres en edad fértil que utilicen métodos anticonceptivos no hormonales de alta eficacia ... durante el tratamiento con Rifaldin y durante 6 meses después de la última dosis.”
  - Atual: Pode ser usada; vitamina K ao recém-nascido.
  - Proposto: Usar só se o benefício justificar o risco (dados limitados; toxicidade reprodutiva em animais; atravessa a placenta). Nas últimas semanas: hemorragia pós-parto e neonatal; vitamina K. Mulheres em idade fértil: contraceção não hormonal de alta eficácia durante e 6 meses após o tratamento; homens: preservativo mais outro método durante e 3 meses após.
- `al` (RCM 4.6): “Aunque la rifampicina se excreta en pequeñas cantidades en la leche materna, no se han establecido efectos nocivos en los lactantes. Si es necesario tratar a la madre con este medicamento, se puede continuar con la lactancia materna.”
  - Atual: (vazio)
  - Proposto: Excretada em pequenas quantidades no leite; sem efeitos nocivos estabelecidos; pode manter-se a amamentação.

**Conforme**

- pos/ped: 10 mg/kg/dia (máx. 600 mg) e 600 mg 12/12 h × 2 dias na profilaxia meningocócica (4.2).
- prec: indutor enzimático potente (4.4/4.5).
- int: paracetamol, isoniazida (4.5) cobertos pelo texto da ficha apenas em parte.
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int`: voriconazol, nifedipina e outras dihidropiridinas, glecaprevir/pibrentasvir, artemeter/lumefantrina, lurasidona, sofosbuvir, BCG, cefazolina/halotano (4.3/4.5). As classes `anticoagulante`, `contracetivo`, `antiretroviral` não são alvos garantidos (ver tags).

## Pirazinamida (`pirazinamida`)

- Fonte: Pirazinamida Prodes 250 mg comprimidos, nreg 43418, FT de 12-12-2022, https://cima.aemps.es/cima/dochtml/ft/43418/FT_43418.html
- Único medicamento de pirazinamida isolada comercializado. Secção 4.8 lida parcialmente. A FT tem inconsistência interna na insuficiência hepática (4.2 vs 4.3).

**Erro clínico**

- `ci` (RCM 4.3): “Hipersensibilidad a la pirazinamida o a alguno de los excipientes incluidos en la sección 6.1. / Insuficiencia hepática. / Insuficiencia renal grave. / Pacientes con hiperuricemia. / Porfiria.”
  - Atual: Insuficiência hepática grave; gota aguda.
  - Proposto: Hipersensibilidade à pirazinamida ou aos excipientes; insuficiência hepática; insuficiência renal grave (ClCr <30 mL/min); hiperuricemia (inclui gota); porfiria. Gota aguda: não consta como tal do RCM; confirmar.
- `ir` (RCM 4.2/4.3): “Pirazinamida está contraindicado en pacientes con insuficiencia renal grave (aclaramiento de creatinina < 30 ml/min, ver sección 4.3). / Pirazinamida debe utilizarse con precaución en pacientes con insuficiencia renal moderada (aclaramiento de creatinina de 30-60 ml/min, ver sección 4.4). En estos pacientes, se recomienda la administración de 25 mg/kg/ día como dosis única diaria en administración 3 veces/semana.”
  - Atual: ClCr <30: 25–35 mg/kg 3 vezes/semana.
  - Proposto: ClCr >60: sem ajuste; 30–60: precaução, 25 mg/kg/dia 3 vezes/semana; <30: contraindicada. Esquema anterior da ficha (ClCr <30: 25–35 mg/kg 3 vezes/semana) não consta do RCM e contraria a contraindicação; confirmar.

**Desatualizado/incompleto**

- `ea` (RCM 4.8): “Frecuentes: hiperuricemia (frecuentemente asintomática), gota que requiere tratamiento / náuseas y vómitos, anorexia, dolor abdominal / aumentos moderados y transitorios del nivel sérico de aminotransferasas”
  - Atual: Hepatotoxicidade, hiperuricemia e gota, artralgias, náuseas.
  - Proposto: Frequentes: hepatotoxicidade (↑ transitório de transaminases; grave e dose-dependente, rara), hiperuricemia e gota, reações alérgicas, náuseas, vómitos, anorexia, dor abdominal. Raras: artralgias, exantema, prurido, fotossensibilidade, urticária, acne, trombocitopenia, anemia sideroblástica, alterações da coagulação.
- `prec` (RCM 4.4): “debe evaluarse la función hepática antes del inicio y durante el tratamiento con pirazinamida, especialmente en pacientes con antecedentes de enfermedad hepática. / El tratamiento con pirazinamida en pacientes con diabetes mellitus puede modificar los niveles de glucosa en sangre”
  - Atual: Transaminases e ácido úrico.
  - Proposto: Transaminases e ácido úrico antes e durante o tratamento (maior atenção se doença hepática prévia). Se hiperuricemia com artrite gotosa aguda, suspender. Diabetes: pode alterar a glicemia, vigilância estreita. Falsos positivos nos testes de cetonas na urina. Contém lactose.
- `intx` (RCM 4.5): “Isoniazida, etionamida y rifampicina: puede producirse un incremento de los efectos hepatotóxicos de la pirazinamida, especialmente en pacientes diabéticos. / Probenecid: puede producirse un aumento de los niveles séricos de ácido úrico y un empeoramiento de los síntomas de gota.”
  - Atual: (vazio)
  - Proposto: Isoniazida, etionamida e rifampicina: ↑ hepatotoxicidade (sobretudo em diabéticos); vigiar a função hepática. Probenecida: ↑ ácido úrico e agravamento da gota. Ciclosporina: ↓ concentrações. Zidovudina: ↓ concentrações de pirazinamida.
- `pos` (RCM 4.2): “Administración diaria: 25 mg/kg/día (20-30 mg/kg/día) como dosis única diaria. / Administración 3 veces/semana: 35 mg/kg/día (30-40 mg/kg/día) como dosis única diaria. / La dosis máxima diaria no debe superar los 2 g/día.”
  - Atual: 25 mg/kg/dia (≈1,5 g se <50 kg; 2 g se ≥50 kg).
  - Proposto: Diária: 25 mg/kg/dia (20–30), toma única; 3 vezes/semana: 35 mg/kg (30–40); máximo 2 g/dia. ≈1,5 g se <50 kg e 2 g se ≥50 kg: não consta do RCM; confirmar. Tomar ≥2–3 h antes das refeições.
- `ped` (RCM 4.2): “Niños ≥ 3 meses (administración diaria): 35 mg/kg/día (30-40 mg/kg/día) como dosis única diaria. Niños < 3 meses: no existen datos suficientes”
  - Atual: 30–40 mg/kg/dia.
  - Proposto: ≥3 meses: 35 mg/kg/dia (30–40), toma única diária; máximo: dose máxima do adulto (2 g/dia); dose mais alta nas formas graves (ex. meningite tuberculosa). <3 meses: sem dados suficientes.
- `gr` (RCM 4.6): “pirazinamida se puede administrar durante el embarazo si se estima que el beneficio potencial para la madre es mayor que el riesgo potencial para el feto.”
  - Atual: Pode ser usada.
  - Proposto: Dados limitados; usar caso a caso, se o benefício para a mãe superar o risco para o feto.
- `al` (RCM 4.6): “La pirazinamida se excreta en pequeñas cantidades en la leche materna. No se puede excluir el riesgo en lactantes”
  - Atual: (vazio)
  - Proposto: Excretada em pequenas quantidades no leite; risco para o lactente não excluído; avaliar caso a caso.

**A confirmar**

- `ih` (RCM 4.2 vs 4.3): “4.2: Pirazinamida se debe utilizar con precaución y bajo estricta supervisión médica en casos de deterioro de la función hepática (ver sección 4.4). Pirazinamida está contraindicada en pacientes con insuficiencia hepática (ver sección 4.3). / A secção 4.2 é internamente inconsistente (precaução vs contraindicação): confirmar no RCM português se a contraindicação cobre toda a insuficiência hepática ou só a grave.”
  - Atual: Contraindicada na doença grave.
  - Proposto: sem alteração até confirmação.

**Conforme**

- ind: tratamento inicial da tuberculose em combinação (4.1).
- pos: 25 mg/kg/dia (4.2).
- ped: 30–40 mg/kg/dia (4.2).
- int: alopurinol não consta do RCM (a ficha tem-no com gravidade 1); probenecida consta (ver lacunas).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int` (4.5): isoniazida, rifampicina, etionamida (hepatotoxicidade), probenecida, ciclosporina, zidovudina. O par com alopurinol não consta do RCM.

## Etambutol (`etambutol`)

- Fonte: Myambutol 400 mg comprimidos recubiertos (referência comercializada), nreg 44430, FT de 15-07-2024, https://cima.aemps.es/cima/dochtml/ft/44430/FT_44430.html
- Medicamento de referência.

**Desatualizado/incompleto**

- `ind` (RCM 4.1): “Tuberculosis pulmonar o extrapulmonar primaria y retratamiento / Tuberculosis latente. / Myambutol sólo deber ser usado en combinación con otros agentes antituberculosos sensibles.”
  - Atual: Tuberculose (em associação).
  - Proposto: Adultos e crianças ≥3 meses: tuberculose pulmonar ou extrapulmonar primária e retratamento; tuberculose latente. Sempre em associação com outros antituberculosos sensíveis.
- `ea` (RCM 4.8): “Poco frecuentes: neuritis óptica (disminución de la agudeza visual, pérdida de visión, escotoma, ceguera de colores, alteraciones visuales, defectos del campo visual, dolor ocular). / Raras: neuropatía periférica, entumecimiento, parestesias de las extremidades / Poco frecuentes: hiperuricemia”
  - Atual: Neurite ótica (↓ acuidade visual e da visão das cores), dependente da dose.
  - Proposto: Neurite ótica (↓ acuidade visual, escotoma, discromatopsia vermelho-verde, defeitos do campo visual), dependente da dose e da duração, em regra reversível se detetada cedo, raramente irreversível. Pouco frequente: hiperuricemia. Raras: neuropatia periférica, exantema, prurido, urticária, hepatite e icterícia (em associações). Muito raras: gota, trombocitopenia, leucopenia, hipersensibilidade, SSJ/NET, nefrite intersticial, DRESS (frequência desconhecida).
- `ci` (RCM 4.3): “Hipersensibilidad al principio activo o a alguno de los excipientes incluidos en la sección 6.1. / En pacientes con retinopatía diabética o neuritis óptica grave, a no ser que el médico determine que puede administrarse.”
  - Atual: Neurite ótica prévia; incapacidade de reportar alterações visuais.
  - Proposto: Hipersensibilidade ao etambutol ou aos excipientes; retinopatia diabética ou neurite ótica grave, a não ser que o médico decida que pode ser administrado. Incapacidade de reportar alterações visuais: não consta do RCM 4.3; confirmar.
- `prec` (RCM 4.4): “Se recomienda que los pacientes se sometan a una revisión oftalmológica completa antes de comenzar el tratamiento y periódicamente durante el mismo, especialmente si se utilizan dosis elevadas. / Los pacientes con hiperuricemia preexistente o síntomas de gota deben ser monitorizados durante el tratamiento”
  - Atual: Acuidade visual e visão das cores basais e mensais.
  - Proposto: Exame oftalmológico completo (acuidade, discriminação de cores, campo visual) antes e periodicamente, sobretudo com doses altas; em crianças pequenas, rotina oftalmológica. Controlar a função renal antes. Hiperuricemia (potenciada por isoniazida ou piridoxina) e gota: monitorizar. Convulsões prévias: controlo estrito. Hepatotoxicidade (casos isolados, incl. fatais): função hepática periódica. Reações cutâneas graves (SSJ, NET, DRESS). A ficha anterior indicava acuidade visual e visão das cores basais e mensais (a periodicidade mensal não consta do RCM; confirmar).
- `intx` (RCM 4.5): “Los antiácidos reducen la biodisponibilidad del etambutol. Para evitar esta interacción, etambutol se debe tomar al menos 1 hora antes que el antiácido. / El tratamiento concomitante con disulfiram puede aumentar el riesgo de toxicidad ocular.”
  - Atual: (vazio)
  - Proposto: Antiácidos: ↓ biodisponibilidade (tomar o etambutol ≥1 h antes; com hidróxido de alumínio, intervalo maior). Uricosúricos: ação alterada. Dissulfiram: ↑ risco de toxicidade ocular. BCG: pode reduzir a eficácia do tratamento intravesical ou da vacina. Etionamida: ↑ efeitos adversos (gastrointestinais, neurotoxicidade, hepatotoxicidade). Delamanid: ↑ etambutol.
- `pos` (RCM 4.2): “Se administrará en una dosis oral diaria única de 15 mg/kg/día (15-20 mg/kg/día) / Retratamiento: Durante los primeros 60 días de tratamiento, se administrará en una dosis oral diaria única de 25 mg/kg. Posteriormente se deberá reducir la dosis a 15 mg/kg/día”
  - Atual: 15–20 mg/kg/dia.
  - Proposto: Tratamento da tuberculose primária e latente: 15 mg/kg/dia (15–20), toma única diária, de manhã, de preferência antes da refeição. / Retratamento: 25 mg/kg/dia nos primeiros 60 dias, depois 15 mg/kg/dia.
- `ir` (RCM 4.2): “Se recomienda una dosis de 15 mg/kg tres veces a la semana en insuficiencia renal grave (aclaramiento de creatinina < 30 ml/minuto). / Los pacientes con función renal disminuida pueden necesitar una reducción de la dosis, en relación inversa a los niveles plasmáticos de etambutol.”
  - Atual: ClCr <30: 15–25 mg/kg 3 vezes/semana.
  - Proposto: ClCr ≥30: usar com precaução, ajustar se função renal diminuída (relação inversa com os níveis plasmáticos); <30: 15 mg/kg 3 vezes/semana. O intervalo de 15–25 mg/kg da ficha anterior não consta do RCM; confirmar.
- `ped` (RCM 4.2): “Niños ≥3 meses: La dosis habitual es de 20 mg/kg (15-25 mg/kg) al día. ... Tratamiento de tuberculosis latente: ... 15 mg/kg / Niños < 3 meses: No existen datos suficientes para establecer una recomendación en niños menores de tres meses.”
  - Atual: 15–25 mg/kg/dia.
  - Proposto: ≥3 meses: 20 mg/kg/dia (15–25), máximo: dose do adulto (dose mais alta nas formas graves, ex. meningite tuberculosa). Tuberculose latente: 15 mg/kg/dia. <3 meses: sem dados suficientes.
- `gr` (RCM 4.6): “Los datos clínicos limitados en embarazadas expuestas no sugieren aumento en la tasa de malformaciones fetales en humanos. Los estudios en animales han demostrado un potencial teratogénico”
  - Atual: Pode ser usado.
  - Proposto: Atravessa a placenta (≈30% dos níveis maternos); dados clínicos limitados sem aumento de malformações; potencial teratogénico em animais. Pode ser usado se necessário (benefício-risco).
- `al` (RCM 4.6): “Etambutol se excreta en la leche materna, pero no se han observado efectos adversos sobre los lactantes. Sin embargo, ... se recomienda interrumpir la lactancia durante el tratamiento con etambutol.”
  - Atual: (vazio)
  - Proposto: Excretado no leite sem efeitos adversos observados no lactente; por possível neurotoxicidade, o RCM recomenda interromper a amamentação durante o tratamento.

**Conforme**

- ih: “No es necesario ajustar la dosis de etambutol en pacientes con insuficiencia hepática” (4.2).
- pos: 15–20 mg/kg/dia (4.2).
- int: antiácidos (4.5).
- `rcm` e `fonte`: em falta; propostos no bloco JSON.
- Lacunas em `int` (só relato): Em falta em `int` (4.5): dissulfiram, uricosúricos, BCG, etionamida, delamanid.

## Resumo em números

- Fichas revistas: 14 (12 confrontadas com FT do CIMA; 2 com RCM da EMA). Nenhuma sem fonte consultada.
- Propostas no JSON: 165 (das quais 28 de `rcm`/`fonte`).
- Erro clínico: 7
- Desatualizado/incompleto: 116
- Formato: 33
- A confirmar: 9
- Fichas sem fonte oficial validada: 14 (todas continuam “não validadas por revisor clínico”; a FT espanhola exige confirmação no RCM português).
- Campos recomendados em falta ou vazios nas 14 fichas: `sub` em 14/14; `prec` em 1/14; `intx` em 14/14; `fonte` em 14/14; `rcm` em 14/14; `al` em 14/14; `tags` em 5/14.
- Lacunas em `int` assinaladas: ver cada ficha.

## Pontos para o RG decidir

- Cotrimoxazol: as FT oral (Septrin) e IV (Soltrim) divergem (gravidez, aleitamento, IR/IH grave contraindicadas só na IV). Decidir se a ficha cobre as duas vias com texto separado ou segue a mais restritiva.
- Isoniazida: em Espanha a única FT oral é a associação com piridoxina (Cemidon B6); a FT de isoniazida isolada é a injetável. Validar contra o RCM português da isoniazida oral.
- Linezolida, pediatria: o RCM não dá posologia <18 anos; manter ou não a dose de 10 mg/kg 8/8 h como uso fora de indicação.
- Pirazinamida: a FT é inconsistente sobre insuficiência hepática (4.2 precaução vs 4.3 contraindicação).
- Teicoplanina: valor-alvo do vale na osteomielite (ficha ≥30 mg/L; RCM >20 mg/L por FPIA).
- Conteúdo da ficha sem correspondência no RCM (mantido com “não consta do RCM; confirmar”): TB multirresistente (levofloxacina, linezolida), TB 2.ª linha (moxifloxacina), micobactérias (amicacina), choque tóxico (clindamicina), lepra e próteses (rifampicina), ESBL (ertapenem), MRSA/VRE (linezolida), bacteriemia/meningite (vancomicina), paracetamol (isoniazida), alopurinol (pirazinamida).

## Correções propostas (JSON)

```json
[
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções intra-abdominais, pneumonia da comunidade, pé diabético, infeções por enterobactérias ESBL. Sem atividade útil contra Pseudomonas, Acinetobacter e enterococos.",
    "proposto": "Quando é necessária terapêutica parentérica (adultos e crianças ≥3 meses): infeções intra-abdominais, pneumonia da comunidade, infeções ginecológicas agudas, infeções do pé diabético da pele e tecidos moles. Profilaxia da infeção do local cirúrgico após cirurgia colorretal eletiva (adultos). Infeções por enterobactérias ESBL; sem atividade útil contra Pseudomonas, Acinetobacter e enterococos (não consta do RCM; confirmar).",
    "rcm_secao": "4.1",
    "citacao": "Infeções intra-abdominais • Pneumonia adquirida na comunidade • Infeções ginecológicas agudas • Infeções do pé diabético na pele e tecidos moles / INVANZ está indicado em adultos para a profilaxia de infeção no local de intervenção cirúrgica após cirurgia colorectal eletiva",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Diarreia, flebite, cefaleias; convulsões.",
    "proposto": "Frequentes: diarreia, náuseas, vómitos, cefaleias, flebite/tromboflebite e complicações na veia perfundida, erupção cutânea, prurido, ↑ ALT/AST/fosfatase alcalina e ↑ plaquetas. Pouco frequentes: convulsões, tonturas, sonolência, candidíase, enterocolite pseudomembranosa. Desconhecido: anafilaxia, encefalopatia, alucinações, alteração do estado mental, DRESS, PEGA.",
    "rcm_secao": "4.8",
    "citacao": "diarreia (4,8 %), complicações na veia onde foi administrada a perfusão (4,5 %) e náusea (2,8 %)",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade a carbapenemes; anafilaxia a outros beta-lactâmicos.",
    "proposto": "Hipersensibilidade ao ertapenem ou aos excipientes; hipersensibilidade a qualquer outro carbapeneme; hipersensibilidade grave (ex. anafilaxia, reação cutânea grave) a outros beta-lactâmicos (penicilinas, cefalosporinas).",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidade grave (ex. reações anafiláticas, reação cutânea grave) a qualquer outro tipo de agentes antibacterianos beta-lactâmicos (ex. penicilinas ou cefalosporinas).",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "(vazio)",
    "proposto": "Evitar associação com valproato. Convulsões: mais frequentes em idosos, doença prévia do SNC e IR. Encefalopatia (mioclonia, convulsões, confusão), com maior risco na IR: considerar suspender. Reações de hipersensibilidade graves (pesquisar alergia a beta-lactâmicos). Colite associada a antibióticos; superinfeção. Cirurgias >4 h: possível exposição subótima. Experiência limitada em infeções graves, APACHE II ≥15 e osteomielite do pé diabético. Contém ≈137 mg de sódio por 1 g.",
    "rcm_secao": "4.4",
    "citacao": "Não é recomendada a utilização concomitante de ertapenem e ácido valpróico/valproato de sódio / As convulsões ocorreram mais frequentemente em doentes idosos e em doentes com doenças pré-existentes do sistema nervoso central (SNC) (por ex., lesões cerebrais ou história de crises convulsivas) e/ou função renal comprometida.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Ácido valproico/valproato: os carbapenemes reduzem os níveis séricos (por vezes abaixo do terapêutico), com risco de perda de controlo das convulsões; associação não recomendada, considerar alternativa antibacteriana ou anticonvulsivante. Interações por inibição da P-gp ou do CYP improváveis.",
    "rcm_secao": "4.5",
    "citacao": "a utilização de ertapenem e ácido valpróico/valproato de sódio não é recomendada, devendo ser consideradas alternativas terapêuticas antibacterianas ou anticonvulsivas",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "1 g IV ou IM 24/24 h.",
    "proposto": "Tratamento (adultos e adolescentes 13–17 anos): 1 g IV 24/24 h, em perfusão de 30 min; duração habitual 3–14 dias. Profilaxia cirúrgica colorretal (adultos): 1 g IV em dose única, terminada até 1 h antes da incisão. Via IM: não consta do RCM; confirmar.",
    "rcm_secao": "4.2",
    "citacao": "A dose de INVANZ é de 1 grama (g) administrado uma vez por dia por via intravenosa / INVANZ deve ser administrado por perfusão durante um período de 30 minutos.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr ≤30: 500 mg 24/24 h.",
    "proposto": "ClCr >30: sem ajuste; ≤30: não usar (dados insuficientes); hemodiálise: não usar (RCM). Esquema 500 mg 24/24 h para ClCr ≤30: não consta do RCM da UE; confirmar.",
    "rcm_secao": "4.2",
    "citacao": "Os dados existentes sobre segurança e eficácia do ertapenem em doentes com compromisso renal grave são inadequados para apoiar uma recomendação posológica. Consequentemente, o ertapenem não deve ser usado nestes doentes / Em doentes que tenham depuração da creatinina > 30 ml/min/1,73 m2, não é necessário qualquer ajustamento posológico.",
    "classe": "Erro clínico"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "3 meses–12 anos: 15 mg/kg 12/12 h (máximo 1 g/dia).",
    "proposto": "3 meses–12 anos: 15 mg/kg IV 12/12 h (máximo 1 g/dia). 13–17 anos: dose de adulto (1 g/dia). <3 meses: segurança e eficácia não estabelecidas. Sem dados em crianças com IR.",
    "rcm_secao": "4.2",
    "citacao": "Lactentes e crianças (3 meses a 12 anos de idade): A dose de INVANZ é de 15 mg/kg administrado duas vezes por dia (de modo a não exceder 1 g/dia) por via intravenosa / Adultos e adolescentes (13 a 17 anos de idade): A dose de INVANZ é de 1 grama (g) administrado uma vez por dia",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Usar se necessário.",
    "proposto": "Não usar, exceto se o benefício ultrapassar o risco para o feto (sem estudos controlados; estudos em animais sem efeitos nefastos).",
    "rcm_secao": "4.6",
    "citacao": "o ertapenem não deve ser usado durante a gravidez, exceto se o possível benefício ultrapassar o potencial risco para o feto",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretado no leite humano; não amamentar durante o tratamento.",
    "rcm_secao": "4.6",
    "citacao": "O ertapenem é excretado no leite humano. Devido à potencial ocorrência de efeitos adversos nos lactentes, as mães não deverão amamentar os seus recém-nascidos enquanto lhes estiver a ser administrado ertapenem.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://www.ema.europa.eu/pt/documents/product-information/invanz-epar-product-information_pt.pdf",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; RCM em português da EMA)",
    "classe": "Formato"
  },
  {
    "id": "ertapenem",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "RCM Invanz (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções complicadas da pele, bacteriemia e endocardite direita por S. aureus. Não usar na pneumonia (inativada pelo surfactante).",
    "proposto": "Infeções complicadas da pele e tecidos moles (ICPTM; adultos e crianças 1–17 anos). Endocardite infeciosa do lado direito por S. aureus (adultos). Bacteriemia por S. aureus (adultos: associada a endocardite direita ou a ICPTM; crianças: associada a ICPTM). Ativa apenas contra Gram-positivos: associar outro antibacteriano se houver suspeita de Gram-negativos ou anaeróbios. Não usar na pneumonia (ineficaz; inativada pelo surfactante: este mecanismo não consta do RCM, confirmar).",
    "rcm_secao": "4.1",
    "citacao": "Doentes adultos e pediátricos (1 a 17 anos de idade) com bacteriemia por Staphylococcus aureus (SAB). Em adultos, a utilização em bacteriemia deve estar associada com EID ou com ICPTM, enquanto que em doentes pediátricos, a utilização em bacteriemia deve estar associada com ICPTM. / Doentes adultos com endocardite infeciosa do lado direito do coração (EID) causada por Staphylococcus aureus.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "↑ CK, miopatia, rabdomiólise; pneumonia eosinofílica; neuropatia.",
    "proposto": "Frequentes: infeções fúngicas e urinárias, candidíase, anemia, cefaleia, tonturas, ansiedade, insónia, náuseas, vómitos, diarreia, dor abdominal, obstipação, erupção cutânea, prurido, ↑ CPK, testes hepáticos anormais, reações no local de perfusão, pirexia. Graves: hipersensibilidade/anafilaxia, miopatia e rabdomiólise, pneumonia eosinofílica, DRESS e outras reações cutâneas graves, nefrite tubulointersticial, neuropatia periférica, diarreia por C. difficile.",
    "rcm_secao": "4.8",
    "citacao": "Reações adversas notificadas menos frequentemente, mas mais graves, incluem reações de hipersensibilidade, pneumonia eosinofílica (surgindo ocasionalmente como pneumonia de organização), reação a fármaco com eosinofilia e sintomas sistémicos (DRESS), angiedema e rabdomiólise.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "CK semanal; suspender estatinas durante o tratamento.",
    "proposto": "CPK no início e pelo menos 1×/semana; a cada 2–3 dias nas 2 primeiras semanas se IR (ClCr <80) ou fármacos miopáticos; a cada 2 dias se sintomas musculares. Interromper se sintomas musculares inexplicados com CPK >5× LSN. Estatinas, fibratos e ciclosporina: interromper temporariamente, se possível; se a associação for inevitável, CPK mais de 1×/semana. Vigiar função renal (ClCr <80, nefrotóxicos). Obesidade (IMC >40): ↑ AUC em 42%, precaução, sem redução de dose. Reações cutâneas graves (DRESS, SSJ, NET): suspender e nunca reintroduzir. Pneumonia eosinofílica: suspender. Falso ↑ TP/INR com alguns reagentes.",
    "rcm_secao": "4.4/4.5",
    "citacao": "Cubicin não deve ser administrado a doentes que estão a tomar outros medicamentos associados a miopatia a não ser que se considere que o benefício para o doente supera o risco. / Recomenda-se que, durante o tratamento com Cubicin, sejam temporariamente interrompidos, se possível, outros medicamentos associados a miopatia a não ser que os benefícios da administração concomitante superem o risco.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Estatinas e outros fármacos associados a miopatia: ↑ CPK e rabdomiólise (ver precauções). AINE e inibidores da COX-2: ↑ níveis (↓ filtração renal) e efeito renal aditivo. Tobramicina: interação desconhecida com a dose aprovada, precaução. Varfarina: experiência limitada, monitorizar a anticoagulação nos primeiros dias. Sem metabolismo relevante pelo CYP450.",
    "rcm_secao": "4.5",
    "citacao": "a daptomicina é eliminada principalmente por filtração renal e, portanto, os níveis plasmáticos podem aumentar durante a coadministração com medicamentos que diminuem a filtração renal (ex., AINEs e inibidores da COX-2)",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "Pele: 4 mg/kg IV 24/24 h.\nBacteriemia/endocardite: 6 mg/kg 24/24 h (frequentemente 8–12 mg/kg).",
    "proposto": "ICPTM sem bacteriemia: 4 mg/kg IV 24/24 h, 7–14 dias.\nICPTM com bacteriemia por S. aureus: 6 mg/kg 24/24 h.\nEndocardite direita por S. aureus: 6 mg/kg 24/24 h.\nBacteriemia/endocardite: 8–12 mg/kg (não consta do RCM; confirmar).\nPerfusão de 30 min ou injeção IV de 2 min. Não administrar mais de 1×/dia.",
    "rcm_secao": "4.2",
    "citacao": "ICPTM não associada a SAB: Cubicin 4 mg/kg é administrado uma vez de 24 em 24 horas durante 7-14 dias ou até à resolução da infeção / EID causada por Staphylococcus aureus conhecida ou suspeita: Cubicin 6 mg/kg é administrado uma vez de 24 em 24 horas.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr <30: mesma dose de 48/48 h.",
    "proposto": "ClCr ≥30: dose habitual (4 ou 6 mg/kg 24/24 h); <30: mesma dose de 48/48 h, também em hemodiálise e DPCA (administrar após a diálise). ClCr <80: usar só se o benefício superar o risco; vigiar resposta, função renal e CPK.",
    "rcm_secao": "4.2",
    "citacao": "< 30 ml/min 4 mg/kg de 48 em 48 horas / Cubicin deve apenas ser utilizado em doentes adultos com qualquer grau de compromisso renal (CrCl < 80 ml/min) quando se considera que o benefício clínico se sobrepõe ao risco potencial.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Sem ajuste na doença ligeira a moderada.",
    "proposto": "Sem ajuste na doença ligeira a moderada (Child-Pugh A–B); sem dados na doença grave (Child-Pugh C): precaução.",
    "rcm_secao": "4.2",
    "citacao": "Não existem dados relativos a doentes com afeção hepática grave (Classe C de Child-Pugh). Portanto, devem tomar-se precauções",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "1–17 anos: 5–12 mg/kg/dia conforme idade.",
    "proposto": "1–17 anos, perfusão IV 24/24 h. ICPTM sem bacteriemia: 12–17 anos 5 mg/kg; 7–11 anos 7 mg/kg; 2–6 anos 9 mg/kg; 1–<2 anos 10 mg/kg. ICPTM com bacteriemia por S. aureus: 12–17 anos 7 mg/kg; 7–11 anos 9 mg/kg; 1–6 anos 12 mg/kg. Perfusão de 30 min (7–17 anos) ou 60 min (1–6 anos). <1 ano: não usar. Posologia na IR pediátrica não estabelecida.",
    "rcm_secao": "4.2",
    "citacao": "Doentes pediátricos com menos de um ano de idade não devem receber Cubicin devido ao risco de potenciais efeitos nos sistemas muscular, neuromuscular e/ou nervoso",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Usar se necessária.",
    "proposto": "Não usar, exceto se claramente necessário (sem dados clínicos; estudos em animais sem efeitos nefastos).",
    "rcm_secao": "4.6",
    "citacao": "Cubicin não deve ser utilizado durante a gravidez a menos que tal seja claramente necessário, isto é, apenas se o benefício esperado superar o possível risco.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excreção no leite em baixa concentração (um caso descrito); o RCM recomenda descontinuar a amamentação durante o tratamento.",
    "rcm_secao": "4.6",
    "citacao": "enquanto não se obtiver mais experiência, a amamentação deve ser descontinuada quando Cubicin é administrado a mulheres a amamentar",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://www.ema.europa.eu/pt/documents/product-information/cubicin-epar-product-information_pt.pdf",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; RCM em português da EMA)",
    "classe": "Formato"
  },
  {
    "id": "daptomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "RCM Cubicin (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções graves por Gram-negativos resistentes à gentamicina; micobactérias.",
    "proposto": "Tratamento de curta duração de infeções graves por microrganismos sensíveis: sépsis (incl. neonatal), infeções respiratórias graves, do SNC (incl. meningite), intra-abdominais (incl. peritonite), da pele, ossos, tecidos moles e articulações, em queimados, pós-cirúrgicas, urinárias complicadas e recidivantes. Gram-negativos resistentes à gentamicina; micobactérias (não constam do RCM; confirmar).",
    "rcm_secao": "4.1",
    "citacao": "Está indicado en el tratamiento de corta duración de infecciones graves, causadas por microorganismos sensibles / Infecciones de la piel, huesos, tejidos blandos y articulaciones. / Infecciones en quemados.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Nefrotoxicidade, ototoxicidade, bloqueio neuromuscular.",
    "proposto": "Muito frequentes: nefrotoxicidade (↑ creatinina, albuminúria, cilindrúria, azotemia, oligúria), ototoxicidade (perda de audição, geralmente irreversível, por vezes sem sintomas durante o tratamento), neurotoxicidade/bloqueio neuromuscular (paralisia muscular aguda, apneia, formigueiro, espasmos, convulsões), pirexia. Pouco frequentes: cefaleia, tremor, náuseas, vómitos, exantema, artralgia, parestesia. Raras: anemia, eosinofilia, hipotensão, hipomagnesemia.",
    "rcm_secao": "4.8",
    "citacao": "Nefrotoxicidad*, aumento de creatinina sérica, albuminuria, presencia en la orina de cilindros, leucocitos o eritrocitos, azotemia y oliguria / Pérdida de audición antes de que la pérdida de audición clínica pueda detectarse mediante pruebas audiométricas",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Miastenia gravis.",
    "proposto": "Hipersensibilidade à amicacina ou aos excipientes (inclui metabissulfito); pode contraindicar-se se houver hipersensibilidade ou reação grave prévia a aminoglicosídeos (reatividade cruzada). Miastenia gravis: o RCM trata-a como precaução (4.4), não como contraindicação; confirmar.",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad a amikacina o a alguno de los excipientes incluidos en la sección 6.1. / Se puede contraindicar su uso en pacientes con historial de hipersensibilidad o reacciones graves a aminoglucósidos",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Dose única diária com doseamentos séricos; peso ajustado no obeso.",
    "proposto": "Dose única diária com doseamentos séricos (evitar pico >35 µg/mL e vale >10 µg/mL); peso ajustado no obeso (não consta do RCM; confirmar). Hidratação; função renal antes e diariamente; audiometrias seriadas se possível; segurança além de 14 dias não estabelecida. Evitar outros aminoglicosídeos e diuréticos potentes (furosemida, ácido etacrínico). Precaução em miastenia gravis e parkinson, e em anomalias vestibulares/cocleares. Mutações do ADN mitocondrial (A1555G): ↑ risco de ototoxicidade; considerar alternativas. Prematuros e neonatos: precaução. Contém metabissulfito.",
    "rcm_secao": "4.4",
    "citacao": "Los pacientes deben ser bien hidratados durante el tratamiento y la función renal debe controlarse antes de comenzar el tratamiento y diariamente durante el mismo, en especial en pacientes de edad avanzada. / No se ha establecido la seguridad en tratamientos prolongados más allá de 14 días.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Beta-lactâmicos (penicilinas, cefalosporinas): inativação mútua in vitro, relevante sobretudo na IR grave; não misturar. Diuréticos de ansa: ↑ ototoxicidade. Bloqueadores neuromusculares e anestésicos gerais: ↑ bloqueio neuromuscular. Anfotericina B, cefalosporinas (cefalotina), clindamicina (gentamicina), cisplatino: ↑ nefrotoxicidade. Polimixinas/colistina: ↑ bloqueio neuromuscular (apneia). Indometacina: ↓ depuração renal. Ácido clodrónico: hipocalcemia e hipomagnesemia.",
    "rcm_secao": "4.5",
    "citacao": "Bloqueantes neuromusculares (pancuronio, tubocurarina): hay estudios en los que se ha registrado potenciación de la acción del bloqueante neuromuscular, con casos de parálisis respiratoria / Diuréticos del asa(ácido etacrínico, furosemida) hay estudios con otros aminoglucósidos (estreptomicina, gentamicina, kanamicina) en los que se ha registrado potenciación de la ototoxicidad",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "15–20 mg/kg IV 24/24 h.",
    "proposto": "15 mg/kg/dia IM ou IV (perfusão lenta de 30–60 min; nunca em bólus) em 2–3 doses iguais (7,5 mg/kg 12/12 h ou 5 mg/kg 8/8 h); máximo 1,5 g/dia em doentes de grande massa corporal. Dose única diária de 15 mg/kg possível se ClCr ≥50 mL/min (bacteriemia, sépsis, infeções respiratórias, ITU complicadas, intra-abdominais, neutropenia febril). 20 mg/kg/dia no adulto: não consta do RCM; confirmar. Doseamentos séricos sempre que possível.",
    "rcm_secao": "4.2",
    "citacao": "La dosis intramuscular o intravenosa (perfusión intravenosa lenta), recomendada para adultos, es de 15 mg/kg/día, dividida en 2 ó 3 dosis iguales administradas a intervalos equivalentes, es decir, 7,5 mg/kg cada 12 h ó 5 mg/kg cada 8 h. El tratamiento en pacientes de gran masa corporal no debe sobrepasar 1,5 gramos/día. / En pacientes con función renal normal reflejada por un aclaramiento de creatinina ? 50 ml/min, se les puede administrar una dosis única diaria intravenosa (perfusión intravenosa lenta) de 15 mg/kg/día",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr ≥60: 24/24 h; 40–59: 36/36 h; 20–39: 48/48 h (com doseamentos).",
    "proposto": "ClCr ≥50: dose única diária possível; <50: não usar dose única diária; dose de carga de 7,5 mg/kg e manutenção 12/12 h proporcional à ClCr (dose de manutenção = ClCr observada ÷ ClCr normal × dose de carga) ou 7,5 mg/kg com intervalo (h) = creatinina sérica (mg/dL) × 9. Com doseamentos séricos. Esquema anterior da ficha (24/24 h se ≥60; 36/36 h se 40–59; 48/48 h se 20–39) não consta do RCM; confirmar.",
    "rcm_secao": "4.2",
    "citacao": "En pacientes con insuficiencia renal demostrada por un aclaramiento de creatinina < 50 ml/min, no se recomienda la administración de la dosis total diaria en una sóla administración, porque los pacientes quedarían expuestos a altas concentraciones séricas. / el intervalo de dosificación para una dosis normal ... puede ser calculada multiplicando el valor de la creatinina sérica del paciente por 9",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "15–20 mg/kg/dia em dose única.",
    "proposto": "<12 anos: 15 mg/kg/dia IM ou IV lenta, em 1 toma, 7,5 mg/kg 12/12 h ou 5 mg/kg 8/8 h. Dose única de 20 mg/kg/dia IV se ≥4 semanas (bacteriemia, sépsis, infeções respiratórias, ITU complicadas, intra-abdominais, neutropenia febril). Prematuros: 7,5 mg/kg 12/12 h. Recém-nascidos: carga de 10 mg/kg, depois 7,5 mg/kg 12/12 h. >2 semanas: 7,5 mg/kg 12/12 h ou 5 mg/kg 8/8 h.",
    "rcm_secao": "Población pediátrica 4.2",
    "citacao": "La dosis intramuscular o intravenosa (perfusión intravenosa lenta) recomendada en niños es de 15 mg/kg/día, que se pueden administrar: 15 mg/kg, una vez al día; 7,5 mg/kg, dos veces al día; o 5 mg/kg, tres veces al día. / En recién nacidos debe administrarse como dosis de carga 10 mg/kg para seguir con 7,5 mg/kg cada 12 h.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Evitar.",
    "proposto": "Evitar (os aminoglicosídeos atravessam a placenta; risco de lesão fetal, incl. surdez); usar só se o benefício superar o risco, com rigoroso controlo clínico.",
    "rcm_secao": "4.6",
    "citacao": "A pesar de que su uso no es recomendable en mujeres embarazadas, el beneficio terapéutico a alcanzar puede ser eventualmente superior al riesgo potencial teratógeno",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Sem dados sobre excreção no leite; em regra, suspender a amamentação durante o tratamento.",
    "rcm_secao": "4.6",
    "citacao": "No se tienen datos sobre la excreción por la leche materna. Como regla general se recomienda que las mujeres en tratamiento con amikacina suspendan la lactancia",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Sem ajuste.",
    "proposto": "Sem ajuste.",
    "rcm_secao": "4.2",
    "citacao": "(sem citação: o RCM não refere função hepática)",
    "classe": "A confirmar"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/57012/FT_57012.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "amicacina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Amikacina Normon 500 mg/2 ml solución inyectable y para perfusión (AEMPS/CIMA, Espanha, nreg 57012), de 05-06-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "ITU, pneumocistose (tratamento e profilaxia), toxoplasmose (profilaxia), infeções por S. aureus (pele), Stenotrophomonas, Nocardia.",
    "proposto": "Tratamento e prevenção da pneumonia por Pneumocystis jirovecii; profilaxia primária da toxoplasmose; nocardiose; melioidose. Quando os antibacterianos de 1.ª linha são inadequados: otite média aguda, exacerbações agudas de bronquite crónica, ITU aguda não complicada (cistite, pielonefrite), diarreia infeciosa, tratamento da toxoplasmose, granuloma inguinal (donovanose), brucelose. Forma IV: também listeriose e infeções por MRSA (osteomielite, artrite séptica, pele e tecidos moles). Stenotrophomonas: não consta do RCM; confirmar.",
    "rcm_secao": "4.1",
    "citacao": "Tratamiento y prevención de la neumonía producida por Pneumocystis jiroveci (P. carinii). / Profilaxis primaria de la Toxoplasmosis. / Nocardiosis. / Melioidosis. / Soltrim: Listeriosis / Tratamiento de infecciones por cepas de Staphylococcus aureus resistentes a meticilina (MRSA) como osteomielitis y artritis séptica o infecciones de la piel y de los tejidos blandos.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Exantema, SSJ/NET, náuseas, hipercaliemia, hiponatremia, mielossupressão, hepatite; ↑ creatinina sem ↓ da filtração.",
    "proposto": "Exantema, SSJ/NET, náuseas, hipercaliemia (muito frequente), hiponatremia, mielossupressão (neutropenia, trombocitopenia, agranulocitose), hepatite e necrose hepática (muito raras), nefrite intersticial, cristalúria, hipoglicemia, hemólise no défice de G6PD, rabdomiólise (doses altas); ↑ creatinina sem ↓ da filtração. Reações mais frequentes e graves em doentes com VIH/SIDA e idosos.",
    "rcm_secao": "4.8",
    "citacao": "Muy frecuentes: Hiperpotasemia / Muy raras: Elevación de transaminasas séricas, elevación de los niveles de bilirrubina, ictericia colestática, necrosis hepática",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade a sulfonamidas; insuficiência hepática grave; discrasias sanguíneas; idade <6 semanas.",
    "proposto": "Hipersensibilidade a sulfonamidas, trimetoprim, cotrimoxazol ou excipientes; idade <6 semanas (prematuros e recém-nascidos de termo); porfiria aguda; associação com dofetilida (arritmias, QT longo, torsade de pointes). Forma IV (Soltrim): também anemia megaloblástica por défice de folato, insuficiência renal grave, insuficiência hepática grave, gravidez e aleitamento. Discrasias sanguíneas: não consta do RCM; confirmar.",
    "rcm_secao": "4.3",
    "citacao": "No se debe administrar en combinación con dofetilida (ver sección 4.5). / Niños prematuros y niños a término menores de 6 semanas. / Pacientes con sospecha o diagnóstico confirmado de porfiria aguda.",
    "classe": "Erro clínico"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Hidratação. Ionograma e hemograma em tratamentos prolongados ou doses altas. Precaução no défice de G6PD.",
    "proposto": "Ionograma e hemograma (mensal) em tratamentos prolongados, doses altas, défice de folato ou idosos; folinato de cálcio 5–10 mg/dia se alterações hematológicas. Reduzir a dose na IR. Hemólise no défice de G6PD. Monitorizar K+ e Na+ em risco de hiperpotassemia/hiponatremia (IR, idosos, hipoaldosteronismo, doses altas). Lesão hepática grave: cuidado (absorção/metabolismo alterados). Interfere com doseamentos de metotrexato (método competitivo) e ↓ aparente da ClCr (secreção tubular de creatinina). Hidratação: não consta do RCM; confirmar.",
    "rcm_secao": "4.4",
    "citacao": "Se aconseja realizar recuentos sanguíneos mensualmente cuando se administra Septrin durante periodos prolongados, o cuando se administra a pacientes con déficit de folato o a pacientes de edad avanzada / En pacientes con riesgo de hiperpotasemia e hiponatremia se recomienda una monitorización cuidadosa del potasio y sodio sérico.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Dofetilida: contraindicado (↑ níveis, QT longo). Varfarina: ↑ INR. Fenitoína: ↑ semivida e níveis. Sulfonilureias: potenciação (vigiar glicemia). Metotrexato e outros antifolatos (pirimetamina >25 mg/semana): ↑ mielossupressão e anemia megaloblástica. Ciclosporina: agravamento reversível da função renal. Digoxina, procainamida, amantadina: ↑ níveis. Fármacos hipercaliemiantes (IECA, diuréticos poupadores de potássio): hipercaliemia. Diuréticos tiazídicos em idosos: trombocitopenia e hiponatremia. Tacrolimus, zidovudina, lamivudina, dapsona, rifampicina (IV): ↑ níveis.",
    "rcm_secao": "4.5",
    "citacao": "Co-trimoxazol potencia la actividad anticoagulante de warfarina, a través de la inhibición estereoselectiva de su metabolismo. / La administración concomitante de dofetilida y trimetoprima está contraindicada (ver sección 4.3).",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "800/160 mg 12/12 h (cistite na mulher: 3 dias).\nPneumocistose: 15–20 mg/kg/dia de trimetoprim em 3–4 tomas, 21 dias.\nProfilaxia da pneumocistose: 800/160 mg/dia ou 3 vezes/semana.",
    "proposto": "Infeções (adultos e >12 anos): 800/160 mg 12/12 h; cistite e diarreia não complicadas: 3 dias. Forma IV, infeções graves: até 1600/320 mg 2–4×/dia.\nPneumocistose, tratamento: 15–20 mg/kg/dia de trimetoprim em 3–4 tomas, 21 dias (RCM oral: 20 mg/kg/dia em ≥2 tomas, 2 semanas; IV: mínimo 2 semanas, recomendados 21 dias).\nProfilaxia da pneumocistose: 800/160 mg/dia, 3 vezes/semana em dias alternados, ou 2 vezes/dia 3 dias/semana.\nProfilaxia primária da toxoplasmose: 400/80 mg/dia, 800/160 mg/dia ou 800/160 mg 3 vezes/semana.\nToxoplasmose, tratamento: 5 mg/kg de trimetoprim 12/12 h, 6 semanas.\nNocardiose: 10–15 mg/kg/dia de trimetoprim em ≥2 tomas, 3–6 meses.\nBrucelose: 800/160 mg 12/12 h, 6 semanas. Donovanose: 800/160 mg 12/12 h, ≥3 semanas.\nMelioidose: 8 mg/kg de trimetoprim 12/12 h (máx. 320 mg), 3–6 meses.",
    "rcm_secao": "4.2",
    "citacao": "Adultos y niños mayores de 12 años: 160 mg de trimetoprima/800 mg de sulfametoxazol/12 horas / Adultos y niños:20 mg de trimetoprima y 100 mg de sulfametoxazol por kg de peso por día, en dos o más dosis divididas durante dos semanas. / Soltrim: El tratamiento se debe prolongar durante un período de tratamiento total de como mínimo 2 semanas, siendo el período recomendado de 21 días.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr 15–30: metade da dose; <15: não recomendado.",
    "proposto": "ClCr >30: dose habitual; 15–30: metade da dose; <15: não recomendado. Doseamento de sulfametoxazol total cada 2–3 dias (12 h após a dose): interromper se >150 µg/mL até <120 µg/mL. Forma IV: não administrar com creatinina sérica >2 mg/dL.",
    "rcm_secao": "4.2",
    "citacao": "> 30 Dosis estándar / 15-30 La mitad de la dosis estándar / < 15 No se recomienda / Si la concentración de sulfametoxazol total sobrepasa 150 microgramos/ml, debe interrumpirse el tratamiento hasta que el valor esté por debajo de 120 microgramos/ml.",
    "classe": "Formato"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Contraindicado na doença grave.",
    "proposto": "Contraindicado na doença grave.",
    "rcm_secao": "4.3/4.4",
    "citacao": "Soltrim 4.3: Insuficiencia hepática grave. / Septrin 4.4: En el tratamiento de pacientes con lesión grave del parénquima hepático, se debe tener cuidado / As duas FT divergem (contraindicada na forma IV; só cuidado na oral): confirmar no RCM português qual das redações se aplica.",
    "classe": "A confirmar"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "≥6 semanas: 6/30 mg/kg (trimetoprim/sulfametoxazol) 12/12 h.",
    "proposto": "Dose total ≈6 mg/kg/dia de trimetoprim e 30 mg/kg/dia de sulfametoxazol, em 2 tomas (≈3/15 mg/kg 12/12 h). Por idade (trimetoprim/sulfametoxazol, 12/12 h): 6 semanas–5 meses 20/100 mg; 6 meses–5 anos 40/200 mg; 6–12 anos 80/400 mg. Pneumocistose: 20 mg/kg/dia de trimetoprim em ≥2 tomas (oral) ou 15–20 mg/kg/dia em 3–4 doses (IV, ≥2 meses). Profilaxia: 150 mg/m²/dia de trimetoprim em 2 tomas (máx. 320/1600 mg/dia). IV (2 meses–12 anos): 3,2/16 mg/kg 12/12 h. <6 semanas: contraindicado.",
    "rcm_secao": "4.2",
    "citacao": "Lactantes y niños menores de 12 años (las dosis se aproximan a 6 mg de trimetoprima/ 30 mg de sulfametoxazol/kg/24 horas): 6 semanas a 5 meses: 20 mg de trimetoprima/ 100 mg de sulfametoxazol/ 12 horas",
    "classe": "Erro clínico"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Evitar no 1.º trimestre (antifolato) e no termo (kernicterus).",
    "proposto": "Evitar (antagonista do folato: ↑ risco de aborto e malformações, sobretudo no 1.º trimestre; kernicterus no termo, pela competição do sulfametoxazol com a bilirrubina); usar só se o benefício superar o risco, considerando folato em dose elevada (até 4–5 mg/dia). Contraindicado na forma IV (Soltrim, ES).",
    "rcm_secao": "4.6",
    "citacao": "co-trimoxazol debe evitarse en el embarazo, a menos que el beneficio potencial de la madre sea mayor que el riesgo potencial del feto, pudiéndose considerar un suplemento con dosis elevadas de folato / Soltrim: Soltrim está contraindicado en el embarazo (ver sección 4.3).",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretados no leite; evitar se o lactente for prematuro, tiver ou estiver em risco de hiperbilirrubinemia ou tiver défice de G6PD. Contraindicado na forma IV (Soltrim, ES).",
    "rcm_secao": "4.6",
    "citacao": "Trimetoprima y sulfametoxazol se excretan en la leche materna. / Cuando los niños tienen, o están en riesgo particular de desarrollar hiperbilirrubinemia, son prematuros o tienen deficiencia de glucosa-6-fosfato deshidrogenasa (G-6-PD), debe evitarse la administración de co-trimoxazol en madres lactantes.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/58501/FT_58501.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "cotrimoxazol",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Fichas técnicas Septrin Forte 160 mg/800 mg comprimidos (AEMPS/CIMA, Espanha, nreg 58501), de 20-07-2026, e Soltrim 160 mg/800 mg pó e solução para solução injetável (nreg 54920), de 20-02-2026, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "levofloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Pneumonia da comunidade (quando não há alternativa), pielonefrite, prostatite, tuberculose multirresistente. Reservar para quando não há alternativa adequada.",
    "proposto": "Pielonefrite aguda e ITU complicadas; prostatite bacteriana crónica; ântrax por inalação (profilaxia pós-exposição e tratamento). Só quando outros antibacterianos habituais são inadequados: sinusite bacteriana aguda, exacerbação aguda de DPOC (incl. bronquite), pneumonia da comunidade, infeções complicadas da pele e tecidos moles, cistite não complicada. Tuberculose multirresistente: não consta do RCM; confirmar. Reservar para quando não há alternativa adequada.",
    "rcm_secao": "4.1",
    "citacao": "Pielonefritis aguda e infecciones del tracto urinario complicadas (ver sección 4.4). / Prostatitis bacteriana crónica. / Ántrax por inhalación / En las infecciones abajo mencionadas, levofloxacino sólo se debe utilizar cuando no se considere apropiado el uso de otros antibacterianos recomendados de forma habitual",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "levofloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Epilepsia; antecedentes de tendinopatia por quinolonas; gravidez e aleitamento; idade <18 anos.",
    "proposto": "Hipersensibilidade à levofloxacina, a outras quinolonas ou aos excipientes; epilepsia; antecedentes de tendinopatia por fluoroquinolonas; crianças e adolescentes em crescimento (<18 anos); gravidez; aleitamento.",
    "rcm_secao": "4.3",
    "citacao": "En pacientes con hipersensibilidad a levofloxacino u otras quinolonas o a alguno de los excipientes incluidos en la sección 6.1. / En pacientes con epilepsia. / En pacientes con antecedentes de trastornos del tendón relacionados con la administración de fluoroquinolonas.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "levofloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Alertas de segurança das quinolonas: não usar em infeções ligeiras ou autolimitadas.",
    "proposto": "Alertas de segurança das quinolonas: não usar em infeções ligeiras ou autolimitadas; evitar se reação grave prévia a quinolonas; reações incapacitantes e potencialmente irreversíveis (tendões, músculos, articulações, SNC). Suspender ao primeiro sinal de tendinite. Mioclonia (idosos, IR com dose não ajustada). C. difficile. Convulsões; psicose; hipo/hiperglicemia (diabéticos, idosos); fotossensibilização; QT longo (fatores de risco); G6PD (hemólise); SCAR; hipersensibilidade; INR com antagonistas da vitamina K. Ajustar a dose na IR. Evitar em MRSA.",
    "rcm_secao": "4.4",
    "citacao": "Se debe evitar el uso de levofloxacino en pacientes que hayan experimentado con anterioridad reacciones adversas graves con el uso de medicamentos que contienen quinolonas o fluoroquinolonas / Ante el primer signo de tendinitis (p. ej., tumefacción dolorosa, inflamación), se debe interrumpir el tratamiento con levofloxacino",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "levofloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Sais de ferro e zinco, antiácidos com magnésio/alumínio, didanosina: ↓ absorção (separar ≥2 h). Sucralfato: ↓ biodisponibilidade (dar sucralfato 2 h depois). Teofilina e AINE (fenbufeno): ↓ marcada do limiar convulsivo. Probenecida e cimetidina: ↓ depuração renal (precaução na IR). Antagonistas da vitamina K: ↑ INR e hemorragia. Ciclosporina: ↑ semivida em 33%. Fármacos que prolongam o QT (antiarrítmicos IA/III, tricíclicos, macrólidos, antipsicóticos): precaução.",
    "rcm_secao": "4.5",
    "citacao": "Sales de hierro, sales de zinc, antiácidos que contienen magnesio o aluminio, didanosina: La absorción de levofloxacino disminuye significativamente / Antagonistas de la vitamina K: Se han notificado incrementos en las pruebas de coagulación (PT/INR) y/o sangrado",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "levofloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "500 mg 24/24 h (pneumonia grave: 500 mg 12/12 h).\nPielonefrite: 500 mg/dia, 7–10 dias.",
    "proposto": "Pielonefrite aguda: 500 mg 24/24 h, 7–10 dias.\nITU complicada: 500 mg 24/24 h, 7–14 dias.\nCistite não complicada: 250 mg 24/24 h, 3 dias.\nPneumonia da comunidade: 500 mg 24/24 h ou 12/12 h, 7–14 dias.\nSinusite aguda: 500 mg 24/24 h, 10–14 dias. Exacerbação de DPOC: 500 mg 24/24 h, 7–10 dias.\nPele e tecidos moles complicadas: 500 mg 24/24 h ou 12/12 h, 7–14 dias.\nProstatite crónica: 500 mg 24/24 h, 28 dias.\nÂntrax por inalação: 500 mg 24/24 h, 8 semanas.",
    "rcm_secao": "4.2",
    "citacao": "Neumonía adquirida en la comunidad | 500 mg una o dos veces al día | 7 - 14 días / Cistitis no complicadas | 250 mg una vez al día | 3 días / Prostatitis bacteriana crónica | 500 mg una vez al día | 28 días / Ántrax por inhalación | 500 mg una vez al día | 8 semanas",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "levofloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Esquema de 500 mg/dia: 1.ª dose de 500 mg; depois ClCr 20–50: 250 mg 24/24 h; 10–19: 125 mg 24/24 h; <10: 125 mg 24/24 h.",
    "proposto": "ClCr 20–50: 250 mg 24/24 h; 10–19: 125 mg 24/24 h; <10: 125 mg 24/24 h (esquema de 500 mg/dia, com 1.ª dose de 500 mg; ClCr >50: sem ajuste). Esquema de 500 mg 12/12 h: 1.ª dose 500 mg; depois 250 mg 12/12 h (20–50), 125 mg 12/12 h (10–19), 125 mg 24/24 h (<10). Esquema de 250 mg/dia: 1.ª dose 250 mg; depois 125 mg 24/24 h (20–50) e 125 mg 48/48 h (<20). Sem dose adicional após hemodiálise ou DPCA.",
    "rcm_secao": "4.2",
    "citacao": "Aclaramiento de creatinina 50 - 20 ml/min: dosis inicial 500 mg, después 250 mg/24 h; 19 - 10 ml/min: después 125 mg/24 h; <10 ml/min (incluyendo hemodiálisis y DPCA): después 125 mg/24 h / 1 No se precisan dosis adicionales tras hemodiálisis o diálisis peritoneal continua ambulatoria (DPCA)",
    "classe": "Formato"
  },
  {
    "id": "levofloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Náuseas, diarreia; tendinite e rotura de tendão, neuropatia, efeitos neuropsiquiátricos, aneurisma e disseção da aorta, QT longo, disglicemia, fotossensibilidade.",
    "proposto": "Náuseas, diarreia; tendinite e rotura de tendão, neuropatia, efeitos neuropsiquiátricos, aneurisma e disseção da aorta, QT longo, disglicemia, fotossensibilidade.",
    "rcm_secao": "4.8",
    "citacao": "(sem citação: tabela 4.8 só consultada por amostragem)",
    "classe": "A confirmar"
  },
  {
    "id": "levofloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Contraindicada (sem dados suficientes sobre a excreção no leite; risco de lesão da cartilagem articular em crescimento).",
    "rcm_secao": "4.6",
    "citacao": "Levofloxacino está contraindicado en mujeres en periodo de lactancia.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "levofloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/69697/FT_69697.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "levofloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Levofloxacino Normon 500 mg comprimidos recubiertos con película (AEMPS/CIMA, Espanha, nreg 69697), de 06-11-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "moxifloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Pneumonia da comunidade e exacerbações quando outros antibióticos não são adequados; tuberculose (2.ª linha).",
    "proposto": "Adultos ≥18 anos, só quando outros antibacterianos habituais são inadequados: sinusite bacteriana aguda; exacerbação aguda de DPOC (incl. bronquite); pneumonia da comunidade (exceto graves); doença inflamatória pélvica ligeira a moderada sem abcesso (em associação com outro antibacteriano); infeções complicadas da pele e tecidos moles (só para completar tratamento após moxifloxacina IV, não para iniciar). Tuberculose (2.ª linha): não consta do RCM; confirmar.",
    "rcm_secao": "4.1",
    "citacao": "Sinusitis bacteriana aguda. / Exacerbación aguda de la enfermedad pulmonar obstructiva crónica (incluyendo bronquitis). / Neumonía adquirida en la comunidad, excepto casos graves. / Moxifloxacino no debe ser utilizado para iniciar el tratamiento de ningún tipo de infección de piel y tejidos blandos",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "moxifloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "QT longo, bradicardia, IC com FE reduzida, hipocaliemia; insuficiência hepática grave (Child-Pugh C) ou transaminases >5× LSN; gravidez; idade <18 anos.",
    "proposto": "Hipersensibilidade à moxifloxacina, a outras quinolonas ou aos excipientes; gravidez e aleitamento; idade <18 anos; antecedentes de tendinopatia por quinolonas; QT longo congénito ou adquirido documentado; alterações eletrolíticas (hipocaliemia não corrigida); bradicardia clinicamente relevante; IC clinicamente relevante com FE reduzida; antecedentes de arritmias sintomáticas; uso simultâneo de outros fármacos que prolonguem o QT; insuficiência hepática grave (Child-Pugh C) ou transaminases >5× LSN.",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad a moxifloxacino, otras quinolonas o a alguno de los excipientes incluidos en la sección 6.1. / Embarazo y lactancia (ver sección 4.6). / Pacientes menores de 18 años. / Pacientes con historia de trastornos en los tendones asociada al tratamiento con quinolonas. / Moxifloxacino no debe administrarse simultáneamente con otros medicamentos que prolonguen el intervalo QT (ver sección 4.5).",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "moxifloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "400 mg 24/24 h.",
    "proposto": "400 mg 24/24 h, oral ou IV (perfusão de 60 min); não exceder a dose nem a duração.\nExacerbação de DPOC: 5–10 dias. Pneumonia da comunidade: 10 dias (IV+oral: 7–14 dias). Sinusite aguda: 7 dias. Doença inflamatória pélvica: 14 dias. Pele e tecidos moles complicadas (IV+oral): 7–21 dias.",
    "rcm_secao": "4.2",
    "citacao": "Un comprimido recubierto con película de 400 mg una vez al día. / No debe excederse la dosis (400 mg una vez al día) ni la duración del tratamiento recomendadas para cada indicación. / Exacerbación aguda de la enfermedad pulmonar obstructiva crónica (incluyendo bronquitis): 5-10 días. / Neumonía adquirida en la comunidad: 10 días. / Sinusitis bacteriana aguda: 7 días. / Enfermedad inflamatoria pélvica leve a moderada: 14 días.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "moxifloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "ECG se fatores de risco. Alertas de segurança das quinolonas.",
    "proposto": "ECG se fatores de risco. Alertas de segurança das quinolonas.",
    "rcm_secao": "4.4",
    "citacao": "(sem citação: secção 4.4 não lida em pormenor; confirmar hepatotoxicidade, SCAR, tendinite, C. difficile, disglicemia e QT)",
    "classe": "A confirmar"
  },
  {
    "id": "moxifloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Náuseas, diarreia, tonturas; QT longo; hepatotoxicidade; efeitos de classe das quinolonas.",
    "proposto": "Náuseas, diarreia, tonturas; QT longo; hepatotoxicidade; efeitos de classe das quinolonas.",
    "rcm_secao": "4.8",
    "citacao": "(sem citação: tabela 4.8 só consultada por amostragem)",
    "classe": "A confirmar"
  },
  {
    "id": "moxifloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Contraindicada (pequenas quantidades passam para o leite; risco de lesão da cartilagem articular em crescimento).",
    "rcm_secao": "4.6",
    "citacao": "la lactancia materna está contraindicada durante el tratamiento con moxifloxacino (ver sección 4.3)",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "moxifloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/81027/FT_81027.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "moxifloxacina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Moxifloxacino Normon 400 mg comprimidos recubiertos con película (AEMPS/CIMA, Espanha, nreg 81027), de 09-12-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções da pele e tecidos moles, osteoarticulares, abcessos e aspiração, infeções ginecológicas; toxoplasmose (com pirimetamina); adjuvante no choque tóxico (↓ produção de toxinas).",
    "proposto": "Infeções graves por microrganismos sensíveis. Oral (adultos): pneumonia da comunidade por S. aureus, pneumonia de aspiração, empiema, abcesso pulmonar, faringoamigdalite por S. pyogenes, infeções odontogénicas, infeções da pele e tecidos moles, osteomielite, vaginose bacteriana, doença inflamatória pélvica; sinusite aguda (crianças >1 mês). IV: infeções do trato respiratório inferior, pele e tecidos moles, intra-abdominais, osteoarticulares, sépsis, infeções do trato genital feminino (com antibiótico ativo contra Gram-negativos aeróbios). Pneumonia por Pneumocystis jirovecii (com primaquina) e encefalite toxoplásmica (com pirimetamina) em doentes com VIH. Adjuvante no choque tóxico (↓ produção de toxinas): não consta do RCM; confirmar. Não usar em infeções do SNC (fraca penetração no LCR).",
    "rcm_secao": "4.1",
    "citacao": "Neumonía adquirida en la comunidad causada por Staphylococcus aureus. / Neumonía por aspiración. / Faringoamigdalitis aguda causada por estreptococo del grupo A (S. pyogenes). / Infecciones odontógenas. / Osteomielitis. / Vaginosis bacteriana. / IV: Infecciones intraabdominales, tales como peritonitis y abscesos intraabdominales. / Sepsis",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade à clindamicina ou lincomicina.",
    "proposto": "Hipersensibilidade à clindamicina, à lincomicina ou aos excipientes; antecedentes de colite associada a antibióticos (forma oral).",
    "rcm_secao": "4.3",
    "citacao": "También está contraindicado en pacientes con antecedentes de colitis asociada a antibióticos (ver sección 4.4). / Este medicamento está contraindicado en pacientes con antecedentes de hipersensibilidad al principio activo, a lincomicina o a alguno de los excipientes",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Suspender perante diarreia significativa.",
    "proposto": "Suspender perante diarreia significativa (colite por C. difficile pode surgir semanas após o tratamento). Precaução em antecedentes gastrointestinais (colite ulcerosa, enterite regional); evitar na estase intestinal. Não usar em infeções do SNC. Evitar em recém-nascidos, sobretudo prematuros, salvo estrito critério médico. Função hepática e renal e hemograma periódicos em tratamentos prolongados e em crianças; vigiar a função renal se IR prévia ou nefrotóxicos. Superinfeção (leveduras). Verificar hipersensibilidade prévia.",
    "rcm_secao": "4.4",
    "citacao": "Clindamicina debe ser administrada con precaución a pacientes con antecedentes de enfermedad gastrointestinal, especialmente diarrea, colitis ulcerosa, enteritis regional o colitis asociada a antibióticos / clindamicina no debe ser utilizada en el tratamiento de infecciones del Sistema Nervioso Central (por ejemplo, meningitis) dada su escasa penetración en el LCR.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Antagonistas da vitamina K: ↑ TP/INR e/ou hemorragia; monitorizar. Bloqueadores neuromusculares (tubocurarina, pancurónio, suxametónio): potenciação do bloqueio. Vacina oral contra a febre tifoide: inativada; evitar clindamicina 3 dias antes e depois. Inibidores do CYP3A4/3A5: ↓ depuração da clindamicina.",
    "rcm_secao": "4.5",
    "citacao": "Se han notificado casos de incremento en los valores de las pruebas de coagulación (TP/INR) y/o sangrado, en pacientes que estaban siendo tratados concomitantemente con clindamicina y un antagonista de la vitamina K / La vacuna oral contra el tifus se inactive con la administración concomitante de agentes antibacterianos.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "Oral: 150–450 mg 6/6 h (frequentemente 300 mg 8/8 h).\nIV: 600–900 mg 8/8 h.",
    "proposto": "Oral: 600–1800 mg/dia em 2–4 tomas (150–450 mg 6/6 h; frequentemente 300 mg 8/8 h). Faringoamigdalite por S. pyogenes: 300 mg 2×/dia, 10 dias.\nIV/IM: 1,2–1,8 g/dia (moderadas) ou 2,4–2,7 g/dia (graves) em 2–4 doses (600–900 mg 8/8 h); máximo recomendado 2,7 g/dia (até 4,8 g/dia em risco vital); IM: máx. 600 mg por injeção; perfusão IV, nunca em bólus.\nDoença inflamatória pélvica: 900 mg IV 8/8 h, depois 450–600 mg oral 6/6 h (total 10–14 dias).\nPneumocistose (VIH): 300–450 mg oral 6/6 h com primaquina, 21 dias. Toxoplasmose cerebral (VIH): 600–1200 mg 6/6 h IV ou oral, depois 300–600 mg oral 6/6 h, com pirimetamina.",
    "rcm_secao": "4.2",
    "citacao": "La dosis recomendada en adultos es de 600 a 1.800 mg al día divididos en 2, 3 o 4 dosis iguales en función de la gravedad / IV: En situaciones de riesgo vital se han administrado dosis de hasta 4,8 g/día por vía intravenosa, aunque la dosis máxima recomendada es de 2,7 g/día. / No se recomienda la administración de más de 600 mg en inyección única por esta vía",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Sem ajuste.",
    "proposto": "Sem ajuste (forma oral). Forma IV: sem ajuste, exceto na disfunção renal muito grave com alterações metabólicas (pode ser necessário reduzir a dose).",
    "rcm_secao": "4.2",
    "citacao": "En general no se requiere ajuste de dosis excepto en casos de deterioro grave de la función renal (ver sección 4.4). / En pacientes con insuficiencia renal no se precisa ajuste de dosis. (oral)",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "8–25 mg/kg/dia em 3–4 tomas (IV 20–40 mg/kg/dia).",
    "proposto": "Oral (>1 mês; só se engolirem cápsulas): 8–25 mg/kg/dia em 3–4 tomas. IV/IM: lactentes e crianças 20–40 mg/kg/dia em 3–4 doses; recém-nascidos 15–20 mg/kg/dia em 3–4 doses (prematuros de baixo peso: 15 mg/kg/dia). Dose pelo peso total, mesmo na obesidade.",
    "rcm_secao": "4.2",
    "citacao": "La dosis recomendada en niños mayores de 1 mes es de 8 a 25 mg/kg/día dividido en 3 o 4 dosis iguales. / IV: Para recién nacidos la dosis recomendada es de 15 a 20 mg/Kg/día, fraccionada en 3 ó 4 dosis iguales",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usada se necessária.",
    "proposto": "Não usar, exceto se estritamente necessário (atravessa a placenta; sem aumento de anomalias congénitas com uso no 2.º e 3.º trimestres; sem estudos adequados no 1.º trimestre).",
    "rcm_secao": "4.6",
    "citacao": "Por tanto, no debe utilizarse clindamicina durante el embarazo a menos que sea estrictamente necesario.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada no leite (<0,5–3,8 µg/mL); pode causar diarreia, sangue nas fezes ou exantema no lactente. Sem razão para interromper a amamentação, mas preferível outro fármaco; ponderar benefício-risco.",
    "rcm_secao": "4.6",
    "citacao": "Si se requiere la administración oral o intravenosa de clindamicina en una madre en periodo de lactancia, no hay razón para discontinuar la lactancia, pero sería preferible el uso de otro medicamento.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Diarreia e colite por C. difficile (risco elevado), exantema, ↑ transaminases.",
    "proposto": "Diarreia e colite por C. difficile (risco elevado), exantema, ↑ transaminases.",
    "rcm_secao": "4.8",
    "citacao": "(sem citação: tabela 4.8 só consultada por amostragem)",
    "classe": "A confirmar"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/49152/FT_49152.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "clindamicina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Fichas técnicas Dalacin 150 mg cápsulas duras (AEMPS/CIMA, Espanha, nreg 49152), de 18-11-2026, e Clindamicina Normon 600 mg/4 ml solução injetável (nreg 63669), de 06-06-2023, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Pneumonia e infeções da pele por Gram-positivos resistentes (MRSA, VRE); tuberculose multirresistente.",
    "proposto": "Adultos, por bactérias Gram-positivas sensíveis: pneumonia nosocomial; pneumonia da comunidade; infeções complicadas da pele e tecidos moles (só com confirmação microbiológica). Inativa contra Gram-negativos. Iniciar apenas em meio hospitalar e após avaliação por especialista (microbiologista ou infeciologista). MRSA e VRE; tuberculose multirresistente: não constam do RCM 4.1; confirmar.",
    "rcm_secao": "4.1",
    "citacao": "Zyvoxid está indicado para el tratamiento de la neumonía nosocomial y de la neumonía adquirida en la comunidad en adultos, cuando se tenga la certeza o se sospeche que estén causadas por bacterias grampositivas sensibles a linezolid. / El tratamiento con linezolid debe iniciarse únicamente en el ámbito hospitalario y tras la valoración por un médico especialista, como un microbiólogo o un especialista en enfermedades infecciosas.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Uso de IMAO nas 2 semanas anteriores.",
    "proposto": "Hipersensibilidade à linezolida ou aos excipientes; IMAO A ou B (fenelzina, isocarboxazida, selegilina, moclobemida) ou nas 2 semanas seguintes. Salvo monitorização apertada da pressão arterial: hipertensão não controlada, feocromocitoma, síndrome carcinoide, tirotoxicose, doença bipolar, alterações psicoafetivas, estado confusional agudo; e uso de ISRS, antidepressivos tricíclicos, triptanos, simpaticomiméticos (incl. broncodilatadores adrenérgicos, pseudoefedrina, fenilpropanolamina), vasopressores (epinefrina, norepinefrina), dopaminérgicos (dopamina, dobutamina), petidina ou buspirona. Aleitamento: interromper antes e durante o tratamento.",
    "rcm_secao": "4.3",
    "citacao": "Linezolid no debe usarse en pacientes que estén tomando medicamentos que inhiban las monoamino oxidasas A o B (p.ej. fenelzina, isocarboxazida, selegilina, moclobemida) ni durante las dos semanas siguientes a la toma dicha medicación. / A menos que se disponga de los medios necesarios para realizar un estrecho control y monitorización de la tensión arterial, linezolid no se administrará a pacientes con las siguientes condiciones clínicas basales o que estén en tratamiento con los siguientes medicamentos",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Hemograma semanal. Evitar alimentos ricos em tiramina. Vigiar a acuidade visual em tratamentos longos.",
    "proposto": "Hemograma completo semanal. Duração máxima 28 dias (mielossupressão, anemia, neuropatia periférica e ótica, acidose láctica mais frequentes além disso). Evitar alimentos e bebidas muito ricos em tiramina (queijo curado, extratos de levedura, bebidas fermentadas). Vigiar a acuidade visual e a visão das cores em tratamentos longos; risco de neuropatia acrescido com antimicobacterianos. Síndrome serotoninérgico com fármacos serotoninérgicos (ISRS, opioides). Hipoglicemia em diabéticos tratados com insulina/hipoglicemiantes; hiponatremia/SIADH (vigiar Na+ em idosos); rabdomiólise; convulsões; acidose láctica (náuseas/vómitos recorrentes, ↓ bicarbonato). Colite associada a antibióticos. Excesso de mortalidade em infeções vasculares relacionadas com cateter por Gram-positivos num ensaio.",
    "rcm_secao": "4.4",
    "citacao": "Se recomienda además, un hemograma completo semanal (incluyendo hemoglobina, plaquetas, recuento leucocitario absoluto y fórmula) a los pacientes que reciban linezolid, independientemente de su hemograma basal. / La duración máxima del tratamiento es de 28 días.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "IMAO: contraindicado (incl. nas 2 semanas seguintes). Simpaticomiméticos (pseudoefedrina, fenilpropanolamina), vasopressores, dopaminérgicos: ↑ pressão arterial. ISRS, tricíclicos, triptanos, petidina, buspirona, opioides, dextrometorfano: síndrome serotoninérgico (contraindicado salvo monitorização). Tiramina: evitar grandes quantidades. Rifampicina: ↓ Cmax e AUC da linezolida. Varfarina: ↓ ligeira do INR. Sem metabolismo pelo CYP450 e sem inibição das isoformas CYP clinicamente relevantes.",
    "rcm_secao": "4.5",
    "citacao": "Linezolid es un inhibidor reversible no selectivo de la monoamino oxidasa (IMAO). / Linezolid aumentó el efecto hipertensivo producido por la pseudoefedrina y el hidrocloruro de fenilpropanolamina en voluntarios sanos normotensos.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "600 mg 12/12 h oral ou IV.",
    "proposto": "600 mg 12/12 h, oral ou IV (biodisponibilidade oral ≈100%). Pneumonia nosocomial: 10–14 dias consecutivos; a duração para pneumonia da comunidade e infeções da pele consta de células fundidas na tabela do RCM e deve ser confirmada. Duração máxima 28 dias. Sem aumento de dose na bacteriemia. Hemodiálise: administrar após a diálise.",
    "rcm_secao": "4.2",
    "citacao": "Las dosis recomendadas son idénticas para la solución para perfusión, los comprimidos y el granulado para suspensión oral: Neumonía nosocomial | 600 mg 2 veces al día | 10-14 días consecutivos / La duración máxima del tratamiento es de 28 días.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "<12 anos: 10 mg/kg 8/8 h.",
    "proposto": "<18 anos: segurança e eficácia não estabelecidas; o RCM não faz recomendação posológica. <12 anos: 10 mg/kg 8/8 h (não consta do RCM; uso fora de indicação; confirmar).",
    "rcm_secao": "4.2",
    "citacao": "No se ha establecido la seguridad y eficacia de linezolid en niños menores de 18 años. ... no se puede hacer una recomendación posológica.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Sem ajuste (metabolitos acumulam; vigiar).",
    "proposto": "ClCr ≥30: sem ajuste; <30: sem ajuste, mas os dois metabolitos principais acumulam (até 10×; relevância clínica desconhecida): usar com especial precaução, só se o benefício superar o risco. Hemodiálise: administrar após a diálise (≈30% da dose removida em 3 h).",
    "rcm_secao": "4.2",
    "citacao": "Insuficiencia renal grave (es decir, CLCR < 30 ml/min): No se requiere un ajuste de dosis en estos pacientes. Ya que se desconoce la relevancia clínica que tiene la exposición de estos pacientes a concentraciones altas (hasta 10 veces) de los dos metabolitos principales de linezolid / linezolid se administrará después de la diálisis en los pacientes que reciban dicho tratamiento.",
    "classe": "Formato"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Precaução na doença grave.",
    "proposto": "Sem ajuste; dados clínicos limitados: usar só se o benefício superar o risco teórico.",
    "rcm_secao": "4.2",
    "citacao": "No se requiere ajustar la dosis. Sin embargo, debido a que los datos clínicos son limitados, se recomienda utilizar linezolid en estos pacientes solamente si el beneficio esperado supera el riesgo teórico",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Evitar.",
    "proposto": "Evitar; usar só se claramente necessário (dados limitados; toxicidade reprodutiva em animais).",
    "rcm_secao": "4.6",
    "citacao": "Linezolid no debe utilizarse durante el embarazo, a menos que sea claramente necesario.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Passa provavelmente para o leite (dados em animais): interromper a amamentação antes e durante o tratamento.",
    "rcm_secao": "4.6",
    "citacao": "la lactancia debe interrumpirse antes y durante todo el tratamiento",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Mielossupressão (sobretudo >14 dias), neuropatia periférica e ótica (>28 dias), acidose láctica, hipoglicemia, diarreia.",
    "proposto": "Mielossupressão (sobretudo >14 dias), neuropatia periférica e ótica (>28 dias), acidose láctica, hipoglicemia, diarreia.",
    "rcm_secao": "4.8",
    "citacao": "(sem citação: tabela 4.8 só consultada por amostragem)",
    "classe": "A confirmar"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/64109/FT_64109.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "linezolida",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Zyvoxid 600 mg comprimidos recubiertos con película (AEMPS/CIMA, Espanha, nreg 64109), de 23-11-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções graves por Gram-positivos (MRSA, endocardite, meningite, bacteriemia); oral na colite por C. difficile.",
    "proposto": "IV (todas as idades): infeções complicadas da pele e tecidos moles, ossos e articulações, pneumonia da comunidade, pneumonia nosocomial (incl. associada ao ventilador), endocardite infeciosa; profilaxia perioperatória em doentes com alto risco de endocardite bacteriana. Oral: infeção por Clostridioides difficile (cápsulas ≥12 anos). Bacteriemia e meningite: não constam do RCM 4.1; confirmar.",
    "rcm_secao": "4.1",
    "citacao": "La vancomicina está indicada en todos los grupos de edad para el tratamiento de las siguientes infecciones: infecciones complicadas de la piel y los tejidos blandos (IPPBc). / infecciones en los huesos y las articulaciones. / neumonía adquirida en la comunidad (NAC). / neumonía intrahospitalaria (NAH), incluyendo la neumonía asociada a la ventilación mecánica (NAV). / endocarditis infecciosa. / La vancomicina también está indicada en todos los grupos de edad para la profilaxis antibacteriana perioperatoria en pacientes con alto riesgo de desarrollar endocarditis bacteriana",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Nefrotoxicidade, ototoxicidade, reação à perfusão (rubor, prurido, hipotensão), neutropenia, flebite.",
    "proposto": "Flebite, reações pseudoalérgicas e rubor da parte superior do corpo (síndrome do pescoço vermelho) com perfusão rápida; ↑ ALT/AST; nefrotoxicidade; ototoxicidade (perda transitória ou permanente da audição, vertigem, acufenos); hipotensão; neutropenia; hipersensibilidade e anafilaxia; síndrome de Kounis; reações cutâneas graves (DRESS, PEGA, SSJ, NET).",
    "rcm_secao": "4.8",
    "citacao": "Las reacciones adversas más frecuentes son flebitis, reacciones pseudo-alérgicas y enrojecimiento de la parte superior del cuerpo (“síndrome del cuello rojo”) en relación con una perfusión intravenosa demasiado rápida.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Hipersensibilidade à vancomicina.",
    "proposto": "Hipersensibilidade à vancomicina ou aos excipientes (reatividade cruzada possível com teicoplanina). Não administrar por via IM (necrose no local).",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad al principio activo o a alguno de los excipientes incluidos en la sección 6.1 (ver sección 4.4). / La vancomicina no debe administrarse por vía intramuscular, debido al riesgo de necrosis en el lugar de la administración.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Perfusão ≥60 min (≤10 mg/min). Doseamentos: AUC 400–600 mg·h/L (ou vale 10–20 mg/L). Oral não é absorvida.",
    "proposto": "Perfusão ≥60 min (≤10 mg/min; 2,5–5 mg/mL); bólus rápido causa hipotensão e síndrome do pescoço vermelho. Doseamentos séricos para ajustar a dose; alvo AUC 400–600 mg·h/L (ou vale 10–20 mg/L) não consta do RCM; confirmar. Oral não é absorvida de forma relevante (exceto doença inflamatória intestinal/colite grave: monitorizar níveis). Evitar se perda auditiva prévia; vigiar função renal e audição, hemograma e leucócitos em tratamentos prolongados. Alterar locais de perfusão (tromboflebite). SCAR: suspender.",
    "rcm_secao": "4.4",
    "citacao": "La vancomicina debe perfundirse lentamente en una solución diluida (2,5 a 5,0 mg/ml) a una velocidad no superior a 10 mg/min y durante un período no inferior a 60 minutos / Se debe evitar el uso de vancomicina en pacientes con pérdida de audición previa.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Anfotericina B, aminoglicosídeos, bacitracina, polimixina B, colistina, cisplatino, piperacilina/tazobactam, diuréticos de ansa, AINE: ↑ nefro e ototoxicidade. Anestésicos: ↑ reações da perfusão (eritema, rubor, anafilactoides); perfundir ≥60 min antes da indução. Oral: considerar suspender antimotilidade e IBP.",
    "rcm_secao": "4.5",
    "citacao": "El uso tópico o sistémico, secuencial o concurrente, de otros medicamentos potencialmente ototóxicos o nefrotóxicos, como anfotericina B, aminoglucósidos, bacitracina, polimixina B, colistina, cisplatino, viomicina, piperacilina/tazobactam, diuréticos del asa y los AINE puede aumentar la toxi",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "IV: 15–20 mg/kg 8/8 a 12/12 h; doentes graves: dose de carga 25–30 mg/kg. Ajustar por doseamentos.\nOral (C. difficile): 125 mg 6/6 h, 10 dias.",
    "proposto": "IV (≥12 anos): 15–20 mg/kg 8/8 a 12/12 h (máximo 2 g por dose); doentes graves: dose de carga 25–30 mg/kg. Ajustar por doseamentos. Duração: pele e tecidos moles 7–14 dias (necrosante 4–6 semanas); osso e articulações e endocardite 4–6 semanas; pneumonia 7–14 dias. Profilaxia perioperatória: 15 mg/kg antes da indução.\nOral (C. difficile): 125 mg 6/6 h, 10 dias; doença grave ou complicada: até 500 mg 6/6 h (máx. 2 g/dia). Recidivas múltiplas: 125 mg 6/6 h, 10 dias, seguida de redução gradual ou régime intermitente (125–500 mg/dia cada 2–3 dias, ≥3 semanas).",
    "rcm_secao": "4.2",
    "citacao": "La dosis recomendada es de 15 a 20 mg/kg de peso corporal cada 8 a 12 horas (no exceder 2 g por dosis). / Para el primer episodio de una infección no grave por Clostridioides difficile (ICD), la dosis recomendada de vancomicina es de 125 mg cada 6 horas durante 10 días. En caso de enfermedad grave o complicada esta dosis puede incrementarse a 500 mg cada 6 horas durante 10 días. La dosis máxima diaria no debe exceder los 2 g.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Ajustar o intervalo e a dose por doseamentos (ex.: ClCr 20–49: 24/24 h). Oral: sem ajuste.",
    "proposto": "ClCr ≥50: dose inicial sem redução; 20–49: 15–20 mg/kg 24/24 h; <20 ou terapêutica de substituição renal: esquema segundo doseamentos séricos e função renal residual (preferir prolongar o intervalo a reduzir a dose diária). Doentes críticos: dose inicial 25–30 mg/kg sem redução. Pouco dialisável em hemodiálise intermitente; membranas de alto fluxo e CRRT requerem dose de reposição. Oral: sem ajuste, exceto se houver absorção substancial (doença inflamatória intestinal, colite pseudomembranosa).",
    "rcm_secao": "4.2",
    "citacao": "La dosis inicial para pacientes adultos es generalmente de 15 a 20 mg/kg, que se puede administrar cada 24 horas si el aclaramiento de creatinina está entre 20 y 49 ml/min. / En pacientes con insuficiencia renal leve o moderada, la dosis inicial no debe reducirse. En pacientes con insuficiencia renal grave, es preferible prolongar el intervalo de administración en lugar de administrar dosis diarias inferiores.",
    "classe": "Formato"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "15 mg/kg 6/6 h; ajustar por doseamentos.",
    "proposto": "IV: 1 mês–<12 anos 10–15 mg/kg 6/6 h; ≥12 anos como adulto. Recém-nascidos 15 mg/kg a cada 24 h (idade pós-menstrual <29 sem), 12 h (29–35 sem) ou 8 h (>35 sem), com aconselhamento de especialista. Ajustar por doseamentos; na IR, ajustar pela TFG (Schwartz). Oral (C. difficile): 10 mg/kg 6/6 h, 10 dias (máx. 2 g/dia); as cápsulas só se usam a partir dos 12 anos.",
    "rcm_secao": "4.2",
    "citacao": "Lactantes y niños de edades comprendidas entre un mes y menores de 12 años. La dosis recomendada es de 10 a 15 mg/kg de peso corporal cada 6 horas / Recién nacidos, lactantes y niños menores de 12 años (oral): La dosis recomendada de vancomicina es de 10 mg/kg por vía oral cada 6 horas durante 10 días.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Usar se necessária, com doseamentos.",
    "proposto": "Usar se necessária, com doseamentos (pode ser necessário aumentar significativamente a dose; sem evidência de dano fetal em animais).",
    "rcm_secao": "4.6",
    "citacao": "Puede ser necesario un aumento significativo de la dosis para conseguir concentraciones séricas terapéuticas en las mujeres embarazadas (ver sección 4.6). / Se han realizado estudios teratológicos con dosis 5 veces superior a la humana en ratas",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada no leite humano; precaução. É pouco provável que o lactente absorva quantidade significativa pelo trato gastrointestinal.",
    "rcm_secao": "4.6",
    "citacao": "La vancomicina hidrocloruro se excreta en la leche humana. Se deben tomar precauciones al administrar vancomicina a mujeres en período de lactancia.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/85651/FT_85651.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "vancomicina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Vancomicina Normon 1000 mg pó para concentrado para solução para perfusão (AEMPS/CIMA, Espanha, nreg 85651), de 26-02-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Infeções por Gram-positivos (pele, osso, endocardite, bacteriemia); oral na colite por C. difficile.",
    "proposto": "Adultos e crianças desde o nascimento, por via parentérica: infeções complicadas da pele e tecidos moles, ossos e articulações, pneumonia nosocomial e da comunidade, ITU complicadas, endocardite infeciosa, peritonite associada a DPCA, bacteriemia associada às indicações anteriores. Via oral: alternativa na colite/diarreia por C. difficile. Associar a outros antibacterianos quando apropriado.",
    "rcm_secao": "4.1",
    "citacao": "infecciones complicadas de la piel y tejidos blandos, / infecciones de los huesos y articulaciones, / neumonía nosocomial, / neumonía adquirida en la comunidad, / infecciones complicadas del tracto urinario, / endocarditis infecciosa, / peritonitis asociada a diálisis peritoneal continua ambulatoria (DPCA), / bacteriemia / Targocid también está indicado como tratamiento alternativo oral para infecciones por Clostridum difficile asociadas con diarrea y colitis.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Doseamento do vale (≥15–20 mg/L; ≥30 mg/L na endocardite e osteomielite).",
    "proposto": "Doseamento do vale no estado estacionário após a dose de carga e semanal na manutenção. Alvos (FPIA): >15 mg/L na pele, pneumonia e ITU; >20 mg/L em osso e articulações; 30–40 mg/L (>30 mg/L na manutenção) na endocardite. Por HPLC: ≥10 mg/L na maioria das infeções e 15–30 mg/L na endocardite e infeções graves. Vigiar função renal e audição (nefro e ototoxicidade), sobretudo com doses de carga altas ou fármacos nefro/ototóxicos. Tratamento ≤4 meses. Não misturar com aminoglicosídeos na mesma seringa.",
    "rcm_secao": "4.2",
    "citacao": "Para endocarditis u otras infecciones graves, los niveles mínimos de teicoplanina de 15-30 ml cuando se miden por HPLC, o 30-40 mg/l cuando se miden por el método de Inmunoensayo de Polarización Fluorescente (FPIA). / Infecciones de los huesos y articulaciones | 12 mg/kg ... | >20 mg/l",
    "classe": "Erro clínico"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Aminoglicosídeos, colistina, anfotericina B, ciclosporina, cisplatino, furosemida, ácido etacrínico: usar com cuidado (↑ nefro e ototoxicidade). Aminoglicosídeos: incompatíveis na mesma solução injetável (compatíveis no líquido de diálise na peritonite por DPCA). Sem estudos específicos de interação.",
    "rcm_secao": "4.5",
    "citacao": "Teicoplanina debe utilizarse con cuidado conjuntamente o secuencialmente con otros medicamentos con potencial nefrotóxico y/o neurotóxico/ototóxico conocido. / Las soluciones de teicoplanina y aminoglucósidos son incompatibles y no se deben mezclar para la inyección",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "Carga: 6–12 mg/kg IV 12/12 h, 3–5 doses; manutenção: 6–12 mg/kg 24/24 h.",
    "proposto": "Pele e tecidos moles, pneumonia, ITU complicada: carga 6 mg/kg 12/12 h × 3 doses IV/IM; manutenção 6 mg/kg 24/24 h.\nOsso e articulações: carga 12 mg/kg 12/12 h × 3–5 doses IV; manutenção 12 mg/kg 24/24 h.\nEndocardite infeciosa: carga 12 mg/kg 12/12 h × 3–5 doses IV; manutenção 12 mg/kg 24/24 h.\nC. difficile (via oral): 100–200 mg 2×/dia, 7–14 dias.\nDose pelo peso real. Endocardite: duração habitual ≥21 dias; não exceder 4 meses. IV em bólus de 3–5 min ou perfusão de 30 min; IM possível.",
    "rcm_secao": "4.2",
    "citacao": "Infecciones complicadas de la piel y tejidos blandos / Neumonía / Infecciones complicadas del tracto urinario | 6 mg/kg peso corporal cada12 horas para 3 administraciones intravenosas o intramusculares / Infecciones de los huesos y articulaciones | 12 mg/kg de peso corporal cada12 horas para 3 a 5 administraciones intravenosas / Endocarditis infecciosa | 12 mg/kg ... para 3 a 5 administraciones",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "A partir do 5.º dia: ClCr 30–80: metade da dose diária; <30: um terço da dose.",
    "proposto": "Sem ajuste até ao 4.º dia; a partir do 5.º dia (ajustar o vale a ≥10 mg/L por HPLC ou ≥15 mg/L por FPIA): ClCr >80: sem ajuste; 30–80: metade da dose de manutenção (em dias alternados ou metade da dose diária); <30 e hemodiálise: um terço da dose (a dose unitária a cada 3 dias ou um terço da dose diária). A teicoplanina não é removida por hemodiálise. DPCA: carga IV de 6 mg/kg e 20 mg/L no líquido de diálise.",
    "rcm_secao": "4.2",
    "citacao": "En insuficiencia renal de leve a moderada (aclaramiento de creatinina 30-80 ml/min): la dosis de mantenimiento debe ser reducida a la mitad / En insuficiencia renal grave (aclaramiento de creatinina menos de 30 ml/min) y en pacientes hemodializados: la dosis debe ser un tercio de la dosis habitual",
    "classe": "Formato"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "Carga 10 mg/kg 12/12 h × 3; depois 6–10 mg/kg/dia.",
    "proposto": "Neonatos e lactentes até 2 meses: carga 16 mg/kg IV no 1.º dia; manutenção 8 mg/kg IV 1×/dia (só perfusão). 2 meses–12 anos: carga 10 mg/kg 12/12 h × 3; manutenção 6–10 mg/kg/dia. >12 anos: como adultos.",
    "rcm_secao": "4.2",
    "citacao": "Neonatos y lactantes de hasta 2 meses de edad: Dosis de carga: Una única dosis de 16 mg/kg ... Dosis de mantenimiento: Una sola dosis de 8 mg/kg / Niños (2 meses a 12 años): Dosis de carga: Una única dosis de 10 mg/kg de peso corporal, administrada por vía intravenosa cada 12 horas, repetida 3 veces. Dosis de mantenimiento: Una única dosis de 6-10 mg/kg",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Usar se necessária.",
    "proposto": "Não usar, exceto se claramente necessária (dados limitados; ↑ natimortalidade e mortalidade neonatal em ratos com doses altas; não se exclui lesão do ouvido interno ou renal no feto).",
    "rcm_secao": "4.6",
    "citacao": "teicoplanina no se debe utilizar durante el embarazo excepto si fuese claramente necesario. No se puede excluir un riesgo potencial de daño en el oído interno o renal en el feto",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Desconhece-se se é excretada no leite humano; decidir entre manter/interromper a amamentação ou o tratamento, ponderando o benefício para a criança e para a mãe.",
    "rcm_secao": "4.6",
    "citacao": "No se conoce si teicoplanina se excreta en la leche humana.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Exantema, febre, ↑ transaminases e creatinina, trombocitopenia, ototoxicidade.",
    "proposto": "Exantema, febre, ↑ transaminases e creatinina, trombocitopenia, ototoxicidade.",
    "rcm_secao": "4.8",
    "citacao": "(sem citação: tabela 4.8 só consultada por amostragem)",
    "classe": "A confirmar"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/58922/FT_58922.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "teicoplanina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Targocid 400 mg pó e solvente para solução injetável e para perfusão (AEMPS/CIMA, Espanha, nreg 58922), de 12-06-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Tuberculose (em associação); tratamento da infeção latente.",
    "proposto": "Tratamento da tuberculose ativa pulmonar ou extrapulmonar (em associação) e da primoinfeção tuberculosa sintomática; excecionalmente, micobactérias atípicas sensíveis (em associação). Quimioprofilaxia: primoinfeção assintomática (viragem tuberculínica), infeção tuberculosa latente, contacto com doente bacilífero, pessoas em risco de reativação (crianças, imunossuprimidos, corticoides), antecedentes de tuberculose tratada na era pré-quimioterapia.",
    "rcm_secao": "4.1",
    "citacao": "Tratamiento curativo de la tuberculosis activa pulmonar o extrapulmonar. / Tratamiento de la primoinfección tuberculosa sintomática. / Excepcionalmente, tratamiento de infecciones por mycobacterias atípicas sensibles / Quimioprofilaxis: Primoinfección tuberculosa asintomática caracterizada por el viraje de la reacción cutánea tuberculínica. / ... Contacto con un tuberculoso bacilífero o infección tuberculosa latente",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Hepatotoxicidade, neuropatia periférica (prevenível com piridoxina), exantema, síndrome lúpico.",
    "proposto": "Hepatotoxicidade (risco ↑ com a idade, sobretudo >35 anos; pode ser grave ou fatal), ↑ enzimas hepáticas, neuropatia periférica (prevenível com piridoxina), neurite ótica, convulsões, excitação neuropsíquica, exantema (NET, DRESS, SSJ, PEGA), síndrome lúpico, anemia hemolítica, agranulocitose, eosinofilia, hipoglicemia, pancreatite aguda, artralgias e mialgias.",
    "rcm_secao": "4.8",
    "citacao": "Neuropatía periférica. Neuritis óptica. Convulsiones. / Lupus eritomatoso sistémico, síndrome tipo lupus. / Incremento de las enzimas hepáticas.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Doença hepática aguda; hepatite prévia por isoniazida.",
    "proposto": "Hipersensibilidade à isoniazida ou aos excipientes; insuficiência hepática grave. Doença hepática aguda; hepatite prévia por isoniazida: não constam do RCM 4.3; confirmar.",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad conocida a los principios activos o a alguno de los excipientes incluidos en la sección 6.1. / Insuficiencia hepática grave",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Associar piridoxina 25–50 mg/dia. Transaminases basais e em doentes de risco.",
    "proposto": "Transaminases semanais no 1.º mês e depois mensais (risco maior nos 3 primeiros meses, com rifampicina e pirazinamida); elevação <3× LSN não obriga a interromper, acima disso interromper de imediato. Monitorização apertada em alcoolismo ativo. Exame neurológico regular (neuropatia periférica; atenção ao álcool). Convulsões possíveis (acetiladores lentos, predisposição). Associar piridoxina 25–50 mg/dia (não consta do RCM da forma injetável; a forma oral B6 já a contém; confirmar). Reações cutâneas graves (SSJ, NET, DRESS, PEGA): suspender e não reintroduzir. Injetável contém metabissulfito.",
    "rcm_secao": "4.4",
    "citacao": "Hepatotoxicidad: ... semanal el primer mes y después mensual los meses siguientes, de las transaminasas / Una elevación moderada (<3 veces la normalidad) de las transaminasas no necesita una interrupción del tratamiento. Si el aumento de los niveles es más importante, será necesario interrumpir el tratamiento inmediatamente.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Desaconselhados: carbamazepina (↑ níveis, sobredosagem), dissulfiram (alterações do comportamento e coordenação), levodopa com piridoxina (perde efeito; não com carbidopa-levodopa). Antiácidos de alumínio: ↓ absorção (separar >2 h). Anestésicos halogenados: ↑ hepatotoxicidade (suspender antes de cirurgia programada). Anticoagulantes cumarínicos: ↑ níveis. Corticoides (prednisolona): ↓ níveis de isoniazida. Cetoconazol: ↓ níveis (espaçar ≥12 h). Fenitoína: ↑ níveis. Pirazinamida e rifampicina: ↑ hepatotoxicidade. Paracetamol: ↑ hepatotoxicidade (não consta do RCM; confirmar).",
    "rcm_secao": "4.5",
    "citacao": "Asociaciones desaconsejadas: Carbamazepina: aumento de las concentraciones plasmáticas de carbamazepina con signos de sobredosis. / Disulfiram: alteraciones del comportamiento y de la coordinación. / Rifampicina (y, por extrapolación, otros inductores enzimáticos): aumento de la hepatotoxicidad de la isoniazida",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "5 mg/kg/dia (máximo 300 mg) em jejum.\nInfeção latente: 300 mg/dia, 6–9 meses.",
    "proposto": "Tuberculose (em associação), adultos e >45 kg: 5 mg/kg/dia (4–6), máximo 300 mg, em toma única diária, em jejum (30 min antes ou 2 h após as refeições); alternativas: 10 mg/kg 3×/semana ou 15 mg/kg 2×/semana. Esquema: 3 antituberculosos ≥2 meses, depois 2 fármacos 4 meses.\nQuimioprofilaxia/infeção latente: 300 mg/dia, ≥6 meses (6–9 meses: o limite de 9 meses não consta do RCM; confirmar).\nForma injetável: IM ou IV lenta (3–5 min).",
    "rcm_secao": "4.2",
    "citacao": "5 mg/Kg (4-6 mg/Kg) diarios, hasta un máximo de 300 mg. / ó 10 mg/Kg tres veces por semana. / ó 15 mg/kg dos veces por semana. / Profilaxis: 300 mg al día, durante seis meses como mínimo.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "Sem ajuste.",
    "proposto": "Insuficiência renal grave: reduzir a dose e adaptar a posologia pelos níveis séricos de isoniazida (RCM sem valores de ClCr). Sem ajuste nos restantes graus (não consta do RCM; confirmar).",
    "rcm_secao": "4.4",
    "citacao": "Insuficiencia renal grave: reducir la dosis y adaptar la posología a partir de la isoniazidemia. / Se ajustará la dosis en caso de afección hepática crónica o insuficiencia renal grave.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Evitar na doença ativa; vigiar.",
    "proposto": "Contraindicada na insuficiência hepática grave; ajustar a dose na doença hepática crónica. Evitar na doença ativa; vigiar (não consta do RCM; confirmar).",
    "rcm_secao": "4.2/4.3",
    "citacao": "Se ajustará la dosis en caso de afección hepática crónica o insuficiencia renal grave. / Insuficiencia hepática grave (4.3)",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "10 mg/kg/dia (máximo 300 mg).",
    "proposto": "≤45 kg: 10 mg/kg/dia (7–15), máximo 300 mg/dia (dose mais alta nas formas graves, ex. meningite tuberculosa). Profilaxia em <5 anos ou imunodeprimidos: 7–15 mg/kg/dia (máx. 300 mg), ≥6 meses. <3 meses: sem dados. Cemidon B6 comprimidos: dosagem fixa não permite acertos em crianças <5, <15 ou <30 kg (50/15, 150/25, 300/50 mg).",
    "rcm_secao": "4.2",
    "citacao": "La dosis recomendada en niños con peso ≤ 45 kg es de 10 (7-15) mg/kg día. ... La dosis máxima diaria no debe superar los 300 mg. / La seguridad y eficacia de isoniazida en niños menores de tres meses de edad no ha sido establecida.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usada, com piridoxina.",
    "proposto": "Atravessa a placenta; sem malformações aparentes; usar só se o benefício superar o risco. Piridoxina associada (não consta do RCM; confirmar).",
    "rcm_secao": "4.6",
    "citacao": "No se debe administrar isoniazida en caso de embarazo excepto cuando los beneficios potenciales superen los posibles riesgos asociados con el tratamiento.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada no leite em concentrações semelhantes às plasmáticas (≈ metade da dose terapêutica do lactente); não recomendada durante a amamentação (risco de neurotoxicidade e hepatotoxicidade; imaturidade da acetilação).",
    "rcm_secao": "4.6",
    "citacao": "Debido a que existe un riesgo potencial de falta de acetilación en el recién nacido y teniendo en cuenta la neurotoxicidad y la hepatotoxicidad de la isoniazida, Cemidon no está recomendado durante la lactancia.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/63335/FT_63335.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "isoniazida",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Fichas técnicas Cemidon B6 300 mg/50 mg comprimidos (AEMPS/CIMA, Espanha, nreg 63335), de 14-10-2026, e Cemidon 60 mg/ml solução injetável (nreg 18697), de 07-08-2025, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Tuberculose (em associação), lepra, infeções estafilocócicas de próteses (em associação), profilaxia da meningite meningocócica.",
    "proposto": "Tuberculose em todas as formas (em associação); brucelose; erradicação de meningococos em portadores assintomáticos (não na infeção meningocócica estabelecida); infeções por microrganismos de sensibilidade demonstrada quando não é oportuno usar outros antibióticos (alergia ou contraindicação). Lepra e infeções estafilocócicas de próteses (em associação): não constam do RCM; confirmar.",
    "rcm_secao": "4.1",
    "citacao": "Tuberculosis en todas sus formas (en asociación con otros agentes tuberculostáticos). / Brucelosis. / Erradicación de meningococos en portadores asintomáticos, no enfermos (no está indicado en el tratamiento de la infección meningocócica establecida). / Infecciones en las que se ha demostrado previamente la sensibilidad a rifaldin, y cuando no fuera oportuno administrar al paciente otros antibióticos o quimioterápicos",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Coloração laranja da urina, lágrimas e lentes de contacto; hepatotoxicidade; síndrome gripal; trombocitopenia.",
    "proposto": "Coloração laranja da urina, lágrimas e lentes de contacto; hepatotoxicidade (↑ transaminases e bilirrubina); síndrome gripal e pirexia; trombocitopenia com ou sem púrpura (sobretudo na terapêutica intermitente); náuseas, vómitos; cefaleia, tonturas; reação paradoxal; coagulopatia dependente de vitamina K com hemorragia grave; reações de hipersensibilidade (incl. renal após interrupção e reinício).",
    "rcm_secao": "4.4/4.8",
    "citacao": "La rifampicina puede causar coagulopatía dependiente de vitamina K y sangrado grave (ver sección 4.8). / Frecuentes: Elevación de la bilirrubina en sangre, elevación de la aspartato aminotransferasa, elevación de la alanina aminotransferasa.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Icterícia; associação com saquinavir/ritonavir.",
    "proposto": "Hipersensibilidade às rifamicinas ou aos excipientes; doença hepática ativa. Associação com: saquinavir/ritonavir, elvitegravir/cobicistat, atazanavir, darunavir, fosamprenavir, tipranavir, rilpivirina (e dolutegravir/rilpivirina), cabotegravir, fostemsavir, lenacapavir; nifedipina, nimodipina, nisoldipina, nitrendipina; voriconazol; glecaprevir/pibrentasvir, elbasvir/grazoprevir; artemeter/lumefantrina; lurasidona; sofosbuvir; BCG de cultura viva dessecada. Icterícia: não consta do RCM 4.3; confirmar.",
    "rcm_secao": "4.3",
    "citacao": "Pacientes con enfermedad hepática activa. / En combinación con: la asociación saquinavir/ritonavir o elvitegravir/cobicistat. / Atazanavir, darunavir, fosamprenavir, tipranavir, rilpivirina o dolutegravir/rilpivirina. / Nifedipino, nimodipino, nisoldipino o nitrendipino. / Voriconazol. / Administración concomitante con medicamentos fuertemente afectados por el potencial de la rifampicina para inducir enzimas metabolizadoras de fármacos y transportadores como: lurasidona, sofosbuvir, antirretrovirales: cabotegravir, fostemsavir y lenacapavir",
    "classe": "Erro clínico"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Indutor potente do CYP3A4, CYP2C9 e P-gp: rever toda a medicação. Transaminases.",
    "proposto": "Indutor potente do CYP3A4, CYP2C9 e P-gp (e de outras enzimas e transportadores): rever toda a medicação. Antes e ≥1×/mês: enzimas hepáticas, bilirrubina, creatinina, hemograma e plaquetas. Doença hepática ou fármacos hepatotóxicos: só se necessário e sob estrita vigilância. Coagulopatia dependente de vitamina K: monitorizar e considerar vitamina K. Terapêutica intermitente (<2–3 administrações/semana): risco de reação imunológica/anafilaxia. Hiperbilirrubinemia isolada nos primeiros dias. Reação de hipersensibilidade renal ao retomar após interrupção.",
    "rcm_secao": "4.4",
    "citacao": "A los pacientes adultos tratados con rifampicina deben realizárseles mediciones basales de los enzimas hepáticos, bilirrubina, creatinina sérica, recuento sanguíneo completo y recuento plaquetario antes de comenzar el tratamiento y al menos una vez al mes a lo largo del mismo. / La rifampicina sólo se administrará en casos de necesidad a pacientes con alteraciones de la función hepática o junto con otros medicamentos hepatotóxicos, con precaución y bajo estricta supervisión médica.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Contraindicados: saquinavir/ritonavir, lurasidona, sofosbuvir, cabotegravir, fostemsavir, lenacapavir (ver ci). Não recomendados: etravirina, nevirapina, inibidores da protease; maraviroc (ajuste de dose). Halotano: evitar; isoniazida e paracetamol: ↑ hepatotoxicidade. Cefazolina e cefalosporinas com cadeia lateral N-metiltiotetrazol: evitar (coagulopatia). Contracetivos hormonais: ↓ eficácia (usar método não hormonal). Indução enzimática potente: ↓ exposição a muitos fármacos (anticoagulantes, corticoides, estatinas, levotiroxina, etc.; ver tabela do RCM).",
    "rcm_secao": "4.5",
    "citacao": "La rifampicina está contraindicada con medicamentos fuertemente afectados por su potencial para inducir enzimas metabolizadoras de fármacos y transportadores como: lurasidona, sofosbuvir, antirretrovirales: cabotegravir, fostemsavir y lenacapavir. / La administración concomitante de rifampicina con halotano o isoniazida aumenta el potencial de hepatotoxicidad. Debe evitarse el uso concomitante de rifampicina y halotano.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "10 mg/kg/dia (máximo 600 mg) em jejum.\nProfilaxia meningocócica: 600 mg 12/12 h, 2 dias.",
    "proposto": "Tuberculose (em associação): 10 mg/kg/dia, máximo 600 mg, toma única em jejum (450 mg se <50 kg; 600 mg se ≥50 kg).\nBrucelose: 600–900 mg/dia com doxiciclina 200 mg/dia, 45 dias.\nProfilaxia meningocócica: 600 mg 12/12 h, 2 dias.\nOutras infeções sensíveis: 450–600 mg/dia; graves até 900–1200 mg/dia em 2 tomas.\nIV (600 mg): tuberculose 600 mg/dia; outras infeções 900–1200 mg/dia em 2 perfusões lentas (1–3 h); só perfusão IV, nunca IM ou SC.",
    "rcm_secao": "4.2",
    "citacao": "Tuberculosis: 10 mg/kg/día, sin superar los 600 mg/día, en una sola toma. Dosis diaria habitual: Pacientes de menos de 50 kg, 450 mg; pacientes de 50 kg o más, 600 mg. / Brucelosis: ... 600-900 mg/día, más doxiciclina ... 45 días. / Portadores de meningococos: 600 mg cada 12 horas durante 2 días consecutivos. / Otras infecciones no tuberculosas: 450-600 mg/día. En casos graves puede aumentarse a 900-1.200 mg/día, en 2 administraciones.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Precaução; evitar se icterícia.",
    "proposto": "Contraindicada na doença hepática ativa. Função hepática diminuída: só se necessário, sob estrita vigilância; IV: não exceder 8 mg/kg/dia. Evitar se icterícia (não consta do RCM; confirmar).",
    "rcm_secao": "4.3/4.2 (IV)",
    "citacao": "Pacientes con enfermedad hepática activa. / (IV) En pacientes con función hepática disminuida, no se superará la dosis de 8 mg/kg peso/día.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "10–20 mg/kg/dia (máximo 600 mg).",
    "proposto": "≥3 meses: 15 (10–20) mg/kg/dia (máximo: dose do adulto, 600 mg); dose mais baixa na desnutrição grave, mais alta nas formas graves (ex. meningite tuberculosa). <3 meses: sem dados suficientes.",
    "rcm_secao": "4.2",
    "citacao": "Niños ≥ 3 meses: Posología: 15 (10-20) mg/Kg ... La dosis máxima diaria no debe superar la dosis diaria recomendada para los adultos. Niños < 3 meses: No se dispone de datos suficientes",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usada; vitamina K ao recém-nascido.",
    "proposto": "Usar só se o benefício justificar o risco (dados limitados; toxicidade reprodutiva em animais; atravessa a placenta). Nas últimas semanas: hemorragia pós-parto e neonatal; vitamina K. Mulheres em idade fértil: contraceção não hormonal de alta eficácia durante e 6 meses após o tratamento; homens: preservativo mais outro método durante e 3 meses após.",
    "rcm_secao": "4.6",
    "citacao": "Cuando se administra durante las últimas semanas de la gestación, la rifampicina puede provocar hemorragias post-parto en madre y post-natales en hijo, situaciones en la que está indicado el tratamiento con vitamina K. / se debe recomendar a las mujeres en edad fértil que utilicen métodos anticonceptivos no hormonales de alta eficacia ... durante el tratamiento con Rifaldin y durante 6 meses después de la última dosis.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada em pequenas quantidades no leite; sem efeitos nocivos estabelecidos; pode manter-se a amamentação.",
    "rcm_secao": "4.6",
    "citacao": "Aunque la rifampicina se excreta en pequeñas cantidades en la leche materna, no se han establecido efectos nocivos en los lactantes. Si es necesario tratar a la madre con este medicamento, se puede continuar con la lactancia materna.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/46029/FT_46029.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "rifampicina",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Fichas técnicas Rifaldin 300 mg cápsulas (AEMPS/CIMA, Espanha, nreg 46029), de 28-04-2026, e Rifaldin 600 mg pó e solvente para solução para perfusão (nreg 56487), de 28-04-2026, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Hepatotoxicidade, hiperuricemia e gota, artralgias, náuseas.",
    "proposto": "Frequentes: hepatotoxicidade (↑ transitório de transaminases; grave e dose-dependente, rara), hiperuricemia e gota, reações alérgicas, náuseas, vómitos, anorexia, dor abdominal. Raras: artralgias, exantema, prurido, fotossensibilidade, urticária, acne, trombocitopenia, anemia sideroblástica, alterações da coagulação.",
    "rcm_secao": "4.8",
    "citacao": "Frecuentes: hiperuricemia (frecuentemente asintomática), gota que requiere tratamiento / náuseas y vómitos, anorexia, dolor abdominal / aumentos moderados y transitorios del nivel sérico de aminotransferasas",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Insuficiência hepática grave; gota aguda.",
    "proposto": "Hipersensibilidade à pirazinamida ou aos excipientes; insuficiência hepática; insuficiência renal grave (ClCr <30 mL/min); hiperuricemia (inclui gota); porfiria. Gota aguda: não consta como tal do RCM; confirmar.",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad a la pirazinamida o a alguno de los excipientes incluidos en la sección 6.1. / Insuficiencia hepática. / Insuficiencia renal grave. / Pacientes con hiperuricemia. / Porfiria.",
    "classe": "Erro clínico"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Transaminases e ácido úrico.",
    "proposto": "Transaminases e ácido úrico antes e durante o tratamento (maior atenção se doença hepática prévia). Se hiperuricemia com artrite gotosa aguda, suspender. Diabetes: pode alterar a glicemia, vigilância estreita. Falsos positivos nos testes de cetonas na urina. Contém lactose.",
    "rcm_secao": "4.4",
    "citacao": "debe evaluarse la función hepática antes del inicio y durante el tratamiento con pirazinamida, especialmente en pacientes con antecedentes de enfermedad hepática. / El tratamiento con pirazinamida en pacientes con diabetes mellitus puede modificar los niveles de glucosa en sangre",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Isoniazida, etionamida e rifampicina: ↑ hepatotoxicidade (sobretudo em diabéticos); vigiar a função hepática. Probenecida: ↑ ácido úrico e agravamento da gota. Ciclosporina: ↓ concentrações. Zidovudina: ↓ concentrações de pirazinamida.",
    "rcm_secao": "4.5",
    "citacao": "Isoniazida, etionamida y rifampicina: puede producirse un incremento de los efectos hepatotóxicos de la pirazinamida, especialmente en pacientes diabéticos. / Probenecid: puede producirse un aumento de los niveles séricos de ácido úrico y un empeoramiento de los síntomas de gota.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "25 mg/kg/dia (≈1,5 g se <50 kg; 2 g se ≥50 kg).",
    "proposto": "Diária: 25 mg/kg/dia (20–30), toma única; 3 vezes/semana: 35 mg/kg (30–40); máximo 2 g/dia. ≈1,5 g se <50 kg e 2 g se ≥50 kg: não consta do RCM; confirmar. Tomar ≥2–3 h antes das refeições.",
    "rcm_secao": "4.2",
    "citacao": "Administración diaria: 25 mg/kg/día (20-30 mg/kg/día) como dosis única diaria. / Administración 3 veces/semana: 35 mg/kg/día (30-40 mg/kg/día) como dosis única diaria. / La dosis máxima diaria no debe superar los 2 g/día.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr <30: 25–35 mg/kg 3 vezes/semana.",
    "proposto": "ClCr >60: sem ajuste; 30–60: precaução, 25 mg/kg/dia 3 vezes/semana; <30: contraindicada. Esquema anterior da ficha (ClCr <30: 25–35 mg/kg 3 vezes/semana) não consta do RCM e contraria a contraindicação; confirmar.",
    "rcm_secao": "4.2/4.3",
    "citacao": "Pirazinamida está contraindicado en pacientes con insuficiencia renal grave (aclaramiento de creatinina < 30 ml/min, ver sección 4.3). / Pirazinamida debe utilizarse con precaución en pacientes con insuficiencia renal moderada (aclaramiento de creatinina de 30-60 ml/min, ver sección 4.4). En estos pacientes, se recomienda la administración de 25 mg/kg/ día como dosis única diaria en administración 3 veces/semana.",
    "classe": "Erro clínico"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "ih",
    "atual": "Contraindicada na doença grave.",
    "proposto": "Contraindicada na doença grave.",
    "rcm_secao": "4.2 vs 4.3",
    "citacao": "4.2: Pirazinamida se debe utilizar con precaución y bajo estricta supervisión médica en casos de deterioro de la función hepática (ver sección 4.4). Pirazinamida está contraindicada en pacientes con insuficiencia hepática (ver sección 4.3). / A secção 4.2 é internamente inconsistente (precaução vs contraindicação): confirmar no RCM português se a contraindicação cobre toda a insuficiência hepática ou só a grave.",
    "classe": "A confirmar"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "30–40 mg/kg/dia.",
    "proposto": "≥3 meses: 35 mg/kg/dia (30–40), toma única diária; máximo: dose máxima do adulto (2 g/dia); dose mais alta nas formas graves (ex. meningite tuberculosa). <3 meses: sem dados suficientes.",
    "rcm_secao": "4.2",
    "citacao": "Niños ≥ 3 meses (administración diaria): 35 mg/kg/día (30-40 mg/kg/día) como dosis única diaria. Niños < 3 meses: no existen datos suficientes",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usada.",
    "proposto": "Dados limitados; usar caso a caso, se o benefício para a mãe superar o risco para o feto.",
    "rcm_secao": "4.6",
    "citacao": "pirazinamida se puede administrar durante el embarazo si se estima que el beneficio potencial para la madre es mayor que el riesgo potencial para el feto.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretada em pequenas quantidades no leite; risco para o lactente não excluído; avaliar caso a caso.",
    "rcm_secao": "4.6",
    "citacao": "La pirazinamida se excreta en pequeñas cantidades en la leche materna. No se puede excluir el riesgo en lactantes",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/43418/FT_43418.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "pirazinamida",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Pirazinamida Prodes 250 mg comprimidos (AEMPS/CIMA, Espanha, nreg 43418), de 12-12-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "ind",
    "atual": "Tuberculose (em associação).",
    "proposto": "Adultos e crianças ≥3 meses: tuberculose pulmonar ou extrapulmonar primária e retratamento; tuberculose latente. Sempre em associação com outros antituberculosos sensíveis.",
    "rcm_secao": "4.1",
    "citacao": "Tuberculosis pulmonar o extrapulmonar primaria y retratamiento / Tuberculosis latente. / Myambutol sólo deber ser usado en combinación con otros agentes antituberculosos sensibles.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "ea",
    "atual": "Neurite ótica (↓ acuidade visual e da visão das cores), dependente da dose.",
    "proposto": "Neurite ótica (↓ acuidade visual, escotoma, discromatopsia vermelho-verde, defeitos do campo visual), dependente da dose e da duração, em regra reversível se detetada cedo, raramente irreversível. Pouco frequente: hiperuricemia. Raras: neuropatia periférica, exantema, prurido, urticária, hepatite e icterícia (em associações). Muito raras: gota, trombocitopenia, leucopenia, hipersensibilidade, SSJ/NET, nefrite intersticial, DRESS (frequência desconhecida).",
    "rcm_secao": "4.8",
    "citacao": "Poco frecuentes: neuritis óptica (disminución de la agudeza visual, pérdida de visión, escotoma, ceguera de colores, alteraciones visuales, defectos del campo visual, dolor ocular). / Raras: neuropatía periférica, entumecimiento, parestesias de las extremidades / Poco frecuentes: hiperuricemia",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "ci",
    "atual": "Neurite ótica prévia; incapacidade de reportar alterações visuais.",
    "proposto": "Hipersensibilidade ao etambutol ou aos excipientes; retinopatia diabética ou neurite ótica grave, a não ser que o médico decida que pode ser administrado. Incapacidade de reportar alterações visuais: não consta do RCM 4.3; confirmar.",
    "rcm_secao": "4.3",
    "citacao": "Hipersensibilidad al principio activo o a alguno de los excipientes incluidos en la sección 6.1. / En pacientes con retinopatía diabética o neuritis óptica grave, a no ser que el médico determine que puede administrarse.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "prec",
    "atual": "Acuidade visual e visão das cores basais e mensais.",
    "proposto": "Exame oftalmológico completo (acuidade, discriminação de cores, campo visual) antes e periodicamente, sobretudo com doses altas; em crianças pequenas, rotina oftalmológica. Controlar a função renal antes. Hiperuricemia (potenciada por isoniazida ou piridoxina) e gota: monitorizar. Convulsões prévias: controlo estrito. Hepatotoxicidade (casos isolados, incl. fatais): função hepática periódica. Reações cutâneas graves (SSJ, NET, DRESS). A ficha anterior indicava acuidade visual e visão das cores basais e mensais (a periodicidade mensal não consta do RCM; confirmar).",
    "rcm_secao": "4.4",
    "citacao": "Se recomienda que los pacientes se sometan a una revisión oftalmológica completa antes de comenzar el tratamiento y periódicamente durante el mismo, especialmente si se utilizan dosis elevadas. / Los pacientes con hiperuricemia preexistente o síntomas de gota deben ser monitorizados durante el tratamiento",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "intx",
    "atual": "(vazio)",
    "proposto": "Antiácidos: ↓ biodisponibilidade (tomar o etambutol ≥1 h antes; com hidróxido de alumínio, intervalo maior). Uricosúricos: ação alterada. Dissulfiram: ↑ risco de toxicidade ocular. BCG: pode reduzir a eficácia do tratamento intravesical ou da vacina. Etionamida: ↑ efeitos adversos (gastrointestinais, neurotoxicidade, hepatotoxicidade). Delamanid: ↑ etambutol.",
    "rcm_secao": "4.5",
    "citacao": "Los antiácidos reducen la biodisponibilidad del etambutol. Para evitar esta interacción, etambutol se debe tomar al menos 1 hora antes que el antiácido. / El tratamiento concomitante con disulfiram puede aumentar el riesgo de toxicidad ocular.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "pos",
    "atual": "15–20 mg/kg/dia.",
    "proposto": "Tratamento da tuberculose primária e latente: 15 mg/kg/dia (15–20), toma única diária, de manhã, de preferência antes da refeição.\nRetratamento: 25 mg/kg/dia nos primeiros 60 dias, depois 15 mg/kg/dia.",
    "rcm_secao": "4.2",
    "citacao": "Se administrará en una dosis oral diaria única de 15 mg/kg/día (15-20 mg/kg/día) / Retratamiento: Durante los primeros 60 días de tratamiento, se administrará en una dosis oral diaria única de 25 mg/kg. Posteriormente se deberá reducir la dosis a 15 mg/kg/día",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "ir",
    "atual": "ClCr <30: 15–25 mg/kg 3 vezes/semana.",
    "proposto": "ClCr ≥30: usar com precaução, ajustar se função renal diminuída (relação inversa com os níveis plasmáticos); <30: 15 mg/kg 3 vezes/semana. O intervalo de 15–25 mg/kg da ficha anterior não consta do RCM; confirmar.",
    "rcm_secao": "4.2",
    "citacao": "Se recomienda una dosis de 15 mg/kg tres veces a la semana en insuficiencia renal grave (aclaramiento de creatinina < 30 ml/minuto). / Los pacientes con función renal disminuida pueden necesitar una reducción de la dosis, en relación inversa a los niveles plasmáticos de etambutol.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "ped",
    "atual": "15–25 mg/kg/dia.",
    "proposto": "≥3 meses: 20 mg/kg/dia (15–25), máximo: dose do adulto (dose mais alta nas formas graves, ex. meningite tuberculosa). Tuberculose latente: 15 mg/kg/dia. <3 meses: sem dados suficientes.",
    "rcm_secao": "4.2",
    "citacao": "Niños ≥3 meses: La dosis habitual es de 20 mg/kg (15-25 mg/kg) al día. ... Tratamiento de tuberculosis latente: ... 15 mg/kg / Niños < 3 meses: No existen datos suficientes para establecer una recomendación en niños menores de tres meses.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "gr",
    "atual": "Pode ser usado.",
    "proposto": "Atravessa a placenta (≈30% dos níveis maternos); dados clínicos limitados sem aumento de malformações; potencial teratogénico em animais. Pode ser usado se necessário (benefício-risco).",
    "rcm_secao": "4.6",
    "citacao": "Los datos clínicos limitados en embarazadas expuestas no sugieren aumento en la tasa de malformaciones fetales en humanos. Los estudios en animales han demostrado un potencial teratogénico",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "al",
    "atual": "(vazio)",
    "proposto": "Excretado no leite sem efeitos adversos observados no lactente; por possível neurotoxicidade, o RCM recomenda interromper a amamentação durante o tratamento.",
    "rcm_secao": "4.6",
    "citacao": "Etambutol se excreta en la leche materna, pero no se han observado efectos adversos sobre los lactantes. Sin embargo, ... se recomienda interrumpir la lactancia durante el tratamiento con etambutol.",
    "classe": "Desatualizado/incompleto"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "rcm",
    "atual": "(vazio)",
    "proposto": "https://cima.aemps.es/cima/dochtml/ft/44430/FT_44430.html",
    "rcm_secao": "—",
    "citacao": "(ligação ao documento consultado; FT espanhola no CIMA, não substitui o RCM português)",
    "classe": "Formato"
  },
  {
    "id": "etambutol",
    "ficheiro": "edicao/g01.json",
    "campo": "fonte",
    "atual": "(vazio)",
    "proposto": "Ficha técnica Myambutol 400 mg comprimidos recubiertos (AEMPS/CIMA, Espanha, nreg 44430), de 15-07-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
    "rcm_secao": "—",
    "citacao": "(metadados do documento consultado)",
    "classe": "Formato"
  }
]
```

## Aplicação no PR

- Aplicadas as propostas com citação, exceto: `int` (Fase 3), itens "A confirmar", `marcas`/`apres`, e (só no lote 3) `ind`/`prec`/`pos` da nitrofurantoína — a FT espanhola é de comprimidos e exclui a profilaxia, mas a ficha descreve macrocristais; fica para o RG decidir com o RCM português.
- Fichas continuam **não validadas** até revisão do RG.
