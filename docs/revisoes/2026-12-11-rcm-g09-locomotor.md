# Revisão contra RCM/ficha técnica — grupo 9 (aparelho locomotor)

Data: 11-12-2026. Revisor: assistente (sem validação por revisor clínico). Nenhuma ficha foi alterada.

## Fontes
- EMA (RCM em português, Anexo I; revisão do texto não indicada nos documentos): Arava (leflunomida), Adenuric (febuxostato), Aclasta e Zometa (ácido zoledrónico), Prolia e Xgeva (denosumab), Forsteo (teriparatida). URL: https://www.ema.europa.eu/pt/documents/product-information/<marca>-epar-product-information_pt.pdf
- CIMA/AEMPS (Espanha; API pública /cima/rest e /cima/dochtml): ibuprofeno (Neobrufen 400, nreg 70030), alopurinol (Zyloric 100, 43775), colchicina (Colchicina Seid 0,5 mg, 78947), diclofenac (Voltaren 50, 55005; Voltaren 75 inj., 55010), naproxeno (Naprosyn 500, 56267), cetoprofeno (Fastum 50 cáps., 54445), dexcetoprofeno (Enantyum 25, 60928; Enantyum inj., 64887), aceclofenac (Airtal 100, 59024), etoricoxib (Arcoxia 60, 64928), celecoxib (Celebrex 200, 63073), meloxicam (Movalis 15, 61076), indometacina (Inacid 25, 40537), metotrexato (Metotrexato Semanal Wyeth 2,5 mg, 85482; Metotrexato Wyeth 2,5 mg, 40698), ácido alendrónico (Fosamax Semanal 70, 63955), risedronato (Actonel Semanal 35, 65167), colecalciferol (Colecalciferol Normon 10.000 UI/mL gotas, 89368), calcitriol (Rocaltrol 0,25 µg, 55973). Datas das FT em cada ficha.
- Sem fonte: nimesulida (sem medicamento no CIMA nem na EMA).

## Âmbito e limites
- Secções comparadas: 4.1, 4.2, 4.3, 4.6 em todas; 4.4, 4.5 e 4.8 apenas por pesquisa dirigida. Os AINE partilham texto de classe; os campos `ea`, `prec`, `intx` e `int` não foram comparados linha a linha. Não são propostas alterações a `int`.
- As FT do CIMA são espanholas: o RCM português pode diferir; cada proposta de origem CIMA deve ser confirmada. Propostas de `marcas`/`apres` não foram feitas a partir do CIMA.
- `dci` e `tags` do ibuprofeno e do naproxeno mantêm-se inalterados (testes e2e do comparador).
- Pontos "A confirmar" não têm proposta no bloco JSON.

## Resumo em números
- Fichas revistas: 23 (com fonte: 22; sem fonte: 1 — nimesulida).
- Erros clínicos: 6; Desatualizado/incompleto: 110; Formato: 1 (`ir` do ácido zoledrónico), a que se somam 44 propostas `fonte`/`rcm`; pontos a confirmar: 45.
- Propostas no bloco JSON: 161.
- Erros clínicos: colchicina.gr, cetoprofeno.ir, celecoxib.gr, indometacina.ped, metotrexato.pos, leflunomida.ir.

## ibuprofeno (index.html)

Fonte: Neobrufen 400 mg comprimidos revestidos; nreg 70030; FT de 27-02-2026; https://cima.aemps.es/cima/dochtml/ft/70030/FT_70030.html.

Conforme com o RCM:
- dci/tags/cod/sub (não alterados)
- pos: 200–400 mg de 6/6 a 8/8 h e máx. 2400 mg/dia em adultos coincidem com 4.2
- gr: 3.º trimestre contraindicado (4.3/4.6)

A confirmar no RCM:
- ped (≥3 meses, 5–10 mg/kg): o RCM consultado é de comprimidos de 400 mg (não recomendado <12 anos/40 kg; AIJ até 40 mg/kg/dia); depende da formulação (suspensão oral)
- ea, prec e int: não comparados em detalhe (4.4, 4.5, 4.8); verificar no RCM português

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Dor, febre, doenças reumáticas inflamatórias.
  - RCM/FT: "Tratamiento sintomático de: artritis (incluyendo la artritis reumatoide juvenil), artrosis, espondilitis anquilosante y de la inflamación no reumática." / "Alivio de la sintomatología en la dismenorrea primaria"
  - Proposto: Febre; dor ligeira a moderada, incluindo enxaqueca; dismenorreia primária; artrite (incluindo artrite reumatoide juvenil), artrose, espondilite anquilosante e inflamação não reumática.
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: 200–400 mg de 6/6 a 8/8 h; até 2400 mg/dia sob prescrição.
  - RCM/FT: "En adultos la dosis máxima diaria es de 2.400 mg mientras que en adolescentes de 12 a 18 años es de 1.600 mg."
  - Proposto: Adultos e adolescentes ≥12 anos (≥40 kg): 200–400 mg de 6/6 a 8/8 h; máx. 2400 mg/dia em adultos e 1600 mg/dia entre os 12 e os 18 anos.
Dismenorreia primária: 400 mg até alívio da dor; máx. 1200 mg/dia.
- `ir` [Desatualizado/incompleto; secção 4.2/4.3]
  - Versão anterior da ficha: Evitar; contraindicado na insuficiência renal grave.
  - RCM/FT: "En pacientes con insuficiencia renal leve o moderada debe reducirse la dosis inicial." / "Insuficiencia renal grave (filtración glomerular inferior a 30 ml/min)."
  - Proposto: ClCr 30–89: reduzir a dose inicial, com precaução; <30: contraindicado.
- `ih` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Contraindicado na doença grave.
  - RCM/FT: "Los pacientes con insuficiencia hepática leve o moderada deben iniciar el tratamiento con dosis reducidas y ser cuidadosamente vigilados."
  - Proposto: Ligeira a moderada: iniciar com dose reduzida e vigiar; grave: contraindicado.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Úlcera ou hemorragia GI ativas, IC grave, insuficiência renal ou hepática graves, 3.º trimestre.
  - RCM/FT: "Hipersensibilidad al ibuprofeno, a otros AINEs..."; "Enfermedades que supongan una tendencia incrementada al sangrado"; "Pacientes con deshidratación grave"; "Insuficiencia cardiaca grave (clase IV de la NYHA)."
  - Proposto: Hipersensibilidade ao ibuprofeno ou a outros AINE; asma, rinite, urticária ou angioedema desencadeados por AAS/AINE; úlcera ou hemorragia GI ativas ou recidivantes, ou antecedentes de hemorragia/perfuração GI associadas a AINE; IC grave (NYHA IV); IR (ClCr <30) ou IH graves; doenças com tendência hemorrágica; desidratação grave; 3.º trimestre da gravidez.
- `gr` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: Evitar a partir das 20 semanas; contraindicado no 3.º trimestre.
  - RCM/FT: "A partir de la semana 20 de embarazo en adelante, Neobrufen puede causar oligohidramniosis..."; "durante el primer y segundo trimestre de la gestación, Neobrufen no debe administrarse a no ser que se considere estrictamente necesario."
  - Proposto: 1.º e 2.º trimestres: evitar, salvo estrita necessidade (menor dose e duração); a partir das 20 semanas: risco de oligoâmnios e de constrição do canal arterial; 3.º trimestre: contraindicado.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "no se recomienda el uso de ibuprofeno durante la lactancia debido al riesgo potencial de inhibir la síntesis de prostaglandinas en el neonato."
  - Proposto: Não se recomenda (risco potencial de inibição da síntese de prostaglandinas no recém-nascido), embora as concentrações no leite sejam muito baixas.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## alopurinol (index.html)

Fonte: Zyloric 100 mg comprimidos; nreg 43775; FT de 22-01-2025; https://cima.aemps.es/cima/dochtml/ft/43775/FT_43775.html.

Conforme com o RCM:
- ci: hipersensibilidade (4.3)
- pos: início 100 mg/dia com aumento só se resposta insuficiente; máx. 900 mg/dia (4.2)
- prec: HLA-B*5801 (4.4)

A confirmar no RCM:
- ea e int: não comparados em detalhe (4.5, 4.8)
- Zyloric 300 mg (nreg 56360) partilha texto; não consultado em separado

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Gota crónica, hiperuricemia, prevenção da síndrome de lise tumoral.
  - RCM/FT: "Reducción de las concentraciones de urato... Gota idiopática. Litiasis por ácido úrico. Nefropatía aguda por ácido úrico. Enfermedad neoplásica y enfermedad mieloproliferat..."
  - Proposto: Gota idiopática, hiperuricemia, litíase por ácido úrico, nefropatia aguda por ácido úrico, hiperuricemia em doença neoplásica e mieloproliferativa/prevenção da síndrome de lise tumoral.
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Iniciar 100 mg/dia; aumentar 100 mg a cada 2–4 semanas até uricemia <6 mg/dL (máximo 800–900 mg/dia).
  - RCM/FT: "2 a 10 mg/kg peso corporal/día o 100 a 200 mg diarios en alteraciones leves 300 a 600 mg diarios en alteraciones moderadas 700 a 900 mg diarios en alteraciones graves."
  - Proposto: Iniciar 100 mg/dia; aumentar apenas se a uricemia não for satisfatória (ajustar por uricemia e uricosúria): 100–200 mg/dia em formas ligeiras; 300–600 mg/dia em moderadas; 700–900 mg/dia em graves (máx. 900 mg/dia). Meta: uricemia <6 mg/dL (não consta do RCM consultado; confirmar).
- `ir` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Iniciar com 50 mg/dia e titular lentamente.
  - RCM/FT: "iniciar el tratamiento con una dosis máxima de 100 mg/día e incrementar solo si la respuesta sérica y/o urinaria de uratos no es satisfactoria... No se deben establecer pautas posológicas basadas en el aclaramiento de creatinina"
  - Proposto: Iniciar com máx. 100 mg/dia e aumentar só se a resposta for insuficiente; em IR grave, considerar <100 mg/dia ou 100 mg em intervalos superiores a 1 dia. Hemodiálise: 300–400 mg após cada sessão, sem toma nos restantes dias.
- `ih` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Reduzir a dose.
  - RCM/FT: "En pacientes con insuficiencia hepática se debe reducir la dosis. Se recomienda realizar pruebas periódicas de funcionalidad del hígado, durante las fases iniciales del tratamiento."
  - Proposto: Reduzir a dose; provas de função hepática periódicas no início do tratamento.
- `ped` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Em contexto oncológico.
  - RCM/FT: "Niños menores de 15 años 10 a 20 mg/kg de peso corporal/día o 100 a 400 mg diarios administrados en 3 dosis divididas."
  - Proposto: <15 anos (neoplasias, défices enzimáticos como síndrome de Lesch-Nyhan): 10–20 mg/kg/dia ou 100–400 mg/dia em 3 tomas.
- `gr` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: Evitar.
  - RCM/FT: "Zyloric solo se debe usar en el embarazo cuando no haya otra alternativa más segura y cuando la enfermedad por sí misma conlleve riesgos para la madre o el feto."
  - Proposto: Usar só se não existir alternativa mais segura e a doença acarretar risco para a mãe ou o feto.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Alopurinol y su metabolito oxipurinol se excretan por la leche materna. No se recomienda el uso de alopurinol durante el periodo de lactancia."
  - Proposto: Não se recomenda (alopurinol e oxipurinol excretam-se no leite).

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## colchicina (index.html)

Fonte: Colchicina Seid 0,5 mg comprimidos; nreg 78947; FT de 22-04-2026; https://cima.aemps.es/cima/dochtml/ft/78947/FT_78947.html.

Conforme com o RCM:
- pericardite: 0,5 mg 12/12 h (≥70 kg) e 0,5 mg/dia (<70 kg) coincide com 4.2
- ind: gota, profilaxia, pericardite e febre mediterrânica familiar constam de 4.1

A confirmar no RCM:
- pos (gota aguda): a versão anterior da ficha indica 1 mg + 0,5 mg 1 h depois (máx. 1,5 mg no 1.º dia); a FT espanhola indica "1 mg... seguido de 0,5 a 1 mg una o dos horas después" e máx. 2 mg/24 h, até 4 dias (6 mg acumulados). Regimes diferentes: confirmar no RCM português
- ci: a FT consultada contraindica várias situações adicionais (ver proposta); a versão anterior da ficha usa critério mais permissivo (inibidores CYP3A4/P-gp com redução de dose em vez de contraindicação). Confirmar no RCM português antes de alterar

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Insuficiência renal ou hepática grave; inibidores potentes do CYP3A4/P-gp em doentes com insuficiência renal ou hepática.
  - RCM/FT: "Embarazo. Insuficiencia renal grave y pacientes sometidos a hemodiálisis. Insuficiencia hepática grave. Trastornos gastrointestinales graves. Úlcera de estómago. Trastornos cardiacos. Alteraciones hematológicas... Durante los 14 días posteriores a la utilización de inhibidores del CYP3A4 y/o de la glicoproteina P"
  - Proposto: Hipersensibilidade; gravidez; IR grave e hemodiálise; IH grave; doenças GI graves e úlcera gástrica; doenças cardíacas; discrasias sanguíneas; durante os 14 dias seguintes à utilização de inibidores do CYP3A4 e/ou da glicoproteína P.
- `gr` [Erro clínico; secção 4.3/4.6]
  - Versão anterior da ficha: Pode ser usada na febre mediterrânica familiar.
  - RCM/FT: "No debe utilizarse colchicina durante el embarazo (ver sección 4.3). Colchicina atraviesa la placenta..." / "Se recomienda no administrar este medicamento durante la lactancia."
  - Proposto: Contraindicada na gravidez (atravessa a placenta; efeitos teratogénicos em animais); na febre mediterrânica familiar, a decisão é especializada (não consta do RCM; confirmar).
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "La colchicina se excreta por la leche materna. Se recomienda no administrar este medicamento durante la lactancia."
  - Proposto: Não se recomenda (excretada no leite).
- `ped` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Enfermedad periódica o fiebre mediterránea familiar... 0,5 mg/día en niños menores de 5 años 1 mg/día en niños de 5 a 10 años 1,5 mg/día en niños mayores de 10 años"
  - Proposto: Febre mediterrânica familiar (sob supervisão de especialista): <5 anos 0,5 mg/dia; 5–10 anos 1 mg/dia; >10 anos 1,5 mg/dia, em toma única ou 2 tomas se >1 mg/dia. Sem recomendação para gota.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## diclofenac (edicao/g09.json)

Fonte: Voltaren 50 mg comprimidos gastrorresistentes (+ Voltaren 75 mg solução injetável, nreg 55010, para a via IM); nreg 55005; FT de 03-11-2025; https://cima.aemps.es/cima/dochtml/ft/55005/FT_55005.html.

Conforme com o RCM:
- ci: IC NYHA II–IV, doença coronária, arterial periférica e cerebrovascular estabelecidas, IR e IH graves e 3.º trimestre constam de 4.3
- ir/ih: contraindicado em grave (4.2/4.3)

A confirmar no RCM:
- ped (">1 ano: 1–3 mg/kg/dia"): a FT oral consultada indica "no se recomienda su uso en niños ni adolescentes menores de 14 años"; a posologia pediátrica depende de formulações próprias (supositórios, gotas) não consultadas
- pos (tópico): não consta das FT consultadas; manter com "(não consta do RCM; confirmar)"
- prec ("menor dose eficaz", gastroproteção): não comparado em detalhe (4.4)

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Dor e inflamação musculoesquelética; artrite reumatoide, artrose, espondilite; cólica renal; dismenorreia; gota aguda; dor pós-operatória.
  - RCM/FT: "Tratamiento de enfermedades reumáticas crónicas inflamatorias tales como artritis reumatoide, espondilitis anquilosante, artrosis. Reumatismo extraarticular. Tratamiento sintomático del ataque agudo de gota. ...dismenorrea primaria. ...inflamaciones y tumefacciones postraumáticas."
  - Proposto: Doenças reumáticas inflamatórias crónicas (artrite reumatoide, espondilite anquilosante, artrose); reumatismo extra-articular; ataque agudo de gota; dismenorreia primária; inflamação e tumefação pós-traumáticas; dor aguda intensa, incluindo cólica renal e dor pós-operatória (IM).
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Oral: 50 mg 2–3×/dia ou LP 75–100 mg 1–2×/dia (máx. 150 mg/dia).
IM (cólica renal): 75 mg, pode repetir após 12 h; máx. 2 dias.
Tópico: 3–4×/dia.
  - RCM/FT: "En casos leves, así como en tratamientos prolongados son generalmente suficientes 75-100 mg al día. La dosis máxima diaria recomendada es de 100 a 150 mg." (IM) "75 mg de diclofenaco (1 ampolla) una vez al día. Excepcionalmente, en casos graves, pueden administrarse dos inyecciones diarias separadas por un intervalo de varias horas. No deben administrarse inyecciones de diclofenaco durante más de dos días."
  - Proposto: Oral: 75–100 mg/dia em formas ligeiras e tratamentos prolongados; máx. 100–150 mg/dia, em 2–3 tomas (comprimido de 50 mg 2–3×/dia; LP 75–100 mg 1–2×/dia). Dismenorreia primária: 50–200 mg/dia.
IM: 75 mg 1×/dia; excecionalmente, em casos graves, 2 injeções separadas por várias horas; máx. 2 dias; máx. 150 mg/dia ao associar outras formas.
Tópico: 3–4×/dia (não consta do RCM; confirmar).
- `ir` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Evitar em IR moderada/grave; contraindicado em IR grave.
  - RCM/FT: "Se recomienda precaución al administrar diclofenaco a los pacientes con insuficiencia renal leve a moderada." / "contraindicado en pacientes con insuficiencia renal grave"
  - Proposto: Contraindicado em IR grave; precaução em IR ligeira a moderada (sem recomendação de ajuste de dose).
- `ih` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Contraindicado em IH grave; vigiar transaminases.
  - RCM/FT: "Se recomienda precaución al administrar diclofenaco a los pacientes con insuficiencia hepática leve a moderada." / "contraindicado en pacientes con insuficiencia hepática grave"
  - Proposto: Contraindicado em IH grave; precaução em IH ligeira a moderada (sem recomendação de ajuste); vigiar transaminases.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Insuficiência cardíaca NYHA II–IV, doença coronária, doença arterial periférica e cerebrovascular estabelecidas; úlcera péptica ativa ou hemorragia GI; IH, IR graves; 3.º trimestre da gravidez; asma induzida por AINE.
  - RCM/FT: "Pacientes con enfermedad de Crohn activa... colitis ulcerosa activa... desórdenes de la coagulación... Antecedentes de hemorragia gastrointestinal o perforación"
  - Proposto: Hipersensibilidade; asma, rinite, urticária ou angioedema desencadeados por AAS/AINE; úlcera/hemorragia GI ativa ou recidivante, ou antecedentes de hemorragia/perfuração GI associadas a AINE; doença de Crohn ou colite ulcerosa ativas; perturbações da coagulação; IC congestiva estabelecida (NYHA II–IV), doença coronária, doença arterial periférica e/ou cerebrovascular; IH ou IR graves; 3.º trimestre da gravidez.
- `gr` [Desatualizado/incompleto; secção 4.3/4.6]
  - Versão anterior da ficha: Evitar; contraindicado a partir das 20 semanas (oligoâmnios) e no 3.º trimestre (encerramento do canal arterial).
  - RCM/FT: "Tercer trimestre del embarazo" (4.3); 4.6: "contraindicado durante el tercer trimestre de embarazo"
  - Proposto: 1.º e 2.º trimestres: evitar, salvo estrita necessidade (menor dose e duração); a partir das 20 semanas: risco de oligoâmnios e de constrição do canal arterial; 3.º trimestre: contraindicado.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "no deberá administrarse diclofenaco durante la lactancia para evitar efectos indeseados en el lactante."
  - Proposto: Não administrar durante a amamentação (passa para o leite em pequenas quantidades).

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## naproxeno (edicao/g09.json)

