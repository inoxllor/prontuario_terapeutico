# Revisão contra o RCM/ficha técnica: grupo 5, aparelho respiratório (21 fichas)

Data: 2026-12-11. Âmbito: `salbutamol` (index.html) e 20 fichas de `edicao/g05.json`. Nenhum ficheiro de fichas foi alterado; as propostas estão no bloco JSON no fim.

## Fontes

- **EMA (RCM em português, Anexo I)**: Anoro Ellipta (umeclidínio + vilanterol) e Daxas (roflumilaste), reutilizados de `/tmp/rcm/`. Os documentos não trazem data na secção 10 ("data da revisão do texto não indicada no documento"). URLs: `https://www.ema.europa.eu/pt/documents/product-information/anoro-ellipta-epar-product-information_pt.pdf` e `.../daxas-epar-product-information_pt.pdf`.
- **CIMA (AEMPS, Espanha)** para as restantes (API `/cima/rest/...`; secções 4.1–4.6 e 4.8). Datas = data da ficha técnica no CIMA. `rcm` = `urlHtml` da FT de referência. Symbicort existe no CIMA (nreg 63958), por isso não se usou o DuoResp Spiromax.
- Os medicamentos usados, com nreg e data, estão em cada secção. Não foi usado o Infomed nem DailyMed/openFDA.
- Limitações: as FT são de Espanha (podem diferir do RCM português; ver `fonte`), em alguns casos de outra formulação que a da ficha (assinalado), e o HTML do CIMA mostra "?" em vez de símbolos (≥, β, µ): quando isso tornou um valor ambíguo, usou-se a classe A confirmar. Todas as fichas continuam **não validadas por revisor clínico**.

Classes: Erro clínico, Desatualizado/incompleto, Formato, A confirmar. Nas entradas A confirmar o `proposto` é igual ao `atual` (sem alteração). Nunca se removeu conteúdo da ficha que não esteja no RCM: mantém-se com "(não consta do RCM; confirmar)".

## Erros clínicos e pontos para o RG decidir

Erros clínicos (5):
- `brometo-de-ipratropio` `pos`: a ficha dá 2–4 inalações 3–4×/dia (até 16/dia); a FT fixa 2 inalações 4×/dia e "no debe rebasarse ... 12 inhalaciones (equivalente a 240 microgramos)".
- `teofilina` `ci` e `aminofilina` `ci`: faltam taquiarritmia aguda e enfarte do miocárdio recente (e <6 meses na IV); a ficha lista porfíria como contraindicação, que na FT é precaução (4.4).
- `dextrometorfano` `ci`: faltam DPOC, tosse produtiva, pneumonia e, sobretudo, ISRS, bupropiom, linezolida, procarbazina e selegilina (2 semanas); limite etário <12 anos na FT (a ficha diz <6). FT de sachês 15 mg e de Espanha: confirmar no RCM português.
- `codeina` `ci`: faltam DPOC, íleo paralítico, colite pseudomembranosa/diarreia por intoxicação; a contraindicação após amigdalectomia/adenoidectomia por apneia do sono aplica-se aos 0–18 anos (a ficha diz 12–18).

Pontos para decisão do RG:
1. `budesonida-formoterol`: o alívio anti-inflamatório isolado em SOS na asma ligeira não consta da FT do Symbicort Turbuhaler; mantido com anotação.
2. `aminofilina`: a única FT é de teofilina anidra (Eufilina Venosa, não comercializada); a conversão de doses para aminofilina (≈80% de teofilina) não consta de FT e tem de ser confirmada no RCM português.
3. `umeclidinio-vilanterol` `prec`: a ficha sugere uso na asma com corticoide; o RCM diz que não deve ser usado na asma por não estudado.
4. Fichas com várias formulações em que a FT cobre só uma (beclometasona-inalada, ambroxol, carbocisteína, dextrometorfano, acetilcisteína pediátrica, codeína): `pos`/`ped` ficaram A confirmar.
5. `levodropropizina`: a ficha contraindica na IH grave; a FT espanhola só manda avaliar o uso (mantido, A confirmar).

## Salbutamol (`salbutamol`, index.html)

Fonte: Ventolin 100 µg/inalação (nreg 53010, 04-12-2026) e Ventolin 5 mg/mL nebulização (nreg 55147, 15-11-2024).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "Medicación de rescate en el asma leve, moderada o grave; Profilaxis de broncoespasmo inducido por ejercicio físico"
  - Atual: Alívio do broncoespasmo na asma e DPOC; hipercaliemia (nebulizado).
  - Proposto: Alívio (medicação de resgate) do broncospasmo na asma e noutras situações de obstrução reversível das vias aéreas (incluindo DPOC); profilaxia do broncospasmo induzido pelo exercício ou por alergénio conhecido e inevitável; broncospasmo grave resistente ao tratamento habitual (nebulização); hipercaliemia (nebulizado; não consta do RCM; confirmar).
- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "La dosis habitual: 200 microgramos hasta cuatro veces al día"
  - Atual: 100–200 µg em SOS.
Crise: 4–10 inalações com câmara expansora cada 20 min na 1.ª hora.
Nebulização: 2,5–5 mg.
  - Proposto: Broncospasmo agudo: 100–200 µg em SOS (em uso a pedido, não mais de 4×/dia).
Profilaxia (exercício ou alergénio): 200 µg antes da exposição.
Terapêutica crónica: 200 µg até 4×/dia.
Crise: 4–10 inalações com câmara expansora cada 20 min na 1.ª hora (não consta do RCM; confirmar).
Nebulização intermitente: 2,5–5 mg diluídos em soro fisiológico (2–2,5 mL), até 4×/dia; alguns doentes necessitam até 10 mg.
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "La dosis habitual en niños menores de 12 años: 100 microgramos. La dosis puede aumentarse hasta 200 microgramos"
  - Atual: 100–200 µg em SOS; crise 2–10 inalações com câmara.
  - Proposto: <12 anos: 100 µg em SOS (até 200 µg se necessário); profilaxia 100 µg (até 200 µg) antes do exercício; terapêutica crónica até 200 µg 4×/dia. ≥12 anos: dose do adulto.
Nebulização: 2,5 mg diluídos (até 5 mg se >18 meses); eficácia incerta <18 meses.
Crise: 2–10 inalações com câmara (não consta do RCM; confirmar).
- **`ci`** [Desatualizado/incompleto] (RCM/FT 4.3): "contraindicado para detener el parto prematuro no complicado o la amenaza de aborto"
  - Atual: Hipersensibilidade ao salbutamol.
  - Proposto: Hipersensibilidade ao salbutamol ou aos excipientes. Formas orais e inaladas contraindicadas para deter o trabalho de parto prematuro não complicado ou a ameaça de aborto.
- **`ea`** [Desatualizado/incompleto] (RCM/FT 4.8): "Raras: hipocalemia. Muy raras: broncoespasmo paradójico. Desconocida: isquemia miocárdica"
  - Atual: Tremor, taquicardia, palpitações, hipocaliemia.
  - Proposto: Frequentes: tremor, cefaleia, taquicardia. Pouco frequentes: palpitações, cãibras musculares, irritação da boca e garganta. Raros: hipocaliemia (potencialmente grave), vasodilatação periférica. Muito raros: arritmias (incl. fibrilhação auricular), broncospasmo paradoxal, hipersensibilidade (angioedema, urticária, hipotensão), hiperatividade. Frequência desconhecida: isquemia miocárdica.
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "El tratamiento con agonistas β2 puede producir una hipocalemia potencialmente grave, principalmente tras la administración de presentaciones parenterales y nebulizadas"
  - Atual: Na asma não se recomenda SABA isolado: preferir terapêutica com corticoide inalado.
  - Proposto: Uso crescente de SABA indica agravamento do controlo da asma: reavaliar o tratamento (considerar iniciar ou aumentar corticoide). Reavaliar quem usa >2×/semana a pedido (sem contar a profilaxia do exercício). Hipocaliemia potencialmente grave, sobretudo com via parentérica ou nebulizada e na asma aguda grave (potenciada por xantinas, corticoides, diuréticos e hipoxia). Precaução na tirotoxicose, doença cardíaca (isquemia miocárdica) e diabetes (hiperglicemia). Broncospasmo paradoxal: tratar com alternativa. Pode dar positivo em controlo antidopagem. Na asma não se recomenda SABA isolado: preferir terapêutica com corticoide inalado (não consta do RCM; confirmar).
- **`intx`** [Desatualizado/incompleto] (RCM/FT 4.4/4.5): "Salbutamol y los fármacos β-bloqueantes no selectivos, como propranolol, normalmente no deben ser prescritos conjuntamente"
  - Atual: (campo ausente)
  - Proposto: Bloqueadores beta não seletivos (propranolol): normalmente não prescrever em conjunto. Xantinas, corticoides e diuréticos: potenciam a hipocaliemia, sobretudo na asma aguda grave. Não está contraindicado em doentes sob IMAO.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "Solamente debe considerarse la administración de fármacos durante el embarazo si el beneficio esperado para la madre es mayor que cualquier posible riesgo para el feto"
  - Atual: Pode ser usado.
  - Proposto: Usar só se o benefício esperado para a mãe superar o risco para o feto (toxicidade reprodutiva em animais; casos isolados de anomalias congénitas sem relação causal estabelecida). Contraindicado como tocolítico (ver contraindicações).
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "no se recomienda su utilización en madres lactantes, a no ser que los beneficios esperados sean mayores que cualquier posible riesgo"
  - Atual: (campo ausente)
  - Proposto: Provavelmente excretado no leite: não recomendado em lactantes, salvo se o benefício esperado superar o risco; desconhece-se o efeito no recém-nascido.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/53010/FT_53010.html
- Conforme: pos (SOS 100–200 µg; nebulização 2,5–5 mg), ir e ih (o RCM não refere ajuste), indicação principal. A ficha não tem `intx`, `al`, `fonte` nem `rcm`; `int` usa o alvo composto "diuretico, corticoide" (uma só string), que provavelmente não resolve para nenhum id/tag (Aviso de formato; não alterado).
- A confirmar / nota: Ventolin xarope/injetável (ficha cobre inalado e nebulizado) não consultados; classe `gr` mantida como Desatualizado por a FT ser de outro país.

## Brometo de ipratrópio (`brometo-de-ipratropio`, edicao/g05.json)

Fonte: Atrovent 20 µg inalador (nreg 54674, 22-04-2020) e Atrovent monodose 500 µg/2 mL (nreg 61184, 08-05-2019).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "Tratamiento del broncoespasmo asociado a enfermedades pulmonares obstructivas crónicas en adultos y niños mayores de 12 años"
  - Atual: Broncospasmo na DPOC; exacerbação de asma grave (associado a agonista β2 de curta ação); rinorreia (formulação nasal).
  - Proposto: Broncospasmo associado a DPOC (inalador: manutenção; nebulização: adultos e crianças >12 anos); em associação com agonista β2 inalado no broncospasmo agudo da DPOC ou obstrução reversível das vias aéreas, quando a monoterapia com β2 não dá broncodilatação ótima. Exacerbação de asma grave (associado a agonista β2 de curta ação; não consta do RCM; confirmar). Rinorreia (formulação nasal; as FT consultadas não cobrem a forma nasal; confirmar).
- **`pos`** [Erro clínico] (RCM/FT 4.2): "no debe rebasarse una dosis diaria total de 12 inhalaciones (equivalente a 240 microgramos de bromuro de ipratropio anhidro)"
  - Atual: Inalador: 2–4 inalações 3–4×/dia.
Nebulização em exacerbação: 0,5 mg cada 20 min na 1.ª hora (com salbutamol), depois cada 4–6 h.
  - Proposto: Inalador (20 µg/dose): 2 inalações 4×/dia; máx. 12 inalações (240 µg) por dia.
Nebulização, manutenção: 1 dose unitária 3–4×/dia.
Broncospasmo agudo (adultos e >12 anos): 1 dose unitária em associação com agonista β2 inalado, repetível até estabilização; doses >2 mg/dia só sob supervisão médica.
Esquema de urgência: 0,5 mg cada 20 min na 1.ª hora (com salbutamol), depois cada 4–6 h (não consta do RCM; confirmar).
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "Para los adultos y niños mayores de 6 años se recomienda el siguiente esquema de dosificación: 2 inhalaciones"
  - Atual: Exacerbação de asma: 0,25 mg (<12 anos) ou 0,5 mg nebulizado cada 20 min até 3 doses.
  - Proposto: Inalador: >6 anos, dose do adulto (2 inalações 4×/dia; máx. 12 inalações/dia), sob supervisão de um adulto. Nebulização em dose unitária: >12 anos (dose do adulto). Exacerbação de asma: 0,25 mg (<12 anos) ou 0,5 mg nebulizado cada 20 min até 3 doses (não consta do RCM; confirmar).
- **`ci`** [Desatualizado/incompleto] (RCM/FT 4.3): "No está indicado como monofármaco en el tratamiento inicial de episodios agudos de broncoespasmo"
  - Atual: Hipersensibilidade à atropina e derivados.
  - Proposto: Hipersensibilidade ao ipratrópio, à atropina e derivados ou aos excipientes. Não indicado em monoterapia no tratamento inicial de episódios agudos de broncospasmo que exijam resposta rápida.
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "Atrovent debe ser administrado con precaución en pacientes con predisposición al glaucoma de ángulo estrecho"
  - Atual: Glaucoma de ângulo fechado, hiperplasia prostática.
  - Proposto: Precaução na predisposição para glaucoma de ângulo fechado e na obstrução do trato urinário de saída (hiperplasia prostática, obstrução do colo vesical). Evitar contacto da solução nebulizada com os olhos (usar bocal). Pode causar broncospasmo paradoxal (suspender e substituir) e reações de hipersensibilidade imediata. Fibrose quística: maior propensão a alterações da motilidade gastrointestinal.
- **`ea`** [Desatualizado/incompleto] (RCM/FT 4.8): "Poco frecuentes: visión borrosa, midriasis, aumento de la presión intraocular, glaucoma, dolor ocular, halos visuales"
  - Atual: Boca seca, cefaleia, tosse; retenção urinária; glaucoma agudo de ângulo fechado se nebulizado para os olhos (usar bocal).
  - Proposto: Frequentes: cefaleia, tonturas, tosse, irritação da garganta, boca seca, náuseas, alterações da motilidade gastrointestinal. Pouco frequentes: hipersensibilidade/anafilaxia, angioedema, visão turva, midríase, ↑PIO, glaucoma, halos visuais, palpitações, taquicardia supraventricular, diarreia, obstipação, vómitos, retenção urinária. Raros: fibrilhação auricular, broncospasmo (incl. paradoxal), laringospasmo, edema faríngeo, perturbação da acomodação. Glaucoma agudo de ângulo fechado se a solução nebulizada contactar o olho (usar bocal).
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "No se ha establecido la seguridad de Atrovent durante el embarazo"
  - Atual: Usar se necessário.
  - Proposto: Segurança na gravidez não estabelecida: avaliar o benefício face ao risco para o feto (estudos pré-clínicos sem efeitos embriotóxicos nem teratogénicos).
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "Sin embargo se debe administrar con precaución a mujeres en periodo de lactancia"
  - Atual: (campo ausente)
  - Proposto: Desconhece-se se é excretado no leite materno; improvável que o lactente ingira quantidades significativas por via inalatória; usar com precaução.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/54674/FT_54674.html
- Conforme: `intx` (outros anticolinérgicos: não associar), `ir` e `ih` (FT sem ajuste definido).
- A confirmar / nota: Forma nasal (rinorreia) não consultada. Associação com salbutamol (Combivent) não consultada. Esquema de nebulização na urgência (0,5 mg cada 20 min) fora do RCM: mantido com anotação.

## Brometo de tiotrópio (`brometo-de-tiotropio`, edicao/g05.json)

Fonte: Spiriva 18 µg HandiHaler (nreg 64796, 28-04-2023) e Spiriva Respimat 2,5 µg (nreg 69589, 23-12-2024).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "pacientes a partir de 6 años con asma grave que hayan experimentado al menos una exacerbación grave de asma en el año anterior"
  - Atual: DPOC (manutenção); asma (Respimat, adjuvante em doentes com exacerbações sob CI + LABA).
  - Proposto: DPOC: broncodilatador de manutenção para alívio dos sintomas (HandiHaler e Respimat). Asma (Respimat): broncodilatador adicional de manutenção em doentes com ≥6 anos com asma grave e pelo menos uma exacerbação grave no ano anterior.
- **`ir`** [Desatualizado/incompleto] (RCM/FT 4.4): "sólo debe utilizarse si el beneficio esperado supera el riesgo potencial"
  - Atual: ClCr ≤50: vigiar (eliminação renal).
  - Proposto: ClCr >50: dose habitual; ≤50: usar só se o benefício esperado superar o risco potencial (↑ concentração plasmática) e vigiar efeitos anticolinérgicos; sem experiência de longo prazo na IR grave.
- **`ci`** [Desatualizado/incompleto] (RCM/FT 4.3): "Hipersensibilidad al bromuro de tiotropio o a alguno de los excipientes incluidos en la sección 6.1 o a la atropina o a sus derivados"
  - Atual: Hipersensibilidade à atropina e derivados.
  - Proposto: Hipersensibilidade ao tiotrópio, à atropina ou seus derivados (ipratrópio, oxitrópio) ou aos excipientes.
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "debe utilizarse con precaución en pacientes con glaucoma de ángulo estrecho, hiperplasia prostática u obstrucción del cuello de la vejiga"
  - Atual: Glaucoma de ângulo fechado, retenção urinária. Não usar como terapêutica de alívio.
  - Proposto: Não usar como terapêutica de alívio nem no tratamento inicial de episódios agudos de broncospasmo (usar agonista β2 de ação rápida). Precaução em glaucoma de ângulo fechado, hiperplasia prostática ou obstrução do colo vesical; evitar contacto do aerossol com os olhos. Precaução com EM <6 meses, arritmia instável ou potencialmente fatal, ou internamento por IC NYHA III–IV no último ano. Na asma, manter o corticoide inalado (nunca em monoterapia). Possível broncospasmo induzido pela inalação e hipersensibilidade imediata. Boca seca prolongada associada a cáries.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "es preferible evitar el uso de Spiriva Respimat durante el embarazo"
  - Atual: Usar só se necessário.
  - Proposto: Dados muito limitados; como medida de precaução, preferível evitar durante a gravidez.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "el uso de Spiriva Respimat no se recomienda durante la lactancia"
  - Atual: (campo ausente)
  - Proposto: Desconhece-se se é excretado no leite humano (pequenas quantidades em roedores); uso não recomendado na amamentação, salvo se o benefício superar o risco.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/69589/FT_69589.html
- Conforme: `pos` (HandiHaler 18 µg 1×/dia; Respimat 2 pulsações = 5 µg 1×/dia), `ih` (sem ajuste), `ped` (asma ≥6 anos 5 µg/dia), `intx`.
- A confirmar / nota: Frequências da secção 4.8 não comparadas em detalhe: `ea` da ficha (boca seca, obstipação, tosse, retenção urinária, taquicardia) é compatível com o perfil anticolinérgico, mas não verificado linha a linha.

## Umeclidínio + vilanterol (`umeclidinio-vilanterol`, edicao/g05.json)

Fonte: RCM Anoro Ellipta (EMA).

- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "Este medicamento não deve ser utilizado em doentes com asma uma vez que não foi estudado nesta população de doentes."
  - Atual: Doença cardiovascular grave, glaucoma, retenção urinária. Não usar na asma sem corticoide.
  - Proposto: Não usar na asma (não estudado). Não se destina ao tratamento de episódios agudos de broncospasmo; broncospasmo paradoxal: suspender e instituir alternativa. Precaução em doença cardiovascular grave, glaucoma de ângulo fechado, retenção urinária, perturbações convulsivas e tirotoxicose; hipocaliemia (com xantinas, corticoides, diuréticos não poupadores de K) e hiperglicemia (vigiar a glicemia em diabéticos). Contém lactose.
- **`ea`** [Desatualizado/incompleto] (RCM/FT 4.8): "Retenção urinária Raros; Obstipação Frequentes; Boca seca Frequentes"
  - Atual: Infeções respiratórias altas, cefaleia, tosse, faringite, obstipação, boca seca; taquicardia; retenção urinária.
  - Proposto: Frequentes: nasofaringite, sinusite, faringite, infeção respiratória alta, infeção urinária, cefaleia, tosse, dor orofaríngea, obstipação, boca seca. Pouco frequentes: erupção cutânea, tremor, disgeusia, disfonia, fibrilhação auricular, taquicardia (incl. supraventricular), palpitações, espasmos musculares. Raros: anafilaxia/angioedema/urticária, visão turva, glaucoma, ↑PIO, broncospasmo paradoxal, retenção urinária, disúria.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "Não pode ser excluído qualquer risco para os recém-nascidos/lactentes."
  - Atual: (campo ausente)
  - Proposto: Desconhece-se se o umeclidínio ou o vilanterol são excretados no leite humano; risco para o lactente não pode ser excluído: decidir entre suspender a amamentação ou a terapêutica.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://www.ema.europa.eu/pt/documents/product-information/anoro-ellipta-epar-product-information_pt.pdf
- Conforme: `ind`, `ci`, `pos` (1 inalação 1×/dia), `ir`, `ih` (grave: precaução), `ped`, `gr` (só se o benefício justificar o risco), `intx` (CYP3A4, bloqueadores beta, outros LAMA/LABA), `apres` (55/22 µg).
- A confirmar / nota: `marcas` inclui Laventair Ellipta: não verificado no documento consultado (nome comercial duplicado do Anoro; confirmar). Lacuna em `int`: o RCM (4.5) refere hipocaliemia aditiva com xantinas, esteroides e diuréticos não poupadores de potássio.

## Formoterol (`formoterol`, edicao/g05.json)

Fonte: Foradil Aerolizer 12 µg (nreg 62197, 07-02-2023).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "Profilaxis del broncoespasmo inducido por alérgenos inhalados, aire frío o ejercicio"
  - Atual: Asma (sempre associado a corticoide inalado); DPOC (manutenção).
  - Proposto: Asma persistente moderada a grave, como tratamento complementar de corticoide inalado (broncodilatador de manutenção); profilaxia do broncospasmo induzido por alergénios inalados, ar frio ou exercício; DPOC (broncodilatador de manutenção).
- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "En casos más graves pueden administrarse 2 cápsulas inhaladas dos veces al día."
  - Atual: 12 µg 2×/dia (máx. 48 µg/dia na asma; 24 µg na DPOC).
  - Proposto: Asma (sempre como adjuvante de corticoide inalado): 12 µg 2×/dia; em casos mais graves até 24 µg 2×/dia (máx. 48 µg/dia).
Profilaxia do broncospasmo (alergénio, ar frio, exercício): 12 µg ≥15 min antes; 24 µg se antecedentes de broncospasmo grave.
DPOC (manutenção): 12 µg 2×/dia; em casos mais graves 24 µg 2×/dia.
- **`ir`** [Desatualizado/incompleto] (RCM/FT 4.2): "No se ha estudiado el uso de formoterol en pacientes con insuficiencia renal."
  - Atual: Sem ajuste.
  - Proposto: Não estudado na insuficiência renal; usar com precaução.
- **`ih`** [Desatualizado/incompleto] (RCM/FT 4.2): "No se ha estudiado el uso de formoterol en pacientes con insuficiencia hepática."
  - Atual: Sem ajuste.
  - Proposto: Não estudado na insuficiência hepática; usar com precaução.
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "La dosis máxima recomendada es de 2 cápsulas (24 microgramos de formoterol) al día."
  - Atual: ≥6 anos: 12 µg 2×/dia (com corticoide).
  - Proposto: Asma ≥6 anos: 12 µg 2×/dia (máx. 24 µg/dia), sempre com corticoide inalado (dos 6 aos 12 anos preferir associação CI + LABA). Profilaxia do broncospasmo: 12 µg ≥15 min antes da exposição/exercício. <6 anos: não recomendado. DPOC: sem utilização relevante <18 anos.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "Formoterol se debe usar durante el embarazo solo si el beneficio esperado justifica el riesgo potencial para el feto."
  - Atual: Usar se necessário (com corticoide inalado na asma).
  - Proposto: Dados limitados: usar só se o benefício esperado justificar o risco potencial para o feto; pode inibir o trabalho de parto (efeito relaxante da musculatura uterina).
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "Se desconoce si el formoterol se transfiere a la leche materna."
  - Atual: (campo ausente)
  - Proposto: Desconhece-se se é excretado no leite humano (excretado no leite de rata): ponderar o benefício da amamentação face à necessidade clínica do tratamento.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/62197/FT_62197.html
- Conforme: `ci` (hipersensibilidade).
- A confirmar / nota: A ficha cobre também Turbohaler 4,5/9 µg e Atimos (doses diferentes; FT não consultadas): `pos`/`apres` dessas formas a confirmar. `ea` (tremor, palpitações, hipocaliemia, QT) não comparado linha a linha.

## Salmeterol (`salmeterol`, edicao/g05.json)

Fonte: Serevent Accuhaler 50 µg (nreg 59489, 27-11-2020).

- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "En pacientes con obstrucción respiratoria más grave, hasta dos inhalaciones de 50 microgramos de salmeterol, dos veces al día."
  - Atual: 50 µg 2×/dia.
  - Proposto: 50 µg 2×/dia; em obstrução mais grave, até 2 inalações de 50 µg 2×/dia (aumento de dose só sob supervisão médica). Início de ação em 10–20 min: não usar no alívio de sintomas agudos.
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "Los broncodilatadores no deben ser el único tratamiento en pacientes con asma moderada, grave o inestable."
  - Atual: Na asma nunca em monoterapia. Início de ação lento (não para alívio). Inibidores potentes do CYP3A4 aumentam níveis.
  - Proposto: Na asma nunca em monoterapia (complemento do corticoide; não substitui corticoides orais ou inalados). Início de ação lento: não usar para alívio de sintomas agudos nem iniciar durante exacerbação aguda grave. Evitar cetoconazol sistémico e outros inibidores potentes do CYP3A4 (↑ exposição, QTc, palpitações). Precaução em doença cardiovascular, tirotoxicose, diabetes e hipocaliemia (agravada por xantinas, corticoides, diuréticos e hipoxia). Broncospasmo paradoxal: tratar com broncodilatador de ação rápida. Pode dar positivo em controlo antidopagem.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "Como medida preventiva es preferible evitar el uso de Serevent durante el embarazo."
  - Atual: Usar se necessário.
  - Proposto: Dados limitados (<300 gestações); como medida preventiva, preferível evitar durante a gravidez.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "Por tanto, no se puede excluir el riesgo en el niño que está siendo amamantado."
  - Atual: (campo ausente)
  - Proposto: Salmeterol é excretado no leite em animais; risco para o lactente não excluído: decidir entre interromper a amamentação ou o tratamento.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/59489/FT_59489.html
- Conforme: `ind`, `ci`, `ir` (sem ajuste), `ped` (≥4 anos 50 µg 2×/dia), `intx` (cetoconazol e outros inibidores do CYP3A4).
- A confirmar / nota: O inalador pressurizado Serevent 25 µg/dose consta da ficha, mas a FT (nreg 59490) está marcada como não comercializada e não foi consultada. `ih` e `ea` não comparados.

## Budesonida (inalada) (`budesonida-inalada`, edicao/g05.json)

Fonte: Pulmicort Turbuhaler 200 µg (nreg 59254, 20-04-2023) e Pulmicort suspensão para nebulização 0,25 mg/mL (nreg 59298, 20-02-2024).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "en los que se ha identificado una respuesta beneficiosa durante los primeros 3-6 meses de tratamiento"
  - Atual: Asma (manutenção); laringotraqueobronquite (crupe) em crianças (nebulização); DPOC com exacerbações frequentes (em associação).
  - Proposto: Asma (manutenção, controlo da inflamação das vias aéreas); DPOC com resposta benéfica identificada nos primeiros 3–6 meses de tratamento (Turbuhaler); pseudocrupe (laringite subglótica) muito grave com indicação de internamento (nebulização).
- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "Adultos y ancianos: 100-1600 microgramos diarios"
  - Atual: Asma: 200–800 µg/dia em 1–2 tomas (até 1600 µg).
Crupe: 2 mg nebulizado dose única (ou 1 mg 2×).
  - Proposto: Asma, Turbuhaler (adultos): início 200–400 µg 1×/dia ou 100–400 µg 2×/dia (400–800 µg 2×/dia se corticoide oral prévio; máx. 800 µg 2×/dia); manutenção 100–1600 µg/dia, reduzindo à dose mínima eficaz.
Asma, nebulização (adultos): 1–2 mg/dia (até 4 mg em casos muito graves); manutenção 0,5–4 mg/dia.
Pseudocrupe: 2 mg nebulizados em dose única, ou 1 mg 2× com intervalo de 30 min; repetível cada 12 h até 36 h ou melhoria clínica.
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "Niños: 100-800 microgramos diarios"
  - Atual: Asma: 100–400 µg/dia. Crupe: 2 mg nebulizado.
  - Proposto: Asma ≥6 anos (Turbuhaler): início 200–400 µg 1×/dia ou 100–200 µg 2×/dia (máx. 400 µg 2×/dia); manutenção 100–800 µg/dia. Nebulização ≥6 meses: 0,25–1 mg/dia (até 2 mg em casos muito graves); manutenção 0,25–2 mg/dia. Pseudocrupe: 2 mg nebulizados em dose única ou 1 mg 2× com intervalo de 30 min, repetível cada 12 h até 36 h.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "Pulmicort Turbuhaler puede utilizarse durante la lactancia."
  - Atual: (campo ausente)
  - Proposto: Budesonida excretada no leite materno; com doses terapêuticas não se esperam efeitos no lactente (dose estimada ≈0,3% da dose materna): pode ser usada durante a amamentação.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/59254/FT_59254.html
- Conforme: `ci` (hipersensibilidade), `gr` (preferir via inalatória), `ir`/`ih` (RCM sem ajuste referido).
- A confirmar / nota: `marcas` refere Miflonide (budesonida em cápsulas inaláveis; FT não consultada). `ea` e `intx` não comparados linha a linha.

## Beclometasona (inalada) (`beclometasona-inalada`, edicao/g05.json)

Fonte: Becotide 50 µg/inalação (nreg 52810, 10-12-2022).

- **`pos`** [A confirmar] (RCM/FT 4.2): "Dos inhalaciones (100 microgramos) por toma, tres o cuatro veces al día. [...] La dosis máxima diaria no deberá exceder de 20 inhalaciones."
  - Atual mantido: 100–400 µg 2×/dia (conforme formulação; extrafina 50–200 µg 2×/dia).. Ver nota em A confirmar.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "La administración de fármacos durante el embarazo solo debe considerarse si el beneficio esperado para la madre es mayor que cualquier posible riesgo para el feto."
  - Atual: Utilizável.
  - Proposto: Dados insuficientes de segurança humana; usar só se o benefício esperado para a mãe superar o risco para o feto (exposição sistémica mínima por via inalatória).
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "solo se debe usar en madres en periodo de lactancia si el beneficio esperado para la madre supera el posible riesgo para el niño"
  - Atual: (campo ausente)
  - Proposto: Assume-se a excreção no leite, mas com inalação a probabilidade de níveis significativos é baixa; usar na amamentação só se o benefício esperado para a mãe superar o possível risco para a criança.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/52810/FT_52810.html
- Conforme: `ind` (asma), `ci`, `ir`/`ih`.
- A confirmar / nota: Becotide é beclometasona de partícula NÃO extrafina; a ficha cobre também Qvar e outras formulações extrafinas (doses diferentes): `pos` e `ped` ficam como A confirmar e não se propõe alteração. Posologia do Becotide: adultos 2 inalações (100 µg) 3–4×/dia, máx. 20 inalações/dia; crianças 1–2 inalações 2–4×/dia, máx. 10 inalações/dia em <12 anos.

## Fluticasona + salmeterol (`fluticasona-salmeterol`, edicao/g05.json)

Fonte: Seretide Accuhaler 50/100 µg (nreg 62667, 01-10-2020); Seretide inalador pressurizado (nreg 63797, 14-03-2024) consultado só para a posologia.

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "tratamiento sintomático de pacientes con EPOC, con un VEMS < 60% del normal (pre-broncodilatador) y un historial de exacerbaciones repetidas"
  - Atual: Asma (quando indicada associação CI + LABA); DPOC com exacerbações (500/50).
  - Proposto: Asma: tratamento regular quando é apropriada uma associação (CI + LABA): doentes insuficientemente controlados com CI e SABA a pedido, ou já controlados com CI + LABA (a dose 50/100 não é adequada na asma grave). DPOC: tratamento sintomático com VEMS <60% do normal (pré-broncodilatador), exacerbações repetidas e sintomas significativos apesar de broncodilatador regular (500/50).
- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "Una inhalación de 50 microgramos de salmeterol y 500 microgramos de propionato de fluticasona dos veces al día."
  - Atual: 1 inalação 2×/dia na dosagem adequada à gravidade.
  - Proposto: Asma (≥12 anos): Diskus 1 inalação 2×/dia (50/100, 50/250 ou 50/500 µg); inalador pressurizado 2 inalações 2×/dia (25/50, 25/125 ou 25/250 µg), na dose mais baixa que mantenha o controlo.
DPOC (adultos): Diskus 50/500 µg, 1 inalação 2×/dia.
- **`ih`** [Desatualizado/incompleto] (RCM/FT 4.2): "No se dispone de datos para usar Seretide en pacientes con insuficiencia hepática."
  - Atual: Sem ajuste.
  - Proposto: Sem dados de utilização na insuficiência hepática.
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "La dosis máxima permitida en niños es de 100 microgramos de propionato de fluticasona administrado dos veces al día"
  - Atual: ≥4 anos: 100/50 µg 2×/dia.
  - Proposto: ≥4 anos: Diskus 50/100 µg 1 inalação 2×/dia ou inalador 25/50 µg 2 inalações 2×/dia (dose máx. de fluticasona 100 µg 2×/dia). <4 anos: sem dados.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "No se puede excluir el riesgo en recién nacidos lactantes/niños."
  - Atual: (campo ausente)
  - Proposto: Desconhece-se se salmeterol e fluticasona são excretados no leite humano (excretados no leite de rata): decidir entre interromper a amamentação ou o tratamento.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/62667/FT_62667.html
- Conforme: `ci` (hipersensibilidade), `ir` (sem ajuste), `gr` (só se o benefício superar o risco).
- A confirmar / nota: `ea`/`intx` não comparados linha a linha. Veraspir e genéricos não consultados.

## Budesonida + formoterol (`budesonida-formoterol`, edicao/g05.json)

Fonte: Symbicort Turbuhaler 160/4,5 µg (nreg 63958, 13-04-2023); 80/4,5 (nreg 63956) e Forte 320/9 (nreg 65044) só para a posologia. DuoResp Spiromax não usado (Symbicort existe no CIMA).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "Symbicort Turbuhaler está indicado en adultos y adolescentes a partir de 12 años de edad, para el tratamiento habitual del asma"
  - Atual: Asma (manutenção e/ou alívio — estratégia MART, ou alívio anti-inflamatório isolado na asma ligeira); DPOC.
  - Proposto: Asma (≥12 anos) quando é apropriada associação CI + LABA: doentes não controlados com CI e SABA a pedido, ou já controlados com CI + LABA; manutenção, ou manutenção e alívio (MART). DPOC (adultos ≥18 anos): tratamento sintomático com VEMS <70% do normal (pós-broncodilatador) e história de exacerbações apesar de broncodilatadores. Alívio anti-inflamatório isolado na asma ligeira: não consta do RCM do Symbicort Turbuhaler consultado; confirmar.
- **`ea`** [Desatualizado/incompleto] (RCM/FT 4.4): "Se ha observado un aumento en la incidencia de neumonía, incluyendo neumonía que requiere hospitalización, en pacientes con EPOC que reciben corticoides inhalados."
  - Atual: Candidíase oral, disfonia, cefaleia, tremor, palpitações.
  - Proposto: Candidíase oral, disfonia, cefaleia, tremor, palpitações; pneumonia em doentes com DPOC sob corticoide inalado.
- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "Adultos: 1 inhalación, dos veces al día. [Symbicort Forte, EPOC]"
  - Atual: Manutenção: 160/4,5 µg 1–2 inalações 2×/dia.
MART: manutenção + 1 inalação em SOS (máx. 8–12/dia).
Asma ligeira: 1 inalação 160/4,5 em SOS.
DPOC: 320/9 µg 2×/dia.
  - Proposto: Manutenção (≥18 anos): 160/4,5 µg, 1–2 inalações 2×/dia (alguns doentes até 4 inalações 2×/dia); 12–17 anos: 1–2 inalações 2×/dia.
MART (≥12 anos): 2 inalações/dia de manutenção + 1 inalação em SOS (outra se persistirem sintomas após minutos); habitualmente máx. 8 inalações/dia, até 12 temporariamente.
Asma ligeira: 1 inalação 160/4,5 em SOS (não consta do RCM; confirmar).
DPOC (adultos): 160/4,5 µg 2 inalações 2×/dia ou 320/9 µg 1 inalação 2×/dia.
- **`ir`** [Desatualizado/incompleto] (RCM/FT 4.2): "No se dispone de datos sobre el empleo de Symbicort en pacientes con insuficiencia renal o hepática."
  - Atual: Sem ajuste.
  - Proposto: Sem dados na insuficiência renal.
- **`ih`** [Desatualizado/incompleto] (RCM/FT 4.2): "se puede esperar que la exposición de ambos sea mayor en los pacientes con cirrosis hepática grave"
  - Atual: Sem ajuste.
  - Proposto: Sem dados na insuficiência hepática; budesonida e formoterol são eliminados sobretudo por metabolismo hepático: exposição maior na cirrose hepática grave.
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "Niños (a partir de 6 años): 2 inhalaciones, dos veces al día."
  - Atual: ≥6 anos: 80/4,5 µg (conforme RCM).
  - Proposto: 6–11 anos: 80/4,5 µg, 2 inalações 2×/dia; 12–17 anos: 1–2 inalações 2×/dia (160/4,5). <6 anos: não recomendado. MART: não recomendado <12 anos.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "Sólo se debería utilizar Symbicort durante el embarazo cuando los beneficios superen los riesgos potenciales."
  - Atual: Utilizável.
  - Proposto: Sem dados clínicos com a associação; budesonida inalada sem teratogenicidade (≈2000 gestações expostas); dados insuficientes com formoterol. Usar só se os benefícios superarem os riscos potenciais, com a dose mínima eficaz de budesonida.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "no se esperan efectos en niños lactantes a dosis terapéuticas"
  - Atual: (campo ausente)
  - Proposto: Budesonida é excretada no leite materno, sem efeitos esperados no lactente com doses terapêuticas; desconhece-se para o formoterol (pequenas quantidades no leite de rata): usar na amamentação só se o benefício superar o risco.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/63958/FT_63958.html
