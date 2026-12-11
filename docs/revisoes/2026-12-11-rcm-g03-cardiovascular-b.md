# Revisão contra RCM/ficha técnica: grupo 3 (cardiovascular B), 2026-12-11

Âmbito: 23 fichas de `edicao/g03.json` (eplerenona a propranolol). Revisão automática assistida; nenhuma ficha foi alterada. Todas as propostas ficam por validar por um revisor clínico e pelo RG.

## Fontes

- EMA (RCM em português, Anexo I, consultado em 11-12-2026; nenhum dos PDFs indica a data de revisão do texto):
  - Aprovel: https://www.ema.europa.eu/pt/documents/product-information/aprovel-epar-product-information_pt.pdf
  - Micardis: https://www.ema.europa.eu/pt/documents/product-information/micardis-epar-product-information_pt.pdf
  - Entresto: https://www.ema.europa.eu/pt/documents/product-information/entresto-epar-product-information_pt.pdf
- CIMA (AEMPS, Espanha; API pública /cima/rest e /cima/dochtml), consultado em 11-12-2026; texto original em espanhol, citações transcritas em espanhol (o HTML mostra "?" no lugar de ≥/≤/µ em alguns valores; onde isso torna o valor ambíguo a proposta fica como A confirmar):
  - eplerenona: Inspra 25 mg, nreg 66356, FT de 28-01-2025: https://cima.aemps.es/cima/dochtml/ft/66356/FT_66356.html
  - acetazolamida: Edemox 250 mg, nreg 24408, FT de 21-10-2024: https://cima.aemps.es/cima/dochtml/ft/24408/FT_24408.html
  - manitol: Osmofundina Concentrada 20 %, nreg 43560, FT de 16-06-2026: https://cima.aemps.es/cima/dochtml/ft/43560/FT_43560.html
  - captopril: Captopril Cinfa 25 mg, nreg 62304, FT de 26-10-2026: https://cima.aemps.es/cima/dochtml/ft/62304/FT_62304.html
  - enalapril: Renitec 20 mg, nreg 57773, FT de 19-01-2022: https://cima.aemps.es/cima/dochtml/ft/57773/FT_57773.html
  - lisinopril: Zestril 20 mg, nreg 59127, FT de 31-08-2021: https://cima.aemps.es/cima/dochtml/ft/59127/FT_59127.html
  - perindopril: Perindopril TecniGen 4 mg, nreg 72240, FT de 26-08-2021: https://cima.aemps.es/cima/dochtml/ft/72240/FT_72240.html
  - candesartan: Atacand 8 mg, nreg 61893, FT de 26-02-2025: https://cima.aemps.es/cima/dochtml/ft/61893/FT_61893.html
  - losartan: Cozaar 50 mg, nreg 60913, FT de 13-03-2025: https://cima.aemps.es/cima/dochtml/ft/60913/FT_60913.html
  - valsartan: Diovan 160 mg, nreg 64473, FT de 12-05-2025: https://cima.aemps.es/cima/dochtml/ft/64473/FT_64473.html
  - olmesartan-medoxomilo: Olmetec 20 mg, nreg 65496, FT de 10-06-2025: https://cima.aemps.es/cima/dochtml/ft/65496/FT_65496.html
  - lercanidipina: Zanidip 10 mg, nreg 61653, FT de 16-12-2021: https://cima.aemps.es/cima/dochtml/ft/61653/FT_61653.html
  - nifedipina: Adalat Oros 30 mg, nreg 59538, FT de 21-12-2021: https://cima.aemps.es/cima/dochtml/ft/59538/FT_59538.html
  - nimodipina: Nimodipino Stadafarma 30 mg (oral), nreg 84780, FT de 01-10-2024: https://cima.aemps.es/cima/dochtml/ft/84780/FT_84780.html
  - nimodipina: Nimodipino Altan 0,2 mg/mL (IV), nreg 67042, FT de 19-06-2025: https://cima.aemps.es/cima/dochtml/ft/67042/FT_67042.html
  - felodipina: Plendil 5 mg, nreg 59269, FT de 23-06-2023: https://cima.aemps.es/cima/dochtml/ft/59269/FT_59269.html
  - atenolol: Tenormin 50 mg, nreg 56967, FT de 25-03-2026: https://cima.aemps.es/cima/dochtml/ft/56967/FT_56967.html
  - metoprolol: Lopresor 100 mg (oral), nreg 54503, FT de 27-11-2026: https://cima.aemps.es/cima/dochtml/ft/54503/FT_54503.html
  - metoprolol: Beloken 1 mg/ml (IV), nreg 56989, FT de 27-11-2026: https://cima.aemps.es/cima/dochtml/ft/56989/FT_56989.html
  - nebivolol: Lobivon 5 mg, nreg 61428, FT de 08-11-2025: https://cima.aemps.es/cima/dochtml/ft/61428/FT_61428.html
  - carvedilol: Carvedilol Cinfa 25 mg, nreg 68328, FT de 01-10-2024: https://cima.aemps.es/cima/dochtml/ft/68328/FT_68328.html
  - propranolol: Propranolol Accord 40 mg, nreg 77175, FT de 28-05-2025: https://cima.aemps.es/cima/dochtml/ft/77175/FT_77175.html
- Não usados: DailyMed/openFDA, mapaterapeutico.pt, Infomed, MRI Product Index. Bronchitol (manitol inalado) e Hemangiol (propranolol pediátrico) excluídos conforme indicado; manitol IV com FT de Osmofundina.
- Sem FT localizada (marcas de referência não comercializadas no CIMA): Capoten, Coversyl (sal arginina), Nimotop, Diamox, Inderal; usados genéricos/outras marcas indicadas.

## Verificações estruturais (as 23 fichas)

- `npm run validar`: sem erros estruturais; as 23 fichas têm os avisos comuns (sem `rcm`, sem `al`, `fonte` genérica "Redigida a partir de informação clínica geral"). Nenhuma contém "(confirmar)" nas marcas.
- `cod` coerente com o grupo 3 em todas; campo `sub` ausente em todas (recomendado).
- Alvos de `int`: todos encontram ficha, DCI/primeira palavra ou tag (acido-acetilsalicilico, digoxina e amiodarona existem em `index.html`). Interações grau 3 sem retorno: eplerenona→cyp3a4-forte (itraconazol e claritromicina não referem eplerenona), lercanidipina→cyp3a4-forte e →ciclosporina, nifedipina→rifampicina, nimodipina→indutor-forte. As restantes (IECA/ARA/sacubitril-valsartan, β-bloqueantes/verapamilo) são simétricas.
- Tags fora do vocabulário em uso (informação): hipercaliemiante, anti-hipertensor, antagonista-calcio, di-hidropiridina, substrato-cyp3a4, cyp2d6, bradicardizante, bloqueador-alfa, inibidor-neprilisina, inibidor-anidrase-carbonica, medicina-viajante, diuretico-osmotico.

## Eplerenona (3.4.1.3) — id `eplerenona`

Referência: Inspra 25 mg (referência; Inspra 50 mg nreg 66355 não consultada).

- `fonte` proposta: Ficha técnica Inspra 25 mg (AEMPS/CIMA, Espanha, nreg 66356), de 28-01-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/66356/FT_66356.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Insuficiência cardíaca com fração de ejeção reduzida (classe NYHA II) e disfunção ventricular esquerda pós-enfarte, em associação à terapêutica standard. | Insuficiência cardíaca após enfarte agudo do miocárdio recente, em doentes estáveis com disfunção ventricular esquerda (FEVE ≤40 %) e sinais clínicos de IC, em associação à terapêutica standard (incl. β-bloqueantes); insuficiência cardíaca crónica NYHA II com disfunção sistólica (FEVE ≤30 %), em associação à terapêutica ótima. | "FEVI ≤ 30%" e "FEVI ? 40 %" (sinal ≥ ilegível no HTML) |
| ci | Erro clínico | 4.3 | K⁺ >5,0 mmol/L no início; ClCr <30; IH grave (Child-Pugh C); inibidores potentes do CYP3A4 (cetoconazol, claritromicina, ritonavir); associação com outros poupadores de potássio ou suplementos de potássio. | Hipersensibilidade à eplerenona; K⁺ sérico >5,0 mmol/L no início; IR grave (TFGe <30 mL/min/1,73 m²); IH grave (Child-Pugh C); diuréticos poupadores de potássio e inibidores potentes do CYP3A4 (itraconazol, cetoconazol, ritonavir, nelfinavir, claritromicina, telitromicina, nefazodona); suplementos de potássio; associação de IECA e ARA com eplerenona. | "Combinación de un inhibidor de la enzima conversora de angiotensina (ECA) y un antagonista de los receptores de angiotensina (ARA) junto con eplerenona" |
| prec | Desatualizado/incompleto | 4.4 | Potássio e creatinina antes, após 1 semana e 1 mês do início e depois periodicamente. Cuidado com IECA + ARA (tripla associação). | K⁺ e creatinina antes de iniciar, na 1.ª semana, ao mês e depois periodicamente (idosos, IR, diabetes/microalbuminúria: risco acrescido). Não usar suplementos de K⁺ após o início; evitar lítio, ciclosporina e tacrolímus; não recomendados indutores potentes do CYP3A4. Não dializável. | "Durante el tratamiento con eplerenona, se debe evitar la administración de litio, ciclosporina y tacrólimus" |
| pos | Desatualizado/incompleto | 4.2 | Iniciar 25 mg 1×/dia; aumentar para 50 mg 1×/dia em 4 semanas conforme o potássio. | Pós-enfarte: iniciar 25 mg 1×/dia (3–14 dias após o EAM) e aumentar para 50 mg 1×/dia, de preferência em 4 semanas, conforme o K⁺.<br>IC crónica NYHA II: iniciar 25 mg 1×/dia; aumentar para 50 mg 1×/dia (dose máxima), de preferência em 4 semanas.<br>Ajuste pelo K⁺: <5,0 aumentar; 5,0–5,4 manter; 5,5–5,9 reduzir; ≥6,0 suspender (reiniciar com 25 mg em dias alternados se K⁺ <5,0).<br>Inibidores moderados do CYP3A4 (amiodarona, diltiazem, verapamilo): máx. 25 mg/dia. | "La dosis de mantenimiento recomendada de eplerenona es de 50 mg una vez al día." |
| ir | Desatualizado/incompleto | 4.2 | ClCr 30–59: iniciar 25 mg em dias alternados e vigiar K⁺; <30: contraindicada. | ClCr ≥60: sem ajuste da dose inicial; 30–59: iniciar 25 mg em dias alternados e ajustar pelo K⁺; <30: contraindicada. Sem experiência com ClCr <50 após EAM (doses >25 mg/dia não estudadas). Não dializável. | "insuficiencia renal moderada (CrCl 30-60 ml/min) deben iniciar el tratamiento con 25 mg una vez al día en días alternos" |
| ea | Desatualizado/incompleto | 4.8 | Hipercaliemia; tonturas, hipotensão; agravamento da função renal; diarreia, náuseas. Menos ginecomastia que a espironolactona. | Frequentes: hipercaliemia, hipercolesterolemia, insónia, síncope, tonturas, cefaleia, IC esquerda, fibrilhação auricular, hipotensão, tosse, diarreia, náuseas, obstipação, vómitos, exantema, prurido, espasmos musculares, dorsalgia, alteração renal, astenia, aumento de ureia e creatinina. Pouco frequentes: angioedema, ginecomastia. Menos ginecomastia que a espironolactona (não consta do RCM; confirmar). | "hiperpotasemia (ver secciones 4.3 y 4.4), hipercolesterolemia"; "angioedema, hiperhidrosis"; "ginecomastia" (poco frecuentes) |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Desconhece-se se é excretada no leite humano (presente no leite de rata); decidir entre suspender a amamentação ou o fármaco, conforme a importância do tratamento para a mãe. | "Se desconoce si eplerenona se excreta en la leche materna después de la administración por vía oral." |

Conforme / sem alteração proposta: ih (Child-Pugh A/B sem ajuste dose inicial, monitorizar K⁺; C contraindicada); ped (não estabelecida); gr (dados inadequados; prescrever com precaução); marcas/apres (Inspra 25 e 50 mg).

Lacunas em `int` (apenas relato, sem proposta): int não refere ciclosporina/tacrolímus (evitar), digoxina (↑ AUC 16 %), indutores potentes do CYP3A4 (rifampicina, carbamazepina, fenitoína; não recomendado), AINE, α1-bloqueantes. ieca/ara com gravidade 2 está correto (a contraindicação é só para a tripla associação). Simetria: itraconazol e claritromicina (tag cyp3a4-forte) não referem eplerenona; lercanidipina idem. int: alvo 'trimetoprim' sem ficha própria (apenas por tag/DCI; confirmar com npm run validar).

## Acetazolamida (3.4.1.4) — id `acetazolamida`

Referência: Edemox 250 mg (única apresentação oral de acetazolamida no CIMA; não é a marca Diamox).

- `fonte` proposta: Ficha técnica Edemox 250 mg (AEMPS/CIMA, Espanha, nreg 24408), de 21-10-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/24408/FT_24408.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Glaucoma (adjuvante, incluindo crise de glaucoma agudo); prevenção e tratamento do mal agudo de montanha; edema; epilepsia (adjuvante); alcalose metabólica (off-label). | Edema associado a IC congestiva, edema medicamentoso e outras retenções hidrossalinas (isolada ou com outros diuréticos); glaucoma de ângulo aberto e glaucoma secundário (adjuvante); glaucoma agudo de ângulo fechado (tratamento pré-operatório); epilepsia (petit mal, adjuvante). Prevenção e tratamento do mal agudo de montanha; alcalose metabólica (não constam do RCM; confirmar). | "el tratamiento adyuvante de la epilepsia (petit mal)" |
| ci | Erro clínico | 4.3 | Hipersensibilidade às sulfonamidas; hipocaliemia ou hiponatremia; acidose hiperclorémica; IR ou IH graves; insuficiência suprarrenal; uso prolongado no glaucoma de ângulo fechado crónico. | Hipersensibilidade à acetazolamida ou às sulfonamidas; IR grave (TFG <10 mL/min); IH grave ou cirrose; depleção de sódio ou potássio (hiponatremia/hipocaliemia avançadas); acidose hiperclorémica; insuficiência suprarrenal (ex.: doença de Addison); 1.º trimestre da gravidez; uso prolongado no glaucoma crónico de ângulo fechado não congestivo; antecedentes de edema pulmonar não cardiogénico ou de PEGA com acetazolamida. | "Primer trimestre del embarazo (ver sección 4.6)." |
| prec | Desatualizado/incompleto | 4.4 | Vigiar ionograma em tratamentos prolongados. Doentes com DPOC grave (risco de acidose). | Hemograma e ionograma antes e durante o tratamento; acidose em tratamentos prolongados (idosos, DPOC/enfisema); cálculos renais; hiperamoniemia em IH; fotossensibilidade; derrame/descolamento coroideu; edema pulmonar não cardiogénico (suspender); PEGA; reações cutâneas graves; vigiar comportamento suicida (uso em epilepsia). Interfere com o doseamento de teofilina por HPLC; pode dar teste de dopagem positivo. | "Se han notificado casos graves de edema pulmonar no cardiogénico después de tomar acetazolamida, también después de una dosis única" |
| pos | Desatualizado/incompleto | 4.2 | Mal de montanha (prevenção): 125 mg 2×/dia, desde 1 dia antes da subida até 2 dias no ponto mais alto (ou após descida). Tratamento: 250 mg 2×/dia.<br>Glaucoma: 250–1000 mg/dia em tomas divididas. | Edema: 250 mg/dia de manhã; se resposta insuficiente, 250 mg em dias alternados ou 250 mg/dia durante 2 dias seguidos e 1 de pausa.<br>Glaucoma de ângulo aberto: 250 mg 1–4×/dia (>1 g/dia sem benefício adicional).<br>Glaucoma secundário e pré-operatório do agudo de ângulo fechado: 250–1000 mg/dia em várias tomas (250 mg cada 4 h).<br>Epilepsia (adjuvante): iniciar 250 mg 1×/dia; 250–1000 mg/dia (8–20 mg/kg/dia) em várias tomas.<br>Mal agudo de montanha, prevenção: 125 mg 2×/dia, desde 1 dia antes da subida até 2 dias no ponto mais alto (ou após descida); tratamento: 250 mg 2×/dia (não consta do RCM; confirmar). | "La dosis inicial suele ser de 250 mg/día por la mañana." |
| ir | Desatualizado/incompleto | 4.2 | ClCr 10–50: cada 12 h; <10: evitar. | ClCr ≥60: sem ajuste sistemático; 10–59: reduzir a dose para metade ou espaçar as tomas (de cada 6–8 h para cada 12 h); <10: contraindicada. | "En pacientes con insuficiencia renal moderada a severa, se deberá reducir la dosis a la mitad o aumentar el intervalo de administración entre tomas"; 4.3: "filtración glomerular inferior a 10 ml/min" |
| ih | Desatualizado/incompleto | 4.3 / 4.4 | Evitar (risco de encefalopatia hepática). | Contraindicada na IH grave e na cirrose; precaução na IH ligeira a moderada (pode agravar a hiperamoniemia). | "Insuficiencia hepática grave. Pacientes con cirrosis." |
| ped | Desatualizado/incompleto | 4.2 | Mal de montanha: 2,5 mg/kg (máx. 125 mg) cada 12 h. | Segurança e eficácia não estabelecidas em ≤12 anos. Diurético (>12 anos): 5 mg/kg 1×/dia de manhã. Epilepsia e glaucoma: 8–30 mg/kg/dia em doses divididas, máx. 750 mg/dia. Mal agudo de montanha: 2,5 mg/kg (máx. 125 mg) cada 12 h (não consta do RCM; confirmar). | "hasta una dosis máxima diaria de 750 mg, en varias tomas" |
| gr | Erro clínico | 4.3 / 4.6 | Evitar, sobretudo no 1.º trimestre. | Contraindicada no 1.º trimestre; depois, só na ausência de alternativas mais seguras (toxicidade embriofetal em animais). | "El fármaco sólo se debe administrar durante el embarazo (excluyendo el primer trimestre) en caso de ausencia de alternativas terapéuticas más seguras." |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Excretada no leite em níveis baixos; improvável efeito adverso, mas ponderar interromper a amamentação ou o tratamento. | "En madres tratadas con acetazolamida se han detectado niveles bajos en la leche." |
| intx | Desatualizado/incompleto | 4.5 | Aspirina em doses altas (toxicidade de ambos). Aumenta níveis de fenitoína, carbamazepina. Lítio: aumenta excreção. | AAS em doses altas: acidose grave e toxicidade do SNC. ↑ fenitoína (e carbamazepina; ↓ primidona); osteomalacia com antiepiléticos. Lítio: ↑ excreção (↓ níveis). Topiramato: evitar (cálculos renais); outros inibidores da anidrase carbónica: não aconselhado. Ciclosporina, quinidina, anfetaminas, efedrina, memantina: alcalinização da urina com alteração da eliminação. Metenamina: não recomendado. Ciprofloxacina (cristalúria), triazolam (depressão respiratória), timolol. Hipocaliemia com corticoides, anfotericina B, digoxina e tiazidas. Pode potenciar antidiabéticos orais. | "el uso de topiramato y acetazolamida simultáneamente ... debe evitarse el uso conjunto de ambos inhibidores" |
| ea | Desatualizado/incompleto | 4.8 | Parestesias, alteração do paladar (bebidas gaseificadas), poliúria, fadiga; acidose metabólica, hipocaliemia; litíase renal; raramente discrasias sanguíneas e reações cutâneas graves (sulfonamida). | Parestesias, acufenos, alterações do paladar, anorexia, náuseas/vómitos/diarreia, poliúria, cefaleia, tonturas, fadiga, sonolência, fotossensibilidade; em tratamentos prolongados acidose metabólica, hipocaliemia, hiponatremia, cálculos renais/cristalúria; discrasias sanguíneas; reações cutâneas graves (SSJ, NET) e PEGA; edema pulmonar não cardiogénico; osteomalacia com carbamazepina/primidona/fenitoína. Frequências não definidas no RCM. | "No se ha definido la frecuencia de las reacciones adversas." |

Conforme / sem alteração proposta: prec (vigiar ionograma; DPOC) e ea (parestesias, paladar, poliúria, litíase) coerentes, com omissões acima.

Lacunas em `int` (apenas relato, sem proposta): int: ASA (ficha 'acido-acetilsalicilico' em index.html) não refere acetazolamida (gravidade 2, sem exigência de simetria). int omite topiramato, ciclosporina, metenamina, quinidina, digoxina/corticoides (hipocaliemia), triazolam, ciprofloxacina.

## Manitol (3.4.1.5) — id `manitol`

Referência: Osmofundina Concentrada 20 % (IV; o Bronchitol inalado foi excluído).

- `fonte` proposta: Ficha técnica Osmofundina Concentrada 20 % (AEMPS/CIMA, Espanha, nreg 43560), de 16-06-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. A FT de Osmofundina 10 % (nreg 43559, 05-02-2020) tem texto idêntico nas secções consultadas. Secção 4.8 inexistente nas duas FT.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/43560/FT_43560.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão intracraniana (edema cerebral); hipertensão intraocular grave; promoção de diurese em situações selecionadas. | Prevenção da insuficiência renal aguda (após resposta positiva ao teste de perfusão); redução da pressão intracraniana e edema cerebral com barreira hematoencefálica íntegra; diurese forçada para promover a excreção urinária de substâncias tóxicas; apoio ao tratamento sistémico do glaucoma agudo. | "Reducción de la presión intracraneal y edema cerebral con la barrera hematoencefálica intacta." |
| ci | Desatualizado/incompleto | 4.3 | Anúria estabelecida; edema pulmonar ou insuficiência cardíaca congestiva; desidratação grave; hemorragia intracraniana ativa (exceto durante craniotomia). | Hipersensibilidade; oligúria ou anúria persistente após o teste de perfusão; IC grave; edema ou congestão pulmonar graves; desidratação grave; hiperosmolaridade sérica (>320 mOsm/L); hemorragia intracraniana (exceto durante craniotomia); obstrução do trato urinário; alteração da barreira hematoencefálica. | "Alteración de la barrera hematoencefálica."; "Hiperosmolaridad del suero (superior a 320 mOsm/l)." |
| pos | A confirmar | 4.2 | Hipertensão intracraniana: 0,25–1 g/kg IV em 15–30 min; repetir cada 6–8 h se necessário, de acordo com osmolalidade. | Geral: 25–100 g/dia de manitol (menor dose eficaz); >200 g/dia só por prescrição médica.<br>Prevenção de IRA: após teste de perfusão, 50–100 g em 1,5–4 h (diurese ≥30–50 mL/h).<br>Pressão intracraniana: 1,5–2 g/kg em 30–60 min; redução rápida: 1–1,5 g/kg em 10 min; debilitados/baixo peso: 0,5 g/kg; intervalo habitual 4–6 h; osmolaridade sérica ≤320 mOsm/L.<br>Diurese forçada (tóxicos): 25 g inicialmente.<br>Glaucoma agudo (apoio): cerca de 1,5 g/kg em 30–60 min.<br>Esquema atual da ficha, não consta do RCM consultado (confirmar): 0,25–1 g/kg IV em 15–30 min; repetir cada 6–8 h. | "Se administrará 1,5 – 2 g/kg de peso corporal de manitol, durante 30 – 60 minutos." |
| ir | Desatualizado/incompleto | 4.2 / 4.3 | Contraindicado em anúria; em IR usar dose de teste (0,2 g/kg) e vigiar diurese. | Oligúria marcada ou suspeita de IR: teste de perfusão com 0,2 g/kg em bólus (diurese ≥30–50 mL/h nas 2–3 h seguintes; repetir 1 vez); se persistir oligúria ou anúria, contraindicado. | "Si a pesar de ello, persiste la oliguria o la anuria estará contraindicado la administración posterior de manitol." |
| ped | Desatualizado/incompleto | 4.2 | 0,25–1 g/kg IV. | <12 anos: necessidades não estabelecidas; fazer o mesmo teste de perfusão que nos adultos; considera-se adequada a dose de 0,25–2 g/kg. | "se considera adecuada una dosis entre 0,25 – 2 g/kg de peso corporal de manitol" |
| prec | Desatualizado/incompleto | 4.2 / 4.4 | Vigiar osmolalidade sérica (evitar >320 mOsm/kg) ou gap osmolar, sódio, função renal e balanço hídrico. Pode cristalizar a baixas temperaturas: usar filtro. | Monitorizar água, eletrólitos, equilíbrio ácido-base, osmolaridade sérica (evitar >320 mOsm/L), função renal e cardíaca e PA. Precaução na hipervolemia e IC compensada; corrigir a desidratação antes; suspender se surgir lesão renal; possível hipertensão intracraniana de rebound; não usar o mesmo sistema de perfusão que o de sangue (pseudoaglutinação); extravasamento da solução a 20 % pode causar necrose. Interfere no doseamento de fosfato inorgânico e etilenoglicol. Pode cristalizar a baixas temperaturas: usar filtro. | "No debe administrarse por medio de los mismos equipos de perfusión que se están utilizando ... para la administración de sangre" |
| intx | Desatualizado/incompleto | 4.5 | Aumenta excreção do lítio. Potencia nefrotoxicidade de aminoglicosídeos e ciclosporina. | Aumenta a excreção renal do lítio (monitorizar níveis). Ciclosporina: vacuolização renal em transplantados. Glicósidos cardíacos: monitorizar K⁺ (perdas aumentadas, sobretudo com diuréticos) e ajustar a dose. Diuréticos: ajustar a dose. Potencia a nefrotoxicidade de aminoglicosídeos (não consta do RCM; confirmar). | "Glucósidos cardíacos: el nivel de potasio en suero debe ser monitorizado" |
| gr | Desatualizado/incompleto | 4.6 | Usar só se necessário. | Atravessa a placenta; sem dados em grávidas (estudos em animais sem efeitos adversos); usar com precaução e a dose mais baixa possível. | "Se deben administrar con precaución durante el embarazo y elegir la dosis más baja posible." |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Desconhece-se se é excretado no leite; administrar com a devida precaução durante a amamentação. | "Por lo tanto debe administrase con la debida precaución a mujeres durante la lactancia." |
| ea | A confirmar | 4.8 | Sobrecarga de volume e edema pulmonar, desequilíbrios eletrolíticos (hipo/hipernatremia), desidratação; lesão renal aguda com doses elevadas; flebite. | A confirmar: a FT consultada não tem secção 4.8; rever a ficha no RCM português. | sem citação (secção 4.8 inexistente nas FT de Osmofundina) |