Fonte: Naprosyn 500 mg comprimidos; nreg 56267; FT de 27-02-2025; https://cima.aemps.es/cima/dochtml/ft/56267/FT_56267.html.

Conforme com o RCM:
- ir: "Evitar se ClCr <30" coincide com 4.2 ("no se recomienda en pacientes con un aclaramiento basal de creatinina inferior a 30 ml/min")
- gota 750 mg e depois 250 mg cada 8 h coincide com 4.2
- gr: 3.º trimestre contraindicado (4.3)
- dci e tags não alterados (compatibilidade com os testes e2e do comparador)

A confirmar no RCM:
- ped (">5 anos: 10 mg/kg/dia"): a FT de comprimidos de 500 mg indica que não se recomenda em <16 anos; a posologia em AIJ pode depender da suspensão oral — confirmar no RCM
- ea e prec: não comparados em detalhe (4.4, 4.8)

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Dor e inflamação musculoesquelética; artrite, artrose; dismenorreia; gota aguda; enxaqueca (crise).
  - RCM/FT: "Tratamiento del dolor leve o moderado... artritis reumatoide, artrosis, episodios agudos de gota y espondilitis anquilosante... dismenorrea primaria... crisis agudas de migraña. Menorragia primaria y secundaria asociada a un dispositivo intrauterino."
  - Proposto: Dor ligeira a moderada; artrite reumatoide, artrose, espondilite anquilosante; gota aguda; dismenorreia primária; crise aguda de enxaqueca; menorragia primária e secundária associada a DIU.
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: 250–500 mg 2×/dia (máx. 1250 mg/dia). Gota: 750 mg, depois 250 mg cada 8 h.
  - RCM/FT: "la dosis diaria oscilará entre 500 mg y 1.000 mg... 500 mg dos veces al día o una única dosis diaria de 500 – 1000 mg"; menorragia "750-1.250 mg/día... el primer día... 500-1.000 mg/día... cuatro días"
  - Proposto: Dose habitual: 500–1000 mg/dia (inicial 500 mg, depois 250 mg de 6/6 a 8/8 h conforme a intensidade); artrite reumatoide, artrose, espondilite: 500 mg 2×/dia ou 500–1000 mg 1×/dia.
Gota aguda: 750 mg, depois 250 mg de 8/8 h até remissão.
Dismenorreia: 500 mg, depois 250 mg de 6/6 a 8/8 h.
Enxaqueca: 750 mg ao primeiro sintoma, depois 250 mg após 30 min.
Menorragia: 750–1250 mg no 1.º dia em 2 tomas; depois 500–1000 mg/dia até 4 dias.
- `ir` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Evitar se ClCr <30.
  - RCM/FT: "En pacientes con insuficiencia hepática o renal leve o moderada, la dosis debe reducirse... no se recomienda en pacientes con un aclaramiento basal de creatinina inferior a 30 ml/min"
  - Proposto: ClCr 30–89: reduzir a dose (mínima eficaz); <30: não recomendado.
- `ih` [Desatualizado/incompleto; secção 4.2/4.3]
  - Versão anterior da ficha: Reduzir dose; evitar em IH grave.
  - RCM/FT: "insuficiencia hepática o renal leve o moderada, la dosis debe reducirse" / "No debe administrarse si padece insuficiencia hepática o renal de carácter grave."
  - Proposto: Ligeira a moderada: reduzir a dose; grave: contraindicado.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Úlcera ativa; IC grave; IR ou IH graves; 3.º trimestre da gravidez; asma induzida por AINE.
  - RCM/FT: "Hipersensibilidad al naproxeno... Úlcera péptica/hemorragia gastrointestinal activa o recidivante... insuficiencia cardiaca grave. Tercer trimestre de embarazo. No debe administrarse a pacientes con colitis ulcerosa... si está tomando otros antiinflamatorios no esteroideos."
  - Proposto: Hipersensibilidade ao naproxeno; reações alérgicas graves a AAS/AINE (asma, rinite, pólipos nasais); úlcera/hemorragia GI ativa ou recidivante, ou antecedentes de hemorragia/perfuração associadas a AINE; colite ulcerosa; IC grave; IH ou IR graves; associação com outros AINE; 3.º trimestre da gravidez.
- `gr` [Desatualizado/incompleto; secção 4.3/4.6]
  - Versão anterior da ficha: Evitar; contraindicado no 3.º trimestre.
  - RCM/FT: "Tercer trimestre de embarazo."; 4.6 (1.º e 2.º trimestres): "La inhibición de la síntesis de prostaglandinas puede afectar negativamente la gestación"
  - Proposto: Evitar no 1.º e 2.º trimestres, salvo estrita necessidade; contraindicado no 3.º trimestre; não recomendado no parto.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "no se recomienda su administración a madres lactantes."
  - Proposto: Não se recomenda (naproxeno no leite, cerca de 1% da concentração plasmática).

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## cetoprofeno (edicao/g09.json)

Fonte: Fastum 50 mg cápsulas duras; nreg 54445; FT de 19-12-2023; https://cima.aemps.es/cima/dochtml/ft/54445/FT_54445.html.

Conforme com o RCM:
- pos oral: 50 mg 3×/dia e máx. 200 mg/dia coincidem com 4.2
- ci: IC grave, IH grave, 3.º trimestre constam de 4.3

A confirmar no RCM:
- pos IV/IM e LP, ea do gel (fotossensibilidade) e ci do gel: não constam da FT de cápsulas consultada; não foi consultada FT de ketoprofeno injetável/gel
- gr (1.º/2.º trimestres): FT indica evitar salvo estrita necessidade; coincide em substância

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Dor e inflamação musculoesquelética; artrite; dor pós-operatória; cólica renal.
  - RCM/FT: "Artritis reumatoide, artrosis, espondilitis anquilosante, episodios agudos de gota. Dolor agudo de intensidad leve a moderada, tales como dolor musculoesquelético, odontalgia, dismenorrea primaria."
  - Proposto: Artrite reumatoide, artrose, espondilite anquilosante, gota aguda; dor aguda ligeira a moderada (musculoesquelética, odontalgia, dismenorreia primária); dor pós-operatória e cólica renal (não constam do RCM consultado; confirmar).
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: 50 mg 3×/dia ou LP 150–200 mg 1×/dia (máx. 200 mg/dia). IV/IM: 100 mg 1–2×/dia.
  - RCM/FT: "La dosis recomendada es entre 100 y 200 mg al día... Como pauta general, se recomienda 150 mg al día administrada en 3 tomas de 50 mg... La dosis máxima diaria es de 200 mg."
  - Proposto: Oral: 100–200 mg/dia; habitual 50 mg 3×/dia; máx. 200 mg/dia (avaliar benefício/risco antes de 200 mg). LP 150–200 mg 1×/dia (não consta do RCM consultado; confirmar). IV/IM: 100 mg 1–2×/dia (não consta do RCM consultado; confirmar).
- `ir` [Erro clínico; secção 4.3]
  - Versão anterior da ficha: Reduzir dose; evitar em IR grave.
  - RCM/FT: "Pacientes que padecen insuficiencia renal de moderada a grave." (contraindicado); 4.2: "Se aconseja reducir la dosis inicial y mantener a estos pacientes con la mínima dosis efectiva."
  - Proposto: IR ligeira: reduzir a dose inicial e usar a dose mínima eficaz; moderada a grave: contraindicado.
- `ih` [Desatualizado/incompleto; secção 4.2/4.3]
  - Versão anterior da ficha: Reduzir dose; evitar em IH grave.
  - RCM/FT: "Estos pacientes deben ser cuidadosamente monitorizados y mantenidos con la mínima dosis efectiva" / "insuficiencia hepática grave" (contraindicado)
  - Proposto: Ligeira a moderada: dose mínima eficaz e vigilância; grave: contraindicado.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Como outros AINE; gel: antecedentes de fotossensibilidade, exposição solar.
  - RCM/FT: "Hipersensibilidad al principio activo, al ácido acetilsalicílico, a otros AINE... úlcera péptica activa o... antecedentes de hemorragia gastrointestinal, úlcera o perforación... insuficiencia cardiaca grave... insuficiencia hepática grave... insuficiencia renal de moderada a grave... tercer trimestre del embarazo y el periodo de lactancia."
  - Proposto: Hipersensibilidade ao cetoprofeno, AAS ou outros AINE; asma desencadeada por AAS/AINE; úlcera péptica ativa ou antecedentes de hemorragia/úlcera/perfuração GI; IC grave; IH grave; IR moderada a grave; 3.º trimestre da gravidez e amamentação. Gel: antecedentes de fotossensibilidade, exposição solar (não consta do RCM consultado; confirmar).
- `ped` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Não recomendado <15 anos.
  - RCM/FT: "No se ha establecido la seguridad y eficacia de Fastum en niños y adolescentes."
  - Proposto: Segurança e eficácia não estabelecidas em crianças e adolescentes.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Ketoprofeno se elimina en la leche materna. Por consiguiente, su uso en mujeres durante el periodo de lactancia está contraindicado."
  - Proposto: Contraindicado (eliminado no leite materno).

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## dexcetoprofeno (edicao/g09.json)

Fonte: Enantyum 25 mg comprimidos (+ Enantyum 50 mg/2 mL solução injetável, nreg 64887, para IV/IM); nreg 60928; FT de 29-10-2025; https://cima.aemps.es/cima/dochtml/ft/60928/FT_60928.html.

Conforme com o RCM:
- pos IV/IM: 50 mg de 8/8 a 12/12 h, máx. 150 mg/dia, até 2 dias (FT injetável, 4.2)
- ih: ligeira/moderada 50 mg/dia; grave contraindicado (4.2)
- ped: não recomendado (4.2)

A confirmar no RCM:
- ea e prec: não comparados em detalhe (4.4, 4.8)

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Dor aguda ligeira a moderada (musculoesquelética, dismenorreia, dentária); dor pós-operatória e cólica renal (IV/IM).
  - RCM/FT: Oral: "dolor de intensidad leve o moderada, tal como dolor musculoesquelético, dismenorrea, odontalgia"; injetável: "dolor agudo de moderado a intenso... dolor postoperatorio, cólico renal y dolor lumbar."
  - Proposto: Oral: dor aguda ligeira a moderada (musculoesquelética, dismenorreia, odontalgia). IV/IM: dor aguda moderada a intensa quando a via oral não é adequada (dor pós-operatória, cólica renal, lombalgia).
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Oral: 25 mg cada 8 h (máx. 75 mg/dia).
IV/IM: 50 mg cada 8–12 h (máx. 150 mg/dia), até 2 dias.
  - RCM/FT: "12,5 mg (medio comprimido) cada 4 - 6 horas, ó de 25 mg cada 8 horas. La dosis total diaria no debe sobrepasar los 75 mg." / "50 mg cada 8 – 12 horas. Si fuera necesario, la administración puede repetirse pasadas 6 horas... no debe sobrepasar los 150 mg."
  - Proposto: Oral: 12,5 mg de 4/4 a 6/6 h ou 25 mg de 8/8 h (máx. 75 mg/dia); tratamento de curta duração.
IV/IM: 50 mg de 8/8 a 12/12 h (pode repetir após 6 h; máx. 150 mg/dia), até 2 dias.
- `ir` [Desatualizado/incompleto; secção 4.2/4.3]
  - Versão anterior da ficha: ClCr 60–89: máx. 50 mg/dia oral; <60: contraindicado (injetável) ou evitar.
  - RCM/FT: "En pacientes con insuficiencia renal leve la dosis inicial debe reducirse a una dosis total diaria de 50 mg (aclaramiento de creatinina 60 – 89 ml/min)... no se debe utilizar en pacientes con insuficiencia renal moderada o severa (aclaramiento de creatinina < 59 ml/min)"
  - Proposto: ClCr 60–89: dose total diária inicial de 50 mg; <60: contraindicado.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Como outros AINE.
  - RCM/FT: "hipersensibilidad... reacciones fotoalérgicas o fototóxicas conocidas durante el tratamiento con ketoprofeno o fibratos... dispepsia crónica... otras hemorragias activas... enfermedad de Crohn o colitis ulcerosa... insuficiencia cardíaca grave... insuficiencia renal moderada a grave"
  - Proposto: Hipersensibilidade ao dexcetoprofeno ou a outros AINE; asma, broncospasmo, rinite aguda, pólipos nasais, urticária ou angioedema desencadeados por AAS/AINE; reações fotoalérgicas ou fototóxicas ao cetoprofeno ou a fibratos; úlcera/hemorragia GI ativa ou antecedentes de hemorragia, úlcera ou perfuração GI; dispepsia crónica; outras hemorragias ativas ou perturbações hemorrágicas; doença de Crohn ou colite ulcerosa; IC grave; IR moderada a grave (ClCr <60); IH grave; 3.º trimestre da gravidez e amamentação.
- `gr` [Desatualizado/incompleto; secção 4.3/4.6]
  - Versão anterior da ficha: Evitar; contraindicado no 3.º trimestre.
  - RCM/FT: "Dexketoprofeno está contraindicado durante el tercer trimestre del embarazo y la lactancia"
  - Proposto: Evitar no 1.º e 2.º trimestres, salvo estrita necessidade; contraindicado no 3.º trimestre.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Enantyum está contraindicado durante la lactancia (ver sección 4.3)."
  - Proposto: Contraindicado.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## aceclofenac (edicao/g09.json)

Fonte: Airtal 100 mg comprimidos revestidos; nreg 59024; FT de 21-02-2023; https://cima.aemps.es/cima/dochtml/ft/59024/FT_59024.html.

Conforme com o RCM:
- pos: 100 mg 2×/dia coincide com 4.2
- ped: sem dados clínicos (4.2); ficha "não recomendado" compatível
- gr: 3.º trimestre contraindicado (4.3)

A confirmar no RCM:
- ir ("Evitar em IR moderada/grave"): a FT indica ausência de evidência para modificar a dose na IR ligeira e contraindica a grave; a conduta na IR moderada não foi confirmada nas secções lidas (4.4)
- ea e ci cardiovasculares "como diclofenac": coincide com 4.3; ea não comparado em detalhe (4.8)

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Dor e inflamação na artrose, artrite reumatoide e espondilite anquilosante.
  - RCM/FT: "procesos inflamatorios y dolorosos tales como lumbalgia, odontalgia, periartritis escapulohumeral y reumatismo extraarticular, así como para el tratamiento crónico de la artrosis, artritis reumatoide y espondilitis anquilosante."
  - Proposto: Processos inflamatórios e dolorosos (lombalgia, odontalgia, periartrite escapulo-umeral, reumatismo extra-articular); tratamento crónico de artrose, artrite reumatoide e espondilite anquilosante.
- `ih` [Desatualizado/incompleto; secção 4.2/4.3]
  - Versão anterior da ficha: 100 mg/dia em IH ligeira; evitar em moderada/grave.
  - RCM/FT: "debe reducirse la dosis de este medicamento en pacientes con alteraciones hepáticas, sugiriéndose el empleo de una dosis de 100 mg/día." / "insuficiencia renal o hepática grave" (contraindicado)
  - Proposto: Reduzir para 100 mg/dia; IH grave: contraindicado.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Como diclofenac (incluindo doença cardiovascular estabelecida).
  - RCM/FT: "Hipersensibilidad... hemorragia gastrointestinal o perforación... hemorragias activas o trastornos hemorrágicos... insuficiencia renal o hepática grave... insuficiencia cardiaca congestiva establecida (II-IV de NYHA), cardiopatía isquémica, enfermedad arterial periférica y/o enfermedad cerebrovascular... tercer trimestre... lactancia"
  - Proposto: Hipersensibilidade; asma, rinite aguda, urticária ou angioedema desencadeados por AAS/AINE; úlcera/hemorragia GI ativa ou recidivante, ou antecedentes de hemorragia/perfuração associadas a AINE; hemorragias ativas ou perturbações hemorrágicas; IR ou IH graves; IC congestiva estabelecida (NYHA II–IV), doença coronária, arterial periférica e/ou cerebrovascular; 3.º trimestre da gravidez; amamentação.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "No debe administrarse Airtal durante la lactancia."
  - Proposto: Não administrar durante a amamentação.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## etoricoxib (edicao/g09.json)

Fonte: Arcoxia 60 mg comprimidos revestidos; nreg 64928; FT de 31-05-2024; https://cima.aemps.es/cima/dochtml/ft/64928/FT_64928.html.

Conforme com o RCM:
- ir: ClCr <30 contraindicado (4.2/4.3)
- ih: ligeira máx. 60 mg/dia, moderada máx. 30 mg/dia (4.2)
- gr: contraindicado (4.3 "Embarazo y lactancia")
- ci: hipertensão >140/90 não controlada, IC NYHA II–IV, doença coronária/arterial periférica/cerebrovascular, úlcera ativa

A confirmar no RCM:
- ea e intx (rifampicina, etinilestradiol): não comparados em detalhe (4.5, 4.8)
- prec (PA 2 semanas após o início): não confirmado em 4.4

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Artrose; artrite reumatoide; espondilite anquilosante; gota aguda; dor pós-operatória dentária (curto prazo).
  - RCM/FT: "indicado en adultos y adolescentes de 16 años de edad y mayores para el alivio sintomático de la artrosis, la artritis reumatoide (AR), la espondilitis anquilosante y el dolor y signos de inflamación asociados a la artritis gotosa aguda... tratamiento a corto plazo del dolor moderado asociado a cirugía dental."
  - Proposto: Adultos e adolescentes ≥16 anos: alívio sintomático da artrose, artrite reumatoide e espondilite anquilosante; dor e sinais inflamatórios da artrite gotosa aguda; dor moderada pós-cirurgia dentária (curto prazo).
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Artrose: 30–60 mg/dia. Artrite reumatoide/espondilite: 60–90 mg/dia. Gota aguda: 120 mg/dia, máx. 8 dias.
  - RCM/FT: "Dolor postoperatorio tras cirugía dental: La dosis recomendada es de 90 mg una vez al día, limitada a un máximo de 3 días." / "La dosis para artrosis no debe superar los 60 mg al día."
  - Proposto: Artrose: 30 mg/dia; se necessário, 60 mg/dia (máx.).
Artrite reumatoide e espondilite anquilosante: 60 mg/dia; se necessário, 90 mg/dia (máx.).
Gota aguda: 120 mg/dia, máx. 8 dias.
Dor pós-operatória dentária: 90 mg/dia, máx. 3 dias.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Hipertensão não controlada (>140/90); IC NYHA II–IV; doença coronária, arterial periférica ou cerebrovascular; ClCr <30; IH grave; úlcera ativa.
  - RCM/FT: "Embarazo y lactancia... Niños y adolescentes menores de 16 años de edad. Enfermedad inflamatoria intestinal."
  - Proposto: Hipersensibilidade; úlcera péptica ou hemorragia GI ativas; broncospasmo, rinite aguda, pólipos nasais, angioedema ou urticária após AAS/AINE (incluindo inibidores COX-2); gravidez e amamentação; IH grave (albumina <25 g/L ou Child-Pugh ≥10); ClCr <30; <16 anos; doença inflamatória intestinal; IC NYHA II–IV; hipertensão persistentemente >140/90 mmHg não controlada; doença coronária, arterial periférica ou cerebrovascular estabelecidas.
- `ped` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Não recomendado <16 anos.
  - RCM/FT: "Niños y adolescentes menores de 16 años de edad." (contraindicado)
  - Proposto: Contraindicado <16 anos.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "No se recomienda el uso de etoricoxib durante la lactancia (ver secciones 4.3 y 5.3)."
  - Proposto: Contraindicado (4.3); não se recomenda amamentar.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## celecoxib (edicao/g09.json)