- Conforme: `ci` (hipersensibilidade), `apres` (80/4,5, 160/4,5, 320/9 µg), posologia de manutenção, MART (máx. 8 inalações/dia, até 12 temporariamente), DPOC 320/9 µg 2×/dia (equivale a 1 inalação Forte ou 2 de 160/4,5, conforme a FT).
- A confirmar / nota: O alívio anti-inflamatório isolado em SOS na asma ligeira (estratégia GINA) não consta da FT consultada do Turbuhaler; pode constar do RCM português do DuoResp Spiromax ou de revisões mais recentes: confirmar.

## Beclometasona + formoterol (`beclometasona-formoterol`, edicao/g05.json)

Fonte: Foster 100/6 µg inalador pressurizado (nreg 68802, 14-04-2026).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "Tratamiento sintomático de pacientes con EPOC grave (FEV1 < 50% del valor teórico) y un historial de exacerbaciones repetidas"
  - Atual: Asma (manutenção e alívio com 100/6); DPOC (100/6 ou tripla).
  - Proposto: Asma: tratamento habitual quando é apropriada associação CI + LABA (manutenção; ou manutenção e alívio com 100/6). DPOC grave (VEMS <50% do previsto) com exacerbações repetidas e sintomas significativos apesar de broncodilatador de longa ação (a associação tripla com glicopirrónio é outro medicamento: Trimbow).
- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "La dosis diaria máxima es de 4 inhalaciones."
  - Atual: Asma: 1–2 inalações 2×/dia (100/6 pode ser usado em MART, máx. 8/dia).
DPOC: 2 inalações 100/6 2×/dia.
  - Proposto: Asma, manutenção (≥18 anos): 1–2 inalações 2×/dia (máx. 4 inalações/dia).
Asma, MART (100/6): 1 inalação 2×/dia + 1 inalação em SOS (máx. 8 inalações/dia).
DPOC: 2 inalações 2×/dia.
- **`ir`** [Desatualizado/incompleto] (RCM/FT 4.2): "No se dispone de datos sobre el empleo de Foster en pacientes con insuficiencia renal o hepática"
  - Atual: Sem ajuste.
  - Proposto: Sem dados na insuficiência renal.
- **`ih`** [Desatualizado/incompleto] (RCM/FT 4.2): "No se dispone de datos sobre el empleo de Foster en pacientes con insuficiencia renal o hepática"
  - Atual: Sem ajuste.
  - Proposto: Sem dados na insuficiência hepática.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "No se recomienda la administración de formoterol durante el embarazo, en especial al final del embarazo o durante el parto"
  - Atual: Usar se necessário.
  - Proposto: Sem dados clínicos relevantes. Formoterol não recomendado na gravidez, em especial no final ou durante o parto, salvo ausência de alternativa mais segura; usar só se os benefícios previstos superarem os riscos potenciais.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "La administración de Foster en mujeres en período de lactancia sólo debe considerarse cuando los beneficios previstos superen los riesgos potenciales."
  - Atual: (campo ausente)
  - Proposto: Sem dados clínicos; assume-se a excreção da beclometasona no leite; desconhece-se para o formoterol: considerar na amamentação só se os benefícios previstos superarem os riscos potenciais.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/68802/FT_68802.html
- Conforme: `ci` (hipersensibilidade), `ped` (<18 anos não estabelecido), `prec` (partícula extrafina: dose menor de beclometasona).
- A confirmar / nota: Foster Nexthaler (pó), 200/6 µg e Trimbow (tripla) não consultados. `ea`/`intx` não comparados linha a linha.

## Montelucaste (`montelucaste`, edicao/g05.json)

Fonte: Singulair 10 mg (nreg 61980, 25-11-2025); Singulair 4 mg mastigável (nreg 63673) só para posologia pediátrica.

- **`ih`** [Desatualizado/incompleto] (RCM/FT 4.2): "No existen datos en pacientes con insuficiencia hepática grave."
  - Atual: Sem ajuste em ligeira/moderada.
  - Proposto: Sem ajuste em ligeira a moderada; sem dados na IH grave.
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "No deben sustituirse de forma brusca los corticosteroides inhalados u orales por montelukast."
  - Atual: Informar doentes e cuidadores sobre efeitos neuropsiquiátricos e suspender se surgirem.
  - Proposto: Não usar para tratar crises agudas (manter SABA de resgate). Não substituir bruscamente corticoides inalados ou orais. Eosinofilia sistémica com vasculite (tipo Churg-Strauss) em casos raros. Acontecimentos neuropsiquiátricos (alterações de comportamento, depressão, ideação suicida): informar doentes e cuidadores, que devem comunicar alterações; reavaliar o tratamento. Doentes com asma sensível ao AAS continuam a ter de evitar AAS e outros AINE. Contém lactose.
- **`intx`** [Desatualizado/incompleto] (RCM/FT 4.5): "gemfibrozilo incrementó la exposición sistémica a montelukast 4,4 veces"
  - Atual: Indutores (fenobarbital, rifampicina) reduzem níveis.
  - Proposto: Fenobarbital reduz a AUC do montelucaste em cerca de 40% (cautela, sobretudo em crianças, com indutores do CYP3A4/2C8/2C9; rifampicina: não consta do excerto revisto; confirmar). Gemfibrozilo (inibidor do CYP2C8/2C9) aumenta a exposição sistémica ao montelucaste 4,4×.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "Singulair puede usarse durante la lactancia materna sólo si se considera claramente necesario."
  - Atual: (campo ausente)
  - Proposto: Montelucaste é excretado no leite de rata; desconhece-se no humano: usar na amamentação só se for claramente necessário.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/61980/FT_61980.html
- Conforme: `ind`, `ci`, `pos` (10 mg à noite), `ir`, `ped` (6 meses–5 anos 4 mg; 6–14 anos 5 mg), `gr` (usar só se claramente necessário).
- A confirmar / nota: Rifampicina como indutor (ficha/`int`) não confirmada no excerto da secção 4.5 lido (só fenobarbital); lacuna em `int`: gemfibrozilo (↑ exposição 4,4×).

## Teofilina (`teofilina`, edicao/g05.json)

Fonte: Theo-Dur 200 mg comprimidos de libertação prolongada (nreg 56165, 04-05-2022).

- **`ci`** [Erro clínico] (RCM/FT 4.3): "Taquiarritmia aguda. Infarto de miocardio reciente."
  - Atual: Porfíria; associação com outras xantinas.
  - Proposto: Hipersensibilidade à teofilina, a bases xânticas ou aos excipientes; taquiarritmia aguda; enfarte do miocárdio recente. Associação com outras xantinas (sinergismo).
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "Únicamente se utilizará este medicamento en caso de ser estrictamente necesario en situaciones como: [...] Porfiria"
  - Atual: Vigiar níveis. Tabaco aumenta depuração (ao parar, níveis sobem). IC, IH, febre e idade reduzem depuração.
  - Proposto: Vigiar níveis plasmáticos (10–20 mg/L; >20 mg/L associa-se a reações adversas). Usar só se estritamente necessário em angina instável, propensão a taquiarritmia, hipertensão grave, cardiomiopatia obstrutiva hipertrófica, hipertiroidismo, epilepsia, úlcera gastroduodenal e porfíria; precaução na IH e IR. Tabaco aumenta a depuração (ao parar, níveis sobem); IC, IH e idade avançada reduzem-na. Formulações de libertação prolongada não são intercambiáveis. Sintomas gastrointestinais ou nervosos não indicam de forma fiável sobredosagem. Interfere nas determinações de ácido úrico.
- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "Si no se realiza monitorización de los niveles séricos de teofilina, la dosis no debe nunca superar los 20 mg/kg/día"
  - Atual: 200–300 mg 2×/dia (LP), ajustar por níveis; idosos e IH: dose mais baixa.
  - Proposto: Início 5 mg/kg/dia (200 mg/dia em 2 tomas); após 3 dias, se tolerado, 400 mg/dia e depois 600 mg/dia (≈10 mg/kg/dia), em 2 tomas de 12/12 h, ajustando por níveis plasmáticos; sem monitorização de níveis não exceder 20 mg/kg/dia. Idosos, IH e IC: dose mais baixa; fumadores: podem necessitar de dose mais alta. Calcular pelo peso ideal.
- **`ir`** [Desatualizado/incompleto] (RCM/FT 4.4): "Insuficiencia hepática y renal."
  - Atual: Sem ajuste.
  - Proposto: Precaução e ajuste individual da dose, com monitorização de níveis (usar só se estritamente necessário).
- **`ih`** [A confirmar] (RCM/FT 4.4): "eliminan la teofilina a velocidad inferior a lo normal, luego deberán emplearse dosis inferiores"
  - Atual mantido: Reduzir dose (até 50%) e vigiar níveis.. Ver nota em A confirmar.
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "La dosis diaria de teofilina de mantenimiento es de 10-15 mg/kg de peso corporal. La dosis diaria total no debería superar los 24 mg/kg de peso."
  - Atual: 10–16 mg/kg/dia em 2 tomas (uso especializado).
  - Proposto: 1–16 anos: início 4 mg/kg numa toma, depois 4 mg/kg/dia em 2 tomas de 12/12 h; manutenção 10–15 mg/kg/dia (máx. 24 mg/kg/dia); necessitam de doses por kg superiores às do adulto.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "Debe evitarse el uso de la teofilina en el primer trimestre del embarazo"
  - Atual: Usar se necessário; vigiar níveis.
  - Proposto: Evitar no 1.º trimestre; no 2.º e 3.º trimestres só se o benefício justificar o risco, sob vigilância (atravessa a placenta, efeitos simpaticomiméticos no feto; a depuração diminui com a gestação).
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "En general no se recomienda su uso durante este periodo."
  - Atual: (campo ausente)
  - Proposto: Passa para o leite materno e pode atingir níveis terapêuticos no lactente: em geral não recomendado; se usada, dose mínima possível e amamentar antes da toma.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/56165/FT_56165.html
- Conforme: `ind`, `ea` (náuseas, vómitos, cefaleia, insónia, taquicardia, convulsões), intervalo terapêutico 10–20 mg/L (a ficha acrescenta alvo atual 5–15), `intx` (lítio: a teofilina diminui o efeito do lítio; betabloqueantes).
- A confirmar / nota: `marcas` "Theo-Dur (confirmar)": existe no CIMA (Espanha); confirmar a comercialização em Portugal. Interações: lacuna em `int` (alvos `litio`, `ciprofloxacina` etc. fora do vocabulário de tags; não verificada a simetria com as fichas dessas substâncias).

## Aminofilina (`aminofilina`, edicao/g05.json)

Fonte: Eufilina Venosa 200 mg solução injetável (teofilina anidra; nreg 1891, 27-08-2021; marcada como não comercializada no CIMA).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "No se debe utilizar teofilina como tratamiento de primera elección para el tratamiento del asma en niños."
  - Atual: Broncospasmo agudo grave refratário (asma, DPOC), em situações selecionadas.
  - Proposto: Broncospasmo agudo grave refratário (asma, DPOC), em situações selecionadas; crises agudas de asma e estados broncospásticos reversíveis associados a bronquite crónica ou enfisema; tratamento coadjuvante de dispneia paroxística, edema agudo do pulmão e outras manifestações de insuficiência cardíaca (FT espanhola de teofilina IV). Não usar como 1.ª escolha na asma da criança.
- **`ci`** [Erro clínico] (RCM/FT 4.3): "Taquiarritmia aguda. Infarto de miocardio reciente. Niños menores de 6 meses de edad."
  - Atual: Porfíria; hipersensibilidade à etilenodiamina.
  - Proposto: Hipersensibilidade à teofilina/aminofilina, a xantinas ou à etilenodiamina (etilenodiamina: não consta da FT consultada, que é de teofilina; confirmar); taquiarritmia aguda; enfarte do miocárdio recente; <6 meses de idade.
- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "no debe administrarse una dosis superior a 16,5 mg por minuto"
  - Atual: Carga: 5 mg/kg IV em ≥20 min (omitir se sob teofilina).
Manutenção: 0,5 mg/kg/h (ajustar por níveis; reduzir em idosos, IC, IH).
  - Proposto: Doses da FT consultada expressas em teofilina anidra (a aminofilina contém ≈80% de teofilina: ajustar; não consta da FT; confirmar).
Carga IV: 4–5 mg/kg de teofilina em 20–30 min se sem teofilina prévia; 2–2,5 mg/kg se tratamento prévio conhecido ou não excluível (ex.: urgência sem níveis disponíveis); velocidade máx. 16,5 mg/min.
Manutenção IV (teofilina, mg/kg/h, 1.ª–12.ª h → desde a 13.ª h): adultos não fumadores 0,55 → 0,40; fumadores 0,8 → 0,65; >60 anos 0,5 → 0,25; cardiomiopatia obstrutiva ou IH grave 0,4 → 0,1–0,15. Ajustar por níveis (adultos 8–20 mg/L); reduzir em idosos, IC e IH.
- **`ir`** [Desatualizado/incompleto] (RCM/FT 4.2): "En caso de alteraciones severas de la función renal los metabolitos de teofilina pueden acumularse."
  - Atual: Sem ajuste.
  - Proposto: Na IR grave os metabolitos da teofilina podem acumular-se: usar doses mais baixas, com aumento cauteloso e vigilância de níveis.
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "No se recomienda administrar teofilina por vía intravenosa a niños de entre 6 meses y 1 año de edad"
  - Atual: Carga 5 mg/kg; manutenção 1 mg/kg/h (1–9 anos) ou 0,7 mg/kg/h (≥10 anos).
  - Proposto: Teofilina IV: <6 meses: não usar; 6 meses–1 ano: não recomendada por via IV. Carga 4–5 mg/kg (2–2,5 mg/kg se teofilina prévia). Manutenção (teofilina, mg/kg/h, 1.ª–12.ª h → desde a 13.ª h): 6 meses–9 anos 1,0 → 0,8; 9–16 anos 0,8 → 0,65. Nível alvo 5–12 mg/L.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "debe evitarse el uso de la teofilina durante este período"
  - Atual: Usar se necessário.
  - Proposto: Evitar no 1.º trimestre; no 2.º e 3.º trimestres só se o benefício justificar o risco, sob vigilância estreita (atravessa a placenta; pode inibir contrações uterinas no fim da gestação; monitorizar o recém-nascido).
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "la dosis terapéutica de teofilina para pacientes en período de lactancia debe mantenerse lo más baja posible"
  - Atual: (campo ausente)
  - Proposto: Passa para o leite materno, com níveis possivelmente terapêuticos no lactente: manter a dose o mais baixa possível e vigiar o lactente; se forem necessárias doses mais altas, interromper a amamentação.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/1891/FT_1891.html
- Conforme: `ih` (reduzir manutenção: FT dá 0,4 → 0,1–0,15 mg/kg/h na IH grave), reforço de monitorização de níveis, perfusão lenta (≤16,5 mg/min), `intx`.
- A confirmar / nota: A única FT do CIMA é de teofilina anidra (não de aminofilina) e o produto está marcado como não comercializado: as doses da FT estão em teofilina e a conversão para aminofilina (≈80% de teofilina) tem de ser confirmada no RCM português da aminofilina. A ficha refere carga "omitir se sob teofilina"; a FT prevê carga reduzida de 2–2,5 mg/kg (ou omitir só com níveis).

## Roflumilaste (`roflumilaste`, edicao/g05.json)

Fonte: RCM Daxas (EMA).

- **`ci`** [Desatualizado/incompleto] (RCM/FT 4.3): "Compromisso hepático moderado ou grave (Child-Pugh B ou C)."
  - Atual: IH moderada/grave.
  - Proposto: Hipersensibilidade à substância ativa ou aos excipientes; compromisso hepático moderado ou grave (Child-Pugh B ou C).
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "O roflumilaste não está recomendado em doentes com história de depressão associada a ideação ou comportamento suicida."
  - Atual: Pesar regularmente. Evitar em antecedentes de depressão com ideação suicida. Iniciar com 250 µg durante 4 semanas para melhorar tolerância.
  - Proposto: Não é terapêutica de emergência para o broncospasmo agudo. Nos doentes com baixo peso verificar o peso em cada consulta e aconselhar pesagem regular; suspender se perda de peso injustificada e pronunciada. Não recomendado em história de depressão associada a ideação ou comportamento suicida; reavaliar o benefício/risco se houver sintomas psiquiátricos e suspender se surgirem novos ou se agravarem. Não iniciar (ou interromper) em doenças imunológicas graves, infeções agudas graves, cancro (exceto carcinoma basocelular) ou sob imunossupressores (exceto corticoides sistémicos de curta duração). IC NYHA 3–4 não estudada: não recomendado. Peso <60 kg: maior risco de insónia. Teofilina: uso concomitante não recomendado. A dose inicial de 250 µg durante 28 dias é subterapêutica e destina-se a melhorar a tolerância. Contém lactose.
- **`intx`** [Desatualizado/incompleto] (RCM/FT 4.5): "A administração do indutor enzimático do citocromo P450 rifampicina provocou a redução da atividade inibitória da PDE4 total em cerca de 60%."
  - Atual: Indutores (rifampicina) reduzem; fluvoxamina, enoxacina e contracetivos com gestodeno aumentam.
  - Proposto: Indutores enzimáticos potentes do CYP450 (rifampicina, fenobarbital, carbamazepina, fenitoína): ↓ eficácia, tratamento não recomendado. Fluvoxamina, cimetidina (CYP1A2/2C19/3A4) e enoxacina (CYP1A2/3A4): ↑ exposição e intolerabilidade persistente (reavaliar o tratamento). Contracetivo oral com gestodeno/etinilestradiol (+17%), eritromicina, cetoconazol e teofilina: sem ajuste de dose (teofilina: uso concomitante não recomendado).
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "O roflumilaste não é recomendado durante a gravidez."
  - Atual: Não recomendado.
  - Proposto: Não recomendado na gravidez (toxicidade reprodutiva em animais; atravessa a placenta em ratos). Mulheres em idade fértil: contraceção eficaz durante o tratamento.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "O roflumilaste não deve ser tomado durante a amamentação."
  - Atual: (campo ausente)
  - Proposto: Excretado no leite em animais; risco para o lactente não excluído: não deve ser tomado durante a amamentação.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://www.ema.europa.eu/pt/documents/product-information/daxas-epar-product-information_pt.pdf
- Conforme: `ind`, `pos` (250 µg 28 dias, depois 500 µg), `ir` (sem ajuste), `ih` (ligeira: precaução; moderada/grave: contraindicado), `ped`, `apres`, `ea` principais (diarreia, perda de peso, náuseas, cefaleia, insónia, alterações psiquiátricas).
- A confirmar / nota: Lacuna em `int`: teofilina (uso concomitante não recomendado, 4.4) e cimetidina; "fluvoxamina" ok.

## Acetilcisteína (`acetilcisteina`, edicao/g05.json)

Fonte: Fluimucil Forte 600 mg comprimidos efervescentes (nreg 62663, 18-09-2025) e Hidonac antídoto 200 mg/mL IV (nreg 58931, 24-10-2019).