Conforme / sem alteração proposta: ih ('Sem ajuste': o RCM consultado nada refere; não é possível confirmar nem contestar).

Lacunas em `int` (apenas relato, sem proposta): int: 'aminoglicosideo' (↑ nefrotoxicidade) não consta da secção 4.5 consultada; int omite glicósidos cardíacos (digoxina) e diuréticos.

## Captopril (3.4.2.1) — id `captopril`

Referência: Captopril Cinfa 25 mg (genérico; Capoten não comercializado).

- `fonte` proposta: Ficha técnica Captopril Cinfa 25 mg (AEMPS/CIMA, Espanha, nreg 62304), de 26-10-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. (Capoten não consta como comercializado no CIMA.)
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/62304/FT_62304.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial (incluindo urgência hipertensiva, via oral); insuficiência cardíaca; pós-enfarte; nefropatia diabética. | Hipertensão arterial; insuficiência cardíaca crónica com disfunção sistólica (com diurético e, se apropriado, digitálicos e β-bloqueantes); enfarte do miocárdio (curta duração, 4 semanas, nas primeiras 24 h em doentes estáveis; prevenção a longo prazo da IC sintomática na disfunção VE assintomática, FE <40 %); nefropatia diabética macroproteinúrica no diabetes tipo 1. Urgência hipertensiva por via oral (não consta do RCM; confirmar). | "Nefropatía diabética tipo I: captopril está indicado en el tratamiento de la nefropatía diabética macroproteinúrica en pacientes con diabetes tipo I." |
| ci | Desatualizado/incompleto | 4.3 | Antecedentes de angioedema; gravidez (2.º e 3.º trimestres); associação com aliscireno em diabéticos ou TFG <60; associação com sacubitril/valsartan (intervalo de 36 h). | Hipersensibilidade ao captopril ou a outro IECA; antecedentes de angioedema associado a IECA; angioedema hereditário ou idiopático; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (intervalo de 36 h; não consta desta FT, ver RCM dos IECA com a CI). | "Edema angioneurótico hereditario/idiopático." |
| pos | Desatualizado/incompleto | 4.2 | HTA: 12,5–25 mg 2–3×/dia; máx. 150 mg/dia.<br>IC: iniciar 6,25–12,5 mg 2–3×/dia; alvo 50 mg 3×/dia. | HTA: iniciar 25–50 mg/dia em 2 tomas; aumentar com intervalos ≥2 semanas até 100–150 mg/dia (máx. 150 mg/dia). SRAA muito ativado (hipovolemia, HTA renovascular, descompensação cardíaca): iniciar 6,25–12,5 mg.<br>IC: iniciar 6,25–12,5 mg 2–3×/dia; manutenção 75–150 mg/dia (máx. 150 mg/dia).<br>EAM, curto prazo: 6,25 mg, 12,5 mg às 2 h, 25 mg às 12 h; depois 100 mg/dia em 2 tomas durante 4 semanas. Longo prazo (início dias 3–16): 6,25 mg, depois 12,5 mg 3×/dia durante 2 dias, 25 mg 3×/dia; 75–150 mg/dia.<br>Nefropatia diabética tipo 1: 75–100 mg/dia em várias tomas. | "La dosis máxima diaria recomendada es de 150 mg." |
| ir | Erro clínico | 4.2 | ClCr 30–59: iniciar 12,5 mg 2×/dia; <30: iniciar 6,25 mg/dia, máx. 75 mg/dia. | ClCr >40: iniciar 25–50 mg/dia, máx. 150 mg/dia; 21–40: iniciar 25 mg/dia, máx. 100 mg/dia; 10–20: iniciar 12,5 mg/dia, máx. 75 mg/dia; <10: iniciar 6,25 mg/dia, máx. 37,5 mg/dia. | tabela: "21-40 \| 25 \| 100"; "10-20 \| 12,5 \| 75"; "<10 \| 6,25 \| 37,5" |
| ped | Desatualizado/incompleto | 4.2 | 0,3 mg/kg/dose 2–3×/dia (uso especializado). | Eficácia e segurança não completamente estabelecidas; só se outras medidas de controlo da PA falharem. Dose inicial 0,30 mg/kg (0,15 mg/kg em disfunção renal, prematuros, recém-nascidos e lactentes), geralmente 3×/dia; ajustar individualmente. Neonatos: risco de hipotensão prolongada, oligúria e convulsões. | "La dosis inicial de captopril es de 0,30 mg/kg de peso." |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Concentrações muito baixas no leite; não recomendado em lactentes prematuros nem nas primeiras semanas pós-parto; decidir entre interromper a amamentação ou o tratamento. Em lactentes mais velhos pode considerar-se se necessário para a mãe, com vigilância do lactente. | "no se recomienda el uso de captopril en la lactancia de niños prematuros y en las primeras semanas después del parto" |
| ea | Desatualizado/incompleto | 4.8 | Tosse seca, hipotensão, hipercaliemia, agravamento da função renal; angioedema; disgeusia, exantema; neutropenia (rara). | Frequentes: anorexia, alterações do sono, disgeusia, tonturas, cefaleia, parestesia, tosse seca irritativa, dispneia, náuseas, vómitos, dor abdominal, diarreia. Pouco frequentes: hipotensão, taquicardia, angina, rubor. Muito raros: neutropenia/agranulocitose (sobretudo com IR ou doença do colagénio), hipercaliemia, hipoglicemia (síndrome de autoimunidade à insulina). Angioedema. | "Muy raras: neutropenia/agranulocitosis"; "Muy raras: hiperkalemia, hipoglucemia" |

Conforme / sem alteração proposta: gr (contraindicado no 2.º/3.º; evitar no 1.º) conforme 4.6; ih (sem ajuste; RCM só alerta para ictericia colestática/necrose hepática); prec (neutropenia, hipotensão da 1.ª dose, creatinina/K⁺) coerente, mas omite hemograma e proteinúria periódicos.

Lacunas em `int` (apenas relato, sem proposta): int: sem gaps graves; omite alopurinol/imunossupressores/procainamida (neutropenia) e nitratos. Simetria com sacubitril-valsartan: confirmada.

## Enalapril (3.4.2.1) — id `enalapril`

Referência: Renitec 20 mg (referência).

- `fonte` proposta: Ficha técnica Renitec 20 mg (AEMPS/CIMA, Espanha, nreg 57773), de 19-01-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/57773/FT_57773.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial; insuficiência cardíaca; disfunção ventricular esquerda assintomática. | Hipertensão arterial; insuficiência cardíaca sintomática; prevenção da insuficiência cardíaca sintomática na disfunção ventricular esquerda assintomática (FE ≤35 %). | "fracción de eyección ≤ 35 %" |
| ci | Desatualizado/incompleto | 4.3 | Antecedentes de angioedema; gravidez (2.º e 3.º trimestres); associação com aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (intervalo de 36 h). | Hipersensibilidade ao enalapril ou a outro IECA; antecedentes de angioedema associado a IECA; angioedema hereditário ou idiopático; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (não iniciar antes de 36 h após a última dose). | "Angioedema hereditario o idiopático." |
| pos | Desatualizado/incompleto | 4.2 | HTA: iniciar 5 mg 1×/dia (2,5 mg se diurético ou hipovolemia); manutenção 10–20 mg/dia; máx. 40 mg/dia.<br>IC: iniciar 2,5 mg 1–2×/dia; alvo 10–20 mg 2×/dia. | HTA: iniciar 5 mg 1×/dia (5 mg ou menos se SRAA muito ativado ou diurético em dose alta); manutenção habitual 20 mg/dia; máx. 40 mg/dia.<br>IC/disfunção VE assintomática: iniciar 2,5 mg/dia; aumentar em 2–4 semanas até 20 mg/dia em 1–2 tomas (máx. 40 mg/dia em 2 tomas). | "La dosis máxima es de 40 mg al día administrada en dos tomas." |
| ir | Desatualizado/incompleto | 4.2 | ClCr 30–80: iniciar 5–10 mg/dia; 10–29: iniciar 2,5 mg/dia; diálise: 2,5 mg nos dias de diálise. | ClCr 31–79: iniciar 5–10 mg/dia; 11–30: iniciar 2,5 mg/dia; <11: 2,5 mg nos dias de diálise (enalaprilato dialisável), ajustando à PA nos restantes dias. | "30<CrCl< 80 ml/min. 5 - 10 mg"; "10<CrCl ≤ 30 ml/min. 2,5 mg" |
| ped | Desatualizado/incompleto | 4.2 | >20 kg: 2,5 mg/dia, até 20 mg (20–50 kg) ou 40 mg (>50 kg). | Hipertensão, comprimidos: 20 a <50 kg: iniciar 2,5 mg 1×/dia (máx. 20 mg/dia); ≥50 kg: iniciar 5 mg 1×/dia (máx. 40 mg/dia). Não recomendado em recém-nascidos nem com TFG <30 mL/min/1,73 m². | "La dosis inicial recomendada es de 2,5 mg en pacientes de 20 a < 50 kg y de 5 mg en pacientes ≥ 50 kg." |
| gr | Erro clínico | 4.3 / 4.6 | Contraindicado no 2.º e 3.º trimestres; evitar no 1.º. Compatível com aleitamento. | Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º (salvo se o tratamento for essencial). | "No se recomienda utilizar inhibidores de la ECA durante el primer trimestre del embarazo" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Concentrações muito baixas no leite; não recomendado em lactentes prematuros nem nas primeiras semanas pós-parto (risco hipotético CV e renal); em lactentes mais velhos pode considerar-se se necessário para a mãe, com vigilância do lactente. | "no se recomienda el uso de Renitec durante la lactancia en lactantes prematuros y durante las primeras semanas después del parto" |

Conforme / sem alteração proposta: ea e prec: não comparados linha a linha com 4.8/4.4 (verificação por amostragem: neutropenia/agranulocitose presente na tabela).

Lacunas em `int` (apenas relato, sem proposta): int: sem simetria a verificar além de sacubitril-valsartan (confirmada). Não verificadas lacunas face a 4.5.

## Lisinopril (3.4.2.1) — id `lisinopril`

Referência: Zestril 20 mg (referência).

- `fonte` proposta: Ficha técnica Zestril 20 mg (AEMPS/CIMA, Espanha, nreg 59127), de 31-08-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/59127/FT_59127.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial; insuficiência cardíaca; enfarte agudo do miocárdio (nas primeiras 24 h, com estabilidade hemodinâmica); nefropatia diabética. | Hipertensão arterial; insuficiência cardíaca sintomática; tratamento de curta duração (6 semanas) de doentes hemodinamicamente estáveis nas 24 h seguintes a um enfarte agudo do miocárdio; doença renal em hipertensos com diabetes tipo 2 e nefropatia incipiente. | "Tratamiento a corto plazo (6 semanas) de pacientes hemodinámicamente estables en las 24 horas siguientes a un infarto agudo de miocardio." |
| ci | Desatualizado/incompleto | 4.3 | Antecedentes de angioedema; gravidez (2.º e 3.º trimestres); associação com aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (intervalo de 36 h). | Hipersensibilidade ao lisinopril ou a outro IECA; antecedentes de angioedema associado a IECA; angioedema hereditário ou idiopático; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (não iniciar antes de 36 h após a última dose). | "Angioedema hereditario o idiopático." |
| pos | A confirmar | 4.2 | HTA: iniciar 10 mg 1×/dia; manutenção 20 mg; máx. 80 mg/dia.<br>IC: iniciar 2,5 mg 1×/dia; alvo 20–35 mg/dia.<br>EAM: 5 mg, 5 mg após 24 h, depois 10 mg/dia. | HTA: iniciar 10 mg 1×/dia (2,5–5 mg se SRAA muito ativado; 5 mg se o diurético não puder ser suspenso); manutenção 20 mg 1×/dia; dose máxima usada nos ensaios 80 mg/dia (o RCM refere também 40 mg/dia no ajuste renal: confirmar).<br>IC: iniciar 2,5 mg 1×/dia; aumentar em incrementos ≤10 mg, com intervalos ≥2 semanas, até máx. 35 mg/dia.<br>EAM (6 semanas): 5 mg, 5 mg às 24 h, 10 mg às 48 h e depois 10 mg/dia; PAS ≤120 mmHg: 2,5 mg; não iniciar se PAS <100 mmHg.<br>Nefropatia diabética tipo 2: 10 mg 1×/dia, até 20 mg se necessário (PA diastólica <90 mmHg). | "La dosis máxima utilizada en los ensayos clínicos controlados a largo plazo fue de 80 mg/día." |
| ped | Desatualizado/incompleto | 4.2 | 6–16 anos: 2,5 mg (20–50 kg) ou 5 mg (>50 kg) 1×/dia. | Hipertensão, 6–16 anos: iniciar 2,5 mg 1×/dia (20 a <50 kg) ou 5 mg 1×/dia (≥50 kg); máx. 20 mg/dia (20–<50 kg) ou 40 mg/dia (≥50 kg). Não recomendado <6 anos, com TFG <30 mL/min/1,73 m² nem noutras indicações que não a hipertensão. | "No se recomienda el uso de Zestril en niños menores de 6 años, ni en niños con insuficiencia renal grave" |
| gr | Desatualizado/incompleto | 4.3 / 4.6 | Contraindicado no 2.º e 3.º trimestres. | Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º. | "No se recomienda el uso de IECA durante el primer trimestre de embarazo" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Sem informação sobre o uso durante a amamentação: não recomendado; preferir alternativas com perfil de segurança melhor estabelecido, sobretudo em recém-nascidos e prematuros. | "no se recomienda el uso de Zestril, siendo preferibles otros tratamientos con perfiles de seguridad mejor establecidos" |

Conforme / sem alteração proposta: ir (ClCr 31–80: 5–10 mg; 10–30: 2,5–5 mg; <10 ou diálise: 2,5 mg) conforme tabela 1 do RCM; ih (sem ajuste): RCM consultado não define ajuste; não contestável.

Lacunas em `int` (apenas relato, sem proposta): int: sem lacunas verificadas além do ponto comum a todos os IECA; simetria com sacubitril-valsartan confirmada. RCM acrescenta transplante renal recente (não recomendado) na posologia.

## Perindopril (3.4.2.1) — id `perindopril`

Referência: Perindopril TecniGen 4 mg (genérico; Coversyl não encontrado no CIMA).

- `fonte` proposta: Ficha técnica Perindopril TecniGen 4 mg (terc-butilamina) (AEMPS/CIMA, Espanha, nreg 72240), de 26-08-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. Esta FT cobre apenas o sal terc-butilamina (4 e 8 mg) e HTA/IC: o sal arginina e a doença coronária estável ficam por confirmar.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/72240/FT_72240.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | A confirmar | 4.1 | Hipertensão arterial; insuficiência cardíaca; doença coronária estável (redução de eventos). | Hipertensão arterial; insuficiência cardíaca sintomática; doença coronária estável (redução de eventos): não consta da FT consultada (sal terc-butilamina); confirmar no RCM do sal arginina. | "Insuficiencia cardiaca: Tratamiento de la insuficiencia cardiaca sintomática" (FT sem doença coronária) |
| ci | Desatualizado/incompleto | 4.3 | Antecedentes de angioedema; gravidez (2.º e 3.º trimestres); aliscireno em diabéticos ou TFG <60; sacubitril/valsartan. | Hipersensibilidade ao perindopril ou a outro IECA; antecedentes de angioedema associado a IECA; angioedema hereditário ou idiopático; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (não iniciar antes de 36 h após a última dose; não consta da FT consultada). | "Angioedema hereditario o idiopático." |
| pos | A confirmar | 4.2 | HTA e doença coronária: 5 mg (arginina) 1×/dia, aumentar a 10 mg após 1 mês.<br>IC: 2,5 mg 1×/dia, até 5 mg.<br>Idosos: iniciar 2,5 mg. | HTA: iniciar 5 mg (arginina) = 4 mg (terc-butilamina) 1×/dia, de manhã antes do pequeno-almoço; 2,5 mg arginina = 2 mg terc-butilamina em SRAA muito ativado, diurético não suspenso e idosos; aumentar a 10 mg arginina = 8 mg terc-butilamina após 1 mês.<br>IC: 2,5 mg arginina (2 mg terc-butilamina) de manhã; aumentar de 2 em 2 mg (terc-butilamina) com intervalos ≥2 semanas até 5 mg arginina (4 mg terc-butilamina). | "La posología inicial recomendada es de 4 mg, una vez al día, por la mañana." |
| ir | Formato | 4.2 | ClCr 30–59: 2,5 mg/dia; 15–29: 2,5 mg em dias alternados; diálise: 2,5 mg no dia de diálise. | ClCr ≥60: dose habitual; 30–59: 2,5 mg arginina (2 mg terc-butilamina)/dia; 15–29: 2,5 mg arginina (2 mg terc-butilamina) em dias alternados; <15 (hemodiálise): 2,5 mg arginina (2 mg terc-butilamina) no dia da diálise, tomado após a diálise. | "30 < Cl CR < 60 \| 2 mg al día"; "15 < Cl CR < 30 \| 2 mg en días alternos"; "ClCR < 15 \| 2 mg en el día de la diálisis" |
| gr | Desatualizado/incompleto | 4.6 | Contraindicado no 2.º e 3.º trimestres. | Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º. | "No se recomienda el uso de los IECA durante el primer trimestre del embarazo" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Sem informação sobre o uso durante a amamentação: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros. | "No se recomienda el uso de perindopril durante la lactancia" |

Conforme / sem alteração proposta: ih (sem ajuste) conforme 4.2; ped (não recomendado) conforme 4.2; prec (equivalência 5 mg arginina ≈ 4 mg terc-butilamina) coerente com a FT (4 mg = tBu); equivalência em arginina não verificável nesta FT.

Lacunas em `int` (apenas relato, sem proposta): int: ver nota para IECA; simetria com sacubitril-valsartan confirmada.

## Candesartan (3.4.2.2) — id `candesartan`

Referência: Atacand 8 mg (referência).

- `fonte` proposta: Ficha técnica Atacand 8 mg (AEMPS/CIMA, Espanha, nreg 61893), de 26-02-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/61893/FT_61893.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial; insuficiência cardíaca com FE reduzida (quando IECA não tolerado ou em associação). | Hipertensão arterial primária em adultos e hipertensão em crianças e adolescentes dos 6 aos <18 anos; insuficiência cardíaca em adultos com disfunção sistólica VE (FEVE ≤40 %) quando os IECA não são tolerados, ou como adjuvante do IECA na IC sintomática apesar de terapêutica ótima quando não toleram antagonistas dos mineralocorticoides. | "El tratamiento de la hipertensión en niños y adolescentes de 6 a <18 años." |
| ci | Desatualizado/incompleto | 4.3 | Gravidez (2.º e 3.º trimestres); IH grave ou colestase; associação com aliscireno em diabéticos ou TFG <60. | Hipersensibilidade; 2.º e 3.º trimestres da gravidez; IH grave e/ou colestase; crianças <1 ano; aliscireno em diabéticos ou TFG <60. | "Niños menores de 1 año (ver sección 5.3)." |
| pos | Desatualizado/incompleto | 4.2 | HTA: 8 mg 1×/dia; até 32 mg 1×/dia.<br>IC: iniciar 4 mg 1×/dia; duplicar cada 2 semanas até 32 mg. | HTA: iniciar e manter 8 mg 1×/dia (4 mg se risco de depleção de volume); aumentar a 16 mg e até 32 mg 1×/dia.<br>IC: iniciar 4 mg 1×/dia; duplicar a intervalos ≥2 semanas até 32 mg 1×/dia ou à dose máxima tolerada; pode associar-se a IECA na IC sintomática se intolerância aos antagonistas dos mineralocorticoides (evitar IECA + poupador de K⁺ + candesartan). | "El aumento de dosis hasta 32 mg una vez al día (dosis máxima) o hasta la dosis máxima tolerada, debe realizarse doblando la dosis a intervalos de al menos 2 semanas" |
| ir | Desatualizado/incompleto | 4.2 | ClCr <30: iniciar 4 mg; vigiar K⁺ e creatinina. | Qualquer grau de IR (incl. hemodiálise): na HTA iniciar 4 mg e ajustar à resposta; na IC não é necessário ajuste inicial. ClCr <15: experiência limitada. | "En pacientes que presentan una alteración de la función renal, incluidos pacientes sometidos a hemodiálisis, la dosis inicial es de 4 mg." |
| ped | Desatualizado/incompleto | 4.2 | 6–18 anos: 4 mg (até 8 mg se <50 kg; 16 mg se ≥50 kg). | 6 a <18 anos (HTA): iniciar 4 mg 1×/dia; <50 kg: até 8 mg; ≥50 kg: até 8 mg e depois 16 mg se necessário. Contraindicado <1 ano; 1 a <6 anos sem recomendação posológica; IC pediátrica: não estabelecido. Não estudado com TFG <30 mL/min/1,73 m². | "Para pacientes con un peso ≥ 50 kg: ... la dosis puede aumentarse a 8 mg una vez al día y luego a 16 mg" |
| gr | Desatualizado/incompleto | 4.6 | Contraindicado no 2.º e 3.º trimestres. | Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º (usar alternativa em planeamento de gravidez, salvo essencial). | "No se recomienda ... A menos que se considere esencial continuar el tratamiento con ARA-II" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Sem informação sobre o uso durante a amamentação: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros. | "No se recomienda el uso de Atacand durante la lactancia" |

Conforme / sem alteração proposta: ih (ligeira/moderada: iniciar 4 mg; grave: contraindicado) conforme 4.2/4.3.

Lacunas em `int` (apenas relato, sem proposta): int: sem simetrias de gravidade 3 declaradas.

## Losartan (3.4.2.2) — id `losartan`

Referência: Cozaar 50 mg (referência).

- `fonte` proposta: Ficha técnica Cozaar 50 mg (AEMPS/CIMA, Espanha, nreg 60913), de 13-03-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/60913/FT_60913.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial; nefropatia diabética tipo 2 com proteinúria; insuficiência cardíaca (quando IECA não tolerado). | Hipertensão essencial em adultos e em crianças e adolescentes dos 6 aos 18 anos; doença renal em adultos hipertensos com diabetes tipo 2 e proteinúria ≥0,5 g/dia; IC crónica em adultos quando o IECA não é adequado (incompatibilidade, sobretudo tosse, ou contraindicação), FEVE ≤40 % e clinicamente estáveis (não trocar IECA em doentes estabilizados); redução do risco de AVC em hipertensos com hipertrofia ventricular esquerda no ECG. | "Reducción del riesgo de ictus en pacientes adultos hipertensos con hipertrofia ventricular izquierda confirmada mediante electrocardiograma" |
| ci | Desatualizado/incompleto | 4.3 | Gravidez (2.º e 3.º trimestres); IH grave; associação com aliscireno em diabéticos ou TFG <60. | Hipersensibilidade; 2.º e 3.º trimestres da gravidez; IH grave; aliscireno em diabéticos ou TFG <60. | "Insuficiencia hepática grave." |
| pos | Desatualizado/incompleto | 4.2 | HTA: 50 mg 1×/dia; até 100 mg.<br>IC: iniciar 12,5 mg 1×/dia; titular até 150 mg. | HTA: 50 mg 1×/dia (iniciar com 25 mg se depleção de volume; considerar 25 mg se >75 anos); até 100 mg 1×/dia.<br>Nefropatia diabética tipo 2 com proteinúria: 50 mg 1×/dia; aumentar a 100 mg ao fim de 1 mês.<br>IC: iniciar 12,5 mg 1×/dia; aumentos semanais (25, 50, 100 mg) até máx. 150 mg/dia.<br>Redução do risco de AVC (HVE): 50 mg 1×/dia; juntar hidroclorotiazida em dose baixa e/ou aumentar a 100 mg. | "hasta una dosis máxima de 150 mg al día" |
| ih | Desatualizado/incompleto | 4.2 / 4.3 | Iniciar com dose mais baixa; evitar em IH grave. | IH com antecedentes: considerar dose mais baixa; IH grave: contraindicado (sem experiência clínica). Não recomendado em crianças com IH. | "losartán está contraindicado en pacientes con insuficiencia hepática grave" |
| ped | Desatualizado/incompleto | 4.2 | ≥6 anos, 20–50 kg: 25 mg (máx. 50 mg); >50 kg: 50 mg (máx. 100 mg). | 6–18 anos (comprimidos): >20 a <50 kg: 25 mg 1×/dia (excecionalmente até 50 mg); >50 kg: 50 mg 1×/dia (excecionalmente até 100 mg); doses >1,4 mg/kg ou >100 mg/dia não estudadas. Não recomendado <6 anos, com TFG <30 mL/min/1,73 m² ou com IH. | "No se recomienda el uso de losartán en niños menores de 6 años" |
| gr | Desatualizado/incompleto | 4.6 | Contraindicado no 2.º e 3.º trimestres. | Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º. | "No se recomienda el uso de losartán durante el primer trimestre del embarazo" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Sem informação sobre o uso durante a amamentação: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros. | "no se recomienda el uso de losartán y se prefieren tratamientos alternativos" |

Conforme / sem alteração proposta: ir (sem ajuste de dose inicial, incl. hemodiálise) conforme 4.2; intx (fluconazol ↓ ~50 % e rifampicina ↓ ~40 % do metabolito ativo) conforme 4.5.

Lacunas em `int` (apenas relato, sem proposta): int: sem simetrias de gravidade 3 declaradas.

## Valsartan (3.4.2.2) — id `valsartan`

Referência: Diovan 160 mg (referência).

