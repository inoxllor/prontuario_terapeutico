# Revisão contra o RCM — grupo 4 (sangue e hemostase: restantes fichas)

**Data de consulta:** 11-12-2026 · **Âmbito:** 21 fichas: `acido-acetilsalicilico`, `varfarina`, `enoxaparina` (`index.html`, `const B`) e 18 em `edicao/g04.json` · **Estado:** relatório para decisão humana; nenhuma ficha foi alterada. Todas as fichas continuam **não validadas** até aprovação do RG.

## Fontes

Ordem seguida: (1) EMA, RCM em português (Anexo I), descarregados para `/tmp/rcm/` e convertidos com `pdftotext -layout`; (2) CIMA (AEMPS, Espanha), API `/cima/rest/...`, secções 4.1–4.6 e 4.8 (HTML) da ficha técnica do medicamento de referência ou de um com a mesma forma/via. As fichas técnicas do CIMA são de Espanha: confirmar no RCM português. Nenhuma ficha ficou sem fonte. Os PDF da EMA não indicam data de revisão no Anexo I (secção 10 sem data).

| Ficha | Fonte consultada |
|---|---|
| `acido-acetilsalicilico` (index.html) | Adiro 100 mg comprimidos gastrorresistentes (CIMA, nreg 62825, 29-07-2026) |
| `varfarina` (index.html) | Aldocumar 5 mg comprimidos (varfarina; CIMA, nreg 63064, 26-01-2023) |
| `enoxaparina` (index.html) | Inhixa (enoxaparina sódica; EMA, biossimilar de Lovenox) |
| `sulfato-ferroso` (g04.json) | Tardyferon 80 mg comprimidos de libertação prolongada (CIMA, nreg 52994, 28-03-2025) |
| `carboximaltose-ferrica` (g04.json) | Ferinject 50 mg/mL (CIMA, nreg 69771, 06-08-2025) |
| `ferro-sacarose` (g04.json) | Venofer 20 mg/mL (CIMA, nreg 64000, 07-02-2024) |
| `acido-folico` (g04.json) | Acfol 5 mg comprimidos (CIMA, nreg 11265, 11-11-2022) |
| `cianocobalamina` (g04.json) | Optovite B12 1000 µg injetável (CIMA, nreg 48877, 27-11-2026) e Becaren 1000 µg comprimidos (nreg 90044, 31-10-2025) |
| `epoetina-alfa` (g04.json) | Binocrit (epoetina alfa; EMA) |
| `darbepoetina-alfa` (g04.json) | Aranesp (darbepoetina alfa; EMA) |
| `filgrastim` (g04.json) | Zarzio (filgrastim; EMA) |
| `heparina-sodica` (g04.json) | Heparina sódica Rovi 5000 UI/mL (CIMA, nreg 58693, 16-10-2025) |
| `tinzaparina` (g04.json) | Innohep 14.000 UI/0,7 mL e 3.500 UI/0,35 mL (CIMA, nreg 77154 e 77339, 13-02-2025) |
| `fondaparinux` (g04.json) | Arixtra (fondaparinux; EMA; Anexo I com 1,5/2,5 mg e com 5/7,5/10 mg) |
| `acenocumarol` (g04.json) | Sintrom 4 mg comprimidos (CIMA, nreg 25670, 13-06-2025) |
| `alteplase` (g04.json) | Actilyse (alteplase; CIMA, nreg 59494, 01-06-2026) |
| `tenecteplase` (g04.json) | Metalyse (tenecteplase; EMA; dois Anexo I: 40/50 mg para EAM e 25 mg para AVC) |
| `acido-tranexamico` (g04.json) | Amchafibrin 500 mg injetável (CIMA, nreg 53939, 30-07-2026) e comprimidos (nreg 88279, 16-06-2026) |
| `fitomenadiona` (g04.json) | Konakion 10 mg/mL e 2 mg/0,2 mL pediátrico (CIMA, nreg 27262, 06-10-2023) |
| `complexo-protrombinico` (g04.json) | Octaplex 1000 UI (CIMA, nreg 80417, 02-12-2024) |
| `idarucizumab` (g04.json) | Praxbind (idarucizumab; EMA) |

Limitações: HTML do CIMA pode mostrar "?" em vez de ≥/µ (apareceu em frequências e em "≤1%" no Ferinject; nenhuma dose ficou ambígua). O Anexo I da EMA de Arixtra e de Metalyse contém dois textos (apresentações/indicações diferentes), ambos usados. Não se compararam `marcas` nem `apres` com o CIMA.

Campos `al` (aleitamento) e `rcm` não existem em nenhuma das 21 fichas; `fonte` das fichas de g04.json é a frase genérica "Redigida a partir de informação clínica geral…". As propostas de `fonte`/`rcm`/`al` estão no bloco JSON.

## acido-acetilsalicilico

**Ficheiro:** `index.html` · **Fonte:** Adiro 100 mg comprimidos gastrorresistentes (CIMA, nreg 62825, 29-07-2026)

### Discrepâncias e propostas

- **`ci`** (Erro clínico; RCM 4.3): "Insuficiencia renal o hepática grave. Insuficiencia cardiaca grave. Tratamiento con metotrexato a dosis de 15 mg/semana o superiores"
- **`ir`** (Desatualizado/incompleto; RCM 4.2/4.3): "Este medicamento está contraindicado en pacientes con insuficiencia renal grave"
- **`ih`** (Desatualizado/incompleto; RCM 4.2/4.3): "contraindicado en pacientes con insuficiencia hepática grave"
- **`prec`** (Desatualizado/incompleto; RCM 4.4): "siendo conveniente suspender su administración una semana antes de dichas intervenciones"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "a dosis superiores de 100 mg/día está contraindicado durante el tercer trimestre del embarazo"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "si se toman salicilatos de manera regular o a altas dosis, la lactancia debería ser rápidamente interrumpida"

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ea (dispepsia, hemorragia GI, broncoespasmo): compatível com 4.8 (efeitos sobretudo GI); frequências não verificadas.
- ped: "Não usar abaixo dos 16 anos (síndrome de Reye)" é coerente com 4.3 (RCM restringe a febre, gripe ou varicela).

### A confirmar

- ind e pos: a FT consultada é de comprimidos gastrorresistentes 100 mg ("Se recomienda administrar de 100 a 300 mg/día"; "Adiro no está indicado en el infarto agudo de miocardio... triturar el comprimido o bien masticarlo"). A ficha propõe 75–150 mg/dia e carga de 150–300 mg mastigados na SCA: depende da formulação; confirmar no RCM do produto português (4.1/4.2). A indicação "síndrome coronária aguda" não consta da 4.1 do Adiro (prevenção secundária pós-evento).
- RCM: 4.1 inclui "oclusão do enxerto após bypass coronário" e angioplastia; ind da ficha não os refere.

### Interações (`int`; só lacunas, sem proposta)

- Lacuna int: metotrexato com gravidade 2, mas a FT contraindica ≥15 mg/semana (4.3/4.5): considerar gravidade 3 para doses altas. Sem alvo para fibrinolíticos (alteplase/tenecteplase declaram antiagregante 3; a ficha do AAS só tem "anticoagulante, antiagregante, aine, isrs").

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/62825/FT_62825.html
- `fonte` proposta: Ficha técnica Adiro 100 mg comprimidos gastrorresistentes (AEMPS/CIMA, Espanha, nreg 62825), de 29-07-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## varfarina

**Ficheiro:** `index.html` · **Fonte:** Aldocumar 5 mg comprimidos (varfarina; CIMA, nreg 63064, 26-01-2023)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "Después de un infarto de miocardio, ALDOCUMAR reduce el riesgo de muerte por infarto de miocardio recurrente"
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "se recomienda iniciar la terapia con 2 a 5 mg de warfarina al día"; "dosis de 2 a 10 mg diarios"
- **`ci`** (Erro clínico; RCM 4.3): "Embarazo." / "Dosis elevadas de AINEs, miconazol (vía general y gel bucal), fenilbutazona"
- **`prec`** (Desatualizado/incompleto; RCM 4.4): "La terapia con warfarina debe suspenderse si se sospecha que la warfarina es la causa del desarrollo de la necrosis y debe instaurarse una terapia con heparina."
- **`ea`** (Desatualizado/incompleto; RCM 4.8): "Hemorragia fatal o no fatal procedente de cualquier tejido u órgano"
- **`ir`** (Desatualizado/incompleto; RCM 4.3/4.4): "Insuficiencia renal o hepática moderada a grave."
- **`ih`** (Desatualizado/incompleto; RCM 4.3/4.4): "Hipertensión grave; lesiones graves de los parénquimas hepático y renal."
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "No existen datos clínicos suficientes que avalen el uso del preparado en niños"
- **`gr`** (Erro clínico; RCM 4.6): "no se recomienda su uso durante el embarazo" (4.3: "Embarazo.")
- **`al`** (Desatualizado/incompleto; RCM 4.6): "Prácticamente no se detecta warfarina en la leche materna"

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- pos: INR alvo 2–3 (TEV/FA) e 2,5–3,5 (próteses mecânicas) conforme 4.2.

### A confirmar

- ci "gravidez (1.º trimestre e final)": o RCM contraindica toda a gravidez; decisão do RG sobre o uso na gravidez em próteses mecânicas (prática clínica difere do RCM): a confirmar no RCM português (4.3/4.6).

### Interações (`int`; só lacunas, sem proposta)

- Lacuna int: só "anticoagulante" e "antiagregante, aine". Sem alvos para azóis (miconazol CI), amiodarona, macrólidos/quinolonas (estes declaram varfarina na sua ficha, mas o inverso não existe), indutores. Considerar adicionar "amiodarona", "fluconazol", "azol" e "indutor-forte" (gravidade 3).

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/63064/FT_63064.html
- `fonte` proposta: Ficha técnica Aldocumar 5 mg comprimidos (AEMPS/CIMA, Espanha, nreg 63064), de 26-01-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## enoxaparina

**Ficheiro:** `index.html` · **Fonte:** Inhixa (enoxaparina sódica; EMA, biossimilar de Lovenox)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "Prevenção da formação de trombos na circulação extracorporal durante a hemodiálise."
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "150 UI/kg (1,5 mg/kg) ou duas injeções diárias de 100 UI/kg (1 mg/kg)"; "bólus intravenoso (IV) único de 3000 UI (30 mg)"
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "História de trombocitopénia imunomediada induzida por heparina (TIH) nos últimos 100 dias"
- **`ir`** (Desatualizado/incompleto; RCM 4.2): "não é recomendada em doentes com doença renal terminal (depuração da creatinina <15 ml/min)"
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "A segurança e eficácia da enoxaparina sódica na população pediátrica ainda não foram estabelecidas."
- **`ea`** (Desatualizado/incompleto; RCM 4.8): "Frequentes: Hemorragia, anemia hemorrágica*, trombocitopénia, trombocitose."
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "deve ser utilizada durante a gravidez apenas se o médico estabelecer uma necessidade clara"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "Inhixa pode ser usado durante a amamentação."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ih "Precaução": conforme 4.2 ("recomenda-se precaução nestes doentes").

### A confirmar

- Fonte: o Inhixa é um biossimilar centralizado; a ficha refere "Lovenox, Inhixa e biossimilares". Confirmar o RCM do Lovenox (AIM nacional) para eventuais diferenças.
- ir: o RCM define "compromisso renal grave [15-30]" e "moderado 30-50" (limite 30 comum aos dois escalões); fronteira 15–29/30–49 a confirmar.

### Interações (`int`; só lacunas, sem proposta)

- Lacuna int: sem alvo para trombolíticos (alteplase/tenecteplase) nem outras heparinas/DOAC (só "antiagregante, aine"). Considerar "anticoagulante" (gravidade 3). IECA/ARA/k-poupador (hipercaliemia) coerente com 4.8 (hipercaliemia rara).

### Referências