- **`ci`** [Desatualizado/incompleto] (RCM/FT 4.3): "No administrar a niños menores de 2 años. / No existen contraindicaciones en el tratamiento de la sobredosis de paracetamol."
  - Atual: Hipersensibilidade (como antídoto, o benefício geralmente supera o risco).
  - Proposto: Hipersensibilidade ao princípio ativo ou aos excipientes. Mucolítico oral: contraindicado em <2 anos. Antídoto IV (sobredosagem de paracetamol): sem contraindicações (o benefício geralmente supera o risco).
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "Se evaluará la administración del medicamento en pacientes asmáticos, con antecedentes de broncoespasmo"
  - Atual: Asma (broncospasmo). Reação anafilactoide IV: parar perfusão, anti-histamínico, retomar mais lentamente.
  - Proposto: Oral: precaução em úlcera péptica ou antecedentes, asma/broncospasmo (suspender se ocorrer) e intolerância à histamina em tratamento prolongado; aumento inicial da expetoração (drenagem postural/aspiração se o doente não expetorar). IV: administração sob supervisão médica estrita; atopia e asma aumentam o risco de reação anafilactoide (vigilância apertada); reação anafilactoide: suspender temporariamente a perfusão, tratamento sintomático (anti-histamínico, corticoide, adrenalina se hipotensão) e retomar mais lentamente. Em crianças, doentes com restrição de fluidos e peso <40 kg há risco de sobrecarga hídrica (hiponatremia, convulsões): seguir os volumes do RCM. O tratamento não impede outras medidas (lavagem gástrica, adsorventes).
- **`intx`** [Desatualizado/incompleto] (RCM/FT 4.5): "El uso concomitante de acetilcisteína y carbamazepina puede dar lugar a niveles subterapéuticos de carbamazepina."
  - Atual: Antitússicos (acumulação de secreções); nitroglicerina (hipotensão, cefaleia); carvão ativado reduz absorção oral.
  - Proposto: Antitússicos e inibidores das secreções brônquicas (anticolinérgicos, anti-histamínicos): acumulação de secreções. Nitroglicerina: hipotensão e cefaleia. Sais de metais (ouro, cálcio, ferro): espaçar as tomas ≥2 h. Alguns antibióticos (anfotericina B, ampicilina sódica, cefalosporinas, tetraciclinas): incompatibilidade física; separar a administração. Carbamazepina: níveis subterapêuticos. Carvão ativado reduz a absorção oral (não consta do RCM; confirmar).
- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "Primera perfusión: Dosis inicial de 150 mg/kg de peso corporal en 200 mL de solución durante 1 hora."
  - Atual: Mucolítico: 600 mg/dia (ou 200 mg 3×/dia).
Intoxicação por paracetamol IV (esquema de 2 sacos/SNAP ou clássico): 150 mg/kg em 1 h, 50 mg/kg em 4 h, 100 mg/kg em 16 h (total 300 mg/kg em 21 h), ou conforme protocolo do CIAV.
  - Proposto: Mucolítico (adultos): 600 mg 1×/dia (comprimido efervescente) ou 200 mg 3×/dia; máx. 600 mg/dia.
Intoxicação por paracetamol (IV): 150 mg/kg em 200 mL durante 1 h; 50 mg/kg em 500 mL durante 4 h; 100 mg/kg em 1 L durante 16 h (total 300 mg/kg em 21 h); peso máx. de cálculo 110 kg; diluir em glicose a 5% (ou NaCl a 0,9%). Iniciar de preferência nas primeiras 8 h (pode ser ineficaz após 15 h) ou conforme protocolo do CIAV (não consta do RCM; confirmar).
- **`ped`** [A confirmar] (RCM/FT 4.2): "Los niños y adolescentes no pueden tomar este medicamento. [FT oral, comprimido efervescente 600 mg]"
  - Atual mantido: Mucolítico 2–7 anos: 200 mg 2×/dia. Intoxicação: mesma dose por kg com volumes ajustados.. Ver nota em A confirmar.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "Como medida de precaución es preferible evitar el uso de Fluimucil durante el embarazo."
  - Atual: Utilizável; indicada na intoxicação por paracetamol.
  - Proposto: Dados limitados. Mucolítico oral: preferível evitar durante a gravidez (avaliar benefício/risco, sob supervisão médica). Antídoto IV: usar após avaliação benefício/risco (indicado na intoxicação por paracetamol).
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "No se puede excluir un riesgo para el lactante."
  - Atual: (campo ausente)
  - Proposto: Desconhece-se se é excretada no leite materno; risco para o lactente não excluído: decidir entre interromper a amamentação ou o tratamento, sob supervisão médica.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/62663/FT_62663.html
- Conforme: `ind`, esquema IV 150/50/100 mg/kg em 1/4/16 h (total 300 mg/kg em 21 h), `ir`, `ih`, `ea` principais, interação com antitússicos e nitroglicerina.
- A confirmar / nota: `ped` (mucolítico 2–7 anos 200 mg 2×/dia): a FT oral consultada (600 mg, adultos) não cobre crianças; as formulações pediátricas não foram consultadas (Fluimucil 200 mg granulado só ≥12 anos). `apres` (Parvolex) e `marcas` não verificados.

## Carbocisteína (`carbocisteina`, edicao/g05.json)

Fonte: Pectox 50 mg/mL solução oral (nreg 51909, 28-05-2022) e Cinfamucol carbocisteína 750 mg sachês (nreg 78816, 27-04-2026).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "Tratamiento coadyuvante de enfermedades respiratorias que cursen con secreción mucosa excesiva o espesa."
  - Atual: Afeções respiratórias com hipersecreção brônquica (DPOC, bronquite).
  - Proposto: Tratamento coadjuvante de doenças respiratórias com secreção mucosa excessiva ou espessa (DPOC e doenças associadas: bronquite, enfisema, atelectasia, bronquiectasias, bronquite asmática; pneumoconiose; fibrose quística). Sachês de 750 mg: alívio sintomático em afeções das vias respiratórias superiores com excesso de secreção mucosa (≥12 anos).
- **`ci`** [Desatualizado/incompleto] (RCM/FT 4.3): "Ulcera gastroduodenal activa. Niños menores de 2 años."
  - Atual: Úlcera péptica ativa.
  - Proposto: Hipersensibilidade ao princípio ativo ou aos excipientes; úlcera gastroduodenal ativa; crianças <2 anos.
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "Pacientes asmáticos o con otra insuficiencia respiratoria grave, ya que puede aumentar la obstrucción de las vías respiratorias."
  - Atual: Antecedentes de úlcera. Crianças <2 anos: contraindicada (conforme RCM europeu de mucolíticos).
  - Proposto: Antecedentes de úlcera gastroduodenal: avaliar a situação clínica. Asma ou insuficiência respiratória grave: pode aumentar a obstrução das vias aéreas. Possível hipotiroidismo transitório em doentes com função tiroideia comprometida. O aumento inicial da expetoração atenua-se rapidamente. Reavaliar se sem melhoria após 5 dias. Excipientes (corantes, parabenos, sódio) variam consoante a formulação.
- **`ea`** [Desatualizado/incompleto] (RCM/FT 4.8): "Muy raras: broncoespasmo, en este caso se recomienda suspender la medicación y consultar al médico."
  - Atual: Náuseas, diarreia, epigastralgia; hemorragia GI (rara).
  - Proposto: Pouco frequentes: desconforto digestivo (gastralgia, náuseas, diarreia), sobretudo com doses altas. Raros: hipersensibilidade com urticária. Muito raros: broncospasmo (suspender). Hemorragia gastrointestinal (rara): não consta da FT consultada; confirmar.
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "Niños de 2 a 5 años: 2,5 ml (125 mg de carbocisteína) cada 6-12 horas."
  - Atual: <2 anos: contraindicada. 2–5 anos: 62,5–125 mg 4×/dia; 6–12 anos: 250 mg 3×/dia.
  - Proposto: <2 anos: contraindicada. 2–5 anos: 125 mg (2,5 mL de xarope 50 mg/mL) cada 6–12 h; 6–12 anos: 250 mg (5 mL) 3×/dia. Sachês de 750 mg: ≥12 anos.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "se recomienda evitar la administración de este medicamento durante el embarazo y la lactancia"
  - Atual: Evitar no 1.º trimestre.
  - Proposto: Evitar durante a gravidez (ausência de dados experimentais/estudos adequados em grávidas).
- **`al`** [A confirmar] (RCM/FT 4.6): "Pectox: evitar na lactação; Cinfamucol sachês: sem dados, risco potencial para o lactente considerado desprezável (as duas FT divergem)"
  - Atual mantido: (campo ausente). Ver nota em A confirmar.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/51909/FT_51909.html
- Conforme: `pos` (750 mg 3×/dia, reduzir para 1,5 g/dia), `ir`/`ih` (FT sem ajuste), `ped` (6–12 anos 250 mg 3×/dia).
- A confirmar / nota: `al`: as duas FT divergem (Pectox: evitar; Cinfamucol: risco desprezável). Cápsulas de 375 mg não consultadas.

## Ambroxol (`ambroxol`, edicao/g05.json)

Fonte: Mucosan 6 mg/mL xarope (nreg 68110, 08-10-2026).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "Reducción de la viscosidad de las secreciones mucosas, facilitando su expulsión, en procesos catarrales y gripales, para adultos y niños a partir de 2 años."
  - Atual: Mucolítico em afeções broncopulmonares; dor de garganta aguda (pastilhas).
  - Proposto: Redução da viscosidade das secreções mucosas, facilitando a sua expulsão, em processos catarrais e gripais (adultos e crianças ≥2 anos); dor de garganta aguda (pastilhas; forma não coberta pela FT consultada; confirmar).
- **`ci`** [Desatualizado/incompleto] (RCM/FT 4.3): "Este medicamento está contraindicado en niños menores de 2 años."
  - Atual: Hipersensibilidade.
  - Proposto: Hipersensibilidade ao ambroxol ou aos excipientes; crianças <2 anos.
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "En niños de 2 a 6 años se debería evaluar la relación beneficio-riesgo."
  - Atual: Suspender se exantema progressivo. <2 anos: evitar.
  - Proposto: Suspender se exantema progressivo (reações cutâneas graves: eritema multiforme, SSJ/NET, PEGA). IR grave (acumulação de metabolitos hepáticos) ou hepatopatia grave: usar só após consulta médica. 2–6 anos: avaliar a relação benefício-risco. Reavaliar se sem melhoria em 5 dias. Excipientes (ácido benzoico, propilenoglicol) variam com a formulação.
- **`pos`** [A confirmar] (RCM/FT 4.2): "Adultos: 10 ml (60 mg de ambroxol hidrocloruro), 2 veces al día (cada 12 horas), lo que significa un máximo diario de 120 mg [xarope 6 mg/mL; a ficha refere comprimidos de 30 mg]"
  - Atual mantido: 30 mg 3×/dia durante 2–3 dias, depois 30 mg 2×/dia.. Ver nota em A confirmar.
- **`ir`** [Desatualizado/incompleto] (RCM/FT 4.2): "en caso de insuficiencia renal grave cabe esperar la acumulación de los metabolitos hepáticos de ambroxol"
  - Atual: Precaução em IR grave.
  - Proposto: IR grave: acumulação de metabolitos hepáticos; usar só sob supervisão médica, podendo reduzir-se a dose ou alargar o intervalo.
- **`ih`** [Desatualizado/incompleto] (RCM/FT 4.2): "se administrará el medicamento sólo bajo supervisión médica y se podrá reducir la dosis o aumentar los intervalos"
  - Atual: Precaução.
  - Proposto: Hepatopatia grave: usar só sob supervisão médica, podendo reduzir-se a dose ou alargar o intervalo.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "no se recomienda el uso de Mucosan durante la lactancia"
  - Atual: (campo ausente)
  - Proposto: Excretado no leite em animais; não são de esperar efeitos no lactente, mas o uso não é recomendado durante a amamentação.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/68110/FT_68110.html
- Conforme: `ped` (2–5 anos 7,5 mg 3×/dia; 6–12 anos 15 mg 2–3×/dia), `gr` (evitar sobretudo no 1.º trimestre), `ea` principais, `intx`.
- A confirmar / nota: `pos` da ficha refere comprimidos de 30 mg (3×/dia 2–3 dias, depois 2×/dia), a FT consultada é de xarope (adultos 60 mg 2×/dia, máx. 120 mg/dia): formulação diferente. Pastilhas 20 mg e comprimidos não consultados. `marcas` "Bisolvon Linctus (confirmar)" pendente.

## Dextrometorfano (`dextrometorfano`, edicao/g05.json)

Fonte: Cinfatos antitússico 15 mg solução oral em sachês (nreg 78764, 27-10-2025).

- **`ci`** [Erro clínico] (RCM/FT 4.3): "Tratamiento concomitante o en las 2 semanas precedentes, con: Antidepresivos inhibidores de la monoaminooxidasa (IMAO). Antidepresivos inhibidores de la recaptación de la serotonina (ISRS). Bupropión. Linezolid. Procarbazina. Selegilina"
  - Atual: IMAO nos 14 dias anteriores; insuficiência respiratória; asma aguda; <6 anos (conforme RCM).
  - Proposto: Hipersensibilidade; tosse asmática; DPOC; tosse produtiva; insuficiência respiratória ou pneumonia; tratamento concomitante ou nas 2 semanas anteriores com IMAO, ISRS, bupropiom, linezolida, procarbazina ou selegilina; crianças <12 anos (FT dos sachês de 15 mg; outras formulações pediátricas: confirmar no RCM).
- **`prec`** [Desatualizado/incompleto] (RCM/FT 4.4): "No utilizar este medicamento en caso de tos persistente o crónica, como la debida al tabaco"
  - Atual: Metabolizado pelo CYP2D6 (fluoxetina, paroxetina aumentam). Potencial de abuso.
  - Proposto: Metabolizado pelo CYP2D6 (10% de metabolizadores lentos; inibidores como fluoxetina e paroxetina aumentam os níveis). Potencial de abuso e dependência (cautela em adolescentes, adultos jovens e antecedentes de abuso de substâncias). Não usar em tosse persistente ou crónica (ex.: tabagismo), em doentes sedados, debilitados ou acamados, nem em dermatite atópica (libertação de histamina). Síndrome serotoninérgica com agentes serotoninérgicos. Doença hepática ou renal: avaliar benefício/risco.
- **`intx`** [Desatualizado/incompleto] (RCM/FT 4.5): "Antiarrítmicos (amiodarona o quinidina). Aumentan las concentraciones plasmáticas de dextrometorfano pudiendo alcanzarse niveles tóxicos."
  - Atual: IMAO (contraindicado); ISRS e outros serotoninérgicos; inibidores do CYP2D6.
  - Proposto: IMAO, ISRS, bupropiom, linezolida, procarbazina, selegilina: contraindicados (síndrome serotoninérgica). Inibidores do CYP2D6 (fluoxetina, paroxetina, haloperidol, amiodarona, quinidina) e coxibes: ↑ níveis de dextrometorfano. Depressores do SNC: potenciação. Expetorantes e mucolíticos (acetilcisteína): risco de obstrução por inibição da tosse.
- **`ir`** [Desatualizado/incompleto] (RCM/FT 4.4): "En pacientes con enfermedades hepáticas o renales debe tenerse en cuenta la relación beneficio/riesgo"
  - Atual: Sem ajuste.
  - Proposto: Doença renal: avaliar a relação benefício/risco (metabolismo pode estar alterado); sem ajuste de dose definido.
- **`ped`** [A confirmar] (RCM/FT 4.2): "Niños entre 2-11 años: No administrar a esta población, debido a que el sobre no tiene la dosis correspondiente a estas edades. [FT sachê 15 mg]"
  - Atual mantido: 6–12 anos: 7,5–15 mg cada 6–8 h (máx. 60 mg/dia).. Ver nota em A confirmar.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "no se recomienda la administración de este medicamento"
  - Atual: (campo ausente)
  - Proposto: Sem dados de excreção no leite; evidência sugere risco mínimo para o lactente, mas a administração na amamentação não é recomendada.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/78764/FT_78764.html
- Conforme: `ind` (tosse seca não produtiva), `pos` (15–30 mg cada 6–8 h, máx. 120 mg/dia), `ih` (precaução), `gr` (usar só se necessário), `ea` (tonturas, sonolência, náuseas, síndrome serotoninérgica).
- A confirmar / nota: A FT é de sachês de 15 mg para ≥12 anos; xarope, pastilhas e doses pediátricas não cobertos. Contraindicação com ISRS: é específica desta FT (Espanha); confirmar no RCM português e nas formulações pediátricas. `marcas` "Tussilene (confirmar)" pendente.

## Levodropropizina (`levodropropizina`, edicao/g05.json)

Fonte: Tossevo 6 mg/mL xarope (nreg 79427, 15-09-2023).

- **`ci`** [Desatualizado/incompleto] (RCM/FT 4.3): "Pacientes que sufren broncorrea o con la función mucociliar afectada (síndrome de Kartagener, discinesia del cilio bronquial). Embarazo y lactancia. Niños menores de 2 años."
  - Atual: Hipersecreção brônquica; função mucociliar reduzida (Kartagener, discinesia ciliar); IH grave; <2 anos; gravidez e aleitamento.
  - Proposto: Hipersensibilidade ao princípio ativo ou aos excipientes; broncorreia ou função mucociliar afetada (síndrome de Kartagener, discinesia ciliar); gravidez e amamentação; crianças <2 anos; IH grave (não consta da FT espanhola, que recomenda avaliar o uso na IH/IR; confirmar).
- **`ih`** [A confirmar] (RCM/FT 4.4): "Se debe evaluar la administración a pacientes: Con fallos hepáticos y renales"
  - Atual mantido: Contraindicada em IH grave.. Ver nota em A confirmar.
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "Niños de 2 -6 años: Solo bajo control médico. [...] 1 mg por kg/toma, cada 6-8 horas. No más de 3 tomas en 24 horas."
  - Atual: >2 anos: 1 mg/kg/dose até 3×/dia.
  - Proposto: <2 anos: contraindicada. 2–6 anos: só sob controlo médico. ≥6 anos: 1 mg/kg/toma cada 6–8 h, máx. 3 tomas em 24 h (máx. 60 mg por toma).
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "La levodropropizina se excreta en la leche materna."
  - Atual: (campo ausente)
  - Proposto: Contraindicada: levodropropizina é excretada no leite materno (desaconselha-se o uso durante a amamentação).
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/79427/FT_79427.html
- Conforme: `ind`, `pos` (60 mg até 3×/dia, intervalo ≥6 h, máx. 7 dias), `ir`, `gr` (contraindicada), `intx` (sedativos), `ea`.
- A confirmar / nota: Gotas 60 mg/mL e `marcas` Levotuss não consultadas (a FT é de outro medicamento com a mesma substância).

## Codeína (`codeina`, edicao/g05.json)

Fonte: Codeisan 28,7 mg comprimidos (nreg 1778, 20-11-2026).

- **`ind`** [Desatualizado/incompleto] (RCM/FT 4.1): "Tratamiento del dolor moderado agudo en pacientes mayores de 12 años de edad cuando no se considere aliviado por otros analgésicos como paracetamol o ibuprofeno"
  - Atual: Tosse seca persistente (curta duração); dor ligeira a moderada (em associação com paracetamol).
  - Proposto: Tosse improdutiva; dor aguda moderada em ≥12 anos quando não aliviada por outros analgésicos como paracetamol ou ibuprofeno (codeína em monofármaco); dor ligeira a moderada em associação com paracetamol (não consta da FT de codeína isolada; confirmar).