Fonte: Celebrex 200 mg cápsulas duras; nreg 63073; FT de 14-07-2026; https://cima.aemps.es/cima/dochtml/ft/63073/FT_63073.html.

Conforme com o RCM:
- ci: hipersensibilidade a sulfonamidas, úlcera ativa, ClCr <30, IC NYHA II–IV, doença CV estabelecida (4.3)
- ir: ClCr <30 contraindicado (4.3)
- ih: moderada metade da dose (albumina 25–35 g/L) (4.2)

A confirmar no RCM:
- prec/intx (fluconazol "metade da dose"): a FT refere que o fluconazol aumenta a AUC do celecoxib em 130% e que a combinação deve ser evitada em metabolizadores lentos do CYP2C9; a redução de dose a metade deve ser confirmada em 4.2 do RCM português
- ea: não comparado em detalhe (4.8)

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: 200 mg/dia em 1–2 tomas (até 400 mg/dia na artrite reumatoide).
  - RCM/FT: "Artrosis: 200 mg una vez al día o en dos tomas... Artritis reumatoide: dosis inicial 200 mg en dos tomas... Espondilitis anquilosante: 200 mg... 400 mg... La dosis diaria máxima recomendada es de 400 mg para todas las indicaciones."
  - Proposto: Artrose: 200 mg/dia em 1–2 tomas; se necessário, 200 mg 2×/dia.
Artrite reumatoide: 200 mg/dia em 2 tomas; se necessário, 200 mg 2×/dia.
Espondilite anquilosante: 200 mg/dia em 1–2 tomas; se necessário, 400 mg/dia.
Máx. 400 mg/dia (todas as indicações).
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Hipersensibilidade a sulfonamidas; doença cardiovascular estabelecida; IC NYHA II–IV; úlcera ativa; ClCr <30; IH grave.
  - RCM/FT: "En el embarazo y en mujeres con potencial para concebir, salvo que utilicen un método efectivo de contracepción... Lactancia... Enfermedad inflamatoria intestinal."
  - Proposto: Hipersensibilidade ao celecoxib ou a sulfonamidas; úlcera péptica ou hemorragia GI ativas; asma, rinite aguda, pólipos nasais, angioedema ou urticária após AAS/AINE; gravidez e mulheres com potencial para engravidar sem contraceção eficaz; amamentação; IH grave (albumina <25 g/L ou Child-Pugh >10); ClCr <30; doença inflamatória intestinal; IC NYHA II–IV; doença coronária, arterial periférica ou cerebrovascular estabelecidas.
- `gr` [Erro clínico; secção 4.3/4.6]
  - Versão anterior da ficha: Contraindicado no 3.º trimestre; evitar.
  - RCM/FT: "En el embarazo y en mujeres con potencial para concebir, salvo que utilicen un método efectivo de contracepción... Se ha demostrado que celecoxib causa malformaciones en las dos especies animales estudiadas"
  - Proposto: Contraindicado na gravidez e em mulheres com potencial para engravidar sem contraceção eficaz (malformações em duas espécies animais).
- `al` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Lactancia (ver secciones 4.6 y 5.3)." (contraindicado)
  - Proposto: Contraindicado.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## meloxicam (edicao/g09.json)

Fonte: Movalis 15 mg comprimidos; nreg 61076; FT de 19-07-2023; https://cima.aemps.es/cima/dochtml/ft/61076/FT_61076.html.

Conforme com o RCM:
- ir: hemodiálise máx. 7,5 mg/dia; IR grave não dialisada contraindicada (4.2/4.3)
- ih: grave contraindicado (4.3); ped ≥16 anos (4.1/4.3)
- gr: 3.º trimestre contraindicado (4.3)
- pos: 7,5–15 mg 1×/dia

A confirmar no RCM:
- ea e intx: não comparados em detalhe (4.5, 4.8)

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: 7,5–15 mg 1×/dia.
  - RCM/FT: "Crisis agudas de osteoartrosis: 7,5 mg/día... Artritis reumatoide, espondilitis anquilosante: 15 mg/día... NO SOBREPASAR LA DOSIS DE 15 MG/DÍA... pacientes de edad avanzada... 7,5 mg al día"
  - Proposto: Agudização de artrose: 7,5 mg/dia; se necessário, 15 mg/dia.
Artrite reumatoide e espondilite anquilosante: 15 mg/dia (pode reduzir-se a 7,5 mg/dia).
Idosos (tratamento prolongado) e doentes com risco aumentado de reações adversas: iniciar com 7,5 mg/dia.
Máx. 15 mg/dia, em toma única.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Como outros AINE; IR grave não dialisada.
  - RCM/FT: "hipersensibilidad... tercer trimestre del embarazo... niños y adolescentes menores de 16 años... antecedentes de hemorragia o perforación gastrointestinal... insuficiencia hepática grave; insuficiencia renal grave no dializada; ...antecedentes de hemorragia cerebrovascular u otros trastornos hemorrágicos; insuficiencia cardiaca grave."
  - Proposto: Hipersensibilidade ao meloxicam ou a outros AINE/AAS; asma, pólipos nasais, angioedema ou urticária após AAS/AINE; úlcera/hemorragia GI ativa ou recidivante, ou antecedentes de hemorragia/perfuração GI associadas a AINE; hemorragia cerebrovascular ou outras perturbações hemorrágicas; IC grave; IH grave; IR grave não dialisada; <16 anos; 3.º trimestre da gravidez.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "no se recomienda la administración en mujeres durante la lactancia materna."
  - Proposto: Não se recomenda (os AINE passam para o leite materno).

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## indometacina (edicao/g09.json)

Fonte: Inacid 25 mg cápsulas duras; nreg 40537; FT de 19-02-2024; https://cima.aemps.es/cima/dochtml/ft/40537/FT_40537.html.

Conforme com o RCM:
- pos: 25–50 mg 2–3×/dia e máx. 200 mg/dia; gota 50 mg 8/8 h (4.2)
- gr: 3.º trimestre contraindicado (4.3)

A confirmar no RCM:
- marcas "Indocid (confirmar)": a marca da FT consultada é Inacid (Espanha); confirmar nome comercial em Portugal
- ea ("mais cefaleia, tonturas, confusão") e prec "evitar em idosos": não comparados em detalhe (4.4, 4.8)
- ci dos supositórios (proctite): não consta da FT de cápsulas

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Gota aguda; artrites inflamatórias; cefaleias responsivas à indometacina (hemicrânia paroxística, hemicrânia contínua); pericardite (alternativa).
  - RCM/FT: "estadíos activos en enfermedades reumáticas crónicas inflamatorias tales como artritis reumatoide, espondiloartritis anquilosante y osteoartritis. ...ataque agudo de gota. ...procesos musculoesqueléticos agudos... inflamaciones, dolor y tumefacciones postraumáticas."
  - Proposto: Fases ativas de doenças reumáticas inflamatórias crónicas (artrite reumatoide, espondilite anquilosante, artrose); ataque agudo de gota; processos musculoesqueléticos agudos; inflamação, dor e tumefação pós-traumáticas; cefaleias responsivas à indometacina (hemicrânia paroxística, hemicrânia contínua) e pericardite (alternativa) (não constam do RCM consultado; confirmar).
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: 25–50 mg 2–3×/dia (máx. 150–200 mg/dia). Gota: 50 mg 3×/dia até alívio.
  - RCM/FT: "25 mg cada 8-12 horas, y se puede incrementar progresivamente en 25-50 mg a intervalos semanales... máxima de 200 mg/día." / gota: "50 mg cada 8 horas" / agudos: "25 mg cada 6-8 horas... (1-2 semanas)"
  - Proposto: Reumatismo inflamatório crónico (artrite reumatoide, espondilite, artrose): 25 mg de 8/8 a 12/12 h; aumentar 25–50 mg por semana; máx. 200 mg/dia.
Gota aguda: 50 mg de 8/8 h até remissão; máx. 200 mg/dia.
Processos musculoesqueléticos agudos: 25 mg de 6/6 a 8/8 h durante 1–2 semanas.
- `ir` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Evitar em IR moderada/grave.
  - RCM/FT: "En pacientes con insuficiencia renal avanzada no se recomienda la utilización de Inacid, y en caso de insuficiencia renal aguda se recomienda su suspensión hasta la recuperación de la función renal"
  - Proposto: Evitar em IR avançada; suspender em IR aguda até recuperação da função renal.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Como outros AINE; supositórios: proctite ou hemorragia retal recente.
  - RCM/FT: "Antecedentes de asma, urticaria o rinitis tras... AINEs... Tercer trimestre de la gestación y lactancia. Tratamiento del dolor perioperatorio en el caso de revascularización coronaria con injerto (CABG). Niños menores de 14 años."
  - Proposto: Hipersensibilidade; asma, urticária ou rinite após AAS/AINE; úlcera/hemorragia GI ativa ou recidivante, ou antecedentes de hemorragia/perfuração associadas a AINE; IC grave; 3.º trimestre da gravidez e amamentação; dor perioperatória em cirurgia de revascularização coronária (CABG); <14 anos. Supositórios: proctite ou hemorragia retal recente (não consta do RCM consultado; confirmar).
- `ped` [Erro clínico; secção 4.2/4.3]
  - Versão anterior da ficha: Uso especializado.
  - RCM/FT: "Inacid está contraindicado en niños menores de 14 años (ver sección 4.3)."
  - Proposto: Contraindicada <14 anos.
- `al` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Tercer trimestre de la gestación y lactancia." (contraindicado)
  - Proposto: Contraindicada.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## nimesulida (edicao/g09.json)

**Estado: sem fonte (não validada).**

A confirmar no RCM:
- Sem fonte: nimesulida não tem medicamento autorizado no CIMA (pesquisa por nome e por princípio ativo sem resultados) nem RCM centralizado na EMA. Fica "não validada"; sem propostas. Sugere-se confirmar no RCM português a posologia (100 mg 2×/dia, máx. 15 dias), as restrições de uso (2.ª linha, hepatotoxicidade) e a idade mínima (12 anos)

## metotrexato (edicao/g09.json)

Fonte: Metotrexato Semanal Wyeth 2,5 mg comprimidos (via oral, uso semanal; coriocarcinoma: Metotrexato Wyeth 2,5 mg, nreg 40698, mesmo texto de contraindicações e ajuste renal); nreg 85482; FT de 31-08-2026; https://cima.aemps.es/cima/dochtml/ft/85482/FT_85482.html.

Conforme com o RCM:
- ped AIJ: 10–15 mg/m²/semana por via oral (4.2)
- gr: contraindicado em indicações não oncológicas (4.3)
- ci: IR grave (ClCr <30), alcoolismo, discrasias, imunodeficiência, infeções graves, estomatite/úlcera GI, lactação (4.3)

A confirmar no RCM:
- pos SC ("SC se intolerância..."): a FT consultada é de comprimidos orais; a via SC (Metoject, genéricos injetáveis) deve ser confirmada no RCM da formulação injetável
- prec (ácido fólico 5 mg/semana; hemograma/creatinina/transaminases cada 2–4 semanas): não confirmado nas secções lidas (4.4/4.5); a FT refere ácido fólico/folínico em 4.2
- ind "doença de Crohn e outras (off-label)": não consta do RCM; manter com a etiqueta

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Artrite reumatoide; artrite psoriática; psoríase; doença de Crohn; outras doenças inflamatórias (off-label); neoplasias (doses altas, uso especializado).
  - RCM/FT: "artritis reumatoide activa y grave... formas poliartríticas de artritis idiopática juvenil... psoriasis discapacitante recalcitrante grave... artritis psoriásica grave... artritis reactiva... leucemias agudas... linfomas" (40698: "neoplasia trofoblástica gestacional (coriocarcinoma)")
  - Proposto: Artrite reumatoide ativa e grave; artrite idiopática juvenil poliarticular; psoríase grave recalcitrante e artrite psoriática grave; artrite reativa; leucemia aguda linfoblástica e linfomas; neoplasia trofoblástica gestacional (doses orais, uso especializado). Doença de Crohn e outras doenças inflamatórias (não constam do RCM consultado; confirmar).
- `pos` [Erro clínico; secção 4.2]
  - Versão anterior da ficha: Artrite reumatoide: 7,5–15 mg 1×/semana, aumentar até 20–25 mg/semana (SC se intolerância ou resposta insuficiente).
Psoríase: 7,5–25 mg/semana.
  - RCM/FT: "la dosis óptima está entre 7,5 y 15 mg, no debiendo exceder de 20 mg semanales." (AR) / "no deberá superar una dosis semanal de 25 mg" (psoriasis)
  - Proposto: Artrite reumatoide: 7,5 mg 1×/semana; aumentar 2,5 mg/semana conforme resposta; dose ótima 7,5–15 mg; máx. 20 mg/semana por via oral (via SC se intolerância ou resposta insuficiente: não consta do RCM consultado; confirmar).
Psoríase e artrite psoriática: 7,5 mg 1×/semana; aumento gradual; geralmente máx. 25 mg/semana (>20 mg/semana: maior toxicidade, sobretudo mielossupressão).
Artrite reativa: 7,5–20 mg 1×/semana.
Dose SEMANAL única: indicar o dia da semana na receita.
- `ir` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: ClCr 60–79: reduzir 25%; 30–59: reduzir 50%; <30: contraindicado.
  - RCM/FT: "Aclaramiento de creatinina (ml/min) >60: 100%; 30-59: 50%; <30: No se debe administrar metotrexato" (dosis <100 mg/m2)
  - Proposto: ClCr 60–89: sem ajuste; 30–59: 50% da dose; <30: contraindicado.
- `ih` [Desatualizado/incompleto; secção 4.2/4.3]
  - Versão anterior da ficha: Contraindicado em IH significativa.
  - RCM/FT: "Metotrexato está contraindicado si el valor de bilirrubina es mayor de 5 mg/dl (85,5 µmol/l)"; "con gran precaución en pacientes con enfermedad hepática previa o actual significativa, especialmente si es debida al alcohol."
  - Proposto: Contraindicado se bilirrubina >5 mg/dL; precaução máxima em doença hepática significativa, sobretudo alcoólica.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: IR grave (ClCr <30); IH grave; abuso de álcool; discrasias sanguíneas; imunodeficiência; infeções graves; gravidez e aleitamento; úlceras orais ou GI ativas.
  - RCM/FT: "Insuficiencia hepática (bilirrubina sérica > 5 mg/dl)... Alcoholismo... Vacunación concomitante de vacuna de microorganismos vivos atenuados... en el caso de indicaciones no oncológicas: Embarazo"
  - Proposto: Hipersensibilidade; IH (bilirrubina >5 mg/dL); alcoolismo; IR grave (ClCr <30); discrasias sanguíneas pré-existentes; imunodeficiência; infeções graves (tuberculose, VIH); estomatite, úlceras orais ou doença ulcerosa GI ativa; amamentação; vacinas vivas atenuadas; gravidez (indicações não oncológicas).
- `ped` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Artrite idiopática juvenil: 10–15 mg/m²/semana.
  - RCM/FT: "Posología en niños ≥ 3 años y adolescentes con formas poliartríticas de artritis idiopática juvenil: 10-15 mg/m2... una vez por semana... casos refractarios... 15-20 mg/m2"
  - Proposto: Artrite idiopática juvenil poliarticular (≥3 anos): 10–15 mg/m² 1×/semana por via oral; casos refratários até 15–20 mg/m²/semana; em unidade especializada.
- `al` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Lactancia (ver sección 4.6)." (contraindicado)
  - Proposto: Contraindicado.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## leflunomida (edicao/g09.json)

Fonte: RCM Arava (EMA, Anexo I), https://www.ema.europa.eu/pt/documents/product-information/arava-epar-product-information_pt.pdf. Data de revisão: não indicada no documento.

Conforme com o RCM:
- ind: artrite reumatoide e artrite psoriática ativas (4.1)
- ih: contraindicada (4.3 "disfunção hepática")
- ped: não recomendada <18 anos (4.2)
- intx: metotrexato, varfarina (↑ tempo de protrombina), colestiramina/carvão ativado (4.5)

A confirmar no RCM:
- ea: lista coerente com 4.8 (hipertensão, diarreia, náuseas, alopécia, perda de peso, leucopenia, parestesia); neuropatia periférica, pneumonite intersticial e hepatotoxicidade não verificadas linha a linha em 4.8/4.4

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: 10–20 mg 1×/dia (dose de carga não habitual atualmente).
  - RCM/FT: "a terapêutica com leflunomida é normalmente iniciada com uma dose de carga de 100 mg, uma vez por dia, durante 3 dias. A omissão da dose de carga pode diminuir o risco de acontecimentos adversos"
  - Proposto: Artrite reumatoide: dose de carga habitual 100 mg 1×/dia durante 3 dias (a omissão pode reduzir os efeitos adversos); manutenção 10–20 mg 1×/dia.
Artrite psoriática: carga 100 mg 1×/dia durante 3 dias; manutenção 20 mg 1×/dia.
- `ir` [Erro clínico; secção 4.2/4.3]
  - Versão anterior da ficha: Não recomendada em IR moderada/grave.
  - RCM/FT: "Doentes com insuficiência renal moderada a grave, dado não haver experiência clínica suficiente neste grupo de doentes" (contraindicação); "Não se recomenda ajustamento da dose em doentes com insuficiência renal ligeira."
  - Proposto: IR ligeira: sem ajuste; moderada a grave: contraindicada.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: IH; imunodeficiência grave; mielossupressão; infeções graves; IR moderada/grave; gravidez (e mulheres sem contraceção eficaz).
  - RCM/FT: "Doentes com hipoproteinémia grave, por exemplo no síndrome nefrótico"; "Mulheres a amamentar"; "Hipersensibilidade (sobretudo na presença de antecedentes de síndrome de Stevens-Johnson, necrose epidérmica tóxica ou eritema multiforme)"
  - Proposto: Hipersensibilidade à leflunomida, à teriflunomida ou aos excipientes (sobretudo com antecedentes de SSJ, NET ou eritema multiforme); disfunção hepática; imunodeficiência grave (ex.: SIDA); insuficiência medular óssea ou citopenias significativas não relacionadas com a doença; infeções graves; IR moderada a grave; hipoproteinémia grave (ex.: síndrome nefrótico); gravidez e mulheres em idade fértil sem contraceção eficaz (durante o tratamento e enquanto o metabolito ativo >0,02 mg/L); amamentação.
- `prec` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Semivida muito longa (metabolito ativo): para engravidar ou em toxicidade, procedimento de eliminação com colestiramina. Hemograma, transaminases e PA regulares.
  - RCM/FT: "Devem ser controlados a alanina aminotransferase (ALT)... e hemograma completo... antes do início do tratamento... de 2 em 2 semanas durante os primeiros seis meses de tratamento, e de 8 em 8 semanas posteriormente"; 4.4: "8 g de colestiramina 3 vezes por dia durante 11 dias"
  - Proposto: Semivida muito longa do metabolito ativo: para engravidar ou em toxicidade, procedimento de eliminação com colestiramina (8 g 3×/dia durante 11 dias) ou carvão ativado. ALT e hemograma completo antes de iniciar, de 2 em 2 semanas nos primeiros 6 meses e de 8 em 8 semanas depois; vigiar a PA.
- `gr` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: Contraindicada.
  - RCM/FT: "O Arava está contraindicado durante a gravidez... As mulheres em idade fértil deverão utilizar métodos contraceptivos eficazes durante e até 2 anos após o tratamento... ou até 11 dias após o tratamento (ver período de washout abreviado)"
  - Proposto: Contraindicada. Contraceção eficaz durante o tratamento e até 2 anos depois, ou até 11 dias após procedimento de eliminação (colestiramina ou carvão ativado), com confirmação por 2 doseamentos (<0,02 mg/L) separados por ≥14 dias.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "mulheres que amamentam não devem ser tratadas com leflunomida."
  - Proposto: Contraindicada (leflunomida e metabolitos excretam-se no leite em animais).

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## febuxostate (edicao/g09.json)