- `rcm` proposto: https://www.ema.europa.eu/pt/documents/product-information/inhixa-epar-product-information_pt.pdf
- `fonte` proposta: RCM Inhixa (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.

## sulfato-ferroso

**Ficheiro:** `edicao/g04.json` · **Fonte:** Tardyferon 80 mg comprimidos de libertação prolongada (CIMA, nreg 52994, 28-03-2025)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "Indicado en niños con un peso mínimo de 28 kg y en adultos."
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "Sobrecarga de hierro, en particular anemia normo o hipersiderosis, como talasemia, anemia refractaria, anemia por insuficiencia medular."
- **`ea`** (Desatualizado/incompleto; RCM 4.8): "Decoloración dental y ulceración de la boca en el contexto de una administración incorrecta"
- **`prec`** (Desatualizado/incompleto; RCM 4.4): "El control de la eficacia es útil solo después de 3 meses desde el inicio del tratamiento"
- **`intx`** (Desatualizado/incompleto; RCM 4.5): "la administración de cada fármaco se debe separar como mínimo 2 horas"
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "En todo caso no debe superarse la dosis diaria de 5 mg Fe 2+ /kg de peso corporal."
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "este medicamento puede usarse durante el embarazo si es clínicamente necesario"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "Este medicamento puede usarse durante la lactancia."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- apres/marcas: não alterado (FT consultada é de uma só apresentação).

### A confirmar

- pos "60–120 mg/dia de ferro elementar": a FT consultada (comprimido LP 80 mg) refere 1 comp./dia (carência leve) e 1 comp. 2×/dia durante ~3 semanas se Hb <8–9 g/dL, sem exceder 5 mg Fe/kg/dia, "preferiblemente 1 hora antes o 3 horas después de las comidas" (4.2): depende do produto; confirmar no RCM do produto português. A ficha agrega comprimido de 325 mg (Ferro-Gradumet) e 80 mg.
- ir/ih "Sem ajuste": o RCM consultado não refere ajuste; a preferência pela via IV na DRC não consta do RCM (confirmar).

### Interações (`int`; só lacunas, sem proposta)

- int: levotiroxina com "separar 4 h" vs RCM Tardyferon "≥2 h" (4.5); ficha de levotiroxina refere 4 h. Alvos cobertos por tags (quinolona, tetraciclina, ibp, catioes). Lacuna: bifosfonatos, penicilamina, entacapona, inibidores da integrase.

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/52994/FT_52994.html
- `fonte` proposta: Ficha técnica Tardyferon 80 mg comprimidos de libertação prolongada (AEMPS/CIMA, Espanha, nreg 52994), de 28-03-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## carboximaltose-ferrica

**Ficheiro:** `edicao/g04.json` · **Fonte:** Ferinject 50 mg/mL (CIMA, nreg 69771, 06-08-2025)

### Discrepâncias e propostas

- **`pos`** (Desatualizado/incompleto; RCM 4.2): "Una única administración de Ferinject no debe superar: 15 mg de hierro/kg ... (inyección) o 20 mg de hierro/kg (perfusión) ... 1.000 mg"
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "anemia no atribuida a una deficiencia de hierro"; "indicios de sobrecarga de hierro o problemas en la utilización del hierro"
- **`ea`** (Desatualizado/incompleto; RCM 4.8): "La RFA más grave es la reacción anafiláctica (rara); se han notificado muertes."
- **`prec`** (Desatualizado/incompleto; RCM 4.4): "Debe observarse al paciente durante al menos 30 minutos después de cada administración"
- **`intx`** (Desatualizado/incompleto; RCM 4.5): "no deberá comenzarse la terapia con hierro oral hasta que hayan transcurrido al menos 5 días"
- **`ir`** (Desatualizado/incompleto; RCM 4.2): "no debe superarse una dosis única máxima diaria de 200 mg de hierro en pacientes con nefropatía crónica que dependen de hemodiálisis"
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "Niños y adolescentes de 1 a 13 años ... no debe superar: 15 mg de hierro/kg ... 750 mg"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "El tratamiento con Ferinject debe limitarse al segundo y tercer trimestre"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "el traspaso de hierro de Ferinject a la leche materna fue insignificante"

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- apres 50 mg/mL e ind (carência de ferro com ferro oral ineficaz/não tolerado/necessidade de reposição rápida): conforme 4.1.

### A confirmar

- ind "carência de ferro na IC com FE reduzida": a 4.1 consultada não refere insuficiência cardíaca; confirmar no RCM português.
- ih "Precaução (risco de sobrecarga)": não verificado (4.4 não lido na íntegra).

### Interações (`int`; só lacunas, sem proposta)



### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/69771/FT_69771.html
- `fonte` proposta: Ficha técnica Ferinject 50 mg/mL (AEMPS/CIMA, Espanha, nreg 69771), de 06-08-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## ferro-sacarose

**Ficheiro:** `edicao/g04.json` · **Fonte:** Venofer 20 mg/mL (CIMA, nreg 64000, 07-02-2024)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "En casos de enfermedades renales crónicas cuando los preparados de hierro por vía oral son menos eficaces."
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "Anemia no atribuible a déficit de hierro."
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "De 5 a 10 mL de Venofer (100–200 mg de hierro) entre 1 y 3 veces por semana"; "sin exceder 10 mL de Venofer (200 mg de hierro) por inyección"
- **`prec`** (Desatualizado/incompleto; RCM 4.2/4.4): "Debe observarse al paciente durante al menos 30 minutos después de cada administración de Venofer"
- **`intx`** (Desatualizado/incompleto; RCM 4.5): "únicamente debería iniciarse la terapia de hierro por vía oral como mínimo cinco días después"
- **`ped`** (Erro clínico; RCM 4.2): "no se recomienda el uso de Venofer en niños"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "Venofer no se debe utilizar durante el embarazo a menos que sea claramente necesario"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "se deben evaluar los beneficios y los riesgos"

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ea (disgeusia, hipotensão, náuseas, cefaleia, reações no local; hipersensibilidade): conforme 4.8 (disgeusia a mais frequente).

### A confirmar

- A FT espanhola limita a dose única a 200 mg; a ficha refere 7 mg/kg ou 500 mg por perfusão (RCM de outros países). Confirmar no RCM português (4.2).

### Interações (`int`; só lacunas, sem proposta)



### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/64000/FT_64000.html
- `fonte` proposta: Ficha técnica Venofer 20 mg/mL (AEMPS/CIMA, Espanha, nreg 64000), de 07-02-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## acido-folico

**Ficheiro:** `edicao/g04.json` · **Fonte:** Acfol 5 mg comprimidos (CIMA, nreg 11265, 11-11-2022)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "Tratamiento del déficit de ácido fólico que cursa en procesos como anemias megaloblásticas, alcoholismo, síndromes de malabsorción."
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "contraindicado en personas afectadas por anemia perniciosa addisoniana, por anemia megaloblástica por deficiencia de vitamina B12"
- **`pos`** (Desatualizado/incompleto; RCM 4.2/4.4): "Para el tratamiento de la anemia megaloblástica folato-deficiente se recomienda una dosis de 5 mg/dia durante 4 meses; puede ser necesario hasta 15mg"
- **`prec`** (Desatualizado/incompleto; RCM 4.4): "nunca formando parte de preparados multivitamínicos"
- **`intx`** (Desatualizado/incompleto; RCM 4.5): "no se recomienda el uso concomitante con estos medicamentos"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "El ácido fólico puede utilizarse con seguridad durante el embarazo y la lactancia."
- **`al`** (Desatualizado/incompleto; RCM 4.6): "El ácido fólico se excreta en leche materna."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ea (raros: sintomas GI, hipersensibilidade): conforme 4.8; acrescentar reação anafilática (frequência não conhecida).

### A confirmar

- ped "Anemia: 1–5 mg/dia conforme idade": o RCM consultado não tem posologia pediátrica; confirmar.
- ir/ih "Sem ajuste": o RCM não refere.

### Interações (`int`; só lacunas, sem proposta)

- int: apenas fenitoína (gravidade 1); o RCM desaconselha a associação com fenobarbital, fenitoína e primidona (4.5): considerar gravidade 2, e acrescentar fenobarbital e primidona.

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/11265/FT_11265.html
- `fonte` proposta: Ficha técnica Acfol 5 mg comprimidos (AEMPS/CIMA, Espanha, nreg 11265), de 11-11-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## cianocobalamina

**Ficheiro:** `edicao/g04.json` · **Fonte:** Optovite B12 1000 µg injetável (CIMA, nreg 48877, 27-11-2026) e Becaren 1000 µg comprimidos (nreg 90044, 31-10-2025)

### Discrepâncias e propostas

- **`pos`** (Desatualizado/incompleto; RCM 4.2): "1.000 microgramos/día durante 1 semana ... 1.000 microgramos/semana durante las 4-8 semanas siguientes y 1.000 microgramos/mes"; "La dosis diaria recomendada es de 1000 microgramos ... durante 8 semanas"
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "Las personas con deficiencia de B 12 que corran el riesgo de padecer atrofia óptica de Leber no deben recibir cianocobalamina"
- **`prec`** (Desatualizado/incompleto; RCM 4.4): "se recomienda la administración de una dosis de prueba por vía intradérmica"; "Durante el tratamiento inicial en pacientes con anemia perniciosa se debe vigilar cuidadosamente el potasio en suero durante las primeras 48 horas"
- **`ea`** (Desatualizado/incompleto; RCM 4.8): "Trastornos del sistema inmunológico: shock anafiláctico y muerte."
- **`ir`** (Desatualizado/incompleto; RCM 4.2/4.4): "En caso de insuficiencia renal grave, se recomienda reducir la dosis y controlar regularmente los niveles séricos de vitamina B 12"
- **`ih`** (Desatualizado/incompleto; RCM 4.2): "No se dispone de datos farmacocinéticos ni de experiencia clínica en pacientes con insuficiencia hepática."
- **`ped`** (Desatualizado/incompleto; RCM 4.1/4.2): "Becaren no se debe utilizar en niños y adolescentes."
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "La vitamina B12 puede administrarse a mujeres embarazadas siempre que sea necesario"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "B 12 puede utilizarse durante la lactancia."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ind (défice de B12 por dieta, fármacos incl. metformina/IBP, má absorção, gastrectomia, anemia perniciosa): conforme 4.1 de ambas as FT.

### A confirmar

- marcas "Docemine (confirmar)": pendente (sem verificação nesta revisão). Em CIMA, as duas FT são de produtos distintos (inj. e oral); o texto proposto combina-as.

### Interações (`int`; só lacunas, sem proposta)

- int: apenas metformina; os RCM referem ainda interação analítica com antibióticos/metotrexato/pirimetamina (4.4: invalidam dosagens) e IBP/anti-H2/aminossalicilatos (4.1). Lacuna sem gravidade.

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/48877/FT_48877.html
- `fonte` proposta: Ficha técnica Optovite B12 1.000 µg solução injetável (AEMPS/CIMA, Espanha, nreg 48877), de 27-11-2026, e Becaren 1.000 µg comprimidos (nreg 90044), de 31-10-2025, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## epoetina-alfa

**Ficheiro:** `edicao/g04.json` · **Fonte:** Binocrit (epoetina alfa; EMA)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "Binocrit é indicado para adultos sem carência de ferro, antes de cirurgia elective ortopédica major"
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "A dose inicial é de 50 UI/kg, 3 vezes por semana."; "A dose semanal total recomendada situa-se entre 75 e 300 UI/kg."
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "Doentes que desenvolvam aplasia eritrocítica (AEP) após o tratamento com qualquer eritropoietina não devem receber Binocrit"
- **`prec`** (Desatualizado/incompleto; RCM 4.4): "Em doentes com insuficiência renal crónica são recomendados suplementos de ferro se os níveis séricos de ferritina forem inferiores a 100 ng/ml."
- **`ea`** (Desatualizado/incompleto; RCM 4.8): "Diarreia, Náuseas, Vómito ... Muito frequentes"; "Pirexia ... Muito frequentes"
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "A dose inicial é de 50 UI/kg por via intravenosa, 3 vezes por semana."
- **`ih`** (Desatualizado/incompleto; RCM 4.4): "A segurança de epoetina alfa não foi estabelecida em doentes com disfunção hepática."
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "só deve ser utilizada durante a gravidez se o possível benefício for superior ao possível risco para o feto"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "A epoetina alfa deve ser utilizada com precaução em mulheres a amamentar."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- intx (ciclosporina: monitorizar níveis e ajustar com o hematócrito): conforme 4.5.
- ir "Indicação principal; sem ajuste específico": o RCM não refere ajuste.

### A confirmar

- Binocrit é um biossimilar; confirmar diferenças face a Eprex/Retacrit no RCM português (as indicações de Eprex podem diferir).

### Interações (`int`; só lacunas, sem proposta)

- Lacuna int: só ciclosporina (RCM 4.5: também fármacos que diminuem a eritropoiese). Sem alvo para tacrolímus.

### Referências

- `rcm` proposto: https://www.ema.europa.eu/pt/documents/product-information/binocrit-epar-product-information_pt.pdf
- `fonte` proposta: RCM Binocrit (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.

## darbepoetina-alfa

**Ficheiro:** `edicao/g04.json` · **Fonte:** Aranesp (darbepoetina alfa; EMA)

### Discrepâncias e propostas

- **`pos`** (Desatualizado/incompleto; RCM 4.2): "A dose inicial, por via subcutânea ou intravenosa, é de 0,45 µg/kg de peso corporal, administrada numa única injeção semanal."
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "Hipertensão mal controlada."
- **`ea`** (Desatualizado/incompleto; RCM 4.8): "As reações adversas identificadas como associadas a Aranesp são a hipertensão, AVC, acontecimentos tromboembólicos, convulsões, reações alérgicas, erupção cutânea/eritema e aplasia"
- **`intx`** (Desatualizado/incompleto; RCM 4.5): "existe um potencial risco de interação com substâncias que se liguem fortemente aos glóbulos vermelhos, p. ex. ciclosporina, tacrolímus"
- **`prec`** (Desatualizado/incompleto; RCM 4.2/4.4): "Devem ser evitados valores de hemoglobina continuamente superiores a 12 g/dl"
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "Para crianças com idade ≥ 1 ano, a dose inicial por via subcutânea ou intravenosa é de 0,45 µg/kg"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "Deve-se ter precaução na prescrição de Aranesp a mulheres grávidas."
- **`al`** (Desatualizado/incompleto; RCM 4.6): "Desconhece-se se Aranesp é excretado no leite humano."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ind (DRC e quimioterapia em tumores não mieloides): conforme 4.1 (RCM: DRC em adultos e crianças; quimioterapia só em adultos).

### A confirmar

- ih "Precaução": o RCM não foi lido quanto a insuficiência hepática (4.4); confirmar.

### Interações (`int`; só lacunas, sem proposta)

- Lacuna int: lista vazia; o RCM refere ciclosporina e tacrolímus (4.5): acrescentar com gravidade 1.

### Referências

- `rcm` proposto: https://www.ema.europa.eu/pt/documents/product-information/aranesp-epar-product-information_pt.pdf
- `fonte` proposta: RCM Aranesp (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.

## filgrastim

**Ficheiro:** `edicao/g04.json` · **Fonte:** Zarzio (filgrastim; EMA)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "(com exceção da leucemia mieloide crónica e de síndromes mielodisplásicas)"
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "A dose recomendada de filgrastim é de 0,5 MU/kg/dia (5 µg/kg/dia). A primeira dose de filgrastim deve ser administrada pelo menos 24 horas após a quimioterapia citotóxica."
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "As recomendações posológicas nos doentes pediátricos são idênticas às dos adultos a receber quimioterapia citotóxica mielossupressora."
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "Zarzio não é recomendado durante a gravidez."
- **`al`** (Desatualizado/incompleto; RCM 4.6): "Desconhece-se se filgrastim/metabolitos são excretados no leite humano."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ir/ih "Sem ajuste": conforme 4.2 (perfil FC/FD semelhante em insuficiência renal ou hepática grave).
- ea (dor óssea e muscular, febre, esplenomegalia/rutura esplénica, síndrome de transudação capilar, SDRA): conforme 4.4/4.8; RCM acrescenta anemia, vómitos, náuseas e trombocitopenia.
- intx (evitar entre 24 h antes e 24 h depois da quimioterapia): conforme 4.5; acrescentar lítio (potencia o efeito) e 5-fluorouracilo (neutropenia exacerbada).
- ci "Hipersensibilidade": conforme 4.3.

### A confirmar

- Biossimilar (Zarzio): confirmar Neupogen/outros no RCM português.

### Interações (`int`; só lacunas, sem proposta)

- Lacuna int: lista vazia; o RCM menciona lítio (4.5) e 5-fluorouracilo.

### Referências

- `rcm` proposto: https://www.ema.europa.eu/pt/documents/product-information/zarzio-epar-product-information_pt.pdf
- `fonte` proposta: RCM Zarzio (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.

## heparina-sodica

**Ficheiro:** `edicao/g04.json` · **Fonte:** Heparina sódica Rovi 5000 UI/mL (CIMA, nreg 58693, 16-10-2025)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "Heparina sódica ROVI está indicado en población pediátrica a partir de los 28 días del nacimiento y en adultos"
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "un bolus intravenoso de 80 UI/kg ... pudiendo aumentar hasta 120 UI/kg"; "5.000 UI, por vía subcutánea, cada 8-10 horas"; "bolo intravenoso de 5.000 UI ... seguido de 32.000 UI/24h"
- **`ci`** (Erro clínico; RCM 4.3): "Prematuros y recién nacidos, por contener alcohol bencílico."
- **`ir`** (Desatualizado/incompleto; RCM 4.2/4.4): "Puede ser necesaria una dosis menor. Se recomienda ajustar la dosis de acuerdo al peso y los niveles de TPTA requeridos."
- **`ih`** (Desatualizado/incompleto; RCM 4.2/4.3): "Trastorno grave de la función hepática o pancreática."
- **`ped`** (Erro clínico; RCM 4.2/4.3): "la cantidad máxima diaria de Heparina sódica Rovi en niños menores de 3 años tiene que ser inferior a 9 ml de solución inyectable/kg/día"
- **`gr`** (Desatualizado/incompleto; RCM 4.2/4.6): "interrumpiéndose uno o dos días antes de la fecha del parto"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "la heparina no se excreta en la leche materna"

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ea (hemorragia, TIH, hipercaliemia, osteoporose, ↑ transaminases): conforme 4.8.
- prec (aPTT 1,5–2,5×; plaquetas; potássio): conforme 4.4; protamina não consta da 4.2–4.4 consultadas (4.9 não lida).

### A confirmar

- Fonte CIMA é de um genérico (Rovi); a ficha refere "Heparina Braun; genéricos".

### Interações (`int`; só lacunas, sem proposta)

- Lacuna int: ok para anticoagulante/antiagregante/aine; falta alvo para trombolíticos (alteplase/tenecteplase) e para fármacos hipercaliemiantes além de "k-poupador" (IECA/ARA).

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/58693/FT_58693.html
- `fonte` proposta: Ficha técnica Heparina Sódica Rovi 5.000 UI/mL solução injetável (AEMPS/CIMA, Espanha, nreg 58693), de 16-10-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## tinzaparina

**Ficheiro:** `edicao/g04.json` · **Fonte:** Innohep 14.000 UI/0,7 mL e 3.500 UI/0,35 mL (CIMA, nreg 77154 e 77339, 13-02-2025)

### Discrepâncias e propostas

- **`pos`** (Desatualizado/incompleto; RCM 4.2): "175 UI anti-Xa/kg de peso corporal administradas subcutáneamente una vez al día, durante al menos 6 días"
- **`ir`** (Erro clínico; RCM 4.2): "No se recomienda la utilización en pacientes con un aclaramiento de creatinina <30 ml/minuto ya que no se ha establecido una posología en esta población."
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "No se ha establecido todavía la seguridad y eficacia de innohep en niños menores de 18 años"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "innohep puede utilizarse durante todos los trimestres del embarazo en aquellos casos en los que esté clínicamente indicado"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "Se desconoce si tinzaparina se excreta en la leche materna."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ind (TEV incluindo cancro; profilaxia; hemodiálise): conforme 4.1 das duas FT.
- ci (TIH, hemorragia major ativa, endocardite séptica, anestesia neuraxial com dose terapêutica nas 24 h anteriores): conforme 4.3.

### A confirmar

- ih "Precaução" e ea: não verificados nesta revisão.
- prec "menor acumulação na IR do que outras HBPM": não consta do RCM consultado (4.2 só refere ausência de acumulação até ClCr 20 mL/min); confirmar.

### Interações (`int`; só lacunas, sem proposta)

- Int: "anticoagulante" 3 e "antiagregante, aine" 2 coerentes com a classe.

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/77154/FT_77154.html
- `fonte` proposta: Ficha técnica Innohep 14.000 UI anti-Xa/0,7 mL (AEMPS/CIMA, Espanha, nreg 77154) e Innohep 3.500 UI anti-Xa/0,35 mL (nreg 77339), ambas de 13-02-2025, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## fondaparinux

**Ficheiro:** `edicao/g04.json` · **Fonte:** Arixtra (fondaparinux; EMA; Anexo I com 1,5/2,5 mg e com 5/7,5/10 mg)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "Tratamento do enfarte do miocárdio com elevação do segmento ST (STEMI) em adultos tratados com trombolíticos"
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "A dose recomendada de fondaparinux é de 2,5 mg numa injeção única diária"; "continuado até um máximo de 8 dias ou até alta hospitalar"
- **`ir`** (Desatualizado/incompleto; RCM 4.2/4.3): "Em doentes com depuração da creatinina entre 20 e 50 ml/min, a dose deve ser reduzida para 1,5 mg, uma vez por dia"; "compromisso renal grave (depuração da creatinina <30 ml/min)"
- **`ih`** (Desatualizado/incompleto; RCM 4.2): "Em doentes com afeção hepática grave, fondaparinux deve ser utilizado com precaução"
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "Fondaparinux não é recomendado em crianças com idade inferior a 17 anos"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "Fondaparinux não deve ser utilizado durante a gravidez, a menos que tal seja claramente necessário."
- **`al`** (Desatualizado/incompleto; RCM 4.6): "Não se recomenda o aleitamento durante o tratamento com fondaparinux."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ci (hemorragia ativa, endocardite bacteriana aguda, ClCr <20 profilaxia / <30 tratamento): conforme 4.3.
- Doses de tratamento do TEV por peso: conforme Anexo I das apresentações de 5/7,5/10 mg.

### A confirmar

- prec "Útil em antecedentes de TIH (off-label)": não consta do RCM; mantida.
- 4.8: frequências não verificadas (hemorragia e anemia as mais frequentes).

### Interações (`int`; só lacunas, sem proposta)

- Int: fármacos que aumentam o risco (desirudina, fibrinolíticos, anti-GPIIb/IIIa, heparinas) não devem ser associados (4.4): "anticoagulante" 3 coerente; sem alvo para fibrinolíticos.

### Referências

- `rcm` proposto: https://www.ema.europa.eu/pt/documents/product-information/arixtra-epar-product-information_pt.pdf
- `fonte` proposta: RCM Arixtra (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.

## acenocumarol

**Ficheiro:** `edicao/g04.json` · **Fonte:** Sintrom 4 mg comprimidos (CIMA, nreg 25670, 13-06-2025)

### Discrepâncias e propostas

- **`pos`** (Desatualizado/incompleto; RCM 4.2): "se puede empezar con una dosis de 1 a 3 mg/día, sin la administración de una dosis de carga"
- **`ci`** (Erro clínico; RCM 4.3): "Embarazo."
- **`ir`** (Desatualizado/incompleto; RCM 4.3/4.4): "Acenocumarol no debe utilizarse en insuficiencia renal grave siempre que el riesgo hemorrágico supere el riesgo trombótico"
- **`ih`** (Desatualizado/incompleto; RCM 4.3/4.4): "Insuficiencia hepática grave."
- **`ea`** (Desatualizado/incompleto; RCM 4.8): "La hemorragia en diversos órganos es una reacción adversa frecuente asociada con el uso de Sintrom"
- **`gr`** (Erro clínico; RCM 4.3/4.6): "está contraindicado durante el embarazo"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "se recomienda administrar al bebé 1 mg de Vitamina K1 a la semana a título preventivo"

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- prec ("semivida curta, mais instável que varfarina"): coerente com o perfil FC (não verificado em 4.4/5.2).
- ind: conforme 4.1.

### A confirmar

- ci "gravidez (1.º trimestre e final)": o RCM contraindica toda a gravidez; confirmar no RCM português.
- ped "Uso especializado": o RCM consultado (4.2) não refere pediatria; confirmar.

### Interações (`int`; só lacunas, sem proposta)

- Int: "macrolido", "quinolona", "amiodarona", "fluconazol", "indutor-forte" têm correspondência em fichas existentes; as fichas de azitromicina/claritromicina/ciprofloxacina/levofloxacina declaram "varfarina" (tag partilhada com acenocumarol). Lacuna: glucosamina (↑ INR, 4.5).

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/25670/FT_25670.html
- `fonte` proposta: Ficha técnica Sintrom 4 mg comprimidos (AEMPS/CIMA, Espanha, nreg 25670), de 13-06-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## alteplase

**Ficheiro:** `edicao/g04.json` · **Fonte:** Actilyse (alteplase; CIMA, nreg 59494, 01-06-2026)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1/4.2): "Más allá de las 4,5 horas ... hay una relación beneficio/riesgo negativa asociada al tratamiento con Actilyse y no se debe administrar"
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "En pacientes con un peso corporal ≥ 65 kg ... 15 mg en forma de bolo intravenoso ... 50 mg ... 35 mg"; "La dosis recomendada total es de 0,9 mg de alteplasa/kg de peso corporal (hasta un máximo de 90 mg)"
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "pacientes con cualquier historia previa de ictus y diabetes concomitante"; "recuento plaquetar inferior a 100.000/mm 3"
- **`ped`** (Desatualizado/incompleto; RCM 4.2/4.3): "Actilyse está contraindicado en el tratamiento del ictus isquémico agudo en niños y adolescentes menores de 16 años"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "debe evaluarse el beneficio frente al riesgo potencial"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "se debe decidir si es necesario interrumpir la lactancia durante las primeras 24 horas"

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ea/prec/intx (hemorragia incl. intracraniana, angioedema com IECA; vigiar PA): coerentes com a classe; 4.4/4.8 não verificados por extenso.

### A confirmar

- Fonte CIMA (Actilyse) corresponde ao pó para injetável/perfusão (10, 20, 50 mg); a formulação de 2 mg (Cathflo) é outro RCM.
- ind "AVC com imagem >4,5 h": decisão do RG (prática clínica vs RCM).
- ir/ih: o RCM não refere ajuste; confirmar.

### Interações (`int`; só lacunas, sem proposta)

- Int: "ieca" (angioedema) coerente. Reciprocidade: as fichas de anticoagulantes e antiagregantes não têm alvo "fibrinolitico" (alteplase/tenecteplase declaram gravidade 3).

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/59494/FT_59494.html
- `fonte` proposta: Ficha técnica Actilyse (pó e solvente para solução injetável e para perfusão) (AEMPS/CIMA, Espanha, nreg 59494), de 01-06-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## tenecteplase

**Ficheiro:** `edicao/g04.json` · **Fonte:** Metalyse (tenecteplase; EMA; dois Anexo I: 40/50 mg para EAM e 25 mg para AVC)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "tratamento trombolítico da suspeita de enfarte do miocárdio com supradesnivelamento persistente do segmento ST ou Bloqueio de Ramo esquerdo recente nas 6 horas"
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "A dose necessária tem de ser administrada através de um bólus intravenoso único durante um período de, aproximadamente, 10 segundos."; "dose única máxima de 5000 unidades (25 mg de tenecteplase)"
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "Doentes sob terapêutica anticoagulante oral eficaz, (p. ex., antagonistas da vitamina K com um INR > 1,3)"; "Glicemia < 50 mg/dl ou > 400 mg/dl"
- **`prec`** (Desatualizado/incompleto; RCM 4.2/4.5): "Metalyse deve ser administrado com precaução nos idosos (≥ 75 anos) devido ao risco aumentado de hemorragia"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "É necessário avaliar os benefícios do tratamento relativamente aos potenciais riscos durante a gravidez."
- **`al`** (Desatualizado/incompleto; RCM 4.6): "decisão sobre a descontinuação da amamentação no decurso das primeiras 24 horas"

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ped "Não recomendado": coerente com 4.2 (segurança e eficácia não estabelecidas em <18 anos).
- ea (hemorragia incl. intracraniana, arritmias de reperfusão): coerente; 4.8 não verificado por extenso (hemorragia muito frequente, sobretudo superficial no local de injeção).

### A confirmar

- ir/ih: o RCM não refere ajuste; ih grave é contraindicação (4.3): ficha "Precaução" a rever.

### Interações (`int`; só lacunas, sem proposta)

- Lacuna int: o RCM refere inibidores da ECA (hipersensibilidade), antagonistas GPIIb/IIIa e ticlopidina/clopidogrel/HBPM (4.5): acrescentar alvo "ieca" (gravidade 2).

### Referências

- `rcm` proposto: https://www.ema.europa.eu/pt/documents/product-information/metalyse-epar-product-information_pt.pdf
- `fonte` proposta: RCM Metalyse (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.

## acido-tranexamico

**Ficheiro:** `edicao/g04.json` · **Fonte:** Amchafibrin 500 mg injetável (CIMA, nreg 53939, 30-07-2026) e comprimidos (nreg 88279, 16-06-2026)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "Prevención y tratamiento de las hemorragias debidas a fibrinólisis general o local en adultos y en niños mayores de 1 año de edad."
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "1 g ... de ácido tranexámico administrado mediante inyección intravenosa lenta (= 1 ml/minuto) cada 6 a 8 horas, equivalente a 15 mg/kg de peso"
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "Antecedentes de convulsiones."; "Inyección intratecal, epidural, intraventricular y aplicación intracerebral"
- **`ir`** (Desatualizado/incompleto; RCM 4.2/4.4): "Creatinina sérica 120 - 249 micromol/l ... 10 mg/kg de peso Cada 12 horas"
- **`prec`** (Desatualizado/incompleto; RCM 4.2/4.3/4.4): "EL ÁCIDO TRANEXÁMICO SOLO SE DEBE ADMINISTRAR POR VÍA INTRAVENOSA y no se debe administrar por vía intratecal o epidural"
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "la dosis es aproximadamente de 20 mg/kg/día"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "La decisión sobre el uso del ácido tranexámico durante el embarazo debe tener siempre en cuenta el riesgo potencial para el feto"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "Por lo tanto, no se recomienda la lactancia materna."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ea (náuseas, diarreia, perturbações visuais incl. cromatopsia, convulsões, trombose): conforme 4.8 (diarreia, vómitos, náuseas frequentes).
- ih "Sem ajuste": conforme 4.2 injetável ("no es necesario un ajuste de la dosis").
- intx (contracetivos hormonais e CCP/fator VIIa): conforme 4.5 (risco teórico de trombose).

### A confirmar

- ir está em creatinina sérica (µmol/L) e não em ClCr: formato não reconhecido pela calculadora; conversão para ClCr a decidir pelo RG.

### Interações (`int`; só lacunas, sem proposta)

- Int: "contracetivo-hormonal" coerente; etinilestradiol-levonorgestrel declara acido-tranexamico (reciprocidade existente).

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/53939/FT_53939.html
- `fonte` proposta: Ficha técnica Amchafibrin 500 mg solução injetável (AEMPS/CIMA, Espanha, nreg 53939), de 30-07-2026, e Amchafibrin 500 mg comprimidos (nreg 88279), de 16-06-2026, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## fitomenadiona

**Ficheiro:** `edicao/g04.json` · **Fonte:** Konakion 10 mg/mL e 2 mg/0,2 mL pediátrico (CIMA, nreg 27262, 06-10-2023)

### Discrepâncias e propostas

- **`pos`** (Desatualizado/incompleto; RCM 4.2): "se administrará lentamente (al menos durante 30 segundos) por vía intravenosa una dosis de 5-10 mg de Konakion junto con plasma fresco congelado (PFC) o concentrado de complejo de protrombina (CCP)"
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "1 mg por vía intramuscular al nacer o poco después, o 2 mg por vía oral al nacer"
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "Konakion 10 mg/ml no debe ser administrado intramuscularmente a pacientes bajo tratamiento anticoagulante"
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "no se recomienda administrar Konakion a mujeres en avanzado estado de gestación, como profilaxis de la enfermedad hemorrágica en el recién nacido"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "A dosis terapéuticas, la administración de Konakion a madres en periodo de lactancia no supone un riesgo para el recién nacido."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ind (hemorragia/risco por AVK, doença hemorrágica do recém-nascido, hipoprotrombinemia): conforme 4.1.
- prec "IV lenta (≥30 s)": conforme 4.2.

### A confirmar

- ea/ir/ih: não verificados (4.4/4.8 não lidos por extenso).

### Interações (`int`; só lacunas, sem proposta)

- Int: "varfarina, acenocumarol" coerente (4.2 inclui também fenprocumona).

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/27262/FT_27262.html
- `fonte` proposta: Ficha técnica Konakion 10 mg/mL e Konakion 2 mg/0,2 mL pediátrico (AEMPS/CIMA, Espanha, nreg 27262), de 06-10-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## complexo-protrombinico

**Ficheiro:** `edicao/g04.json` · **Fonte:** Octaplex 1000 UI (CIMA, nreg 80417, 02-12-2024)

### Discrepâncias e propostas

- **`ind`** (Desatualizado/incompleto; RCM 4.1): "Tratamiento y profilaxis perioperatoria de las hemorragias en el déficit adquirido de los factores de coagulación del complejo de protrombina"
- **`pos`** (Desatualizado/incompleto; RCM 4.2): "INR previo al tratamiento 2 – < 4 / 4 - 6 / > 6 ... 25 / 35 / 50"
- **`ci`** (Desatualizado/incompleto; RCM 4.3): "Alergia conocida a la heparina o historia de trombocitopenia inducida por heparina."
- **`ea`** (Desatualizado/incompleto; RCM 4.8): "Trombosis venosa profunda ... Frecuente"
- **`ped`** (Desatualizado/incompleto; RCM 4.2): "No se dispone de datos referentes al uso de Octaplex en la población pediátrica."
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "sólo debe usarse durante el embarazo y la lactancia si está claramente indicado"
- **`al`** (Desatualizado/incompleto; RCM 4.6): "No se ha establecido la seguridad del empleo del complejo de protrombina humana ni en mujeres embarazadas ni durante el periodo de lactancia."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- prec (associar vitamina K na reversão de AVK; medir INR): conforme 4.2/4.4 ("no es necesario repetir el tratamiento ... cuando se ha administrado vitamina K").

### A confirmar

- ir/ih: o RCM consultado não refere ajuste; confirmar.
- Marcas "Octaplex; Beriplex": a FT consultada é só do Octaplex; o Beriplex tem outro RCM.

### Interações (`int`; só lacunas, sem proposta)

- Int: "varfarina, acenocumarol" coerente.

### Referências

- `rcm` proposto: https://cima.aemps.es/cima/dochtml/ft/80417/FT_80417.html
- `fonte` proposta: Ficha técnica Octaplex 1000 UI pó e solvente para solução para perfusão (AEMPS/CIMA, Espanha, nreg 80417), de 02-12-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.

## idarucizumab

**Ficheiro:** `edicao/g04.json` · **Fonte:** Praxbind (idarucizumab; EMA)

### Discrepâncias e propostas

- **`ci`** (Desatualizado/incompleto; RCM 4.3/4.4): "Não existentes."
- **`ea`** (Desatualizado/incompleto; RCM 4.8): "Não foram identificadas reações adversas."
- **`gr`** (Desatualizado/incompleto; RCM 4.6): "Praxbind pode ser utilizado durante a gravidez, caso os benefícios clínicos esperados se sobreponham aos potenciais riscos."
- **`al`** (Desatualizado/incompleto; RCM 4.6): "Desconhece-se se o idarucizumab/metabolitos são excretados no leite humano."

(Texto proposto completo no bloco JSON, por `id` e `campo`.)

### Conforme

- ind, pos (5 g = 2 frascos de 2,5 g, perfusões de 5–10 min ou bólus; 2.ª dose de 5 g), ir/ih (sem ajuste) e ped (não estabelecido): conformes 4.1/4.2.
- prec (reiniciar dabigatrano 24 h depois): conforme 4.2; acrescentar: outro antitrombótico (p. ex., HBPM) pode iniciar-se a qualquer momento se clinicamente estável.

### A confirmar

- ea da ficha ("hipocaliemia, delírio, obstipação, febre") não consta do RCM europeu consultado; origem provável noutra ficha técnica (ex.: EUA): não validada.

### Interações (`int`; só lacunas, sem proposta)

- Int: dabigatrano (reversão): coerente; a ficha do dabigatrano não refere idarucizumab (não é interação).

### Referências

- `rcm` proposto: https://www.ema.europa.eu/pt/documents/product-information/praxbind-epar-product-information_pt.pdf
- `fonte` proposta: RCM Praxbind (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.

## Resumo em números

- Fichas revistas: 21 (sem fonte: 0; todas continuam "não validadas").
- Propostas no JSON: 192 (campos `fonte` e `rcm` incluídos: 42; `al` novos: 21).
- Por classe: Erro clínico 9; Desatualizado/incompleto 141; Formato 42.
- Pontos "A confirmar" (só no texto, sem proposta): 32.

### Erros clínicos

- `acido-acetilsalicilico`, `ci` (index.html): "Insuficiencia renal o hepática grave. Insuficiencia cardiaca grave. Tratamiento con metotrexato a dosis de 15 mg/semana o superiores"
- `varfarina`, `ci` (index.html): "Embarazo." / "Dosis elevadas de AINEs, miconazol (vía general y gel bucal), fenilbutazona"
- `varfarina`, `gr` (index.html): "no se recomienda su uso durante el embarazo" (4.3: "Embarazo.")
- `ferro-sacarose`, `ped` (edicao/g04.json): "no se recomienda el uso de Venofer en niños"
- `heparina-sodica`, `ci` (edicao/g04.json): "Prematuros y recién nacidos, por contener alcohol bencílico."
- `heparina-sodica`, `ped` (edicao/g04.json): "la cantidad máxima diaria de Heparina sódica Rovi en niños menores de 3 años tiene que ser inferior a 9 ml de solución inyectable/kg/día"
- `tinzaparina`, `ir` (edicao/g04.json): "No se recomienda la utilización en pacientes con un aclaramiento de creatinina <30 ml/minuto ya que no se ha establecido una posología en esta población."
- `acenocumarol`, `ci` (edicao/g04.json): "Embarazo."
- `acenocumarol`, `gr` (edicao/g04.json): "está contraindicado durante el embarazo"

## Propostas (JSON)

```json
[
 {
  "id": "acido-acetilsalicilico",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/62825/FT_62825.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "acido-acetilsalicilico",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Adiro 100 mg comprimidos gastrorresistentes (AEMPS/CIMA, Espanha, nreg 62825), de 29-07-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "acido-acetilsalicilico",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Úlcera péptica ativa, hemorragia ativa, asma induzida por AAS.",
  "proposto": "Hipersensibilidade ao AAS, a outros salicilatos/AINE ou à tartrazina; asma e pólipos nasais induzidos ou agravados por AAS; úlcera gastroduodenal ativa, crónica ou recorrente e antecedentes de hemorragia ou perfuração GI por AAS/AINE; hemorragia ativa; hemofilia, hipoprotrombinemia e outras coagulopatias; insuficiência renal, hepática ou cardíaca grave; metotrexato ≥15 mg/semana; <16 anos com febre, gripe ou varicela (síndrome de Reye); dose >100 mg/dia no 3.º trimestre.",
  "rcm_secao": "4.3",
  "citacao": "\"Insuficiencia renal o hepática grave. Insuficiencia cardiaca grave. Tratamiento con metotrexato a dosis de 15 mg/semana o superiores\"",
  "classe": "Erro clínico"
 },
 {
  "id": "acido-acetilsalicilico",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "Evitar na doença grave.",
  "proposto": "Contraindicado na insuficiência renal grave; precaução nos restantes graus (risco de agravamento da função renal).",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"Este medicamento está contraindicado en pacientes con insuficiencia renal grave\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-acetilsalicilico",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Evitar na doença grave.",
  "proposto": "Contraindicado na insuficiência hepática grave; precaução quando a função hepática está alterada.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"contraindicado en pacientes con insuficiencia hepática grave\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-acetilsalicilico",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Considerar IBP se risco GI elevado.",
  "proposto": "Considerar IBP se risco GI elevado. O efeito antiagregante persiste vários dias: suspender cerca de 1 semana antes de cirurgia ou extração dentária, salvo decisão em contrário. Ibuprofeno e naproxeno podem atenuar o efeito antiagregante. Risco de broncoespasmo; défice de G6PD (hemólise); gota (reduz a excreção de ácido úrico).",
  "rcm_secao": "4.4",
  "citacao": "\"siendo conveniente suspender su administración una semana antes de dichas intervenciones\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-acetilsalicilico",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Dose baixa pode ser usada (ex.: prevenção de pré-eclâmpsia).",
  "proposto": "Dose ≤100 mg/dia: apenas sob vigilância obstétrica estrita (p. ex., prevenção de pré-eclâmpsia; não consta do RCM; confirmar). Evitar no 1.º e 2.º trimestres salvo estrita necessidade. Dose >100 mg/dia: contraindicada no 3.º trimestre (toxicidade cardiopulmonar e renal fetal, prolongamento da hemorragia, atraso do parto).",
  "rcm_secao": "4.6",
  "citacao": "\"a dosis superiores de 100 mg/día está contraindicado durante el tercer trimestre del embarazo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-acetilsalicilico",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Passa para o leite em pequenas quantidades; uso ocasional não requer interrupção; uso regular ou em doses altas: interromper a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"si se toman salicilatos de manera regular o a altas dosis, la lactancia debería ser rápidamente interrumpida\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/63064/FT_63064.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Aldocumar 5 mg comprimidos (AEMPS/CIMA, Espanha, nreg 63064), de 26-01-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "FA (incluindo valvular), próteses valvulares mecânicas, TEV.",
  "proposto": "Profilaxia e tratamento da trombose venosa e da embolia pulmonar; profilaxia e tratamento das complicações tromboembólicas associadas à FA e à substituição valvular cardíaca; redução do risco de morte por EAM recorrente e de eventos tromboembólicos (AVC, embolia sistémica) após EAM.",
  "rcm_secao": "4.1",
  "citacao": "\"Después de un infarto de miocardio, ALDOCUMAR reduce el riesgo de muerte por infarto de miocardio recurrente\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "Dose ajustada ao INR; início habitual 2,5–5 mg/dia.\nINR alvo 2–3; próteses mecânicas 2,5–3,5.",
  "proposto": "Dose individualizada pelo INR (INR antes de iniciar e a cada 24 h até dose estável; depois semanal no 1.º mês e mensal). Sem dose de carga.\nInício: 2–5 mg/dia (doses mais baixas em idosos/debilitados); manutenção habitual 2–10 mg/dia.\nTEV e FA: INR 2,0–3,0.\nPós-EAM: iniciar 2–4 semanas após o EAM; INR 2,5–3,5 (cerca de 2,5 se risco hemorrágico aumentado ou com AAS).\nPrótese valvular mecânica: INR 2,5–3,5; bioprótese: INR 2,0–3,0 durante 12 semanas.\nDose esquecida: tomar no mesmo dia; nunca duplicar.",
  "rcm_secao": "4.2",
  "citacao": "\"se recomienda iniciar la terapia con 2 a 5 mg de warfarina al día\"; \"dosis de 2 a 10 mg diarios\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Hemorragia ativa; gravidez (1.º trimestre e final).",
  "proposto": "Gravidez; hemorragia ativa, diáteses hemorrágicas ou discrasias; lesões orgânicas suscetíveis de sangrar (úlcera gastroduodenal, hemorragia cerebrovascular, pericardite e derrame pericárdico, endocardite lenta); cirurgia recente ou programada do SNC, oftálmica ou intervenções traumáticas extensas; hipertensão grave; lesões graves do parênquima hepático ou renal; atividade fibrinolítica aumentada; doente não cooperante; AINE em dose alta, miconazol (via geral e gel oral), fenilbutazona e AAS em dose alta.",
  "rcm_secao": "4.3",
  "citacao": "\"Embarazo.\" / \"Dosis elevadas de AINEs, miconazol (vía general y gel bucal), fenilbutazona\"",
  "classe": "Erro clínico"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Reversão: vitamina K; hemorragia grave: CPP + vitamina K IV. Muitas interações com fármacos e alimentos.",
  "proposto": "Reversão: vitamina K; hemorragia grave: CCP + vitamina K IV. Muitas interações com fármacos e alimentos. Necrose cutânea (suspender e iniciar heparina), calcifilaxia e microembolização de colesterol: ponderar suspensão. Insuficiência renal ou hepática moderada a grave: ponderar risco/benefício.",
  "rcm_secao": "4.4",
  "citacao": "\"La terapia con warfarina debe suspenderse si se sospecha que la warfarina es la causa del desarrollo de la necrosis y debe instaurarse una terapia con heparina.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "ea",
  "atual": "Hemorragia, necrose cutânea, calcifilaxia.",
  "proposto": "Hemorragia em qualquer órgão (frequente; pode ocorrer com INR terapêutico e revelar lesão oculta); hipersensibilidade, edema; vasculite, síndrome do dedo roxo, microembolização de colesterol; dor abdominal, náuseas, vómitos, diarreia; hepatite, icterícia, ↑ enzimas hepáticas; alopécia; muito raramente necrose cutânea; calcifilaxia.",
  "rcm_secao": "4.8",
  "citacao": "\"Hemorragia fatal o no fatal procedente de cualquier tejido u órgano\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "Vigiar INR mais frequentemente.",
  "proposto": "Insuficiência renal moderada a grave: ponderar risco/benefício e vigiar o INR mais frequentemente; contraindicada na lesão grave do parênquima renal.",
  "rcm_secao": "4.3/4.4",
  "citacao": "\"Insuficiencia renal o hepática moderada a grave.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Maior sensibilidade.",
  "proposto": "Insuficiência hepática moderada a grave: maior sensibilidade; ponderar risco/benefício; contraindicada na lesão grave do parênquima hepático.",
  "rcm_secao": "4.3/4.4",
  "citacao": "\"Hipertensión grave; lesiones graves de los parénquimas hepático y renal.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "Sem dados clínicos suficientes que avalizem o uso em crianças.",
  "rcm_secao": "4.2",
  "citacao": "\"No existen datos clínicos suficientes que avalen el uso del preparado en niños\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Teratogénica; substituir por heparina.",
  "proposto": "Contraindicada: atravessa a placenta (embriopatia: hipoplasia nasal, condrodisplasia punctata, atrofia óptica, microcefalia, atraso mental; risco de hemorragia fetal/placentária). Se anticoagulação imprescindível, usar heparina. Informar a doente para contactar o médico se suspeitar de gravidez.",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda su uso durante el embarazo\" (4.3: \"Embarazo.\")",
  "classe": "Erro clínico"
 },
 {
  "id": "varfarina",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Praticamente não se deteta varfarina no leite materno; sem efeitos previstos no lactente (tempos de protrombina inalterados).",
  "rcm_secao": "4.6",
  "citacao": "\"Prácticamente no se detecta warfarina en la leche materna\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enoxaparina",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/inhixa-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "enoxaparina",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "RCM Inhixa (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "enoxaparina",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Profilaxia e tratamento do TEV; SCA; ponte de anticoagulação.",
  "proposto": "Profilaxia do TEV em doentes cirúrgicos de risco moderado e elevado e em doentes não cirúrgicos com doença aguda e mobilidade reduzida; tratamento da TVP e do EP (exceto EP que requeira trombólise ou cirurgia); tratamento prolongado da TVP/EP e prevenção de recorrência no cancro ativo; prevenção de trombos na circulação extracorporal em hemodiálise; síndrome coronária aguda (angina instável/NSTEMI, com AAS; STEMI, incluindo ICP subsequente). Ponte de anticoagulação (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"Prevenção da formação de trombos na circulação extracorporal durante a hemodiálise.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enoxaparina",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "Profilaxia: 40 mg SC/dia.\nTratamento: 1 mg/kg SC 12/12 h ou 1,5 mg/kg/dia.",
  "proposto": "Profilaxia: 40 mg SC 1×/dia (20 mg se risco moderado); em cirurgia, 1.ª dose 2 h (20 mg) ou 12 h (40 mg) antes.\nTratamento TVP/EP: 1 mg/kg SC 12/12 h ou 1,5 mg/kg 1×/dia (esta só em doentes não complicados de baixo risco de recorrência).\nCancro ativo: 1 mg/kg 12/12 h durante 5–10 dias e depois 1,5 mg/kg 1×/dia até 6 meses.\nAngina instável/NSTEMI: 1 mg/kg SC 12/12 h, com AAS.\nSTEMI <75 anos: 30 mg IV em bólus + 1 mg/kg SC, depois 1 mg/kg SC 12/12 h (máx. 100 mg nas 2 primeiras doses); ≥75 anos: 0,75 mg/kg SC 12/12 h sem bólus (máx. 75 mg nas 2 primeiras doses).\nHemodiálise: 1 mg/kg no acesso arterial no início da sessão.",
  "rcm_secao": "4.2",
  "citacao": "\"150 UI/kg (1,5 mg/kg) ou duas injeções diárias de 100 UI/kg (1 mg/kg)\"; \"bólus intravenoso (IV) único de 3000 UI (30 mg)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enoxaparina",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Hemorragia ativa; TIH prévia; anestesia neuraxial nas 12–24 h seguintes à dose.",
  "proposto": "Hipersensibilidade à enoxaparina, à heparina ou a outras HBPM; TIH imunomediada nos últimos 100 dias ou anticorpos circulantes; hemorragia ativa clinicamente significativa e condições de alto risco hemorrágico (AVC hemorrágico recente, úlcera GI, neoplasia com risco hemorrágico, cirurgia cerebral, espinal ou oftálmica recente, varizes esofágicas, malformações arteriovenosas, aneurismas); anestesia raquidiana/epidural ou loco-regional nas 24 h anteriores quando a enoxaparina é usada em dose de tratamento.",
  "rcm_secao": "4.3",
  "citacao": "\"História de trombocitopénia imunomediada induzida por heparina (TIH) nos últimos 100 dias\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enoxaparina",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "ClCr 15–30: profilaxia 20 mg/dia; tratamento 1 mg/kg/dia. <15: não recomendado.",
  "proposto": "ClCr 50–80: sem ajuste, vigilância clínica; 30–49: sem ajuste, vigilância clínica cuidadosa; 15–29: profilaxia 20 mg 1×/dia; tratamento (TVP/EP, cancro, angina instável/NSTEMI) 1 mg/kg 1×/dia; STEMI <75 anos: 30 mg IV + 1 mg/kg SC, depois 1 mg/kg SC/24 h; ≥75 anos: sem bólus, 1 mg/kg SC/24 h; <15: não recomendado (exceto hemodiálise).",
  "rcm_secao": "4.2",
  "citacao": "\"não é recomendada em doentes com doença renal terminal (depuração da creatinina <15 ml/min)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enoxaparina",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "Segurança e eficácia não estabelecidas.",
  "rcm_secao": "4.2",
  "citacao": "\"A segurança e eficácia da enoxaparina sódica na população pediátrica ainda não foram estabelecidas.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enoxaparina",
  "ficheiro": "index.html",
  "campo": "ea",
  "atual": "Hemorragia, hematoma local, trombocitopenia, hipercaliemia.",
  "proposto": "Hemorragia, anemia hemorrágica, trombocitopenia (TIH rara), trombocitose (frequentes); ↑ transaminases (muito frequente); reação alérgica, urticária, prurido, eritema; cefaleias; hematoma e dor no local de injeção; raros: hematoma espinal/neuraxial, osteoporose (>3 meses), hipercaliemia.",
  "rcm_secao": "4.8",
  "citacao": "\"Frequentes: Hemorragia, anemia hemorrágica*, trombocitopénia, trombocitose.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enoxaparina",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Anticoagulante de escolha na gravidez.",
  "proposto": "Usar apenas se o médico estabelecer necessidade clara; não atravessa a placenta no 2.º e 3.º trimestres (sem dados no 1.º); sem evidência de maior risco de hemorragia, trombocitopenia ou osteoporose do que fora da gravidez. Anticoagulante de escolha na gravidez (não consta do RCM; confirmar). Suspender previamente se anestesia epidural planeada.",
  "rcm_secao": "4.6",
  "citacao": "\"deve ser utilizada durante a gravidez apenas se o médico estabelecer uma necessidade clara\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "enoxaparina",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Pode ser usada durante a amamentação (absorção oral improvável).",
  "rcm_secao": "4.6",
  "citacao": "\"Inhixa pode ser usado durante a amamentação.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfato-ferroso",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/52994/FT_52994.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "sulfato-ferroso",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Tardyferon 80 mg comprimidos de libertação prolongada (AEMPS/CIMA, Espanha, nreg 52994), de 28-03-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "sulfato-ferroso",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "Anemia ferropénica; prevenção da carência de ferro (gravidez, perdas crónicas).",
  "proposto": "Prevenção e tratamento da anemia ferropénica (hipocrómica e pós-hemorrágica) e dos estados de carência de ferro, em adultos e crianças com ≥28 kg. Prevenção na gravidez e perdas crónicas (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"Indicado en niños con un peso mínimo de 28 kg y en adultos.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfato-ferroso",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Hemocromatose e outras sobrecargas de ferro; anemias não ferropénicas (hemolíticas, sideroblásticas); transfusões repetidas.",
  "proposto": "Sobrecarga de ferro, em particular anemia normo ou hipersiderémica (talassemia, anemia refratária, anemia por insuficiência medular); hipersensibilidade ao fármaco ou excipientes. Anemias não ferropénicas (hemolíticas, sideroblásticas) e transfusões repetidas (não consta do RCM; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "\"Sobrecarga de hierro, en particular anemia normo o hipersiderosis, como talasemia, anemia refractaria, anemia por insuficiencia medular.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfato-ferroso",
  "ficheiro": "edicao/g04.json",
  "campo": "ea",
  "atual": "Náuseas, epigastralgia, obstipação ou diarreia, fezes escuras; manchas nos dentes (formas líquidas).",
  "proposto": "Frequentes: obstipação, diarreia, distensão e dor abdominal, náuseas, alteração da cor das fezes (escurecidas); dispepsia, vómitos, gastrite; hipersensibilidade, prurido, erupção cutânea, urticária. Comprimidos mastigados, chupados ou aspirados: úlceras orais, manchas nos dentes, lesões e ulceração esofágicas, necrose/granuloma brônquico e broncostenose; raramente melanose GI e úlcera/hemorragia gástrica.",
  "rcm_secao": "4.8",
  "citacao": "\"Decoloración dental y ulceración de la boca en el contexto de una administración incorrecta\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfato-ferroso",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Doses diárias únicas ou em dias alternados melhoram absorção e tolerância (hepcidina). Vitamina C aumenta absorção. Continuar 3 meses após normalizar hemoglobina para repor reservas.",
  "proposto": "Engolir os comprimidos inteiros com água (não mastigar nem chupar). Idosos e doentes com disfagia: risco de aspiração com necrose brônquica; ponderar formulação líquida. Eficácia avaliável só após 3 meses (Hb, VCM, ferritina, saturação da transferrina); continuar para repor reservas. Hiposideremia inflamatória geralmente não responde. Fezes escuras são inofensivas. Informar o cirurgião (melanose GI). Doses únicas diárias ou em dias alternados melhoram absorção e tolerância (hepcidina; não consta do RCM; confirmar). Vitamina C aumenta a absorção.",
  "rcm_secao": "4.4",
  "citacao": "\"El control de la eficacia es útil solo después de 3 meses desde el inicio del tratamiento\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfato-ferroso",
  "ficheiro": "edicao/g04.json",
  "campo": "intx",
  "atual": "Reduz absorção de levotiroxina, quinolonas, tetraciclinas, bifosfonatos, levodopa, metildopa (separar ≥2 h). IBP, antiácidos e cálcio reduzem a absorção do ferro.",
  "proposto": "Separar ≥2 h de: bifosfonatos, tetraciclinas, fluoroquinolonas, antiácidos (Ca, Al, Mg), penicilamina, levotiroxina, cálcio e zinco, metildopa/levodopa/carbidopa, entacapona, trientina, inibidores da integrase (bictegravir: ≥2 h antes do ferro ou com alimentos). Colestiramina: ferro 1–2 h antes ou 4–6 h depois. Não associar ferro parentérico. Vitamina C aumenta a absorção; cloranfenicol pode atrasar a resposta. Cereais integrais, chá, café, vinho tinto, lacticínios e ovos reduzem a absorção (intervalo ≥2 h).",
  "rcm_secao": "4.5",
  "citacao": "\"la administración de cada fármaco se debe separar como mínimo 2 horas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfato-ferroso",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "3–6 mg/kg/dia de ferro elementar.",
  "proposto": "Não usar em crianças <28 kg (cerca de 9–10 anos); dose máxima 5 mg Fe²⁺/kg/dia. Formulações líquidas: 3–6 mg/kg/dia de ferro elementar (não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"En todo caso no debe superarse la dosis diaria de 5 mg Fe 2+ /kg de peso corporal.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfato-ferroso",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Indicado na anemia ferropénica da gravidez.",
  "proposto": "Pode ser usado se clinicamente necessário (dados bibliográficos >1000 gravidezes no 2.º/3.º trimestre sem malformações nem toxicidade fetal/neonatal); indicado na anemia ferropénica da gravidez.",
  "rcm_secao": "4.6",
  "citacao": "\"este medicamento puede usarse durante el embarazo si es clínicamente necesario\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sulfato-ferroso",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Passam quantidades baixas de ferro para o leite; sem efeitos previstos no lactente; pode ser usado.",
  "rcm_secao": "4.6",
  "citacao": "\"Este medicamento puede usarse durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/69771/FT_69771.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Ferinject 50 mg/mL (AEMPS/CIMA, Espanha, nreg 69771), de 06-08-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "Dose por défice: habitualmente 1000 mg (ou 15–20 mg/kg) em perfusão ≥15 min; dose única máx. 1000 mg (20 mg/kg); repetir após 7 dias se necessário. Bólus IV até 1000 mg conforme RCM.",
  "proposto": "Défice total de ferro (Hb <10 g/dL: 30 mg/kg se <35 kg, 1500 mg se 35–<70 kg, 2000 mg se ≥70 kg; Hb 10–<14: 15 mg/kg, 1000 mg, 1500 mg; Hb ≥14: 15 mg/kg, 500 mg, 500 mg).\nDose única (≥14 anos): máx. 15 mg/kg em injeção ou 20 mg/kg em perfusão, até 1000 mg; máx. cumulativo 1000 mg/semana; nova dose ≥7 dias depois.\nInjeção IV: 100–200 mg sem tempo mínimo; >200–500 mg a 100 mg/min; >500–1000 mg em 15 min. Perfusão em NaCl 0,9% (≥2 mg/mL): >200–500 mg em ≥6 min; >500–1000 mg em ≥15 min.\nReavaliar a Hb ≥4 semanas após a última administração.",
  "rcm_secao": "4.2",
  "citacao": "\"Una única administración de Ferinject no debe superar: 15 mg de hierro/kg ... (inyección) o 20 mg de hierro/kg (perfusión) ... 1.000 mg\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Anemia não ferropénica; sobrecarga de ferro; hipersensibilidade a outros ferros parentéricos; 1.º trimestre da gravidez.",
  "proposto": "Hipersensibilidade ao fármaco, a Ferinject ou aos excipientes; hipersensibilidade grave conhecida a outros ferros parentéricos; anemia não atribuída a carência de ferro (p. ex., outra anemia microcítica); sobrecarga de ferro ou alteração da utilização do ferro.",
  "rcm_secao": "4.3",
  "citacao": "\"anemia no atribuida a una deficiencia de hierro\"; \"indicios de sobrecarga de hierro o problemas en la utilización del hierro\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "ea",
  "atual": "Hipofosfatemia (frequente, por vezes grave e prolongada, com osteomalacia), cefaleia, náuseas, rubor, reações no local (pigmentação acastanhada por extravasão); reações de hipersensibilidade incluindo anafilaxia.",
  "proposto": "Frequentes: hipofosfatemia, cefaleia, tonturas, rubor, hipertensão, náuseas, reações no local de injeção/perfusão (incl. pigmentação por extravasão). Hipersensibilidade; raras: reações anafiláticas (incluindo mortais), síndrome de Kounis. Osteomalacia hipofosfatémica (pós-comercialização; vigiar o fosfato com doses altas repetidas ou tratamento prolongado).",
  "rcm_secao": "4.8",
  "citacao": "\"La RFA más grave es la reacción anafiláctica (rara); se han notificado muertes.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Administrar com meios de reanimação e vigiar ≥30 min. Calcular défice de ferro (Ganzoni ou tabela). Vigiar fósforo em tratamentos repetidos.",
  "proposto": "Administrar só com meios de reanimação disponíveis e observar ≥30 min. Risco de hipersensibilidade maior em alergias, asma grave, eczema e doenças imunitárias/inflamatórias (síndrome de Kounis). Calcular o défice de ferro (Ganzoni ou tabela). Vigiar o fósforo em tratamentos repetidos ou prolongados.",
  "rcm_secao": "4.4",
  "citacao": "\"Debe observarse al paciente durante al menos 30 minutos después de cada administración\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "intx",
  "atual": "Reduz absorção do ferro oral (não associar).",
  "proposto": "A absorção do ferro oral reduz-se com ferro parentérico: não iniciar ferro oral antes de ≥5 dias após a última administração.",
  "rcm_secao": "4.5",
  "citacao": "\"no deberá comenzarse la terapia con hierro oral hasta que hayan transcurrido al menos 5 días\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "ir",
  "atual": "Sem ajuste; dados limitados >200 mg em bólus na DRC em diálise.",
  "proposto": "Hemodiálise (adultos e ≥14 anos): dose única máxima de 200 mg de ferro/dia; sem outros ajustes. Não recomendado em crianças de 1–13 anos em hemodiálise.",
  "rcm_secao": "4.2",
  "citacao": "\"no debe superarse una dosis única máxima diaria de 200 mg de hierro en pacientes con nefropatía crónica que dependen de hemodiálisis\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "≥1 ano: 15 mg/kg (máx. 750 mg) por dose.",
  "proposto": "≥1 ano: máx. 15 mg/kg e 750 mg por administração (máx. cumulativo 750 mg/semana; nova dose ≥7 dias depois). <1 ano: não recomendado.",
  "rcm_secao": "4.2",
  "citacao": "\"Niños y adolescentes de 1 a 13 años ... no debe superar: 15 mg de hierro/kg ... 750 mg\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Contraindicado no 1.º trimestre; 2.º e 3.º trimestres se benefício justificar.",
  "proposto": "Dados escassos: não usar na gravidez salvo necessidade clara; limitar ao 2.º e 3.º trimestres se o benefício superar o risco (no 1.º trimestre preferir ferro oral). Bradicardia fetal transitória possível: monitorizar o feto. Em animais o ferro atravessa a placenta e pode afetar o esqueleto fetal.",
  "rcm_secao": "4.6",
  "citacao": "\"El tratamiento con Ferinject debe limitarse al segundo y tercer trimestre\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "carboximaltose-ferrica",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Passagem para o leite insignificante (≤1%); risco para o lactente improvável.",
  "rcm_secao": "4.6",
  "citacao": "\"el traspaso de hierro de Ferinject a la leche materna fue insignificante\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ferro-sacarose",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/64000/FT_64000.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "ferro-sacarose",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Venofer 20 mg/mL (AEMPS/CIMA, Espanha, nreg 64000), de 07-02-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "ferro-sacarose",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "Carência de ferro quando o ferro oral é ineficaz, não tolerado ou contraindicado (incluindo DRC em diálise com eritropoietina).",
  "proposto": "Défice de ferro: necessidade clínica de fornecimento rápido; intolerância ou má adesão ao ferro oral; doença inflamatória intestinal ativa com ferro oral ineficaz; doença renal crónica quando o ferro oral é menos eficaz (incluindo diálise com eritropoietina).",
  "rcm_secao": "4.1",
  "citacao": "\"En casos de enfermedades renales crónicas cuando los preparados de hierro por vía oral son menos eficaces.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ferro-sacarose",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Anemia não ferropénica; sobrecarga de ferro; 1.º trimestre da gravidez.",
  "proposto": "Hipersensibilidade ao fármaco ou excipientes; hipersensibilidade grave conhecida a outros ferros parentéricos; anemia não atribuível a défice de ferro; sobrecarga de ferro ou alterações hereditárias da utilização do ferro.",
  "rcm_secao": "4.3",
  "citacao": "\"Anemia no atribuible a déficit de hierro.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ferro-sacarose",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "100–200 mg IV, 1–3×/semana, até completar o défice calculado (máx. 7 mg/kg ou 500 mg por perfusão).",
  "proposto": "100–200 mg de ferro (5–10 mL) IV, 1–3×/semana, até completar o défice calculado (Ganzoni); a dose acumulada não deve ser excedida. Dose única máx. 200 mg: injeção lenta (1 mL/min) ou perfusão em NaCl 0,9% (200 mg em ≥30 min; 100 mg em ≥15 min; 50 mg em ≥8 min). Até 500 mg (máx. 7 mg/kg) por perfusão: não consta do RCM consultado; confirmar.",
  "rcm_secao": "4.2",
  "citacao": "\"De 5 a 10 mL de Venofer (100–200 mg de hierro) entre 1 y 3 veces por semana\"; \"sin exceder 10 mL de Venofer (200 mg de hierro) por inyección\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ferro-sacarose",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Vigiar ≥30 min após cada administração. Dose máxima por administração limitada (200 mg em injeção; 500 mg em perfusão, conforme RCM).",
  "proposto": "Vigiar ≥30 min após cada administração, com meios de reanimação disponíveis. Risco de hipersensibilidade maior em alergias, asma grave, eczema e doenças imunitárias/inflamatórias. Dose máxima por administração: 200 mg (500 mg em perfusão: não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.2/4.4",
  "citacao": "\"Debe observarse al paciente durante al menos 30 minutos después de cada administración de Venofer\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ferro-sacarose",
  "ficheiro": "edicao/g04.json",
  "campo": "intx",
  "atual": "Ferro oral (não associar).",
  "proposto": "Não associar a ferro oral (reduz a absorção); iniciar ferro oral só ≥5 dias após a última administração.",
  "rcm_secao": "4.5",
  "citacao": "\"únicamente debería iniciarse la terapia de hierro por vía oral como mínimo cinco días después\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ferro-sacarose",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "3 mg/kg/administração (máx. 200 mg).",
  "proposto": "Não recomendado (utilização em crianças não adequadamente estudada).",
  "rcm_secao": "4.2",
  "citacao": "\"no se recomienda el uso de Venofer en niños\"",
  "classe": "Erro clínico"
 },
 {
  "id": "ferro-sacarose",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Evitar no 1.º trimestre.",
  "proposto": "Sem dados no 1.º trimestre; 303 gravidezes no 2.º/3.º trimestre sem problemas de segurança. Não usar salvo necessidade clara; limitar ao 2.º e 3.º trimestres se benefício>risco (no 1.º trimestre, ferro oral). Bradicardia fetal possível: monitorizar o feto.",
  "rcm_secao": "4.6",
  "citacao": "\"Venofer no se debe utilizar durante el embarazo a menos que sea claramente necesario\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ferro-sacarose",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não se pode excluir exposição do lactente; num estudo (100 mg a 10 lactantes) o ferro no leite não aumentou; avaliar benefício/risco.",
  "rcm_secao": "4.6",
  "citacao": "\"se deben evaluar los beneficios y los riesgos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-folico",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/11265/FT_11265.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "acido-folico",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Acfol 5 mg comprimidos (AEMPS/CIMA, Espanha, nreg 11265), de 11-11-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "acido-folico",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "Anemia megaloblástica por défice de folato; prevenção de defeitos do tubo neural (pré-conceção e 1.º trimestre); anemias hemolíticas crónicas; doentes sob metotrexato (redução de toxicidade).",
  "proposto": "Prevenção de defeitos do tubo neural (espinha bífida, anencefalia, encefalocele) e outros defeitos congénitos, sobretudo com antecedentes, 4 semanas antes da conceção e nos 3 primeiros meses de gestação; défice de folato em anemias megaloblásticas, alcoolismo e síndromes de má absorção. Anemias hemolíticas crónicas e redução da toxicidade do metotrexato (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento del déficit de ácido fólico que cursa en procesos como anemias megaloblásticas, alcoholismo, síndromes de malabsorción.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-folico",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Anemia megaloblástica não diagnosticada (pode corrigir a anemia e mascarar défice de B12, permitindo progressão neurológica).",
  "proposto": "Hipersensibilidade; anemia perniciosa e outras anemias megaloblásticas por défice de vitamina B12 (corrige a anemia mas não as alterações neurológicas, mascarando o défice e permitindo progressão neurológica).",
  "rcm_secao": "4.3",
  "citacao": "\"contraindicado en personas afectadas por anemia perniciosa addisoniana, por anemia megaloblástica por deficiencia de vitamina B12\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-folico",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "Prevenção de DTN: 0,4 mg/dia desde ≥1 mês antes da conceção até às 12 semanas (5 mg/dia se alto risco: DTN prévio, antiepiléticos, diabetes, obesidade).\nAnemia megaloblástica: 5 mg/dia durante 4 meses.\nCom metotrexato: 5 mg 1×/semana (24–48 h após o metotrexato).",
  "proposto": "Défice de folato: 5–15 mg/dia (1–3 comp. de 5 mg) em 1–2 tomas; anemia megaloblástica por défice de folato: 5 mg/dia durante 4 meses (até 15 mg se má absorção).\nPrevenção de DTN: 1 comp. (5 mg)/dia desde 4 semanas antes da conceção até ao fim do 3.º mês de gestação; antecedentes de DTN ou antiepiléticos (valproato, carbamazepina): 5 mg/dia, como monofármaco e sob supervisão médica. Dose de 0,4 mg/dia no risco habitual (≥1 mês antes da conceção até às 12 semanas): não consta do RCM; confirmar.\nCom metotrexato: 5 mg 1×/semana, 24–48 h após o metotrexato (não consta do RCM; confirmar).",
  "rcm_secao": "4.2/4.4",
  "citacao": "\"Para el tratamiento de la anemia megaloblástica folato-deficiente se recomienda una dosis de 5 mg/dia durante 4 meses; puede ser necesario hasta 15mg\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-folico",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Excluir défice de vitamina B12 antes de tratar anemia megaloblástica.",
  "proposto": "Excluir défice de vitamina B12 antes de tratar anemia megaloblástica. Doses elevadas e contínuas podem reduzir a vitamina B12 sérica. Na prevenção de DTN usar ácido fólico isolado, nunca em multivitamínico.",
  "rcm_secao": "4.4",
  "citacao": "\"nunca formando parte de preparados multivitamínicos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-folico",
  "ficheiro": "edicao/g04.json",
  "campo": "intx",
  "atual": "Pode reduzir níveis de fenitoína e fenobarbital. Metotrexato, trimetoprim e antiepiléticos causam défice de folato.",
  "proposto": "Pode reduzir os níveis de fenobarbital, fenitoína e primidona (maior metabolismo; mais convulsões): uso concomitante não recomendado. Défice de folato com zinco, antiácidos, colestiramina, colestipol, triamtereno, antimaláricos, sulfassalazina, corticoides prolongados, contracetivos orais, carbamazepina, valproato, antagonistas do folato (metotrexato, sulfonamidas, trimetoprim, pirimetamina), álcool e antituberculosos. Cloranfenicol pode antagonizar a resposta hematopoiética.",
  "rcm_secao": "4.5",
  "citacao": "\"no se recomienda el uso concomitante con estos medicamentos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-folico",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Recomendado (ver posologia).",
  "proposto": "Pode ser usado com segurança na gravidez (ver posologia).",
  "rcm_secao": "4.6",
  "citacao": "\"El ácido fólico puede utilizarse con seguridad durante el embarazo y la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-folico",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excreta-se no leite materno; pode ser usado durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"El ácido fólico se excreta en leche materna.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/48877/FT_48877.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Optovite B12 1.000 µg solução injetável (AEMPS/CIMA, Espanha, nreg 48877), de 27-11-2026, e Becaren 1.000 µg comprimidos (nreg 90044), de 31-10-2025, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "IM (défice com sintomas neurológicos): 1 mg em dias alternados até melhoria, depois 1 mg cada 2 meses. Sem sintomas neurológicos: 1 mg 3×/semana durante 2 semanas, depois cada 1–3 meses.\nOral: 1–2 mg/dia.",
  "proposto": "IM ou SC profunda (gastrectomizados): 1000 µg/dia durante 1 semana, depois 1000 µg/semana durante 4–8 semanas e 1000 µg/mês de manutenção. Profilaxia em gastrectomia ou má absorção: 1000 µg/mês.\nOral (comp. 1000 µg): 1000 µg/dia durante 8 semanas; manutenção 1 comp./semana; na anemia perniciosa ou má absorção, a via oral pode substituir a IM de forma vitalícia se bem tolerada. Sintomas hematológicos ou neurológicos graves: iniciar por via parenteral. Oral em dose alta (1–2 mg/dia) como alternativa (não consta dos RCM consultados; confirmar).\nVia IV: não recomendada (risco de anafilaxia).\nEsquema IM da ficha (1 mg em dias alternados até melhoria, depois cada 2 meses; sem sintomas neurológicos 1 mg 3×/semana durante 2 semanas, depois cada 1–3 meses): não consta do RCM; confirmar.",
  "rcm_secao": "4.2",
  "citacao": "\"1.000 microgramos/día durante 1 semana ... 1.000 microgramos/semana durante las 4-8 semanas siguientes y 1.000 microgramos/mes\"; \"La dosis diaria recomendada es de 1000 microgramos ... durante 8 semanas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Hipersensibilidade (incluindo ao cobalto).",
  "proposto": "Hipersensibilidade à cianocobalamina, ao cobalto ou aos excipientes. Comprimidos: anemia megaloblástica por défice isolado de folato, necessidade de desintoxicação de cianeto (neuropatia óptica nutricional, neurite retrobulbar) e risco de atrofia óptica de Leber.",
  "rcm_secao": "4.3",
  "citacao": "\"Las personas con deficiencia de B 12 que corran el riesgo de padecer atrofia óptica de Leber no deben recibir cianocobalamina\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Vigiar potássio nos primeiros dias de tratamento de anemia grave. Na anemia perniciosa o tratamento é vitalício; a via oral em dose alta (1–2 mg/dia) é alternativa eficaz.",
  "proposto": "Confirmar o défice de B12 antes de tratar (pode mascarar a degeneração subaguda da medula); o ácido fólico não corrige as alterações neurológicas. Vigiar o potássio nas primeiras 48 h na anemia perniciosa grave. Doses altas podem precipitar gota; pode agravar a ambliopia tabágica/atrofia de Leber. Anafilaxia com via parenteral (dose-teste intradérmica se suspeita de sensibilidade). Anemia perniciosa: tratamento vitalício. Pode interferir com análises (anticorpos anti-fator intrínseco falsamente positivos). Via oral em dose alta (1–2 mg/dia) é alternativa eficaz (não consta dos RCM consultados; confirmar).",
  "rcm_secao": "4.4",
  "citacao": "\"se recomienda la administración de una dosis de prueba por vía intradérmica\"; \"Durante el tratamiento inicial en pacientes con anemia perniciosa se debe vigilar cuidadosamente el potasio en suero durante las primeras 48 horas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "ea",
  "atual": "Raros: dor no local, reações de hipersensibilidade, hipocaliemia no início do tratamento da anemia megaloblástica grave.",
  "proposto": "Raros: reações alérgicas (excecionalmente choque anafilático), dor no local de injeção, prurido, exantema, urticária; hipocaliemia no início do tratamento da anemia megaloblástica; no início: trombose vascular periférica, insuficiência cardíaca congestiva, edema pulmonar; policitemia vera; atrofia do nervo óptico; diarreia ligeira; reações acneiformes e febre (comprimidos).",
  "rcm_secao": "4.8",
  "citacao": "\"Trastornos del sistema inmunológico: shock anafiláctico y muerte.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "ir",
  "atual": "Sem ajuste.",
  "proposto": "Insuficiência renal moderada: dose habitual; grave: reduzir a dose e controlar regularmente a vitamina B12 sérica (risco de acumulação, sobretudo em diálise) (comprimidos).",
  "rcm_secao": "4.2/4.4",
  "citacao": "\"En caso de insuficiencia renal grave, se recomienda reducir la dosis y controlar regularmente los niveles séricos de vitamina B 12\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "ih",
  "atual": "Sem ajuste.",
  "proposto": "Sem dados farmacocinéticos nem de eficácia/segurança em insuficiência hepática (comprimidos).",
  "rcm_secao": "4.2",
  "citacao": "\"No se dispone de datos farmacocinéticos ni de experiencia clínica en pacientes con insuficiencia hepática.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "Dose ajustada (uso especializado).",
  "proposto": "Injetável indicado só em adultos; comprimidos: não usar em crianças e adolescentes (segurança e eficácia não estabelecidas).",
  "rcm_secao": "4.1/4.2",
  "citacao": "\"Becaren no se debe utilizar en niños y adolescentes.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usar se défice.",
  "proposto": "Pode ser administrada se necessário (ingestão diária recomendada 4 µg). Comprimidos: preferível evitar doses elevadas salvo indicação para dose alta.",
  "rcm_secao": "4.6",
  "citacao": "\"La vitamina B12 puede administrarse a mujeres embarazadas siempre que sea necesario\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "cianocobalamina",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excreta-se no leite materno; compatível com a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "\"B 12 puede utilizarse durante la lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/binocrit-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Binocrit (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "Anemia da doença renal crónica; anemia por quimioterapia em tumores não mieloides; programas de pré-doação autóloga; anemia em síndromes mielodisplásicos de baixo risco.",
  "proposto": "Anemia sintomática da doença renal crónica: adultos e crianças de 1–18 anos em hemodiálise, adultos em diálise peritoneal e adultos não dialisados. Adultos sob quimioterapia (tumores sólidos, linfoma maligno, mieloma múltiplo) em risco de transfusão. Adultos em programa de pré-doação autóloga (anemia moderada, Hb 10–13 g/dL, sem carência de ferro). Adultos sem carência de ferro antes de cirurgia ortopédica major eletiva com risco elevado de transfusão (Hb 10–13 g/dL). Anemia sintomática (Hb ≤10 g/dL) em adultos com SMD de risco baixo ou intermédio-1 com eritropoietina sérica <200 mU/mL.",
  "rcm_secao": "4.1",
  "citacao": "\"Binocrit é indicado para adultos sem carência de ferro, antes de cirurgia elective ortopédica major\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "DRC: 50 UI/kg 3×/semana IV ou SC (ou 75–150 UI/kg/semana), ajustar pela Hb.\nQuimioterapia: 150 UI/kg SC 3×/semana ou 450 UI/kg 1×/semana.",
  "proposto": "DRC (alvo de Hb 10–12 g/dL; subida <2 g/dL em 4 semanas): hemodiálise 50 UI/kg 3×/semana, IV preferível, ajustes de 25 UI/kg em intervalos ≥4 semanas, manutenção 75–300 UI/kg/semana; não dialisados 50 UI/kg 3×/semana (SC se IV indisponível), manutenção 3×/semana ou SC 1×/semana ou 1×/2 semanas, máx. 150 UI/kg 3×/semana, 240 UI/kg (máx. 20 000 UI) 1×/semana ou 480 UI/kg (máx. 40 000 UI) 1×/2 semanas; diálise peritoneal 50 UI/kg 2×/semana, manutenção 25–50 UI/kg 2×/semana.\nQuimioterapia: 150 UI/kg SC 3×/semana ou 450 UI/kg SC 1×/semana (Hb ≤10 g/dL); 300 UI/kg 3×/semana se resposta insuficiente às 4 semanas; manter até 1 mês após a quimioterapia.\nPré-doação autóloga: 600 UI/kg IV 2×/semana durante 3 semanas antes da cirurgia.\nCirurgia ortopédica: 600 UI/kg SC semanalmente nos dias −21, −14, −7 e 0 (ou 300 UI/kg/dia durante 10 dias antes, no dia e 4 dias após).\nSMD: 450 UI/kg SC 1×/semana (máx. 40 000 UI), máx. 1050 UI/kg (80 000 UI)/semana.",
  "rcm_secao": "4.2",
  "citacao": "\"A dose inicial é de 50 UI/kg, 3 vezes por semana.\"; \"A dose semanal total recomendada situa-se entre 75 e 300 UI/kg.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Aplasia eritrocitária pura após eritropoietina; hipertensão não controlada; impossibilidade de tromboprofilaxia em cirurgia eletiva.",
  "proposto": "Hipersensibilidade; aplasia eritrocitária pura após qualquer eritropoietina; hipertensão não controlada; contraindicações dos programas de pré-doação autóloga. Cirurgia ortopédica eletiva sem pré-doação: doença coronária grave, doença arterial periférica, carotídea ou cerebrovascular, EAM ou AVC recentes; doentes cirúrgicos que não possam receber profilaxia antitrombótica adequada.",
  "rcm_secao": "4.3",
  "citacao": "\"Doentes que desenvolvam aplasia eritrocítica (AEP) após o tratamento com qualquer eritropoietina não devem receber Binocrit\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Alvo de Hb 10–12 g/dL (não exceder 12; subidas >2 g/dL em 4 semanas). Repor ferro (ferritina >100–200 ng/mL). Vigiar PA.",
  "proposto": "Alvo de Hb 10–12 g/dL (não exceder 12; crianças em hemodiálise 9,5–11); evitar subidas >2 g/dL em 4 semanas. Tratar antes outras causas de anemia; repor ferro (DRC: suplementar se ferritina <100 ng/mL; oncologia: saturação de transferrina <20%). Vigiar PA (crises hipertensivas com encefalopatia), plaquetas nas primeiras 8 semanas e risco trombótico. Registar nome comercial e lote.",
  "rcm_secao": "4.4",
  "citacao": "\"Em doentes com insuficiência renal crónica são recomendados suplementos de ferro se os níveis séricos de ferritina forem inferiores a 100 ng/ml.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "ea",
  "atual": "Hipertensão, cefaleia, sintomas gripais, trombose (incluindo do acesso vascular), AVC; aplasia eritrocitária pura (anticorpos, rara); possível progressão tumoral.",
  "proposto": "Muito frequentes: diarreia, náuseas, vómitos, pirexia. Frequentes: cefaleia, hipertensão, tromboses venosas e arteriais (incluindo do acesso vascular e AVC), tosse, erupção cutânea, artralgia/dor óssea/mialgia, doença de tipo gripal. Pouco frequentes: convulsões, hipercaliemia, hipersensibilidade, urticária. Aplasia eritrocítica pura mediada por anticorpos (<1/10 000); crise hipertensiva; possível progressão tumoral.",
  "rcm_secao": "4.8",
  "citacao": "\"Diarreia, Náuseas, Vómito ... Muito frequentes\"; \"Pirexia ... Muito frequentes\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "DRC: dose por peso (uso especializado).",
  "proposto": "Hemodiálise (1–18 anos): alvo de Hb 9,5–11 g/dL; início 50 UI/kg IV 3×/semana, ajustes de 25 UI/kg. Segurança e eficácia não estabelecidas na DRC antes da diálise, em quimioterapia, pré-doação autóloga e cirurgia ortopédica.",
  "rcm_secao": "4.2",
  "citacao": "\"A dose inicial é de 50 UI/kg por via intravenosa, 3 vezes por semana.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "ih",
  "atual": "Precaução.",
  "proposto": "Usar com precaução na insuficiência hepática crónica; segurança não estabelecida na disfunção hepática.",
  "rcm_secao": "4.4",
  "citacao": "\"A segurança de epoetina alfa não foi estabelecida em doentes com disfunção hepática.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Dados limitados ou inexistentes; toxicidade reprodutiva em animais: usar só se o benefício superar o risco. Não recomendada em grávidas em pré-doação autóloga.",
  "rcm_secao": "4.6",
  "citacao": "\"só deve ser utilizada durante a gravidez se o possível benefício for superior ao possível risco para o feto\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "epoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretada no leite humano; usar com precaução; decidir entre interromper a amamentação ou o tratamento. Não recomendada em cirúrgicas a amamentar em pré-doação autóloga.",
  "rcm_secao": "4.6",
  "citacao": "\"A epoetina alfa deve ser utilizada com precaução em mulheres a amamentar.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "darbepoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/aranesp-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "darbepoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Aranesp (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "darbepoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "DRC: 0,45 µg/kg 1×/semana ou 0,75 µg/kg cada 2 semanas SC/IV; manutenção cada 2–4 semanas.\nQuimioterapia: 500 µg SC cada 3 semanas (ou 2,25 µg/kg/semana).",
  "proposto": "DRC (adultos; alvo de Hb 10–12 g/dL): início 0,45 µg/kg SC ou IV 1×/semana; em não dialisados, alternativamente SC 0,75 µg/kg de 2 em 2 semanas ou 1,5 µg/kg 1×/mês. Aumentar ≈25% se Hb <1 g/dL em 4 semanas (≥4 semanas entre aumentos); reduzir ≈25% se subida >2 g/dL em 4 semanas ou Hb >12 g/dL. Manutenção semanal ou quinzenal (mensal em não dialisados).\nQuimioterapia (SC): 500 µg de 3 em 3 semanas ou 2,25 µg/kg 1×/semana.",
  "rcm_secao": "4.2",
  "citacao": "\"A dose inicial, por via subcutânea ou intravenosa, é de 0,45 µg/kg de peso corporal, administrada numa única injeção semanal.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "darbepoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Hipertensão não controlada.",
  "proposto": "Hipersensibilidade à substância ativa ou aos excipientes; hipertensão mal controlada.",
  "rcm_secao": "4.3",
  "citacao": "\"Hipertensão mal controlada.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "darbepoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "ea",
  "atual": "Hipertensão, trombose, AVC, reações no local, aplasia eritrocitária pura (rara).",
  "proposto": "Muito frequentes: hipertensão, hipersensibilidade. Frequentes: AVC, dor no local de injeção, erupção cutânea/eritema. Pouco frequentes: convulsões. Também acontecimentos tromboembólicos e aplasia eritrocitária pura mediada por anticorpos.",
  "rcm_secao": "4.8",
  "citacao": "\"As reações adversas identificadas como associadas a Aranesp são a hipertensão, AVC, acontecimentos tromboembólicos, convulsões, reações alérgicas, erupção cutânea/eritema e aplasia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "darbepoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "intx",
  "atual": "Sem interações relevantes.",
  "proposto": "Risco potencial de interação com substâncias que se ligam fortemente aos eritrócitos (ciclosporina, tacrolímus): monitorizar concentrações e ajustar a dose conforme a hemoglobina.",
  "rcm_secao": "4.5",
  "citacao": "\"existe um potencial risco de interação com substâncias que se liguem fortemente aos glóbulos vermelhos, p. ex. ciclosporina, tacrolímus\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "darbepoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Como epoetina: Hb alvo 10–12 g/dL; ferro adequado; vigiar PA.",
  "proposto": "Hb alvo 10–12 g/dL (não exceder 12; subida <2 g/dL em 4 semanas); assegurar reservas de ferro; vigiar PA. Fraca resposta: investigar outras causas. Na quimioterapia, só via SC.",
  "rcm_secao": "4.2/4.4",
  "citacao": "\"Devem ser evitados valores de hemoglobina continuamente superiores a 12 g/dl\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "darbepoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "≥1 ano: dose por peso.",
  "proposto": "DRC ≥1 ano: 0,45 µg/kg SC ou IV 1×/semana (ou 0,75 µg/kg SC de 2 em 2 semanas em não dialisados); <6 anos podem precisar de doses de manutenção maiores. <1 ano: sem ensaios aleatorizados. Quimioterapia: sem indicação pediátrica.",
  "rcm_secao": "4.2",
  "citacao": "\"Para crianças com idade ≥ 1 ano, a dose inicial por via subcutânea ou intravenosa é de 0,45 µg/kg\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "darbepoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Sem estudos adequados em grávidas (animais sem efeitos diretos prejudiciais); precaução na prescrição.",
  "rcm_secao": "4.6",
  "citacao": "\"Deve-se ter precaução na prescrição de Aranesp a mulheres grávidas.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "darbepoetina-alfa",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretada no leite humano; decidir entre interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "\"Desconhece-se se Aranesp é excretado no leite humano.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "filgrastim",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/zarzio-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "filgrastim",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Zarzio (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "filgrastim",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "Neutropenia induzida por quimioterapia (profilaxia e redução da duração); mobilização de células progenitoras; neutropenia congénita grave; neutropenia na infeção VIH avançada.",
  "proposto": "Redução da duração da neutropenia e da incidência de neutropenia febril sob quimioterapia citotóxica estabelecida (exceto LMC e síndromes mielodisplásicas) e da duração da neutropenia sob terapêutica mieloablativa seguida de transplante de medula; mobilização de células progenitoras do sangue periférico (doentes e dadores saudáveis); neutropenia congénita, cíclica ou idiopática grave (CAN ≤0,5×10⁹/L, com infeções graves ou recorrentes), em adultos e crianças; neutropenia persistente (CAN ≤1,0×10⁹/L) na infeção VIH avançada, quando outras opções são inapropriadas.",
  "rcm_secao": "4.1",
  "citacao": "\"(com exceção da leucemia mieloide crónica e de síndromes mielodisplásicas)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "filgrastim",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "5 µg/kg/dia SC, iniciando ≥24 h após a quimioterapia, até recuperação dos neutrófilos.",
  "proposto": "Quimioterapia: 5 µg/kg/dia (0,5 MU/kg/dia) SC ou em perfusão IV, 1.ª dose ≥24 h após a quimioterapia, até ultrapassar o nadir neutrofílico e normalizar a contagem.\nTransplante de medula mieloablativo: 10 µg/kg/dia (1,0 MU/kg/dia) em perfusão, 1.ª dose ≥24 h após a quimioterapia e ≥24 h após a infusão da medula; titular pela resposta neutrofílica.\nMobilização de CPSP: monoterapia 10 µg/kg/dia durante 5–7 dias; após quimioterapia mielossupressora 5 µg/kg/dia; dadores saudáveis 10 µg/kg/dia durante 4–5 dias.\nNeutropenia congénita grave: 12 µg/kg/dia; idiopática ou cíclica: 5 µg/kg/dia, em dose única ou dividida, ajustando à resposta.\nVIH avançado: 1 µg/kg/dia, titulando até máx. 4 µg/kg/dia; manutenção 30 MU/dia em dias alternados.",
  "rcm_secao": "4.2",
  "citacao": "\"A dose recomendada de filgrastim é de 0,5 MU/kg/dia (5 µg/kg/dia). A primeira dose de filgrastim deve ser administrada pelo menos 24 horas após a quimioterapia citotóxica.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "filgrastim",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "5 µg/kg/dia.",
  "proposto": "Quimioterapia e neutropenia congénita grave: mesmas doses por kg que no adulto (5 µg/kg/dia na quimioterapia; 12 µg/kg/dia na neutropenia congénita grave). Não administrar doses <0,3 mL com a seringa pré-cheia.",
  "rcm_secao": "4.2",
  "citacao": "\"As recomendações posológicas nos doentes pediátricos são idênticas às dos adultos a receber quimioterapia citotóxica mielossupressora.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "filgrastim",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Não recomendado na gravidez (toxicidade reprodutiva em animais; passagem placentária descrita; dados limitados ou inexistentes).",
  "rcm_secao": "4.6",
  "citacao": "\"Zarzio não é recomendado durante a gravidez.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "filgrastim",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite humano; decidir entre interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "\"Desconhece-se se filgrastim/metabolitos são excretados no leite humano.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "heparina-sodica",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/58693/FT_58693.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "heparina-sodica",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Heparina Sódica Rovi 5.000 UI/mL solução injetável (AEMPS/CIMA, Espanha, nreg 58693), de 16-10-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "heparina-sodica",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "Tratamento e profilaxia de tromboembolismo venoso; síndrome coronária aguda; anticoagulação em circulação extracorporal e hemodiálise; situações com necessidade de anticoagulação rapidamente reversível (alto risco hemorrágico, IR grave).",
  "proposto": "Tratamento e prevenção do TEV (TVP, EP); tratamento e prevenção do tromboembolismo arterial periférico; doença coronária (angina instável, EAM); prevenção de trombose no circuito extracorporal em cirurgia cardíaca e vascular e hemodiálise; indicada em adultos e crianças ≥28 dias. Situações com necessidade de anticoagulação rapidamente reversível (alto risco hemorrágico, IR grave): não consta do RCM; confirmar.",
  "rcm_secao": "4.1",
  "citacao": "\"Heparina sódica ROVI está indicado en población pediátrica a partir de los 28 días del nacimiento y en adultos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "heparina-sodica",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "TEV tratamento IV: bólus 80 UI/kg, perfusão 18 UI/kg/h, ajustar por aPTT/anti-Xa.\nSCA: bólus 60 UI/kg (máx. 4000–5000 UI), perfusão 12 UI/kg/h (máx. 1000 UI/h).\nProfilaxia SC: 5000 UI cada 8–12 h.",
  "proposto": "Tratamento TEV/tromboembolismo arterial periférico: bólus IV 80 UI/kg (até 120 UI/kg no EP grave), depois 18 UI/kg/h em perfusão; aPTT 1,5–2,5× controlo (1.º controlo 4–6 h após início).\nProfilaxia TEV: 5000 UI SC cada 8–10 h durante 7 dias ou até deambulação (1.ª dose 1–2 h antes da cirurgia).\nAngina instável/EAM sem trombólise: bólus 5000 UI, depois 32 000 UI/24 h em perfusão ajustada ao aPTT; EAM após trombólise: bólus 5000 UI, depois 24 000 UI/24 h.\nSCA (esquema por peso: bólus 60 UI/kg, máx. 4000–5000 UI, perfusão 12 UI/kg/h, máx. 1000 UI/h): não consta do RCM; confirmar.\nCirurgia cardíaca (circulação extracorporal): 150–300 UI/kg.\nHemodiálise: bólus 25–30 UI/kg, depois 1500–2000 UI/h; parar ≈30 min antes do fim.",
  "rcm_secao": "4.2",
  "citacao": "\"un bolus intravenoso de 80 UI/kg ... pudiendo aumentar hasta 120 UI/kg\"; \"5.000 UI, por vía subcutánea, cada 8-10 horas\"; \"bolo intravenoso de 5.000 UI ... seguido de 32.000 UI/24h\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "heparina-sodica",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Hemorragia ativa grave; antecedentes de TIH; endocardite bacteriana; hemorragia intracraniana recente; anestesia neuroaxial com dose terapêutica.",
  "proposto": "Hipersensibilidade à heparina ou a substâncias de origem porcina; antecedentes ou suspeita de TIH imunomediada; hemorragia ativa ou risco hemorrágico por alteração da hemostasia; disfunção grave hepática ou pancreática; lesões ou cirurgia do SNC, olhos e ouvidos; CID atribuível a TIH; endocardite bacteriana aguda; lesões orgânicas suscetíveis de sangrar (úlcera péptica ativa, AVC hemorrágico, aneurismas ou neoplasias cerebrais); anestesia regional em cirurgia programada se heparina em dose terapêutica; prematuros e recém-nascidos (álcool benzílico).",
  "rcm_secao": "4.3",
  "citacao": "\"Prematuros y recién nacidos, por contener alcohol bencílico.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "heparina-sodica",
  "ficheiro": "edicao/g04.json",
  "campo": "ir",
  "atual": "Sem ajuste (opção preferível na IR grave); ajustar pelo aPTT.",
  "proposto": "Pode ser necessária dose menor: ajustar pelo peso e pelo aPTT. Risco de hemorragia e de hipercaliemia aumentado. Opção preferível na IR grave (não consta do RCM; confirmar).",
  "rcm_secao": "4.2/4.4",
  "citacao": "\"Puede ser necesaria una dosis menor. Se recomienda ajustar la dosis de acuerdo al peso y los niveles de TPTA requeridos.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "heparina-sodica",
  "ficheiro": "edicao/g04.json",
  "campo": "ih",
  "atual": "Precaução.",
  "proposto": "Contraindicada na disfunção grave da função hepática ou pancreática; nos restantes casos, precaução e dose menor se necessário, ajustada ao aPTT.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"Trastorno grave de la función hepática o pancreática.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "heparina-sodica",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "Bólus 75 UI/kg, perfusão 20–28 UI/kg/h conforme idade.",
  "proposto": "≥28 dias: bólus 80 UI/kg, depois 18 UI/kg/h, ajustando para aPTT 1,5–2,5× controlo. <3 anos: dose diária máx. <9 mL de solução injetável/kg/dia (álcool benzílico). Prematuros e recém-nascidos: contraindicado.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"la cantidad máxima diaria de Heparina sódica Rovi en niños menores de 3 años tiene que ser inferior a 9 ml de solución inyectable/kg/día\"",
  "classe": "Erro clínico"
 },
 {
  "id": "heparina-sodica",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Não atravessa a placenta; utilizável.",
  "proposto": "Não atravessa a placenta, mas o uso na gravidez associou-se a efeitos adversos (morte perinatal, prematuridade; categoria C). Usar com precaução e vigilância, sobretudo no último trimestre, suspendendo 1–2 dias antes do parto (hemorragia feto-materna). Profilaxia: 5000 UI SC cada 8–12 h (até 10 000 UI cada 12 h no 3.º trimestre).",
  "rcm_secao": "4.2/4.6",
  "citacao": "\"interrumpiéndose uno o dos días antes de la fecha del parto\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "heparina-sodica",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Não se excreta no leite materno; usar com precaução (casos de osteoporose grave e alterações vertebrais em lactantes tratadas).",
  "rcm_secao": "4.6",
  "citacao": "\"la heparina no se excreta en la leche materna\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tinzaparina",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/77154/FT_77154.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "tinzaparina",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Innohep 14.000 UI anti-Xa/0,7 mL (AEMPS/CIMA, Espanha, nreg 77154) e Innohep 3.500 UI anti-Xa/0,35 mL (nreg 77339), ambas de 13-02-2025, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "tinzaparina",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "Tratamento: 175 UI/kg SC 1×/dia.\nProfilaxia: 3500 UI (risco moderado) ou 4500 UI (alto risco) SC 1×/dia.",
  "proposto": "Tratamento TVP/EP: 175 UI anti-Xa/kg SC 1×/dia, ≥6 dias e até anticoagulação oral adequada. Cancro ativo: 175 UI/kg/dia durante 6 meses (reavaliar o benefício além desse período).\nProfilaxia cirúrgica: risco moderado 3500 UI (2 h antes da cirurgia), risco elevado (ortopédica/oncológica) 4500 UI (12 h antes), depois 1×/dia. Não cirúrgicos imobilizados: 3500 UI (risco moderado) ou 4500 UI (risco elevado) 1×/dia.\nHemodiálise/hemofiltração: ≤4 h bólus 2000–2500 UI no início; >4 h bólus 2500 UI + 750 UI/h; ajustes de 500 UI; anti-Xa alvo ≈0,5 UI/mL 1 h após.",
  "rcm_secao": "4.2",
  "citacao": "\"175 UI anti-Xa/kg de peso corporal administradas subcutáneamente una vez al día, durante al menos 6 días\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tinzaparina",
  "ficheiro": "edicao/g04.json",
  "campo": "ir",
  "atual": "ClCr ≥20: sem ajuste; <20: precaução, considerar anti-Xa.",
  "proposto": "ClCr ≥30: sem ajuste; <30: não recomendado (posologia não estabelecida). Sem acumulação documentada até ClCr 20 mL/min; se necessário, iniciar com monitorização da atividade anti-Xa e ajustar a dose, se o benefício compensar o risco.",
  "rcm_secao": "4.2",
  "citacao": "\"No se recomienda la utilización en pacientes con un aclaramiento de creatinina <30 ml/minuto ya que no se ha establecido una posología en esta población.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "tinzaparina",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Segurança e eficácia não estabelecidas em <18 anos; sem recomendação posológica.",
  "rcm_secao": "4.2",
  "citacao": "\"No se ha establecido todavía la seguridad y eficacia de innohep en niños menores de 18 años\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tinzaparina",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Utilizável na gravidez.",
  "proposto": "Pode ser usada em todos os trimestres se clinicamente indicado (>2200 gravidezes sem malformações nem toxicidade fetal/neonatal; não atravessa a placenta), sob supervisão de especialista. Não recomendada em grávidas com válvulas cardíacas protésicas (falência terapêutica). Epidural: ≥24 h após dose de tratamento; ≥12 h após dose profilática.",
  "rcm_secao": "4.6",
  "citacao": "\"innohep puede utilizarse durante todos los trimestres del embarazo en aquellos casos en los que esté clínicamente indicado\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tinzaparina",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretada no leite materno (mínima em animais); decidir entre interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "\"Se desconoce si tinzaparina se excreta en la leche materna.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fondaparinux",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/arixtra-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "fondaparinux",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Arixtra (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "fondaparinux",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "Profilaxia de TEV (cirurgia ortopédica e abdominal, doentes médicos); tratamento de TVP e TEP; trombose venosa superficial; síndrome coronária aguda sem supradesnivelamento ST.",
  "proposto": "Profilaxia do TEV em adultos: cirurgia ortopédica major dos membros inferiores, cirurgia abdominal de risco elevado e doentes não cirúrgicos imobilizados por doença aguda. Tratamento da TVP e do TEP (adultos). Trombose venosa superficial aguda, sintomática e espontânea dos membros inferiores, sem TVP. Angina instável/NSTEMI (quando ICP urgente <120 min não indicada) e STEMI (tratados com trombolíticos ou sem reperfusão inicial).",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamento do enfarte do miocárdio com elevação do segmento ST (STEMI) em adultos tratados com trombolíticos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fondaparinux",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "Profilaxia: 2,5 mg SC 1×/dia (iniciar 6 h após cirurgia).\nTrombose venosa superficial: 2,5 mg/dia 30–45 dias.\nTratamento TEV: <50 kg 5 mg; 50–100 kg 7,5 mg; >100 kg 10 mg SC 1×/dia.",
  "proposto": "Profilaxia: 2,5 mg SC 1×/dia, a 1.ª dose 6 h após a cirurgia (após hemostase); mínimo 5–9 dias; fratura da anca: considerar mais 24 dias. Doentes não cirúrgicos: 6–14 dias.\nTrombose venosa superficial: 2,5 mg/dia, mínimo 30 e máx. 45 dias; não administrar nas 24 h antes de cirurgia.\nAngina instável/NSTEMI: 2,5 mg SC 1×/dia, até 8 dias ou alta.\nSTEMI: 2,5 mg/dia (1.ª dose IV, restantes SC), até 8 dias ou alta. CABG: não dar nas 24 h anteriores; reiniciar 48 h após.\nTratamento TEV: <50 kg 5 mg; 50–100 kg 7,5 mg; >100 kg 10 mg SC 1×/dia, ≥5 dias e até INR 2–3 com AVK.",
  "rcm_secao": "4.2",
  "citacao": "\"A dose recomendada de fondaparinux é de 2,5 mg numa injeção única diária\"; \"continuado até um máximo de 8 dias ou até alta hospitalar\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fondaparinux",
  "ficheiro": "edicao/g04.json",
  "campo": "ir",
  "atual": "Profilaxia: ClCr 20–50: 1,5 mg/dia; <20: contraindicado. Tratamento: ClCr 30–50: precaução (>100 kg: 7,5 mg após dose inicial); <30: contraindicado.",
  "proposto": "ClCr 30–50: profilaxia e trombose venosa superficial 1,5 mg/dia; SCA sem ajuste; tratamento TEV com precaução (>100 kg: considerar 7,5 mg/dia após a dose inicial de 10 mg); 20–29: profilaxia e trombose venosa superficial 1,5 mg/dia; SCA sem ajuste; tratamento TEV contraindicado; <20: contraindicado.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"Em doentes com depuração da creatinina entre 20 e 50 ml/min, a dose deve ser reduzida para 1,5 mg, uma vez por dia\"; \"compromisso renal grave (depuração da creatinina <30 ml/min)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fondaparinux",
  "ficheiro": "edicao/g04.json",
  "campo": "ih",
  "atual": "Precaução.",
  "proposto": "Profilaxia e SCA: sem ajuste na afeção ligeira ou moderada; grave: precaução. Trombose venosa superficial e baixo peso (<50 kg): não recomendado na afeção hepática grave.",
  "rcm_secao": "4.2",
  "citacao": "\"Em doentes com afeção hepática grave, fondaparinux deve ser utilizado com precaução\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fondaparinux",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "Não recomendado.",
  "proposto": "Não recomendado em crianças <17 anos (dados insuficientes).",
  "rcm_secao": "4.2",
  "citacao": "\"Fondaparinux não é recomendado em crianças com idade inferior a 17 anos\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fondaparinux",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Dados insuficientes: não usar na gravidez salvo necessidade clara.",
  "rcm_secao": "4.6",
  "citacao": "\"Fondaparinux não deve ser utilizado durante a gravidez, a menos que tal seja claramente necessário.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fondaparinux",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado no leite de rata (desconhecido no humano); não se recomenda a amamentação durante o tratamento (absorção oral na criança improvável).",
  "rcm_secao": "4.6",
  "citacao": "\"Não se recomenda o aleitamento durante o tratamento com fondaparinux.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acenocumarol",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/25670/FT_25670.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "acenocumarol",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Sintrom 4 mg comprimidos (AEMPS/CIMA, Espanha, nreg 25670), de 13-06-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "acenocumarol",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "Iniciar 2–4 mg/dia (1–2 mg em idosos), ajustar pelo INR; manutenção habitual 1–8 mg/dia.",
  "proposto": "Dose única diária, à mesma hora. Início: 1–3 mg/dia sem dose de carga se INR basal normal (doses menores em ≥65 anos, doença hepática, IC grave com congestão hepática e desnutridos), com heparina nos primeiros 4–5 dias ou até 2 INR terapêuticos com ≥24 h de intervalo. INR diário a partir da 2.ª–3.ª dose até estabilizar; manutenção individual, INR pelo menos mensal (habitual 1–8 mg/dia: não consta do RCM; confirmar).\nINR alvo: TEV, FA, pós-EAM de risco, valvulopatia mitral reumática (AE >55 mm ou trombo), bioprótese mitral e prótese mecânica aórtica 2,0–3,0; prótese mecânica mitral ou dupla 2,5–3,5; miocardiopatia dilatada 2,0–3,5; síndrome antifosfolipídico 2,0–3,0 (2,5–3,5 se recorrência).\nDose esquecida: tomar no mesmo dia; nunca duplicar.",
  "rcm_secao": "4.2",
  "citacao": "\"se puede empezar con una dosis de 1 a 3 mg/día, sin la administración de una dosis de carga\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acenocumarol",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Hemorragia ativa ou diátese hemorrágica; gravidez (1.º trimestre e final); HTA grave não controlada; endocardite; cirurgia recente do SNC ou ocular.",
  "proposto": "Hipersensibilidade ao acenocumarol ou derivados cumarínicos; gravidez; doentes incapazes de cooperar (idosos sem vigilância, alcoólicos, doentes psiquiátricos); diátese hemorrágica ou discrasia; cirurgia recente ou programada do SNC, oftálmica ou intervenções traumáticas extensas; úlcera péptica ou hemorragia GI, urogenital ou respiratória, hemorragia cerebrovascular, pericardite aguda e derrame pericárdico, endocardite infecciosa; HTA grave; insuficiência hepática grave; insuficiência renal grave se o risco hemorrágico superar o trombótico; coagulopatias e trombocitopenia <50×10⁹/L; atividade fibrinolítica aumentada.",
  "rcm_secao": "4.3",
  "citacao": "\"Embarazo.\"",
  "classe": "Erro clínico"
 },
 {
  "id": "acenocumarol",
  "ficheiro": "edicao/g04.json",
  "campo": "ir",
  "atual": "Precaução (maior sensibilidade); contraindicado em IR grave (conforme RCM).",
  "proposto": "Insuficiência renal ligeira a moderada: maior risco hemorrágico, precaução; grave: contraindicado se o risco hemorrágico superar o trombótico. Vigiar nefropatia relacionada com anticoagulantes se INR supraterapêutico e hematúria.",
  "rcm_secao": "4.3/4.4",
  "citacao": "\"Acenocumarol no debe utilizarse en insuficiencia renal grave siempre que el riesgo hemorrágico supere el riesgo trombótico\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acenocumarol",
  "ficheiro": "edicao/g04.json",
  "campo": "ih",
  "atual": "Contraindicado em IH grave.",
  "proposto": "Ligeira a moderada: precaução (doses menores); grave: contraindicado.",
  "rcm_secao": "4.3/4.4",
  "citacao": "\"Insuficiencia hepática grave.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acenocumarol",
  "ficheiro": "edicao/g04.json",
  "campo": "ea",
  "atual": "Hemorragia; necrose cutânea (rara, défice de proteína C); alopecia; reações de hipersensibilidade.",
  "proposto": "Frequente: hemorragia (relacionada com dose, idade e doença de base). Raras: hipersensibilidade (urticária, exantema), diminuição do apetite, náuseas, vómitos, alopécia. Muito raras: vasculite, lesão hepática, necrose cutânea hemorrágica (défice de proteína C/S). Frequência não conhecida: calcifilaxia, anemia, nefropatia relacionada com anticoagulantes.",
  "rcm_secao": "4.8",
  "citacao": "\"La hemorragia en diversos órganos es una reacción adversa frecuente asociada con el uso de Sintrom\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acenocumarol",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Teratogénico (embriopatia cumarínica); substituir por HBPM.",
  "proposto": "Contraindicado (malformações congénitas); mulheres em idade fértil: contraceção eficaz. Substituir por HBPM.",
  "rcm_secao": "4.3/4.6",
  "citacao": "\"está contraindicado durante el embarazo\"",
  "classe": "Erro clínico"
 },
 {
  "id": "acenocumarol",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Passa para o leite em pequenas quantidades, sem efeitos esperados no lactente; vigiar o INR materno; recomenda-se vitamina K1 1 mg/semana ao lactente a título preventivo.",
  "rcm_secao": "4.6",
  "citacao": "\"se recomienda administrar al bebé 1 mg de Vitamina K1 a la semana a título preventivo\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59494/FT_59494.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "alteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Actilyse (pó e solvente para solução injetável e para perfusão) (AEMPS/CIMA, Espanha, nreg 59494), de 01-06-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "alteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "AVC isquémico agudo (até 4,5 h, ou mais tempo em casos selecionados com imagem); tromboembolismo pulmonar maciço com instabilidade hemodinâmica; EAM com supradesnivelamento ST (quando a angioplastia não é atempada); desobstrução de cateteres (formulação 2 mg).",
  "proposto": "EAM: regime de 90 min (acelerado) se tratamento iniciável nas 6 h após os sintomas; regime de 3 h entre 6 e 12 h, com diagnóstico claramente confirmado. EP aguda maciça com instabilidade hemodinâmica. AVC isquémico agudo nas 4,5 h após o último momento em que o doente estava bem e após exclusão de hemorragia intracraniana; após 4,5 h a relação benefício/risco é negativa (não administrar; tratamento mais tardio guiado por imagem: não consta do RCM; confirmar). EAM quando a angioplastia não é atempada e desobstrução de cateteres (formulação 2 mg): não constam do RCM consultado; confirmar.",
  "rcm_secao": "4.1/4.2",
  "citacao": "\"Más allá de las 4,5 horas ... hay una relación beneficio/riesgo negativa asociada al tratamiento con Actilyse y no se debe administrar\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "AVC: 0,9 mg/kg (máx. 90 mg): 10% em bólus em 1 min e o restante em 60 min.\nTEP: 10 mg bólus + 90 mg em 2 h (ou 0,6 mg/kg em 15 min, máx. 50 mg, em paragem).\nEAM: 15 mg bólus + 0,75 mg/kg em 30 min (máx. 50) + 0,5 mg/kg em 60 min (máx. 35).",
  "proposto": "AVC (≤4,5 h): 0,9 mg/kg (máx. 90 mg): 10% em bólus e o restante em 60 min.\nEAM ≤6 h (acelerado): ≥65 kg: 15 mg em bólus + 50 mg em 30 min + 35 mg em 60 min (máx. 100 mg); <65 kg: 15 mg em bólus + 0,75 mg/kg em 30 min (máx. 50 mg) + 0,5 mg/kg em 60 min (máx. 35 mg).\nEAM 6–12 h (3 h): ≥65 kg: 10 mg em bólus + 50 mg em 1 h + 40 mg em 2 h (máx. 100 mg); <65 kg: 10 mg em bólus + perfusão até 1,5 mg/kg no total em 3 h.\nTEP: ≥65 kg: 10 mg em bólus (1–2 min) + 90 mg em 2 h (máx. 100 mg); <65 kg: 10 mg em bólus + perfusão até 1,5 mg/kg no total em 2 h; iniciar heparina se aPTT <2× limite superior.\nTEP em paragem (0,6 mg/kg em 15 min, máx. 50 mg): não consta do RCM; confirmar.",
  "rcm_secao": "4.2",
  "citacao": "\"En pacientes con un peso corporal ≥ 65 kg ... 15 mg en forma de bolo intravenoso ... 50 mg ... 35 mg\"; \"La dosis recomendada total es de 0,9 mg de alteplasa/kg de peso corporal (hasta un máximo de 90 mg)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "AVC: hemorragia intracraniana, PA >185/110 mmHg não controlada, cirurgia major ou traumatismo craniano recentes, coagulopatia (INR >1,7, plaquetas <100 000), glicemia <50 ou >400 mg/dL, entre outras (ver RCM e protocolo institucional).",
  "proposto": "Hipersensibilidade; alto risco hemorrágico: perturbação hemorrágica atual ou nos últimos 6 meses, diátese hemorrágica, hemorragia grave recente, lesão do SNC (neoplasia, aneurisma, cirurgia), parto <10 dias, punção recente de vaso não compressível, HTA grave não controlada, endocardite, pericardite, pancreatite aguda, úlcera GI ativa, varizes esofágicas, aneurisma ou MAV, neoplasia com risco hemorrágico, doença hepática grave, cirurgia major ou traumatismo importante <3 meses. EAM/EP: AVC hemorrágico ou de origem desconhecida; AVC isquémico/AIT <6 meses (exceto AVC agudo <4,5 h); anticoagulante oral eficaz (INR >1,3). AVC: défice ligeiro ou melhoria rápida; NIHSS >25; hemorragia intracraniana (suspeita, antecedentes, TC) ou sintomas de hemorragia subaracnoideia; INR >1,7; heparina <48 h com aPTT elevado; AVC prévio com diabetes ou AVC <3 meses; plaquetas <100 000/mm³; PA >185/110 mmHg; glicemia <50 ou >400 mg/dL.",
  "rcm_secao": "4.3",
  "citacao": "\"pacientes con cualquier historia previa de ictus y diabetes concomitante\"; \"recuento plaquetar inferior a 100.000/mm 3\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "AVC isquémico agudo: contraindicado em <16 anos (adolescentes ≥16: ver 4.4). Experiência limitada em crianças e adolescentes nas restantes indicações.",
  "rcm_secao": "4.2/4.3",
  "citacao": "\"Actilyse está contraindicado en el tratamiento del ictus isquémico agudo en niños y adolescentes menores de 16 años\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usar apenas se benefício vital.",
  "proposto": "Dados limitados (em animais, imaturidade fetal/embriotoxicidade com doses superiores às humanas; não teratogénica). Em doença aguda com risco de vida, avaliar benefício/risco.",
  "rcm_secao": "4.6",
  "citacao": "\"debe evaluarse el beneficio frente al riesgo potencial\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "alteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretada no leite; precaução; ponderar interromper a amamentação nas primeiras 24 h após o uso.",
  "rcm_secao": "4.6",
  "citacao": "\"se debe decidir si es necesario interrumpir la lactancia durante las primeras 24 horas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tenecteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/metalyse-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "tenecteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Metalyse (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "tenecteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "EAM com supradesnivelamento ST quando a ICP primária não é possível em tempo útil; AVC isquémico agudo (0,25 mg/kg, conforme RCM e protocolo).",
  "proposto": "EAM com supradesnivelamento persistente do ST ou BRE recente, nas 6 h após o início dos sintomas (adultos). AVC isquémico agudo nas 4,5 h após o último momento em que o doente estava bem e após exclusão de hemorragia intracraniana por imagem (adultos; apresentação de 25 mg). Uso quando a ICP primária não é possível em tempo útil: não consta do RCM; confirmar.",
  "rcm_secao": "4.1",
  "citacao": "\"tratamento trombolítico da suspeita de enfarte do miocárdio com supradesnivelamento persistente do segmento ST ou Bloqueio de Ramo esquerdo recente nas 6 horas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tenecteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "EAM: bólus IV único em 5–10 s por peso: <60 kg 30 mg; 60–69 kg 35 mg; 70–79 kg 40 mg; 80–89 kg 45 mg; ≥90 kg 50 mg.\nAVC: 0,25 mg/kg (máx. 25 mg) bólus.",
  "proposto": "EAM (frascos de 40/50 mg): bólus IV único em ≈10 s por peso: <60 kg 30 mg; 60–<70 kg 35 mg; 70–<80 kg 40 mg; 80–<90 kg 45 mg; ≥90 kg 50 mg (máx. 10 000 U). Adjuvantes: AAS o mais cedo possível (vitalício) e heparina ou enoxaparina.\nAVC (frasco de 25 mg): bólus IV por peso: <60 kg 15 mg; 60–<70 kg 17,5 mg; 70–<80 kg 20 mg; 80–<90 kg 22,5 mg; ≥90 kg 25 mg (máx. 25 mg; ≈0,25 mg/kg). Evitar heparina IV e antiagregantes nas primeiras 24 h; benefício-risco cuidadoso se ≤50 kg.",
  "rcm_secao": "4.2",
  "citacao": "\"A dose necessária tem de ser administrada através de um bólus intravenoso único durante um período de, aproximadamente, 10 segundos.\"; \"dose única máxima de 5000 unidades (25 mg de tenecteplase)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tenecteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Hemorragia ativa; AVC hemorrágico prévio; AVC isquémico <6 meses (no contexto de EAM); neoplasia intracraniana; traumatismo ou cirurgia major recentes; HTA grave não controlada; anticoagulação oral.",
  "proposto": "Hipersensibilidade (incluindo à gentamicina). Perturbação hemorrágica significativa atual ou nos últimos 6 meses; anticoagulação eficaz (AVK com INR >1,3 no EAM; >1,7 no AVC); lesão do SNC (neoplasia, aneurisma, cirurgia); diátese hemorrágica; HTA grave não controlada; cirurgia major, biópsia parenquimatosa ou traumatismo significativo <2 meses; traumatismo craniano recente; endocardite, pericardite; pancreatite aguda; doença hepática grave; úlcera GI ativa; aneurisma ou MAV; neoplasia com risco hemorrágico. EAM: AVC hemorrágico ou de origem desconhecida; AVC isquémico/AIT <6 meses; demência. AVC: hemorragia intracraniana (suspeita), NIHSS >25, défice ligeiro ou melhoria rápida, heparina <48 h com aPTT elevado, AVC prévio com diabetes, AVC <3 meses, plaquetas <100 000/mm³, PA >185/110 mmHg, glicemia <50 ou >400 mg/dL.",
  "rcm_secao": "4.3",
  "citacao": "\"Doentes sob terapêutica anticoagulante oral eficaz, (p. ex., antagonistas da vitamina K com um INR > 1,3)\"; \"Glicemia < 50 mg/dl ou > 400 mg/dl\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tenecteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Administrar com AAS e anticoagulante (enoxaparina ou heparina) no EAM. Em ≥75 anos considerar metade da dose (estudos recentes).",
  "proposto": "Administrar com AAS e anticoagulante (enoxaparina ou heparina) no EAM. Precaução em ≥75 anos (EAM) e >80 anos (AVC) por risco hemorrágico; em ≥75 anos considerar metade da dose (estudos recentes; não consta do RCM; confirmar). Inibidores da ECA podem aumentar o risco de hipersensibilidade.",
  "rcm_secao": "4.2/4.5",
  "citacao": "\"Metalyse deve ser administrado com precaução nos idosos (≥ 75 anos) devido ao risco aumentado de hemorragia\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tenecteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usar apenas se benefício vital.",
  "proposto": "Dados limitados; avaliar benefício/risco (em animais, hemorragia e, com doses repetidas, aborto e reabsorção fetal; não considerado teratogénico).",
  "rcm_secao": "4.6",
  "citacao": "\"É necessário avaliar os benefícios do tratamento relativamente aos potenciais riscos durante a gravidez.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "tenecteplase",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite humano; ter cuidado e decidir sobre a descontinuação da amamentação nas primeiras 24 h após a administração.",
  "rcm_secao": "4.6",
  "citacao": "\"decisão sobre a descontinuação da amamentação no decurso das primeiras 24 horas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-tranexamico",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/53939/FT_53939.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "acido-tranexamico",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Amchafibrin 500 mg solução injetável (AEMPS/CIMA, Espanha, nreg 53939), de 30-07-2026, e Amchafibrin 500 mg comprimidos (nreg 88279), de 16-06-2026, consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "acido-tranexamico",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "Hemorragias por hiperfibrinólise; traumatismo com hemorragia (até 3 h); hemorragia pós-parto; menorragia; cirurgia (redução de perdas); epistaxe e hemorragia em doentes anticoagulados ou com coagulopatias (adjuvante); angioedema hereditário (profilaxia).",
  "proposto": "Prevenção e tratamento de hemorragias por fibrinólise geral ou local, em adultos e crianças >1 ano (menorragia e metrorragia, hemorragia GI, hemorragia urinária após cirurgia prostática ou urológica, cirurgia ORL e extrações dentárias, cirurgia ginecológica ou obstétrica, cirurgia torácica, abdominal e cardiovascular, hemorragia associada a fibrinolíticos); comprimidos: prostatectomia/cirurgia vesical, menorragia, hemofilia em cirurgia dentária, angioedema hereditário. Trauma (≤3 h), hemorragia pós-parto, epistaxe e doentes anticoagulados ou com coagulopatias (adjuvante): não constam do RCM; confirmar.",
  "rcm_secao": "4.1",
  "citacao": "\"Prevención y tratamiento de las hemorragias debidas a fibrinólisis general o local en adultos y en niños mayores de 1 año de edad.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-tranexamico",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "Trauma: 1 g IV em 10 min nas primeiras 3 h, seguido de 1 g em 8 h.\nHemorragia pós-parto: 1 g IV, repetir 1 g após 30 min se persistir.\nMenorragia: 1 g 3×/dia oral durante até 4 dias.\nEpistaxe: tópico (500 mg em compressa) ou 1 g oral/IV.",
  "proposto": "Fibrinólise local: 0,5–1 g IV lenta (≤1 mL/min) 2–3×/dia; oral 15–25 mg/kg (2–3 comp.) 2–3×/dia.\nFibrinólise geral: 1 g IV lenta cada 6–8 h (≈15 mg/kg).\nMenorragia: 1 g (2 comp.) 3×/dia até 4 dias (máx. 4 g/dia), iniciando após começar a hemorragia.\nHemofilia (extração dentária): 2–3 comp. cada 8 h (25 mg/kg).\nAngioedema hereditário: 1–1,5 g 2–3×/dia durante alguns dias ou de forma contínua.\nTrauma: 1 g IV em 10 min nas primeiras 3 h, seguido de 1 g em 8 h; hemorragia pós-parto: 1 g IV, repetir 1 g após 30 min se persistir; epistaxe: tópico (500 mg em compressa) ou 1 g oral/IV: não constam do RCM; confirmar.",
  "rcm_secao": "4.2",
  "citacao": "\"1 g ... de ácido tranexámico administrado mediante inyección intravenosa lenta (= 1 ml/minuto) cada 6 a 8 horas, equivalente a 15 mg/kg de peso\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-tranexamico",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Trombose venosa ou arterial ativa; antecedentes de convulsões; coagulação intravascular disseminada (fase fibrinolítica é exceção); IR grave; hemorragia subaracnoideia; administração intratecal.",
  "proposto": "Hipersensibilidade; trombose arterial ou venosa aguda (comprimidos: antecedentes de trombose); fibrinólise após coagulopatia de consumo (exceto ativação predominante do sistema fibrinolítico com hemorragia aguda grave); antecedentes de convulsões; administração intratecal, epidural, intraventricular ou intracerebral. A IR grave não é contraindicação: reduzir a dose (ver IR). Hemorragia subaracnoideia: não consta de 4.3; confirmar.",
  "rcm_secao": "4.3",
  "citacao": "\"Antecedentes de convulsiones.\"; \"Inyección intratecal, epidural, intraventricular y aplicación intracerebral\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-tranexamico",
  "ficheiro": "edicao/g04.json",
  "campo": "ir",
  "atual": "Creatinina 120–250 µmol/L: 10 mg/kg IV 2×/dia; 250–500: 10 mg/kg/dia; >500: 5 mg/kg/dia (ou 10 mg/kg cada 48 h).",
  "proposto": "Creatinina sérica 120–249 µmol/L: 10 mg/kg IV 12/12 h (oral 15 mg/kg 12/12 h); 250–500: 10 mg/kg IV 24/24 h (oral 15 mg/kg 24/24 h); >500: 5 mg/kg IV 24/24 h. Monitorizar a creatinina (risco de acumulação).",
  "rcm_secao": "4.2/4.4",
  "citacao": "\"Creatinina sérica 120 - 249 micromol/l ... 10 mg/kg de peso Cada 12 horas\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-tranexamico",
  "ficheiro": "edicao/g04.json",
  "campo": "prec",
  "atual": "Hematúria do trato superior: risco de obstrução por coágulos. Não usar mais de 3 h após traumatismo (perda de benefício).",
  "proposto": "Administrar apenas por via IV lenta; risco mortal de erro de via (intratecal/epidural: convulsões, edema cerebral): rotular as seringas. Hematúria do trato superior: risco de obstrução por coágulos. Não usar mais de 3 h após traumatismo (perda de benefício; não consta do RCM; confirmar).",
  "rcm_secao": "4.2/4.3/4.4",
  "citacao": "\"EL ÁCIDO TRANEXÁMICO SOLO SE DEBE ADMINISTRAR POR VÍA INTRAVENOSA y no se debe administrar por vía intratecal o epidural\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-tranexamico",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "10–15 mg/kg IV (trauma: 15 mg/kg, máx. 1 g).",
  "proposto": "Crianças >1 ano: ≈20 mg/kg/dia (dados limitados); cirurgia cardíaca pediátrica: posologia não estabelecida. Trauma: 15 mg/kg, máx. 1 g (não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"la dosis es aproximadamente de 20 mg/kg/día\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-tranexamico",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usado na hemorragia pós-parto.",
  "proposto": "Atravessa a placenta; dados não conclusivos sobre risco: usar só após avaliação rigorosa de risco fetal/benefício materno; mulheres em idade fértil: contraceção eficaz. Usado na hemorragia pós-parto (não consta do RCM; confirmar).",
  "rcm_secao": "4.6",
  "citacao": "\"La decisión sobre el uso del ácido tranexámico durante el embarazo debe tener siempre en cuenta el riesgo potencial para el feto\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "acido-tranexamico",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Passa para o leite (≈1/100 da concentração materna); injetável: amamentação não recomendada; comprimidos: efeito antifibrinolítico no lactente improvável, mas recomenda-se precaução.",
  "rcm_secao": "4.6",
  "citacao": "\"Por lo tanto, no se recomienda la lactancia materna.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fitomenadiona",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/27262/FT_27262.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "fitomenadiona",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Konakion 10 mg/mL e Konakion 2 mg/0,2 mL pediátrico (AEMPS/CIMA, Espanha, nreg 27262), de 06-10-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "fitomenadiona",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "INR >9 sem hemorragia: 2–5 mg oral.\nINR elevado com hemorragia minor: 1–3 mg IV.\nHemorragia major: 5–10 mg IV lento + CCP.",
  "proposto": "Hemorragia grave ou potencialmente mortal sob AVK: 5–10 mg IV lento (≥30 s) com PFC ou CCP (hemorragia potencialmente mortal sob varfarina: 10 mg; acenocumarol: 5 mg); repetir se necessário.\nINR elevado sem hemorragia ou com hemorragia ligeira: varfarina INR 5–9: 1–2,5 mg oral (ou 0,5–1 mg IV); INR >9: 2,5–5 mg oral (até 10 mg) ou 1 mg IV; acenocumarol INR 5–8: 1–2 mg; >8: 3–5 mg oral ou 1–2 mg IV. Idosos: limites inferiores das doses.\nHipoprotrombinemia por má absorção ou antibióticos: a partir de 2 mg, oral preferível.",
  "rcm_secao": "4.2",
  "citacao": "\"se administrará lentamente (al menos durante 30 segundos) por vía intravenosa una dosis de 5-10 mg de Konakion junto con plasma fresco congelado (PFC) o concentrado de complejo de protrombina (CCP)\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fitomenadiona",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "Recém-nascido: 1 mg IM ao nascer (ou esquema oral). Crianças: 0,3 mg/kg (hemorragia).",
  "proposto": "Prevenção da doença hemorrágica do recém-nascido: ≥36 semanas: 1 mg IM ao nascer ou 2 mg oral ao nascer, 2 mg aos 4–7 dias e 2 mg ao 1.º mês (3.ª dose omissível se aleitamento artificial exclusivo); risco especial ou <36 semanas com ≥2,5 kg: 1 mg IM/IV ao nascer; <2,5 kg: 0,4 mg/kg IM/IV (não exceder). Tratamento: 1 mg IV inicialmente. Usar a apresentação pediátrica (2 mg/0,2 mL) e confirmar a dose (erros de 10×). Crianças >1 ano: ≈1/10 da dose IV do adulto (0,3 mg/kg: não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "\"1 mg por vía intramuscular al nacer o poco después, o 2 mg por vía oral al nacer\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fitomenadiona",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Hipersensibilidade.",
  "proposto": "Hipersensibilidade ao fármaco ou excipientes. Konakion 10 mg/mL não deve ser administrado por via IM em doentes anticoagulados (efeito depósito dificulta o reinício da anticoagulação; risco de hematomas).",
  "rcm_secao": "4.3",
  "citacao": "\"Konakion 10 mg/ml no debe ser administrado intramuscularmente a pacientes bajo tratamiento anticoagulante\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fitomenadiona",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usar se necessária.",
  "proposto": "Pode ser administrada na gravidez se necessária, nas doses recomendadas. Não se recomenda como profilaxia da doença hemorrágica do recém-nascido no fim da gestação (atravessa mal a placenta).",
  "rcm_secao": "4.6",
  "citacao": "\"no se recomienda administrar Konakion a mujeres en avanzado estado de gestación, como profilaxis de la enfermedad hemorrágica en el recién nacido\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "fitomenadiona",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Só uma pequena fração passa para o leite; a doses terapêuticas sem risco para o recém-nascido; não recomendada como profilaxia da doença hemorrágica do recém-nascido.",
  "rcm_secao": "4.6",
  "citacao": "\"A dosis terapéuticas, la administración de Konakion a madres en periodo de lactancia no supone un riesgo para el recién nacido.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "complexo-protrombinico",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/80417/FT_80417.html",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "complexo-protrombinico",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Octaplex 1000 UI pó e solvente para solução para perfusão (AEMPS/CIMA, Espanha, nreg 80417), de 02-12-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Cabeçalho da ficha técnica",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "complexo-protrombinico",
  "ficheiro": "edicao/g04.json",
  "campo": "ind",
  "atual": "Reversão urgente do efeito dos antagonistas da vitamina K em hemorragia grave ou cirurgia urgente; défice congénito de fatores II, VII, IX ou X; off-label: hemorragia grave sob inibidores do fator Xa sem antídoto disponível.",
  "proposto": "Tratamento e profilaxia perioperatória de hemorragias no défice adquirido de fatores do complexo protrombínico (p. ex., por AVK ou sobredosagem de AVK) quando se requer correção rápida; défice congénito de qualquer fator dependente da vitamina K quando não há concentrado específico purificado. Hemorragia grave sob inibidores do fator Xa sem antídoto disponível (off-label): não consta do RCM; confirmar.",
  "rcm_secao": "4.1",
  "citacao": "\"Tratamiento y profilaxis perioperatoria de las hemorragias en el déficit adquirido de los factores de coagulación del complejo de protrombina\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "complexo-protrombinico",
  "ficheiro": "edicao/g04.json",
  "campo": "pos",
  "atual": "Reversão de AVK conforme INR: INR 2–4: 25 UI/kg; 4–6: 35 UI/kg; >6: 50 UI/kg (máx. 5000 UI). Doses fixas (ex.: 1000–1500 UI) usadas em protocolos.\nInibidores do Xa (off-label): 50 UI/kg.",
  "proposto": "Reversão de AVK conforme INR (UI de fator IX/kg): INR 2–<4: 25 UI/kg; 4–6: 35 UI/kg; >6: 50 UI/kg; doentes >100 kg: dose única máx. 2500 UI (INR 2–<4), 3500 UI (4–6), 5000 UI (>6). Perfusão IV a 0,12 mL/kg/min (≈3 UI/kg/min), máx. 8 mL/min. Monitorizar o INR; não repetir após vitamina K.\nDéfice congénito: dose calculada pela recuperação (1 UI/kg de fator II ou X aumenta a atividade em 0,02 e 0,017 UI/mL).\nDoses fixas (p. ex., 1000–1500 UI) e inibidores do Xa (50 UI/kg, off-label): não constam do RCM; confirmar.",
  "rcm_secao": "4.2",
  "citacao": "\"INR previo al tratamiento 2 – < 4 / 4 - 6 / > 6 ... 25 / 35 / 50\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "complexo-protrombinico",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "CID; antecedentes de TIH (algumas formulações contêm heparina).",
  "proposto": "Hipersensibilidade; alergia conhecida à heparina ou antecedentes de TIH; deficiência de IgA com anticorpos anti-IgA. CID: não consta de 4.3; confirmar.",
  "rcm_secao": "4.3",
  "citacao": "\"Alergia conocida a la heparina o historia de trombocitopenia inducida por heparina.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "complexo-protrombinico",
  "ficheiro": "edicao/g04.json",
  "campo": "ea",
  "atual": "Trombose (TEV, EAM, AVC), coagulação intravascular disseminada; reações alérgicas; risco teórico de transmissão de agentes infeciosos.",
  "proposto": "Tromboembolismo (TVP frequente; trombose e embolia pulmonar), hipertensão e ansiedade (pouco frequentes); raros: reações anafiláticas e anticorpos inibidores de fatores do complexo; muito raro: febre; risco teórico de transmissão de agentes infeciosos.",
  "rcm_secao": "4.8",
  "citacao": "\"Trombosis venosa profunda ... Frecuente\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "complexo-protrombinico",
  "ficheiro": "edicao/g04.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Sem dados na população pediátrica.",
  "rcm_secao": "4.2",
  "citacao": "\"No se dispone de datos referentes al uso de Octaplex en la población pediátrica.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "complexo-protrombinico",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usar só se necessário.",
  "proposto": "Segurança não estabelecida: usar só se claramente indicado.",
  "rcm_secao": "4.6",
  "citacao": "\"sólo debe usarse durante el embarazo y la lactancia si está claramente indicado\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "complexo-protrombinico",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Segurança não estabelecida: usar só se claramente indicado.",
  "rcm_secao": "4.6",
  "citacao": "\"No se ha establecido la seguridad del empleo del complejo de protrombina humana ni en mujeres embarazadas ni durante el periodo de lactancia.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "idarucizumab",
  "ficheiro": "edicao/g04.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://www.ema.europa.eu/pt/documents/product-information/praxbind-epar-product-information_pt.pdf",
  "rcm_secao": "—",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "idarucizumab",
  "ficheiro": "edicao/g04.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "RCM Praxbind (EMA), consultado em 11-12-2026; data de revisão do texto não indicada no documento. Não validada por revisor clínico.",
  "rcm_secao": "10. Data da revisão do texto",
  "citacao": "—",
  "classe": "Formato"
 },
 {
  "id": "idarucizumab",
  "ficheiro": "edicao/g04.json",
  "campo": "ci",
  "atual": "Hipersensibilidade.",
  "proposto": "Nenhuma. Precaução: hipersensibilidade conhecida ao idarucizumab ou aos excipientes; intolerância hereditária à frutose (a dose contém 4 g de sorbitol): ponderar risco/benefício.",
  "rcm_secao": "4.3/4.4",
  "citacao": "\"Não existentes.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "idarucizumab",
  "ficheiro": "edicao/g04.json",
  "campo": "ea",
  "atual": "Raros; hipocaliemia, delírio, obstipação, febre; trombose (pela doença de base ao reverter anticoagulação).",
  "proposto": "Não foram identificadas reações adversas nos ensaios clínicos. Proteinúria transitória (reação fisiológica); risco trombótico da doença de base ao reverter a anticoagulação.",
  "rcm_secao": "4.8",
  "citacao": "\"Não foram identificadas reações adversas.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "idarucizumab",
  "ficheiro": "edicao/g04.json",
  "campo": "gr",
  "atual": "Usar se necessário.",
  "proposto": "Sem dados; pode ser usado se o benefício clínico esperado superar o risco.",
  "rcm_secao": "4.6",
  "citacao": "\"Praxbind pode ser utilizado durante a gravidez, caso os benefícios clínicos esperados se sobreponham aos potenciais riscos.\"",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "idarucizumab",
  "ficheiro": "edicao/g04.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se se é excretado no leite humano.",
  "rcm_secao": "4.6",
  "citacao": "\"Desconhece-se se o idarucizumab/metabolitos são excretados no leite humano.\"",
  "classe": "Desatualizado/incompleto"
 }
]
```

## Aplicação no PR

- Aplicadas as propostas com citação, exceto: `int` (Fase 3), itens "A confirmar", `marcas`/`apres` e notas de formato sem texto.
- Fichas continuam **não validadas** até revisão do RG.