- **`ci`** [Erro clínico] (RCM/FT 4.3): "En todos los pacientes pediátricos (0-18 años de edad) que se sometan a tonsilectomía y/o adenoidectomía para el tratamiento del síndrome de apnea obstructiva del sueño"
  - Atual: <12 anos; 12–18 anos após amigdalectomia/adenoidectomia por apneia do sono; metabolizadores ultrarrápidos do CYP2D6; aleitamento; insuficiência respiratória; asma aguda.
  - Proposto: Hipersensibilidade à codeína ou derivados; DPOC, ataques agudos de asma e depressão respiratória; íleo paralítico ou em risco; diarreia associada a colite pseudomembranosa ou por intoxicação; todos os doentes pediátricos (0–18 anos) submetidos a amigdalectomia e/ou adenoidectomia por síndrome de apneia obstrutiva do sono; <12 anos (tosse); amamentação; metabolizadores ultrarrápidos do CYP2D6.
- **`pos`** [Desatualizado/incompleto] (RCM/FT 4.2): "La duración total del tratamiento se debe limitar a 3 días"
  - Atual: Tosse: 15–30 mg cada 6–8 h (máx. 120 mg/dia). Dor: 30–60 mg cada 6 h (máx. 240 mg/dia).
  - Proposto: Tosse: 15–30 mg cada 6–8 h (máx. 120 mg/dia).
Dor: 30–60 mg cada 6 h (máx. 240 mg/dia).
Todas as indicações: dose eficaz mais baixa durante o menor tempo possível; intervalos ≥6 h, máx. 4 tomas/dia; duração do tratamento limitada a 3 dias (dor); idosos: reduzir a dose máxima diária e alargar o intervalo. Doses por toma da FT consultada (comprimidos de 28,7 mg): 1 comprimido cada 6 h, até 2 por toma na dor (máx. 6 comprimidos/24 h); outras formulações: confirmar.
- **`ped`** [Desatualizado/incompleto] (RCM/FT 4.2): "La codeína está contraindicada en niños menores de 12 años para el tratamiento sintomático de la tos"
  - Atual: Contraindicada <12 anos.
  - Proposto: Tosse: contraindicada <12 anos; 12–18 anos: não recomendada se função respiratória alterada. Dor: só ≥12 anos (0,5–1 mg/kg; máx. 240 mg/dia). Contraindicada (0–18 anos) após amigdalectomia/adenoidectomia por apneia obstrutiva do sono.
- **`gr`** [Desatualizado/incompleto] (RCM/FT 4.6): "No se recomienda el uso de codeína durante el primer trimestre de embarazo."
  - Atual: Evitar no 3.º trimestre e no aleitamento (contraindicado).
  - Proposto: Não recomendada no 1.º trimestre (só se não existirem alternativas mais seguras). Pode prolongar o parto; perto do parto e com doses altas: depressão respiratória neonatal (vigiar o recém-nascido; naloxona se grave); uso regular: dependência física fetal e síndrome de abstinência neonatal. Contraindicada na amamentação.
- **`al`** [Desatualizado/incompleto] (RCM/FT 4.6): "La codeína está contraindicada en mujeres durante la lactancia (ver sección 4.3)."
  - Atual: (campo ausente)
  - Proposto: Contraindicada na amamentação (em metabolizadores ultrarrápidos do CYP2D6 o metabolito ativo, morfina, atinge níveis mais altos no leite, com risco de toxicidade no lactente).
- **`ir`** [A confirmar] (RCM/FT 4.4): "Este medicamento se debe administrar con precaución en pacientes con deterioro de la función cardiaca, hepática o renal"
  - Atual mantido: Reduzir dose ou alargar intervalo; evitar em IR grave.. Ver nota em A confirmar.
- **`ih`** [A confirmar] (RCM/FT 4.4): "Este medicamento se debe administrar con precaución en pacientes con deterioro de la función cardiaca, hepática o renal"
  - Atual mantido: Evitar em IH grave.. Ver nota em A confirmar.
- **`fonte`/`rcm`** [Formato]: proposto `rcm` = https://cima.aemps.es/cima/dochtml/ft/1778/FT_1778.html
- Conforme: `ea` (obstipação, náuseas, sonolência, depressão respiratória), `intx` (benzodiazepinas, depressores do SNC, inibidores do CYP2D6).
- A confirmar / nota: Xarope Codeisan (nreg 5255) e associações com paracetamol (Dolocatil Codeína, etc.) não consultados; doses em mg de fosfato vs base a confirmar. `marcas` "Codipront (confirmar)" pendente. `ir`/`ih`: a FT só refere precaução.

## Resumo em números

- Fichas revistas: 21 (1 em index.html, 20 em edicao/g05.json); com FT/RCM: 21; sem fonte: 0; todas não validadas por revisor clínico.
- Entradas propostas: 168 (Erro clínico 5, Desatualizado/incompleto 112, Formato 42, A confirmar 9).
- Campos ausentes preenchidos: `al` em 20 fichas (nenhuma tinha; carbocisteína fica A confirmar), `fonte`/`rcm` em 21, `intx` em salbutamol, montelucaste, acetilcisteína, dextrometorfano e roflumilaste (revistos).
- Fontes: EMA 2 (Anoro, Daxas); CIMA 19 fichas (25 fichas técnicas consultadas).
- Marcas "(confirmar)" pendentes: teofilina (Theo-Dur), ambroxol (Bisolvon Linctus), dextrometorfano (Tussilene), codeína (Codipront).
- Interações (`int`), só relato: alvo composto "diuretico, corticoide" em salbutamol (provavelmente não resolve); lacunas: montelucaste (gemfibrozilo), roflumilaste (teofilina, cimetidina), umeclidínio-vilanterol (hipocaliemia com xantinas/corticoides/diuréticos), dextrometorfano (bupropiom, amiodarona/quinidina, haloperidol, acetilcisteína). Alvos `antitussico`, `benzodiazepina`, `macrolido`, `litio` estão fora do vocabulário de tags listado. Simetria das interações graves (teofilina/aminofilina ↔ ciprofloxacina/fluvoxamina; fluticasona-salmeterol ↔ inibidores CYP3A4; dextrometorfano ↔ IMAO; codeína ↔ benzodiazepinas) não verificada nas fichas dos outros fármacos.

## Propostas (JSON)