Fonte: RCM Adenuric (EMA, Anexo I), https://www.ema.europa.eu/pt/documents/product-information/adenuric-epar-product-information_pt.pdf. Data de revisão: não indicada no documento.

Conforme com o RCM:
- ped: não recomendado <18 anos (4.2)
- ir: sem ajuste em ligeira/moderada; <30 mL/min eficácia e segurança não completamente avaliadas (4.2)
- pos gota: 80 mg 1×/dia, 120 mg se urato >6 mg/dL após 2–4 semanas (4.2)
- prec: profilaxia de crises ≥6 meses (4.2); ea: CARES/FAST (4.4)

A confirmar no RCM:
- Sem diferenças em prec quanto a evitar em doença CV grave: o RCM diz "O tratamento deste grupo de doentes deve ser realizado cuidadosamente e deve ser monitorizado regularmente" (4.4) e não "evitar"; formulação conservadora da versão anterior da ficha aceitável, mas confirmar

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Hiperuricemia crónica com deposição de uratos (gota); prevenção da hiperuricemia na síndrome de lise tumoral (120 mg).
  - RCM/FT: "Tratamento de hiperuricémia crónica em quadros clínicos nos quais já tenha ocorrido deposição de urato... prevenção e tratamento da hiperuricémia em doentes adultos submetidos a quimioterapia para neoplasias hematológicas em risco intermédio a elevado de Síndrome de Lise Tumoral (SLT)."
  - Proposto: Hiperuricemia crónica com deposição de uratos (história ou presença de tofos e/ou artrite gotosa); prevenção e tratamento da hiperuricemia em adultos sob quimioterapia por neoplasias hematológicas com risco intermédio a elevado de síndrome de lise tumoral.
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: 80 mg 1×/dia; aumentar a 120 mg se ácido úrico >6 mg/dL após 2–4 semanas.
  - RCM/FT: "Síndrome de Lise Tumoral: A dose oral recomendada de ADENURIC é de 120 mg uma vez ao dia... iniciado dois dias antes do início da terapêutica citotóxica e continuado durante um mínimo de 7 dias; ... até 9 dias"
  - Proposto: Gota: 80 mg 1×/dia; se urato >6 mg/dL (357 µmol/L) após 2–4 semanas, 120 mg 1×/dia.
Síndrome de lise tumoral: 120 mg 1×/dia, iniciar 2 dias antes da quimioterapia e manter ≥7 dias (até 9, conforme a duração da quimioterapia).
- `ci` [Desatualizado/incompleto; secção 4.3/4.5]
  - Versão anterior da ficha: Associação com azatioprina ou mercaptopurina.
  - RCM/FT: 4.3: "Hipersensibilidade à substância ativa ou a qualquer um dos excipientes"; 4.5: "não se recomenda o seu uso concomitante" (mercaptopurina/azatioprina)
  - Proposto: Hipersensibilidade ao febuxostato ou aos excipientes. Azatioprina e mercaptopurina: uso concomitante não recomendado (se inevitável, reduzir a dose destas para ≤20%).
- `intx` [Desatualizado/incompleto; secção 4.5]
  - Versão anterior da ficha: Azatioprina e mercaptopurina (toxicidade grave; contraindicado); teofilina.
  - RCM/FT: "A administração simultânea de febuxostate 80 mg e teofilina 400 mg... O febuxostate 80 mg pode ser utilizado em doentes tratados em simultâneo com teofilina sem risco"; "a dose de mercaptopurina/azatioprina deve ser reduzida para 20% ou menos"
  - Proposto: Azatioprina e mercaptopurina (mielotoxicidade; uso concomitante não recomendado; se inevitável, reduzir a dose destas para 20% ou menos).
- `ih` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Ligeira: máx. 80 mg; moderada/grave: não estudado.
  - RCM/FT: "A dose recomendada em doentes com disfunção hepática ligeira é de 80 mg. A informação disponível de doentes com disfunção hepática moderada é limitada."; "não foram estudadas em doentes com disfunção hepática grave (Classe C de Child Pugh)"
  - Proposto: Ligeira (Child-Pugh A): 80 mg/dia; moderada: informação limitada; grave (Child-Pugh C): não estudado.
- `gr` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: Não recomendado.
  - RCM/FT: "O febuxostate não deve ser utilizado durante a gravidez."
  - Proposto: Não deve ser utilizado (dados humanos muito limitados).
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "O febuxostate não deve ser utilizado durante a amamentação."
  - Proposto: Não deve ser utilizado (excreção no leite em animais; risco para o lactente não excluído).

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## acido-alendronico (edicao/g09.json)

Fonte: Fosamax Semanal 70 mg comprimidos; nreg 63955; FT de 20-09-2024; https://cima.aemps.es/cima/dochtml/ft/63955/FT_63955.html.

Conforme com o RCM:
- pos: 70 mg 1×/semana; ir: ClCr <35 não recomendado (4.2); ped: não utilizar <18 anos (4.2)
- ci: anomalias esofágicas, incapacidade de permanecer 30 min de pé/sentado, hipocalcemia (4.3)

A confirmar no RCM:
- ind (osteoporose masculina e induzida por corticoides) e pos "10 mg/dia": não constam da FT de Fosamax Semanal 70 mg (apenas osteoporose pós-menopáusica); dependem da formulação diária/associação Fosavance
- prec (jejum, copo de água, 30 min de pé) coerente com 4.2; avaliação dentária e pausa a 5 anos: "sobretudo tras 5 o más años de uso" (4.2)

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Anomalias do esófago que atrasam o esvaziamento (estenose, acalasia); incapacidade de permanecer de pé ou sentado 30 min; hipocalcemia; ClCr <35.
  - RCM/FT: "Hipersensibilidad al principio activo... Anormalidades esofágicas... Imposibilidad de permanecer en posición sentada erguida o en bipedestación durante al menos 30 minutos. Hipocalcemia." (4.2: "no está recomendado... aclaramiento de creatinina sea menor de 35 ml/min")
  - Proposto: Hipersensibilidade; anomalias do esófago que atrasam o esvaziamento (estenose, acalasia); incapacidade de permanecer de pé ou sentado durante 30 min; hipocalcemia. ClCr <35: não recomendado (ver IR).
- `gr` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: Contraindicado.
  - RCM/FT: "No se debe utilizar FOSAMAX Semanal durante el embarazo."
  - Proposto: Não deve ser utilizado na gravidez.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "FOSAMAX Semanal no se debe utilizar durante la lactancia."
  - Proposto: Não deve ser utilizado durante a amamentação.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## risedronato (edicao/g09.json)

Fonte: Actonel Semanal 35 mg comprimidos revestidos; nreg 65167; FT de 04-11-2024; https://cima.aemps.es/cima/dochtml/ft/65167/FT_65167.html.

Conforme com o RCM:
- ir: ClCr <30 contraindicado (4.2/4.3)
- pos 35 mg 1×/semana (4.2); ped: não recomendado (4.2)
- ci: hipocalcemia, gravidez, ClCr <30 (4.3)

A confirmar no RCM:
- ind (osteoporose induzida por corticoides, doença de Paget) e pos "5 mg/dia": a FT de 35 mg só inclui osteoporose pós-menopáusica e masculina; as restantes dependem de outras formulações (Actonel 5 mg e 30 mg): a confirmar

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Hipocalcemia; ClCr <30; gravidez.
  - RCM/FT: "Hipersensibilidad al principio activo... Hipocalcemia... Embarazo y lactancia. Insuficiencia renal grave (aclaramiento de creatinina <30 ml/min)."
  - Proposto: Hipersensibilidade; hipocalcemia; gravidez e amamentação; IR grave (ClCr <30).
- `al` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Embarazo y lactancia." (contraindicado)
  - Proposto: Contraindicado.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## acido-zoledronico (edicao/g09.json)

Fonte: RCM Aclasta e RCM Zometa (EMA, Anexo I), https://www.ema.europa.eu/pt/documents/product-information/aclasta-epar-product-information_pt.pdf. Data de revisão: não indicada no documento.

Conforme com o RCM:
- ih: sem ajuste (Aclasta 4.2)
- pos osteoporose: 5 mg IV 1×/ano, perfusão ≥15 min (Aclasta 4.2); hipercalcemia 4 mg dose única; prevenção de complicações ósseas 4 mg de 3 em 3 a 4 em 4 semanas (Zometa 4.2)
- ir oncologia: doses 3,5/3,3/3,0 mg para ClCr 50–60/40–49/30–39 (Zometa 4.2)

A confirmar no RCM:
- rcm: a ficha cobre dois RCM (Aclasta e Zometa) e o campo `rcm` admite uma ligação; proposta a do Aclasta, com a de Zometa referida em `fonte`. O RG deve decidir se se desdobra a ficha
- prec "Paracetamol reduz reação de fase aguda": não verificado em 4.4/4.8

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Osteoporose (5 mg anual); doença de Paget; prevenção de eventos ósseos em metástases ósseas e mieloma; hipercalcemia maligna (4 mg).
  - RCM/FT: Aclasta: "Tratamento da osteoporose... em mulheres pós-menopáusicas... em homens adultos... associada à terapêutica sistémica de longa duração com glucocorticoides... doença óssea de Paget em adultos"; Zometa: "Prevenção de complicações ósseas... em doentes adultos com neoplasias em estado avançado com envolvimento ósseo. Tratamento de... hipercalcemia induzida por tumores"
  - Proposto: Aclasta (5 mg): osteoporose pós-menopáusica e em homens com risco elevado de fratura (incluindo fratura recente da anca); osteoporose associada a glucocorticoides sistémicos de longa duração; doença de Paget do osso.
Zometa (4 mg): prevenção de complicações ósseas em neoplasias avançadas com envolvimento ósseo (incl. mieloma); hipercalcemia induzida por tumores.
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Osteoporose: 5 mg IV 1×/ano (≥15 min).
Hipercalcemia maligna: 4 mg IV em 15 min.
Metástases ósseas: 4 mg cada 3–4 semanas (ajuste renal).
  - RCM/FT: Aclasta: "uma perfusão intravenosa única de 5 mg... Paget... suplementos de cálcio... pelo menos 500 mg de cálcio elementar duas vezes por dia, durante, pelo menos, os 10 dias subsequentes"; Zometa: "suplemento diário de 500 mg de cálcio e 400 UI de vitamina D"
  - Proposto: Osteoporose: 5 mg IV 1×/ano (perfusão ≥15 min); doente bem hidratado; cálcio e vitamina D adequados.
Doença de Paget: 5 mg IV em perfusão única; cálcio elementar ≥500 mg 2×/dia nos 10 dias seguintes; retratamento possível após ≥1 ano.
Hipercalcemia maligna: 4 mg IV em dose única (≥15 min).
Prevenção de complicações ósseas: 4 mg IV de 3 em 3 a 4 em 4 semanas; cálcio 500 mg e vitamina D 400 UI/dia por via oral.
- `ir` [Formato; secção 4.2]
  - Versão anterior da ficha: Osteoporose: ClCr <35 contraindicado. Oncologia: ClCr 50–60 3,5 mg; 40–49 3,3 mg; 30–39 3 mg; <30 não recomendado.
  - RCM/FT: Aclasta: "contraindicado em doentes com depuração da creatinina < 35 ml/min"; Zometa: "> 60: 4,0 mg; 50–60: 3,5 mg; 40–49: 3,3 mg; 30–39: 3,0 mg"; "CLcr < 30 ml/min" não se recomenda
  - Proposto: Osteoporose/Paget (Aclasta): ClCr ≥35: sem ajuste; <35: contraindicado. Oncologia (Zometa): ClCr >60: 4 mg; 50–60: 3,5 mg; 40–49: 3,3 mg; 30–39: 3 mg; <30: não recomendado (prevenção de complicações ósseas).
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Hipocalcemia; ClCr <35 (Aclasta); gravidez.
  - RCM/FT: Aclasta: "Hipersensibilidade... a qualquer bifosfonato... hipocalcemia... depuração da creatinina < 35 ml/min... Durante a gravidez e aleitamento"; Zometa: "Hipersensibilidade... a outros bifosfonatos... Amamentação"
  - Proposto: Hipersensibilidade ao ácido zoledrónico ou a outros bifosfonatos; hipocalcemia e ClCr <35 (Aclasta); gravidez (Aclasta); amamentação.
- `gr` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: Contraindicado.
  - RCM/FT: Aclasta: "está contraindicado durante a gravidez"; Zometa: "não deve ser utilizado durante a gravidez. As mulheres com potencial para engravidar devem ser aconselhadas a evitar uma gravidez."
  - Proposto: Contraindicado (Aclasta); não deve ser utilizado (Zometa). Evitar gravidez em mulheres com potencial para engravidar.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Aclasta está contraindicado durante a amamentação"; "Zometa está contraindicado em mulheres a amamentar"
  - Proposto: Contraindicado.
- `ped` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Uso especializado.
  - RCM/FT: Aclasta: "não deve ser utilizado em crianças e adolescentes com menos de 18 anos"; Zometa: "não pode ser feita qualquer recomendação posológica."
  - Proposto: Não deve ser utilizado <18 anos (sem recomendação posológica).

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## denosumab (edicao/g09.json)

Fonte: RCM Prolia e RCM Xgeva (EMA, Anexo I), https://www.ema.europa.eu/pt/documents/product-information/prolia-epar-product-information_pt.pdf. Data de revisão: não indicada no documento.

Conforme com o RCM:
- ir: sem ajuste de dose; vigiar cálcio em IR grave (Prolia 4.2: "Não é necessário fazer ajustes da dose"; risco de hipocalcemia em TFG <30 em 4.4)
- ih: segurança e eficácia não estudadas (Prolia 4.2)
- pos: 60 mg SC de 6 em 6 meses; 120 mg SC de 4 em 4 semanas (4.2)
- ped: Prolia não utilizar <18 anos; Xgeva só adolescentes com maturidade esquelética e tumor de células gigantes (4.2)

A confirmar no RCM:
- pos "sem atrasos >4 semanas": não consta das secções 4.2 lidas; manter com a etiqueta "(não consta do RCM; confirmar)"
- ea: não verificado linha a linha em 4.8

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Osteoporose pós-menopáusica e masculina, incluindo induzida por corticoides (60 mg); prevenção de eventos ósseos em metástases e tumor de células gigantes (120 mg).
  - RCM/FT: Prolia: "osteoporose em mulheres na pós-menopausa e em homens com um risco aumentado de fraturas... perda óssea associada à ablação hormonal em homens com cancro da próstata... terapêutica adrenocorticosteroide sistémica a longo prazo"; Xgeva: "Prevenção de acontecimentos ósseos... doenças malignas avançadas que envolvem o osso... tumor de células gigantes do osso"
  - Proposto: Prolia (60 mg): osteoporose pós-menopáusica e masculina com risco aumentado de fratura; perda óssea associada a ablação hormonal no cancro da próstata; perda óssea associada a corticoterapia sistémica prolongada.
Xgeva (120 mg): prevenção de acontecimentos ósseos em adultos com doenças malignas avançadas que envolvem o osso; tumor de células gigantes do osso irressecável (adultos e adolescentes com maturidade esquelética).
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Osteoporose: 60 mg SC cada 6 meses (sem atrasos >4 semanas).
Oncologia: 120 mg SC cada 4 semanas.
  - RCM/FT: Prolia: "60 mg... uma vez de 6 em 6 meses"; Xgeva: "doses adicionais de 120 mg nos dias 8 e 15 do tratamento do primeiro mês" (tumor de células gigantes); "suplementos de pelo menos 500 mg de cálcio e 400 UI de vitamina D"
  - Proposto: Osteoporose (Prolia): 60 mg SC de 6 em 6 meses (sem atrasos >4 semanas: não consta do RCM; confirmar); suplementos de cálcio e vitamina D.
Oncologia (Xgeva): 120 mg SC de 4 em 4 semanas; tumor de células gigantes: doses adicionais de 120 mg nos dias 8 e 15 do 1.º mês; cálcio ≥500 mg e vitamina D 400 UI/dia, salvo hipercalcemia.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Hipocalcemia.
  - RCM/FT: Prolia: "Hipersensibilidade... Hipocalcemia"; Xgeva: "Hipocalcemia grave, não tratada... Lesões não cicatrizadas resultantes de cirurgia dentária ou oral."
  - Proposto: Hipersensibilidade; hipocalcemia (Prolia; Xgeva: hipocalcemia grave não tratada); lesões não cicatrizadas de cirurgia dentária ou oral (Xgeva).
- `gr` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: Contraindicado.
  - RCM/FT: "Prolia não é recomendado durante a gravidez e em mulheres com potencial para engravidar que não utilizam métodos contraceptivos. As mulheres devem ser aconselhadas a não engravidar durante e pelo menos 5 meses após tratamento"
  - Proposto: Não recomendado na gravidez nem em mulheres com potencial para engravidar sem contraceção; evitar gravidez durante e ≥5 meses após o tratamento (RCM: não é uma contraindicação).
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Tem de ser tomada uma decisão sobre a descontinuação da amamentação ou a abstenção da terapêutica com Prolia tendo em conta o benefício da amamentação"
  - Proposto: Desconhece-se se é excretado no leite; decidir entre suspender a amamentação ou o tratamento, ponderando benefício para o lactente e para a mulher.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## colecalciferol (edicao/g09.json)

Fonte: Colecalciferol Normon 10.000 UI/mL gotas orais em solução; nreg 89368; FT de 20-02-2024; https://cima.aemps.es/cima/dochtml/ft/89368/FT_89368.html.

Conforme com o RCM:
- ind: prevenção/tratamento da deficiência de vitamina D e adjuvante na osteoporose (4.1)
- ped: prevenção 400 UI/dia em 0–11 anos (4.2)
- ih: sem ajuste (4.2)

A confirmar no RCM:
- pos "Deficiência: 50 000 UI/semana durante 6–8 semanas (ou 6000 UI/dia)": a FT de gotas indica "La dosis diaria no debería exceder las 4.000 UI" e inicia o tratamento com 800 UI/dia; os esquemas de dose alta são de outras apresentações (25 000 UI, 50 000 UI) ou orientações clínicas: a confirmar no RCM do produto prescrito
- marcas "Dedrogyl (calcifediol)": calcifediol não é colecalciferol; avaliar ficha própria (marcas não alteradas por esta revisão)
- prec (doses únicas ≥300 000 UI): não verificado em 4.4
- int: sem alterações propostas

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Hipercalcemia; hipercalciúria grave; litíase cálcica; hipervitaminose D.
  - RCM/FT: "Hipersensibilidad... Hipercalcemia o hipercalciuria. Hipervitaminosis D. Cálculos renales (nefrolitiasis, nefrocalcinosis en pacientes con hipercalcemia crónica). Insuficiencia renal grave."
  - Proposto: Hipersensibilidade; hipercalcemia ou hipercalciúria; hipervitaminose D; litíase renal (nefrolitíase, nefrocalcinose); IR grave.
- `ir` [Desatualizado/incompleto; secção 4.2/4.3]
  - Versão anterior da ficha: Na DRC avançada a ativação renal está comprometida (considerar calcitriol/alfacalcidol conforme PTH e fósforo).
  - RCM/FT: "Pacientes con insuficiencia renal leve o moderada: no se requiere ajuste específico. Colecalciferol no debe utilizarse en pacientes con insuficiencia renal grave."
  - Proposto: IR ligeira a moderada: sem ajuste; grave: não utilizar (considerar calcitriol/alfacalcidol na DRC avançada, conforme PTH e fósforo; não consta do RCM; confirmar).