- `fonte` proposta: Ficha técnica Diovan 160 mg (AEMPS/CIMA, Espanha, nreg 64473), de 12-05-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/64473/FT_64473.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial; insuficiência cardíaca; pós-enfarte com disfunção ventricular. | Hipertensão arterial essencial em adultos e hipertensão em crianças e adolescentes dos 6 aos <18 anos; insuficiência cardíaca sintomática em adultos quando os IECA não são tolerados (ou como adjuvante do IECA em intolerantes a β-bloqueantes sem possibilidade de antagonistas dos mineralocorticoides); enfarte do miocárdio recente (12 h–10 dias), clinicamente estável, com IC sintomática ou disfunção sistólica VE assintomática. | "infarto de miocardio reciente (12 horas-10 días)" |
| ci | Desatualizado/incompleto | 4.3 | Gravidez (2.º e 3.º trimestres); IH grave, cirrose biliar, colestase; associação com aliscireno em diabéticos ou TFG <60. | Hipersensibilidade; IH grave, cirrose biliar e colestase; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60. | "Insuficiencia hepática grave, cirrosis biliar y colestasis." |
| pos | Desatualizado/incompleto | 4.2 | HTA: 80–160 mg 1×/dia; máx. 320 mg.<br>IC: 40 mg 2×/dia, titular até 160 mg 2×/dia.<br>Pós-EAM: 20 mg 2×/dia, até 160 mg 2×/dia. | HTA: iniciar 80 mg 1×/dia; aumentar a 160 mg e até máx. 320 mg.<br>IC: iniciar 40 mg 2×/dia; aumentar a intervalos ≥2 semanas até 160 mg 2×/dia (máx. 320 mg/dia em doses divididas).<br>Pós-EAM: iniciar 12 h–10 dias após o enfarte com 20 mg 2×/dia; titular até 160 mg 2×/dia (80 mg 2×/dia por volta das 2 semanas; dose máxima por volta dos 3 meses). | "Tras una dosis inicial de 20 mg dos veces al día, valsartán debe ajustarse a 40 mg, 80 mg y 160 mg dos veces al día" |
| ir | Desatualizado/incompleto | 4.2 / 4.4 | ClCr <30: precaução (dados limitados). | ClCr >10: sem ajuste de dose; <10 ou diálise: sem experiência de segurança, usar com precaução. | "No se necesita ningún ajuste de la dosis en pacientes adultos con un aclaramiento de creatinina > 10 ml/min" |
| ped | Desatualizado/incompleto | 4.2 | 6–18 anos: 40 mg (<35 kg) ou 80 mg (≥35 kg) 1×/dia. | 6 a <18 anos (HTA, comprimidos): iniciar 40 mg 1×/dia (<35 kg) ou 80 mg 1×/dia (≥35 kg); doses máximas estudadas: 18–<35 kg 80 mg; 35–<80 kg 160 mg; 80–160 kg 320 mg. Solução oral: exposição ~1,7× superior (preferida se não deglute comprimidos). Não recomendado com ClCr <30 mL/min, em diálise, nem em IC/pós-EAM <18 anos. | "Dosis máxima del comprimido estudiada en los ensayos clínicos" (tabela: ≥18 kg a <35 kg 80 mg; ≥35 a <80 kg 160 mg; ≥80 a ≤160 kg 320 mg) |
| gr | Desatualizado/incompleto | 4.6 | Contraindicado no 2.º e 3.º trimestres. | Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º. | "No se recomienda" (1.º trimestre) e fetotoxicidade no 2.º e 3.º |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Sem informação sobre o uso durante a amamentação: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros. | "No se recomienda el uso de Diován durante la lactancia" |

Conforme / sem alteração proposta: ih (ligeira/moderada sem colestase: máx. 80 mg; grave: contraindicado) conforme 4.2.

Lacunas em `int` (apenas relato, sem proposta): int: sem simetrias de gravidade 3 declaradas.

## Irbesartan (3.4.2.2) — id `irbesartan`

Referência: Aprovel (EMA; o PDF reúne vários RCM de Aprovel; usado o primeiro, comprimidos 75 mg).