```json
[
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Alívio do broncoespasmo na asma e DPOC; hipercaliemia (nebulizado).",
  "proposto": "Alívio (medicação de resgate) do broncospasmo na asma e noutras situações de obstrução reversível das vias aéreas (incluindo DPOC); profilaxia do broncospasmo induzido pelo exercício ou por alergénio conhecido e inevitável; broncospasmo grave resistente ao tratamento habitual (nebulização); hipercaliemia (nebulizado; não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Medicación de rescate en el asma leve, moderada o grave; Profilaxis de broncoespasmo inducido por ejercicio físico",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "100–200 µg em SOS.\nCrise: 4–10 inalações com câmara expansora cada 20 min na 1.ª hora.\nNebulização: 2,5–5 mg.",
  "proposto": "Broncospasmo agudo: 100–200 µg em SOS (em uso a pedido, não mais de 4×/dia).\nProfilaxia (exercício ou alergénio): 200 µg antes da exposição.\nTerapêutica crónica: 200 µg até 4×/dia.\nCrise: 4–10 inalações com câmara expansora cada 20 min na 1.ª hora (não consta do RCM; confirmar).\nNebulização intermitente: 2,5–5 mg diluídos em soro fisiológico (2–2,5 mL), até 4×/dia; alguns doentes necessitam até 10 mg.",
  "rcm_secao": "4.2",
  "citacao": "La dosis habitual: 200 microgramos hasta cuatro veces al día",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "100–200 µg em SOS; crise 2–10 inalações com câmara.",
  "proposto": "<12 anos: 100 µg em SOS (até 200 µg se necessário); profilaxia 100 µg (até 200 µg) antes do exercício; terapêutica crónica até 200 µg 4×/dia. ≥12 anos: dose do adulto.\nNebulização: 2,5 mg diluídos (até 5 mg se >18 meses); eficácia incerta <18 meses.\nCrise: 2–10 inalações com câmara (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "La dosis habitual en niños menores de 12 años: 100 microgramos. La dosis puede aumentarse hasta 200 microgramos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Hipersensibilidade ao salbutamol.",
  "proposto": "Hipersensibilidade ao salbutamol ou aos excipientes. Formas orais e inaladas contraindicadas para deter o trabalho de parto prematuro não complicado ou a ameaça de aborto.",
  "rcm_secao": "4.3",
  "citacao": "contraindicado para detener el parto prematuro no complicado o la amenaza de aborto",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "ea",
  "atual": "Tremor, taquicardia, palpitações, hipocaliemia.",
  "proposto": "Frequentes: tremor, cefaleia, taquicardia. Pouco frequentes: palpitações, cãibras musculares, irritação da boca e garganta. Raros: hipocaliemia (potencialmente grave), vasodilatação periférica. Muito raros: arritmias (incl. fibrilhação auricular), broncospasmo paradoxal, hipersensibilidade (angioedema, urticária, hipotensão), hiperatividade. Frequência desconhecida: isquemia miocárdica.",
  "rcm_secao": "4.8",
  "citacao": "Raras: hipocalemia. Muy raras: broncoespasmo paradójico. Desconocida: isquemia miocárdica",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Na asma não se recomenda SABA isolado: preferir terapêutica com corticoide inalado.",
  "proposto": "Uso crescente de SABA indica agravamento do controlo da asma: reavaliar o tratamento (considerar iniciar ou aumentar corticoide). Reavaliar quem usa >2×/semana a pedido (sem contar a profilaxia do exercício). Hipocaliemia potencialmente grave, sobretudo com via parentérica ou nebulizada e na asma aguda grave (potenciada por xantinas, corticoides, diuréticos e hipoxia). Precaução na tirotoxicose, doença cardíaca (isquemia miocárdica) e diabetes (hiperglicemia). Broncospasmo paradoxal: tratar com alternativa. Pode dar positivo em controlo antidopagem. Na asma não se recomenda SABA isolado: preferir terapêutica com corticoide inalado (não consta do RCM; confirmar).",
  "rcm_secao": "4.4",
  "citacao": "El tratamiento con agonistas β2 puede producir una hipocalemia potencialmente grave, principalmente tras la administración de presentaciones parenterales y nebulizadas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "intx",
  "atual": "",
  "proposto": "Bloqueadores beta não seletivos (propranolol): normalmente não prescrever em conjunto. Xantinas, corticoides e diuréticos: potenciam a hipocaliemia, sobretudo na asma aguda grave. Não está contraindicado em doentes sob IMAO.",
  "rcm_secao": "4.4/4.5",
  "citacao": "Salbutamol y los fármacos β-bloqueantes no selectivos, como propranolol, normalmente no deben ser prescritos conjuntamente",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Pode ser usado.",
  "proposto": "Usar só se o benefício esperado para a mãe superar o risco para o feto (toxicidade reprodutiva em animais; casos isolados de anomalias congénitas sem relação causal estabelecida). Contraindicado como tocolítico (ver contraindicações).",
  "rcm_secao": "4.6",
  "citacao": "Solamente debe considerarse la administración de fármacos durante el embarazo si el beneficio esperado para la madre es mayor que cualquier posible riesgo para el feto",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Provavelmente excretado no leite: não recomendado em lactantes, salvo se o benefício esperado superar o risco; desconhece-se o efeito no recém-nascido.",
  "rcm_secao": "4.6",
  "citacao": "no se recomienda su utilización en madres lactantes, a no ser que los beneficios esperados sean mayores que cualquier posible riesgo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-ipratropio",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "Broncospasmo na DPOC; exacerbação de asma grave (associado a agonista β2 de curta ação); rinorreia (formulação nasal).",
  "proposto": "Broncospasmo associado a DPOC (inalador: manutenção; nebulização: adultos e crianças >12 anos); em associação com agonista β2 inalado no broncospasmo agudo da DPOC ou obstrução reversível das vias aéreas, quando a monoterapia com β2 não dá broncodilatação ótima. Exacerbação de asma grave (associado a agonista β2 de curta ação; não consta do RCM; confirmar). Rinorreia (formulação nasal; as FT consultadas não cobrem a forma nasal; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento del broncoespasmo asociado a enfermedades pulmonares obstructivas crónicas en adultos y niños mayores de 12 años",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-ipratropio",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "Inalador: 2–4 inalações 3–4×/dia.\nNebulização em exacerbação: 0,5 mg cada 20 min na 1.ª hora (com salbutamol), depois cada 4–6 h.",
  "proposto": "Inalador (20 µg/dose): 2 inalações 4×/dia; máx. 12 inalações (240 µg) por dia.\nNebulização, manutenção: 1 dose unitária 3–4×/dia.\nBroncospasmo agudo (adultos e >12 anos): 1 dose unitária em associação com agonista β2 inalado, repetível até estabilização; doses >2 mg/dia só sob supervisão médica.\nEsquema de urgência: 0,5 mg cada 20 min na 1.ª hora (com salbutamol), depois cada 4–6 h (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "no debe rebasarse una dosis diaria total de 12 inhalaciones (equivalente a 240 microgramos de bromuro de ipratropio anhidro)",
  "classe": "Erro clínico"
 },
 {
  "id": "brometo-de-ipratropio",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "Exacerbação de asma: 0,25 mg (<12 anos) ou 0,5 mg nebulizado cada 20 min até 3 doses.",
  "proposto": "Inalador: >6 anos, dose do adulto (2 inalações 4×/dia; máx. 12 inalações/dia), sob supervisão de um adulto. Nebulização em dose unitária: >12 anos (dose do adulto). Exacerbação de asma: 0,25 mg (<12 anos) ou 0,5 mg nebulizado cada 20 min até 3 doses (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "Para los adultos y niños mayores de 6 años se recomienda el siguiente esquema de dosificación: 2 inhalaciones",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-ipratropio",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "Hipersensibilidade à atropina e derivados.",
  "proposto": "Hipersensibilidade ao ipratrópio, à atropina e derivados ou aos excipientes. Não indicado em monoterapia no tratamento inicial de episódios agudos de broncospasmo que exijam resposta rápida.",
  "rcm_secao": "4.3",
  "citacao": "No está indicado como monofármaco en el tratamiento inicial de episodios agudos de broncoespasmo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-ipratropio",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Glaucoma de ângulo fechado, hiperplasia prostática.",
  "proposto": "Precaução na predisposição para glaucoma de ângulo fechado e na obstrução do trato urinário de saída (hiperplasia prostática, obstrução do colo vesical). Evitar contacto da solução nebulizada com os olhos (usar bocal). Pode causar broncospasmo paradoxal (suspender e substituir) e reações de hipersensibilidade imediata. Fibrose quística: maior propensão a alterações da motilidade gastrointestinal.",
  "rcm_secao": "4.4",
  "citacao": "Atrovent debe ser administrado con precaución en pacientes con predisposición al glaucoma de ángulo estrecho",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-ipratropio",
  "ficheiro": "edicao/g05.json",
  "campo": "ea",
  "atual": "Boca seca, cefaleia, tosse; retenção urinária; glaucoma agudo de ângulo fechado se nebulizado para os olhos (usar bocal).",
  "proposto": "Frequentes: cefaleia, tonturas, tosse, irritação da garganta, boca seca, náuseas, alterações da motilidade gastrointestinal. Pouco frequentes: hipersensibilidade/anafilaxia, angioedema, visão turva, midríase, ↑PIO, glaucoma, halos visuais, palpitações, taquicardia supraventricular, diarreia, obstipação, vómitos, retenção urinária. Raros: fibrilhação auricular, broncospasmo (incl. paradoxal), laringospasmo, edema faríngeo, perturbação da acomodação. Glaucoma agudo de ângulo fechado se a solução nebulizada contactar o olho (usar bocal).",
  "rcm_secao": "4.8",
  "citacao": "Poco frecuentes: visión borrosa, midriasis, aumento de la presión intraocular, glaucoma, dolor ocular, halos visuales",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-ipratropio",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Usar se necessário.",
  "proposto": "Segurança na gravidez não estabelecida: avaliar o benefício face ao risco para o feto (estudos pré-clínicos sem efeitos embriotóxicos nem teratogénicos).",
  "rcm_secao": "4.6",
  "citacao": "No se ha establecido la seguridad de Atrovent durante el embarazo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-ipratropio",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite materno; improvável que o lactente ingira quantidades significativas por via inalatória; usar com precaução.",
  "rcm_secao": "4.6",
  "citacao": "Sin embargo se debe administrar con precaución a mujeres en periodo de lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-tiotropio",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "DPOC (manutenção); asma (Respimat, adjuvante em doentes com exacerbações sob CI + LABA).",
  "proposto": "DPOC: broncodilatador de manutenção para alívio dos sintomas (HandiHaler e Respimat). Asma (Respimat): broncodilatador adicional de manutenção em doentes com ≥6 anos com asma grave e pelo menos uma exacerbação grave no ano anterior.",
  "rcm_secao": "4.1",
  "citacao": "pacientes a partir de 6 años con asma grave que hayan experimentado al menos una exacerbación grave de asma en el año anterior",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-tiotropio",
  "ficheiro": "edicao/g05.json",
  "campo": "ir",
  "atual": "ClCr ≤50: vigiar (eliminação renal).",
  "proposto": "ClCr >50: dose habitual; ≤50: usar só se o benefício esperado superar o risco potencial (↑ concentração plasmática) e vigiar efeitos anticolinérgicos; sem experiência de longo prazo na IR grave.",
  "rcm_secao": "4.4",
  "citacao": "sólo debe utilizarse si el beneficio esperado supera el riesgo potencial",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-tiotropio",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "Hipersensibilidade à atropina e derivados.",
  "proposto": "Hipersensibilidade ao tiotrópio, à atropina ou seus derivados (ipratrópio, oxitrópio) ou aos excipientes.",
  "rcm_secao": "4.3",
  "citacao": "Hipersensibilidad al bromuro de tiotropio o a alguno de los excipientes incluidos en la sección 6.1 o a la atropina o a sus derivados",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-tiotropio",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Glaucoma de ângulo fechado, retenção urinária. Não usar como terapêutica de alívio.",
  "proposto": "Não usar como terapêutica de alívio nem no tratamento inicial de episódios agudos de broncospasmo (usar agonista β2 de ação rápida). Precaução em glaucoma de ângulo fechado, hiperplasia prostática ou obstrução do colo vesical; evitar contacto do aerossol com os olhos. Precaução com EM <6 meses, arritmia instável ou potencialmente fatal, ou internamento por IC NYHA III–IV no último ano. Na asma, manter o corticoide inalado (nunca em monoterapia). Possível broncospasmo induzido pela inalação e hipersensibilidade imediata. Boca seca prolongada associada a cáries.",
  "rcm_secao": "4.4",
  "citacao": "debe utilizarse con precaución en pacientes con glaucoma de ángulo estrecho, hiperplasia prostática u obstrucción del cuello de la vejiga",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-tiotropio",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Dados muito limitados; como medida de precaução, preferível evitar durante a gravidez.",
  "rcm_secao": "4.6",
  "citacao": "es preferible evitar el uso de Spiriva Respimat durante el embarazo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "brometo-de-tiotropio",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite humano (pequenas quantidades em roedores); uso não recomendado na amamentação, salvo se o benefício superar o risco.",
  "rcm_secao": "4.6",
  "citacao": "el uso de Spiriva Respimat no se recomienda durante la lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "umeclidinio-vilanterol",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Doença cardiovascular grave, glaucoma, retenção urinária. Não usar na asma sem corticoide.",
  "proposto": "Não usar na asma (não estudado). Não se destina ao tratamento de episódios agudos de broncospasmo; broncospasmo paradoxal: suspender e instituir alternativa. Precaução em doença cardiovascular grave, glaucoma de ângulo fechado, retenção urinária, perturbações convulsivas e tirotoxicose; hipocaliemia (com xantinas, corticoides, diuréticos não poupadores de K) e hiperglicemia (vigiar a glicemia em diabéticos). Contém lactose.",
  "rcm_secao": "4.4",
  "citacao": "Este medicamento não deve ser utilizado em doentes com asma uma vez que não foi estudado nesta população de doentes.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "umeclidinio-vilanterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ea",
  "atual": "Infeções respiratórias altas, cefaleia, tosse, faringite, obstipação, boca seca; taquicardia; retenção urinária.",
  "proposto": "Frequentes: nasofaringite, sinusite, faringite, infeção respiratória alta, infeção urinária, cefaleia, tosse, dor orofaríngea, obstipação, boca seca. Pouco frequentes: erupção cutânea, tremor, disgeusia, disfonia, fibrilhação auricular, taquicardia (incl. supraventricular), palpitações, espasmos musculares. Raros: anafilaxia/angioedema/urticária, visão turva, glaucoma, ↑PIO, broncospasmo paradoxal, retenção urinária, disúria.",
  "rcm_secao": "4.8",
  "citacao": "Retenção urinária Raros; Obstipação Frequentes; Boca seca Frequentes",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "umeclidinio-vilanterol",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se o umeclidínio ou o vilanterol são excretados no leite humano; risco para o lactente não pode ser excluído: decidir entre suspender a amamentação ou a terapêutica.",
  "rcm_secao": "4.6",
  "citacao": "Não pode ser excluído qualquer risco para os recém-nascidos/lactentes.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "Asma (sempre associado a corticoide inalado); DPOC (manutenção).",
  "proposto": "Asma persistente moderada a grave, como tratamento complementar de corticoide inalado (broncodilatador de manutenção); profilaxia do broncospasmo induzido por alergénios inalados, ar frio ou exercício; DPOC (broncodilatador de manutenção).",
  "rcm_secao": "4.1",
  "citacao": "Profilaxis del broncoespasmo inducido por alérgenos inhalados, aire frío o ejercicio",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "12 µg 2×/dia (máx. 48 µg/dia na asma; 24 µg na DPOC).",
  "proposto": "Asma (sempre como adjuvante de corticoide inalado): 12 µg 2×/dia; em casos mais graves até 24 µg 2×/dia (máx. 48 µg/dia).\nProfilaxia do broncospasmo (alergénio, ar frio, exercício): 12 µg ≥15 min antes; 24 µg se antecedentes de broncospasmo grave.\nDPOC (manutenção): 12 µg 2×/dia; em casos mais graves 24 µg 2×/dia.",
  "rcm_secao": "4.2",
  "citacao": "En casos más graves pueden administrarse 2 cápsulas inhaladas dos veces al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Não estudado na insuficiência renal; usar com precaução.",
  "rcm_secao": "4.2",
  "citacao": "No se ha estudiado el uso de formoterol en pacientes con insuficiencia renal.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ih",
  "atual": "Sem ajuste.",
  "proposto": "Não estudado na insuficiência hepática; usar com precaução.",
  "rcm_secao": "4.2",
  "citacao": "No se ha estudiado el uso de formoterol en pacientes con insuficiencia hepática.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "≥6 anos: 12 µg 2×/dia (com corticoide).",
  "proposto": "Asma ≥6 anos: 12 µg 2×/dia (máx. 24 µg/dia), sempre com corticoide inalado (dos 6 aos 12 anos preferir associação CI + LABA). Profilaxia do broncospasmo: 12 µg ≥15 min antes da exposição/exercício. <6 anos: não recomendado. DPOC: sem utilização relevante <18 anos.",
  "rcm_secao": "4.2",
  "citacao": "La dosis máxima recomendada es de 2 cápsulas (24 microgramos de formoterol) al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Usar se necessário (com corticoide inalado na asma).",
  "proposto": "Dados limitados: usar só se o benefício esperado justificar o risco potencial para o feto; pode inibir o trabalho de parto (efeito relaxante da musculatura uterina).",
  "rcm_secao": "4.6",
  "citacao": "Formoterol se debe usar durante el embarazo solo si el beneficio esperado justifica el riesgo potencial para el feto.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite humano (excretado no leite de rata): ponderar o benefício da amamentação face à necessidade clínica do tratamento.",
  "rcm_secao": "4.6",
  "citacao": "Se desconoce si el formoterol se transfiere a la leche materna.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "50 µg 2×/dia.",
  "proposto": "50 µg 2×/dia; em obstrução mais grave, até 2 inalações de 50 µg 2×/dia (aumento de dose só sob supervisão médica). Início de ação em 10–20 min: não usar no alívio de sintomas agudos.",
  "rcm_secao": "4.2",
  "citacao": "En pacientes con obstrucción respiratoria más grave, hasta dos inhalaciones de 50 microgramos de salmeterol, dos veces al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Na asma nunca em monoterapia. Início de ação lento (não para alívio). Inibidores potentes do CYP3A4 aumentam níveis.",
  "proposto": "Na asma nunca em monoterapia (complemento do corticoide; não substitui corticoides orais ou inalados). Início de ação lento: não usar para alívio de sintomas agudos nem iniciar durante exacerbação aguda grave. Evitar cetoconazol sistémico e outros inibidores potentes do CYP3A4 (↑ exposição, QTc, palpitações). Precaução em doença cardiovascular, tirotoxicose, diabetes e hipocaliemia (agravada por xantinas, corticoides, diuréticos e hipoxia). Broncospasmo paradoxal: tratar com broncodilatador de ação rápida. Pode dar positivo em controlo antidopagem.",
  "rcm_secao": "4.4",
  "citacao": "Los broncodilatadores no deben ser el único tratamiento en pacientes con asma moderada, grave o inestable.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Usar se necessário.",
  "proposto": "Dados limitados (<300 gestações); como medida preventiva, preferível evitar durante a gravidez.",
  "rcm_secao": "4.6",
  "citacao": "Como medida preventiva es preferible evitar el uso de Serevent durante el embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Salmeterol é excretado no leite em animais; risco para o lactente não excluído: decidir entre interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "Por tanto, no se puede excluir el riesgo en el niño que está siendo amamantado.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "Asma (manutenção); laringotraqueobronquite (crupe) em crianças (nebulização); DPOC com exacerbações frequentes (em associação).",
  "proposto": "Asma (manutenção, controlo da inflamação das vias aéreas); DPOC com resposta benéfica identificada nos primeiros 3–6 meses de tratamento (Turbuhaler); pseudocrupe (laringite subglótica) muito grave com indicação de internamento (nebulização).",
  "rcm_secao": "4.1",
  "citacao": "en los que se ha identificado una respuesta beneficiosa durante los primeros 3-6 meses de tratamiento",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "Asma: 200–800 µg/dia em 1–2 tomas (até 1600 µg).\nCrupe: 2 mg nebulizado dose única (ou 1 mg 2×).",
  "proposto": "Asma, Turbuhaler (adultos): início 200–400 µg 1×/dia ou 100–400 µg 2×/dia (400–800 µg 2×/dia se corticoide oral prévio; máx. 800 µg 2×/dia); manutenção 100–1600 µg/dia, reduzindo à dose mínima eficaz.\nAsma, nebulização (adultos): 1–2 mg/dia (até 4 mg em casos muito graves); manutenção 0,5–4 mg/dia.\nPseudocrupe: 2 mg nebulizados em dose única, ou 1 mg 2× com intervalo de 30 min; repetível cada 12 h até 36 h ou melhoria clínica.",
  "rcm_secao": "4.2",
  "citacao": "Adultos y ancianos: 100-1600 microgramos diarios",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "Asma: 100–400 µg/dia. Crupe: 2 mg nebulizado.",
  "proposto": "Asma ≥6 anos (Turbuhaler): início 200–400 µg 1×/dia ou 100–200 µg 2×/dia (máx. 400 µg 2×/dia); manutenção 100–800 µg/dia. Nebulização ≥6 meses: 0,25–1 mg/dia (até 2 mg em casos muito graves); manutenção 0,25–2 mg/dia. Pseudocrupe: 2 mg nebulizados em dose única ou 1 mg 2× com intervalo de 30 min, repetível cada 12 h até 36 h.",
  "rcm_secao": "4.2",
  "citacao": "Niños: 100-800 microgramos diarios",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Budesonida excretada no leite materno; com doses terapêuticas não se esperam efeitos no lactente (dose estimada ≈0,3% da dose materna): pode ser usada durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "Pulmicort Turbuhaler puede utilizarse durante la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "beclometasona-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "100–400 µg 2×/dia (conforme formulação; extrafina 50–200 µg 2×/dia).",
  "proposto": "100–400 µg 2×/dia (conforme formulação; extrafina 50–200 µg 2×/dia).",
  "rcm_secao": "4.2",
  "citacao": "Dos inhalaciones (100 microgramos) por toma, tres o cuatro veces al día. [...] La dosis máxima diaria no deberá exceder de 20 inhalaciones.",
  "classe": "A confirmar"
 },
 {
  "id": "beclometasona-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Dados insuficientes de segurança humana; usar só se o benefício esperado para a mãe superar o risco para o feto (exposição sistémica mínima por via inalatória).",
  "rcm_secao": "4.6",
  "citacao": "La administración de fármacos durante el embarazo solo debe considerarse si el beneficio esperado para la madre es mayor que cualquier posible riesgo para el feto.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "beclometasona-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Assume-se a excreção no leite, mas com inalação a probabilidade de níveis significativos é baixa; usar na amamentação só se o benefício esperado para a mãe superar o possível risco para a criança.",
  "rcm_secao": "4.6",
  "citacao": "solo se debe usar en madres en periodo de lactancia si el beneficio esperado para la madre supera el posible riesgo para el niño",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fluticasona-salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "Asma (quando indicada associação CI + LABA); DPOC com exacerbações (500/50).",
  "proposto": "Asma: tratamento regular quando é apropriada uma associação (CI + LABA): doentes insuficientemente controlados com CI e SABA a pedido, ou já controlados com CI + LABA (a dose 50/100 não é adequada na asma grave). DPOC: tratamento sintomático com VEMS <60% do normal (pré-broncodilatador), exacerbações repetidas e sintomas significativos apesar de broncodilatador regular (500/50).",
  "rcm_secao": "4.1",
  "citacao": "tratamiento sintomático de pacientes con EPOC, con un VEMS < 60% del normal (pre-broncodilatador) y un historial de exacerbaciones repetidas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fluticasona-salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "1 inalação 2×/dia na dosagem adequada à gravidade.",
  "proposto": "Asma (≥12 anos): Diskus 1 inalação 2×/dia (50/100, 50/250 ou 50/500 µg); inalador pressurizado 2 inalações 2×/dia (25/50, 25/125 ou 25/250 µg), na dose mais baixa que mantenha o controlo.\nDPOC (adultos): Diskus 50/500 µg, 1 inalação 2×/dia.",
  "rcm_secao": "4.2",
  "citacao": "Una inhalación de 50 microgramos de salmeterol y 500 microgramos de propionato de fluticasona dos veces al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fluticasona-salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ih",
  "atual": "Sem ajuste.",
  "proposto": "Sem dados de utilização na insuficiência hepática.",
  "rcm_secao": "4.2",
  "citacao": "No se dispone de datos para usar Seretide en pacientes con insuficiencia hepática.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fluticasona-salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "≥4 anos: 100/50 µg 2×/dia.",
  "proposto": "≥4 anos: Diskus 50/100 µg 1 inalação 2×/dia ou inalador 25/50 µg 2 inalações 2×/dia (dose máx. de fluticasona 100 µg 2×/dia). <4 anos: sem dados.",
  "rcm_secao": "4.2",
  "citacao": "La dosis máxima permitida en niños es de 100 microgramos de propionato de fluticasona administrado dos veces al día",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fluticasona-salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se salmeterol e fluticasona são excretados no leite humano (excretados no leite de rata): decidir entre interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "No se puede excluir el riesgo en recién nacidos lactantes/niños.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "Asma (manutenção e/ou alívio — estratégia MART, ou alívio anti-inflamatório isolado na asma ligeira); DPOC.",
  "proposto": "Asma (≥12 anos) quando é apropriada associação CI + LABA: doentes não controlados com CI e SABA a pedido, ou já controlados com CI + LABA; manutenção, ou manutenção e alívio (MART). DPOC (adultos ≥18 anos): tratamento sintomático com VEMS <70% do normal (pós-broncodilatador) e história de exacerbações apesar de broncodilatadores. Alívio anti-inflamatório isolado na asma ligeira: não consta do RCM do Symbicort Turbuhaler consultado; confirmar.",
  "rcm_secao": "4.1",
  "citacao": "Symbicort Turbuhaler está indicado en adultos y adolescentes a partir de 12 años de edad, para el tratamiento habitual del asma",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ea",
  "atual": "Candidíase oral, disfonia, cefaleia, tremor, palpitações.",
  "proposto": "Candidíase oral, disfonia, cefaleia, tremor, palpitações; pneumonia em doentes com DPOC sob corticoide inalado.",
  "rcm_secao": "4.4",
  "citacao": "Se ha observado un aumento en la incidencia de neumonía, incluyendo neumonía que requiere hospitalización, en pacientes con EPOC que reciben corticoides inhalados.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "Manutenção: 160/4,5 µg 1–2 inalações 2×/dia.\nMART: manutenção + 1 inalação em SOS (máx. 8–12/dia).\nAsma ligeira: 1 inalação 160/4,5 em SOS.\nDPOC: 320/9 µg 2×/dia.",
  "proposto": "Manutenção (≥18 anos): 160/4,5 µg, 1–2 inalações 2×/dia (alguns doentes até 4 inalações 2×/dia); 12–17 anos: 1–2 inalações 2×/dia.\nMART (≥12 anos): 2 inalações/dia de manutenção + 1 inalação em SOS (outra se persistirem sintomas após minutos); habitualmente máx. 8 inalações/dia, até 12 temporariamente.\nAsma ligeira: 1 inalação 160/4,5 em SOS (não consta do RCM; confirmar).\nDPOC (adultos): 160/4,5 µg 2 inalações 2×/dia ou 320/9 µg 1 inalação 2×/dia.",
  "rcm_secao": "4.2",
  "citacao": "Adultos: 1 inhalación, dos veces al día. [Symbicort Forte, EPOC]",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Sem dados na insuficiência renal.",
  "rcm_secao": "4.2",
  "citacao": "No se dispone de datos sobre el empleo de Symbicort en pacientes con insuficiencia renal o hepática.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ih",
  "atual": "Sem ajuste.",
  "proposto": "Sem dados na insuficiência hepática; budesonida e formoterol são eliminados sobretudo por metabolismo hepático: exposição maior na cirrose hepática grave.",
  "rcm_secao": "4.2",
  "citacao": "se puede esperar que la exposición de ambos sea mayor en los pacientes con cirrosis hepática grave",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "≥6 anos: 80/4,5 µg (conforme RCM).",
  "proposto": "6–11 anos: 80/4,5 µg, 2 inalações 2×/dia; 12–17 anos: 1–2 inalações 2×/dia (160/4,5). <6 anos: não recomendado. MART: não recomendado <12 anos.",
  "rcm_secao": "4.2",
  "citacao": "Niños (a partir de 6 años): 2 inhalaciones, dos veces al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Utilizável.",
  "proposto": "Sem dados clínicos com a associação; budesonida inalada sem teratogenicidade (≈2000 gestações expostas); dados insuficientes com formoterol. Usar só se os benefícios superarem os riscos potenciais, com a dose mínima eficaz de budesonida.",
  "rcm_secao": "4.6",
  "citacao": "Sólo se debería utilizar Symbicort durante el embarazo cuando los beneficios superen los riesgos potenciales.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "budesonida-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Budesonida é excretada no leite materno, sem efeitos esperados no lactente com doses terapêuticas; desconhece-se para o formoterol (pequenas quantidades no leite de rata): usar na amamentação só se o benefício superar o risco.",
  "rcm_secao": "4.6",
  "citacao": "no se esperan efectos en niños lactantes a dosis terapéuticas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "beclometasona-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "Asma (manutenção e alívio com 100/6); DPOC (100/6 ou tripla).",
  "proposto": "Asma: tratamento habitual quando é apropriada associação CI + LABA (manutenção; ou manutenção e alívio com 100/6). DPOC grave (VEMS <50% do previsto) com exacerbações repetidas e sintomas significativos apesar de broncodilatador de longa ação (a associação tripla com glicopirrónio é outro medicamento: Trimbow).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento sintomático de pacientes con EPOC grave (FEV1 < 50% del valor teórico) y un historial de exacerbaciones repetidas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "beclometasona-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "Asma: 1–2 inalações 2×/dia (100/6 pode ser usado em MART, máx. 8/dia).\nDPOC: 2 inalações 100/6 2×/dia.",
  "proposto": "Asma, manutenção (≥18 anos): 1–2 inalações 2×/dia (máx. 4 inalações/dia).\nAsma, MART (100/6): 1 inalação 2×/dia + 1 inalação em SOS (máx. 8 inalações/dia).\nDPOC: 2 inalações 2×/dia.",
  "rcm_secao": "4.2",
  "citacao": "La dosis diaria máxima es de 4 inhalaciones.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "beclometasona-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Sem dados na insuficiência renal.",
  "rcm_secao": "4.2",
  "citacao": "No se dispone de datos sobre el empleo de Foster en pacientes con insuficiencia renal o hepática",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "beclometasona-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "ih",
  "atual": "Sem ajuste.",
  "proposto": "Sem dados na insuficiência hepática.",
  "rcm_secao": "4.2",
  "citacao": "No se dispone de datos sobre el empleo de Foster en pacientes con insuficiencia renal o hepática",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "beclometasona-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Usar se necessário.",
  "proposto": "Sem dados clínicos relevantes. Formoterol não recomendado na gravidez, em especial no final ou durante o parto, salvo ausência de alternativa mais segura; usar só se os benefícios previstos superarem os riscos potenciais.",
  "rcm_secao": "4.6",
  "citacao": "No se recomienda la administración de formoterol durante el embarazo, en especial al final del embarazo o durante el parto",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "beclometasona-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem dados clínicos; assume-se a excreção da beclometasona no leite; desconhece-se para o formoterol: considerar na amamentação só se os benefícios previstos superarem os riscos potenciais.",
  "rcm_secao": "4.6",
  "citacao": "La administración de Foster en mujeres en período de lactancia sólo debe considerarse cuando los beneficios previstos superen los riesgos potenciales.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "montelucaste",
  "ficheiro": "edicao/g05.json",
  "campo": "ih",
  "atual": "Sem ajuste em ligeira/moderada.",
  "proposto": "Sem ajuste em ligeira a moderada; sem dados na IH grave.",
  "rcm_secao": "4.2",
  "citacao": "No existen datos en pacientes con insuficiencia hepática grave.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "montelucaste",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Informar doentes e cuidadores sobre efeitos neuropsiquiátricos e suspender se surgirem.",
  "proposto": "Não usar para tratar crises agudas (manter SABA de resgate). Não substituir bruscamente corticoides inalados ou orais. Eosinofilia sistémica com vasculite (tipo Churg-Strauss) em casos raros. Acontecimentos neuropsiquiátricos (alterações de comportamento, depressão, ideação suicida): informar doentes e cuidadores, que devem comunicar alterações; reavaliar o tratamento. Doentes com asma sensível ao AAS continuam a ter de evitar AAS e outros AINE. Contém lactose.",
  "rcm_secao": "4.4",
  "citacao": "No deben sustituirse de forma brusca los corticosteroides inhalados u orales por montelukast.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "montelucaste",
  "ficheiro": "edicao/g05.json",
  "campo": "intx",
  "atual": "Indutores (fenobarbital, rifampicina) reduzem níveis.",
  "proposto": "Fenobarbital reduz a AUC do montelucaste em cerca de 40% (cautela, sobretudo em crianças, com indutores do CYP3A4/2C8/2C9; rifampicina: não consta do excerto revisto; confirmar). Gemfibrozilo (inibidor do CYP2C8/2C9) aumenta a exposição sistémica ao montelucaste 4,4×.",
  "rcm_secao": "4.5",
  "citacao": "gemfibrozilo incrementó la exposición sistémica a montelukast 4,4 veces",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "montelucaste",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Montelucaste é excretado no leite de rata; desconhece-se no humano: usar na amamentação só se for claramente necessário.",
  "rcm_secao": "4.6",
  "citacao": "Singulair puede usarse durante la lactancia materna sólo si se considera claramente necesario.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "teofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "Porfíria; associação com outras xantinas.",
  "proposto": "Hipersensibilidade à teofilina, a bases xânticas ou aos excipientes; taquiarritmia aguda; enfarte do miocárdio recente. Associação com outras xantinas (sinergismo).",
  "rcm_secao": "4.3",
  "citacao": "Taquiarritmia aguda. Infarto de miocardio reciente.",
  "classe": "Erro clínico"
 },
 {
  "id": "teofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Vigiar níveis. Tabaco aumenta depuração (ao parar, níveis sobem). IC, IH, febre e idade reduzem depuração.",
  "proposto": "Vigiar níveis plasmáticos (10–20 mg/L; >20 mg/L associa-se a reações adversas). Usar só se estritamente necessário em angina instável, propensão a taquiarritmia, hipertensão grave, cardiomiopatia obstrutiva hipertrófica, hipertiroidismo, epilepsia, úlcera gastroduodenal e porfíria; precaução na IH e IR. Tabaco aumenta a depuração (ao parar, níveis sobem); IC, IH e idade avançada reduzem-na. Formulações de libertação prolongada não são intercambiáveis. Sintomas gastrointestinais ou nervosos não indicam de forma fiável sobredosagem. Interfere nas determinações de ácido úrico.",
  "rcm_secao": "4.4",
  "citacao": "Únicamente se utilizará este medicamento en caso de ser estrictamente necesario en situaciones como: [...] Porfiria",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "teofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "200–300 mg 2×/dia (LP), ajustar por níveis; idosos e IH: dose mais baixa.",
  "proposto": "Início 5 mg/kg/dia (200 mg/dia em 2 tomas); após 3 dias, se tolerado, 400 mg/dia e depois 600 mg/dia (≈10 mg/kg/dia), em 2 tomas de 12/12 h, ajustando por níveis plasmáticos; sem monitorização de níveis não exceder 20 mg/kg/dia. Idosos, IH e IC: dose mais baixa; fumadores: podem necessitar de dose mais alta. Calcular pelo peso ideal.",
  "rcm_secao": "4.2",
  "citacao": "Si no se realiza monitorización de los niveles séricos de teofilina, la dosis no debe nunca superar los 20 mg/kg/día",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "teofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Precaução e ajuste individual da dose, com monitorização de níveis (usar só se estritamente necessário).",
  "rcm_secao": "4.4",
  "citacao": "Insuficiencia hepática y renal.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "teofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "ih",
  "atual": "Reduzir dose (até 50%) e vigiar níveis.",
  "proposto": "Reduzir dose (até 50%) e vigiar níveis.",
  "rcm_secao": "4.4",
  "citacao": "eliminan la teofilina a velocidad inferior a lo normal, luego deberán emplearse dosis inferiores",
  "classe": "A confirmar"
 },
 {
  "id": "teofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "10–16 mg/kg/dia em 2 tomas (uso especializado).",
  "proposto": "1–16 anos: início 4 mg/kg numa toma, depois 4 mg/kg/dia em 2 tomas de 12/12 h; manutenção 10–15 mg/kg/dia (máx. 24 mg/kg/dia); necessitam de doses por kg superiores às do adulto.",
  "rcm_secao": "4.2",
  "citacao": "La dosis diaria de teofilina de mantenimiento es de 10-15 mg/kg de peso corporal. La dosis diaria total no debería superar los 24 mg/kg de peso.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "teofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Usar se necessário; vigiar níveis.",
  "proposto": "Evitar no 1.º trimestre; no 2.º e 3.º trimestres só se o benefício justificar o risco, sob vigilância (atravessa a placenta, efeitos simpaticomiméticos no feto; a depuração diminui com a gestação).",
  "rcm_secao": "4.6",
  "citacao": "Debe evitarse el uso de la teofilina en el primer trimestre del embarazo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "teofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Passa para o leite materno e pode atingir níveis terapêuticos no lactente: em geral não recomendado; se usada, dose mínima possível e amamentar antes da toma.",
  "rcm_secao": "4.6",
  "citacao": "En general no se recomienda su uso durante este periodo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "aminofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "Broncospasmo agudo grave refratário (asma, DPOC), em situações selecionadas.",
  "proposto": "Broncospasmo agudo grave refratário (asma, DPOC), em situações selecionadas; crises agudas de asma e estados broncospásticos reversíveis associados a bronquite crónica ou enfisema; tratamento coadjuvante de dispneia paroxística, edema agudo do pulmão e outras manifestações de insuficiência cardíaca (FT espanhola de teofilina IV). Não usar como 1.ª escolha na asma da criança.",
  "rcm_secao": "4.1",
  "citacao": "No se debe utilizar teofilina como tratamiento de primera elección para el tratamiento del asma en niños.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "aminofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "Porfíria; hipersensibilidade à etilenodiamina.",
  "proposto": "Hipersensibilidade à teofilina/aminofilina, a xantinas ou à etilenodiamina (etilenodiamina: não consta da FT consultada, que é de teofilina; confirmar); taquiarritmia aguda; enfarte do miocárdio recente; <6 meses de idade.",
  "rcm_secao": "4.3",
  "citacao": "Taquiarritmia aguda. Infarto de miocardio reciente. Niños menores de 6 meses de edad.",
  "classe": "Erro clínico"
 },
 {
  "id": "aminofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "Carga: 5 mg/kg IV em ≥20 min (omitir se sob teofilina).\nManutenção: 0,5 mg/kg/h (ajustar por níveis; reduzir em idosos, IC, IH).",
  "proposto": "Doses da FT consultada expressas em teofilina anidra (a aminofilina contém ≈80% de teofilina: ajustar; não consta da FT; confirmar).\nCarga IV: 4–5 mg/kg de teofilina em 20–30 min se sem teofilina prévia; 2–2,5 mg/kg se tratamento prévio conhecido ou não excluível (ex.: urgência sem níveis disponíveis); velocidade máx. 16,5 mg/min.\nManutenção IV (teofilina, mg/kg/h, 1.ª–12.ª h → desde a 13.ª h): adultos não fumadores 0,55 → 0,40; fumadores 0,8 → 0,65; >60 anos 0,5 → 0,25; cardiomiopatia obstrutiva ou IH grave 0,4 → 0,1–0,15. Ajustar por níveis (adultos 8–20 mg/L); reduzir em idosos, IC e IH.",
  "rcm_secao": "4.2",
  "citacao": "no debe administrarse una dosis superior a 16,5 mg por minuto",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "aminofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Na IR grave os metabolitos da teofilina podem acumular-se: usar doses mais baixas, com aumento cauteloso e vigilância de níveis.",
  "rcm_secao": "4.2",
  "citacao": "En caso de alteraciones severas de la función renal los metabolitos de teofilina pueden acumularse.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "aminofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "Carga 5 mg/kg; manutenção 1 mg/kg/h (1–9 anos) ou 0,7 mg/kg/h (≥10 anos).",
  "proposto": "Teofilina IV: <6 meses: não usar; 6 meses–1 ano: não recomendada por via IV. Carga 4–5 mg/kg (2–2,5 mg/kg se teofilina prévia). Manutenção (teofilina, mg/kg/h, 1.ª–12.ª h → desde a 13.ª h): 6 meses–9 anos 1,0 → 0,8; 9–16 anos 0,8 → 0,65. Nível alvo 5–12 mg/L.",
  "rcm_secao": "4.2",
  "citacao": "No se recomienda administrar teofilina por vía intravenosa a niños de entre 6 meses y 1 año de edad",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "aminofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Usar se necessário.",
  "proposto": "Evitar no 1.º trimestre; no 2.º e 3.º trimestres só se o benefício justificar o risco, sob vigilância estreita (atravessa a placenta; pode inibir contrações uterinas no fim da gestação; monitorizar o recém-nascido).",
  "rcm_secao": "4.6",
  "citacao": "debe evitarse el uso de la teofilina durante este período",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "aminofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Passa para o leite materno, com níveis possivelmente terapêuticos no lactente: manter a dose o mais baixa possível e vigiar o lactente; se forem necessárias doses mais altas, interromper a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "la dosis terapéutica de teofilina para pacientes en período de lactancia debe mantenerse lo más baja posible",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "roflumilaste",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "IH moderada/grave.",
  "proposto": "Hipersensibilidade à substância ativa ou aos excipientes; compromisso hepático moderado ou grave (Child-Pugh B ou C).",
  "rcm_secao": "4.3",
  "citacao": "Compromisso hepático moderado ou grave (Child-Pugh B ou C).",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "roflumilaste",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Pesar regularmente. Evitar em antecedentes de depressão com ideação suicida. Iniciar com 250 µg durante 4 semanas para melhorar tolerância.",
  "proposto": "Não é terapêutica de emergência para o broncospasmo agudo. Nos doentes com baixo peso verificar o peso em cada consulta e aconselhar pesagem regular; suspender se perda de peso injustificada e pronunciada. Não recomendado em história de depressão associada a ideação ou comportamento suicida; reavaliar o benefício/risco se houver sintomas psiquiátricos e suspender se surgirem novos ou se agravarem. Não iniciar (ou interromper) em doenças imunológicas graves, infeções agudas graves, cancro (exceto carcinoma basocelular) ou sob imunossupressores (exceto corticoides sistémicos de curta duração). IC NYHA 3–4 não estudada: não recomendado. Peso <60 kg: maior risco de insónia. Teofilina: uso concomitante não recomendado. A dose inicial de 250 µg durante 28 dias é subterapêutica e destina-se a melhorar a tolerância. Contém lactose.",
  "rcm_secao": "4.4",
  "citacao": "O roflumilaste não está recomendado em doentes com história de depressão associada a ideação ou comportamento suicida.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "roflumilaste",
  "ficheiro": "edicao/g05.json",
  "campo": "intx",
  "atual": "Indutores (rifampicina) reduzem; fluvoxamina, enoxacina e contracetivos com gestodeno aumentam.",
  "proposto": "Indutores enzimáticos potentes do CYP450 (rifampicina, fenobarbital, carbamazepina, fenitoína): ↓ eficácia, tratamento não recomendado. Fluvoxamina, cimetidina (CYP1A2/2C19/3A4) e enoxacina (CYP1A2/3A4): ↑ exposição e intolerabilidade persistente (reavaliar o tratamento). Contracetivo oral com gestodeno/etinilestradiol (+17%), eritromicina, cetoconazol e teofilina: sem ajuste de dose (teofilina: uso concomitante não recomendado).",
  "rcm_secao": "4.5",
  "citacao": "A administração do indutor enzimático do citocromo P450 rifampicina provocou a redução da atividade inibitória da PDE4 total em cerca de 60%.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "roflumilaste",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Não recomendado.",
  "proposto": "Não recomendado na gravidez (toxicidade reprodutiva em animais; atravessa a placenta em ratos). Mulheres em idade fértil: contraceção eficaz durante o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "O roflumilaste não é recomendado durante a gravidez.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "roflumilaste",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado no leite em animais; risco para o lactente não excluído: não deve ser tomado durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "O roflumilaste não deve ser tomado durante a amamentação.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetilcisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "Hipersensibilidade (como antídoto, o benefício geralmente supera o risco).",
  "proposto": "Hipersensibilidade ao princípio ativo ou aos excipientes. Mucolítico oral: contraindicado em <2 anos. Antídoto IV (sobredosagem de paracetamol): sem contraindicações (o benefício geralmente supera o risco).",
  "rcm_secao": "4.3",
  "citacao": "No administrar a niños menores de 2 años. / No existen contraindicaciones en el tratamiento de la sobredosis de paracetamol.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetilcisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Asma (broncospasmo). Reação anafilactoide IV: parar perfusão, anti-histamínico, retomar mais lentamente.",
  "proposto": "Oral: precaução em úlcera péptica ou antecedentes, asma/broncospasmo (suspender se ocorrer) e intolerância à histamina em tratamento prolongado; aumento inicial da expetoração (drenagem postural/aspiração se o doente não expetorar). IV: administração sob supervisão médica estrita; atopia e asma aumentam o risco de reação anafilactoide (vigilância apertada); reação anafilactoide: suspender temporariamente a perfusão, tratamento sintomático (anti-histamínico, corticoide, adrenalina se hipotensão) e retomar mais lentamente. Em crianças, doentes com restrição de fluidos e peso <40 kg há risco de sobrecarga hídrica (hiponatremia, convulsões): seguir os volumes do RCM. O tratamento não impede outras medidas (lavagem gástrica, adsorventes).",
  "rcm_secao": "4.4",
  "citacao": "Se evaluará la administración del medicamento en pacientes asmáticos, con antecedentes de broncoespasmo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetilcisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "intx",
  "atual": "Antitússicos (acumulação de secreções); nitroglicerina (hipotensão, cefaleia); carvão ativado reduz absorção oral.",
  "proposto": "Antitússicos e inibidores das secreções brônquicas (anticolinérgicos, anti-histamínicos): acumulação de secreções. Nitroglicerina: hipotensão e cefaleia. Sais de metais (ouro, cálcio, ferro): espaçar as tomas ≥2 h. Alguns antibióticos (anfotericina B, ampicilina sódica, cefalosporinas, tetraciclinas): incompatibilidade física; separar a administração. Carbamazepina: níveis subterapêuticos. Carvão ativado reduz a absorção oral (não consta do RCM; confirmar).",
  "rcm_secao": "4.5",
  "citacao": "El uso concomitante de acetilcisteína y carbamazepina puede dar lugar a niveles subterapéuticos de carbamazepina.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetilcisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "Mucolítico: 600 mg/dia (ou 200 mg 3×/dia).\nIntoxicação por paracetamol IV (esquema de 2 sacos/SNAP ou clássico): 150 mg/kg em 1 h, 50 mg/kg em 4 h, 100 mg/kg em 16 h (total 300 mg/kg em 21 h), ou conforme protocolo do CIAV.",
  "proposto": "Mucolítico (adultos): 600 mg 1×/dia (comprimido efervescente) ou 200 mg 3×/dia; máx. 600 mg/dia.\nIntoxicação por paracetamol (IV): 150 mg/kg em 200 mL durante 1 h; 50 mg/kg em 500 mL durante 4 h; 100 mg/kg em 1 L durante 16 h (total 300 mg/kg em 21 h); peso máx. de cálculo 110 kg; diluir em glicose a 5% (ou NaCl a 0,9%). Iniciar de preferência nas primeiras 8 h (pode ser ineficaz após 15 h) ou conforme protocolo do CIAV (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "Primera perfusión: Dosis inicial de 150 mg/kg de peso corporal en 200 mL de solución durante 1 hora.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetilcisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "Mucolítico 2–7 anos: 200 mg 2×/dia. Intoxicação: mesma dose por kg com volumes ajustados.",
  "proposto": "Mucolítico 2–7 anos: 200 mg 2×/dia. Intoxicação: mesma dose por kg com volumes ajustados.",
  "rcm_secao": "4.2",
  "citacao": "Los niños y adolescentes no pueden tomar este medicamento. [FT oral, comprimido efervescente 600 mg]",
  "classe": "A confirmar"
 },
 {
  "id": "acetilcisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Utilizável; indicada na intoxicação por paracetamol.",
  "proposto": "Dados limitados. Mucolítico oral: preferível evitar durante a gravidez (avaliar benefício/risco, sob supervisão médica). Antídoto IV: usar após avaliação benefício/risco (indicado na intoxicação por paracetamol).",
  "rcm_secao": "4.6",
  "citacao": "Como medida de precaución es preferible evitar el uso de Fluimucil durante el embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acetilcisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretada no leite materno; risco para o lactente não excluído: decidir entre interromper a amamentação ou o tratamento, sob supervisão médica.",
  "rcm_secao": "4.6",
  "citacao": "No se puede excluir un riesgo para el lactante.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carbocisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "Afeções respiratórias com hipersecreção brônquica (DPOC, bronquite).",
  "proposto": "Tratamento coadjuvante de doenças respiratórias com secreção mucosa excessiva ou espessa (DPOC e doenças associadas: bronquite, enfisema, atelectasia, bronquiectasias, bronquite asmática; pneumoconiose; fibrose quística). Sachês de 750 mg: alívio sintomático em afeções das vias respiratórias superiores com excesso de secreção mucosa (≥12 anos).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento coadyuvante de enfermedades respiratorias que cursen con secreción mucosa excesiva o espesa.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carbocisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "Úlcera péptica ativa.",
  "proposto": "Hipersensibilidade ao princípio ativo ou aos excipientes; úlcera gastroduodenal ativa; crianças <2 anos.",
  "rcm_secao": "4.3",
  "citacao": "Ulcera gastroduodenal activa. Niños menores de 2 años.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carbocisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Antecedentes de úlcera. Crianças <2 anos: contraindicada (conforme RCM europeu de mucolíticos).",
  "proposto": "Antecedentes de úlcera gastroduodenal: avaliar a situação clínica. Asma ou insuficiência respiratória grave: pode aumentar a obstrução das vias aéreas. Possível hipotiroidismo transitório em doentes com função tiroideia comprometida. O aumento inicial da expetoração atenua-se rapidamente. Reavaliar se sem melhoria após 5 dias. Excipientes (corantes, parabenos, sódio) variam consoante a formulação.",
  "rcm_secao": "4.4",
  "citacao": "Pacientes asmáticos o con otra insuficiencia respiratoria grave, ya que puede aumentar la obstrucción de las vías respiratorias.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carbocisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "ea",
  "atual": "Náuseas, diarreia, epigastralgia; hemorragia GI (rara).",
  "proposto": "Pouco frequentes: desconforto digestivo (gastralgia, náuseas, diarreia), sobretudo com doses altas. Raros: hipersensibilidade com urticária. Muito raros: broncospasmo (suspender). Hemorragia gastrointestinal (rara): não consta da FT consultada; confirmar.",
  "rcm_secao": "4.8",
  "citacao": "Muy raras: broncoespasmo, en este caso se recomienda suspender la medicación y consultar al médico.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carbocisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "<2 anos: contraindicada. 2–5 anos: 62,5–125 mg 4×/dia; 6–12 anos: 250 mg 3×/dia.",
  "proposto": "<2 anos: contraindicada. 2–5 anos: 125 mg (2,5 mL de xarope 50 mg/mL) cada 6–12 h; 6–12 anos: 250 mg (5 mL) 3×/dia. Sachês de 750 mg: ≥12 anos.",
  "rcm_secao": "4.2",
  "citacao": "Niños de 2 a 5 años: 2,5 ml (125 mg de carbocisteína) cada 6-12 horas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carbocisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Evitar no 1.º trimestre.",
  "proposto": "Evitar durante a gravidez (ausência de dados experimentais/estudos adequados em grávidas).",
  "rcm_secao": "4.6",
  "citacao": "se recomienda evitar la administración de este medicamento durante el embarazo y la lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carbocisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "",
  "rcm_secao": "4.6",
  "citacao": "Pectox: evitar na lactação; Cinfamucol sachês: sem dados, risco potencial para o lactente considerado desprezável (as duas FT divergem)",
  "classe": "A confirmar"
 },
 {
  "id": "ambroxol",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "Mucolítico em afeções broncopulmonares; dor de garganta aguda (pastilhas).",
  "proposto": "Redução da viscosidade das secreções mucosas, facilitando a sua expulsão, em processos catarrais e gripais (adultos e crianças ≥2 anos); dor de garganta aguda (pastilhas; forma não coberta pela FT consultada; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Reducción de la viscosidad de las secreciones mucosas, facilitando su expulsión, en procesos catarrales y gripales, para adultos y niños a partir de 2 años.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ambroxol",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "Hipersensibilidade.",
  "proposto": "Hipersensibilidade ao ambroxol ou aos excipientes; crianças <2 anos.",
  "rcm_secao": "4.3",
  "citacao": "Este medicamento está contraindicado en niños menores de 2 años.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ambroxol",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Suspender se exantema progressivo. <2 anos: evitar.",
  "proposto": "Suspender se exantema progressivo (reações cutâneas graves: eritema multiforme, SSJ/NET, PEGA). IR grave (acumulação de metabolitos hepáticos) ou hepatopatia grave: usar só após consulta médica. 2–6 anos: avaliar a relação benefício-risco. Reavaliar se sem melhoria em 5 dias. Excipientes (ácido benzoico, propilenoglicol) variam com a formulação.",
  "rcm_secao": "4.4",
  "citacao": "En niños de 2 a 6 años se debería evaluar la relación beneficio-riesgo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ambroxol",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "30 mg 3×/dia durante 2–3 dias, depois 30 mg 2×/dia.",
  "proposto": "30 mg 3×/dia durante 2–3 dias, depois 30 mg 2×/dia.",
  "rcm_secao": "4.2",
  "citacao": "Adultos: 10 ml (60 mg de ambroxol hidrocloruro), 2 veces al día (cada 12 horas), lo que significa un máximo diario de 120 mg [xarope 6 mg/mL; a ficha refere comprimidos de 30 mg]",
  "classe": "A confirmar"
 },
 {
  "id": "ambroxol",
  "ficheiro": "edicao/g05.json",
  "campo": "ir",
  "atual": "Precaução em IR grave.",
  "proposto": "IR grave: acumulação de metabolitos hepáticos; usar só sob supervisão médica, podendo reduzir-se a dose ou alargar o intervalo.",
  "rcm_secao": "4.2",
  "citacao": "en caso de insuficiencia renal grave cabe esperar la acumulación de los metabolitos hepáticos de ambroxol",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ambroxol",
  "ficheiro": "edicao/g05.json",
  "campo": "ih",
  "atual": "Precaução.",
  "proposto": "Hepatopatia grave: usar só sob supervisão médica, podendo reduzir-se a dose ou alargar o intervalo.",
  "rcm_secao": "4.2",
  "citacao": "se administrará el medicamento sólo bajo supervisión médica y se podrá reducir la dosis o aumentar los intervalos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ambroxol",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado no leite em animais; não são de esperar efeitos no lactente, mas o uso não é recomendado durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "no se recomienda el uso de Mucosan durante la lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dextrometorfano",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "IMAO nos 14 dias anteriores; insuficiência respiratória; asma aguda; <6 anos (conforme RCM).",
  "proposto": "Hipersensibilidade; tosse asmática; DPOC; tosse produtiva; insuficiência respiratória ou pneumonia; tratamento concomitante ou nas 2 semanas anteriores com IMAO, ISRS, bupropiom, linezolida, procarbazina ou selegilina; crianças <12 anos (FT dos sachês de 15 mg; outras formulações pediátricas: confirmar no RCM).",
  "rcm_secao": "4.3",
  "citacao": "Tratamiento concomitante o en las 2 semanas precedentes, con: Antidepresivos inhibidores de la monoaminooxidasa (IMAO). Antidepresivos inhibidores de la recaptación de la serotonina (ISRS). Bupropión. Linezolid. Procarbazina. Selegilina",
  "classe": "Erro clínico"
 },
 {
  "id": "dextrometorfano",
  "ficheiro": "edicao/g05.json",
  "campo": "prec",
  "atual": "Metabolizado pelo CYP2D6 (fluoxetina, paroxetina aumentam). Potencial de abuso.",
  "proposto": "Metabolizado pelo CYP2D6 (10% de metabolizadores lentos; inibidores como fluoxetina e paroxetina aumentam os níveis). Potencial de abuso e dependência (cautela em adolescentes, adultos jovens e antecedentes de abuso de substâncias). Não usar em tosse persistente ou crónica (ex.: tabagismo), em doentes sedados, debilitados ou acamados, nem em dermatite atópica (libertação de histamina). Síndrome serotoninérgica com agentes serotoninérgicos. Doença hepática ou renal: avaliar benefício/risco.",
  "rcm_secao": "4.4",
  "citacao": "No utilizar este medicamento en caso de tos persistente o crónica, como la debida al tabaco",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dextrometorfano",
  "ficheiro": "edicao/g05.json",
  "campo": "intx",
  "atual": "IMAO (contraindicado); ISRS e outros serotoninérgicos; inibidores do CYP2D6.",
  "proposto": "IMAO, ISRS, bupropiom, linezolida, procarbazina, selegilina: contraindicados (síndrome serotoninérgica). Inibidores do CYP2D6 (fluoxetina, paroxetina, haloperidol, amiodarona, quinidina) e coxibes: ↑ níveis de dextrometorfano. Depressores do SNC: potenciação. Expetorantes e mucolíticos (acetilcisteína): risco de obstrução por inibição da tosse.",
  "rcm_secao": "4.5",
  "citacao": "Antiarrítmicos (amiodarona o quinidina). Aumentan las concentraciones plasmáticas de dextrometorfano pudiendo alcanzarse niveles tóxicos.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dextrometorfano",
  "ficheiro": "edicao/g05.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Doença renal: avaliar a relação benefício/risco (metabolismo pode estar alterado); sem ajuste de dose definido.",
  "rcm_secao": "4.4",
  "citacao": "En pacientes con enfermedades hepáticas o renales debe tenerse en cuenta la relación beneficio/riesgo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dextrometorfano",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "6–12 anos: 7,5–15 mg cada 6–8 h (máx. 60 mg/dia).",
  "proposto": "6–12 anos: 7,5–15 mg cada 6–8 h (máx. 60 mg/dia).",
  "rcm_secao": "4.2",
  "citacao": "Niños entre 2-11 años: No administrar a esta población, debido a que el sobre no tiene la dosis correspondiente a estas edades. [FT sachê 15 mg]",
  "classe": "A confirmar"
 },
 {
  "id": "dextrometorfano",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Sem dados de excreção no leite; evidência sugere risco mínimo para o lactente, mas a administração na amamentação não é recomendada.",
  "rcm_secao": "4.6",
  "citacao": "no se recomienda la administración de este medicamento",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levodropropizina",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "Hipersecreção brônquica; função mucociliar reduzida (Kartagener, discinesia ciliar); IH grave; <2 anos; gravidez e aleitamento.",
  "proposto": "Hipersensibilidade ao princípio ativo ou aos excipientes; broncorreia ou função mucociliar afetada (síndrome de Kartagener, discinesia ciliar); gravidez e amamentação; crianças <2 anos; IH grave (não consta da FT espanhola, que recomenda avaliar o uso na IH/IR; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "Pacientes que sufren broncorrea o con la función mucociliar afectada (síndrome de Kartagener, discinesia del cilio bronquial). Embarazo y lactancia. Niños menores de 2 años.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levodropropizina",
  "ficheiro": "edicao/g05.json",
  "campo": "ih",
  "atual": "Contraindicada em IH grave.",
  "proposto": "Contraindicada em IH grave.",
  "rcm_secao": "4.4",
  "citacao": "Se debe evaluar la administración a pacientes: Con fallos hepáticos y renales",
  "classe": "A confirmar"
 },
 {
  "id": "levodropropizina",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": ">2 anos: 1 mg/kg/dose até 3×/dia.",
  "proposto": "<2 anos: contraindicada. 2–6 anos: só sob controlo médico. ≥6 anos: 1 mg/kg/toma cada 6–8 h, máx. 3 tomas em 24 h (máx. 60 mg por toma).",
  "rcm_secao": "4.2",
  "citacao": "Niños de 2 -6 años: Solo bajo control médico. [...] 1 mg por kg/toma, cada 6-8 horas. No más de 3 tomas en 24 horas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "levodropropizina",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicada: levodropropizina é excretada no leite materno (desaconselha-se o uso durante a amamentação).",
  "rcm_secao": "4.6",
  "citacao": "La levodropropizina se excreta en la leche materna.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "codeina",
  "ficheiro": "edicao/g05.json",
  "campo": "ind",
  "atual": "Tosse seca persistente (curta duração); dor ligeira a moderada (em associação com paracetamol).",
  "proposto": "Tosse improdutiva; dor aguda moderada em ≥12 anos quando não aliviada por outros analgésicos como paracetamol ou ibuprofeno (codeína em monofármaco); dor ligeira a moderada em associação com paracetamol (não consta da FT de codeína isolada; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento del dolor moderado agudo en pacientes mayores de 12 años de edad cuando no se considere aliviado por otros analgésicos como paracetamol o ibuprofeno",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "codeina",
  "ficheiro": "edicao/g05.json",
  "campo": "ci",
  "atual": "<12 anos; 12–18 anos após amigdalectomia/adenoidectomia por apneia do sono; metabolizadores ultrarrápidos do CYP2D6; aleitamento; insuficiência respiratória; asma aguda.",
  "proposto": "Hipersensibilidade à codeína ou derivados; DPOC, ataques agudos de asma e depressão respiratória; íleo paralítico ou em risco; diarreia associada a colite pseudomembranosa ou por intoxicação; todos os doentes pediátricos (0–18 anos) submetidos a amigdalectomia e/ou adenoidectomia por síndrome de apneia obstrutiva do sono; <12 anos (tosse); amamentação; metabolizadores ultrarrápidos do CYP2D6.",
  "rcm_secao": "4.3",
  "citacao": "En todos los pacientes pediátricos (0-18 años de edad) que se sometan a tonsilectomía y/o adenoidectomía para el tratamiento del síndrome de apnea obstructiva del sueño",
  "classe": "Erro clínico"
 },
 {
  "id": "codeina",
  "ficheiro": "edicao/g05.json",
  "campo": "pos",
  "atual": "Tosse: 15–30 mg cada 6–8 h (máx. 120 mg/dia). Dor: 30–60 mg cada 6 h (máx. 240 mg/dia).",
  "proposto": "Tosse: 15–30 mg cada 6–8 h (máx. 120 mg/dia).\nDor: 30–60 mg cada 6 h (máx. 240 mg/dia).\nTodas as indicações: dose eficaz mais baixa durante o menor tempo possível; intervalos ≥6 h, máx. 4 tomas/dia; duração do tratamento limitada a 3 dias (dor); idosos: reduzir a dose máxima diária e alargar o intervalo. Doses por toma da FT consultada (comprimidos de 28,7 mg): 1 comprimido cada 6 h, até 2 por toma na dor (máx. 6 comprimidos/24 h); outras formulações: confirmar.",
  "rcm_secao": "4.2",
  "citacao": "La duración total del tratamiento se debe limitar a 3 días",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "codeina",
  "ficheiro": "edicao/g05.json",
  "campo": "ped",
  "atual": "Contraindicada <12 anos.",
  "proposto": "Tosse: contraindicada <12 anos; 12–18 anos: não recomendada se função respiratória alterada. Dor: só ≥12 anos (0,5–1 mg/kg; máx. 240 mg/dia). Contraindicada (0–18 anos) após amigdalectomia/adenoidectomia por apneia obstrutiva do sono.",
  "rcm_secao": "4.2",
  "citacao": "La codeína está contraindicada en niños menores de 12 años para el tratamiento sintomático de la tos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "codeina",
  "ficheiro": "edicao/g05.json",
  "campo": "gr",
  "atual": "Evitar no 3.º trimestre e no aleitamento (contraindicado).",
  "proposto": "Não recomendada no 1.º trimestre (só se não existirem alternativas mais seguras). Pode prolongar o parto; perto do parto e com doses altas: depressão respiratória neonatal (vigiar o recém-nascido; naloxona se grave); uso regular: dependência física fetal e síndrome de abstinência neonatal. Contraindicada na amamentação.",
  "rcm_secao": "4.6",
  "citacao": "No se recomienda el uso de codeína durante el primer trimestre de embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "codeina",
  "ficheiro": "edicao/g05.json",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicada na amamentação (em metabolizadores ultrarrápidos do CYP2D6 o metabolito ativo, morfina, atinge níveis mais altos no leite, com risco de toxicidade no lactente).",
  "rcm_secao": "4.6",
  "citacao": "La codeína está contraindicada en mujeres durante la lactancia (ver sección 4.3).",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "codeina",
  "ficheiro": "edicao/g05.json",
  "campo": "ir",
  "atual": "Reduzir dose ou alargar intervalo; evitar em IR grave.",
  "proposto": "Reduzir dose ou alargar intervalo; evitar em IR grave.",
  "rcm_secao": "4.4",
  "citacao": "Este medicamento se debe administrar con precaución en pacientes con deterioro de la función cardiaca, hepática o renal",
  "classe": "A confirmar"
 },
 {
  "id": "codeina",
  "ficheiro": "edicao/g05.json",
  "campo": "ih",
  "atual": "Evitar em IH grave.",
  "proposto": "Evitar em IH grave.",
  "rcm_secao": "4.4",
  "citacao": "Este medicamento se debe administrar con precaución en pacientes con deterioro de la función cardiaca, hepática o renal",
  "classe": "A confirmar"
 },
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Fichas técnicas Ventolin 100 µg/inalação (nreg 53010, de 04-12-2026) e Ventolin 5 mg/mL solução para nebulização (nreg 55147, de 15-11-2024) (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "salbutamol",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/53010/FT_53010.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "brometo-de-ipratropio",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Atrovent 20 µg/dose inalador (nreg 54674, de 22-04-2020) e Atrovent monodose 500 µg/2 mL nebulização (nreg 61184, de 08-05-2019) (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "brometo-de-ipratropio",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/54674/FT_54674.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "brometo-de-tiotropio",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Spiriva 18 µg HandiHaler (nreg 64796, de 28-04-2023) e Spiriva Respimat 2,5 µg (nreg 69589, de 23-12-2024) (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "brometo-de-tiotropio",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/69589/FT_69589.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "umeclidinio-vilanterol",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Anoro Ellipta (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "10.    DATA DA REVISÃO DO TEXTO",
  "classe": "Formato"
 },
 {
  "id": "umeclidinio-vilanterol",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/anoro-ellipta-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Foradil Aerolizer 12 µg pó para inalação em cápsula dura (AEMPS/CIMA, Espanha, nreg 62197), de 07-02-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/62197/FT_62197.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Serevent Accuhaler 50 µg/inalação pó para inalação (AEMPS/CIMA, Espanha, nreg 59489), de 27-11-2020, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59489/FT_59489.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "budesonida-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Pulmicort Turbuhaler 200 µg/inalação (nreg 59254, de 20-04-2023) e Pulmicort 0,25 mg/mL suspensão para nebulização (nreg 59298, de 20-02-2024) (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "budesonida-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59254/FT_59254.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "beclometasona-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Becotide 50 µg/inalação solução para inalação em recipiente sob pressão (AEMPS/CIMA, Espanha, nreg 52810), de 10-12-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "beclometasona-inalada",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/52810/FT_52810.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "fluticasona-salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Seretide Accuhaler 50/100 µg (nreg 62667, de 01-10-2020) e Seretide inalador 25/125 µg (nreg 63797, de 14-03-2024) (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "fluticasona-salmeterol",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/62667/FT_62667.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "budesonida-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Symbicort Turbuhaler 160/4,5 µg (nreg 63958, de 13-04-2023) e Symbicort Turbuhaler 80/4,5 µg (nreg 63956) e Forte 320/9 µg (nreg 65044) (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "budesonida-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/63958/FT_63958.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "beclometasona-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Foster 100/6 µg/pulsação solução para inalação em recipiente sob pressão (AEMPS/CIMA, Espanha, nreg 68802), de 14-04-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "beclometasona-formoterol",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/68802/FT_68802.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "montelucaste",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Singulair 10 mg comprimidos revestidos (nreg 61980, de 25-11-2025) e Singulair 4 mg comprimidos mastigáveis (nreg 63673) (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "montelucaste",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/61980/FT_61980.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "teofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Theo-Dur 200 mg comprimidos de libertação prolongada (AEMPS/CIMA, Espanha, nreg 56165), de 04-05-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "teofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/56165/FT_56165.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "aminofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Eufilina Venosa 200 mg solução injetável (teofilina anidra; produto não comercializado) (AEMPS/CIMA, Espanha, nreg 1891), de 27-08-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "aminofilina",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/1891/FT_1891.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "roflumilaste",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Daxas (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "10.    DATA DA REVISÃO DO TEXTO",
  "classe": "Formato"
 },
 {
  "id": "roflumilaste",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/daxas-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "acetilcisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Fluimucil Forte 600 mg comprimidos efervescentes (nreg 62663, de 18-09-2025) e Hidonac antídoto 200 mg/mL concentrado para perfusão (nreg 58931, de 24-10-2019) (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "acetilcisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/62663/FT_62663.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "carbocisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Pectox 50 mg/mL solução oral (nreg 51909, de 28-05-2022) e Cinfamucol carbocisteína 750 mg solução oral em sachês (nreg 78816, de 27-04-2026) (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "carbocisteina",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/51909/FT_51909.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "ambroxol",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Mucosan 6 mg/mL xarope (AEMPS/CIMA, Espanha, nreg 68110), de 08-10-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "ambroxol",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/68110/FT_68110.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "dextrometorfano",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Cinfatos antitusivo 15 mg solução oral em sachês (AEMPS/CIMA, Espanha, nreg 78764), de 27-10-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "dextrometorfano",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/78764/FT_78764.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "levodropropizina",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Tossevo 6 mg/mL xarope EFG (AEMPS/CIMA, Espanha, nreg 79427), de 15-09-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "levodropropizina",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/79427/FT_79427.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "codeina",
  "ficheiro": "edicao/g05.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Codeisan 28,7 mg comprimidos (AEMPS/CIMA, Espanha, nreg 1778), de 20-11-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "codeina",
  "ficheiro": "edicao/g05.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/1778/FT_1778.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 }
]
```

## Aplicação no PR

- Aplicadas as propostas com citação, exceto: `int` (Fase 3), itens "A confirmar", `marcas`/`apres` e notas de formato sem texto.
- Fichas continuam **não validadas** até revisão do RG.