- `ped` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Lactentes: 400 UI/dia no 1.º ano.
  - RCM/FT: "0 a 11 años... 2 gotas (400 UI) por día... 12 a 18 años... 600-800 UI por día... no debería exceder de 1.000 UI al día para niños menores de 1 año, 2.000 UI al día para niños de 1 a 10 años y 4.000 UI al día para adolescentes > 11 años."
  - Proposto: Prevenção: 0–11 anos 400 UI/dia; 12–18 anos 600–800 UI/dia. Tratamento da deficiência: ajustar por 25(OH)D; máx. 1000 UI/dia (<1 ano), 2000 UI/dia (1–10 anos), 4000 UI/dia (>11 anos).
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "Si es necesario, se puede prescribir vitamina D3 en mujeres en período de lactancia... cuando se prescriba vitamina D3 a un lactante, el médico debe tener en cuenta la dosis adicional... que está tomando la madre."
  - Proposto: Pode ser utilizado se necessário; ter em conta a vitamina D que o lactente recebe do leite materno ao prescrever-lhe suplemento. Não substitui a suplementação do recém-nascido.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## calcitriol (edicao/g09.json)

Fonte: Rocaltrol 0,25 µg cápsulas moles; nreg 55973; FT de 02-09-2021; https://cima.aemps.es/cima/dochtml/ft/55973/FT_55973.html.

Conforme com o RCM:
- pos: 0,25 µg/dia ou em dias alternados, aumento de 0,25 µg a cada 2–4 semanas, manutenção 0,5–1 µg/dia (osteodistrofia renal, 4.2)
- gr: usar só se os benefícios superarem os riscos (4.6)

A confirmar no RCM:
- int (tiazidas, digoxina, quelantes com magnésio): não comparados (4.5)
- ea: não comparados (4.8)

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Hiperparatiroidismo secundário na DRC; hipoparatiroidismo; raquitismo dependente da vitamina D.
  - RCM/FT: "osteodistrofia renal, en pacientes con insuficiencia renal crónica... Hipoparatiroidismo postquirúrgico... idiopático. Pseudohipoparatiroidismo. Raquitismo dependiente de la vitamina D. Raquitismo hipofosfatémico resistente a la vitamina D. Osteomalacia. Tratamiento prequirúrgico en hiperparatiroidismo primario"
  - Proposto: Osteodistrofia renal na DRC (sobretudo em hemodiálise); hiperparatiroidismo secundário na DRC (não consta do RCM consultado; confirmar); hipoparatiroidismo pós-cirúrgico ou idiopático; pseudo-hipoparatiroidismo; raquitismo dependente da vitamina D e hipofosfatémico resistente; osteomalacia; pré-operatório do hiperparatiroidismo primário.
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: 0,25 µg/dia ou em dias alternados; ajustar a cada 2–4 semanas (0,5–1 µg/dia).
  - RCM/FT: "Hipoparatiroidismo y raquitismo: La dosis inicial recomendada de calcitriol es de 0,25 microgramos/día, administrada por la mañana"; "No se debe sobrepasar una dosis acumulada máxima total de 12 microgramos por semana" (pulsos)
  - Proposto: Osteodistrofia renal (dialisados): 0,25 µg/dia (ou em dias alternados se normocalcémico/hipocalcemia ligeira); aumentar 0,25 µg/dia a cada 2–4 semanas; manutenção habitual 0,5–1 µg/dia.
Hipoparatiroidismo e raquitismo: 0,25 µg/dia de manhã; aumentar a cada 2–4 semanas.
Calcemia pelo menos 2×/semana na fase de ajuste e depois mensal; suspender se calcemia >1 mg/dL acima do normal.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Hipercalcemia; intoxicação por vitamina D.
  - RCM/FT: "Hipersensibilidad al principio activo... no debe ser administrado a pacientes con hipercalcemia o con evidencia de toxicidad de vitamina D."
  - Proposto: Hipersensibilidade; hipercalcemia; intoxicação por vitamina D.
- `ped` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: Uso especializado.
  - RCM/FT: "No se ha establecido todavía la seguridad y eficacia de Rocaltrol cápsulas en niños para poder hacer una recomendación posológica."
  - Proposto: Segurança e eficácia não estabelecidas; sem recomendação posológica (uso especializado).
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "la lactancia materna durante el tratamiento con Rocaltrol exige la vigilancia de las concentraciones séricas de calcio en la madre y el niño."
  - Proposto: O calcitriol exógeno passa presumivelmente para o leite; vigiar a calcemia da mãe e do lactente.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## teriparatida (edicao/g09.json)

Fonte: RCM Forsteo (EMA, Anexo I), https://www.ema.europa.eu/pt/documents/product-information/forsteo-epar-product-information_pt.pdf. Data de revisão: não indicada no documento.

Conforme com o RCM:
- ir: contraindicada em IR grave; precaução em moderada (4.2/4.3)
- ih: sem dados; precaução (4.2)
- gr: contraindicada (4.3/4.6)
- ped: não deve ser usada <18 anos nem com epífises abertas (4.2)
- prec: duração máxima de 24 meses, não repetir (4.2); intx digoxina: precaução (4.5)

A confirmar no RCM:
- marcas "Terrosa; Movymia": biossimilares/outros produtos; RCM próprio não consultado
- ea: não verificado linha a linha em 4.8

Discrepâncias (a versão anterior da ficha vs RCM/FT):

- `ind` [Desatualizado/incompleto; secção 4.1]
  - Versão anterior da ficha: Osteoporose grave com alto risco de fratura (pós-menopáusica, masculina, induzida por corticoides).
  - RCM/FT: "tratamento da osteoporose estabelecida em mulheres pós-menopáusicas e em homens com risco aumentado de fraturas... osteoporose associada a terapêutica glucocorticoide sistémica sustentada em mulheres e homens com risco aumentado de fraturas"
  - Proposto: Adultos: osteoporose estabelecida em mulheres pós-menopáusicas e em homens com risco aumentado de fratura; osteoporose associada a glucocorticoide sistémico sustentado, em mulheres e homens com risco aumentado de fratura.
- `pos` [Desatualizado/incompleto; secção 4.2]
  - Versão anterior da ficha: 20 µg SC 1×/dia, até 24 meses.
  - RCM/FT: "20 microgramas, administrada uma vez por dia... duração máxima do tratamento... 24 meses... Os doentes devem fazer suplementos de cálcio e vitamina D se a dieta... for deficitária... injeção subcutânea na coxa ou no abdómen."
  - Proposto: 20 µg SC 1×/dia (coxa ou abdómen), até 24 meses (não repetir ao longo da vida); cálcio e vitamina D se a dieta for deficitária; seguir com outro tratamento da osteoporose.
- `ci` [Desatualizado/incompleto; secção 4.3]
  - Versão anterior da ficha: Hipercalcemia; doença de Paget; elevação inexplicada da fosfatase alcalina; radioterapia esquelética prévia; metástases ósseas ou neoplasia óssea; IR grave; gravidez.
  - RCM/FT: "Hipersensibilidade... Gravidez e aleitamento... Hipercalcemia pré-existente... Compromisso renal grave... Doenças ósseas metabólicas (incluindo hiperparatiroidismo e a Doença de Paget do osso)... Aumentos inexplicáveis da fosfatase alcalina... Prévia radioterapia do esqueleto... neoplasias ósseas ou metástases ósseas"
  - Proposto: Hipersensibilidade; gravidez e aleitamento; hipercalcemia pré-existente; IR grave; doenças ósseas metabólicas que não a osteoporose primária ou induzida por glucocorticoides (incl. hiperparatiroidismo e doença de Paget); aumento inexplicado da fosfatase alcalina; radioterapia prévia do esqueleto; neoplasias ósseas ou metástases ósseas.
- `al` [Desatualizado/incompleto; secção 4.6]
  - Versão anterior da ficha: (campo ausente)
  - RCM/FT: "FORSTEO é contraindicado durante o aleitamento."
  - Proposto: Contraindicada.

`fonte` e `rcm`: propostas incluídas no bloco JSON.

## Propostas (JSON)