- `fonte` proposta: RCM Aprovel (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.
- `rcm` proposto: https://www.ema.europa.eu/pt/documents/product-information/aprovel-epar-product-information_pt.pdf

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial; nefropatia diabética tipo 2 com hipertensão. | Hipertensão arterial essencial em adultos; doença renal em adultos com hipertensão e diabetes tipo 2, no âmbito de um regime anti-hipertensor. | "É também indicado para o tratamento da doença renal em doentes adultos com hipertensão e diabetes mellitus tipo 2" |
| ci | Desatualizado/incompleto | 4.3 | Gravidez (2.º e 3.º trimestres); associação com aliscireno em diabéticos ou TFG <60. | Hipersensibilidade; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60. | "Hipersensibilidade à substância ativa ou a qualquer um dos excipientes" |
| pos | Desatualizado/incompleto | 4.2 | 150 mg 1×/dia; até 300 mg (dose da nefropatia). | Iniciar e manter 150 mg 1×/dia, com ou sem alimentos (considerar 75 mg em hemodialisados e em >75 anos); se necessário 300 mg 1×/dia ou associar outro anti-hipertensor (ex.: hidroclorotiazida).<br>Diabetes tipo 2 hipertensos: iniciar 150 mg e titular até 300 mg 1×/dia (dose de manutenção preferível para a doença renal). | "A dose inicial recomendada usual e a dose de manutenção são de 150 mg, uma vez ao dia" |
| ih | Desatualizado/incompleto | 4.2 | Sem ajuste em IH ligeira/moderada. | Ligeira a moderada: sem ajuste; sem experiência clínica em IH grave. | "Não há experiência clínica em doentes com insuficiência hepática grave." |
| ped | Formato | 4.2 | Não recomendado. | Segurança e eficácia não estabelecidas em <18 anos; sem recomendação posológica. | "não pode ser feita qualquer recomendação posológica" |
| ea | Desatualizado/incompleto | 4.8 | Tonturas, hipercaliemia, fadiga, hipotensão ortostática. | Frequentes: tonturas, tontura/hipotensão ortostática, náuseas/vómitos, dor musculosquelética, fadiga. Hipercaliemia (muito frequente em diabéticos com doença renal), aumento da CK. Pouco frequentes: taquicardia, rubor, tosse, diarreia, disfunção sexual. Raros: angioedema intestinal. Frequência desconhecida: angioedema, hipersensibilidade, hepatite, insuficiência renal, trombocitopenia, hipoglicemia. | "Muito frequentes: a hipercaliemia* ocorreu mais frequentemente em doentes diabéticos tratados com irbesartan" |
| intx | Desatualizado/incompleto | 4.5 | Poupadores de K⁺; AINE; lítio. | Poupadores de K⁺, suplementos, substitutos de sal e heparina: hipercaliemia (não recomendado). Lítio: não recomendado (monitorizar níveis). AINE: ↓ efeito anti-hipertensor e risco de agravamento renal. Repaglinida: ↑ Cmax 1,8× e AUC 1,3× (pode requerer ajuste). IECA/aliscireno/outro ARA: duplo bloqueio não recomendado. | "o irbesartan aumentou a Cmax e a AUC da repaglinida ... em 1,8 vezes e 1,3 vezes" |
| gr | Desatualizado/incompleto | 4.3 / 4.6 | Contraindicado no 2.º e 3.º trimestres. | Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º. | "A administração de ARAIIs não é recomendada durante o primeiro trimestre de gravidez" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Sem informação sobre o uso durante o aleitamento: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros. | "a terapêutica com Aprovel não está recomendada" |

Conforme / sem alteração proposta: ir (sem ajuste; hemodiálise: iniciar 75 mg) conforme 4.2.

Lacunas em `int` (apenas relato, sem proposta): int: sem simetrias de gravidade 3 declaradas. Sem repaglinida na lista.

## Olmesartan medoxomilo (3.4.2.2) — id `olmesartan-medoxomilo`

Referência: Olmetec 20 mg (referência).

- `fonte` proposta: Ficha técnica Olmetec 20 mg (AEMPS/CIMA, Espanha, nreg 65496), de 10-06-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/65496/FT_65496.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial. | Hipertensão essencial em adultos e hipertensão em crianças e adolescentes dos 6 aos <18 anos. | "Tratamiento de la hipertensión en niños y adolescentes de 6 a menos de 18 años de edad." |
| ci | Desatualizado/incompleto | 4.3 | Gravidez (2.º e 3.º trimestres); obstrução biliar; associação com aliscireno em diabéticos ou TFG <60. | Hipersensibilidade; 2.º e 3.º trimestres da gravidez; obstrução biliar; aliscireno em diabéticos ou TFG <60. | "Hipersensibilidad al principio activo" |
| ped | Erro clínico | 4.2 | 6–18 anos: 10 mg (20–35 kg, máx. 20 mg) ou 20 mg (≥35 kg, máx. 40 mg). | 6 a <18 anos: iniciar 10 mg 1×/dia; se PA não controlada, 20 mg/dia; peso >35 kg: até 40 mg/dia; peso <35 kg: máx. 20 mg/dia. 1–5 anos: sem recomendação posológica; <1 ano: não usar. | "La dosis inicial recomendada de olmesartán medoxomilo en niños de 6 a menos de 18 años de edad es de 10 mg" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Desconhece-se se é excretado no leite humano (excretado no leite de rata): não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros. | "No se recomienda Olmetec durante la lactancia" |
| gr | Desatualizado/incompleto | 4.3 / 4.6 | Contraindicado no 2.º e 3.º trimestres. | Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º. | "Segundo y tercer trimestre de embarazo" (contraindicado) |

Conforme / sem alteração proposta: ir (ClCr 20–60: máx. 20 mg; <20: não recomendado) conforme 4.2; ih (moderada: iniciar 10 mg, máx. 20 mg; grave: não recomendado; obstrução biliar contraindicada) conforme 4.2/4.3; pos (10–20 mg, máx. 40 mg) conforme 4.2; ea (enteropatia tipo esprue: 'muito rara') conforme 4.8.

Lacunas em `int` (apenas relato, sem proposta): int: sem simetrias de gravidade 3 declaradas.

## Telmisartan (3.4.2.2) — id `telmisartan`

Referência: Micardis (EMA; primeiro RCM do PDF, 40/80 mg).

- `fonte` proposta: RCM Micardis (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.
- `rcm` proposto: https://www.ema.europa.eu/pt/documents/product-information/micardis-epar-product-information_pt.pdf

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial; prevenção cardiovascular em doentes de alto risco. | Hipertensão essencial no adulto; redução da morbilidade cardiovascular em adultos com doença aterotrombótica cardiovascular manifesta (história de doença coronária, AVC ou doença arterial periférica) ou diabetes tipo 2 com lesão de órgãos-alvo documentada. | "doença aterotrombótica cardiovascular manifesta (história de doença cardíaca coronária, AVC, ou doença arterial periférica)" |
| ci | Desatualizado/incompleto | 4.3 | Gravidez (2.º e 3.º trimestres); obstrução biliar; IH grave; associação com aliscireno em diabéticos ou TFG <60. | Hipersensibilidade; 2.º e 3.º trimestres da gravidez; perturbações obstrutivas biliares; compromisso hepático grave; aliscireno em diabéticos ou TFG <60. | "Hipersensibilidade à substância ativa ou a qualquer um dos excipientes" |
| pos | Desatualizado/incompleto | 4.2 | 40 mg 1×/dia (20–80 mg). Prevenção CV: 80 mg 1×/dia. | HTA: 40 mg 1×/dia (algumas doses de 20 mg; Micardis 20 mg não é comercializado); máx. 80 mg 1×/dia; efeito máximo em 4–8 semanas.<br>Prevenção CV: 80 mg 1×/dia (doses <80 mg: eficácia desconhecida); vigiar a PA no início. Comprimidos inteiros, retirados do blister só na altura da toma. | "A dose recomendada é 80 mg uma vez ao dia." |
| ir | Desatualizado/incompleto | 4.2 | Sem ajuste; precaução em diálise. | Ligeiro a moderado: sem ajuste; grave ou hemodiálise: experiência limitada, dose inicial 20 mg; não é removido por hemofiltração (não dialisável). | "Nestes doentes, é recomendada uma dose inicial mais baixa, de 20 mg" |
| ped | Formato | 4.2 | Não recomendado. | Segurança e eficácia não estabelecidas em <18 anos; sem recomendação posológica. | "não pode ser feita qualquer recomendação posológica" |
| intx | Desatualizado/incompleto | 4.5 | Digoxina (↑ níveis), poupadores de K⁺, AINE, lítio. | Digoxina: ↑ Cmax 49 % e vale 20 % (monitorizar níveis ao iniciar, ajustar e suspender). Poupadores de K⁺, suplementos e substitutos de sal: não recomendado. Lítio: monitorizar níveis. AINE: ↓ efeito anti-hipertensor e risco renal. Diuréticos em dose alta prévia: hipotensão. Corticosteroides sistémicos: ↓ efeito. Ramipril: ↑ Cmax/AUC até 2,5×. Duplo bloqueio do SRAA não recomendado. | "aumentos médios no pico de concentração plasmática (49%) e na concentração mínima (20%) de digoxina" |
| gr | Desatualizado/incompleto | 4.6 | Contraindicado no 2.º e 3.º trimestres. | Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º (toxicidade reprodutiva em animais). | "não é recomendada durante o primeiro trimestre de gravidez" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Sem informação sobre o uso durante o aleitamento: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros. | "a terapêutica com Micardis não está recomendada" |

Conforme / sem alteração proposta: ih (ligeira/moderada: máx. 40 mg/dia; grave: contraindicado) conforme 4.2/4.3; ea (tonturas, hipotensão, hipercaliemia, dor lombar, sintomas GI: todos 'pouco frequentes') coerente.

Lacunas em `int` (apenas relato, sem proposta): int: sem simetrias de gravidade 3 declaradas; a digoxina (index.html) não refere telmisartan.

## Sacubitril + valsartan (3.4.2.2) — id `sacubitril-valsartan`

Referência: Entresto (EMA; o PDF reúne o RCM dos comprimidos e o do granulado; usado o dos comprimidos).

- `fonte` proposta: RCM Entresto (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.
- `rcm` proposto: https://www.ema.europa.eu/pt/documents/product-information/entresto-epar-product-information_pt.pdf

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Insuficiência cardíaca crónica sintomática com fração de ejeção reduzida. | Insuficiência cardíaca crónica sintomática com fração de ejeção reduzida em adultos; insuficiência cardíaca crónica sintomática com disfunção sistólica ventricular esquerda em crianças e adolescentes com ≥1 ano. | "em crianças e adolescentes, com um ano de idade e mais velhos" |
| ci | Erro clínico | 4.3 | Associação com IECA (suspender IECA ≥36 h antes); antecedentes de angioedema; IH grave, cirrose biliar ou colestase; gravidez (2.º e 3.º trimestres); associação com aliscireno em diabéticos ou TFG <60. | Hipersensibilidade; uso concomitante de IECA (e até 36 h após suspender o IECA); antecedentes de angioedema associado a IECA ou ARA; angioedema hereditário ou idiopático; aliscireno em diabéticos ou TFGe <60; IH grave, cirrose biliar ou colestase; 2.º e 3.º trimestres da gravidez. | "Angioedema hereditário ou idiopático (ver secção 4.4)." |
| prec | Desatualizado/incompleto | 4.4 | Não associar a outro ARA. Iniciar com PA sistólica ≥100 mmHg. Vigiar K⁺ e creatinina. O BNP sobe com o sacubitril (usar NT-proBNP). | Não associar a outro ARA nem a IECA; PAS ≥100 mmHg e K⁺ ≤5,4 mmol/L para iniciar; vigiar PA, K⁺ e função renal; hipotensão sintomática (sobretudo ≥65 anos, doença renal, PAS <112); corrigir depleção de volume; angioedema: suspender e não reintroduzir (maior incidência em raça negra); doença renal terminal: não recomendado. O BNP sobe com o sacubitril (usar NT-proBNP) (não consta do RCM consultado; confirmar). | "O tratamento não deve ser iniciado se o nível de potássio sérico for >5,4 mmol/l em doentes adultos" |
| pos | Desatualizado/incompleto | 4.2 | Iniciar 49/51 mg 2×/dia (24/26 mg 2×/dia se PAS 100–110, sem IECA/ARA prévio ou com dose baixa, TFG <30 ou IH moderada); duplicar cada 2–4 semanas até 97/103 mg 2×/dia. | Iniciar 49/51 mg 2×/dia; duplicar a cada 2–4 semanas até 97/103 mg 2×/dia, conforme tolerado.<br>Iniciar 24/26 mg 2×/dia (duplicar a cada 3–4 semanas) se sem IECA/ARA ou com doses baixas, PAS 100–110 mmHg, TFGe <60 ou IH moderada.<br>Não iniciar se K⁺ >5,4 mmol/L ou PAS <100 mmHg, nem até 36 h após o último IECA. Dose esquecida: tomar a seguinte à hora habitual. | "A dose inicial recomendada de Entresto é um comprimido de 49 mg/51 mg duas vezes por dia" |
| ir | Formato | 4.2 | TFG 30–60: considerar iniciar 24/26 mg 2×/dia; <30: iniciar 24/26 mg 2×/dia com precaução; doença renal terminal: não recomendado. | TFG 60–90: sem ajuste; 30–59: considerar metade da dose inicial (24/26 mg 2×/dia); <30: precaução, metade da dose inicial (experiência muito limitada); doença renal terminal: não recomendado. | "Deve ser considerada metade da dose inicial para doentes com compromisso renal moderado (TFGe 30-60 ml/min/1,73m2)." |
| ih | Desatualizado/incompleto | 4.2 | Child-Pugh B: iniciar 24/26 mg 2×/dia; C: contraindicado. | Child-Pugh A: sem ajuste; B ou AST/ALT >2× LSN: precaução, metade da dose inicial; C, cirrose biliar e colestase: contraindicado. | "Entresto deve ser utilizado com precaução nestes doentes e recomenda-se metade da dose inicial" |
| ped | Desatualizado/incompleto | 4.2 | ≥1 ano com disfunção sistólica: dose por peso (uso especializado). | ≥1 ano: comprimidos só se ≥40 kg; <40 kg: granulado. Dose inicial/alvo 2×/dia: <40 kg: 1,6 mg/kg (alvo 3,1 mg/kg); 40–<50 kg: 24/26 mg (alvo 72/78 mg); ≥50 kg: 49/51 mg (alvo 97/103 mg); aumentar a cada 2–4 semanas. Metade da dose inicial se sem IECA/ARA ou doses baixas, TFGe <60 ou IH moderada. Não iniciar com K⁺ >5,3 mmol/L ou PAS <5.º percentil. <1 ano: não estabelecido. | "Os comprimidos revestidos por película de Entresto não são adequados para crianças que pesem menos de 40 kg." |
| ea | Desatualizado/incompleto | 4.8 | Hipotensão (frequente), hipercaliemia, agravamento da função renal, tonturas, tosse; angioedema. | Muito frequentes: hipotensão (17,6 %), hipercaliemia (11,6 %), compromisso renal (10,1 %). Frequentes: tonturas, cefaleias, síncope, hipotensão ortostática, tosse, diarreia, náuseas, gastrite, anemia, hipocaliemia, hipoglicemia, fadiga, astenia, insuficiência renal. Pouco frequentes: angioedema (0,5 %; 2,4 % em raça negra), hipersensibilidade. Raros: alucinações. | "hipotensão (17,6%), hipercaliemia (11,6%) e compromisso renal (10,1%)" |
| intx | Desatualizado/incompleto | 4.5 | IECA: angioedema. Poupadores de K⁺ e suplementos: hipercaliemia. AINE; lítio. Estatinas: ↑ ligeiro dos níveis (OATP1B1). | IECA: contraindicado (36 h). ARA/aliscireno: não associar. Poupadores de K⁺, antagonistas mineralocorticoides, suplementos e heparina: monitorizar K⁺ e creatinina. AINE: risco renal. Lítio: não recomendado. Estatinas (OATP1B1/1B3): precaução (Cmax da atorvastatina até 2×). Sildenafil/IPDE5: ↓ adicional da PA. Furosemida: ↓ Cmax 50 %. Rifampicina, ciclosporina, tenofovir/cidofovir, ritonavir: ↑ exposição. Metformina: ↓ Cmax e AUC 23 %. | "recomenda-se precaução quando for iniciado sildenafil ou outro inibidor da PDE5" |
| gr | Desatualizado/incompleto | 4.6 | Contraindicado no 2.º e 3.º trimestres. | Não recomendado no 1.º trimestre; contraindicado no 2.º e 3.º. Sem dados em grávidas (toxicidade reprodutiva em animais). | "não é recomendada durante o primeiro trimestre de gravidez e é contraindicada durante o segundo e terceiro trimestres" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Sacubitril e o metabolito LBQ657 excretados no leite em quantidades muito baixas (valsartan abaixo do limite de deteção); sem informação suficiente: amamentação não recomendada. | "Entresto não é recomendado em mulheres que estão a amamentar." |

Lacunas em `int` (apenas relato, sem proposta): int: simetria com ieca/ara confirmada. int omite sildenafil/IPDE5, estatinas, furosemida, metformina, rifampicina/ciclosporina/ritonavir (4.5).

## Lercanidipina (3.4.3) — id `lercanidipina`

Referência: Zanidip 10 mg (referência).

- `fonte` proposta: Ficha técnica Zanidip 10 mg (AEMPS/CIMA, Espanha, nreg 61653), de 16-12-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/61653/FT_61653.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Formato | 4.1 | Hipertensão arterial ligeira a moderada. | Hipertensão essencial ligeira a moderada em adultos. | "Zanidip está indicado en adultos para el tratamiento de la hipertensión esencial leve o moderada." |
| ci | Desatualizado/incompleto | 4.3 | Estenose aórtica grave; angina instável ou EAM recente (<1 mês); insuficiência cardíaca descompensada; IR ou IH graves; inibidores potentes do CYP3A4; ciclosporina; sumo de toranja. | Hipersensibilidade; obstrução da via de saída do ventrículo esquerdo; IC congestiva não tratada; angina instável ou EAM no último mês; IH grave; IR grave (TFG <30 mL/min), incluindo diálise; inibidores potentes do CYP3A4, ciclosporina e sumo de toranja. | "Insuficiencia renal grave (filtración glomerular < 30 ml/min), incluidos pacientes sometidos a diálisis" |
| prec | Desatualizado/incompleto | 4.2 / 4.4 | Tomar ≥15 min antes da refeição. | Tomar de preferência de manhã, ≥15 min antes da refeição, sem sumo de toranja; evitar álcool. Precaução na doença do nó sinusal sem pacemaker, disfunção VE e doença coronária isquémica (angina pode agravar-se); diálise peritoneal: possível turvação do efluente (triglicéridos), sem confundir com peritonite; indutores do CYP3A4 reduzem o efeito. | "Lercanidipino se ha asociado al desarrollo de efluyente peritoneal turbio en pacientes sometidos a diálisis peritoneal." |
| ir | Desatualizado/incompleto | 4.2 / 4.3 | ClCr 30–59: precaução; <30: contraindicada. | ClCr 30–89: precaução ao iniciar e ao aumentar para 20 mg; <30 (incluindo diálise): contraindicada. | "se debe tener precaución al aumentar la dosis a 20 mg al día" |
| ih | Desatualizado/incompleto | 4.2 | Ligeira/moderada: precaução; grave: contraindicada. | Ligeira a moderada: precaução ao iniciar e ao aumentar para 20 mg (o efeito anti-hipertensor pode aumentar; considerar ajuste); grave: contraindicada. | "El efecto antihipertensivo puede incrementarse en pacientes con insuficiencia hepática" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Desconhece-se se é excretada no leite; não pode excluir-se risco para o lactente: não deve ser utilizada durante a amamentação. | "ZANIDIP no debe utilizarse durante la lactancia." |

Conforme / sem alteração proposta: pos (10 mg 1×/dia ≥15 min antes das refeições; 20 mg conforme resposta) conforme 4.2; gr (não recomendada; também em mulheres em idade fértil sem contraceção) conforme 4.6; ped (não recomendada <18 anos) conforme 4.2.

Lacunas em `int` (apenas relato, sem proposta): int: gravidade 3 com cyp3a4-forte e ciclosporina sem retorno (itraconazol e ciclosporina não referem lercanidipina); omite indutores (fenitoína, rifampicina) como 'não recomendado'.

## Nifedipina (3.4.3) — id `nifedipina`

Referência: Adalat Oros 30 mg (libertação prolongada; é a única nifedipina oral comercializada no CIMA além de Nife-par solução).

- `fonte` proposta: Ficha técnica Adalat Oros 30 mg (AEMPS/CIMA, Espanha, nreg 59538), de 21-12-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. Atenção: a ficha refere Adalat CR (libertação controlada), a FT é de Adalat Oros (libertação prolongada, OROS): produtos distintos, pelo que as alterações dependentes da formulação ficam como 'A confirmar'.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/59538/FT_59538.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | A confirmar | 4.1 | Hipertensão arterial; angina estável; fenómeno de Raynaud (off-label); tocólise (off-label). | Hipertensão arterial; angina de peito crónica estável; síndrome de Raynaud; tocólise (não consta do RCM; confirmar). | "Tratamiento del síndrome de Raynaud." (indicação de RCM, não off-label) |
| ci | A confirmar | 4.3 / 4.4 | Choque cardiogénico; estenose aórtica grave; angina instável ou EAM no 1.º mês; associação com rifampicina. Não usar cápsulas de libertação imediata na crise hipertensiva (hipotensão e isquemia). | Hipersensibilidade à nifedipina; choque cardiovascular; bolsa de Kock (ileostomia após proctocolectomia); associação com rifampicina. Estenose aórtica grave, angina instável e EAM no 1.º mês: não são contraindicações no RCM consultado (precaução na estenose aórtica severa), confirmar o texto do Adalat CR. Não usar cápsulas de libertação imediata na crise hipertensiva (hipotensão e isquemia) (não consta do RCM; confirmar). | "No se utilizará en pacientes con bolsa de Kock (ileostomía después de proctocolectomía)." |
| pos | A confirmar | 4.2 | LP: 30–60 mg 1×/dia; máx. 90–120 mg/dia. | Angina estável e HTA: iniciar 30 mg 1×/dia (toma única); aumentar de 30 em 30 mg, se necessário, até máx. 120 mg/dia.<br>Síndrome de Raynaud: iniciar 30 mg/dia; máx. 60 mg/dia.<br>Suspender reduzindo gradualmente a dose. | "aumentándose la dosis, en caso necesario, de 30 en 30 mg, hasta un máximo de 120 mg al día" |
| ih | Desatualizado/incompleto | 4.2 / 4.4 | Reduzir dose em IH; vigiar. | IH ligeira, moderada ou grave: seguimento cuidadoso; pode ser necessária redução da dose (farmacocinética não estudada na IH grave: usar com precaução). | "puede ser necesaria una reducción de la dosis" |
| ped | Desatualizado/incompleto | 4.2 | Uso especializado. | Segurança e eficácia não estabelecidas em <18 anos. | "No se ha establecido la seguridad ni la eficacia de nifedipino en niños y adolescentes menores de 18 años de edad." |
| prec | Desatualizado/incompleto | 4.2 / 4.4 | Formulações de libertação controlada não devem ser partidas. Em doentes com estenose GI, risco de obstrução (comprimido inerte nas fezes). | Comprimidos de libertação prolongada engolidos inteiros, sem partir; risco de obstrução em estenose GI (bezoar, comprimido inerte nas fezes); falsos positivos em exames de bário. Cautela em hipotensão grave (PAS <90), IC manifesta, estenose aórtica severa, hemodiálise/hipertensão maligna, hipovolemia e função ventricular deprimida (β-bloqueantes, digoxina). Monitorizar PA com sulfato de magnésio IV. Evitar sumo de toranja. | "Debe administrarse con precaución en los pacientes con hipotensión marcada ... insuficiencia cardiaca manifiesta y estenosis aortica severa." |
| gr | Desatualizado/incompleto | 4.4 / 4.6 | Usada como anti-hipertensor e tocolítico na gravidez (prática corrente fora do RCM). | Não usar na gravidez salvo necessidade clínica; reservar para hipertensão grave sem resposta ao tratamento standard (efeitos teratogénicos, embriotóxicos e fetotóxicos em animais; aumento descrito de asfixia perinatal, cesariana, prematuridade e RCIU). Edema agudo do pulmão descrito como tocolítico (sobretudo gémeos, via IV, β2-agonistas). Uso como tocolítico: prática corrente fora do RCM (não consta do RCM; confirmar). | "No se debe utilizar nifedipino durante el embarazo a no ser que las condiciones clínicas de la mujer requieran el tratamiento con nifedipino." |
| al | Desatualizado/incompleto | 4.4 / 4.6 | (vazio) | Excretada no leite em concentração próxima da sérica; não recomendado na amamentação (nas formulações de libertação imediata propõe-se adiar a amamentação 3–4 h após a toma). | "Nifedipino no está recomendado durante la lactancia" |

Conforme / sem alteração proposta: ir (sem ajuste) conforme 4.2; intx (indutores/inibidores do CYP3A4, toranja) coerente com 4.4/4.5; RCM cita inibidores: macrólidos, ritonavir, azóis, fluoxetina, nefazodona, valproato, cimetidina.

Lacunas em `int` (apenas relato, sem proposta): int: nifedipina→rifampicina (gravidade 3) sem retorno: a ficha 'rifampicina' refere 'amlodipina' (alvo combinado 'corticoide, estatina, amlodipina, levotiroxina'), não nifedipina nem a classe das di-hidropiridinas.

## Nimodipina (3.4.3) — id `nimodipina`

Referência: Nimodipino Stadafarma 30 mg (oral) + Nimodipino Altan 0,2 mg/mL (IV); Nimotop não encontrado no CIMA.

- `fonte` proposta: Fichas técnicas Nimodipino Stadafarma 30 mg comprimidos (AEMPS/CIMA, Espanha, nreg 84780), de 01-10-2024, e Nimodipino Altan 0,2 mg/mL solução para perfusão (nreg 67042), de 19-06-2025, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/84780/FT_84780.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ci | Erro clínico | 4.3 | Associação com rifampicina ou antiepiléticos indutores (fenobarbital, fenitoína, carbamazepina) na forma oral. | Via oral: hipersensibilidade; associação com rifampicina ou antiepiléticos indutores (fenobarbital, fenitoína, carbamazepina); IH grave; edema cerebral generalizado; hipertensão intracraniana grave. Perfusão IV: hipersensibilidade (a FT IV não lista as restantes). | "Edema cerebral generalizado. Hipertensión intracraneal severa." |
| pos | A confirmar | 4.2 | Oral: 60 mg cada 4 h durante 21 dias (iniciar até 4 dias após a HSA).<br>IV: 1 mg/h nas primeiras 2 h (0,5 mg/h se <70 kg ou PA instável), depois 2 mg/h. | Oral: 60 mg (2 comprimidos de 30 mg) cada 4 h (6×60 mg/dia), engolidos sem mastigar fora das refeições, sem sumo de toranja; duração total máx. cerca de 3 semanas (RCM consultado: 7 dias após 5–14 dias de perfusão IV). O esquema oral de 21 dias desde o início (até 4 dias após a HSA) não consta da FT oral consultada; confirmar.<br>IV (cateter central, co-infusão ~1:4, tubagem de polietileno, não PVC): 1 mg/h nas primeiras 2 h (0,5 mg/h se <70 kg ou PA instável), depois 2 mg/h; iniciar ≤4 dias após a HSA e manter 5–14 dias. | "La posología recomendada es de 2 comprimidos de nimodipino, 6 veces al día"; IV: "al cabo de 2 horas se aumenta la dosis a 2 mg/h" |
| ir | Formato | 4.2 / 4.4 | Precaução; vigiar. | ClCr <20: precaução; avaliar a necessidade do tratamento e vigiar a função renal. | "Insuficiencia renal grave (aclaramiento de creatinina <20 ml/min): Deberá administrarse con precaución" |
| ih | Desatualizado/incompleto | 4.2 / 4.3 | Cirrose: reduzir dose (ex.: 30 mg cada 4 h) e vigiar PA. | IH ligeira a moderada: precaução; cirrose e IH grave aumentam a biodisponibilidade: ajustar a dose à PA ou suspender (ex.: 30 mg cada 4 h, não consta do RCM; confirmar); IH grave: contraindicada na via oral. | "Las alteraciones graves de la función hepática, en concreto la cirrosis, pueden aumentar la biodisponibilidad del nimodipino" |
| ped | Desatualizado/incompleto | 4.2 / 4.4 | Não estabelecida. | Via oral: não recomendado <18 anos (experiência insuficiente); IV: segurança e eficácia não estabelecidas <18 anos. | "No se recomienda el uso de nimodipino en niños y adolescentes menores de 18 años" |
| gr | Desatualizado/incompleto | 4.6 | Usar só se necessária. | Oral: não indicado na gravidez (sem dados clínicos; estudos em animais não excluem efeitos no desenvolvimento embrionário). IV: ponderar risco/benefício conforme a gravidade. | "Nimodipino no está indicado durante el embarazo." |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Excretado no leite materno em concentrações da ordem das plasmáticas: aconselha-se suspender a amamentação durante o tratamento. | "se aconseja la supresión de la lactancia durante el tratamiento" |

Conforme / sem alteração proposta: ind (prevenção do défice neurológico por vasospasmo após HSA aneurismática) conforme 4.1; prec (HSA traumática: não usar; PVC) coerente com 4.2/4.4: acrescentar HSA traumática, hipotensão (PAS <100), <70 kg: reduzir dose.

Lacunas em `int` (apenas relato, sem proposta): int: nimodipina→indutor-forte (gravidade 3) sem retorno: rifampicina, carbamazepina, fenitoína e fenobarbital não referem nimodipina. RCM acrescenta inibidores do CYP3A4 (macrólidos, ritonavir, azóis, fluoxetina, cimetidina, valproato).

## Felodipina (3.4.3) — id `felodipina`

Referência: Plendil 5 mg (referência).

- `fonte` proposta: Ficha técnica Plendil 5 mg (AEMPS/CIMA, Espanha, nreg 59269), de 23-06-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/59269/FT_59269.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ci | Desatualizado/incompleto | 4.3 | Angina instável, EAM recente, IC descompensada, estenose aórtica grave, choque cardiogénico; gravidez. | Hipersensibilidade; gravidez; IC não compensada; enfarte agudo do miocárdio; angina instável; obstrução valvular hemodinamicamente significativa; obstrução dinâmica do fluxo cardíaco; choque cardiogénico (não consta do RCM consultado; confirmar). | "Obstrucción de las válvulas cardíacas hemodinámicamente significativa" |
| pos | Desatualizado/incompleto | 4.2 | 5 mg 1×/dia (2,5 mg em idosos); 2,5–10 mg/dia. | HTA: iniciar 5 mg 1×/dia de manhã (2,5 mg ou 10 mg conforme resposta); manutenção habitual 5 mg.<br>Angina: iniciar 5 mg 1×/dia; aumentar a 10 mg se necessário.<br>Idosos: considerar iniciar com a dose mais baixa disponível (2,5 mg). Comprimidos inteiros, em jejum ou após refeição ligeira pouco gorda. | "El tratamiento se puede iniciar con 5 mg una vez al día." |
| ih | Desatualizado/incompleto | 4.2 | Iniciar 2,5 mg. | Concentrações plasmáticas aumentadas: podem responder a doses mais baixas (iniciar 2,5 mg). | "podrían responder a dosis más bajas" |
| ped | Desatualizado/incompleto | 4.2 | Não recomendada. | Experiência limitada em ensaios clínicos em hipertensos pediátricos; sem recomendação posológica no RCM consultado. | "Existe una experiencia limitada en ensayos clínicos sobre el uso de felodipino en pacientes pediátricos hipertensos" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Felodipina detetada no leite materno; dados insuficientes: tratamento não recomendado durante a amamentação. | "no se recomienda el tratamiento durante la lactancia" |

Conforme / sem alteração proposta: ind (HTA, angina estável) conforme 4.1; gr (contraindicada) conforme 4.3/4.6; ir (sem ajuste) conforme 4.2.

Lacunas em `int` (apenas relato, sem proposta): int: sem simetrias de gravidade 3 declaradas.

## Atenolol (3.4.4.2.1) — id `atenolol`

Referência: Tenormin 50 mg (referência; Tenormin injetável nreg 56777 não consultada).

- `fonte` proposta: Ficha técnica Tenormin 50 mg (AEMPS/CIMA, Espanha, nreg 56967), de 25-03-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/56967/FT_56967.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ci | Desatualizado/incompleto | 4.3 | Bradicardia sintomática; bloqueio AV de 2.º/3.º grau; doença do nó sinusal; choque cardiogénico; IC descompensada; doença arterial periférica grave; acidose metabólica; feocromocitoma não tratado. | Hipersensibilidade; bradicardia; choque cardiogénico; hipotensão; acidose metabólica; perturbações graves da circulação arterial periférica; bloqueio AV de 2.º ou 3.º grau; síndrome do nó sinusal (seno enfermo); feocromocitoma não tratado; insuficiência cardíaca não controlada. | "bradicardia ... shock cardiogénico ... hipotensión" |
| pos | Desatualizado/incompleto | 4.2 | HTA: 50–100 mg 1×/dia. Angina: 100 mg/dia em 1–2 tomas. | HTA: 50–100 mg 1×/dia.<br>Angina: 100 mg 1×/dia ou 50 mg 2×/dia (doses superiores raramente aumentam a eficácia).<br>Arritmias (após controlo IV): manutenção 50–100 mg/dia em toma única.<br>EAM precoce (≤12 h): 5–10 mg IV lentos (1 mg/min), 50 mg oral 15 min depois, 50 mg às 12 h e depois 100 mg 1×/dia; tardio: 100 mg/dia.<br>Idosos: considerar reduzir a dose, sobretudo com IR. | "La mayoría de los pacientes responde a una dosis oral única diaria de 50-100 mg." |
| ir | Desatualizado/incompleto | 4.2 | ClCr 15–35: máx. 50 mg/dia; <15: máx. 25 mg/dia ou 50 mg em dias alternados; hemodiálise: 25–50 mg após diálise. | ClCr >35: sem acumulação significativa; 15–35: 50 mg/dia; <15: 25 mg/dia ou 50 mg em dias alternados; hemodiálise: 50 mg após cada diálise, em meio hospitalar (risco de descida brusca da PA). | "Los pacientes sometidos a hemodiálisis recibirán 50 mg de Tenormin por vía oral después de cada diálisis." |
| ped | Desatualizado/incompleto | 4.2 | 0,5–1 mg/kg/dia (uso especializado). | Sem experiência em crianças: uso não recomendado. 0,5–1 mg/kg/dia usado em contexto especializado (não consta do RCM; confirmar). | "No se dispone de experiencia con este tipo de pacientes y, por tanto, no se recomienda su empleo." |
| gr | Desatualizado/incompleto | 4.6 | Associado a restrição do crescimento fetal; preferir labetalol. | Atravessa a placenta; sem estudos no 1.º trimestre (dano fetal não excluível); associado a restrição do crescimento fetal em HTA leve a moderada; usar só se o benefício justificar o risco, sobretudo no 1.º e 2.º trimestres. Preferir labetalol (não consta do RCM; confirmar). | "se ha asociado con retraso en el crecimiento intrauterino" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Excretado no leite materno; risco de hipoglicemia e bradicardia no lactente: precaução. | "Tenormin se excreta en la leche materna." |

Conforme / sem alteração proposta: ind (HTA, angina, arritmias, EAM) conforme 4.1; ih ('sem ajuste'): RCM consultado nada refere.

Lacunas em `int` (apenas relato, sem proposta): int: atenolol→verapamilo (3) com retorno confirmado.

## Metoprolol (3.4.4.2.1) — id `metoprolol`

Referência: Lopresor 100 mg + Beloken inj. (o succinato LP e a indicação em IC não foram cobertos).

- `fonte` proposta: Fichas técnicas Lopresor 100 mg (tartarato, oral; AEMPS/CIMA, Espanha, nreg 54503), de 27-11-2026, e Beloken 1 mg/ml (injetável; nreg 56989), de 27-11-2026, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. A forma de succinato (libertação prolongada) e a IC com FE reduzida não foram cobertas.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/54503/FT_54503.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial; angina de peito; arritmias (controlo da frequência); pós-enfarte; insuficiência cardíaca com FE reduzida (succinato); profilaxia da enxaqueca. | Hipertensão arterial; angina de peito (profilaxia prolongada); arritmias cardíacas (sobretudo taquicardias supraventriculares); hipertiroidismo (adjuvante); profilaxia da enxaqueca; enfarte do miocárdio confirmado ou suspeito (via IV e seguimento oral); insuficiência cardíaca com FE reduzida (succinato) (não consta das FT consultadas; confirmar). | "Hipertiroidismo: como medicación adicional."; Beloken: "Infarto de miocardio confirmado o sospechado." |
| ci | Erro clínico | 4.3 | Bradicardia sintomática; bloqueio AV de 2.º/3.º grau; doença do nó sinusal; choque cardiogénico; IC descompensada; doença arterial periférica grave. | Hipersensibilidade; bloqueio AV de 2.º ou 3.º grau; IC descompensada; bradicardia sinusal clinicamente relevante (<45–50 bpm); doença do nó sinusal; perturbações graves da circulação arterial periférica; choque cardiogénico; feocromocitoma não tratado; hipotensão; asma brônquica grave e antecedentes de broncospasmo grave; no enfarte: FC <45–50 bpm, intervalo PR >0,24 s, PAS <100 mmHg e/ou IC grave. | "Asma bronquial grave y antecedentes de broncoespasmo grave"; "Hipotensión" |
| pos | Desatualizado/incompleto | 4.2 | HTA: 100–200 mg/dia.<br>IC (succinato): iniciar 11,875–23,75 mg 1×/dia; duplicar cada 2 semanas até 190 mg.<br>Taquiarritmia IV: 2,5–5 mg em 2 min, repetir até 15 mg. | HTA: 100–200 mg/dia de manhã ou em 2 tomas (até 400 mg).<br>Angina: 100–200 mg/dia em 2 tomas (até 400 mg).<br>Arritmias: 100–150 mg/dia em 2–3 tomas (até 300 mg).<br>Hipertiroidismo: 150–200 mg/dia (até 400 mg) em 3–4 tomas.<br>Enxaqueca: 100 mg de manhã; se necessário 200 mg/dia em 2 tomas.<br>Taquiarritmia IV: até 5 mg a 1–2 mg/min, repetir a cada 5 min; dose total habitual 10–15 mg.<br>EAM IV (UCI): 3 bólus de 5 mg com intervalos de 2 min, seguidos de 50 mg oral 4×/dia durante 48 h; manutenção 100 mg 2×/dia.<br>IC (succinato): iniciar 11,875–23,75 mg 1×/dia; duplicar cada 2 semanas até 190 mg (não consta das FT consultadas; confirmar). | "Hipertensión: la dosis diaria por vía oral es de 100 a 200 mg por la mañana o distribuidos en dos tomas"; IV: "Inicialmente, hasta 5 mg inyectados por vía intravenosa a una velocidad de 1-2 mg por minuto." |
| ih | Desatualizado/incompleto | 4.2 | Reduzir dose em IH grave. | Oral: iniciar com dose baixa e aumentar gradualmente conforme a resposta (níveis aumentados). IV: habitualmente sem ajuste na cirrose; considerar reduzir a dose só com sinais de IH grave (ex.: shunt hepático). | "En pacientes con insuficiencia hepática puede incrementarse los niveles sanguíneos de Lopresor." |
| ped | Desatualizado/incompleto | 4.2 | Uso especializado. | Segurança e eficácia não estabelecidas; sem estudos em crianças (experiência limitada). | "No se han llevado a cabo estudios en niños." |
| gr | Desatualizado/incompleto | 4.6 | Pode ser usado; vigiar crescimento fetal e bradicardia/hipoglicemia neonatais. | Dados limitados: sem malformações atribuíveis ao metoprolol, mas os β-bloqueantes podem reduzir a perfusão placentária (RCIU, morte intrauterina, aborto, parto prematuro) e causar bradicardia fetal/neonatal. Não administrar na gravidez salvo se imprescindível (RCM do injetável); vigiar bradicardia/hipoglicemia neonatais. | "Metoprolol no debe ser administrado durante el embarazo y la lactancia, a menos que su utilización se considere imprescindible." |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Excretado em pequenas quantidades no leite (<1 mg/dia para 1 L de leite); vigiar sinais de bloqueio β no lactente. | "un lactante que consuma un litro de leche al día recibirá una dosis de menos de 1 mg de metoprolol" |

Conforme / sem alteração proposta: ir (sem ajuste) conforme 4.2 (ambas as FT); ea (bradicardia, fadiga, tonturas, pesadelos/perturbações do sono, broncospasmo) coerente; 'extremidades frias' não confirmado na tabela.

Lacunas em `int` (apenas relato, sem proposta): int: metoprolol→verapamilo (3) com retorno confirmado. Tag 'cyp2d6' na ficha não pertence ao vocabulário (o vocabulário usa 'inibidor-cyp2d6' para inibidores).

## Nebivolol (3.4.4.2.1) — id `nebivolol`

Referência: Lobivon 5 mg (referência).

- `fonte` proposta: Ficha técnica Lobivon 5 mg (AEMPS/CIMA, Espanha, nreg 61428), de 08-11-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/61428/FT_61428.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão arterial; insuficiência cardíaca crónica estável em idosos ≥70 anos. | Hipertensão essencial; insuficiência cardíaca crónica estável ligeira a moderada, em associação à terapêutica standard, em idosos ≥70 anos. | "insuficiencia cardiaca crónica estable de leve a moderada ... en pacientes ancianos de 70 o más años" |
| ci | Desatualizado/incompleto | 4.3 | IH; insuficiência cardíaca descompensada; choque; bradicardia, doença do nó sinusal, bloqueio AV de 2.º/3.º grau; broncospasmo; doença arterial periférica grave. | Hipersensibilidade; IH ou função hepática alterada; IC aguda, choque cardiogénico ou descompensação com inotrópicos IV; doença do seio (incl. bloqueio sino-auricular); bloqueio AV de 2.º/3.º grau (sem pacemaker); antecedentes de broncospasmo e asma; feocromocitoma não tratado; acidose metabólica; bradicardia (FC <60 bpm antes do início); hipotensão (PAS <90 mmHg); alterações graves da circulação periférica. | "Hipotensión (presión arterial sistólica < 90 mmHg)."; "Bradicardia (frecuencia cardiaca inferior a 60 latidos/minuto previo al inicio de la terapia)." |
| pos | Desatualizado/incompleto | 4.2 | HTA: 5 mg 1×/dia (idosos: 2,5 mg).<br>IC: iniciar 1,25 mg/dia; titular até 10 mg/dia. | HTA: 5 mg 1×/dia à mesma hora (idosos >65 anos: iniciar 2,5 mg; precaução >75 anos).<br>IC: iniciar 1,25 mg/dia; aumentar semanal ou quinzenalmente para 2,5, 5 e 10 mg/dia (máx. 10 mg/dia); início e cada aumento sob supervisão ≥2 h; IC estável sem agudização nas últimas 6 semanas; não suspender bruscamente (reduzir a dose semanal para metade). | "La dosis máxima recomendada es de 10 mg de nebivolol una vez al día." |
| ir | Desatualizado/incompleto | 4.2 | Iniciar 2,5 mg. | HTA: iniciar 2,5 mg/dia (aumentar a 5 mg se necessário); IC: sem ajuste na IR ligeira a moderada; creatinina sérica ≥250 µmol/L (IR grave): não recomendado. | "No existe experiencia en pacientes con insuficiencia renal severa (creatinina sérica = 250 µmol/L)" |
| gr | Desatualizado/incompleto | 4.6 | Usar só se necessário. | Não usar na gravidez salvo se claramente necessário (β-bloqueantes reduzem a perfusão placentária: RCIU, morte intrauterina, aborto, parto prematuro); se necessário, vigiar o fluxo uteroplacentário e o crescimento fetal; vigiar o recém-nascido (hipoglicemia e bradicardia nos 3 primeiros dias). | "Nebivolol no debe usarse durante el embarazo a menos que sea claramente necesario." |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Excretado no leite de animais; desconhece-se se passa para o leite humano; os β-bloqueantes lipofílicos (como o nebivolol) passam em grau variável e o risco para o lactente não pode ser excluído: as mães não devem amamentar. | "las madres que estén recibiendo nebivolol no deben dar el pecho" |

Conforme / sem alteração proposta: ih (contraindicado) conforme 4.2/4.3; ped (não recomendado) conforme 4.2.

Lacunas em `int` (apenas relato, sem proposta): int: nebivolol→verapamilo (3) com retorno confirmado.

## Carvedilol (3.4.4.2.3) — id `carvedilol`

Referência: Carvedilol Cinfa 25 mg (genérico; Coropres não pesquisado).

- `fonte` proposta: Ficha técnica Carvedilol Cinfa 25 mg (AEMPS/CIMA, Espanha, nreg 68328), de 01-10-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/68328/FT_68328.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Insuficiência cardíaca com FE reduzida; hipertensão arterial; angina estável. | Hipertensão essencial; cardiopatia isquémica (tratamento prolongado: angina crónica estável, isquemia miocárdica silenciosa, angina instável, disfunção isquémica do VE); insuficiência cardíaca congestiva sintomática moderada a grave, de origem isquémica ou não, em associação à terapêutica standard (diuréticos, IECA, digoxina e/ou vasodilatadores). | "Tratamiento prolongado de la cardiopatía isquémica" |
| ci | Desatualizado/incompleto | 4.3 | IC descompensada a necessitar inotrópicos IV; asma; bradicardia grave, bloqueio AV de 2.º/3.º grau, doença do nó sinusal; choque; IH clinicamente significativa. | Hipersensibilidade; IC descompensada NYHA IV com inotrópicos IV; DPOC com componente broncospástico sob terapêutica oral ou inalada; disfunção hepática clinicamente manifesta; asma brônquica; bloqueio AV de 2.º/3.º grau (sem pacemaker); bradicardia grave (<50 bpm); choque cardiogénico; doença do nó sinusal (incl. bloqueio sino-auricular); hipotensão grave (PAS <85 mmHg). | "Enfermedad pulmonar obstructiva crónica (EPOC) con componente broncoespástico"; "Hipotensión grave (presión sistólica < 85 mmHg)." |
| pos | Desatualizado/incompleto | 4.2 | IC: 3,125 mg 2×/dia; duplicar a cada ≥2 semanas até 25 mg 2×/dia (50 mg 2×/dia se >85 kg).<br>HTA: 12,5 mg/dia durante 2 dias, depois 25 mg/dia (até 50 mg). | HTA: 12,5 mg 1×/dia durante 2 dias; depois 25 mg 1×/dia; se necessário aumentar a intervalos ≥2 semanas até máx. 50 mg/dia (1 ou 2 tomas). Idosos: iniciar 12,5 mg/dia.<br>Cardiopatia isquémica: 12,5 mg 2×/dia durante 2 dias; depois 25 mg 2×/dia; máx. 100 mg/dia em 2 tomas (idosos: máx. 50 mg/dia).<br>IC: 3,125 mg 2×/dia durante 2 semanas; duplicar a intervalos ≥2 semanas até 25 mg 2×/dia (50 mg 2×/dia se >85 kg), tomado com alimentos; se interrompido >1 semana, reiniciar com 3,125 mg 2×/dia. Suspensão gradual (1–2 semanas). | "la dosis diaria máxima recomendada de 100 mg administrados en dosis divididas" |
| ir | Desatualizado/incompleto | 4.2 | Sem ajuste. | Sem evidência de necessidade de ajuste; monitorizar a função renal na IC com PAS <100 mmHg, cardiopatia isquémica, doença vascular difusa e/ou IR subjacente. | "no hay evidencia de que sea necesario el ajuste de la dosis de carvedilol en pacientes con insuficiencia renal" |
| ped | Desatualizado/incompleto | 4.2 | Não recomendado. | Segurança e eficácia não estabelecidas em <18 anos. | "No se ha establecido la seguridad y eficacia de carvedilol en niños y adolescentes menores de 18 años" |
| gr | Desatualizado/incompleto | 4.6 | Usar só se necessário. | Não usar na gravidez salvo se os benefícios esperados compensarem amplamente os riscos (β-bloqueantes ↓ perfusão placentária: morte intrauterina, prematuridade; hipoglicemia e bradicardia fetais/neonatais). Sem evidência de teratogenicidade em animais. | "Carvedilol no debería emplearse durante el embarazo a no ser que los beneficios esperados compensen ampliamente los riesgos potenciales." |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Excreção em leite humano não estabelecida (leite de rata: sim); como a maioria dos β-bloqueantes lipofílicos, passará para o leite: amamentação não recomendada. | "no se recomienda la lactancia materna durante la administración de carvedilol" |

Conforme / sem alteração proposta: ih (contraindicado se disfunção hepática clinicamente manifesta) conforme 4.2/4.3.

Lacunas em `int` (apenas relato, sem proposta): int: carvedilol→verapamilo (3) com retorno confirmado. Alvos 'digoxina' e 'amiodarona' existem apenas em index.html (ok).

## Propranolol (3.4.4.2.2) — id `propranolol`

Referência: Propranolol Accord 40 mg (genérico; Inderal não encontrado no CIMA).

- `fonte` proposta: Ficha técnica Propranolol Accord 40 mg (AEMPS/CIMA, Espanha, nreg 77175), de 28-05-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. Hemangiol (solução oral pediátrica) não foi usado.
- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/77175/FT_77175.html

| Campo | Classe | Secção | Atual | Proposto | Citação |
|---|---|---|---|---|---|
| ind | Desatualizado/incompleto | 4.1 | Hipertensão portal (profilaxia da hemorragia varicosa); profilaxia da enxaqueca; tremor essencial; tirotoxicose (controlo sintomático); ansiedade somática; hemangioma infantil (formulação própria); angina, arritmias e HTA (menos usado). | Hipertensão portal (profilaxia da hemorragia digestiva alta por varizes esofágicas); profilaxia da enxaqueca; tremor essencial; hipertiroidismo e tirotoxicose; angina de peito; hipertensão arterial; profilaxia a longo prazo do reenfarte; miocardiopatia hipertrófica obstrutiva; arritmias supraventriculares e ventriculares; feocromocitoma (com bloqueador α). Ansiedade somática (não consta do RCM; confirmar); hemangioma infantil: formulação própria (Hemangiol). | "Feocromocitoma (con un bloqueante alfa)."; "Cardiomiopatía obstructiva hipertrófica." |
| ci | Desatualizado/incompleto | 4.3 | Asma ou antecedentes de broncospasmo; bradicardia, bloqueio AV de 2.º/3.º grau; choque; IC descompensada; doença arterial periférica grave; angina de Prinzmetal; acidose metabólica. | Hipersensibilidade; descompensação cardíaca não tratada adequadamente; síndrome do nó sinusal/bloqueio sino-auricular; antecedentes de broncospasmo ou asma, DPOC; acidose metabólica; bloqueio AV de 2.º/3.º grau; propensão para hipoglicemia (ex.: jejum prolongado); choque cardiogénico; feocromocitoma não tratado; bradicardia intensa; hipotensão grave; perturbações arteriais periféricas graves; angina de Prinzmetal. | "Pacientes propensos a hipoglicemia, p. ej. debido a ayuno prolongado"; "enfermedad pulmonar obstructiva crónica" |
| pos | A confirmar | 4.2 | Hipertensão portal: 20–40 mg 2×/dia; titular até frequência 55–60/min (máx. 160 mg/dia, 80 mg com ascite).<br>Enxaqueca: 40 mg 2–3×/dia ou LP 80–160 mg/dia.<br>Tremor essencial: 40 mg 2–3×/dia, até 120–320 mg/dia.<br>Tirotoxicose: 10–40 mg 3–4×/dia. | HTA: iniciar 40 mg 2–3×/dia; aumentar para 80 mg/dia em intervalos semanais; habitual 160–320 mg/dia.<br>Angina, enxaqueca e tremor essencial: iniciar 40 mg 2–3×/dia, aumentando a mesma quantidade em intervalos semanais; enxaqueca 80–160 mg/dia; angina e tremor 120–240 mg/dia.<br>Arritmias, miocardiopatia hipertrófica obstrutiva e tirotoxicose: 10–40 mg 3–4×/dia.<br>Pós-EAM: iniciar 5–21 dias após o enfarte com 40 mg 4×/dia durante 2–3 dias; depois 80 mg 2×/dia.<br>Hipertensão portal: iniciar 40 mg 2×/dia, aumentar a 80 mg 2×/dia, até máx. 160 mg 2×/dia, para reduzir a FC de repouso em 25 %. Titular até FC 55–60/min (máx. 160 mg/dia, 80 mg com ascite): esquema da ficha, não consta do RCM; confirmar.<br>Feocromocitoma (com bloqueador α): 60 mg/dia durante 3 dias no pré-operatório; casos malignos inoperáveis 30 mg/dia.<br>Suspender gradualmente em 7–14 dias. | "Se debe ajustar la dosis para alcanzar una reducción de la frecuencia cardíaca en reposo del 25%."; "se puede aumentar la dosis gradualmente hasta un máximo de 160 mg dos veces al día" |
| ir | Desatualizado/incompleto | 4.2 | Sem ajuste habitual; precaução. | Concentrações podem aumentar na IR significativa e em hemodiálise: precaução ao iniciar e ao escolher a dose inicial. | "Las concentraciones de propranolol pueden aumentar en los pacientes con insuficiencia renal significativa y hemodiálisis." |
| ih | Desatualizado/incompleto | 4.2 | Reduzir dose (metabolização hepática extensa). | Biodisponibilidade aumentada: pode ser necessário ajustar a dose; hepatopatia grave (ex.: cirrose): dose inicial baixa (≤20 mg 3×/dia) com vigilância da resposta (FC). | "sin superar los 20 mg tres veces al día" |
| ped | Desatualizado/incompleto | 4.2 | Hemangioma: formulação pediátrica própria. Arritmias: 0,25–0,5 mg/kg 3–4×/dia. | Arritmias: 0,25–0,5 mg/kg 3–4×/dia, ajustado à resposta. Enxaqueca: <12 anos 20 mg 2–3×/dia; >12 anos dose de adulto. Hemangioma: formulação pediátrica própria. | "Niños menores de 12 años: 20 mg dos o tres veces al día." |
| gr | Desatualizado/incompleto | 4.6 | Pode ser usado; vigiar crescimento fetal e bradicardia/hipoglicemia neonatais. | Não administrar na gravidez salvo se fundamental; sem indícios de teratogenia; β-bloqueantes reduzem o fluxo placentário (morte fetal intrauterina, imaturidade, parto prematuro); hipoglicemia e bradicardia no recém-nascido, bradicardia fetal; maior risco de complicações cardíacas e pulmonares no neonato. | "no se debe administrar propranolol durante el embarazo salvo si se considera fundamental" |
| al | Desatualizado/incompleto | 4.6 | (vazio) | Os β-bloqueantes, sobretudo lipofílicos, passam para o leite em grau variável: amamentação não recomendada. | "no se recomienda la lactancia materna durante la administración de estos compuestos" |

Conforme / sem alteração proposta: prec (cirrose: titular pela FC e PA; suspender se hipotensão, LRA ou PBE): não consta do RCM consultado; manter com a nota '(não consta do RCM; confirmar)'; ea (hipoglicemia, pesadelos, bradicardia, extremidades frias) coerente com 4.8.

Lacunas em `int` (apenas relato, sem proposta): int: propranolol→verapamilo (3) com retorno confirmado. Interações da ficha com lidocaína, rizatriptano e fluvoxamina não verificadas em 4.5.

## Resumo em números

- Fichas revistas: 23 (todas com fonte: 3 EMA, 20 CIMA). Fichas sem fonte: 0. Todas continuam não validadas por revisor clínico e com `fonte`/`rcm` a substituir.
- Propostas: 214 (incluindo 2 por ficha para `fonte` e `rcm`).
  - Erro clínico: 9
  - Desatualizado/incompleto: 143
  - Formato: 52
  - A confirmar: 10
- Campo `al` em falta em 23/23 fichas (proposto em 23); `rcm` em falta em 23/23; `sub` em falta em 23/23.
- Erros clínicos: eplerenona.ci, acetazolamida.ci, acetazolamida.gr, captopril.ir, enalapril.gr, olmesartan-medoxomilo.ped, sacubitril-valsartan.ci, nimodipina.ci, metoprolol.ci.

## Propostas (JSON)

```json
[
 {
  "id": "eplerenona",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Inspra 25 mg (AEMPS/CIMA, Espanha, nreg 66356), de 28-01-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "eplerenona",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/66356/FT_66356.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "eplerenona",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Insuficiência cardíaca com fração de ejeção reduzida (classe NYHA II) e disfunção ventricular esquerda pós-enfarte, em associação à terapêutica standard.",
  "proposto": "Insuficiência cardíaca após enfarte agudo do miocárdio recente, em doentes estáveis com disfunção ventricular esquerda (FEVE ≤40 %) e sinais clínicos de IC, em associação à terapêutica standard (incl. β-bloqueantes); insuficiência cardíaca crónica NYHA II com disfunção sistólica (FEVE ≤30 %), em associação à terapêutica ótima.",
  "rcm_secao": "4.1",
  "citacao": "\"FEVI ≤ 30%\" e \"FEVI ? 40 %\" (sinal ≥ ilegível no HTML)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "eplerenona",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "K⁺ >5,0 mmol/L no início; ClCr <30; IH grave (Child-Pugh C); inibidores potentes do CYP3A4 (cetoconazol, claritromicina, ritonavir); associação com outros poupadores de potássio ou suplementos de potássio.",
  "proposto": "Hipersensibilidade à eplerenona; K⁺ sérico >5,0 mmol/L no início; IR grave (TFGe <30 mL/min/1,73 m²); IH grave (Child-Pugh C); diuréticos poupadores de potássio e inibidores potentes do CYP3A4 (itraconazol, cetoconazol, ritonavir, nelfinavir, claritromicina, telitromicina, nefazodona); suplementos de potássio; associação de IECA e ARA com eplerenona.",
  "rcm_secao": "4.3",
  "citacao": "\"Combinación de un inhibidor de la enzima conversora de angiotensina (ECA) y un antagonista de los receptores de angiotensina (ARA) junto con eplerenona\"",
  "classe": "Erro clínico"
 },
 {
  "id": "eplerenona",
  "ficheiro": "edicao/g03.json",
  "campo": "prec",
  "atual": "Potássio e creatinina antes, após 1 semana e 1 mês do início e depois periodicamente. Cuidado com IECA + ARA (tripla associação).",
  "proposto": "K⁺ e creatinina antes de iniciar, na 1.ª semana, ao mês e depois periodicamente (idosos, IR, diabetes/microalbuminúria: risco acrescido). Não usar suplementos de K⁺ após o início; evitar lítio, ciclosporina e tacrolímus; não recomendados indutores potentes do CYP3A4. Não dializável.",
  "rcm_secao": "4.4",
  "citacao": "\"Durante el tratamiento con eplerenona, se debe evitar la administración de litio, ciclosporina y tacrólimus\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "eplerenona",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Iniciar 25 mg 1×/dia; aumentar para 50 mg 1×/dia em 4 semanas conforme o potássio.",
  "proposto": "Pós-enfarte: iniciar 25 mg 1×/dia (3–14 dias após o EAM) e aumentar para 50 mg 1×/dia, de preferência em 4 semanas, conforme o K⁺.\nIC crónica NYHA II: iniciar 25 mg 1×/dia; aumentar para 50 mg 1×/dia (dose máxima), de preferência em 4 semanas.\nAjuste pelo K⁺: <5,0 aumentar; 5,0–5,4 manter; 5,5–5,9 reduzir; ≥6,0 suspender (reiniciar com 25 mg em dias alternados se K⁺ <5,0).\nInibidores moderados do CYP3A4 (amiodarona, diltiazem, verapamilo): máx. 25 mg/dia.",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis de mantenimiento recomendada de eplerenona es de 50 mg una vez al día.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "eplerenona",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr 30–59: iniciar 25 mg em dias alternados e vigiar K⁺; <30: contraindicada.",
  "proposto": "ClCr ≥60: sem ajuste da dose inicial; 30–59: iniciar 25 mg em dias alternados e ajustar pelo K⁺; <30: contraindicada. Sem experiência com ClCr <50 após EAM (doses >25 mg/dia não estudadas). Não dializável.",
  "rcm_secao": "4.2",
  "citacao": "\"insuficiencia renal moderada (CrCl 30-60 ml/min) deben iniciar el tratamiento con 25 mg una vez al día en días alternos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "eplerenona",
  "ficheiro": "edicao/g03.json",
  "campo": "ea",
  "atual": "Hipercaliemia; tonturas, hipotensão; agravamento da função renal; diarreia, náuseas. Menos ginecomastia que a espironolactona.",
  "proposto": "Frequentes: hipercaliemia, hipercolesterolemia, insónia, síncope, tonturas, cefaleia, IC esquerda, fibrilhação auricular, hipotensão, tosse, diarreia, náuseas, obstipação, vómitos, exantema, prurido, espasmos musculares, dorsalgia, alteração renal, astenia, aumento de ureia e creatinina. Pouco frequentes: angioedema, ginecomastia. Menos ginecomastia que a espironolactona (não consta do RCM; confirmar).",
  "rcm_secao": "4.8",
  "citacao": "\"hiperpotasemia (ver secciones 4.3 y 4.4), hipercolesterolemia\"; \"angioedema, hiperhidrosis\"; \"ginecomastia\" (poco frecuentes)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "eplerenona",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretada no leite humano (presente no leite de rata); decidir entre suspender a amamentação ou o fármaco, conforme a importância do tratamento para a mãe.",
  "rcm_secao": "4.6",
  "citacao": "\"Se desconoce si eplerenona se excreta en la leche materna después de la administración por vía oral.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Edemox 250 mg (AEMPS/CIMA, Espanha, nreg 24408), de 21-10-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/24408/FT_24408.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Glaucoma (adjuvante, incluindo crise de glaucoma agudo); prevenção e tratamento do mal agudo de montanha; edema; epilepsia (adjuvante); alcalose metabólica (off-label).",
  "proposto": "Edema associado a IC congestiva, edema medicamentoso e outras retenções hidrossalinas (isolada ou com outros diuréticos); glaucoma de ângulo aberto e glaucoma secundário (adjuvante); glaucoma agudo de ângulo fechado (tratamento pré-operatório); epilepsia (petit mal, adjuvante). Prevenção e tratamento do mal agudo de montanha; alcalose metabólica (não constam do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"el tratamiento adyuvante de la epilepsia (petit mal)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Hipersensibilidade às sulfonamidas; hipocaliemia ou hiponatremia; acidose hiperclorémica; IR ou IH graves; insuficiência suprarrenal; uso prolongado no glaucoma de ângulo fechado crónico.",
  "proposto": "Hipersensibilidade à acetazolamida ou às sulfonamidas; IR grave (TFG <10 mL/min); IH grave ou cirrose; depleção de sódio ou potássio (hiponatremia/hipocaliemia avançadas); acidose hiperclorémica; insuficiência suprarrenal (ex.: doença de Addison); 1.º trimestre da gravidez; uso prolongado no glaucoma crónico de ângulo fechado não congestivo; antecedentes de edema pulmonar não cardiogénico ou de PEGA com acetazolamida.",
  "rcm_secao": "4.3",
  "citacao": "\"Primer trimestre del embarazo (ver sección 4.6).\"",
  "classe": "Erro clínico"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "prec",
  "atual": "Vigiar ionograma em tratamentos prolongados. Doentes com DPOC grave (risco de acidose).",
  "proposto": "Hemograma e ionograma antes e durante o tratamento; acidose em tratamentos prolongados (idosos, DPOC/enfisema); cálculos renais; hiperamoniemia em IH; fotossensibilidade; derrame/descolamento coroideu; edema pulmonar não cardiogénico (suspender); PEGA; reações cutâneas graves; vigiar comportamento suicida (uso em epilepsia). Interfere com o doseamento de teofilina por HPLC; pode dar teste de dopagem positivo.",
  "rcm_secao": "4.4",
  "citacao": "\"Se han notificado casos graves de edema pulmonar no cardiogénico después de tomar acetazolamida, también después de una dosis única\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Mal de montanha (prevenção): 125 mg 2×/dia, desde 1 dia antes da subida até 2 dias no ponto mais alto (ou após descida). Tratamento: 250 mg 2×/dia.\nGlaucoma: 250–1000 mg/dia em tomas divididas.",
  "proposto": "Edema: 250 mg/dia de manhã; se resposta insuficiente, 250 mg em dias alternados ou 250 mg/dia durante 2 dias seguidos e 1 de pausa.\nGlaucoma de ângulo aberto: 250 mg 1–4×/dia (>1 g/dia sem benefício adicional).\nGlaucoma secundário e pré-operatório do agudo de ângulo fechado: 250–1000 mg/dia em várias tomas (250 mg cada 4 h).\nEpilepsia (adjuvante): iniciar 250 mg 1×/dia; 250–1000 mg/dia (8–20 mg/kg/dia) em várias tomas.\nMal agudo de montanha, prevenção: 125 mg 2×/dia, desde 1 dia antes da subida até 2 dias no ponto mais alto (ou após descida); tratamento: 250 mg 2×/dia (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis inicial suele ser de 250 mg/día por la mañana.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr 10–50: cada 12 h; <10: evitar.",
  "proposto": "ClCr ≥60: sem ajuste sistemático; 10–59: reduzir a dose para metade ou espaçar as tomas (de cada 6–8 h para cada 12 h); <10: contraindicada.",
  "rcm_secao": "4.2",
  "citacao": "\"En pacientes con insuficiencia renal moderada a severa, se deberá reducir la dosis a la mitad o aumentar el intervalo de administración entre tomas\"; 4.3: \"filtración glomerular inferior a 10 ml/min\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Evitar (risco de encefalopatia hepática).",
  "proposto": "Contraindicada na IH grave e na cirrose; precaução na IH ligeira a moderada (pode agravar a hiperamoniemia).",
  "rcm_secao": "4.3 / 4.4",
  "citacao": "\"Insuficiencia hepática grave. Pacientes con cirrosis.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Mal de montanha: 2,5 mg/kg (máx. 125 mg) cada 12 h.",
  "proposto": "Segurança e eficácia não estabelecidas em ≤12 anos. Diurético (>12 anos): 5 mg/kg 1×/dia de manhã. Epilepsia e glaucoma: 8–30 mg/kg/dia em doses divididas, máx. 750 mg/dia. Mal agudo de montanha: 2,5 mg/kg (máx. 125 mg) cada 12 h (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"hasta una dosis máxima diaria de 750 mg, en varias tomas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Evitar, sobretudo no 1.º trimestre.",
  "proposto": "Contraindicada no 1.º trimestre; depois, só na ausência de alternativas mais seguras (toxicidade embriofetal em animais).",
  "rcm_secao": "4.3 / 4.6",
  "citacao": "\"El fármaco sólo se debe administrar durante el embarazo (excluyendo el primer trimestre) en caso de ausencia de alternativas terapéuticas más seguras.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada no leite em níveis baixos; improvável efeito adverso, mas ponderar interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "\"En madres tratadas con acetazolamida se han detectado niveles bajos en la leche.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "intx",
  "atual": "Aspirina em doses altas (toxicidade de ambos). Aumenta níveis de fenitoína, carbamazepina. Lítio: aumenta excreção.",
  "proposto": "AAS em doses altas: acidose grave e toxicidade do SNC. ↑ fenitoína (e carbamazepina; ↓ primidona); osteomalacia com antiepiléticos. Lítio: ↑ excreção (↓ níveis). Topiramato: evitar (cálculos renais); outros inibidores da anidrase carbónica: não aconselhado. Ciclosporina, quinidina, anfetaminas, efedrina, memantina: alcalinização da urina com alteração da eliminação. Metenamina: não recomendado. Ciprofloxacina (cristalúria), triazolam (depressão respiratória), timolol. Hipocaliemia com corticoides, anfotericina B, digoxina e tiazidas. Pode potenciar antidiabéticos orais.",
  "rcm_secao": "4.5",
  "citacao": "\"el uso de topiramato y acetazolamida simultáneamente ... debe evitarse el uso conjunto de ambos inhibidores\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetazolamida",
  "ficheiro": "edicao/g03.json",
  "campo": "ea",
  "atual": "Parestesias, alteração do paladar (bebidas gaseificadas), poliúria, fadiga; acidose metabólica, hipocaliemia; litíase renal; raramente discrasias sanguíneas e reações cutâneas graves (sulfonamida).",
  "proposto": "Parestesias, acufenos, alterações do paladar, anorexia, náuseas/vómitos/diarreia, poliúria, cefaleia, tonturas, fadiga, sonolência, fotossensibilidade; em tratamentos prolongados acidose metabólica, hipocaliemia, hiponatremia, cálculos renais/cristalúria; discrasias sanguíneas; reações cutâneas graves (SSJ, NET) e PEGA; edema pulmonar não cardiogénico; osteomalacia com carbamazepina/primidona/fenitoína. Frequências não definidas no RCM.",
  "rcm_secao": "4.8",
  "citacao": "\"No se ha definido la frecuencia de las reacciones adversas.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Osmofundina Concentrada 20 % (AEMPS/CIMA, Espanha, nreg 43560), de 16-06-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. A FT de Osmofundina 10 % (nreg 43559, 05-02-2020) tem texto idêntico nas secções consultadas. Secção 4.8 inexistente nas duas FT.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/43560/FT_43560.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão intracraniana (edema cerebral); hipertensão intraocular grave; promoção de diurese em situações selecionadas.",
  "proposto": "Prevenção da insuficiência renal aguda (após resposta positiva ao teste de perfusão); redução da pressão intracraniana e edema cerebral com barreira hematoencefálica íntegra; diurese forçada para promover a excreção urinária de substâncias tóxicas; apoio ao tratamento sistémico do glaucoma agudo.",
  "rcm_secao": "4.1",
  "citacao": "\"Reducción de la presión intracraneal y edema cerebral con la barrera hematoencefálica intacta.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Anúria estabelecida; edema pulmonar ou insuficiência cardíaca congestiva; desidratação grave; hemorragia intracraniana ativa (exceto durante craniotomia).",
  "proposto": "Hipersensibilidade; oligúria ou anúria persistente após o teste de perfusão; IC grave; edema ou congestão pulmonar graves; desidratação grave; hiperosmolaridade sérica (>320 mOsm/L); hemorragia intracraniana (exceto durante craniotomia); obstrução do trato urinário; alteração da barreira hematoencefálica.",
  "rcm_secao": "4.3",
  "citacao": "\"Alteración de la barrera hematoencefálica.\"; \"Hiperosmolaridad del suero (superior a 320 mOsm/l).\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Hipertensão intracraniana: 0,25–1 g/kg IV em 15–30 min; repetir cada 6–8 h se necessário, de acordo com osmolalidade.",
  "proposto": "Geral: 25–100 g/dia de manitol (menor dose eficaz); >200 g/dia só por prescrição médica.\nPrevenção de IRA: após teste de perfusão, 50–100 g em 1,5–4 h (diurese ≥30–50 mL/h).\nPressão intracraniana: 1,5–2 g/kg em 30–60 min; redução rápida: 1–1,5 g/kg em 10 min; debilitados/baixo peso: 0,5 g/kg; intervalo habitual 4–6 h; osmolaridade sérica ≤320 mOsm/L.\nDiurese forçada (tóxicos): 25 g inicialmente.\nGlaucoma agudo (apoio): cerca de 1,5 g/kg em 30–60 min.\nEsquema atual da ficha, não consta do RCM consultado (confirmar): 0,25–1 g/kg IV em 15–30 min; repetir cada 6–8 h.",
  "rcm_secao": "4.2",
  "citacao": "\"Se administrará 1,5 – 2 g/kg de peso corporal de manitol, durante 30 – 60 minutos.\"",
  "classe": "A confirmar"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "Contraindicado em anúria; em IR usar dose de teste (0,2 g/kg) e vigiar diurese.",
  "proposto": "Oligúria marcada ou suspeita de IR: teste de perfusão com 0,2 g/kg em bólus (diurese ≥30–50 mL/h nas 2–3 h seguintes; repetir 1 vez); se persistir oligúria ou anúria, contraindicado.",
  "rcm_secao": "4.2 / 4.3",
  "citacao": "\"Si a pesar de ello, persiste la oliguria o la anuria estará contraindicado la administración posterior de manitol.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "0,25–1 g/kg IV.",
  "proposto": "<12 anos: necessidades não estabelecidas; fazer o mesmo teste de perfusão que nos adultos; considera-se adequada a dose de 0,25–2 g/kg.",
  "rcm_secao": "4.2",
  "citacao": "\"se considera adecuada una dosis entre 0,25 – 2 g/kg de peso corporal de manitol\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "prec",
  "atual": "Vigiar osmolalidade sérica (evitar >320 mOsm/kg) ou gap osmolar, sódio, função renal e balanço hídrico. Pode cristalizar a baixas temperaturas: usar filtro.",
  "proposto": "Monitorizar água, eletrólitos, equilíbrio ácido-base, osmolaridade sérica (evitar >320 mOsm/L), função renal e cardíaca e PA. Precaução na hipervolemia e IC compensada; corrigir a desidratação antes; suspender se surgir lesão renal; possível hipertensão intracraniana de rebound; não usar o mesmo sistema de perfusão que o de sangue (pseudoaglutinação); extravasamento da solução a 20 % pode causar necrose. Interfere no doseamento de fosfato inorgânico e etilenoglicol. Pode cristalizar a baixas temperaturas: usar filtro.",
  "rcm_secao": "4.2 / 4.4",
  "citacao": "\"No debe administrarse por medio de los mismos equipos de perfusión que se están utilizando ... para la administración de sangre\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "intx",
  "atual": "Aumenta excreção do lítio. Potencia nefrotoxicidade de aminoglicosídeos e ciclosporina.",
  "proposto": "Aumenta a excreção renal do lítio (monitorizar níveis). Ciclosporina: vacuolização renal em transplantados. Glicósidos cardíacos: monitorizar K⁺ (perdas aumentadas, sobretudo com diuréticos) e ajustar a dose. Diuréticos: ajustar a dose. Potencia a nefrotoxicidade de aminoglicosídeos (não consta do RCM; confirmar).",
  "rcm_secao": "4.5",
  "citacao": "\"Glucósidos cardíacos: el nivel de potasio en suero debe ser monitorizado\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Atravessa a placenta; sem dados em grávidas (estudos em animais sem efeitos adversos); usar com precaução e a dose mais baixa possível.",
  "rcm_secao": "4.6",
  "citacao": "\"Se deben administrar con precaución durante el embarazo y elegir la dosis más baja posible.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite; administrar com a devida precaução durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"Por lo tanto debe administrase con la debida precaución a mujeres durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "manitol",
  "ficheiro": "edicao/g03.json",
  "campo": "ea",
  "atual": "Sobrecarga de volume e edema pulmonar, desequilíbrios eletrolíticos (hipo/hipernatremia), desidratação; lesão renal aguda com doses elevadas; flebite.",
  "proposto": "A confirmar: a FT consultada não tem secção 4.8; rever a ficha no RCM português.",
  "rcm_secao": "4.8",
  "citacao": "sem citação (secção 4.8 inexistente nas FT de Osmofundina)",
  "classe": "A confirmar"
 },
 {
  "id": "captopril",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Captopril Cinfa 25 mg (AEMPS/CIMA, Espanha, nreg 62304), de 26-10-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. (Capoten não consta como comercializado no CIMA.)",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "captopril",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/62304/FT_62304.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "captopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial (incluindo urgência hipertensiva, via oral); insuficiência cardíaca; pós-enfarte; nefropatia diabética.",
  "proposto": "Hipertensão arterial; insuficiência cardíaca crónica com disfunção sistólica (com diurético e, se apropriado, digitálicos e β-bloqueantes); enfarte do miocárdio (curta duração, 4 semanas, nas primeiras 24 h em doentes estáveis; prevenção a longo prazo da IC sintomática na disfunção VE assintomática, FE <40 %); nefropatia diabética macroproteinúrica no diabetes tipo 1. Urgência hipertensiva por via oral (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"Nefropatía diabética tipo I: captopril está indicado en el tratamiento de la nefropatía diabética macroproteinúrica en pacientes con diabetes tipo I.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "captopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Antecedentes de angioedema; gravidez (2.º e 3.º trimestres); associação com aliscireno em diabéticos ou TFG <60; associação com sacubitril/valsartan (intervalo de 36 h).",
  "proposto": "Hipersensibilidade ao captopril ou a outro IECA; antecedentes de angioedema associado a IECA; angioedema hereditário ou idiopático; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (intervalo de 36 h; não consta desta FT, ver RCM dos IECA com a CI).",
  "rcm_secao": "4.3",
  "citacao": "\"Edema angioneurótico hereditario/idiopático.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "captopril",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: 12,5–25 mg 2–3×/dia; máx. 150 mg/dia.\nIC: iniciar 6,25–12,5 mg 2–3×/dia; alvo 50 mg 3×/dia.",
  "proposto": "HTA: iniciar 25–50 mg/dia em 2 tomas; aumentar com intervalos ≥2 semanas até 100–150 mg/dia (máx. 150 mg/dia). SRAA muito ativado (hipovolemia, HTA renovascular, descompensação cardíaca): iniciar 6,25–12,5 mg.\nIC: iniciar 6,25–12,5 mg 2–3×/dia; manutenção 75–150 mg/dia (máx. 150 mg/dia).\nEAM, curto prazo: 6,25 mg, 12,5 mg às 2 h, 25 mg às 12 h; depois 100 mg/dia em 2 tomas durante 4 semanas. Longo prazo (início dias 3–16): 6,25 mg, depois 12,5 mg 3×/dia durante 2 dias, 25 mg 3×/dia; 75–150 mg/dia.\nNefropatia diabética tipo 1: 75–100 mg/dia em várias tomas.",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis máxima diaria recomendada es de 150 mg.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "captopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr 30–59: iniciar 12,5 mg 2×/dia; <30: iniciar 6,25 mg/dia, máx. 75 mg/dia.",
  "proposto": "ClCr >40: iniciar 25–50 mg/dia, máx. 150 mg/dia; 21–40: iniciar 25 mg/dia, máx. 100 mg/dia; 10–20: iniciar 12,5 mg/dia, máx. 75 mg/dia; <10: iniciar 6,25 mg/dia, máx. 37,5 mg/dia.",
  "rcm_secao": "4.2",
  "citacao": "tabela: \"21-40 | 25 | 100\"; \"10-20 | 12,5 | 75\"; \"<10 | 6,25 | 37,5\"",
  "classe": "Erro clínico"
 },
 {
  "id": "captopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "0,3 mg/kg/dose 2–3×/dia (uso especializado).",
  "proposto": "Eficácia e segurança não completamente estabelecidas; só se outras medidas de controlo da PA falharem. Dose inicial 0,30 mg/kg (0,15 mg/kg em disfunção renal, prematuros, recém-nascidos e lactentes), geralmente 3×/dia; ajustar individualmente. Neonatos: risco de hipotensão prolongada, oligúria e convulsões.",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis inicial de captopril es de 0,30 mg/kg de peso.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "captopril",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Concentrações muito baixas no leite; não recomendado em lactentes prematuros nem nas primeiras semanas pós-parto; decidir entre interromper a amamentação ou o tratamento. Em lactentes mais velhos pode considerar-se se necessário para a mãe, com vigilância do lactente.",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda el uso de captopril en la lactancia de niños prematuros y en las primeras semanas después del parto\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "captopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ea",
  "atual": "Tosse seca, hipotensão, hipercaliemia, agravamento da função renal; angioedema; disgeusia, exantema; neutropenia (rara).",
  "proposto": "Frequentes: anorexia, alterações do sono, disgeusia, tonturas, cefaleia, parestesia, tosse seca irritativa, dispneia, náuseas, vómitos, dor abdominal, diarreia. Pouco frequentes: hipotensão, taquicardia, angina, rubor. Muito raros: neutropenia/agranulocitose (sobretudo com IR ou doença do colagénio), hipercaliemia, hipoglicemia (síndrome de autoimunidade à insulina). Angioedema.",
  "rcm_secao": "4.8",
  "citacao": "\"Muy raras: neutropenia/agranulocitosis\"; \"Muy raras: hiperkalemia, hipoglucemia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enalapril",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Renitec 20 mg (AEMPS/CIMA, Espanha, nreg 57773), de 19-01-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "enalapril",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/57773/FT_57773.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "enalapril",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; insuficiência cardíaca; disfunção ventricular esquerda assintomática.",
  "proposto": "Hipertensão arterial; insuficiência cardíaca sintomática; prevenção da insuficiência cardíaca sintomática na disfunção ventricular esquerda assintomática (FE ≤35 %).",
  "rcm_secao": "4.1",
  "citacao": "\"fracción de eyección ≤ 35 %\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enalapril",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Antecedentes de angioedema; gravidez (2.º e 3.º trimestres); associação com aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (intervalo de 36 h).",
  "proposto": "Hipersensibilidade ao enalapril ou a outro IECA; antecedentes de angioedema associado a IECA; angioedema hereditário ou idiopático; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (não iniciar antes de 36 h após a última dose).",
  "rcm_secao": "4.3",
  "citacao": "\"Angioedema hereditario o idiopático.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enalapril",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: iniciar 5 mg 1×/dia (2,5 mg se diurético ou hipovolemia); manutenção 10–20 mg/dia; máx. 40 mg/dia.\nIC: iniciar 2,5 mg 1–2×/dia; alvo 10–20 mg 2×/dia.",
  "proposto": "HTA: iniciar 5 mg 1×/dia (5 mg ou menos se SRAA muito ativado ou diurético em dose alta); manutenção habitual 20 mg/dia; máx. 40 mg/dia.\nIC/disfunção VE assintomática: iniciar 2,5 mg/dia; aumentar em 2–4 semanas até 20 mg/dia em 1–2 tomas (máx. 40 mg/dia em 2 tomas).",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis máxima es de 40 mg al día administrada en dos tomas.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enalapril",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr 30–80: iniciar 5–10 mg/dia; 10–29: iniciar 2,5 mg/dia; diálise: 2,5 mg nos dias de diálise.",
  "proposto": "ClCr 31–79: iniciar 5–10 mg/dia; 11–30: iniciar 2,5 mg/dia; <11: 2,5 mg nos dias de diálise (enalaprilato dialisável), ajustando à PA nos restantes dias.",
  "rcm_secao": "4.2",
  "citacao": "\"30<CrCl< 80 ml/min. 5 - 10 mg\"; \"10<CrCl ≤ 30 ml/min. 2,5 mg\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enalapril",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": ">20 kg: 2,5 mg/dia, até 20 mg (20–50 kg) ou 40 mg (>50 kg).",
  "proposto": "Hipertensão, comprimidos: 20 a <50 kg: iniciar 2,5 mg 1×/dia (máx. 20 mg/dia); ≥50 kg: iniciar 5 mg 1×/dia (máx. 40 mg/dia). Não recomendado em recém-nascidos nem com TFG <30 mL/min/1,73 m².",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis inicial recomendada es de 2,5 mg en pacientes de 20 a < 50 kg y de 5 mg en pacientes ≥ 50 kg.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enalapril",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Contraindicado no 2.º e 3.º trimestres; evitar no 1.º. Compatível com aleitamento.",
  "proposto": "Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º (salvo se o tratamento for essencial).",
  "rcm_secao": "4.3 / 4.6",
  "citacao": "\"No se recomienda utilizar inhibidores de la ECA durante el primer trimestre del embarazo\"",
  "classe": "Erro clínico"
 },
 {
  "id": "enalapril",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Concentrações muito baixas no leite; não recomendado em lactentes prematuros nem nas primeiras semanas pós-parto (risco hipotético CV e renal); em lactentes mais velhos pode considerar-se se necessário para a mãe, com vigilância do lactente.",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda el uso de Renitec durante la lactancia en lactantes prematuros y durante las primeras semanas después del parto\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lisinopril",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Zestril 20 mg (AEMPS/CIMA, Espanha, nreg 59127), de 31-08-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "lisinopril",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59127/FT_59127.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "lisinopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; insuficiência cardíaca; enfarte agudo do miocárdio (nas primeiras 24 h, com estabilidade hemodinâmica); nefropatia diabética.",
  "proposto": "Hipertensão arterial; insuficiência cardíaca sintomática; tratamento de curta duração (6 semanas) de doentes hemodinamicamente estáveis nas 24 h seguintes a um enfarte agudo do miocárdio; doença renal em hipertensos com diabetes tipo 2 e nefropatia incipiente.",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento a corto plazo (6 semanas) de pacientes hemodinámicamente estables en las 24 horas siguientes a un infarto agudo de miocardio.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lisinopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Antecedentes de angioedema; gravidez (2.º e 3.º trimestres); associação com aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (intervalo de 36 h).",
  "proposto": "Hipersensibilidade ao lisinopril ou a outro IECA; antecedentes de angioedema associado a IECA; angioedema hereditário ou idiopático; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (não iniciar antes de 36 h após a última dose).",
  "rcm_secao": "4.3",
  "citacao": "\"Angioedema hereditario o idiopático.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lisinopril",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: iniciar 10 mg 1×/dia; manutenção 20 mg; máx. 80 mg/dia.\nIC: iniciar 2,5 mg 1×/dia; alvo 20–35 mg/dia.\nEAM: 5 mg, 5 mg após 24 h, depois 10 mg/dia.",
  "proposto": "HTA: iniciar 10 mg 1×/dia (2,5–5 mg se SRAA muito ativado; 5 mg se o diurético não puder ser suspenso); manutenção 20 mg 1×/dia; dose máxima usada nos ensaios 80 mg/dia (o RCM refere também 40 mg/dia no ajuste renal: confirmar).\nIC: iniciar 2,5 mg 1×/dia; aumentar em incrementos ≤10 mg, com intervalos ≥2 semanas, até máx. 35 mg/dia.\nEAM (6 semanas): 5 mg, 5 mg às 24 h, 10 mg às 48 h e depois 10 mg/dia; PAS ≤120 mmHg: 2,5 mg; não iniciar se PAS <100 mmHg.\nNefropatia diabética tipo 2: 10 mg 1×/dia, até 20 mg se necessário (PA diastólica <90 mmHg).",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis máxima utilizada en los ensayos clínicos controlados a largo plazo fue de 80 mg/día.\"",
  "classe": "A confirmar"
 },
 {
  "id": "lisinopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "6–16 anos: 2,5 mg (20–50 kg) ou 5 mg (>50 kg) 1×/dia.",
  "proposto": "Hipertensão, 6–16 anos: iniciar 2,5 mg 1×/dia (20 a <50 kg) ou 5 mg 1×/dia (≥50 kg); máx. 20 mg/dia (20–<50 kg) ou 40 mg/dia (≥50 kg). Não recomendado <6 anos, com TFG <30 mL/min/1,73 m² nem noutras indicações que não a hipertensão.",
  "rcm_secao": "4.2",
  "citacao": "\"No se recomienda el uso de Zestril en niños menores de 6 años, ni en niños con insuficiencia renal grave\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lisinopril",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Contraindicado no 2.º e 3.º trimestres.",
  "proposto": "Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º.",
  "rcm_secao": "4.3 / 4.6",
  "citacao": "\"No se recomienda el uso de IECA durante el primer trimestre de embarazo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lisinopril",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem informação sobre o uso durante a amamentação: não recomendado; preferir alternativas com perfil de segurança melhor estabelecido, sobretudo em recém-nascidos e prematuros.",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda el uso de Zestril, siendo preferibles otros tratamientos con perfiles de seguridad mejor establecidos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "perindopril",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Perindopril TecniGen 4 mg (terc-butilamina) (AEMPS/CIMA, Espanha, nreg 72240), de 26-08-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. Esta FT cobre apenas o sal terc-butilamina (4 e 8 mg) e HTA/IC: o sal arginina e a doença coronária estável ficam por confirmar.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "perindopril",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/72240/FT_72240.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "perindopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; insuficiência cardíaca; doença coronária estável (redução de eventos).",
  "proposto": "Hipertensão arterial; insuficiência cardíaca sintomática; doença coronária estável (redução de eventos): não consta da FT consultada (sal terc-butilamina); confirmar no RCM do sal arginina.",
  "rcm_secao": "4.1",
  "citacao": "\"Insuficiencia cardiaca: Tratamiento de la insuficiencia cardiaca sintomática\" (FT sem doença coronária)",
  "classe": "A confirmar"
 },
 {
  "id": "perindopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Antecedentes de angioedema; gravidez (2.º e 3.º trimestres); aliscireno em diabéticos ou TFG <60; sacubitril/valsartan.",
  "proposto": "Hipersensibilidade ao perindopril ou a outro IECA; antecedentes de angioedema associado a IECA; angioedema hereditário ou idiopático; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60; sacubitril/valsartan (não iniciar antes de 36 h após a última dose; não consta da FT consultada).",
  "rcm_secao": "4.3",
  "citacao": "\"Angioedema hereditario o idiopático.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "perindopril",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA e doença coronária: 5 mg (arginina) 1×/dia, aumentar a 10 mg após 1 mês.\nIC: 2,5 mg 1×/dia, até 5 mg.\nIdosos: iniciar 2,5 mg.",
  "proposto": "HTA: iniciar 5 mg (arginina) = 4 mg (terc-butilamina) 1×/dia, de manhã antes do pequeno-almoço; 2,5 mg arginina = 2 mg terc-butilamina em SRAA muito ativado, diurético não suspenso e idosos; aumentar a 10 mg arginina = 8 mg terc-butilamina após 1 mês.\nIC: 2,5 mg arginina (2 mg terc-butilamina) de manhã; aumentar de 2 em 2 mg (terc-butilamina) com intervalos ≥2 semanas até 5 mg arginina (4 mg terc-butilamina).",
  "rcm_secao": "4.2",
  "citacao": "\"La posología inicial recomendada es de 4 mg, una vez al día, por la mañana.\"",
  "classe": "A confirmar"
 },
 {
  "id": "perindopril",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr 30–59: 2,5 mg/dia; 15–29: 2,5 mg em dias alternados; diálise: 2,5 mg no dia de diálise.",
  "proposto": "ClCr ≥60: dose habitual; 30–59: 2,5 mg arginina (2 mg terc-butilamina)/dia; 15–29: 2,5 mg arginina (2 mg terc-butilamina) em dias alternados; <15 (hemodiálise): 2,5 mg arginina (2 mg terc-butilamina) no dia da diálise, tomado após a diálise.",
  "rcm_secao": "4.2",
  "citacao": "\"30 < Cl CR < 60 | 2 mg al día\"; \"15 < Cl CR < 30 | 2 mg en días alternos\"; \"ClCR < 15 | 2 mg en el día de la diálisis\"",
  "classe": "Formato"
 },
 {
  "id": "perindopril",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Contraindicado no 2.º e 3.º trimestres.",
  "proposto": "Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º.",
  "rcm_secao": "4.6",
  "citacao": "\"No se recomienda el uso de los IECA durante el primer trimestre del embarazo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "perindopril",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem informação sobre o uso durante a amamentação: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros.",
  "rcm_secao": "4.6",
  "citacao": "\"No se recomienda el uso de perindopril durante la lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "candesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Atacand 8 mg (AEMPS/CIMA, Espanha, nreg 61893), de 26-02-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "candesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/61893/FT_61893.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "candesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; insuficiência cardíaca com FE reduzida (quando IECA não tolerado ou em associação).",
  "proposto": "Hipertensão arterial primária em adultos e hipertensão em crianças e adolescentes dos 6 aos <18 anos; insuficiência cardíaca em adultos com disfunção sistólica VE (FEVE ≤40 %) quando os IECA não são tolerados, ou como adjuvante do IECA na IC sintomática apesar de terapêutica ótima quando não toleram antagonistas dos mineralocorticoides.",
  "rcm_secao": "4.1",
  "citacao": "\"El tratamiento de la hipertensión en niños y adolescentes de 6 a <18 años.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "candesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Gravidez (2.º e 3.º trimestres); IH grave ou colestase; associação com aliscireno em diabéticos ou TFG <60.",
  "proposto": "Hipersensibilidade; 2.º e 3.º trimestres da gravidez; IH grave e/ou colestase; crianças <1 ano; aliscireno em diabéticos ou TFG <60.",
  "rcm_secao": "4.3",
  "citacao": "\"Niños menores de 1 año (ver sección 5.3).\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "candesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: 8 mg 1×/dia; até 32 mg 1×/dia.\nIC: iniciar 4 mg 1×/dia; duplicar cada 2 semanas até 32 mg.",
  "proposto": "HTA: iniciar e manter 8 mg 1×/dia (4 mg se risco de depleção de volume); aumentar a 16 mg e até 32 mg 1×/dia.\nIC: iniciar 4 mg 1×/dia; duplicar a intervalos ≥2 semanas até 32 mg 1×/dia ou à dose máxima tolerada; pode associar-se a IECA na IC sintomática se intolerância aos antagonistas dos mineralocorticoides (evitar IECA + poupador de K⁺ + candesartan).",
  "rcm_secao": "4.2",
  "citacao": "\"El aumento de dosis hasta 32 mg una vez al día (dosis máxima) o hasta la dosis máxima tolerada, debe realizarse doblando la dosis a intervalos de al menos 2 semanas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "candesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr <30: iniciar 4 mg; vigiar K⁺ e creatinina.",
  "proposto": "Qualquer grau de IR (incl. hemodiálise): na HTA iniciar 4 mg e ajustar à resposta; na IC não é necessário ajuste inicial. ClCr <15: experiência limitada.",
  "rcm_secao": "4.2",
  "citacao": "\"En pacientes que presentan una alteración de la función renal, incluidos pacientes sometidos a hemodiálisis, la dosis inicial es de 4 mg.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "candesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "6–18 anos: 4 mg (até 8 mg se <50 kg; 16 mg se ≥50 kg).",
  "proposto": "6 a <18 anos (HTA): iniciar 4 mg 1×/dia; <50 kg: até 8 mg; ≥50 kg: até 8 mg e depois 16 mg se necessário. Contraindicado <1 ano; 1 a <6 anos sem recomendação posológica; IC pediátrica: não estabelecido. Não estudado com TFG <30 mL/min/1,73 m².",
  "rcm_secao": "4.2",
  "citacao": "\"Para pacientes con un peso ≥ 50 kg: ... la dosis puede aumentarse a 8 mg una vez al día y luego a 16 mg\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "candesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Contraindicado no 2.º e 3.º trimestres.",
  "proposto": "Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º (usar alternativa em planeamento de gravidez, salvo essencial).",
  "rcm_secao": "4.6",
  "citacao": "\"No se recomienda ... A menos que se considere esencial continuar el tratamiento con ARA-II\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "candesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem informação sobre o uso durante a amamentação: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros.",
  "rcm_secao": "4.6",
  "citacao": "\"No se recomienda el uso de Atacand durante la lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "losartan",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Cozaar 50 mg (AEMPS/CIMA, Espanha, nreg 60913), de 13-03-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "losartan",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/60913/FT_60913.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "losartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; nefropatia diabética tipo 2 com proteinúria; insuficiência cardíaca (quando IECA não tolerado).",
  "proposto": "Hipertensão essencial em adultos e em crianças e adolescentes dos 6 aos 18 anos; doença renal em adultos hipertensos com diabetes tipo 2 e proteinúria ≥0,5 g/dia; IC crónica em adultos quando o IECA não é adequado (incompatibilidade, sobretudo tosse, ou contraindicação), FEVE ≤40 % e clinicamente estáveis (não trocar IECA em doentes estabilizados); redução do risco de AVC em hipertensos com hipertrofia ventricular esquerda no ECG.",
  "rcm_secao": "4.1",
  "citacao": "\"Reducción del riesgo de ictus en pacientes adultos hipertensos con hipertrofia ventricular izquierda confirmada mediante electrocardiograma\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "losartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Gravidez (2.º e 3.º trimestres); IH grave; associação com aliscireno em diabéticos ou TFG <60.",
  "proposto": "Hipersensibilidade; 2.º e 3.º trimestres da gravidez; IH grave; aliscireno em diabéticos ou TFG <60.",
  "rcm_secao": "4.3",
  "citacao": "\"Insuficiencia hepática grave.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "losartan",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: 50 mg 1×/dia; até 100 mg.\nIC: iniciar 12,5 mg 1×/dia; titular até 150 mg.",
  "proposto": "HTA: 50 mg 1×/dia (iniciar com 25 mg se depleção de volume; considerar 25 mg se >75 anos); até 100 mg 1×/dia.\nNefropatia diabética tipo 2 com proteinúria: 50 mg 1×/dia; aumentar a 100 mg ao fim de 1 mês.\nIC: iniciar 12,5 mg 1×/dia; aumentos semanais (25, 50, 100 mg) até máx. 150 mg/dia.\nRedução do risco de AVC (HVE): 50 mg 1×/dia; juntar hidroclorotiazida em dose baixa e/ou aumentar a 100 mg.",
  "rcm_secao": "4.2",
  "citacao": "\"hasta una dosis máxima de 150 mg al día\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "losartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Iniciar com dose mais baixa; evitar em IH grave.",
  "proposto": "IH com antecedentes: considerar dose mais baixa; IH grave: contraindicado (sem experiência clínica). Não recomendado em crianças com IH.",
  "rcm_secao": "4.2 / 4.3",
  "citacao": "\"losartán está contraindicado en pacientes con insuficiencia hepática grave\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "losartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "≥6 anos, 20–50 kg: 25 mg (máx. 50 mg); >50 kg: 50 mg (máx. 100 mg).",
  "proposto": "6–18 anos (comprimidos): >20 a <50 kg: 25 mg 1×/dia (excecionalmente até 50 mg); >50 kg: 50 mg 1×/dia (excecionalmente até 100 mg); doses >1,4 mg/kg ou >100 mg/dia não estudadas. Não recomendado <6 anos, com TFG <30 mL/min/1,73 m² ou com IH.",
  "rcm_secao": "4.2",
  "citacao": "\"No se recomienda el uso de losartán en niños menores de 6 años\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "losartan",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Contraindicado no 2.º e 3.º trimestres.",
  "proposto": "Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º.",
  "rcm_secao": "4.6",
  "citacao": "\"No se recomienda el uso de losartán durante el primer trimestre del embarazo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "losartan",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem informação sobre o uso durante a amamentação: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros.",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda el uso de losartán y se prefieren tratamientos alternativos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Diovan 160 mg (AEMPS/CIMA, Espanha, nreg 64473), de 12-05-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/64473/FT_64473.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; insuficiência cardíaca; pós-enfarte com disfunção ventricular.",
  "proposto": "Hipertensão arterial essencial em adultos e hipertensão em crianças e adolescentes dos 6 aos <18 anos; insuficiência cardíaca sintomática em adultos quando os IECA não são tolerados (ou como adjuvante do IECA em intolerantes a β-bloqueantes sem possibilidade de antagonistas dos mineralocorticoides); enfarte do miocárdio recente (12 h–10 dias), clinicamente estável, com IC sintomática ou disfunção sistólica VE assintomática.",
  "rcm_secao": "4.1",
  "citacao": "\"infarto de miocardio reciente (12 horas-10 días)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Gravidez (2.º e 3.º trimestres); IH grave, cirrose biliar, colestase; associação com aliscireno em diabéticos ou TFG <60.",
  "proposto": "Hipersensibilidade; IH grave, cirrose biliar e colestase; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60.",
  "rcm_secao": "4.3",
  "citacao": "\"Insuficiencia hepática grave, cirrosis biliar y colestasis.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: 80–160 mg 1×/dia; máx. 320 mg.\nIC: 40 mg 2×/dia, titular até 160 mg 2×/dia.\nPós-EAM: 20 mg 2×/dia, até 160 mg 2×/dia.",
  "proposto": "HTA: iniciar 80 mg 1×/dia; aumentar a 160 mg e até máx. 320 mg.\nIC: iniciar 40 mg 2×/dia; aumentar a intervalos ≥2 semanas até 160 mg 2×/dia (máx. 320 mg/dia em doses divididas).\nPós-EAM: iniciar 12 h–10 dias após o enfarte com 20 mg 2×/dia; titular até 160 mg 2×/dia (80 mg 2×/dia por volta das 2 semanas; dose máxima por volta dos 3 meses).",
  "rcm_secao": "4.2",
  "citacao": "\"Tras una dosis inicial de 20 mg dos veces al día, valsartán debe ajustarse a 40 mg, 80 mg y 160 mg dos veces al día\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr <30: precaução (dados limitados).",
  "proposto": "ClCr >10: sem ajuste de dose; <10 ou diálise: sem experiência de segurança, usar com precaução.",
  "rcm_secao": "4.2 / 4.4",
  "citacao": "\"No se necesita ningún ajuste de la dosis en pacientes adultos con un aclaramiento de creatinina > 10 ml/min\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "6–18 anos: 40 mg (<35 kg) ou 80 mg (≥35 kg) 1×/dia.",
  "proposto": "6 a <18 anos (HTA, comprimidos): iniciar 40 mg 1×/dia (<35 kg) ou 80 mg 1×/dia (≥35 kg); doses máximas estudadas: 18–<35 kg 80 mg; 35–<80 kg 160 mg; 80–160 kg 320 mg. Solução oral: exposição ~1,7× superior (preferida se não deglute comprimidos). Não recomendado com ClCr <30 mL/min, em diálise, nem em IC/pós-EAM <18 anos.",
  "rcm_secao": "4.2",
  "citacao": "\"Dosis máxima del comprimido estudiada en los ensayos clínicos\" (tabela: ≥18 kg a <35 kg 80 mg; ≥35 a <80 kg 160 mg; ≥80 a ≤160 kg 320 mg)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Contraindicado no 2.º e 3.º trimestres.",
  "proposto": "Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º.",
  "rcm_secao": "4.6",
  "citacao": "\"No se recomienda\" (1.º trimestre) e fetotoxicidade no 2.º e 3.º",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem informação sobre o uso durante a amamentação: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros.",
  "rcm_secao": "4.6",
  "citacao": "\"No se recomienda el uso de Diován durante la lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Aprovel (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/aprovel-epar-product-information_pt.pdf",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; nefropatia diabética tipo 2 com hipertensão.",
  "proposto": "Hipertensão arterial essencial em adultos; doença renal em adultos com hipertensão e diabetes tipo 2, no âmbito de um regime anti-hipertensor.",
  "rcm_secao": "4.1",
  "citacao": "\"É também indicado para o tratamento da doença renal em doentes adultos com hipertensão e diabetes mellitus tipo 2\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Gravidez (2.º e 3.º trimestres); associação com aliscireno em diabéticos ou TFG <60.",
  "proposto": "Hipersensibilidade; 2.º e 3.º trimestres da gravidez; aliscireno em diabéticos ou TFG <60.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidade à substância ativa ou a qualquer um dos excipientes\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "150 mg 1×/dia; até 300 mg (dose da nefropatia).",
  "proposto": "Iniciar e manter 150 mg 1×/dia, com ou sem alimentos (considerar 75 mg em hemodialisados e em >75 anos); se necessário 300 mg 1×/dia ou associar outro anti-hipertensor (ex.: hidroclorotiazida).\nDiabetes tipo 2 hipertensos: iniciar 150 mg e titular até 300 mg 1×/dia (dose de manutenção preferível para a doença renal).",
  "rcm_secao": "4.2",
  "citacao": "\"A dose inicial recomendada usual e a dose de manutenção são de 150 mg, uma vez ao dia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Sem ajuste em IH ligeira/moderada.",
  "proposto": "Ligeira a moderada: sem ajuste; sem experiência clínica em IH grave.",
  "rcm_secao": "4.2",
  "citacao": "\"Não há experiência clínica em doentes com insuficiência hepática grave.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Não recomendado.",
  "proposto": "Segurança e eficácia não estabelecidas em <18 anos; sem recomendação posológica.",
  "rcm_secao": "4.2",
  "citacao": "\"não pode ser feita qualquer recomendação posológica\"",
  "classe": "Formato"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ea",
  "atual": "Tonturas, hipercaliemia, fadiga, hipotensão ortostática.",
  "proposto": "Frequentes: tonturas, tontura/hipotensão ortostática, náuseas/vómitos, dor musculosquelética, fadiga. Hipercaliemia (muito frequente em diabéticos com doença renal), aumento da CK. Pouco frequentes: taquicardia, rubor, tosse, diarreia, disfunção sexual. Raros: angioedema intestinal. Frequência desconhecida: angioedema, hipersensibilidade, hepatite, insuficiência renal, trombocitopenia, hipoglicemia.",
  "rcm_secao": "4.8",
  "citacao": "\"Muito frequentes: a hipercaliemia* ocorreu mais frequentemente em doentes diabéticos tratados com irbesartan\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "intx",
  "atual": "Poupadores de K⁺; AINE; lítio.",
  "proposto": "Poupadores de K⁺, suplementos, substitutos de sal e heparina: hipercaliemia (não recomendado). Lítio: não recomendado (monitorizar níveis). AINE: ↓ efeito anti-hipertensor e risco de agravamento renal. Repaglinida: ↑ Cmax 1,8× e AUC 1,3× (pode requerer ajuste). IECA/aliscireno/outro ARA: duplo bloqueio não recomendado.",
  "rcm_secao": "4.5",
  "citacao": "\"o irbesartan aumentou a Cmax e a AUC da repaglinida ... em 1,8 vezes e 1,3 vezes\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Contraindicado no 2.º e 3.º trimestres.",
  "proposto": "Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º.",
  "rcm_secao": "4.3 / 4.6",
  "citacao": "\"A administração de ARAIIs não é recomendada durante o primeiro trimestre de gravidez\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "irbesartan",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem informação sobre o uso durante o aleitamento: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros.",
  "rcm_secao": "4.6",
  "citacao": "\"a terapêutica com Aprovel não está recomendada\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "olmesartan-medoxomilo",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Olmetec 20 mg (AEMPS/CIMA, Espanha, nreg 65496), de 10-06-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "olmesartan-medoxomilo",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/65496/FT_65496.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "olmesartan-medoxomilo",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial.",
  "proposto": "Hipertensão essencial em adultos e hipertensão em crianças e adolescentes dos 6 aos <18 anos.",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento de la hipertensión en niños y adolescentes de 6 a menos de 18 años de edad.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "olmesartan-medoxomilo",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Gravidez (2.º e 3.º trimestres); obstrução biliar; associação com aliscireno em diabéticos ou TFG <60.",
  "proposto": "Hipersensibilidade; 2.º e 3.º trimestres da gravidez; obstrução biliar; aliscireno em diabéticos ou TFG <60.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidad al principio activo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "olmesartan-medoxomilo",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "6–18 anos: 10 mg (20–35 kg, máx. 20 mg) ou 20 mg (≥35 kg, máx. 40 mg).",
  "proposto": "6 a <18 anos: iniciar 10 mg 1×/dia; se PA não controlada, 20 mg/dia; peso >35 kg: até 40 mg/dia; peso <35 kg: máx. 20 mg/dia. 1–5 anos: sem recomendação posológica; <1 ano: não usar.",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis inicial recomendada de olmesartán medoxomilo en niños de 6 a menos de 18 años de edad es de 10 mg\"",
  "classe": "Erro clínico"
 },
 {
  "id": "olmesartan-medoxomilo",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite humano (excretado no leite de rata): não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros.",
  "rcm_secao": "4.6",
  "citacao": "\"No se recomienda Olmetec durante la lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "olmesartan-medoxomilo",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Contraindicado no 2.º e 3.º trimestres.",
  "proposto": "Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º.",
  "rcm_secao": "4.3 / 4.6",
  "citacao": "\"Segundo y tercer trimestre de embarazo\" (contraindicado)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "telmisartan",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Micardis (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "telmisartan",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/micardis-epar-product-information_pt.pdf",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "telmisartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; prevenção cardiovascular em doentes de alto risco.",
  "proposto": "Hipertensão essencial no adulto; redução da morbilidade cardiovascular em adultos com doença aterotrombótica cardiovascular manifesta (história de doença coronária, AVC ou doença arterial periférica) ou diabetes tipo 2 com lesão de órgãos-alvo documentada.",
  "rcm_secao": "4.1",
  "citacao": "\"doença aterotrombótica cardiovascular manifesta (história de doença cardíaca coronária, AVC, ou doença arterial periférica)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "telmisartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Gravidez (2.º e 3.º trimestres); obstrução biliar; IH grave; associação com aliscireno em diabéticos ou TFG <60.",
  "proposto": "Hipersensibilidade; 2.º e 3.º trimestres da gravidez; perturbações obstrutivas biliares; compromisso hepático grave; aliscireno em diabéticos ou TFG <60.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipersensibilidade à substância ativa ou a qualquer um dos excipientes\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "telmisartan",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "40 mg 1×/dia (20–80 mg). Prevenção CV: 80 mg 1×/dia.",
  "proposto": "HTA: 40 mg 1×/dia (algumas doses de 20 mg; Micardis 20 mg não é comercializado); máx. 80 mg 1×/dia; efeito máximo em 4–8 semanas.\nPrevenção CV: 80 mg 1×/dia (doses <80 mg: eficácia desconhecida); vigiar a PA no início. Comprimidos inteiros, retirados do blister só na altura da toma.",
  "rcm_secao": "4.2",
  "citacao": "\"A dose recomendada é 80 mg uma vez ao dia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "telmisartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "Sem ajuste; precaução em diálise.",
  "proposto": "Ligeiro a moderado: sem ajuste; grave ou hemodiálise: experiência limitada, dose inicial 20 mg; não é removido por hemofiltração (não dialisável).",
  "rcm_secao": "4.2",
  "citacao": "\"Nestes doentes, é recomendada uma dose inicial mais baixa, de 20 mg\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "telmisartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Não recomendado.",
  "proposto": "Segurança e eficácia não estabelecidas em <18 anos; sem recomendação posológica.",
  "rcm_secao": "4.2",
  "citacao": "\"não pode ser feita qualquer recomendação posológica\"",
  "classe": "Formato"
 },
 {
  "id": "telmisartan",
  "ficheiro": "edicao/g03.json",
  "campo": "intx",
  "atual": "Digoxina (↑ níveis), poupadores de K⁺, AINE, lítio.",
  "proposto": "Digoxina: ↑ Cmax 49 % e vale 20 % (monitorizar níveis ao iniciar, ajustar e suspender). Poupadores de K⁺, suplementos e substitutos de sal: não recomendado. Lítio: monitorizar níveis. AINE: ↓ efeito anti-hipertensor e risco renal. Diuréticos em dose alta prévia: hipotensão. Corticosteroides sistémicos: ↓ efeito. Ramipril: ↑ Cmax/AUC até 2,5×. Duplo bloqueio do SRAA não recomendado.",
  "rcm_secao": "4.5",
  "citacao": "\"aumentos médios no pico de concentração plasmática (49%) e na concentração mínima (20%) de digoxina\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "telmisartan",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Contraindicado no 2.º e 3.º trimestres.",
  "proposto": "Contraindicado no 2.º e 3.º trimestres; não recomendado no 1.º (toxicidade reprodutiva em animais).",
  "rcm_secao": "4.6",
  "citacao": "\"não é recomendada durante o primeiro trimestre de gravidez\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "telmisartan",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem informação sobre o uso durante o aleitamento: não recomendado; preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros.",
  "rcm_secao": "4.6",
  "citacao": "\"a terapêutica com Micardis não está recomendada\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Entresto (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/entresto-epar-product-information_pt.pdf",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Insuficiência cardíaca crónica sintomática com fração de ejeção reduzida.",
  "proposto": "Insuficiência cardíaca crónica sintomática com fração de ejeção reduzida em adultos; insuficiência cardíaca crónica sintomática com disfunção sistólica ventricular esquerda em crianças e adolescentes com ≥1 ano.",
  "rcm_secao": "4.1",
  "citacao": "\"em crianças e adolescentes, com um ano de idade e mais velhos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Associação com IECA (suspender IECA ≥36 h antes); antecedentes de angioedema; IH grave, cirrose biliar ou colestase; gravidez (2.º e 3.º trimestres); associação com aliscireno em diabéticos ou TFG <60.",
  "proposto": "Hipersensibilidade; uso concomitante de IECA (e até 36 h após suspender o IECA); antecedentes de angioedema associado a IECA ou ARA; angioedema hereditário ou idiopático; aliscireno em diabéticos ou TFGe <60; IH grave, cirrose biliar ou colestase; 2.º e 3.º trimestres da gravidez.",
  "rcm_secao": "4.3",
  "citacao": "\"Angioedema hereditário ou idiopático (ver secção 4.4).\"",
  "classe": "Erro clínico"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "prec",
  "atual": "Não associar a outro ARA. Iniciar com PA sistólica ≥100 mmHg. Vigiar K⁺ e creatinina. O BNP sobe com o sacubitril (usar NT-proBNP).",
  "proposto": "Não associar a outro ARA nem a IECA; PAS ≥100 mmHg e K⁺ ≤5,4 mmol/L para iniciar; vigiar PA, K⁺ e função renal; hipotensão sintomática (sobretudo ≥65 anos, doença renal, PAS <112); corrigir depleção de volume; angioedema: suspender e não reintroduzir (maior incidência em raça negra); doença renal terminal: não recomendado. O BNP sobe com o sacubitril (usar NT-proBNP) (não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.4",
  "citacao": "\"O tratamento não deve ser iniciado se o nível de potássio sérico for >5,4 mmol/l em doentes adultos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Iniciar 49/51 mg 2×/dia (24/26 mg 2×/dia se PAS 100–110, sem IECA/ARA prévio ou com dose baixa, TFG <30 ou IH moderada); duplicar cada 2–4 semanas até 97/103 mg 2×/dia.",
  "proposto": "Iniciar 49/51 mg 2×/dia; duplicar a cada 2–4 semanas até 97/103 mg 2×/dia, conforme tolerado.\nIniciar 24/26 mg 2×/dia (duplicar a cada 3–4 semanas) se sem IECA/ARA ou com doses baixas, PAS 100–110 mmHg, TFGe <60 ou IH moderada.\nNão iniciar se K⁺ >5,4 mmol/L ou PAS <100 mmHg, nem até 36 h após o último IECA. Dose esquecida: tomar a seguinte à hora habitual.",
  "rcm_secao": "4.2",
  "citacao": "\"A dose inicial recomendada de Entresto é um comprimido de 49 mg/51 mg duas vezes por dia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "TFG 30–60: considerar iniciar 24/26 mg 2×/dia; <30: iniciar 24/26 mg 2×/dia com precaução; doença renal terminal: não recomendado.",
  "proposto": "TFG 60–90: sem ajuste; 30–59: considerar metade da dose inicial (24/26 mg 2×/dia); <30: precaução, metade da dose inicial (experiência muito limitada); doença renal terminal: não recomendado.",
  "rcm_secao": "4.2",
  "citacao": "\"Deve ser considerada metade da dose inicial para doentes com compromisso renal moderado (TFGe 30-60 ml/min/1,73m2).\"",
  "classe": "Formato"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Child-Pugh B: iniciar 24/26 mg 2×/dia; C: contraindicado.",
  "proposto": "Child-Pugh A: sem ajuste; B ou AST/ALT >2× LSN: precaução, metade da dose inicial; C, cirrose biliar e colestase: contraindicado.",
  "rcm_secao": "4.2",
  "citacao": "\"Entresto deve ser utilizado com precaução nestes doentes e recomenda-se metade da dose inicial\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "≥1 ano com disfunção sistólica: dose por peso (uso especializado).",
  "proposto": "≥1 ano: comprimidos só se ≥40 kg; <40 kg: granulado. Dose inicial/alvo 2×/dia: <40 kg: 1,6 mg/kg (alvo 3,1 mg/kg); 40–<50 kg: 24/26 mg (alvo 72/78 mg); ≥50 kg: 49/51 mg (alvo 97/103 mg); aumentar a cada 2–4 semanas. Metade da dose inicial se sem IECA/ARA ou doses baixas, TFGe <60 ou IH moderada. Não iniciar com K⁺ >5,3 mmol/L ou PAS <5.º percentil. <1 ano: não estabelecido.",
  "rcm_secao": "4.2",
  "citacao": "\"Os comprimidos revestidos por película de Entresto não são adequados para crianças que pesem menos de 40 kg.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "ea",
  "atual": "Hipotensão (frequente), hipercaliemia, agravamento da função renal, tonturas, tosse; angioedema.",
  "proposto": "Muito frequentes: hipotensão (17,6 %), hipercaliemia (11,6 %), compromisso renal (10,1 %). Frequentes: tonturas, cefaleias, síncope, hipotensão ortostática, tosse, diarreia, náuseas, gastrite, anemia, hipocaliemia, hipoglicemia, fadiga, astenia, insuficiência renal. Pouco frequentes: angioedema (0,5 %; 2,4 % em raça negra), hipersensibilidade. Raros: alucinações.",
  "rcm_secao": "4.8",
  "citacao": "\"hipotensão (17,6%), hipercaliemia (11,6%) e compromisso renal (10,1%)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "intx",
  "atual": "IECA: angioedema. Poupadores de K⁺ e suplementos: hipercaliemia. AINE; lítio. Estatinas: ↑ ligeiro dos níveis (OATP1B1).",
  "proposto": "IECA: contraindicado (36 h). ARA/aliscireno: não associar. Poupadores de K⁺, antagonistas mineralocorticoides, suplementos e heparina: monitorizar K⁺ e creatinina. AINE: risco renal. Lítio: não recomendado. Estatinas (OATP1B1/1B3): precaução (Cmax da atorvastatina até 2×). Sildenafil/IPDE5: ↓ adicional da PA. Furosemida: ↓ Cmax 50 %. Rifampicina, ciclosporina, tenofovir/cidofovir, ritonavir: ↑ exposição. Metformina: ↓ Cmax e AUC 23 %.",
  "rcm_secao": "4.5",
  "citacao": "\"recomenda-se precaução quando for iniciado sildenafil ou outro inibidor da PDE5\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Contraindicado no 2.º e 3.º trimestres.",
  "proposto": "Não recomendado no 1.º trimestre; contraindicado no 2.º e 3.º. Sem dados em grávidas (toxicidade reprodutiva em animais).",
  "rcm_secao": "4.6",
  "citacao": "\"não é recomendada durante o primeiro trimestre de gravidez e é contraindicada durante o segundo e terceiro trimestres\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sacubitril-valsartan",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sacubitril e o metabolito LBQ657 excretados no leite em quantidades muito baixas (valsartan abaixo do limite de deteção); sem informação suficiente: amamentação não recomendada.",
  "rcm_secao": "4.6",
  "citacao": "\"Entresto não é recomendado em mulheres que estão a amamentar.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lercanidipina",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Zanidip 10 mg (AEMPS/CIMA, Espanha, nreg 61653), de 16-12-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "lercanidipina",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/61653/FT_61653.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "lercanidipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial ligeira a moderada.",
  "proposto": "Hipertensão essencial ligeira a moderada em adultos.",
  "rcm_secao": "4.1",
  "citacao": "\"Zanidip está indicado en adultos para el tratamiento de la hipertensión esencial leve o moderada.\"",
  "classe": "Formato"
 },
 {
  "id": "lercanidipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Estenose aórtica grave; angina instável ou EAM recente (<1 mês); insuficiência cardíaca descompensada; IR ou IH graves; inibidores potentes do CYP3A4; ciclosporina; sumo de toranja.",
  "proposto": "Hipersensibilidade; obstrução da via de saída do ventrículo esquerdo; IC congestiva não tratada; angina instável ou EAM no último mês; IH grave; IR grave (TFG <30 mL/min), incluindo diálise; inibidores potentes do CYP3A4, ciclosporina e sumo de toranja.",
  "rcm_secao": "4.3",
  "citacao": "\"Insuficiencia renal grave (filtración glomerular < 30 ml/min), incluidos pacientes sometidos a diálisis\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lercanidipina",
  "ficheiro": "edicao/g03.json",
  "campo": "prec",
  "atual": "Tomar ≥15 min antes da refeição.",
  "proposto": "Tomar de preferência de manhã, ≥15 min antes da refeição, sem sumo de toranja; evitar álcool. Precaução na doença do nó sinusal sem pacemaker, disfunção VE e doença coronária isquémica (angina pode agravar-se); diálise peritoneal: possível turvação do efluente (triglicéridos), sem confundir com peritonite; indutores do CYP3A4 reduzem o efeito.",
  "rcm_secao": "4.2 / 4.4",
  "citacao": "\"Lercanidipino se ha asociado al desarrollo de efluyente peritoneal turbio en pacientes sometidos a diálisis peritoneal.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lercanidipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr 30–59: precaução; <30: contraindicada.",
  "proposto": "ClCr 30–89: precaução ao iniciar e ao aumentar para 20 mg; <30 (incluindo diálise): contraindicada.",
  "rcm_secao": "4.2 / 4.3",
  "citacao": "\"se debe tener precaución al aumentar la dosis a 20 mg al día\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lercanidipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Ligeira/moderada: precaução; grave: contraindicada.",
  "proposto": "Ligeira a moderada: precaução ao iniciar e ao aumentar para 20 mg (o efeito anti-hipertensor pode aumentar; considerar ajuste); grave: contraindicada.",
  "rcm_secao": "4.2",
  "citacao": "\"El efecto antihipertensivo puede incrementarse en pacientes con insuficiencia hepática\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "lercanidipina",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretada no leite; não pode excluir-se risco para o lactente: não deve ser utilizada durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"ZANIDIP no debe utilizarse durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nifedipina",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Adalat Oros 30 mg (AEMPS/CIMA, Espanha, nreg 59538), de 21-12-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. Atenção: a ficha refere Adalat CR (libertação controlada), a FT é de Adalat Oros (libertação prolongada, OROS): produtos distintos, pelo que as alterações dependentes da formulação ficam como 'A confirmar'.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "nifedipina",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59538/FT_59538.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "nifedipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; angina estável; fenómeno de Raynaud (off-label); tocólise (off-label).",
  "proposto": "Hipertensão arterial; angina de peito crónica estável; síndrome de Raynaud; tocólise (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento del síndrome de Raynaud.\" (indicação de RCM, não off-label)",
  "classe": "A confirmar"
 },
 {
  "id": "nifedipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Choque cardiogénico; estenose aórtica grave; angina instável ou EAM no 1.º mês; associação com rifampicina. Não usar cápsulas de libertação imediata na crise hipertensiva (hipotensão e isquemia).",
  "proposto": "Hipersensibilidade à nifedipina; choque cardiovascular; bolsa de Kock (ileostomia após proctocolectomia); associação com rifampicina. Estenose aórtica grave, angina instável e EAM no 1.º mês: não são contraindicações no RCM consultado (precaução na estenose aórtica severa), confirmar o texto do Adalat CR. Não usar cápsulas de libertação imediata na crise hipertensiva (hipotensão e isquemia) (não consta do RCM; confirmar).",
  "rcm_secao": "4.3 / 4.4",
  "citacao": "\"No se utilizará en pacientes con bolsa de Kock (ileostomía después de proctocolectomía).\"",
  "classe": "A confirmar"
 },
 {
  "id": "nifedipina",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "LP: 30–60 mg 1×/dia; máx. 90–120 mg/dia.",
  "proposto": "Angina estável e HTA: iniciar 30 mg 1×/dia (toma única); aumentar de 30 em 30 mg, se necessário, até máx. 120 mg/dia.\nSíndrome de Raynaud: iniciar 30 mg/dia; máx. 60 mg/dia.\nSuspender reduzindo gradualmente a dose.",
  "rcm_secao": "4.2",
  "citacao": "\"aumentándose la dosis, en caso necesario, de 30 en 30 mg, hasta un máximo de 120 mg al día\"",
  "classe": "A confirmar"
 },
 {
  "id": "nifedipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Reduzir dose em IH; vigiar.",
  "proposto": "IH ligeira, moderada ou grave: seguimento cuidadoso; pode ser necessária redução da dose (farmacocinética não estudada na IH grave: usar com precaução).",
  "rcm_secao": "4.2 / 4.4",
  "citacao": "\"puede ser necesaria una reducción de la dosis\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nifedipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Segurança e eficácia não estabelecidas em <18 anos.",
  "rcm_secao": "4.2",
  "citacao": "\"No se ha establecido la seguridad ni la eficacia de nifedipino en niños y adolescentes menores de 18 años de edad.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nifedipina",
  "ficheiro": "edicao/g03.json",
  "campo": "prec",
  "atual": "Formulações de libertação controlada não devem ser partidas. Em doentes com estenose GI, risco de obstrução (comprimido inerte nas fezes).",
  "proposto": "Comprimidos de libertação prolongada engolidos inteiros, sem partir; risco de obstrução em estenose GI (bezoar, comprimido inerte nas fezes); falsos positivos em exames de bário. Cautela em hipotensão grave (PAS <90), IC manifesta, estenose aórtica severa, hemodiálise/hipertensão maligna, hipovolemia e função ventricular deprimida (β-bloqueantes, digoxina). Monitorizar PA com sulfato de magnésio IV. Evitar sumo de toranja.",
  "rcm_secao": "4.2 / 4.4",
  "citacao": "\"Debe administrarse con precaución en los pacientes con hipotensión marcada ... insuficiencia cardiaca manifiesta y estenosis aortica severa.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nifedipina",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Usada como anti-hipertensor e tocolítico na gravidez (prática corrente fora do RCM).",
  "proposto": "Não usar na gravidez salvo necessidade clínica; reservar para hipertensão grave sem resposta ao tratamento standard (efeitos teratogénicos, embriotóxicos e fetotóxicos em animais; aumento descrito de asfixia perinatal, cesariana, prematuridade e RCIU). Edema agudo do pulmão descrito como tocolítico (sobretudo gémeos, via IV, β2-agonistas). Uso como tocolítico: prática corrente fora do RCM (não consta do RCM; confirmar).",
  "rcm_secao": "4.4 / 4.6",
  "citacao": "\"No se debe utilizar nifedipino durante el embarazo a no ser que las condiciones clínicas de la mujer requieran el tratamiento con nifedipino.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nifedipina",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretada no leite em concentração próxima da sérica; não recomendado na amamentação (nas formulações de libertação imediata propõe-se adiar a amamentação 3–4 h após a toma).",
  "rcm_secao": "4.4 / 4.6",
  "citacao": "\"Nifedipino no está recomendado durante la lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nimodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Nimodipino Stadafarma 30 mg comprimidos (AEMPS/CIMA, Espanha, nreg 84780), de 01-10-2024, e Nimodipino Altan 0,2 mg/mL solução para perfusão (nreg 67042), de 19-06-2025, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "nimodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/84780/FT_84780.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "nimodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Associação com rifampicina ou antiepiléticos indutores (fenobarbital, fenitoína, carbamazepina) na forma oral.",
  "proposto": "Via oral: hipersensibilidade; associação com rifampicina ou antiepiléticos indutores (fenobarbital, fenitoína, carbamazepina); IH grave; edema cerebral generalizado; hipertensão intracraniana grave. Perfusão IV: hipersensibilidade (a FT IV não lista as restantes).",
  "rcm_secao": "4.3",
  "citacao": "\"Edema cerebral generalizado. Hipertensión intracraneal severa.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "nimodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Oral: 60 mg cada 4 h durante 21 dias (iniciar até 4 dias após a HSA).\nIV: 1 mg/h nas primeiras 2 h (0,5 mg/h se <70 kg ou PA instável), depois 2 mg/h.",
  "proposto": "Oral: 60 mg (2 comprimidos de 30 mg) cada 4 h (6×60 mg/dia), engolidos sem mastigar fora das refeições, sem sumo de toranja; duração total máx. cerca de 3 semanas (RCM consultado: 7 dias após 5–14 dias de perfusão IV). O esquema oral de 21 dias desde o início (até 4 dias após a HSA) não consta da FT oral consultada; confirmar.\nIV (cateter central, co-infusão ~1:4, tubagem de polietileno, não PVC): 1 mg/h nas primeiras 2 h (0,5 mg/h se <70 kg ou PA instável), depois 2 mg/h; iniciar ≤4 dias após a HSA e manter 5–14 dias.",
  "rcm_secao": "4.2",
  "citacao": "\"La posología recomendada es de 2 comprimidos de nimodipino, 6 veces al día\"; IV: \"al cabo de 2 horas se aumenta la dosis a 2 mg/h\"",
  "classe": "A confirmar"
 },
 {
  "id": "nimodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "Precaução; vigiar.",
  "proposto": "ClCr <20: precaução; avaliar a necessidade do tratamento e vigiar a função renal.",
  "rcm_secao": "4.2 / 4.4",
  "citacao": "\"Insuficiencia renal grave (aclaramiento de creatinina <20 ml/min): Deberá administrarse con precaución\"",
  "classe": "Formato"
 },
 {
  "id": "nimodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Cirrose: reduzir dose (ex.: 30 mg cada 4 h) e vigiar PA.",
  "proposto": "IH ligeira a moderada: precaução; cirrose e IH grave aumentam a biodisponibilidade: ajustar a dose à PA ou suspender (ex.: 30 mg cada 4 h, não consta do RCM; confirmar); IH grave: contraindicada na via oral.",
  "rcm_secao": "4.2 / 4.3",
  "citacao": "\"Las alteraciones graves de la función hepática, en concreto la cirrosis, pueden aumentar la biodisponibilidad del nimodipino\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nimodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Não estabelecida.",
  "proposto": "Via oral: não recomendado <18 anos (experiência insuficiente); IV: segurança e eficácia não estabelecidas <18 anos.",
  "rcm_secao": "4.2 / 4.4",
  "citacao": "\"No se recomienda el uso de nimodipino en niños y adolescentes menores de 18 años\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nimodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Usar só se necessária.",
  "proposto": "Oral: não indicado na gravidez (sem dados clínicos; estudos em animais não excluem efeitos no desenvolvimento embrionário). IV: ponderar risco/benefício conforme a gravidade.",
  "rcm_secao": "4.6",
  "citacao": "\"Nimodipino no está indicado durante el embarazo.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nimodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado no leite materno em concentrações da ordem das plasmáticas: aconselha-se suspender a amamentação durante o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "\"se aconseja la supresión de la lactancia durante el tratamiento\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "felodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Plendil 5 mg (AEMPS/CIMA, Espanha, nreg 59269), de 23-06-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "felodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59269/FT_59269.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "felodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Angina instável, EAM recente, IC descompensada, estenose aórtica grave, choque cardiogénico; gravidez.",
  "proposto": "Hipersensibilidade; gravidez; IC não compensada; enfarte agudo do miocárdio; angina instável; obstrução valvular hemodinamicamente significativa; obstrução dinâmica do fluxo cardíaco; choque cardiogénico (não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Obstrucción de las válvulas cardíacas hemodinámicamente significativa\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "felodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "5 mg 1×/dia (2,5 mg em idosos); 2,5–10 mg/dia.",
  "proposto": "HTA: iniciar 5 mg 1×/dia de manhã (2,5 mg ou 10 mg conforme resposta); manutenção habitual 5 mg.\nAngina: iniciar 5 mg 1×/dia; aumentar a 10 mg se necessário.\nIdosos: considerar iniciar com a dose mais baixa disponível (2,5 mg). Comprimidos inteiros, em jejum ou após refeição ligeira pouco gorda.",
  "rcm_secao": "4.2",
  "citacao": "\"El tratamiento se puede iniciar con 5 mg una vez al día.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "felodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Iniciar 2,5 mg.",
  "proposto": "Concentrações plasmáticas aumentadas: podem responder a doses mais baixas (iniciar 2,5 mg).",
  "rcm_secao": "4.2",
  "citacao": "\"podrían responder a dosis más bajas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "felodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Não recomendada.",
  "proposto": "Experiência limitada em ensaios clínicos em hipertensos pediátricos; sem recomendação posológica no RCM consultado.",
  "rcm_secao": "4.2",
  "citacao": "\"Existe una experiencia limitada en ensayos clínicos sobre el uso de felodipino en pacientes pediátricos hipertensos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "felodipina",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Felodipina detetada no leite materno; dados insuficientes: tratamento não recomendado durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda el tratamiento durante la lactancia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atenolol",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Tenormin 50 mg (AEMPS/CIMA, Espanha, nreg 56967), de 25-03-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "atenolol",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/56967/FT_56967.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "atenolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Bradicardia sintomática; bloqueio AV de 2.º/3.º grau; doença do nó sinusal; choque cardiogénico; IC descompensada; doença arterial periférica grave; acidose metabólica; feocromocitoma não tratado.",
  "proposto": "Hipersensibilidade; bradicardia; choque cardiogénico; hipotensão; acidose metabólica; perturbações graves da circulação arterial periférica; bloqueio AV de 2.º ou 3.º grau; síndrome do nó sinusal (seno enfermo); feocromocitoma não tratado; insuficiência cardíaca não controlada.",
  "rcm_secao": "4.3",
  "citacao": "\"bradicardia ... shock cardiogénico ... hipotensión\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atenolol",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: 50–100 mg 1×/dia. Angina: 100 mg/dia em 1–2 tomas.",
  "proposto": "HTA: 50–100 mg 1×/dia.\nAngina: 100 mg 1×/dia ou 50 mg 2×/dia (doses superiores raramente aumentam a eficácia).\nArritmias (após controlo IV): manutenção 50–100 mg/dia em toma única.\nEAM precoce (≤12 h): 5–10 mg IV lentos (1 mg/min), 50 mg oral 15 min depois, 50 mg às 12 h e depois 100 mg 1×/dia; tardio: 100 mg/dia.\nIdosos: considerar reduzir a dose, sobretudo com IR.",
  "rcm_secao": "4.2",
  "citacao": "\"La mayoría de los pacientes responde a una dosis oral única diaria de 50-100 mg.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atenolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr 15–35: máx. 50 mg/dia; <15: máx. 25 mg/dia ou 50 mg em dias alternados; hemodiálise: 25–50 mg após diálise.",
  "proposto": "ClCr >35: sem acumulação significativa; 15–35: 50 mg/dia; <15: 25 mg/dia ou 50 mg em dias alternados; hemodiálise: 50 mg após cada diálise, em meio hospitalar (risco de descida brusca da PA).",
  "rcm_secao": "4.2",
  "citacao": "\"Los pacientes sometidos a hemodiálisis recibirán 50 mg de Tenormin por vía oral después de cada diálisis.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atenolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "0,5–1 mg/kg/dia (uso especializado).",
  "proposto": "Sem experiência em crianças: uso não recomendado. 0,5–1 mg/kg/dia usado em contexto especializado (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"No se dispone de experiencia con este tipo de pacientes y, por tanto, no se recomienda su empleo.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atenolol",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Associado a restrição do crescimento fetal; preferir labetalol.",
  "proposto": "Atravessa a placenta; sem estudos no 1.º trimestre (dano fetal não excluível); associado a restrição do crescimento fetal em HTA leve a moderada; usar só se o benefício justificar o risco, sobretudo no 1.º e 2.º trimestres. Preferir labetalol (não consta do RCM; confirmar).",
  "rcm_secao": "4.6",
  "citacao": "\"se ha asociado con retraso en el crecimiento intrauterino\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atenolol",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado no leite materno; risco de hipoglicemia e bradicardia no lactente: precaução.",
  "rcm_secao": "4.6",
  "citacao": "\"Tenormin se excreta en la leche materna.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoprolol",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Lopresor 100 mg (tartarato, oral; AEMPS/CIMA, Espanha, nreg 54503), de 27-11-2026, e Beloken 1 mg/ml (injetável; nreg 56989), de 27-11-2026, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. A forma de succinato (libertação prolongada) e a IC com FE reduzida não foram cobertas.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "metoprolol",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/54503/FT_54503.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "metoprolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; angina de peito; arritmias (controlo da frequência); pós-enfarte; insuficiência cardíaca com FE reduzida (succinato); profilaxia da enxaqueca.",
  "proposto": "Hipertensão arterial; angina de peito (profilaxia prolongada); arritmias cardíacas (sobretudo taquicardias supraventriculares); hipertiroidismo (adjuvante); profilaxia da enxaqueca; enfarte do miocárdio confirmado ou suspeito (via IV e seguimento oral); insuficiência cardíaca com FE reduzida (succinato) (não consta das FT consultadas; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"Hipertiroidismo: como medicación adicional.\"; Beloken: \"Infarto de miocardio confirmado o sospechado.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoprolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Bradicardia sintomática; bloqueio AV de 2.º/3.º grau; doença do nó sinusal; choque cardiogénico; IC descompensada; doença arterial periférica grave.",
  "proposto": "Hipersensibilidade; bloqueio AV de 2.º ou 3.º grau; IC descompensada; bradicardia sinusal clinicamente relevante (<45–50 bpm); doença do nó sinusal; perturbações graves da circulação arterial periférica; choque cardiogénico; feocromocitoma não tratado; hipotensão; asma brônquica grave e antecedentes de broncospasmo grave; no enfarte: FC <45–50 bpm, intervalo PR >0,24 s, PAS <100 mmHg e/ou IC grave.",
  "rcm_secao": "4.3",
  "citacao": "\"Asma bronquial grave y antecedentes de broncoespasmo grave\"; \"Hipotensión\"",
  "classe": "Erro clínico"
 },
 {
  "id": "metoprolol",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: 100–200 mg/dia.\nIC (succinato): iniciar 11,875–23,75 mg 1×/dia; duplicar cada 2 semanas até 190 mg.\nTaquiarritmia IV: 2,5–5 mg em 2 min, repetir até 15 mg.",
  "proposto": "HTA: 100–200 mg/dia de manhã ou em 2 tomas (até 400 mg).\nAngina: 100–200 mg/dia em 2 tomas (até 400 mg).\nArritmias: 100–150 mg/dia em 2–3 tomas (até 300 mg).\nHipertiroidismo: 150–200 mg/dia (até 400 mg) em 3–4 tomas.\nEnxaqueca: 100 mg de manhã; se necessário 200 mg/dia em 2 tomas.\nTaquiarritmia IV: até 5 mg a 1–2 mg/min, repetir a cada 5 min; dose total habitual 10–15 mg.\nEAM IV (UCI): 3 bólus de 5 mg com intervalos de 2 min, seguidos de 50 mg oral 4×/dia durante 48 h; manutenção 100 mg 2×/dia.\nIC (succinato): iniciar 11,875–23,75 mg 1×/dia; duplicar cada 2 semanas até 190 mg (não consta das FT consultadas; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"Hipertensión: la dosis diaria por vía oral es de 100 a 200 mg por la mañana o distribuidos en dos tomas\"; IV: \"Inicialmente, hasta 5 mg inyectados por vía intravenosa a una velocidad de 1-2 mg por minuto.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoprolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Reduzir dose em IH grave.",
  "proposto": "Oral: iniciar com dose baixa e aumentar gradualmente conforme a resposta (níveis aumentados). IV: habitualmente sem ajuste na cirrose; considerar reduzir a dose só com sinais de IH grave (ex.: shunt hepático).",
  "rcm_secao": "4.2",
  "citacao": "\"En pacientes con insuficiencia hepática puede incrementarse los niveles sanguíneos de Lopresor.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoprolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Segurança e eficácia não estabelecidas; sem estudos em crianças (experiência limitada).",
  "rcm_secao": "4.2",
  "citacao": "\"No se han llevado a cabo estudios en niños.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoprolol",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Pode ser usado; vigiar crescimento fetal e bradicardia/hipoglicemia neonatais.",
  "proposto": "Dados limitados: sem malformações atribuíveis ao metoprolol, mas os β-bloqueantes podem reduzir a perfusão placentária (RCIU, morte intrauterina, aborto, parto prematuro) e causar bradicardia fetal/neonatal. Não administrar na gravidez salvo se imprescindível (RCM do injetável); vigiar bradicardia/hipoglicemia neonatais.",
  "rcm_secao": "4.6",
  "citacao": "\"Metoprolol no debe ser administrado durante el embarazo y la lactancia, a menos que su utilización se considere imprescindible.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metoprolol",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado em pequenas quantidades no leite (<1 mg/dia para 1 L de leite); vigiar sinais de bloqueio β no lactente.",
  "rcm_secao": "4.6",
  "citacao": "\"un lactante que consuma un litro de leche al día recibirá una dosis de menos de 1 mg de metoprolol\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nebivolol",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Lobivon 5 mg (AEMPS/CIMA, Espanha, nreg 61428), de 08-11-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "nebivolol",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/61428/FT_61428.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "nebivolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; insuficiência cardíaca crónica estável em idosos ≥70 anos.",
  "proposto": "Hipertensão essencial; insuficiência cardíaca crónica estável ligeira a moderada, em associação à terapêutica standard, em idosos ≥70 anos.",
  "rcm_secao": "4.1",
  "citacao": "\"insuficiencia cardiaca crónica estable de leve a moderada ... en pacientes ancianos de 70 o más años\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nebivolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "IH; insuficiência cardíaca descompensada; choque; bradicardia, doença do nó sinusal, bloqueio AV de 2.º/3.º grau; broncospasmo; doença arterial periférica grave.",
  "proposto": "Hipersensibilidade; IH ou função hepática alterada; IC aguda, choque cardiogénico ou descompensação com inotrópicos IV; doença do seio (incl. bloqueio sino-auricular); bloqueio AV de 2.º/3.º grau (sem pacemaker); antecedentes de broncospasmo e asma; feocromocitoma não tratado; acidose metabólica; bradicardia (FC <60 bpm antes do início); hipotensão (PAS <90 mmHg); alterações graves da circulação periférica.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipotensión (presión arterial sistólica < 90 mmHg).\"; \"Bradicardia (frecuencia cardiaca inferior a 60 latidos/minuto previo al inicio de la terapia).\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nebivolol",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: 5 mg 1×/dia (idosos: 2,5 mg).\nIC: iniciar 1,25 mg/dia; titular até 10 mg/dia.",
  "proposto": "HTA: 5 mg 1×/dia à mesma hora (idosos >65 anos: iniciar 2,5 mg; precaução >75 anos).\nIC: iniciar 1,25 mg/dia; aumentar semanal ou quinzenalmente para 2,5, 5 e 10 mg/dia (máx. 10 mg/dia); início e cada aumento sob supervisão ≥2 h; IC estável sem agudização nas últimas 6 semanas; não suspender bruscamente (reduzir a dose semanal para metade).",
  "rcm_secao": "4.2",
  "citacao": "\"La dosis máxima recomendada es de 10 mg de nebivolol una vez al día.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nebivolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "Iniciar 2,5 mg.",
  "proposto": "HTA: iniciar 2,5 mg/dia (aumentar a 5 mg se necessário); IC: sem ajuste na IR ligeira a moderada; creatinina sérica ≥250 µmol/L (IR grave): não recomendado.",
  "rcm_secao": "4.2",
  "citacao": "\"No existe experiencia en pacientes con insuficiencia renal severa (creatinina sérica = 250 µmol/L)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nebivolol",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Não usar na gravidez salvo se claramente necessário (β-bloqueantes reduzem a perfusão placentária: RCIU, morte intrauterina, aborto, parto prematuro); se necessário, vigiar o fluxo uteroplacentário e o crescimento fetal; vigiar o recém-nascido (hipoglicemia e bradicardia nos 3 primeiros dias).",
  "rcm_secao": "4.6",
  "citacao": "\"Nebivolol no debe usarse durante el embarazo a menos que sea claramente necesario.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "nebivolol",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado no leite de animais; desconhece-se se passa para o leite humano; os β-bloqueantes lipofílicos (como o nebivolol) passam em grau variável e o risco para o lactente não pode ser excluído: as mães não devem amamentar.",
  "rcm_secao": "4.6",
  "citacao": "\"las madres que estén recibiendo nebivolol no deben dar el pecho\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carvedilol",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Carvedilol Cinfa 25 mg (AEMPS/CIMA, Espanha, nreg 68328), de 01-10-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "carvedilol",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/68328/FT_68328.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "carvedilol",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Insuficiência cardíaca com FE reduzida; hipertensão arterial; angina estável.",
  "proposto": "Hipertensão essencial; cardiopatia isquémica (tratamento prolongado: angina crónica estável, isquemia miocárdica silenciosa, angina instável, disfunção isquémica do VE); insuficiência cardíaca congestiva sintomática moderada a grave, de origem isquémica ou não, em associação à terapêutica standard (diuréticos, IECA, digoxina e/ou vasodilatadores).",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento prolongado de la cardiopatía isquémica\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carvedilol",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "IC descompensada a necessitar inotrópicos IV; asma; bradicardia grave, bloqueio AV de 2.º/3.º grau, doença do nó sinusal; choque; IH clinicamente significativa.",
  "proposto": "Hipersensibilidade; IC descompensada NYHA IV com inotrópicos IV; DPOC com componente broncospástico sob terapêutica oral ou inalada; disfunção hepática clinicamente manifesta; asma brônquica; bloqueio AV de 2.º/3.º grau (sem pacemaker); bradicardia grave (<50 bpm); choque cardiogénico; doença do nó sinusal (incl. bloqueio sino-auricular); hipotensão grave (PAS <85 mmHg).",
  "rcm_secao": "4.3",
  "citacao": "\"Enfermedad pulmonar obstructiva crónica (EPOC) con componente broncoespástico\"; \"Hipotensión grave (presión sistólica < 85 mmHg).\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carvedilol",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "IC: 3,125 mg 2×/dia; duplicar a cada ≥2 semanas até 25 mg 2×/dia (50 mg 2×/dia se >85 kg).\nHTA: 12,5 mg/dia durante 2 dias, depois 25 mg/dia (até 50 mg).",
  "proposto": "HTA: 12,5 mg 1×/dia durante 2 dias; depois 25 mg 1×/dia; se necessário aumentar a intervalos ≥2 semanas até máx. 50 mg/dia (1 ou 2 tomas). Idosos: iniciar 12,5 mg/dia.\nCardiopatia isquémica: 12,5 mg 2×/dia durante 2 dias; depois 25 mg 2×/dia; máx. 100 mg/dia em 2 tomas (idosos: máx. 50 mg/dia).\nIC: 3,125 mg 2×/dia durante 2 semanas; duplicar a intervalos ≥2 semanas até 25 mg 2×/dia (50 mg 2×/dia se >85 kg), tomado com alimentos; se interrompido >1 semana, reiniciar com 3,125 mg 2×/dia. Suspensão gradual (1–2 semanas).",
  "rcm_secao": "4.2",
  "citacao": "\"la dosis diaria máxima recomendada de 100 mg administrados en dosis divididas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carvedilol",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Sem evidência de necessidade de ajuste; monitorizar a função renal na IC com PAS <100 mmHg, cardiopatia isquémica, doença vascular difusa e/ou IR subjacente.",
  "rcm_secao": "4.2",
  "citacao": "\"no hay evidencia de que sea necesario el ajuste de la dosis de carvedilol en pacientes con insuficiencia renal\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carvedilol",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Não recomendado.",
  "proposto": "Segurança e eficácia não estabelecidas em <18 anos.",
  "rcm_secao": "4.2",
  "citacao": "\"No se ha establecido la seguridad y eficacia de carvedilol en niños y adolescentes menores de 18 años\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carvedilol",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Não usar na gravidez salvo se os benefícios esperados compensarem amplamente os riscos (β-bloqueantes ↓ perfusão placentária: morte intrauterina, prematuridade; hipoglicemia e bradicardia fetais/neonatais). Sem evidência de teratogenicidade em animais.",
  "rcm_secao": "4.6",
  "citacao": "\"Carvedilol no debería emplearse durante el embarazo a no ser que los beneficios esperados compensen ampliamente los riesgos potenciales.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carvedilol",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excreção em leite humano não estabelecida (leite de rata: sim); como a maioria dos β-bloqueantes lipofílicos, passará para o leite: amamentação não recomendada.",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda la lactancia materna durante la administración de carvedilol\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propranolol",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Propranolol Accord 40 mg (AEMPS/CIMA, Espanha, nreg 77175), de 28-05-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico. Hemangiol (solução oral pediátrica) não foi usado.",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "propranolol",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/77175/FT_77175.html",
  "rcm_secao": "Documento",
  "citacao": "",
  "classe": "Formato"
 },
 {
  "id": "propranolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão portal (profilaxia da hemorragia varicosa); profilaxia da enxaqueca; tremor essencial; tirotoxicose (controlo sintomático); ansiedade somática; hemangioma infantil (formulação própria); angina, arritmias e HTA (menos usado).",
  "proposto": "Hipertensão portal (profilaxia da hemorragia digestiva alta por varizes esofágicas); profilaxia da enxaqueca; tremor essencial; hipertiroidismo e tirotoxicose; angina de peito; hipertensão arterial; profilaxia a longo prazo do reenfarte; miocardiopatia hipertrófica obstrutiva; arritmias supraventriculares e ventriculares; feocromocitoma (com bloqueador α). Ansiedade somática (não consta do RCM; confirmar); hemangioma infantil: formulação própria (Hemangiol).",
  "rcm_secao": "4.1",
  "citacao": "\"Feocromocitoma (con un bloqueante alfa).\"; \"Cardiomiopatía obstructiva hipertrófica.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propranolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Asma ou antecedentes de broncospasmo; bradicardia, bloqueio AV de 2.º/3.º grau; choque; IC descompensada; doença arterial periférica grave; angina de Prinzmetal; acidose metabólica.",
  "proposto": "Hipersensibilidade; descompensação cardíaca não tratada adequadamente; síndrome do nó sinusal/bloqueio sino-auricular; antecedentes de broncospasmo ou asma, DPOC; acidose metabólica; bloqueio AV de 2.º/3.º grau; propensão para hipoglicemia (ex.: jejum prolongado); choque cardiogénico; feocromocitoma não tratado; bradicardia intensa; hipotensão grave; perturbações arteriais periféricas graves; angina de Prinzmetal.",
  "rcm_secao": "4.3",
  "citacao": "\"Pacientes propensos a hipoglicemia, p. ej. debido a ayuno prolongado\"; \"enfermedad pulmonar obstructiva crónica\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propranolol",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Hipertensão portal: 20–40 mg 2×/dia; titular até frequência 55–60/min (máx. 160 mg/dia, 80 mg com ascite).\nEnxaqueca: 40 mg 2–3×/dia ou LP 80–160 mg/dia.\nTremor essencial: 40 mg 2–3×/dia, até 120–320 mg/dia.\nTirotoxicose: 10–40 mg 3–4×/dia.",
  "proposto": "HTA: iniciar 40 mg 2–3×/dia; aumentar para 80 mg/dia em intervalos semanais; habitual 160–320 mg/dia.\nAngina, enxaqueca e tremor essencial: iniciar 40 mg 2–3×/dia, aumentando a mesma quantidade em intervalos semanais; enxaqueca 80–160 mg/dia; angina e tremor 120–240 mg/dia.\nArritmias, miocardiopatia hipertrófica obstrutiva e tirotoxicose: 10–40 mg 3–4×/dia.\nPós-EAM: iniciar 5–21 dias após o enfarte com 40 mg 4×/dia durante 2–3 dias; depois 80 mg 2×/dia.\nHipertensão portal: iniciar 40 mg 2×/dia, aumentar a 80 mg 2×/dia, até máx. 160 mg 2×/dia, para reduzir a FC de repouso em 25 %. Titular até FC 55–60/min (máx. 160 mg/dia, 80 mg com ascite): esquema da ficha, não consta do RCM; confirmar.\nFeocromocitoma (com bloqueador α): 60 mg/dia durante 3 dias no pré-operatório; casos malignos inoperáveis 30 mg/dia.\nSuspender gradualmente em 7–14 dias.",
  "rcm_secao": "4.2",
  "citacao": "\"Se debe ajustar la dosis para alcanzar una reducción de la frecuencia cardíaca en reposo del 25%.\"; \"se puede aumentar la dosis gradualmente hasta un máximo de 160 mg dos veces al día\"",
  "classe": "A confirmar"
 },
 {
  "id": "propranolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "Sem ajuste habitual; precaução.",
  "proposto": "Concentrações podem aumentar na IR significativa e em hemodiálise: precaução ao iniciar e ao escolher a dose inicial.",
  "rcm_secao": "4.2",
  "citacao": "\"Las concentraciones de propranolol pueden aumentar en los pacientes con insuficiencia renal significativa y hemodiálisis.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propranolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Reduzir dose (metabolização hepática extensa).",
  "proposto": "Biodisponibilidade aumentada: pode ser necessário ajustar a dose; hepatopatia grave (ex.: cirrose): dose inicial baixa (≤20 mg 3×/dia) com vigilância da resposta (FC).",
  "rcm_secao": "4.2",
  "citacao": "\"sin superar los 20 mg tres veces al día\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propranolol",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Hemangioma: formulação pediátrica própria. Arritmias: 0,25–0,5 mg/kg 3–4×/dia.",
  "proposto": "Arritmias: 0,25–0,5 mg/kg 3–4×/dia, ajustado à resposta. Enxaqueca: <12 anos 20 mg 2–3×/dia; >12 anos dose de adulto. Hemangioma: formulação pediátrica própria.",
  "rcm_secao": "4.2",
  "citacao": "\"Niños menores de 12 años: 20 mg dos o tres veces al día.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propranolol",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Pode ser usado; vigiar crescimento fetal e bradicardia/hipoglicemia neonatais.",
  "proposto": "Não administrar na gravidez salvo se fundamental; sem indícios de teratogenia; β-bloqueantes reduzem o fluxo placentário (morte fetal intrauterina, imaturidade, parto prematuro); hipoglicemia e bradicardia no recém-nascido, bradicardia fetal; maior risco de complicações cardíacas e pulmonares no neonato.",
  "rcm_secao": "4.6",
  "citacao": "\"no se debe administrar propranolol durante el embarazo salvo si se considera fundamental\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propranolol",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Os β-bloqueantes, sobretudo lipofílicos, passam para o leite em grau variável: amamentação não recomendada.",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda la lactancia materna durante la administración de estos compuestos\"",
  "classe": "Desatualizado/incompleto"
 }
]
```

## Aplicação no PR

- Aplicadas as propostas com citação, exceto: `int` (Fase 3), itens "A confirmar", `marcas`/`apres` e notas de formato sem texto.
- Fichas continuam **não validadas** até revisão do RG.