```json
[
 {
  "id": "ibuprofeno",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Dor, febre, doenças reumáticas inflamatórias.",
  "proposto": "Febre; dor ligeira a moderada, incluindo enxaqueca; dismenorreia primária; artrite (incluindo artrite reumatoide juvenil), artrose, espondilite anquilosante e inflamação não reumática.",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento sintomático de: artritis (incluyendo la artritis reumatoide juvenil), artrosis, espondilitis anquilosante y de la inflamación no reumática.\" / \"Alivio de la sintomatología en la dismenorrea primaria\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ibuprofeno",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "200–400 mg de 6/6 a 8/8 h; até 2400 mg/dia sob prescrição.",
  "proposto": "Adultos e adolescentes ≥12 anos (≥40 kg): 200–400 mg de 6/6 a 8/8 h; máx. 2400 mg/dia em adultos e 1600 mg/dia entre os 12 e os 18 anos.\nDismenorreia primária: 400 mg até alívio da dor; máx. 1200 mg/dia.",
  "rcm_secao": "4.2",
  "citacao": "\"En adultos la dosis máxima diaria es de 2.400 mg mientras que en adolescentes de 12 a 18 años es de 1.600 mg.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ibuprofeno",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "Evitar; contraindicado na insuficiência renal grave.",
  "proposto": "ClCr 30–89: reduzir a dose inicial, com precaução; <30: contraindicado.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"En pacientes con insuficiencia renal leve o moderada debe reducirse la dosis inicial.\" / \"Insuficiencia renal grave (filtración glomerular inferior a 30 ml/min).\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ibuprofeno",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Contraindicado na doença grave.",
  "proposto": "Ligeira a moderada: iniciar com dose reduzida e vigiar; grave: contraindicado.",
  "rcm_secao": "4.2",
  "citacao": "\"Los pacientes con insuficiencia hepática leve o moderada deben iniciar el tratamiento con dosis reducidas y ser cuidadosamente vigilados.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ibuprofeno",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Úlcera ou hemorragia GI ativas, IC grave, insuficiência renal ou hepática graves, 3.º trimestre.",
  "proposto": "Hipersensibilidade ao ibuprofeno ou a outros AINE; asma, rinite, urticária ou angioedema desencadeados por AAS/AINE; úlcera ou hemorragia GI ativas ou recidivantes, ou antecedentes de hemorragia/perfuração GI associadas a AINE; IC grave (NYHA IV); IR (ClCr <30) ou IH graves; doenças com tendência hemorrágica; desidratação grave; 3.º trimestre da gravidez.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad al ibuprofeno, a otros AINEs...\"; \"Enfermedades que supongan una tendencia incrementada al sangrado\"; \"Pacientes con deshidratación grave\"; \"Insuficiencia cardiaca grave (clase IV de la NYHA).\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ibuprofeno",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Evitar a partir das 20 semanas; contraindicado no 3.º trimestre.",
  "proposto": "1.º e 2.º trimestres: evitar, salvo estrita necessidade (menor dose e duração); a partir das 20 semanas: risco de oligoâmnios e de constrição do canal arterial; 3.º trimestre: contraindicado.",
  "rcm_secao": "4.6",
  "citacao": "\"A partir de la semana 20 de embarazo en adelante, Neobrufen puede causar oligohidramniosis...\"; \"durante el primer y segundo trimestre de la gestación, Neobrufen no debe administrarse a no ser que se considere estrictamente necesario.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ibuprofeno",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Não se recomenda (risco potencial de inibição da síntese de prostaglandinas no recém-nascido), embora as concentrações no leite sejam muito baixas.",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda el uso de ibuprofeno durante la lactancia debido al riesgo potencial de inhibir la síntesis de prostaglandinas en el neonato.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ibuprofeno",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Neobrufen 400 mg comprimidos revestidos (AEMPS/CIMA, Espanha, nreg 70030), de 27-02-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "ibuprofeno",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/70030/FT_70030.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "alopurinol",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Gota crónica, hiperuricemia, prevenção da síndrome de lise tumoral.",
  "proposto": "Gota idiopática, hiperuricemia, litíase por ácido úrico, nefropatia aguda por ácido úrico, hiperuricemia em doença neoplásica e mieloproliferativa/prevenção da síndrome de lise tumoral.",
  "rcm_secao": "4.1",
  "citacao": "\"Reducción de las concentraciones de urato... Gota idiopática. Litiasis por ácido úrico. Nefropatía aguda por ácido úrico. Enfermedad neoplásica y enfermedad mieloproliferat...\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alopurinol",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "Iniciar 100 mg/dia; aumentar 100 mg a cada 2–4 semanas até uricemia <6 mg/dL (máximo 800–900 mg/dia).",
  "proposto": "Iniciar 100 mg/dia; aumentar apenas se a uricemia não for satisfatória (ajustar por uricemia e uricosúria): 100–200 mg/dia em formas ligeiras; 300–600 mg/dia em moderadas; 700–900 mg/dia em graves (máx. 900 mg/dia). Meta: uricemia <6 mg/dL (não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"2 a 10 mg/kg peso corporal/día o 100 a 200 mg diarios en alteraciones leves 300 a 600 mg diarios en alteraciones moderadas 700 a 900 mg diarios en alteraciones graves.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alopurinol",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "Iniciar com 50 mg/dia e titular lentamente.",
  "proposto": "Iniciar com máx. 100 mg/dia e aumentar só se a resposta for insuficiente; em IR grave, considerar <100 mg/dia ou 100 mg em intervalos superiores a 1 dia. Hemodiálise: 300–400 mg após cada sessão, sem toma nos restantes dias.",
  "rcm_secao": "4.2",
  "citacao": "\"iniciar el tratamiento con una dosis máxima de 100 mg/día e incrementar solo si la respuesta sérica y/o urinaria de uratos no es satisfactoria... No se deben establecer pautas posológicas basadas en el aclaramiento de creatinina\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alopurinol",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Reduzir a dose.",
  "proposto": "Reduzir a dose; provas de função hepática periódicas no início do tratamento.",
  "rcm_secao": "4.2",
  "citacao": "\"En pacientes con insuficiencia hepática se debe reducir la dosis. Se recomienda realizar pruebas periódicas de funcionalidad del hígado, durante las fases iniciales del tratamiento.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alopurinol",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "Em contexto oncológico.",
  "proposto": "<15 anos (neoplasias, défices enzimáticos como síndrome de Lesch-Nyhan): 10–20 mg/kg/dia ou 100–400 mg/dia em 3 tomas.",
  "rcm_secao": "4.2",
  "citacao": "\"Niños menores de 15 años 10 a 20 mg/kg de peso corporal/día o 100 a 400 mg diarios administrados en 3 dosis divididas.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alopurinol",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Usar só se não existir alternativa mais segura e a doença acarretar risco para a mãe ou o feto.",
  "rcm_secao": "4.6",
  "citacao": "\"Zyloric solo se debe usar en el embarazo cuando no haya otra alternativa más segura y cuando la enfermedad por sí misma conlleve riesgos para la madre o el feto.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alopurinol",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Não se recomenda (alopurinol e oxipurinol excretam-se no leite).",
  "rcm_secao": "4.6",
  "citacao": "\"Alopurinol y su metabolito oxipurinol se excretan por la leche materna. No se recomienda el uso de alopurinol durante el periodo de lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alopurinol",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Zyloric 100 mg comprimidos (AEMPS/CIMA, Espanha, nreg 43775), de 22-01-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "alopurinol",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/43775/FT_43775.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "colchicina",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Insuficiência renal ou hepática grave; inibidores potentes do CYP3A4/P-gp em doentes com insuficiência renal ou hepática.",
  "proposto": "Hipersensibilidade; gravidez; IR grave e hemodiálise; IH grave; doenças GI graves e úlcera gástrica; doenças cardíacas; discrasias sanguíneas; durante os 14 dias seguintes à utilização de inibidores do CYP3A4 e/ou da glicoproteína P.",
  "rcm_secao": "4.3",
  "citacao": "\"Embarazo. Insuficiencia renal grave y pacientes sometidos a hemodiálisis. Insuficiencia hepática grave. Trastornos gastrointestinales graves. Úlcera de estómago. Trastornos cardiacos. Alteraciones hematológicas... Durante los 14 días posteriores a la utilización de inhibidores del CYP3A4 y/o de la glicoproteina P\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "colchicina",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Pode ser usada na febre mediterrânica familiar.",
  "proposto": "Contraindicada na gravidez (atravessa a placenta; efeitos teratogénicos em animais); na febre mediterrânica familiar, a decisão é especializada (não consta do RCM; confirmar).",
  "rcm_secao": "4.3/4.6",
  "citacao": "\"No debe utilizarse colchicina durante el embarazo (ver sección 4.3). Colchicina atraviesa la placenta...\" / \"Se recomienda no administrar este medicamento durante la lactancia.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "colchicina",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Não se recomenda (excretada no leite).",
  "rcm_secao": "4.6",
  "citacao": "\"La colchicina se excreta por la leche materna. Se recomienda no administrar este medicamento durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "colchicina",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "Febre mediterrânica familiar (sob supervisão de especialista): <5 anos 0,5 mg/dia; 5–10 anos 1 mg/dia; >10 anos 1,5 mg/dia, em toma única ou 2 tomas se >1 mg/dia. Sem recomendação para gota.",
  "rcm_secao": "4.2",
  "citacao": "\"Enfermedad periódica o fiebre mediterránea familiar... 0,5 mg/día en niños menores de 5 años 1 mg/día en niños de 5 a 10 años 1,5 mg/día en niños mayores de 10 años\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "colchicina",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Colchicina Seid 0,5 mg comprimidos (AEMPS/CIMA, Espanha, nreg 78947), de 22-04-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "colchicina",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/78947/FT_78947.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "diclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Dor e inflamação musculoesquelética; artrite reumatoide, artrose, espondilite; cólica renal; dismenorreia; gota aguda; dor pós-operatória.",
  "proposto": "Doenças reumáticas inflamatórias crónicas (artrite reumatoide, espondilite anquilosante, artrose); reumatismo extra-articular; ataque agudo de gota; dismenorreia primária; inflamação e tumefação pós-traumáticas; dor aguda intensa, incluindo cólica renal e dor pós-operatória (IM).",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento de enfermedades reumáticas crónicas inflamatorias tales como artritis reumatoide, espondilitis anquilosante, artrosis. Reumatismo extraarticular. Tratamiento sintomático del ataque agudo de gota. ...dismenorrea primaria. ...inflamaciones y tumefacciones postraumáticas.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "Oral: 50 mg 2–3×/dia ou LP 75–100 mg 1–2×/dia (máx. 150 mg/dia).\nIM (cólica renal): 75 mg, pode repetir após 12 h; máx. 2 dias.\nTópico: 3–4×/dia.",
  "proposto": "Oral: 75–100 mg/dia em formas ligeiras e tratamentos prolongados; máx. 100–150 mg/dia, em 2–3 tomas (comprimido de 50 mg 2–3×/dia; LP 75–100 mg 1–2×/dia). Dismenorreia primária: 50–200 mg/dia.\nIM: 75 mg 1×/dia; excecionalmente, em casos graves, 2 injeções separadas por várias horas; máx. 2 dias; máx. 150 mg/dia ao associar outras formas.\nTópico: 3–4×/dia (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"En casos leves, así como en tratamientos prolongados son generalmente suficientes 75-100 mg al día. La dosis máxima diaria recomendada es de 100 a 150 mg.\" (IM) \"75 mg de diclofenaco (1 ampolla) una vez al día. Excepcionalmente, en casos graves, pueden administrarse dos inyecciones diarias separadas por un intervalo de varias horas. No deben administrarse inyecciones de diclofenaco durante más de dos días.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "ir",
  "atual": "Evitar em IR moderada/grave; contraindicado em IR grave.",
  "proposto": "Contraindicado em IR grave; precaução em IR ligeira a moderada (sem recomendação de ajuste de dose).",
  "rcm_secao": "4.2",
  "citacao": "\"Se recomienda precaución al administrar diclofenaco a los pacientes con insuficiencia renal leve a moderada.\" / \"contraindicado en pacientes con insuficiencia renal grave\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "ih",
  "atual": "Contraindicado em IH grave; vigiar transaminases.",
  "proposto": "Contraindicado em IH grave; precaução em IH ligeira a moderada (sem recomendação de ajuste); vigiar transaminases.",
  "rcm_secao": "4.2",
  "citacao": "\"Se recomienda precaución al administrar diclofenaco a los pacientes con insuficiencia hepática leve a moderada.\" / \"contraindicado en pacientes con insuficiencia hepática grave\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Insuficiência cardíaca NYHA II–IV, doença coronária, doença arterial periférica e cerebrovascular estabelecidas; úlcera péptica ativa ou hemorragia GI; IH, IR graves; 3.º trimestre da gravidez; asma induzida por AINE.",
  "proposto": "Hipersensibilidade; asma, rinite, urticária ou angioedema desencadeados por AAS/AINE; úlcera/hemorragia GI ativa ou recidivante, ou antecedentes de hemorragia/perfuração GI associadas a AINE; doença de Crohn ou colite ulcerosa ativas; perturbações da coagulação; IC congestiva estabelecida (NYHA II–IV), doença coronária, doença arterial periférica e/ou cerebrovascular; IH ou IR graves; 3.º trimestre da gravidez.",
  "rcm_secao": "4.3",
  "citacao": "\"Pacientes con enfermedad de Crohn activa... colitis ulcerosa activa... desórdenes de la coagulación... Antecedentes de hemorragia gastrointestinal o perforación\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "gr",
  "atual": "Evitar; contraindicado a partir das 20 semanas (oligoâmnios) e no 3.º trimestre (encerramento do canal arterial).",
  "proposto": "1.º e 2.º trimestres: evitar, salvo estrita necessidade (menor dose e duração); a partir das 20 semanas: risco de oligoâmnios e de constrição do canal arterial; 3.º trimestre: contraindicado.",
  "rcm_secao": "4.3/4.6",
  "citacao": "\"Tercer trimestre del embarazo\" (4.3); 4.6: \"contraindicado durante el tercer trimestre de embarazo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não administrar durante a amamentação (passa para o leite em pequenas quantidades).",
  "rcm_secao": "4.6",
  "citacao": "\"no deberá administrarse diclofenaco durante la lactancia para evitar efectos indeseados en el lactante.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Voltaren 50 mg comprimidos gastrorresistentes (AEMPS/CIMA, Espanha, nreg 55005), de 03-11-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "diclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/55005/FT_55005.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "naproxeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Dor e inflamação musculoesquelética; artrite, artrose; dismenorreia; gota aguda; enxaqueca (crise).",
  "proposto": "Dor ligeira a moderada; artrite reumatoide, artrose, espondilite anquilosante; gota aguda; dismenorreia primária; crise aguda de enxaqueca; menorragia primária e secundária associada a DIU.",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento del dolor leve o moderado... artritis reumatoide, artrosis, episodios agudos de gota y espondilitis anquilosante... dismenorrea primaria... crisis agudas de migraña. Menorragia primaria y secundaria asociada a un dispositivo intrauterino.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "naproxeno",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "250–500 mg 2×/dia (máx. 1250 mg/dia). Gota: 750 mg, depois 250 mg cada 8 h.",
  "proposto": "Dose habitual: 500–1000 mg/dia (inicial 500 mg, depois 250 mg de 6/6 a 8/8 h conforme a intensidade); artrite reumatoide, artrose, espondilite: 500 mg 2×/dia ou 500–1000 mg 1×/dia.\nGota aguda: 750 mg, depois 250 mg de 8/8 h até remissão.\nDismenorreia: 500 mg, depois 250 mg de 6/6 a 8/8 h.\nEnxaqueca: 750 mg ao primeiro sintoma, depois 250 mg após 30 min.\nMenorragia: 750–1250 mg no 1.º dia em 2 tomas; depois 500–1000 mg/dia até 4 dias.",
  "rcm_secao": "4.2",
  "citacao": "\"la dosis diaria oscilará entre 500 mg y 1.000 mg... 500 mg dos veces al día o una única dosis diaria de 500 – 1000 mg\"; menorragia \"750-1.250 mg/día... el primer día... 500-1.000 mg/día... cuatro días\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "naproxeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ir",
  "atual": "Evitar se ClCr <30.",
  "proposto": "ClCr 30–89: reduzir a dose (mínima eficaz); <30: não recomendado.",
  "rcm_secao": "4.2",
  "citacao": "\"En pacientes con insuficiencia hepática o renal leve o moderada, la dosis debe reducirse... no se recomienda en pacientes con un aclaramiento basal de creatinina inferior a 30 ml/min\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "naproxeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ih",
  "atual": "Reduzir dose; evitar em IH grave.",
  "proposto": "Ligeira a moderada: reduzir a dose; grave: contraindicado.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"insuficiencia hepática o renal leve o moderada, la dosis debe reducirse\" / \"No debe administrarse si padece insuficiencia hepática o renal de carácter grave.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "naproxeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Úlcera ativa; IC grave; IR ou IH graves; 3.º trimestre da gravidez; asma induzida por AINE.",
  "proposto": "Hipersensibilidade ao naproxeno; reações alérgicas graves a AAS/AINE (asma, rinite, pólipos nasais); úlcera/hemorragia GI ativa ou recidivante, ou antecedentes de hemorragia/perfuração associadas a AINE; colite ulcerosa; IC grave; IH ou IR graves; associação com outros AINE; 3.º trimestre da gravidez.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad al naproxeno... Úlcera péptica/hemorragia gastrointestinal activa o recidivante... insuficiencia cardiaca grave. Tercer trimestre de embarazo. No debe administrarse a pacientes con colitis ulcerosa... si está tomando otros antiinflamatorios no esteroideos.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "naproxeno",
  "ficheiro": "edicao/g09.json",
  "campo": "gr",
  "atual": "Evitar; contraindicado no 3.º trimestre.",
  "proposto": "Evitar no 1.º e 2.º trimestres, salvo estrita necessidade; contraindicado no 3.º trimestre; não recomendado no parto.",
  "rcm_secao": "4.3/4.6",
  "citacao": "\"Tercer trimestre de embarazo.\"; 4.6 (1.º e 2.º trimestres): \"La inhibición de la síntesis de prostaglandinas puede afectar negativamente la gestación\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "naproxeno",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não se recomenda (naproxeno no leite, cerca de 1% da concentração plasmática).",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda su administración a madres lactantes.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "naproxeno",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Naprosyn 500 mg comprimidos (AEMPS/CIMA, Espanha, nreg 56267), de 27-02-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "naproxeno",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/56267/FT_56267.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "cetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Dor e inflamação musculoesquelética; artrite; dor pós-operatória; cólica renal.",
  "proposto": "Artrite reumatoide, artrose, espondilite anquilosante, gota aguda; dor aguda ligeira a moderada (musculoesquelética, odontalgia, dismenorreia primária); dor pós-operatória e cólica renal (não constam do RCM consultado; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"Artritis reumatoide, artrosis, espondilitis anquilosante, episodios agudos de gota. Dolor agudo de intensidad leve a moderada, tales como dolor musculoesquelético, odontalgia, dismenorrea primaria.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "50 mg 3×/dia ou LP 150–200 mg 1×/dia (máx. 200 mg/dia). IV/IM: 100 mg 1–2×/dia.",
  "proposto": "Oral: 100–200 mg/dia; habitual 50 mg 3×/dia; máx. 200 mg/dia (avaliar benefício/risco antes de 200 mg). LP 150–200 mg 1×/dia (não consta do RCM consultado; confirmar). IV/IM: 100 mg 1–2×/dia (não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis recomendada es entre 100 y 200 mg al día... Como pauta general, se recomienda 150 mg al día administrada en 3 tomas de 50 mg... La dosis máxima diaria es de 200 mg.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ir",
  "atual": "Reduzir dose; evitar em IR grave.",
  "proposto": "IR ligeira: reduzir a dose inicial e usar a dose mínima eficaz; moderada a grave: contraindicado.",
  "rcm_secao": "4.3",
  "citacao": "\"Pacientes que padecen insuficiencia renal de moderada a grave.\" (contraindicado); 4.2: \"Se aconseja reducir la dosis inicial y mantener a estos pacientes con la mínima dosis efectiva.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "cetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ih",
  "atual": "Reduzir dose; evitar em IH grave.",
  "proposto": "Ligeira a moderada: dose mínima eficaz e vigilância; grave: contraindicado.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"Estos pacientes deben ser cuidadosamente monitorizados y mantenidos con la mínima dosis efectiva\" / \"insuficiencia hepática grave\" (contraindicado)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Como outros AINE; gel: antecedentes de fotossensibilidade, exposição solar.",
  "proposto": "Hipersensibilidade ao cetoprofeno, AAS ou outros AINE; asma desencadeada por AAS/AINE; úlcera péptica ativa ou antecedentes de hemorragia/úlcera/perfuração GI; IC grave; IH grave; IR moderada a grave; 3.º trimestre da gravidez e amamentação. Gel: antecedentes de fotossensibilidade, exposição solar (não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad al principio activo, al ácido acetilsalicílico, a otros AINE... úlcera péptica activa o... antecedentes de hemorragia gastrointestinal, úlcera o perforación... insuficiencia cardiaca grave... insuficiencia hepática grave... insuficiencia renal de moderada a grave... tercer trimestre del embarazo y el periodo de lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ped",
  "atual": "Não recomendado <15 anos.",
  "proposto": "Segurança e eficácia não estabelecidas em crianças e adolescentes.",
  "rcm_secao": "4.2",
  "citacao": "\"No se ha establecido la seguridad y eficacia de Fastum en niños y adolescentes.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicado (eliminado no leite materno).",
  "rcm_secao": "4.6",
  "citacao": "\"Ketoprofeno se elimina en la leche materna. Por consiguiente, su uso en mujeres durante el periodo de lactancia está contraindicado.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Fastum 50 mg cápsulas duras (AEMPS/CIMA, Espanha, nreg 54445), de 19-12-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "cetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/54445/FT_54445.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "dexcetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Dor aguda ligeira a moderada (musculoesquelética, dismenorreia, dentária); dor pós-operatória e cólica renal (IV/IM).",
  "proposto": "Oral: dor aguda ligeira a moderada (musculoesquelética, dismenorreia, odontalgia). IV/IM: dor aguda moderada a intensa quando a via oral não é adequada (dor pós-operatória, cólica renal, lombalgia).",
  "rcm_secao": "4.1",
  "citacao": "Oral: \"dolor de intensidad leve o moderada, tal como dolor musculoesquelético, dismenorrea, odontalgia\"; injetável: \"dolor agudo de moderado a intenso... dolor postoperatorio, cólico renal y dolor lumbar.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexcetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "Oral: 25 mg cada 8 h (máx. 75 mg/dia).\nIV/IM: 50 mg cada 8–12 h (máx. 150 mg/dia), até 2 dias.",
  "proposto": "Oral: 12,5 mg de 4/4 a 6/6 h ou 25 mg de 8/8 h (máx. 75 mg/dia); tratamento de curta duração.\nIV/IM: 50 mg de 8/8 a 12/12 h (pode repetir após 6 h; máx. 150 mg/dia), até 2 dias.",
  "rcm_secao": "4.2",
  "citacao": "\"12,5 mg (medio comprimido) cada 4 - 6 horas, ó de 25 mg cada 8 horas. La dosis total diaria no debe sobrepasar los 75 mg.\" / \"50 mg cada 8 – 12 horas. Si fuera necesario, la administración puede repetirse pasadas 6 horas... no debe sobrepasar los 150 mg.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexcetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ir",
  "atual": "ClCr 60–89: máx. 50 mg/dia oral; <60: contraindicado (injetável) ou evitar.",
  "proposto": "ClCr 60–89: dose total diária inicial de 50 mg; <60: contraindicado.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"En pacientes con insuficiencia renal leve la dosis inicial debe reducirse a una dosis total diaria de 50 mg (aclaramiento de creatinina 60 – 89 ml/min)... no se debe utilizar en pacientes con insuficiencia renal moderada o severa (aclaramiento de creatinina < 59 ml/min)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexcetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Como outros AINE.",
  "proposto": "Hipersensibilidade ao dexcetoprofeno ou a outros AINE; asma, broncospasmo, rinite aguda, pólipos nasais, urticária ou angioedema desencadeados por AAS/AINE; reações fotoalérgicas ou fototóxicas ao cetoprofeno ou a fibratos; úlcera/hemorragia GI ativa ou antecedentes de hemorragia, úlcera ou perfuração GI; dispepsia crónica; outras hemorragias ativas ou perturbações hemorrágicas; doença de Crohn ou colite ulcerosa; IC grave; IR moderada a grave (ClCr <60); IH grave; 3.º trimestre da gravidez e amamentação.",
  "rcm_secao": "4.3",
  "citacao": "\"hipersensibilidad... reacciones fotoalérgicas o fototóxicas conocidas durante el tratamiento con ketoprofeno o fibratos... dispepsia crónica... otras hemorragias activas... enfermedad de Crohn o colitis ulcerosa... insuficiencia cardíaca grave... insuficiencia renal moderada a grave\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexcetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "gr",
  "atual": "Evitar; contraindicado no 3.º trimestre.",
  "proposto": "Evitar no 1.º e 2.º trimestres, salvo estrita necessidade; contraindicado no 3.º trimestre.",
  "rcm_secao": "4.3/4.6",
  "citacao": "\"Dexketoprofeno está contraindicado durante el tercer trimestre del embarazo y la lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexcetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicado.",
  "rcm_secao": "4.6",
  "citacao": "\"Enantyum está contraindicado durante la lactancia (ver sección 4.3).\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dexcetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Enantyum 25 mg comprimidos (AEMPS/CIMA, Espanha, nreg 60928), de 29-10-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "dexcetoprofeno",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/60928/FT_60928.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "aceclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Dor e inflamação na artrose, artrite reumatoide e espondilite anquilosante.",
  "proposto": "Processos inflamatórios e dolorosos (lombalgia, odontalgia, periartrite escapulo-umeral, reumatismo extra-articular); tratamento crónico de artrose, artrite reumatoide e espondilite anquilosante.",
  "rcm_secao": "4.1",
  "citacao": "\"procesos inflamatorios y dolorosos tales como lumbalgia, odontalgia, periartritis escapulohumeral y reumatismo extraarticular, así como para el tratamiento crónico de la artrosis, artritis reumatoide y espondilitis anquilosante.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "aceclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "ih",
  "atual": "100 mg/dia em IH ligeira; evitar em moderada/grave.",
  "proposto": "Reduzir para 100 mg/dia; IH grave: contraindicado.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"debe reducirse la dosis de este medicamento en pacientes con alteraciones hepáticas, sugiriéndose el empleo de una dosis de 100 mg/día.\" / \"insuficiencia renal o hepática grave\" (contraindicado)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "aceclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Como diclofenac (incluindo doença cardiovascular estabelecida).",
  "proposto": "Hipersensibilidade; asma, rinite aguda, urticária ou angioedema desencadeados por AAS/AINE; úlcera/hemorragia GI ativa ou recidivante, ou antecedentes de hemorragia/perfuração associadas a AINE; hemorragias ativas ou perturbações hemorrágicas; IR ou IH graves; IC congestiva estabelecida (NYHA II–IV), doença coronária, arterial periférica e/ou cerebrovascular; 3.º trimestre da gravidez; amamentação.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad... hemorragia gastrointestinal o perforación... hemorragias activas o trastornos hemorrágicos... insuficiencia renal o hepática grave... insuficiencia cardiaca congestiva establecida (II-IV de NYHA), cardiopatía isquémica, enfermedad arterial periférica y/o enfermedad cerebrovascular... tercer trimestre... lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "aceclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não administrar durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"No debe administrarse Airtal durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "aceclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Airtal 100 mg comprimidos revestidos (AEMPS/CIMA, Espanha, nreg 59024), de 21-02-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "aceclofenac",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59024/FT_59024.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "etoricoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Artrose; artrite reumatoide; espondilite anquilosante; gota aguda; dor pós-operatória dentária (curto prazo).",
  "proposto": "Adultos e adolescentes ≥16 anos: alívio sintomático da artrose, artrite reumatoide e espondilite anquilosante; dor e sinais inflamatórios da artrite gotosa aguda; dor moderada pós-cirurgia dentária (curto prazo).",
  "rcm_secao": "4.1",
  "citacao": "\"indicado en adultos y adolescentes de 16 años de edad y mayores para el alivio sintomático de la artrosis, la artritis reumatoide (AR), la espondilitis anquilosante y el dolor y signos de inflamación asociados a la artritis gotosa aguda... tratamiento a corto plazo del dolor moderado asociado a cirugía dental.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "etoricoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "Artrose: 30–60 mg/dia. Artrite reumatoide/espondilite: 60–90 mg/dia. Gota aguda: 120 mg/dia, máx. 8 dias.",
  "proposto": "Artrose: 30 mg/dia; se necessário, 60 mg/dia (máx.).\nArtrite reumatoide e espondilite anquilosante: 60 mg/dia; se necessário, 90 mg/dia (máx.).\nGota aguda: 120 mg/dia, máx. 8 dias.\nDor pós-operatória dentária: 90 mg/dia, máx. 3 dias.",
  "rcm_secao": "4.2",
  "citacao": "\"Dolor postoperatorio tras cirugía dental: La dosis recomendada es de 90 mg una vez al día, limitada a un máximo de 3 días.\" / \"La dosis para artrosis no debe superar los 60 mg al día.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "etoricoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Hipertensão não controlada (>140/90); IC NYHA II–IV; doença coronária, arterial periférica ou cerebrovascular; ClCr <30; IH grave; úlcera ativa.",
  "proposto": "Hipersensibilidade; úlcera péptica ou hemorragia GI ativas; broncospasmo, rinite aguda, pólipos nasais, angioedema ou urticária após AAS/AINE (incluindo inibidores COX-2); gravidez e amamentação; IH grave (albumina <25 g/L ou Child-Pugh ≥10); ClCr <30; <16 anos; doença inflamatória intestinal; IC NYHA II–IV; hipertensão persistentemente >140/90 mmHg não controlada; doença coronária, arterial periférica ou cerebrovascular estabelecidas.",
  "rcm_secao": "4.3",
  "citacao": "\"Embarazo y lactancia... Niños y adolescentes menores de 16 años de edad. Enfermedad inflamatoria intestinal.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "etoricoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "ped",
  "atual": "Não recomendado <16 anos.",
  "proposto": "Contraindicado <16 anos.",
  "rcm_secao": "4.3",
  "citacao": "\"Niños y adolescentes menores de 16 años de edad.\" (contraindicado)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "etoricoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicado (4.3); não se recomenda amamentar.",
  "rcm_secao": "4.6",
  "citacao": "\"No se recomienda el uso de etoricoxib durante la lactancia (ver secciones 4.3 y 5.3).\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "etoricoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Arcoxia 60 mg comprimidos revestidos (AEMPS/CIMA, Espanha, nreg 64928), de 31-05-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "etoricoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/64928/FT_64928.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "celecoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "200 mg/dia em 1–2 tomas (até 400 mg/dia na artrite reumatoide).",
  "proposto": "Artrose: 200 mg/dia em 1–2 tomas; se necessário, 200 mg 2×/dia.\nArtrite reumatoide: 200 mg/dia em 2 tomas; se necessário, 200 mg 2×/dia.\nEspondilite anquilosante: 200 mg/dia em 1–2 tomas; se necessário, 400 mg/dia.\nMáx. 400 mg/dia (todas as indicações).",
  "rcm_secao": "4.2",
  "citacao": "\"Artrosis: 200 mg una vez al día o en dos tomas... Artritis reumatoide: dosis inicial 200 mg en dos tomas... Espondilitis anquilosante: 200 mg... 400 mg... La dosis diaria máxima recomendada es de 400 mg para todas las indicaciones.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "celecoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Hipersensibilidade a sulfonamidas; doença cardiovascular estabelecida; IC NYHA II–IV; úlcera ativa; ClCr <30; IH grave.",
  "proposto": "Hipersensibilidade ao celecoxib ou a sulfonamidas; úlcera péptica ou hemorragia GI ativas; asma, rinite aguda, pólipos nasais, angioedema ou urticária após AAS/AINE; gravidez e mulheres com potencial para engravidar sem contraceção eficaz; amamentação; IH grave (albumina <25 g/L ou Child-Pugh >10); ClCr <30; doença inflamatória intestinal; IC NYHA II–IV; doença coronária, arterial periférica ou cerebrovascular estabelecidas.",
  "rcm_secao": "4.3",
  "citacao": "\"En el embarazo y en mujeres con potencial para concebir, salvo que utilicen un método efectivo de contracepción... Lactancia... Enfermedad inflamatoria intestinal.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "celecoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "gr",
  "atual": "Contraindicado no 3.º trimestre; evitar.",
  "proposto": "Contraindicado na gravidez e em mulheres com potencial para engravidar sem contraceção eficaz (malformações em duas espécies animais).",
  "rcm_secao": "4.3/4.6",
  "citacao": "\"En el embarazo y en mujeres con potencial para concebir, salvo que utilicen un método efectivo de contracepción... Se ha demostrado que celecoxib causa malformaciones en las dos especies animales estudiadas\"",
  "classe": "Erro clínico"
 },
 {
  "id": "celecoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicado.",
  "rcm_secao": "4.3",
  "citacao": "\"Lactancia (ver secciones 4.6 y 5.3).\" (contraindicado)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "celecoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Celebrex 200 mg cápsulas duras (AEMPS/CIMA, Espanha, nreg 63073), de 14-07-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "celecoxib",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/63073/FT_63073.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "meloxicam",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "7,5–15 mg 1×/dia.",
  "proposto": "Agudização de artrose: 7,5 mg/dia; se necessário, 15 mg/dia.\nArtrite reumatoide e espondilite anquilosante: 15 mg/dia (pode reduzir-se a 7,5 mg/dia).\nIdosos (tratamento prolongado) e doentes com risco aumentado de reações adversas: iniciar com 7,5 mg/dia.\nMáx. 15 mg/dia, em toma única.",
  "rcm_secao": "4.2",
  "citacao": "\"Crisis agudas de osteoartrosis: 7,5 mg/día... Artritis reumatoide, espondilitis anquilosante: 15 mg/día... NO SOBREPASAR LA DOSIS DE 15 MG/DÍA... pacientes de edad avanzada... 7,5 mg al día\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "meloxicam",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Como outros AINE; IR grave não dialisada.",
  "proposto": "Hipersensibilidade ao meloxicam ou a outros AINE/AAS; asma, pólipos nasais, angioedema ou urticária após AAS/AINE; úlcera/hemorragia GI ativa ou recidivante, ou antecedentes de hemorragia/perfuração GI associadas a AINE; hemorragia cerebrovascular ou outras perturbações hemorrágicas; IC grave; IH grave; IR grave não dialisada; <16 anos; 3.º trimestre da gravidez.",
  "rcm_secao": "4.3",
  "citacao": "\"hipersensibilidad... tercer trimestre del embarazo... niños y adolescentes menores de 16 años... antecedentes de hemorragia o perforación gastrointestinal... insuficiencia hepática grave; insuficiencia renal grave no dializada; ...antecedentes de hemorragia cerebrovascular u otros trastornos hemorrágicos; insuficiencia cardiaca grave.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "meloxicam",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não se recomenda (os AINE passam para o leite materno).",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda la administración en mujeres durante la lactancia materna.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "meloxicam",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Movalis 15 mg comprimidos (AEMPS/CIMA, Espanha, nreg 61076), de 19-07-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "meloxicam",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/61076/FT_61076.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "indometacina",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Gota aguda; artrites inflamatórias; cefaleias responsivas à indometacina (hemicrânia paroxística, hemicrânia contínua); pericardite (alternativa).",
  "proposto": "Fases ativas de doenças reumáticas inflamatórias crónicas (artrite reumatoide, espondilite anquilosante, artrose); ataque agudo de gota; processos musculoesqueléticos agudos; inflamação, dor e tumefação pós-traumáticas; cefaleias responsivas à indometacina (hemicrânia paroxística, hemicrânia contínua) e pericardite (alternativa) (não constam do RCM consultado; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"estadíos activos en enfermedades reumáticas crónicas inflamatorias tales como artritis reumatoide, espondiloartritis anquilosante y osteoartritis. ...ataque agudo de gota. ...procesos musculoesqueléticos agudos... inflamaciones, dolor y tumefacciones postraumáticas.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "indometacina",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "25–50 mg 2–3×/dia (máx. 150–200 mg/dia). Gota: 50 mg 3×/dia até alívio.",
  "proposto": "Reumatismo inflamatório crónico (artrite reumatoide, espondilite, artrose): 25 mg de 8/8 a 12/12 h; aumentar 25–50 mg por semana; máx. 200 mg/dia.\nGota aguda: 50 mg de 8/8 h até remissão; máx. 200 mg/dia.\nProcessos musculoesqueléticos agudos: 25 mg de 6/6 a 8/8 h durante 1–2 semanas.",
  "rcm_secao": "4.2",
  "citacao": "\"25 mg cada 8-12 horas, y se puede incrementar progresivamente en 25-50 mg a intervalos semanales... máxima de 200 mg/día.\" / gota: \"50 mg cada 8 horas\" / agudos: \"25 mg cada 6-8 horas... (1-2 semanas)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "indometacina",
  "ficheiro": "edicao/g09.json",
  "campo": "ir",
  "atual": "Evitar em IR moderada/grave.",
  "proposto": "Evitar em IR avançada; suspender em IR aguda até recuperação da função renal.",
  "rcm_secao": "4.2",
  "citacao": "\"En pacientes con insuficiencia renal avanzada no se recomienda la utilización de Inacid, y en caso de insuficiencia renal aguda se recomienda su suspensión hasta la recuperación de la función renal\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "indometacina",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Como outros AINE; supositórios: proctite ou hemorragia retal recente.",
  "proposto": "Hipersensibilidade; asma, urticária ou rinite após AAS/AINE; úlcera/hemorragia GI ativa ou recidivante, ou antecedentes de hemorragia/perfuração associadas a AINE; IC grave; 3.º trimestre da gravidez e amamentação; dor perioperatória em cirurgia de revascularização coronária (CABG); <14 anos. Supositórios: proctite ou hemorragia retal recente (não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Antecedentes de asma, urticaria o rinitis tras... AINEs... Tercer trimestre de la gestación y lactancia. Tratamiento del dolor perioperatorio en el caso de revascularización coronaria con injerto (CABG). Niños menores de 14 años.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "indometacina",
  "ficheiro": "edicao/g09.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Contraindicada <14 anos.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"Inacid está contraindicado en niños menores de 14 años (ver sección 4.3).\"",
  "classe": "Erro clínico"
 },
 {
  "id": "indometacina",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicada.",
  "rcm_secao": "4.3",
  "citacao": "\"Tercer trimestre de la gestación y lactancia.\" (contraindicado)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "indometacina",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Inacid 25 mg cápsulas duras (AEMPS/CIMA, Espanha, nreg 40537), de 19-02-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "indometacina",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/40537/FT_40537.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "metotrexato",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Artrite reumatoide; artrite psoriática; psoríase; doença de Crohn; outras doenças inflamatórias (off-label); neoplasias (doses altas, uso especializado).",
  "proposto": "Artrite reumatoide ativa e grave; artrite idiopática juvenil poliarticular; psoríase grave recalcitrante e artrite psoriática grave; artrite reativa; leucemia aguda linfoblástica e linfomas; neoplasia trofoblástica gestacional (doses orais, uso especializado). Doença de Crohn e outras doenças inflamatórias (não constam do RCM consultado; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"artritis reumatoide activa y grave... formas poliartríticas de artritis idiopática juvenil... psoriasis discapacitante recalcitrante grave... artritis psoriásica grave... artritis reactiva... leucemias agudas... linfomas\" (40698: \"neoplasia trofoblástica gestacional (coriocarcinoma)\")",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metotrexato",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "Artrite reumatoide: 7,5–15 mg 1×/semana, aumentar até 20–25 mg/semana (SC se intolerância ou resposta insuficiente).\nPsoríase: 7,5–25 mg/semana.",
  "proposto": "Artrite reumatoide: 7,5 mg 1×/semana; aumentar 2,5 mg/semana conforme resposta; dose ótima 7,5–15 mg; máx. 20 mg/semana por via oral (via SC se intolerância ou resposta insuficiente: não consta do RCM consultado; confirmar).\nPsoríase e artrite psoriática: 7,5 mg 1×/semana; aumento gradual; geralmente máx. 25 mg/semana (>20 mg/semana: maior toxicidade, sobretudo mielossupressão).\nArtrite reativa: 7,5–20 mg 1×/semana.\nDose SEMANAL única: indicar o dia da semana na receita.",
  "rcm_secao": "4.2",
  "citacao": "\"la dosis óptima está entre 7,5 y 15 mg, no debiendo exceder de 20 mg semanales.\" (AR) / \"no deberá superar una dosis semanal de 25 mg\" (psoriasis)",
  "classe": "Erro clínico"
 },
 {
  "id": "metotrexato",
  "ficheiro": "edicao/g09.json",
  "campo": "ir",
  "atual": "ClCr 60–79: reduzir 25%; 30–59: reduzir 50%; <30: contraindicado.",
  "proposto": "ClCr 60–89: sem ajuste; 30–59: 50% da dose; <30: contraindicado.",
  "rcm_secao": "4.2",
  "citacao": "\"Aclaramiento de creatinina (ml/min) >60: 100%; 30-59: 50%; <30: No se debe administrar metotrexato\" (dosis <100 mg/m2)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metotrexato",
  "ficheiro": "edicao/g09.json",
  "campo": "ih",
  "atual": "Contraindicado em IH significativa.",
  "proposto": "Contraindicado se bilirrubina >5 mg/dL; precaução máxima em doença hepática significativa, sobretudo alcoólica.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"Metotrexato está contraindicado si el valor de bilirrubina es mayor de 5 mg/dl (85,5 µmol/l)\"; \"con gran precaución en pacientes con enfermedad hepática previa o actual significativa, especialmente si es debida al alcohol.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metotrexato",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "IR grave (ClCr <30); IH grave; abuso de álcool; discrasias sanguíneas; imunodeficiência; infeções graves; gravidez e aleitamento; úlceras orais ou GI ativas.",
  "proposto": "Hipersensibilidade; IH (bilirrubina >5 mg/dL); alcoolismo; IR grave (ClCr <30); discrasias sanguíneas pré-existentes; imunodeficiência; infeções graves (tuberculose, VIH); estomatite, úlceras orais ou doença ulcerosa GI ativa; amamentação; vacinas vivas atenuadas; gravidez (indicações não oncológicas).",
  "rcm_secao": "4.3",
  "citacao": "\"Insuficiencia hepática (bilirrubina sérica > 5 mg/dl)... Alcoholismo... Vacunación concomitante de vacuna de microorganismos vivos atenuados... en el caso de indicaciones no oncológicas: Embarazo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metotrexato",
  "ficheiro": "edicao/g09.json",
  "campo": "ped",
  "atual": "Artrite idiopática juvenil: 10–15 mg/m²/semana.",
  "proposto": "Artrite idiopática juvenil poliarticular (≥3 anos): 10–15 mg/m² 1×/semana por via oral; casos refratários até 15–20 mg/m²/semana; em unidade especializada.",
  "rcm_secao": "4.2",
  "citacao": "\"Posología en niños ≥ 3 años y adolescentes con formas poliartríticas de artritis idiopática juvenil: 10-15 mg/m2... una vez por semana... casos refractarios... 15-20 mg/m2\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metotrexato",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicado.",
  "rcm_secao": "4.3",
  "citacao": "\"Lactancia (ver sección 4.6).\" (contraindicado)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metotrexato",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Metotrexato Semanal Wyeth 2,5 mg comprimidos (AEMPS/CIMA, Espanha, nreg 85482), de 31-08-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "metotrexato",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/85482/FT_85482.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "leflunomida",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "10–20 mg 1×/dia (dose de carga não habitual atualmente).",
  "proposto": "Artrite reumatoide: dose de carga habitual 100 mg 1×/dia durante 3 dias (a omissão pode reduzir os efeitos adversos); manutenção 10–20 mg 1×/dia.\nArtrite psoriática: carga 100 mg 1×/dia durante 3 dias; manutenção 20 mg 1×/dia.",
  "rcm_secao": "4.2",
  "citacao": "\"a terapêutica com leflunomida é normalmente iniciada com uma dose de carga de 100 mg, uma vez por dia, durante 3 dias. A omissão da dose de carga pode diminuir o risco de acontecimentos adversos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "leflunomida",
  "ficheiro": "edicao/g09.json",
  "campo": "ir",
  "atual": "Não recomendada em IR moderada/grave.",
  "proposto": "IR ligeira: sem ajuste; moderada a grave: contraindicada.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"Doentes com insuficiência renal moderada a grave, dado não haver experiência clínica suficiente neste grupo de doentes\" (contraindicação); \"Não se recomenda ajustamento da dose em doentes com insuficiência renal ligeira.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "leflunomida",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "IH; imunodeficiência grave; mielossupressão; infeções graves; IR moderada/grave; gravidez (e mulheres sem contraceção eficaz).",
  "proposto": "Hipersensibilidade à leflunomida, à teriflunomida ou aos excipientes (sobretudo com antecedentes de SSJ, NET ou eritema multiforme); disfunção hepática; imunodeficiência grave (ex.: SIDA); insuficiência medular óssea ou citopenias significativas não relacionadas com a doença; infeções graves; IR moderada a grave; hipoproteinémia grave (ex.: síndrome nefrótico); gravidez e mulheres em idade fértil sem contraceção eficaz (durante o tratamento e enquanto o metabolito ativo >0,02 mg/L); amamentação.",
  "rcm_secao": "4.3",
  "citacao": "\"Doentes com hipoproteinémia grave, por exemplo no síndrome nefrótico\"; \"Mulheres a amamentar\"; \"Hipersensibilidade (sobretudo na presença de antecedentes de síndrome de Stevens-Johnson, necrose epidérmica tóxica ou eritema multiforme)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "leflunomida",
  "ficheiro": "edicao/g09.json",
  "campo": "prec",
  "atual": "Semivida muito longa (metabolito ativo): para engravidar ou em toxicidade, procedimento de eliminação com colestiramina. Hemograma, transaminases e PA regulares.",
  "proposto": "Semivida muito longa do metabolito ativo: para engravidar ou em toxicidade, procedimento de eliminação com colestiramina (8 g 3×/dia durante 11 dias) ou carvão ativado. ALT e hemograma completo antes de iniciar, de 2 em 2 semanas nos primeiros 6 meses e de 8 em 8 semanas depois; vigiar a PA.",
  "rcm_secao": "4.2",
  "citacao": "\"Devem ser controlados a alanina aminotransferase (ALT)... e hemograma completo... antes do início do tratamento... de 2 em 2 semanas durante os primeiros seis meses de tratamento, e de 8 em 8 semanas posteriormente\"; 4.4: \"8 g de colestiramina 3 vezes por dia durante 11 dias\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "leflunomida",
  "ficheiro": "edicao/g09.json",
  "campo": "gr",
  "atual": "Contraindicada.",
  "proposto": "Contraindicada. Contraceção eficaz durante o tratamento e até 2 anos depois, ou até 11 dias após procedimento de eliminação (colestiramina ou carvão ativado), com confirmação por 2 doseamentos (<0,02 mg/L) separados por ≥14 dias.",
  "rcm_secao": "4.6",
  "citacao": "\"O Arava está contraindicado durante a gravidez... As mulheres em idade fértil deverão utilizar métodos contraceptivos eficazes durante e até 2 anos após o tratamento... ou até 11 dias após o tratamento (ver período de washout abreviado)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "leflunomida",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicada (leflunomida e metabolitos excretam-se no leite em animais).",
  "rcm_secao": "4.6",
  "citacao": "\"mulheres que amamentam não devem ser tratadas com leflunomida.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "leflunomida",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Arava (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "leflunomida",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/arava-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "febuxostate",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Hiperuricemia crónica com deposição de uratos (gota); prevenção da hiperuricemia na síndrome de lise tumoral (120 mg).",
  "proposto": "Hiperuricemia crónica com deposição de uratos (história ou presença de tofos e/ou artrite gotosa); prevenção e tratamento da hiperuricemia em adultos sob quimioterapia por neoplasias hematológicas com risco intermédio a elevado de síndrome de lise tumoral.",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamento de hiperuricémia crónica em quadros clínicos nos quais já tenha ocorrido deposição de urato... prevenção e tratamento da hiperuricémia em doentes adultos submetidos a quimioterapia para neoplasias hematológicas em risco intermédio a elevado de Síndrome de Lise Tumoral (SLT).\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "febuxostate",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "80 mg 1×/dia; aumentar a 120 mg se ácido úrico >6 mg/dL após 2–4 semanas.",
  "proposto": "Gota: 80 mg 1×/dia; se urato >6 mg/dL (357 µmol/L) após 2–4 semanas, 120 mg 1×/dia.\nSíndrome de lise tumoral: 120 mg 1×/dia, iniciar 2 dias antes da quimioterapia e manter ≥7 dias (até 9, conforme a duração da quimioterapia).",
  "rcm_secao": "4.2",
  "citacao": "\"Síndrome de Lise Tumoral: A dose oral recomendada de ADENURIC é de 120 mg uma vez ao dia... iniciado dois dias antes do início da terapêutica citotóxica e continuado durante um mínimo de 7 dias; ... até 9 dias\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "febuxostate",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Associação com azatioprina ou mercaptopurina.",
  "proposto": "Hipersensibilidade ao febuxostato ou aos excipientes. Azatioprina e mercaptopurina: uso concomitante não recomendado (se inevitável, reduzir a dose destas para ≤20%).",
  "rcm_secao": "4.3/4.5",
  "citacao": "4.3: \"Hipersensibilidade à substância ativa ou a qualquer um dos excipientes\"; 4.5: \"não se recomenda o seu uso concomitante\" (mercaptopurina/azatioprina)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "febuxostate",
  "ficheiro": "edicao/g09.json",
  "campo": "intx",
  "atual": "Azatioprina e mercaptopurina (toxicidade grave; contraindicado); teofilina.",
  "proposto": "Azatioprina e mercaptopurina (mielotoxicidade; uso concomitante não recomendado; se inevitável, reduzir a dose destas para 20% ou menos).",
  "rcm_secao": "4.5",
  "citacao": "\"A administração simultânea de febuxostate 80 mg e teofilina 400 mg... O febuxostate 80 mg pode ser utilizado em doentes tratados em simultâneo com teofilina sem risco\"; \"a dose de mercaptopurina/azatioprina deve ser reduzida para 20% ou menos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "febuxostate",
  "ficheiro": "edicao/g09.json",
  "campo": "ih",
  "atual": "Ligeira: máx. 80 mg; moderada/grave: não estudado.",
  "proposto": "Ligeira (Child-Pugh A): 80 mg/dia; moderada: informação limitada; grave (Child-Pugh C): não estudado.",
  "rcm_secao": "4.2",
  "citacao": "\"A dose recomendada em doentes com disfunção hepática ligeira é de 80 mg. A informação disponível de doentes com disfunção hepática moderada é limitada.\"; \"não foram estudadas em doentes com disfunção hepática grave (Classe C de Child Pugh)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "febuxostate",
  "ficheiro": "edicao/g09.json",
  "campo": "gr",
  "atual": "Não recomendado.",
  "proposto": "Não deve ser utilizado (dados humanos muito limitados).",
  "rcm_secao": "4.6",
  "citacao": "\"O febuxostate não deve ser utilizado durante a gravidez.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "febuxostate",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não deve ser utilizado (excreção no leite em animais; risco para o lactente não excluído).",
  "rcm_secao": "4.6",
  "citacao": "\"O febuxostate não deve ser utilizado durante a amamentação.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "febuxostate",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Adenuric (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "febuxostate",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/adenuric-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "acido-alendronico",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Anomalias do esófago que atrasam o esvaziamento (estenose, acalasia); incapacidade de permanecer de pé ou sentado 30 min; hipocalcemia; ClCr <35.",
  "proposto": "Hipersensibilidade; anomalias do esófago que atrasam o esvaziamento (estenose, acalasia); incapacidade de permanecer de pé ou sentado durante 30 min; hipocalcemia. ClCr <35: não recomendado (ver IR).",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad al principio activo... Anormalidades esofágicas... Imposibilidad de permanecer en posición sentada erguida o en bipedestación durante al menos 30 minutos. Hipocalcemia.\" (4.2: \"no está recomendado... aclaramiento de creatinina sea menor de 35 ml/min\")",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-alendronico",
  "ficheiro": "edicao/g09.json",
  "campo": "gr",
  "atual": "Contraindicado.",
  "proposto": "Não deve ser utilizado na gravidez.",
  "rcm_secao": "4.6",
  "citacao": "\"No se debe utilizar FOSAMAX Semanal durante el embarazo.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-alendronico",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não deve ser utilizado durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"FOSAMAX Semanal no se debe utilizar durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-alendronico",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Fosamax Semanal 70 mg comprimidos (AEMPS/CIMA, Espanha, nreg 63955), de 20-09-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "acido-alendronico",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/63955/FT_63955.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "risedronato",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Hipocalcemia; ClCr <30; gravidez.",
  "proposto": "Hipersensibilidade; hipocalcemia; gravidez e amamentação; IR grave (ClCr <30).",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad al principio activo... Hipocalcemia... Embarazo y lactancia. Insuficiencia renal grave (aclaramiento de creatinina <30 ml/min).\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "risedronato",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicado.",
  "rcm_secao": "4.3",
  "citacao": "\"Embarazo y lactancia.\" (contraindicado)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "risedronato",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Actonel Semanal 35 mg comprimidos revestidos (AEMPS/CIMA, Espanha, nreg 65167), de 04-11-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "risedronato",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/65167/FT_65167.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "acido-zoledronico",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Osteoporose (5 mg anual); doença de Paget; prevenção de eventos ósseos em metástases ósseas e mieloma; hipercalcemia maligna (4 mg).",
  "proposto": "Aclasta (5 mg): osteoporose pós-menopáusica e em homens com risco elevado de fratura (incluindo fratura recente da anca); osteoporose associada a glucocorticoides sistémicos de longa duração; doença de Paget do osso.\nZometa (4 mg): prevenção de complicações ósseas em neoplasias avançadas com envolvimento ósseo (incl. mieloma); hipercalcemia induzida por tumores.",
  "rcm_secao": "4.1",
  "citacao": "Aclasta: \"Tratamento da osteoporose... em mulheres pós-menopáusicas... em homens adultos... associada à terapêutica sistémica de longa duração com glucocorticoides... doença óssea de Paget em adultos\"; Zometa: \"Prevenção de complicações ósseas... em doentes adultos com neoplasias em estado avançado com envolvimento ósseo. Tratamento de... hipercalcemia induzida por tumores\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-zoledronico",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "Osteoporose: 5 mg IV 1×/ano (≥15 min).\nHipercalcemia maligna: 4 mg IV em 15 min.\nMetástases ósseas: 4 mg cada 3–4 semanas (ajuste renal).",
  "proposto": "Osteoporose: 5 mg IV 1×/ano (perfusão ≥15 min); doente bem hidratado; cálcio e vitamina D adequados.\nDoença de Paget: 5 mg IV em perfusão única; cálcio elementar ≥500 mg 2×/dia nos 10 dias seguintes; retratamento possível após ≥1 ano.\nHipercalcemia maligna: 4 mg IV em dose única (≥15 min).\nPrevenção de complicações ósseas: 4 mg IV de 3 em 3 a 4 em 4 semanas; cálcio 500 mg e vitamina D 400 UI/dia por via oral.",
  "rcm_secao": "4.2",
  "citacao": "Aclasta: \"uma perfusão intravenosa única de 5 mg... Paget... suplementos de cálcio... pelo menos 500 mg de cálcio elementar duas vezes por dia, durante, pelo menos, os 10 dias subsequentes\"; Zometa: \"suplemento diário de 500 mg de cálcio e 400 UI de vitamina D\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-zoledronico",
  "ficheiro": "edicao/g09.json",
  "campo": "ir",
  "atual": "Osteoporose: ClCr <35 contraindicado. Oncologia: ClCr 50–60 3,5 mg; 40–49 3,3 mg; 30–39 3 mg; <30 não recomendado.",
  "proposto": "Osteoporose/Paget (Aclasta): ClCr ≥35: sem ajuste; <35: contraindicado. Oncologia (Zometa): ClCr >60: 4 mg; 50–60: 3,5 mg; 40–49: 3,3 mg; 30–39: 3 mg; <30: não recomendado (prevenção de complicações ósseas).",
  "rcm_secao": "4.2",
  "citacao": "Aclasta: \"contraindicado em doentes com depuração da creatinina < 35 ml/min\"; Zometa: \"> 60: 4,0 mg; 50–60: 3,5 mg; 40–49: 3,3 mg; 30–39: 3,0 mg\"; \"CLcr < 30 ml/min\" não se recomenda",
  "classe": "Formato"
 },
 {
  "id": "acido-zoledronico",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Hipocalcemia; ClCr <35 (Aclasta); gravidez.",
  "proposto": "Hipersensibilidade ao ácido zoledrónico ou a outros bifosfonatos; hipocalcemia e ClCr <35 (Aclasta); gravidez (Aclasta); amamentação.",
  "rcm_secao": "4.3",
  "citacao": "Aclasta: \"Hipersensibilidade... a qualquer bifosfonato... hipocalcemia... depuração da creatinina < 35 ml/min... Durante a gravidez e aleitamento\"; Zometa: \"Hipersensibilidade... a outros bifosfonatos... Amamentação\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-zoledronico",
  "ficheiro": "edicao/g09.json",
  "campo": "gr",
  "atual": "Contraindicado.",
  "proposto": "Contraindicado (Aclasta); não deve ser utilizado (Zometa). Evitar gravidez em mulheres com potencial para engravidar.",
  "rcm_secao": "4.6",
  "citacao": "Aclasta: \"está contraindicado durante a gravidez\"; Zometa: \"não deve ser utilizado durante a gravidez. As mulheres com potencial para engravidar devem ser aconselhadas a evitar uma gravidez.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-zoledronico",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicado.",
  "rcm_secao": "4.6",
  "citacao": "\"Aclasta está contraindicado durante a amamentação\"; \"Zometa está contraindicado em mulheres a amamentar\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-zoledronico",
  "ficheiro": "edicao/g09.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Não deve ser utilizado <18 anos (sem recomendação posológica).",
  "rcm_secao": "4.2",
  "citacao": "Aclasta: \"não deve ser utilizado em crianças e adolescentes com menos de 18 anos\"; Zometa: \"não pode ser feita qualquer recomendação posológica.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-zoledronico",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Aclasta e RCM Zometa (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "acido-zoledronico",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/aclasta-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "denosumab",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Osteoporose pós-menopáusica e masculina, incluindo induzida por corticoides (60 mg); prevenção de eventos ósseos em metástases e tumor de células gigantes (120 mg).",
  "proposto": "Prolia (60 mg): osteoporose pós-menopáusica e masculina com risco aumentado de fratura; perda óssea associada a ablação hormonal no cancro da próstata; perda óssea associada a corticoterapia sistémica prolongada.\nXgeva (120 mg): prevenção de acontecimentos ósseos em adultos com doenças malignas avançadas que envolvem o osso; tumor de células gigantes do osso irressecável (adultos e adolescentes com maturidade esquelética).",
  "rcm_secao": "4.1",
  "citacao": "Prolia: \"osteoporose em mulheres na pós-menopausa e em homens com um risco aumentado de fraturas... perda óssea associada à ablação hormonal em homens com cancro da próstata... terapêutica adrenocorticosteroide sistémica a longo prazo\"; Xgeva: \"Prevenção de acontecimentos ósseos... doenças malignas avançadas que envolvem o osso... tumor de células gigantes do osso\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "denosumab",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "Osteoporose: 60 mg SC cada 6 meses (sem atrasos >4 semanas).\nOncologia: 120 mg SC cada 4 semanas.",
  "proposto": "Osteoporose (Prolia): 60 mg SC de 6 em 6 meses (sem atrasos >4 semanas: não consta do RCM; confirmar); suplementos de cálcio e vitamina D.\nOncologia (Xgeva): 120 mg SC de 4 em 4 semanas; tumor de células gigantes: doses adicionais de 120 mg nos dias 8 e 15 do 1.º mês; cálcio ≥500 mg e vitamina D 400 UI/dia, salvo hipercalcemia.",
  "rcm_secao": "4.2",
  "citacao": "Prolia: \"60 mg... uma vez de 6 em 6 meses\"; Xgeva: \"doses adicionais de 120 mg nos dias 8 e 15 do tratamento do primeiro mês\" (tumor de células gigantes); \"suplementos de pelo menos 500 mg de cálcio e 400 UI de vitamina D\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "denosumab",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Hipocalcemia.",
  "proposto": "Hipersensibilidade; hipocalcemia (Prolia; Xgeva: hipocalcemia grave não tratada); lesões não cicatrizadas de cirurgia dentária ou oral (Xgeva).",
  "rcm_secao": "4.3",
  "citacao": "Prolia: \"Hipersensibilidade... Hipocalcemia\"; Xgeva: \"Hipocalcemia grave, não tratada... Lesões não cicatrizadas resultantes de cirurgia dentária ou oral.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "denosumab",
  "ficheiro": "edicao/g09.json",
  "campo": "gr",
  "atual": "Contraindicado.",
  "proposto": "Não recomendado na gravidez nem em mulheres com potencial para engravidar sem contraceção; evitar gravidez durante e ≥5 meses após o tratamento (RCM: não é uma contraindicação).",
  "rcm_secao": "4.6",
  "citacao": "\"Prolia não é recomendado durante a gravidez e em mulheres com potencial para engravidar que não utilizam métodos contraceptivos. As mulheres devem ser aconselhadas a não engravidar durante e pelo menos 5 meses após tratamento\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "denosumab",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite; decidir entre suspender a amamentação ou o tratamento, ponderando benefício para o lactente e para a mulher.",
  "rcm_secao": "4.6",
  "citacao": "\"Tem de ser tomada uma decisão sobre a descontinuação da amamentação ou a abstenção da terapêutica com Prolia tendo em conta o benefício da amamentação\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "denosumab",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Prolia e RCM Xgeva (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "denosumab",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/prolia-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "colecalciferol",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Hipercalcemia; hipercalciúria grave; litíase cálcica; hipervitaminose D.",
  "proposto": "Hipersensibilidade; hipercalcemia ou hipercalciúria; hipervitaminose D; litíase renal (nefrolitíase, nefrocalcinose); IR grave.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad... Hipercalcemia o hipercalciuria. Hipervitaminosis D. Cálculos renales (nefrolitiasis, nefrocalcinosis en pacientes con hipercalcemia crónica). Insuficiencia renal grave.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "colecalciferol",
  "ficheiro": "edicao/g09.json",
  "campo": "ir",
  "atual": "Na DRC avançada a ativação renal está comprometida (considerar calcitriol/alfacalcidol conforme PTH e fósforo).",
  "proposto": "IR ligeira a moderada: sem ajuste; grave: não utilizar (considerar calcitriol/alfacalcidol na DRC avançada, conforme PTH e fósforo; não consta do RCM; confirmar).",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"Pacientes con insuficiencia renal leve o moderada: no se requiere ajuste específico. Colecalciferol no debe utilizarse en pacientes con insuficiencia renal grave.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "colecalciferol",
  "ficheiro": "edicao/g09.json",
  "campo": "ped",
  "atual": "Lactentes: 400 UI/dia no 1.º ano.",
  "proposto": "Prevenção: 0–11 anos 400 UI/dia; 12–18 anos 600–800 UI/dia. Tratamento da deficiência: ajustar por 25(OH)D; máx. 1000 UI/dia (<1 ano), 2000 UI/dia (1–10 anos), 4000 UI/dia (>11 anos).",
  "rcm_secao": "4.2",
  "citacao": "\"0 a 11 años... 2 gotas (400 UI) por día... 12 a 18 años... 600-800 UI por día... no debería exceder de 1.000 UI al día para niños menores de 1 año, 2.000 UI al día para niños de 1 a 10 años y 4.000 UI al día para adolescentes > 11 años.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "colecalciferol",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Pode ser utilizado se necessário; ter em conta a vitamina D que o lactente recebe do leite materno ao prescrever-lhe suplemento. Não substitui a suplementação do recém-nascido.",
  "rcm_secao": "4.6",
  "citacao": "\"Si es necesario, se puede prescribir vitamina D3 en mujeres en período de lactancia... cuando se prescriba vitamina D3 a un lactante, el médico debe tener en cuenta la dosis adicional... que está tomando la madre.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "colecalciferol",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Colecalciferol Normon 10.000 UI/mL gotas orais em solução (AEMPS/CIMA, Espanha, nreg 89368), de 20-02-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "colecalciferol",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/89368/FT_89368.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "calcitriol",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Hiperparatiroidismo secundário na DRC; hipoparatiroidismo; raquitismo dependente da vitamina D.",
  "proposto": "Osteodistrofia renal na DRC (sobretudo em hemodiálise); hiperparatiroidismo secundário na DRC (não consta do RCM consultado; confirmar); hipoparatiroidismo pós-cirúrgico ou idiopático; pseudo-hipoparatiroidismo; raquitismo dependente da vitamina D e hipofosfatémico resistente; osteomalacia; pré-operatório do hiperparatiroidismo primário.",
  "rcm_secao": "4.1",
  "citacao": "\"osteodistrofia renal, en pacientes con insuficiencia renal crónica... Hipoparatiroidismo postquirúrgico... idiopático. Pseudohipoparatiroidismo. Raquitismo dependiente de la vitamina D. Raquitismo hipofosfatémico resistente a la vitamina D. Osteomalacia. Tratamiento prequirúrgico en hiperparatiroidismo primario\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "calcitriol",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "0,25 µg/dia ou em dias alternados; ajustar a cada 2–4 semanas (0,5–1 µg/dia).",
  "proposto": "Osteodistrofia renal (dialisados): 0,25 µg/dia (ou em dias alternados se normocalcémico/hipocalcemia ligeira); aumentar 0,25 µg/dia a cada 2–4 semanas; manutenção habitual 0,5–1 µg/dia.\nHipoparatiroidismo e raquitismo: 0,25 µg/dia de manhã; aumentar a cada 2–4 semanas.\nCalcemia pelo menos 2×/semana na fase de ajuste e depois mensal; suspender se calcemia >1 mg/dL acima do normal.",
  "rcm_secao": "4.2",
  "citacao": "\"Hipoparatiroidismo y raquitismo: La dosis inicial recomendada de calcitriol es de 0,25 microgramos/día, administrada por la mañana\"; \"No se debe sobrepasar una dosis acumulada máxima total de 12 microgramos por semana\" (pulsos)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "calcitriol",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Hipercalcemia; intoxicação por vitamina D.",
  "proposto": "Hipersensibilidade; hipercalcemia; intoxicação por vitamina D.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad al principio activo... no debe ser administrado a pacientes con hipercalcemia o con evidencia de toxicidad de vitamina D.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "calcitriol",
  "ficheiro": "edicao/g09.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Segurança e eficácia não estabelecidas; sem recomendação posológica (uso especializado).",
  "rcm_secao": "4.2",
  "citacao": "\"No se ha establecido todavía la seguridad y eficacia de Rocaltrol cápsulas en niños para poder hacer una recomendación posológica.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "calcitriol",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "O calcitriol exógeno passa presumivelmente para o leite; vigiar a calcemia da mãe e do lactente.",
  "rcm_secao": "4.6",
  "citacao": "\"la lactancia materna durante el tratamiento con Rocaltrol exige la vigilancia de las concentraciones séricas de calcio en la madre y el niño.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "calcitriol",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Rocaltrol 0,25 µg cápsulas moles (AEMPS/CIMA, Espanha, nreg 55973), de 02-09-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "calcitriol",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/55973/FT_55973.html",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 },
 {
  "id": "teriparatida",
  "ficheiro": "edicao/g09.json",
  "campo": "ind",
  "atual": "Osteoporose grave com alto risco de fratura (pós-menopáusica, masculina, induzida por corticoides).",
  "proposto": "Adultos: osteoporose estabelecida em mulheres pós-menopáusicas e em homens com risco aumentado de fratura; osteoporose associada a glucocorticoide sistémico sustentado, em mulheres e homens com risco aumentado de fratura.",
  "rcm_secao": "4.1",
  "citacao": "\"tratamento da osteoporose estabelecida em mulheres pós-menopáusicas e em homens com risco aumentado de fraturas... osteoporose associada a terapêutica glucocorticoide sistémica sustentada em mulheres e homens com risco aumentado de fraturas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "teriparatida",
  "ficheiro": "edicao/g09.json",
  "campo": "pos",
  "atual": "20 µg SC 1×/dia, até 24 meses.",
  "proposto": "20 µg SC 1×/dia (coxa ou abdómen), até 24 meses (não repetir ao longo da vida); cálcio e vitamina D se a dieta for deficitária; seguir com outro tratamento da osteoporose.",
  "rcm_secao": "4.2",
  "citacao": "\"20 microgramas, administrada uma vez por dia... duração máxima do tratamento... 24 meses... Os doentes devem fazer suplementos de cálcio e vitamina D se a dieta... for deficitária... injeção subcutânea na coxa ou no abdómen.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "teriparatida",
  "ficheiro": "edicao/g09.json",
  "campo": "ci",
  "atual": "Hipercalcemia; doença de Paget; elevação inexplicada da fosfatase alcalina; radioterapia esquelética prévia; metástases ósseas ou neoplasia óssea; IR grave; gravidez.",
  "proposto": "Hipersensibilidade; gravidez e aleitamento; hipercalcemia pré-existente; IR grave; doenças ósseas metabólicas que não a osteoporose primária ou induzida por glucocorticoides (incl. hiperparatiroidismo e doença de Paget); aumento inexplicado da fosfatase alcalina; radioterapia prévia do esqueleto; neoplasias ósseas ou metástases ósseas.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidade... Gravidez e aleitamento... Hipercalcemia pré-existente... Compromisso renal grave... Doenças ósseas metabólicas (incluindo hiperparatiroidismo e a Doença de Paget do osso)... Aumentos inexplicáveis da fosfatase alcalina... Prévia radioterapia do esqueleto... neoplasias ósseas ou metástases ósseas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "teriparatida",
  "ficheiro": "edicao/g09.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicada.",
  "rcm_secao": "4.6",
  "citacao": "\"FORSTEO é contraindicado durante o aleitamento.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "teriparatida",
  "ficheiro": "edicao/g09.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Forsteo (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "(referência documental)",
  "classe": "Formato"
 },
 {
  "id": "teriparatida",
  "ficheiro": "edicao/g09.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/forsteo-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "(ligação ao documento consultado)",
  "classe": "Formato"
 }
]
```

## Aplicação no PR

- Aplicadas as propostas com citação, exceto: `int` (Fase 3), itens "A confirmar", `marcas`/`apres` e notas de formato sem texto.
- Fichas continuam **não validadas** até revisão do RG.
