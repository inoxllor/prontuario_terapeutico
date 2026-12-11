# Revisão contra a ficha técnica — grupo 3 (cardiovascular A) — 11-12-2026

Âmbito: 23 fichas do grupo 3 (9 em `index.html`; 14 em `edicao/g03.json`). Revisão em modo leitura: nenhuma ficha foi alterada. Todas as propostas estão no bloco JSON final.

## Fontes

Nenhum dos 23 fármacos tem produto centralizado (EMA) correspondente à forma/uso das fichas; os produtos Bopediat e Qaialdo (furosemida e espironolactona) são formulações pediátricas/orais líquidas e não foram usados. Fonte usada: fichas técnicas do CIMA (AEMPS, Espanha), API pública `https://cima.aemps.es/cima/rest/...` (consultada em 11-12-2026). Estas fichas técnicas são espanholas: contraindicações, doses e apresentações podem diferir do RCM português (Infomed), pelo que todas as propostas ficam sujeitas a confirmação no RCM português e a validação clínica.

| id | FT consultada(s) (nreg) | data da FT | URL (urlHtml) |
|---|---|---|---|
| bisoprolol | EMCONCOR 5 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (57654) | 19-11-2020 | https://cima.aemps.es/cima/dochtml/ft/57654/FT_57654.html |
| bisoprolol | EMCONCOR COR 5 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (63048) | 19-11-2020 | https://cima.aemps.es/cima/dochtml/ft/63048/FT_63048.html |
| ramipril | ACOVIL 5 mg COMPRIMIDOS (59562) | 12-09-2022 | https://cima.aemps.es/cima/dochtml/ft/59562/FT_59562.html |
| amlodipina | NORVAS 5 mg COMPRIMIDOS (59159) | 02-01-2024 | https://cima.aemps.es/cima/dochtml/ft/59159/FT_59159.html |
| furosemida | SEGURIL 40 mg COMPRIMIDOS (39969) | 06-08-2025 | https://cima.aemps.es/cima/dochtml/ft/39969/FT_39969.html |
| furosemida | SEGURIL 20 mg/2ml SOLUCION INYECTABLE (39968) | 27-02-2024 | https://cima.aemps.es/cima/dochtml/ft/39968/FT_39968.html |
| espironolactona | ALDACTONE 25 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (39059) | 26-11-2025 | https://cima.aemps.es/cima/dochtml/ft/39059/FT_39059.html |
| atorvastatina | ZARATOR 10 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (61654) | 29-11-2024 | https://cima.aemps.es/cima/dochtml/ft/61654/FT_61654.html |
| rosuvastatina | CRESTOR 10 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (70243) | 03-11-2025 | https://cima.aemps.es/cima/dochtml/ft/70243/FT_70243.html |
| amiodarona | TRANGOREX 200 mg COMPRIMIDOS (48048) | 03-08-2022 | https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html |
| amiodarona | TRANGOREX 150 mg / 3 ml SOLUCION INYECTABLE (54723) | 06-11-2024 | https://cima.aemps.es/cima/dochtml/ft/54723/FT_54723.html |
| digoxina | DIGOXINA KERN PHARMA 0,25 mg COMPRIMIDOS (34566) | 21-10-2026 | https://cima.aemps.es/cima/dochtml/ft/34566/FT_34566.html |
| digoxina | DIGOXINA KERN PHARMA 0,25 mg/ml SOLUCION INYECTABLE (34753) | 21-10-2026 | https://cima.aemps.es/cima/dochtml/ft/34753/FT_34753.html |
| metildigoxina | LANIRAPID 0,1 mg COMPRIMIDOS (50560) | 22-12-2021 | https://cima.aemps.es/cima/dochtml/ft/50560/FT_50560.html |
| flecainida | APOCARD 100 mg COMPRIMIDOS (57532) | 07-06-2025 | https://cima.aemps.es/cima/dochtml/ft/57532/FT_57532.html |
| flecainida | APOCARD 10 mg/ml SOLUCION INYECTABLE (57514) | 06-06-2025 | https://cima.aemps.es/cima/dochtml/ft/57514/FT_57514.html |
| propafenona | RYTMONORM 150 mg COMPRIMIDOS RECUBIERTOS (55538) | 20-03-2019 | https://cima.aemps.es/cima/dochtml/ft/55538/FT_55538.html |
| sotalol | SOTAPOR 80 mg COMPRIMIDOS (62001) | 19-11-2022 | https://cima.aemps.es/cima/dochtml/ft/62001/FT_62001.html |
| diltiazem | MASDIL 60mg COMPRIMIDOS (55285) | 03-03-2025 | https://cima.aemps.es/cima/dochtml/ft/55285/FT_55285.html |
| verapamilo | MANIDON 80 mg COMPRIMIDOS CON CUBIERTA PELICULAR (50891) | 24-06-2024 | https://cima.aemps.es/cima/dochtml/ft/50891/FT_50891.html |
| verapamilo | MANIDON 2,5 mg/ml SOLUCION INYECTABLE (39784) | 24-06-2024 | https://cima.aemps.es/cima/dochtml/ft/39784/FT_39784.html |
| adenosina | ADENOCOR 6 mg/2 ml SOLUCION INYECTABLE (60375) | 01-08-2023 | https://cima.aemps.es/cima/dochtml/ft/60375/FT_60375.html |
| midodrina | GUTRON 5 mg COMPRIMIDOS (65058) | 26-07-2021 | https://cima.aemps.es/cima/dochtml/ft/65058/FT_65058.html |
| noradrenalina | NORADRENALINA NORMON 0,5 MG/ML CONCENTRADO PARA SOLUCION PARA PERFUSION EFG (70000) | 16-09-2026 | https://cima.aemps.es/cima/dochtml/ft/70000/FT_70000.html |
| dobutamina | DOBUTAMINA HIKMA 12,5 MG/ML CONCENTRADO PARA SOLUCION PARA PERFUSION EFG (85914) | 17-11-2025 | https://cima.aemps.es/cima/dochtml/ft/85914/FT_85914.html |
| indapamida | TERTENSIF 2,5 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (53338) | 27-04-2026 | https://cima.aemps.es/cima/dochtml/ft/53338/FT_53338.html |
| indapamida | TERTENSIF RETARD 1,5 mg COMPRIMIDOS RECUBIERTOS CON PELICULA DE LIBERACION PROLONGADA (61252) | 01-12-2021 | https://cima.aemps.es/cima/dochtml/ft/61252/FT_61252.html |
| clorotalidona | HIGROTONA 50 mg comprimidos (45843) | 15-09-2025 | https://cima.aemps.es/cima/dochtml/ft/45843/FT_45843.html |
| hidroclorotiazida | ESIDREX 25 mg COMPRIMIDOS (31556) | 25-01-2022 | https://cima.aemps.es/cima/dochtml/ft/31556/FT_31556.html |
| torasemida | DILUTOL 5 mg COMPRIMIDOS (60449) | 12-03-2025 | https://cima.aemps.es/cima/dochtml/ft/60449/FT_60449.html |

Limitações: (1) o HTML do CIMA perde as tabelas de reações adversas (4.8) em várias fichas técnicas, por isso 'ea' só é proposto onde o texto foi legível; (2) alguns segmentos do 4.4/4.5 foram lidos apenas em parte; (3) as secções 4.2 de Tertensif Retard e 4.x das formas retard de Manidon/Masdil não foram lidas na íntegra.

## Fichas

### bisoprolol (index.html)

FT: EMCONCOR 5 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (nreg 57654, 19-11-2020); EMCONCOR COR 5 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (nreg 63048, 19-11-2020)

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Tratamiento de la hipertensión arterial. Tratamiento de la angina de pecho crónica estable. / Tratamiento de la insuficiencia cardiaca crónica estable, con función ventricular sistólica izquierda reducida"
- `pos` — Desatualizado/incompleto (RCM 4.2): "1,25 mg una vez al día durante una semana ... 10 mg una vez al día para la terapia de mantenimiento. La dosis máxima recomendada es de 10 mg una vez al día."
- `ir` — Formato (RCM 4.2): "insuficiencia renal grave (aclaramiento de creatinina <20 ml/min) ... no se sobrepasase la dosis diaria de 10 mg"
- `ih` — Desatualizado/incompleto (RCM 4.2): "en pacientes con insuficiencia hepática grave se recomienda que no se sobrepasase la dosis diaria de 10 mg"
- `ped` — Desatualizado/incompleto (RCM 4.2): "No existe experiencia pediátrica con bisoprolol, por lo que no se recomienda su utilización en pacientes pediátricos."
- `ci` — Desatualizado/incompleto (RCM 4.3): "síndrome del nodo sinusal, bloqueo sinoauricular, bradicardia sintomática, hipotensión sintomática, asma bronquial grave, ... feocromocitoma no tratado, acidosis metabólica"
- `prec` — Desatualizado/incompleto (RCM 4.4): "La interrupción del tratamiento con bisoprolol no debe hacerse bruscamente a menos que esté claramente indicado"
- `ea` — Desatualizado/incompleto (RCM 4.8): "Muy frecuentes: bradicardia. Frecuentes: empeoramiento de la insuficiencia cardiaca ... mareos, cefalea"
- `gr` — Desatualizado/incompleto (RCM 4.6): "No debe administrarse bisoprolol durante el embarazo a no ser que sea estrictamente necesario."
- `al` — Desatualizado/incompleto (RCM 4.6): "No se recomienda la lactancia durante el tratamiento con Emconcor."
- `intx` — Desatualizado/incompleto (RCM 4.5): "Antagonistas del calcio del tipo verapamilo y en menor grado del tipo diltiazem: Pueden tener efectos negativos sobre la contractilidad y la conducción auriculoventricular."

**Conforme:** pos, ir e ih (valores) coerentes com o RCM; ind (HTA/angina/IC) correta nos conteúdos principais.

**Interações (`int`), lacunas e notas:** alvo 'verapamil' não corresponde ao id 'verapamilo' (nem à DCI normalizada): corrigir o alvo. Gravidade 2 na ficha vs 3 declarada por verapamilo→betabloqueante (simetria). Lacunas face ao 4.5: anti-hipertensores de ação central (clonidina, metildopa), antiarrítmicos classe I (flecainida, propafenona), di-hidropiridinas, parassimpaticomiméticos. Campos em falta: al, intx, rcm, fonte; ped vazio. O RCM Emconcor (HTA/angina) e o Emconcor Cor (IC) são documentos distintos; a indicação de controlo da FA não consta de nenhum.

**Documentação:** `fonte` e `rcm` ausentes na ficha base. Proposta no JSON (aponta para o CIMA). A ficha continua 'não validada'.

### ramipril (index.html)

FT: ACOVIL 5 mg COMPRIMIDOS (nreg 59562, 12-09-2022)

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Tratamiento de la insuficiencia cardiaca sintomática. / Prevención secundaria tras un infarto de miocardio agudo"
- `pos` — Desatualizado/incompleto (RCM 4.2): "Acovil debe ajustarse duplicando su dosis cada una a dos semanas hasta una dosis diaria máxima de 10 mg. Se recomiendan dos tomas al día."
- `ir` — Formato (RCM 4.2): "si el aclaramiento de creatinina se encuentra entre 10 y 30 ml/min, la dosis inicial será de 1,25 mg/día y la dosis diaria máxima de 5 mg"
- `ped` — Desatualizado/incompleto (RCM 4.2): "no se puede hacer una recomendación posológica."
- `ci` — Desatualizado/incompleto (RCM 4.3): "Ramipril no debe emplearse en pacientes en situaciones de hipotensión o de inestabilidad hemodinámica. / segundo y tercer trimestre del embarazo"
- `gr` — Desatualizado/incompleto (RCM 4.6): "No se recomienda el uso de Acovil durante el primer trimestre del embarazo ... y está contraindicado durante el segundo y tercer trimestres"
- `al` — Desatualizado/incompleto (RCM 4.6): "no se recomienda este medicamento en esa situación, siendo preferibles tratamientos alternativos"

**Conforme:** pos (HTA, IC, pós-EAM) e ih (máx. 2,5 mg/dia) coerentes com o RCM.

**Interações (`int`), lacunas e notas:** Sem entrada para sacubitril/valsartan (contraindicado; intervalo de 36 h) nem para tratamentos extracorpóreos; alvo 'aliscireno' sem ficha no Prontuário. Campos em falta: al, intx, rcm, fonte; ped vazio. Escalões da ficha ('30–60' e '<30') sobrepõem-se no limite e não cobrem ≥60.

**Documentação:** `fonte` e `rcm` ausentes na ficha base. Proposta no JSON (aponta para o CIMA). A ficha continua 'não validada'.

### amlodipina (index.html)

FT: NORVAS 5 mg COMPRIMIDOS (nreg 59159, 02-01-2024)

**Desatualizado/incompleto, Formato e A confirmar**

- `ped` — Desatualizado/incompleto (RCM 4.2): "2,5 mg una vez al día como dosis inicial, elevándola hasta 5 mg una vez al día si no se alcanza el objetivo de presión arterial después de 4 semanas"
- `ci` — Desatualizado/incompleto (RCM 4.3): "Insuficiencia cardiaca hemodinámicamente inestable tras infarto agudo de miocardio."
- `prec` — Desatualizado/incompleto (RCM 4.4/4.5): "No se ha establecido la seguridad y eficacia de amlodipino en crisis hipertensivas."
- `ea` — Desatualizado/incompleto (RCM 4.8): "Las reacciones adversas más frecuentemente notificadas durante el tratamiento son somnolencia, mareos, dolor de cabeza, palpitaciones, sofocos, dolor abdominal, náuseas, hinchazón de los tobillos, edema y fatiga."
- `gr` — Desatualizado/incompleto (RCM 4.6): "únicamente recomendado si no hay otra alternativa segura y cuando la enfermedad en si misma implica un mayor riesgo para la madre y el feto"
- `al` — Desatualizado/incompleto (RCM 4.6): "Amlopidino se excreta en la leche materna."
- `intx` — Desatualizado/incompleto (RCM 4.5): "En pacientes tratados con amlodipino, el límite de la dosis de simvastatina es de 20 mg al día."

**Conforme:** ind, pos (5–10 mg/dia), ir (sem ajuste) e ih (iniciar com dose baixa) coerentes com o RCM; ped 6–17 anos 2,5–5 mg coerente.

**Interações (`int`), lacunas e notas:** Lacunas face ao 4.5: ciclosporina, tacrolímus e inibidores mTOR (↑ níveis), dantroleno IV, toranja; o alvo 'cyp3a4-forte' não cobre os inibidores moderados (diltiazem, verapamilo) que o RCM refere. Interação com sinvastatina (máx. 20 mg) conforme. Campos em falta: al, intx, rcm, fonte; prec vazio; tags vazio.

**Documentação:** `fonte` e `rcm` ausentes na ficha base. Proposta no JSON (aponta para o CIMA). A ficha continua 'não validada'.

### furosemida (index.html)

FT: SEGURIL 40 mg COMPRIMIDOS (nreg 39969, 06-08-2025); SEGURIL 20 mg/2ml SOLUCION INYECTABLE (nreg 39968, 27-02-2024)

**Erros clínicos**

- `ped` (RCM 4.2/4.4): "Se recomienda la administración diaria de 2 mg/kg de peso corporal, hasta un máximo de 40 mg por día de furosemida por vía oral. / 1 mg/kg de peso corporal hasta una dosis diaria máxima de 20 mg"

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Edemas subsiguientes a quemaduras. Hipertensión arterial leve y moderada. / Edema de pulmón ... Crisis hipertensivas ... diuresis forzada en intoxicaciones."
- `pos` — Desatualizado/incompleto (RCM 4.2): "La dosis oral inicial recomendada es de 20 a 80 mg diarios. / la dosis diaria máxima recomendada de furosemida es de 1500 mg"
- `ir` — Formato (RCM 4.2): "en pacientes con insuficiencia renal grave (creatinina sérica > 5 mg/dl), se recomienda que la velocidad de perfusión no exceda a 2,5 mg por minuto"
- `ih` — Desatualizado/incompleto (RCM 4.2): "ésta será la dosis que produzca una pérdida de peso corporal diaria de aproximadamente 0,5 kg"
- `ci` — Desatualizado/incompleto (RCM 4.3): "En pacientes con hiponatremia grave. ... En mujeres en periodo de lactancia."
- `prec` — Desatualizado/incompleto (RCM 4.2/4.4): "El tratamiento con este medicamento necesita de supervisión médica regular."
- `gr` — Desatualizado/incompleto (RCM 4.6): "Furosemida no debe administrarse durante el embarazo a menos que existan razones médicas que lo requieran."
- `al` — Desatualizado/incompleto (RCM 4.3/4.6): "Furosemida pasa a la leche materna y puede inhibir la lactancia."
- `intx` — Desatualizado/incompleto (RCM 4.4/4.5): "Furosemida puede potenciar la ototoxicidad de los aminoglucósidos y la de otros medicamentos ototóxicos."

**Conforme:** pos oral/IV (20–40 mg IV; 20–80 mg/dia oral) e velocidade IV ≤4 mg/min coerentes; ea (hipocaliemia, hiponatremia, hipovolemia, hiperuricemia) coerente.

**Interações (`int`), lacunas e notas:** Lacunas face ao 4.5/4.4: cisplatino, sucralfato, risperidona (↑ mortalidade em idosos com demência), salicilatos. Campos em falta: al, intx, rcm, fonte. Os produtos centralizados indicados na nota do pedido não foram usados; FT usadas: Seguril comprimidos e solução injetável (CIMA).

**Documentação:** `fonte` e `rcm` ausentes na ficha base. Proposta no JSON (aponta para o CIMA). A ficha continua 'não validada'.

### espironolactona (index.html)

FT: ALDACTONE 25 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (nreg 39059, 26-11-2025)

**Erros clínicos**

- `ci` (RCM 4.3): "Uso concomitante de eplerenona"

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Tratamiento de la insuficiencia cardiaca crónica clases III y IV de la NYHA, asociado a su tratamiento convencional."
- `pos` — Desatualizado/incompleto (RCM 4.2): "La dosis para el tratamiento de la insuficiencia cardiaca congestiva no debe ser superior a 50 mg al día."
- `ir` — A confirmar (RCM 4.2/4.3): "Espironolactona está contraindicada en adultos y pacientes pediátricos con insuficiencia renal de moderada a grave"
- `ped` — Desatualizado/incompleto (RCM 4.2): "La dosis diaria inicial es de 1-3 mg/Kg de peso, administrada en tomas separadas."
- `prec` — Desatualizado/incompleto (RCM 4.4): "El uso concomitante de espironolactona con otros diuréticos ahorradores de potasio, inhibidores de la enzima convertidora de la angiotensina (ECA), antagonistas de la angiotensina II ... pueden conducir a una hiperpotasemia severa."
- `gr` — Desatualizado/incompleto (RCM 4.6): "No debe utilizarse espironolactona durante el embarazo, a no ser que el beneficio potencial justifique el riesgo potencial."
- `al` — Desatualizado/incompleto (RCM 4.6): "No debe utilizarse espironolactona durante la lactancia."

**Conforme:** pos em IC (25–50 mg/dia) e ascite (100–400 mg/dia) coerentes com o RCM.

**Interações (`int`), lacunas e notas:** A ficha inclui HTA resistente 25–50 mg/dia, enquanto o RCM só refere HTA essencial 50–100 mg/dia; o RCM consultado restringe a IC a NYHA III–IV (ficha: 'FE reduzida'). Internamente o RCM consultado é ambíguo na IR moderada (4.2 reduz dose; 4.3 contraindica): decisão do RG sobre manter 'evitar se TFG <30'. Lacunas em int: eplerenona (contraindicada), heparinas, AINE/ácido acetilsalicílico (↓ efeito diurético), colestiramina. Campos em falta: al, intx, rcm, fonte; ped vazio.

**Documentação:** `fonte` e `rcm` ausentes na ficha base. Proposta no JSON (aponta para o CIMA). A ficha continua 'não validada'.

### atorvastatina (index.html)

FT: ZARATOR 10 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (nreg 61654, 29-11-2024)

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "adultos, adolescentes y niños a partir de 10 años con hipercolesterolemia primaria"
- `pos` — Desatualizado/incompleto (RCM 4.2): "La dosis inicial habitual es de 10 mg una vez al día. El ajuste de la dosis se debe hacer a intervalos de 4 o más semanas. La dosis máxima es de 80 mg una vez al día."
- `ped` — Desatualizado/incompleto (RCM 4.2): "Atorvastatina no está indicada en el tratamiento de pacientes de menos de 10 años."
- `ci` — Desatualizado/incompleto (RCM 4.3): "durante el embarazo, la lactancia y en mujeres en edad fértil que no empleen medidas anticonceptivas adecuadas ... glecaprevir/pibrentasvir"
- `prec` — Desatualizado/incompleto (RCM 4.4): "En caso de un aumento persistente de las transaminasas 3 veces el valor máximo de normalidad, se recomienda una reducción de la dosis o la retirada"
- `gr` — Desatualizado/incompleto (RCM 4.3/4.6): "Zarator está contraindicado durante el embarazo"
- `al` — Desatualizado/incompleto (RCM 4.3/4.6): "las mujeres que reciban Zarator no deben amamantar a sus hijos"
- `intx` — Desatualizado/incompleto (RCM 4.5): "Debe evitarse en lo posible, la administración concomitante de inhibidores potentes de la CYP3A4"

**Conforme:** ir (sem ajuste) e ih (contraindicada na doença ativa) coerentes.

**Interações (`int`), lacunas e notas:** Lacunas face ao 4.5: gemfibrozilo/fibratos, ezetimiba, ácido fusídico, letermovir, elbasvir/grazoprevir (máx. 20 mg), glecaprevir/pibrentasvir (contraindicado). A tabela de reações adversas do 4.8 não foi extraída corretamente: ea 'a confirmar'. Campos em falta: al, intx, rcm, fonte.

**Documentação:** `fonte` e `rcm` ausentes na ficha base. Proposta no JSON (aponta para o CIMA). A ficha continua 'não validada'.

### rosuvastatina (index.html)

FT: CRESTOR 10 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (nreg 70243, 03-11-2025)

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Adultos, adolescentes y niños de edad igual o mayor de 6 años con hipercolesterolemia primaria"
- `pos` — Desatualizado/incompleto (RCM 4.2): "En pacientes mayores de 70 años, se recomienda una dosis de inicio de 5 mg ... En pacientes de origen asiático, la dosis de inicio recomendada es de 5 mg. La dosis de 40 mg está contraindicada"
- `ir` — Formato (RCM 4.2/4.3): "En pacientes con insuficiencia renal moderada (aclaramiento de creatinina <60 ml/min) la dosis de inicio recomendada es de 5 mg. ... En pacientes con insuficiencia renal grave el uso de Crestor está contraindicado a cualquier dosis"
- `ih` — Desatualizado/incompleto (RCM 4.2/4.3): "sí se ha observado un aumento de la exposición sistémica en pacientes con puntuación de 8 y 9 en la escala de Child-Pugh"
- `ped` — Desatualizado/incompleto (RCM 4.2): "En niños de 6 a 9 años de edad ... 5-10 mg ... En niños de 10 a 17 años ... 5-20 mg"
- `ci` — Desatualizado/incompleto (RCM 4.3): "en pacientes con miopatía. ... sofosbuvir/velpatasvir/voxilaprevir ... La dosis de 40 mg está contraindicada en pacientes con factores de predisposición"
- `prec` — Desatualizado/incompleto (RCM 4.4): "La frecuencia de notificaciones de rabdomiólisis asociada a Crestor durante el uso post-comercialización es mayor con la dosis de 40 mg."
- `gr` — Desatualizado/incompleto (RCM 4.6): "Crestor está contraindicado durante el embarazo y la lactancia."
- `al` — Desatualizado/incompleto (RCM 4.6): "Crestor está contraindicado durante la lactancia."

**Conforme:** ind/pos (5–20 mg, 40 mg limitado, início 5 mg em asiáticos) e interação com ciclosporina (contraindicada) coerentes.

**Interações (`int`), lacunas e notas:** Lacunas em int: inibidores da protease, fibratos/gemfibrozilo (40 mg contraindicada), ezetimiba, ticagrelor, sofosbuvir/velpatasvir/voxilaprevir (contraindicado). A tabela de reações adversas do 4.8 não foi extraída: ea 'a confirmar'. Campos em falta: al, intx, rcm, fonte; prec vazio.

**Documentação:** `fonte` e `rcm` ausentes na ficha base. Proposta no JSON (aponta para o CIMA). A ficha continua 'não validada'.

### amiodarona (index.html)

FT: TRANGOREX 200 mg COMPRIMIDOS (nreg 48048, 03-08-2022); TRANGOREX 150 mg / 3 ml SOLUCION INYECTABLE (nreg 54723, 06-11-2024)

**Erros clínicos**

- `ci` (RCM 4.3): "Asociación con fármacos que puedan inducir torsade de pointes ... Lactancia ... La administración IV está contraindicada en caso de hipotensión, insuficiencia respiratoria grave, miocardiopatía o insuficiencia cardiaca"

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Tratamiento de las arritmias graves citadas a continuación, cuando no respondan a otros antiarrítmicos o cuando los fármacos alternativos no se toleren"
- `pos` — Desatualizado/incompleto (RCM 4.2): "Tratamiento inicial de estabilización: comenzar con 3 comprimidos (600 mg)/día durante 8-10 días. / de 10 a 20 mg/kg de peso / 24 horas (generalmente de 600 a 800 mg/24 horas, límite 1.200 mg/24 horas)"
- `ped` — Desatualizado/incompleto (RCM 4.2): "No se ha establecido la seguridad y eficacia de amiodarona en niños."
- `gr` — Desatualizado/incompleto (RCM 4.3/4.6): "la administración de amiodarona durante el embarazo está contraindicada, salvo si los beneficios superan los riesgos"
- `al` — Desatualizado/incompleto (RCM 4.6): "su administración está contraindicada durante la lactancia"
- `intx` — Desatualizado/incompleto (RCM 4.5): "La administración concomitante de amiodarona con pautas posológicas que contengan sofosbuvir puede dar lugar a bradicardia sintomática grave."

**Conforme:** ir ('Sem ajuste') e ih ('Vigiar transaminases'): o RCM consultado não refere ajuste; 'a confirmar' em 4.4/4.8. int com varfarina, digoxina, qt, estatina-3a4 e betabloqueante coerente com o 4.5 (varfarina/estatinas não verificadas em pormenor).

**Interações (`int`), lacunas e notas:** Lacuna de simetria: flecainida declara amiodarona=3 e a ficha amiodarona não cita flecainida (nem propafenona, que carece da tag 'qt'). Faltam sofosbuvir (bradicardia grave) e laxantes estimulantes. Campos em falta: al, intx, rcm, fonte; ped vazio.

**Documentação:** `fonte` e `rcm` ausentes na ficha base. Proposta no JSON (aponta para o CIMA). A ficha continua 'não validada'.

### digoxina (index.html)

FT: DIGOXINA KERN PHARMA 0,25 mg COMPRIMIDOS (nreg 34566, 21-10-2026); DIGOXINA KERN PHARMA 0,25 mg/ml SOLUCION INYECTABLE (nreg 34753, 21-10-2026)

**Erros clínicos**

- `ci` (RCM 4.3): "Arritmias originadas por intoxicación con glucósidos cardíacos. ... Taquicardia ventricular o en fibrilación ventricular."

**Desatualizado/incompleto, Formato e A confirmar**

- `pos` — Desatualizado/incompleto (RCM 4.2): "La dosis de carga de digoxina 0,25 mg/ml solución inyectable por vía parenteral es de 500 a 1000 microgramos (0,5 a 1,0 mg)"
- `ir` — Formato (RCM 4.2): "Pérdida diaria (porcentaje) = 14 + aclaramiento de creatinina (Ccr) / 5"
- `ped` — Desatualizado/incompleto (RCM 4.2): "Recién nacidos pretérmino < 1,5 kg 25 microgramos /kg durante 24 horas."
- `gr` — Desatualizado/incompleto (RCM 4.6): "su uso sólo debe considerarse cuando el beneficio clínico esperado del tratamiento para la madre supera cualquier posible riesgo para el feto"
- `al` — Desatualizado/incompleto (RCM 4.6): "Aunque la digoxina se excreta en la leche materna, las cantidades son mínimas."
- `intx` — Desatualizado/incompleto (RCM 4.5): "Los niveles séricos de digoxina se pueden INCREMENTAR por la administración concomitante de: amiodarona, flecainida, prazosin, propafenona, quinidina, espironolactona"

**Conforme:** ind (controlo da frequência na FA; IC sistólica) coerente; manutenção 0,125–0,25 mg/dia dentro do intervalo do RCM; ih 'sem ajuste' não confirmável (a confirmar).

**Interações (`int`), lacunas e notas:** Simetria em falta: amiodarona→digoxina=3, verapamilo→digoxina=3 e propafenona/flecainida→digoxina não têm par na ficha digoxina (só diuretico-ansa e macrolido). Faltam amiodarona, verapamilo, propafenona, flecainida, espironolactona, quinidina, trimetoprim. A tag 'digoxina' não cobre a metildigoxina (tag 'digitalico'): interações de midodrina, indapamida, clorotalidona, hidroclorotiazida e torasemida com 'digoxina' não atingem a metildigoxina; propor tag comum. Campos em falta: al, intx, rcm, fonte; ped vazio. As FT são do mesmo medicamento (comprimidos e injetável), de 21-10-2026.

**Documentação:** `fonte` e `rcm` ausentes na ficha base. Proposta no JSON (aponta para o CIMA). A ficha continua 'não validada'.

### metildigoxina (edicao/g03.json)

FT: LANIRAPID 0,1 mg COMPRIMIDOS (nreg 50560, 22-12-2021)

**Erros clínicos**

- `ir` (RCM 4.2): "> 70 ml/min Dosis habitual completa; > 45 ml/min ½ de la dosis habitual; > 30 ml/min 1/3 de la dosis habitual; < 30 ml/min ¼ de la dosis habitual"

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Insuficiencia cardiaca congestiva. Alteraciones del ritmo cardiaco: fibrilación auricular, aleteo auricular, taquicardia paroxística supraventicular."
- `pos` — Desatualizado/incompleto (RCM 4.2): "la mayoría de los pacientes necesitan de 2 a 3 comprimidos al día (esto es, entre 0,2 y 0,3 mg de β-metildigoxina al día)"
- `ped` — Desatualizado/incompleto (RCM 4.2): "No existe una recomendación de uso específica para este medicamento en la población pediátrica."
- `ci` — Desatualizado/incompleto (RCM 4.3): "Síndrome del seno carotideo y aneurisma de la aorta torácica."
- `intx` — Desatualizado/incompleto (RCM 4.5): "Antagonistas del calcio (verapamilo, diltiazem) Captopril Quinidina, amiodarona Procainamida Propafenona | Aumento de la concentración sérica de glucósidos."
- `gr` — Desatualizado/incompleto (RCM 4.6): "Debe utilizarse durante el embarazo sólo si el beneficio esperado para la madre supera el posible riesgo para el feto."
- `al` — Desatualizado/incompleto (RCM 4.6): "La metildigoxina se elimina con la leche materna."

**Conforme:** gr e tags coerentes; ea coerente (náuseas, vómitos, bradicardia, bloqueio AV, xantopsia).

**Interações (`int`), lacunas e notas:** intx remete para a monografia da digoxina ('Os mesmos da digoxina'): reescrever de forma autónoma. Lacunas em int: cálcio IV, betabloqueantes, antiarrítmicos, tricíclicos, suxametónio. A dose de manutenção da ficha (0,05–0,2 mg/dia) é inferior à do RCM consultado (0,2–0,3 mg/dia): decisão do RG, porque o RCM português do Lanitop pode diferir.

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### flecainida (edicao/g03.json)

FT: APOCARD 100 mg COMPRIMIDOS (nreg 57532, 07-06-2025); APOCARD 10 mg/ml SOLUCION INYECTABLE (nreg 57514, 06-06-2025)

**Erros clínicos**

- `ci` (RCM 4.3): "Síndrome de Brugada conocido. ... pacientes con cardiopatía valvular hemodinámicamente significativa."

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Reversión a ritmo sinusal de la Fibrilación/Flutter supraventriculares paroxísticos sintomáticos ... El tratamiento de la arritmia ventricular con Apocard debe iniciarse en un hospital."
- `pos` — Desatualizado/incompleto (RCM 4.2): "La dosis de inicio recomendada es de 100 mg cada 12 horas. ... hasta alcanzar la dosis máxima de 400 mg al día."
- `ir` — Formato (RCM 4.2): "En pacientes con insuficiencia renal (aclaramiento de creatinina inferior a 35 ml/min) la dosis máxima inicial no será superior a 100 mg día"
- `gr` — Desatualizado/incompleto (RCM 4.6): "Flecainida solo deberá utilizarse durante el embarazo si los beneficios son superiores a los riesgos."
- `al` — Desatualizado/incompleto (RCM 4.6): "Flecainida se excreta con la leche materna."
- `ped` — Desatualizado/incompleto (RCM 4.2): "el uso de Apocard debería de estar supervisado por un cardiólogo habituado al manejo de arritmias en la población pediátrica"

**Conforme:** IV (2 mg/kg, máx. 150 mg, ≥10 min) coerente; ih (evitar salvo benefício; monitorizar níveis) coerente; limiar de ClCr 35 coerente.

**Interações (`int`), lacunas e notas:** Lacunas em int: betabloqueantes (inotropismo negativo aditivo), verapamilo, indutores do CYP2D6 (fenitoína, carbamazepina), ritonavir; sem par em amiodarona (ver acima). A forma LP e o esquema por peso do 'pill in the pocket' não constam das FT Apocard (comprimidos e IV).

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### propafenona (edicao/g03.json)

FT: RYTMONORM 150 mg COMPRIMIDOS RECUBIERTOS (nreg 55538, 20-03-2019)

**Erros clínicos**

- `ci` (RCM 4.3): "Incidente de infarto de miocardio dentro de los últimos 3 meses. ... Miastenia gravis. Tratamiento concomitante con ritonavir."

**Desatualizado/incompleto, Formato e A confirmar**

- `pos` — Desatualizado/incompleto (RCM 4.2): "se recomienda una dosis diaria total de 450 a 600 mg dividida en dos o tres dosis diarias ... Ocasionalmente puede ser necesario elevar la dosis diaria a 900 mg"
- `ir` — Desatualizado/incompleto (RCM 4.2): "En pacientes con insuficiencia hepática o renal, puede haber acumulación del fármaco tras la administración de dosis terapéuticas estándar."
- `ih` — A confirmar (RCM 4.2): "a los pacientes en estas condiciones se les puede ajustar la dosis de hidrocloruro de propafenona con monitorización del ECG y de los niveles plasmáticos"
- `ped` — Desatualizado/incompleto (RCM 4.2): "una dosis diaria media de 10 a 20 mg de hidrocloruro de propafenona por kilo de peso corporal, administrada en 3 a 4 dosis"
- `intx` — Desatualizado/incompleto (RCM 4.5): "Durante el tratamiento con propafenona se han notificado aumentos en los niveles plasmáticos y/o sanguíneos de propranolol, metoprolol, desipramina, ciclosporina, teofilina y digoxina."
- `gr` — Desatualizado/incompleto (RCM 4.6): "debe utilizarse durante el embarazo sólo si el beneficio esperado justifica el riesgo potencial para el feto"
- `al` — Desatualizado/incompleto (RCM 4.6): "La propafenona debe utilizarse con precaución en madres en periodo de lactancia."

**Conforme:** ind (TSV, FA paroxística, arritmias ventriculares) coerente; dose 450–600 mg/dia coerente.

**Interações (`int`), lacunas e notas:** Lacunas em int: ritonavir (contraindicado), ciclosporina, teofilina, anestésicos locais, betabloqueantes, amiodarona (condução/repolarização); sem par em digoxina. FT Rytmonorm de 20-03-2019 (a mais antiga do lote): confirmar se há revisão posterior. O esquema 'pill in the pocket' por peso não consta.

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### sotalol (edicao/g03.json)

FT: SOTAPOR 80 mg COMPRIMIDOS (nreg 62001, 19-11-2022)

**Desatualizado/incompleto, Formato e A confirmar**

- `pos` — Desatualizado/incompleto (RCM 4.2): "En la mayoría de los pacientes se obtiene una respuesta con una dosis diaria de 160 a 320 mg/día, administrada en 2 dosis divididas"
- `ir` — Desatualizado/incompleto (RCM 4.2): "30-60 1/2 Dosis recomendada de Sotapor; 10-30 1/4 Dosis recomendada de Sotapor; < 10 Evitar"
- `ci` — Desatualizado/incompleto (RCM 4.3): "Insuficiencia renal (aclaramiento de creatinina < 10 ml/min) ... Antecedentes de enfermedad pulmonar obstructiva crónica o asma bronquial"
- `ped` — Desatualizado/incompleto (RCM 4.2): "No se ha establecido la eficacia y seguridad de Sotapor en niños menores de 18 años."
- `gr` — Desatualizado/incompleto (RCM 4.6): "Sotapor debe utilizarse durante el embarazo sólo si el potencial beneficio supera el posible riesgo para el feto."
- `al` — Desatualizado/incompleto (RCM 4.6): "Sotapor se excreta en la leche materna."

**Conforme:** ind, ih (sem ajuste) e interações (qt, verapamilo, diuréticos) coerentes.

**Interações (`int`), lacunas e notas:** Discordância entre RCM de países quanto ao ajuste renal (frações da dose vs intervalos): confirmar no RCM do Darob. int: lacuna floctafenina; alvos coerentes (tag 'betabloqueante' presente).

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### diltiazem (edicao/g03.json)

FT: MASDIL 60mg COMPRIMIDOS (nreg 55285, 03-03-2025)

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — A confirmar (RCM 4.1): "prevención y tratamiento de la angina de pecho, incluyendo la angina de Prinzmetal (vasoespástica) / tratamiento de la hipertensión arterial moderada."
- `pos` — A confirmar (RCM 4.2): "La dosis media es de 1 comprimido cada 8 horas, administrado preferentemente antes de las comidas."
- `ci` — Desatualizado/incompleto (RCM 4.3): "Uso concomitante con Dantroleno (perfusión) ... Combinación con ivabradina ... Uso concomitante con lomitapida"
- `ped` — Desatualizado/incompleto (RCM 4.2): "no debe utilizarse en esta población."
- `gr` — Desatualizado/incompleto (RCM 4.6): "no se recomienda el uso de diltiazem durante el embarazo, así como en mujeres en edad fértil que no estén utilizando un método anticonceptivo eficaz"
- `al` — Desatualizado/incompleto (RCM 4.6): "Se debe evitar la lactancia durante el tratamiento con este medicamento."

**Conforme:** ir (sem ajuste) e ih (iniciar com dose baixa) coerentes com o 4.2.

**Interações (`int`), lacunas e notas:** FT consultada: Masdil 60 mg comprimidos (formulação imediata). As formulações LP e a perfusão IV da ficha não foram verificáveis (ind/pos classificados 'A confirmar'). Lacunas em int: dantroleno, lomitapida (contraindicados), alfabloqueantes, anticoagulantes orais diretos. int ivabradina (3) coerente com o 4.3.

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### verapamilo (edicao/g03.json)

FT: MANIDON 80 mg COMPRIMIDOS CON CUBIERTA PELICULAR (nreg 50891, 24-06-2024); MANIDON 2,5 mg/ml SOLUCION INYECTABLE (nreg 39784, 24-06-2024)

**Erros clínicos**

- `ped` (RCM 4.2): "De 0 a 1 año: Dosis inicial: 0,1-0,2 mg/kg ... De 1 a 15 años: ... No exceder de 5 mg."

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Profilaxis de la taquicardia supraventricular paroxística, después del tratamiento por vía intravenosa. ... Prevención secundaria post-infarto de miocardio"
- `pos` — Desatualizado/incompleto (RCM 4.2): "Si con la dosis anterior no es suficiente, se administrarán 10 mg (0,15 mg/kg) 30 minutos después de la primera. / La dosis diaria no debe exceder de 480 mg en un tratamiento a largo plazo."
- `ih` — A confirmar (RCM 4.2): "la dosis debe ser ajustada con especial precaución en pacientes con la función hepática alterada y se deben administrar inicialmente dosis bajas"
- `ci` — Desatualizado/incompleto (RCM 4.3): "Pacientes que estén recibiendo bloqueantes beta-adrenérgicos intravenosos ... Combinación con ivabradina"
- `gr` — Desatualizado/incompleto (RCM 4.6): "Como medida de precaución, es preferible evitar el uso de Manidón durante el embarazo."
- `al` — Desatualizado/incompleto (RCM 4.6): "Sólo se administrará verapamilo durante la lactancia si el tratamiento se considera esencial"

**Conforme:** ir ('sem ajuste; precaução') e interações com ivabradina (3) e betabloqueantes (3) coerentes.

**Interações (`int`), lacunas e notas:** FT consultadas: Manidon 80 mg (inclui nota das formas retard) e Manidon injetável. Simetria: verapamilo→digoxina=3 sem par na ficha digoxina; bisoprolol cita 'verapamil' (alvo inválido). Lacuna: IV com betabloqueante IV é contraindicação (já na int).

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### adenosina (edicao/g03.json)

FT: ADENOCOR 6 mg/2 ml SOLUCION INYECTABLE (nreg 60375, 01-08-2023)

**Erros clínicos**

- `pos` (RCM 4.2): "dosis inicial: 3 mg administrados en forma de bolo intravenoso (inyección de 2 segundos) ... segunda dosis: ... 6 mg ... tercera dosis: ... 12 mg."

**Desatualizado/incompleto, Formato e A confirmar**

- `ped` — Desatualizado/incompleto (RCM 4.2): "primer bolo de 0,1 mg/kg de peso corporal (dosis máxima de 6 mg) incrementos de 0,1 mg/kg de peso corporal ... (dosis máxima de 12 mg)"
- `ci` — Desatualizado/incompleto (RCM 4.3): "estados descompensados de insuficiencia cardiaca."
- `intx` — Desatualizado/incompleto (RCM 4.5): "El dipiridamol inhibe la recaptación celular y el metabolismo de la adenosina, y potencia la acción de la adenosina."
- `gr` — Desatualizado/incompleto (RCM 4.6): "este medicamento no debería administrarse durante el embarazo a menos que el médico considere que el beneficio compense el potencial riesgo"
- `al` — Desatualizado/incompleto (RCM 4.6): "no se debe administrar adenosina durante el periodo de lactancia"

**Conforme:** ind e ih/ir 'sem ajuste' (o RCM não refere ajustes).

**Interações (`int`), lacunas e notas:** int: 'usar 1/4 da dose' com dipiridamol não consta do RCM (que indica suspender 24 h antes ou reduzir 'consideravelmente'): a confirmar; alvo 'dipiridamol' sem ficha no Prontuário. FT Adenocor de 01-08-2023.

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### midodrina (edicao/g03.json)

FT: GUTRON 5 mg COMPRIMIDOS (nreg 65058, 26-07-2021)

**Erros clínicos**

- `ir` (RCM 4.2/4.3): "Insuficiencia renal grave (aclaramiento de creatinina menor de 30 ml/min)"
- `ci` (RCM 4.3): "Hipertrofia de la próstata ... Retinopatía diabética proliferativa ... Insuficiencia renal grave (aclaramiento de creatinina menor de 30 ml/min)"

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "hipotensión ortostática severa debida a disfunciones en el sistema nervioso autónomo, cuando las medidas correctivas no han sido eficaces"
- `pos` — Desatualizado/incompleto (RCM 4.2): "Dosis inicial: 2,5 mg tres veces al día ... hasta una dosis de 10 mg tres veces al día. ... La ultima dosis del día se deberá administrar al menos 4 horas antes de acostarse"
- `ih` — Desatualizado/incompleto (RCM 4.4): "No se ha estudiado el tratamiento con midodrina en pacientes con disfunción hepática"
- `ped` — Desatualizado/incompleto (RCM 4.2): "No se ha establecido la seguridad y eficacia de midodrina hidrocloruro en niños."
- `gr` — Desatualizado/incompleto (RCM 4.6): "No se recomienda el uso de Gutron durante el embarazo ni su administración a mujeres en edad fértil que no utilicen métodos anticonceptivos."
- `al` — Desatualizado/incompleto (RCM 4.6): "No debe tomar Gutron durante el periodo de lactancia materna."
- `intx` — Desatualizado/incompleto (RCM 4.5): "No se recomienda el uso simultáneo con preparaciones de digitálicos, dado que se potenciaría la bradicardia producida por el uso de midodrina"

**Conforme:** pos (2,5 mg a 10 mg 3×/dia, última toma ≥4 h antes de deitar) coerente.

**Interações (`int`), lacunas e notas:** Sem entrada em int para os fármacos metabolizados pelo CYP2D6 (perfenazina, amiodarona, metoclopramida) e corticoides; a associação com digitálicos é 'não recomendada' no RCM (ficha: gravidade 2). FT Gutron 5 mg (a ficha indica comprimidos de 2,5 mg: diferença de apresentação em Espanha).

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### noradrenalina (edicao/g03.json)

FT: NORADRENALINA NORMON 0,5 MG/ML CONCENTRADO PARA SOLUCION PARA PERFUSION EFG (nreg 70000, 16-09-2026)

**Erros clínicos**

- `ped` (RCM 4.2): "Infusión intravenosa, 0,1 µg (base) por kg por minuto, ajustando gradualmente ... hasta 1 µg (base) por kg por minuto."

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "empleada como vasopresor ... estados de hipotensión aguda ... coadyuvante temporal en el tratamiento de la parada cardiaca"
- `pos` — Desatualizado/incompleto (RCM 4.2): "La dosis inicial es administrada a una velocidad de 8 a 12 microgramos (de 0,008 a 0,012 mg) (base) por minuto ... En el caso del shock séptico se deben ajustar las dosis alrededor de 0,5 µg/kg/min (hasta un máximo de 1,0 µg/kg/min)"
- `ci` — Desatualizado/incompleto (RCM 4.3): "No utilizar con los anestésicos ciclopropano y halotano."
- `gr` — Desatualizado/incompleto (RCM 4.6): "La noradrenalina puede alterar la perfusión placentaria e inducir bradicardia fetal."
- `al` — Desatualizado/incompleto (RCM 4.6): "En general, no se recomienda la lactancia durante el uso de noradrenalina"
- `intx` — Desatualizado/incompleto (RCM 4.5): "Anestésicos halogenados volátiles: arritmia ventricular grave (aumento de la excitabilidad cardíaca)"

**Conforme:** ea (arritmias, isquemia periférica, necrose por extravasão) e uso por via central coerentes com o espírito do RCM (4.4 'debe administrarse diluido').

**Interações (`int`), lacunas e notas:** A posologia da ficha (0,05–0,1 µg/kg/min) segue a prática atual e difere do RCM consultado (8–12 µg/min): decisão do RG. Lacunas em int: halotano/ciclopropano (contraindicados), digitálicos, levodopa, anti-histamínicos. 'apres' menciona 1 mg/mL e a FT é de 0,5 mg/mL (não proposto).

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### dobutamina (edicao/g03.json)

FT: DOBUTAMINA HIKMA 12,5 MG/ML CONCENTRADO PARA SOLUCION PARA PERFUSION EFG (nreg 85914, 17-11-2025)

**Desatualizado/incompleto, Formato e A confirmar**

- `pos` — Desatualizado/incompleto (RCM 4.2): "La dosis habitual es de 2,5 a 10 microgramos/kg/minuto ... La dosis recomendada es un aumento gradual de las velocidades de perfusión de 5 microgramos/kg/minuto a 10, 20, 30 y un máximo de 40 microgramos/kg/minuto"
- `ci` — Desatualizado/incompleto (RCM 4.3): "Obstrucción mecánica conocida que afecte el llenado ventricular ... Feocromocitoma."
- `gr` — Desatualizado/incompleto (RCM 4.6): "La dobutamina no debe usarse durante el embarazo a menos que los posibles beneficios para la madre superen los riesgos para el feto."
- `al` — Desatualizado/incompleto (RCM 4.6): "Se debe decidir si interrumpir la lactancia o suspender el tratamiento con dobutamina"

**Conforme:** ped (2–20 µg/kg/min) coerente com o RCM; ea e prec (hipovolemia, FA, tolerância após 48–72 h) coerentes.

**Interações (`int`), lacunas e notas:** Lacunas em int: dipiridamol (hipotensão na eco de esforço), anestésicos halogenados.

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### indapamida (edicao/g03.json)

FT: TERTENSIF 2,5 mg COMPRIMIDOS RECUBIERTOS CON PELICULA (nreg 53338, 27-04-2026); TERTENSIF RETARD 1,5 mg COMPRIMIDOS RECUBIERTOS CON PELICULA DE LIBERACION PROLONGADA (nreg 61252, 01-12-2021)

**Desatualizado/incompleto, Formato e A confirmar**

- `ped` — Desatualizado/incompleto (RCM 4.2): "No ha sido establecida la seguridad y eficacia de Tertensif 2,5 mg en niños y adolescentes."
- `ir` — Formato (RCM 4.2/4.3): "En insuficiencia renal grave (aclaramiento de creatinina inferior a 30 ml/min), el tratamiento está contraindicado."
- `gr` — Desatualizado/incompleto (RCM 4.6): "Como medida de precaución, es preferible evitar el uso de indapamida durante el embarazo."
- `al` — Desatualizado/incompleto (RCM 4.6): "Indapamida no está recomendada durante la lactancia."

**Conforme:** ind, pos (1 comp./dia de manhã), ci (sulfonamidas, IR grave, encefalopatia/IH grave, hipocaliemia), ih e interações (lítio, QT/hipocaliemia) coerentes com Tertensif 2,5 mg.

**Interações (`int`), lacunas e notas:** FT Tertensif 2,5 mg (27-04-2026); do Tertensif Retard 1,5 mg (01-12-2021) só se leu o 4.2 (idêntico quanto a IR/IH). Campos 'al' em falta.

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### clorotalidona (edicao/g03.json)

FT: HIGROTONA 50 mg comprimidos (nreg 45843, 15-09-2025)

**Erros clínicos**

- `pos` (RCM 4.2): "No se recomienda que la dosis administrada sea mayor a 50mg/día."

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Tratamiento de la hipertensión arterial. ... Edema debido a insuficiencia renal. Ascitis debida a cirrosis hepática ... Tratamiento de diabetes insípida."
- `ir` — Desatualizado/incompleto (RCM 4.2/4.3): "Alteración renal grave (aclaramiento de creatinina <30 ml/min)."
- `ped` — Desatualizado/incompleto (RCM 4.2): "No se debe administrar Higrotona a niños menores de 12 años de edad. ... una dosis inicial de 0,5 mg/kg/48h y una dosis máxima de 1,7mg/kg/48horas."
- `ci` — Desatualizado/incompleto (RCM 4.3): "Hipertensión durante el embarazo. Enfermedad de Addison."
- `gr` — Desatualizado/incompleto (RCM 4.3/4.6): "Higrotona está contraindicada para la hipertensión durante el embarazo."
- `al` — Desatualizado/incompleto (RCM 4.6): "Debe interrumpirse la lactancia durante el tratamiento con Higrotona."

**Conforme:** gr coerente; interações (lítio, AINE, digitálicos) coerentes.

**Interações (`int`), lacunas e notas:** Lacunas em int: corticoides/ACTH/agonistas β2 (hipocaliemia), anticolinérgicos, colestiramina. A dose de 100 mg/dia da ficha excede o RCM (≤50 mg/dia nos edemas).

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### hidroclorotiazida (edicao/g03.json)

FT: ESIDREX 25 mg COMPRIMIDOS (nreg 31556, 25-01-2022)

**Erros clínicos**

- `pos` (RCM 4.2): "La dosis no debe exceder los 50 mg/día."

**Desatualizado/incompleto, Formato e A confirmar**

- `ind` — Desatualizado/incompleto (RCM 4.1): "Prevención de cálculos de oxalato cálcico recurrentes ... Tratamiento de diabetes nefrogénica insípida"
- `ir` — Formato (RCM 4.2/4.4): "Utilizar con precaución en pacientes con enfermedad renal grave (IFG<30 ml/min)."
- `ped` — A confirmar (RCM 4.1): "Este medicamento está indicado en adultos para:"
- `ci` — A confirmar (RCM 4.3): "Hipersensibilidad al principio activo ..., anuria, hipertensión durante el embarazo."
- `gr` — Desatualizado/incompleto (RCM 4.6): "estos medicamentos no se deben utilizar para tratar hipertensión en mujeres embarazadas"
- `al` — Desatualizado/incompleto (RCM 4.6): "Hidroclorotiazida se excreta por la leche y puede inhibir la lactancia. Evitar su uso en madres lactantes."

**Conforme:** ea (incl. cancro cutâneo não melanoma) e interações coerentes.

**Interações (`int`), lacunas e notas:** A lista de contraindicações da ficha (IR/IH grave, hipocaliemia refratária, hipercalcemia, gota) é mais conservadora do que o 4.3 do RCM consultado: a confirmar no RCM PT. A ficha não indica a litíase de oxalato de cálcio nem a DI nefrogénica.

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

### torasemida (edicao/g03.json)

FT: DILUTOL 5 mg COMPRIMIDOS (nreg 60449, 12-03-2025)

**Desatualizado/incompleto, Formato e A confirmar**

- `pos` — A confirmar (RCM 4.2): "Hipertensión: La dosis inicial habitual es de 2,5 a 5 mg diarios de una vez. ... Dosis únicas superiores a 40 mg no han sido adecuadamente estudiadas."
- `ih` — Desatualizado/incompleto (RCM 4.2/4.4): "no se requieren ajustes de dosis en estos pacientes. Se debe tener especial precaución en pacientes con cirrosis hepática y ascitis"
- `ci` — A confirmar (RCM 4.3): "Anuria con fallo renal. Pacientes en coma hepático"
- `gr` — Desatualizado/incompleto (RCM 4.6): "Torasemida no se debe utilizar durante el embarazo, a menos que la condición clínica de la mujer requiera el tratamiento con torasemida."
- `al` — Desatualizado/incompleto (RCM 4.6): "Los diuréticos del asa pueden suprimir la lactancia."

**Conforme:** ind, ir (sem ajuste) e int (aminoglicosídeos, lítio, AINE, digoxina) coerentes.

**Interações (`int`), lacunas e notas:** Lacunas em int: salicilatos, cisplatino/cefalosporinas nefrotóxicas, antidiabéticos, cumarínicos (CYP2C9). Dose máxima de 200 mg/dia na IR não consta do RCM consultado.

**Documentação:** `fonte` atual identifica texto 'redigido a partir de informação clínica geral' ou está ausente; `rcm` ausente. Proposta de `fonte` e `rcm` no JSON (aponta para o CIMA, não para o Infomed). A ficha continua 'não validada'.

## Resumo em números

- Fichas revistas: 23 (com FT consultada no CIMA: 23; sem fonte: 0; validadas por revisor clínico: 0)
- Propostas no JSON: 211 (inclui 46 de `fonte`/`rcm`)
- Erro clínico: 14; Desatualizado/incompleto: 134; Formato: 54; A confirmar: 9
- Campos em falta preenchidos por proposta (ped, al, intx, prec, ...): 36
- Fichas sem `al`: 23; sem `rcm`: 23; sem `intx`: 9 (todas em `index.html`)
- Erros de estrutura de `int`: alvo 'verapamil' (bisoprolol) e alvo 'aliscireno' (ramipril; sem ficha) sem correspondência

## Erros clínicos (resumo)

- furosemida, `ped`
- espironolactona, `ci`
- amiodarona, `ci`
- digoxina, `ci`
- metildigoxina, `ir`
- flecainida, `ci`
- propafenona, `ci`
- verapamilo, `ped`
- adenosina, `pos`
- midodrina, `ir`
- midodrina, `ci`
- noradrenalina, `ped`
- clorotalidona, `pos`
- hidroclorotiazida, `pos`

## Pontos para decisão do RG

- As FT consultadas são espanholas: confirmar no RCM português antes de aplicar qualquer proposta (sobretudo contraindicações de hidroclorotiazida, torasemida, sotalol e espironolactona, e doses de adenosina, verapamilo IV e metildigoxina).
- Adenosina: a ficha tem 6 mg/12 mg/12 mg; a FT consultada tem 3/6/12 mg (classificado Erro clínico; dose inicial mais alta do que o RCM).
- Espironolactona: HTA resistente (25–50 mg) e IC 'FE reduzida' não correspondem ao RCM consultado (HTA essencial 50–100 mg; IC NYHA III–IV); ambiguidade do RCM na IR moderada.
- Noradrenalina: manter a posologia por peso (prática atual) com a nota 'não consta do RCM', ou adotar a do RCM (8–12 µg/min)?
- Metildigoxina: a dose de manutenção do RCM consultado (0,2–0,3 mg/dia) é superior à da ficha; o ajuste renal do RCM (⅓–¼ da dose) é mais restritivo que o da ficha.
- Tags: criar tag comum para digitálicos (digoxina/metildigoxina) e corrigir o alvo 'verapamil'; considerar tag 'qt' para flecainida/propafenona.
- Política para `rcm`: usar o urlHtml do CIMA (Espanha) como ligação provisória, ou deixar vazio até haver ligação ao Infomed.

## Propostas (JSON)

```json
[
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Hipertensão, angina, insuficiência cardíaca com FE reduzida, controlo de frequência na FA.",
  "proposto": "Hipertensão arterial; angina de peito crónica estável; insuficiência cardíaca crónica estável com disfunção sistólica do ventrículo esquerdo (com IECA e diuréticos). Controlo da frequência na FA (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento de la hipertensión arterial. Tratamiento de la angina de pecho crónica estable. / Tratamiento de la insuficiencia cardiaca crónica estable, con función ventricular sistólica izquierda reducida",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "HTA/angina: 5–10 mg/dia (máximo 20 mg).\nIC: iniciar 1,25 mg/dia e titular até 10 mg/dia.",
  "proposto": "HTA/angina: iniciar 5 mg/dia (de manhã); se necessário 10 mg/dia; máximo 20 mg/dia.\nIC crónica estável: titulação 1,25 mg/dia (1 semana), 2,5 mg (1 semana), 3,75 mg (1 semana), 5 mg (4 semanas), 7,5 mg (4 semanas) e 10 mg/dia de manutenção; máximo 10 mg/dia.",
  "rcm_secao": "4.2",
  "citacao": "1,25 mg una vez al día durante una semana ... 10 mg una vez al día para la terapia de mantenimiento. La dosis máxima recomendada es de 10 mg una vez al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "ClCr <20: máximo 10 mg/dia.",
  "proposto": "ClCr <20: não exceder 10 mg/dia (HTA/angina). Na IC, sem dados farmacocinéticos: ajustar com especial precaução.",
  "rcm_secao": "4.2",
  "citacao": "insuficiencia renal grave (aclaramiento de creatinina <20 ml/min) ... no se sobrepasase la dosis diaria de 10 mg",
  "classe": "Formato"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Doença grave: máximo 10 mg/dia.",
  "proposto": "Insuficiência hepática grave: não exceder 10 mg/dia (HTA/angina). Na IC, sem dados farmacocinéticos: ajustar com especial precaução.",
  "rcm_secao": "4.2",
  "citacao": "en pacientes con insuficiencia hepática grave se recomienda que no se sobrepasase la dosis diaria de 10 mg",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "Não recomendado (sem experiência pediátrica).",
  "rcm_secao": "4.2",
  "citacao": "No existe experiencia pediátrica con bisoprolol, por lo que no se recomienda su utilización en pacientes pediátricos.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "BAV de 2.º/3.º grau, bradicardia sintomática, choque, IC descompensada, asma grave.",
  "proposto": "Insuficiência cardíaca aguda ou descompensada com necessidade de inotrópicos IV; choque cardiogénico; BAV de 2.º/3.º grau sem pacemaker; síndrome do nó sinusal; bloqueio sinoauricular; bradicardia sintomática; hipotensão sintomática; asma brônquica grave; formas graves de doença arterial periférica oclusiva ou de síndrome de Raynaud; feocromocitoma não tratado; acidose metabólica; hipersensibilidade.",
  "rcm_secao": "4.3",
  "citacao": "síndrome del nodo sinusal, bloqueo sinoauricular, bradicardia sintomática, hipotensión sintomática, asma bronquial grave, ... feocromocitoma no tratado, acidosis metabólica",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Não suspender bruscamente.",
  "proposto": "Não suspender bruscamente (reduzir gradualmente), sobretudo na cardiopatia isquémica. Precaução na diabetes com grandes flutuações da glicemia (pode mascarar a hipoglicemia), jejum estrito, dessensibilização, BAV de 1.º grau, angina de Prinzmetal, doença arterial periférica, psoríase e doença pulmonar obstrutiva (associar broncodilatador). Pode mascarar a tirotoxicose. Feocromocitoma: só após bloqueio alfa. Anestesia geral: informar o anestesista. IC: fase de titulação com vigilância da FC e da PA; sem experiência em DM tipo 1, IR/IH graves, miocardiopatia restritiva, cardiopatias congénitas, valvulopatias significativas e EAM nos últimos 3 meses.",
  "rcm_secao": "4.4",
  "citacao": "La interrupción del tratamiento con bisoprolol no debe hacerse bruscamente a menos que esté claramente indicado",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "ea",
  "atual": "Bradicardia, fadiga, extremidades frias, broncoespasmo.",
  "proposto": "Bradicardia (muito frequente na IC); agravamento da IC e alterações da condução AV; tonturas, cefaleia; náuseas, vómitos, diarreia, obstipação; sensação de frio ou dormência das extremidades; fadiga; broncospasmo em doentes com asma ou obstrução das vias aéreas; hipotensão; cãibras e fraqueza muscular.",
  "rcm_secao": "4.8",
  "citacao": "Muy frecuentes: bradicardia. Frecuentes: empeoramiento de la insuficiencia cardiaca ... mareos, cefalea",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Usar se necessário; vigiar crescimento fetal.",
  "proposto": "Não administrar na gravidez salvo se estritamente necessário; se necessário, monitorizar o fluxo uteroplacentário e o crescimento fetal e vigiar o recém-nascido (hipoglicemia e bradicardia nos primeiros 3 dias).",
  "rcm_secao": "4.6",
  "citacao": "No debe administrarse bisoprolol durante el embarazo a no ser que sea estrictamente necesario.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Sem dados sobre a excreção no leite; amamentação não recomendada.",
  "rcm_secao": "4.6",
  "citacao": "No se recomienda la lactancia durante el tratamiento con Emconcor.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "intx",
  "atual": "",
  "proposto": "Verapamilo (e, em menor grau, diltiazem): efeitos negativos na contratilidade e na condução AV; verapamilo IV sob betabloqueante pode causar hipotensão grave e BAV (associação não recomendada). Anti-hipertensores de ação central (clonidina, metildopa): ↓ FC e débito cardíaco; a retirada brusca pode causar hipertensão de ressalto. Antiarrítmicos classe I e III (ex.: amiodarona): potenciam o efeito sobre a condução AV. Di-hidropiridinas (felodipina, amlodipina): risco de hipotensão e agravamento da função ventricular na IC. Parassimpaticomiméticos: bradicardia. Insulina e antidiabéticos orais: ↑ efeito hipoglicemiante, com mascaramento dos sintomas.",
  "rcm_secao": "4.5",
  "citacao": "Antagonistas del calcio del tipo verapamilo y en menor grado del tipo diltiazem: Pueden tener efectos negativos sobre la contractilidad y la conducción auriculoventricular.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ramipril",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Hipertensão, insuficiência cardíaca, pós-enfarte, prevenção cardiovascular, nefropatia.",
  "proposto": "Hipertensão arterial. Prevenção cardiovascular em doentes com doença aterotrombótica manifesta (cardiopatia coronária, AVC ou doença vascular periférica) ou diabetes com pelo menos um fator de risco cardiovascular. Doença renal: nefropatia glomerular diabética incipiente (microalbuminúria) ou manifesta (macroproteinúria com fator de risco CV) e nefropatia não diabética manifesta (macroproteinúria ≥3 g/dia). Insuficiência cardíaca sintomática. Prevenção secundária após EAM com sinais clínicos de IC, iniciando ≥48 h após o EAM.",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento de la insuficiencia cardiaca sintomática. / Prevención secundaria tras un infarto de miocardio agudo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ramipril",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "HTA: 2,5 mg/dia, até 10 mg/dia.\nIC: 1,25 mg/dia, até 10 mg/dia.\nPós-EAM: 2,5 mg 12/12 h, até 5 mg 12/12 h.",
  "proposto": "HTA: iniciar 2,5 mg/dia (1,25 mg se SRAA muito ativado ou sob diurético); duplicar a cada 2–4 semanas; máximo 10 mg/dia.\nPrevenção CV: 2,5 mg/dia, duplicar ao fim de 1–2 semanas e de 2–3 semanas até 10 mg/dia.\nNefropatia: iniciar 1,25 mg/dia (diabética com microalbuminúria ou não diabética; subir a 5 mg/dia) ou 2,5 mg/dia (diabética com fator de risco CV; subir a 10 mg/dia).\nIC sintomática: iniciar 1,25 mg/dia; duplicar a cada 1–2 semanas até máximo 10 mg/dia (de preferência em 2 tomas).\nPós-EAM com IC (≥48 h): 2,5 mg 12/12 h durante 3 dias, depois até 5 mg 12/12 h.",
  "rcm_secao": "4.2",
  "citacao": "Acovil debe ajustarse duplicando su dosis cada una a dos semanas hasta una dosis diaria máxima de 10 mg. Se recomiendan dos tomas al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ramipril",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "ClCr 30–60: máximo 5 mg/dia; <30: iniciar 1,25 mg, máximo 5 mg/dia.",
  "proposto": "ClCr ≥60: sem ajuste (dose inicial 2,5 mg/dia; máximo 10 mg/dia); 30–59: máximo 5 mg/dia; 10–29: iniciar 1,25 mg/dia, máximo 5 mg/dia. Hemodiálise (HTA): iniciar 1,25 mg/dia, máximo 5 mg/dia, administrando algumas horas após a diálise.",
  "rcm_secao": "4.2",
  "citacao": "si el aclaramiento de creatinina se encuentra entre 10 y 30 ml/min, la dosis inicial será de 1,25 mg/día y la dosis diaria máxima de 5 mg",
  "classe": "Formato"
 },
 {
  "id": "ramipril",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "Segurança e eficácia não estabelecidas; sem recomendação posológica.",
  "rcm_secao": "4.2",
  "citacao": "no se puede hacer una recomendación posológica.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ramipril",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Angioedema, estenose bilateral da artéria renal, gravidez, sacubitril/valsartan (intervalo de 36 h), aliscireno na DM ou DRC.",
  "proposto": "Hipersensibilidade ao ramipril ou a outros IECA; antecedentes de angioedema (hereditário, idiopático ou por IECA/ARA); sacubitril/valsartan (não iniciar antes de 36 h após a última toma); tratamentos extracorpóreos com contacto do sangue com superfícies de carga negativa; estenose bilateral significativa da artéria renal (ou rim único funcionante); 2.º e 3.º trimestres da gravidez; hipotensão ou instabilidade hemodinâmica; aliscireno em doentes com diabetes ou TFG <60 mL/min/1,73 m².",
  "rcm_secao": "4.3",
  "citacao": "Ramipril no debe emplearse en pacientes en situaciones de hipotensión o de inestabilidad hemodinámica. / segundo y tercer trimestre del embarazo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ramipril",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Contraindicado.",
  "proposto": "1.º trimestre: não recomendado; 2.º e 3.º trimestres: contraindicado (fetotoxicidade e toxicidade neonatal). Se for detetada gravidez, suspender de imediato e iniciar alternativa.",
  "rcm_secao": "4.6",
  "citacao": "No se recomienda el uso de Acovil durante el primer trimestre del embarazo ... y está contraindicado durante el segundo y tercer trimestres",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "ramipril",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Informação insuficiente; amamentação não recomendada (preferir alternativas com melhor perfil de segurança, sobretudo em recém-nascidos e prematuros).",
  "rcm_secao": "4.6",
  "citacao": "no se recomienda este medicamento en esa situación, siendo preferibles tratamientos alternativos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amlodipina",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "6–17 anos: 2,5–5 mg/dia.",
  "proposto": "HTA 6–17 anos: 2,5 mg/dia, aumentando para 5 mg/dia após 4 semanas se necessário; doses >5 mg não estudadas; <6 anos sem dados.",
  "rcm_secao": "4.2",
  "citacao": "2,5 mg una vez al día como dosis inicial, elevándola hasta 5 mg una vez al día si no se alcanza el objetivo de presión arterial después de 4 semanas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amlodipina",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Choque cardiogénico, estenose aórtica grave, hipotensão grave.",
  "proposto": "Hipersensibilidade às di-hidropiridinas ou ao amlodipino; hipotensão grave; choque (incluindo cardiogénico); obstrução da via de saída do ventrículo esquerdo (ex.: estenose aórtica grave); insuficiência cardíaca hemodinamicamente instável após EAM.",
  "rcm_secao": "4.3",
  "citacao": "Insuficiencia cardiaca hemodinámicamente inestable tras infarto agudo de miocardio.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amlodipina",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "",
  "proposto": "Precaução na IC (maior incidência de edema pulmonar na IC grave NYHA III–IV). IH: iniciar com a dose mais baixa e titular lentamente. Idosos: aumentar a dose com precaução. Segurança e eficácia não estabelecidas na crise hipertensiva. Evitar toranja e sumo de toranja.",
  "rcm_secao": "4.4/4.5",
  "citacao": "No se ha establecido la seguridad y eficacia de amlodipino en crisis hipertensivas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amlodipina",
  "ficheiro": "index.html",
  "campo": "ea",
  "atual": "Edema maleolar, rubor, cefaleias, palpitações.",
  "proposto": "Edema (muito frequente); sonolência, tonturas, cefaleia, palpitações, rubor, dor abdominal, náuseas, tumefação dos tornozelos, fadiga e astenia, cãibras; raramente hiperplasia gengival e angioedema.",
  "rcm_secao": "4.8",
  "citacao": "Las reacciones adversas más frecuentemente notificadas durante el tratamiento son somnolencia, mareos, dolor de cabeza, palpitaciones, sofocos, dolor abdominal, náuseas, hinchazón de los tobillos, edema y fatiga.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amlodipina",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Usar se não houver alternativa mais estudada.",
  "proposto": "Segurança na gravidez não estabelecida; usar apenas se não existir alternativa segura e a doença implicar maior risco para a mãe e o feto.",
  "rcm_secao": "4.6",
  "citacao": "únicamente recomendado si no hay otra alternativa segura y cuando la enfermedad en si misma implica un mayor riesgo para la madre y el feto",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amlodipina",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Excretado no leite materno (≈3–7% da dose materna, máximo 15%); decidir entre continuar/interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "Amlopidino se excreta en la leche materna.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amlodipina",
  "ficheiro": "index.html",
  "campo": "intx",
  "atual": "",
  "proposto": "Inibidores fortes ou moderados do CYP3A4 (inibidores da protease, azóis, macrólidos, verapamilo, diltiazem): ↑ exposição e risco de hipotensão. Indutores do CYP3A4 (rifampicina, hipericão): vigiar a PA. Toranja: não recomendada. Dantroleno IV: evitar. Sinvastatina: máximo 20 mg/dia. Tacrolímus, ciclosporina e inibidores mTOR: ↑ níveis (monitorizar).",
  "rcm_secao": "4.5",
  "citacao": "En pacientes tratados con amlodipino, el límite de la dosis de simvastatina es de 20 mg al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Edema (IC, cirrose, síndrome nefrótico), IC aguda, hipertensão com DRC.",
  "proposto": "Edema associado a IC congestiva, cirrose hepática (ascite) e doença renal, incluindo síndrome nefrótico (prioridade ao tratamento da doença de base); edema pós-queimadura; hipertensão arterial ligeira a moderada. IV: edema agudo do pulmão (com outras medidas), oligúria da gestose após compensação da volemia, coadjuvante no edema cerebral, crises hipertensivas, diurese forçada em intoxicações.",
  "rcm_secao": "4.1",
  "citacao": "Edemas subsiguientes a quemaduras. Hipertensión arterial leve y moderada. / Edema de pulmón ... Crisis hipertensivas ... diuresis forzada en intoxicaciones.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "Oral: 20–40 mg/dia, ajustar à resposta.\nIV: 20–40 mg; na IC aguda, 1–2,5 vezes a dose oral diária habitual.",
  "proposto": "Oral: iniciar com 20–80 mg/dia (½–2 comprimidos de 40 mg); manutenção 20–40 mg/dia, à menor dose eficaz (IC crónica 20–80 mg/dia em 2–3 tomas; IR crónica e síndrome nefrótico 40–80 mg/dia; hepatopatia 20–80 mg/dia).\nIV (só se a via oral não for possível ou eficaz): IC aguda 20–40 mg em bólus, ajustar à resposta (1–2,5 vezes a dose oral diária: não consta do RCM; confirmar); IRA 40 mg e depois perfusão de 50–100 mg/h; crise hipertensiva 20–40 mg. Perfusão contínua preferível a bólus repetidos. Máximo 1500 mg/dia (excecionalmente 2000 mg).",
  "rcm_secao": "4.2",
  "citacao": "La dosis oral inicial recomendada es de 20 a 80 mg diarios. / la dosis diaria máxima recomendada de furosemida es de 1500 mg",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "Podem ser necessárias doses mais altas.",
  "proposto": "Sem escalões de ClCr no RCM. IR crónica: iniciar 40–80 mg/dia (oral) e ajustar à resposta (podem ser necessárias doses mais altas); dialisados: manutenção habitual 250–1500 mg/dia; creatinina >5 mg/dL: velocidade de perfusão IV ≤2,5 mg/min.",
  "rcm_secao": "4.2",
  "citacao": "en pacientes con insuficiencia renal grave (creatinina sérica > 5 mg/dl), se recomienda que la velocidad de perfusión no exceda a 2,5 mg por minuto",
  "classe": "Formato"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Risco de encefalopatia por hipocaliemia.",
  "proposto": "Cirrose/ascite: 20–80 mg/dia, com perda inicial de peso gradual (cerca de 0,5 kg/dia), como complemento dos antagonistas da aldosterona; risco de encefalopatia hepática por alterações eletrolíticas.",
  "rcm_secao": "4.2",
  "citacao": "ésta será la dosis que produzca una pérdida de peso corporal diaria de aproximadamente 0,5 kg",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "1–2 mg/kg/dose.",
  "proposto": "Oral: 2 mg/kg/dia, máximo 40 mg/dia. Parentérica: máximo 1 mg/kg/dia, até 20 mg/dia; em <15 anos a via IV só em situações de risco de vida. Prematuros: risco de nefrocalcinose/nefrolitíase (ecografia renal).",
  "rcm_secao": "4.2/4.4",
  "citacao": "Se recomienda la administración diaria de 2 mg/kg de peso corporal, hasta un máximo de 40 mg por día de furosemida por vía oral. / 1 mg/kg de peso corporal hasta una dosis diaria máxima de 20 mg",
  "classe": "Erro clínico"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Anúria, hipovolemia, hipocaliemia grave, pré-coma hepático.",
  "proposto": "Hipersensibilidade (incluindo alergia a sulfonamidas, com sensibilidade cruzada); hipovolemia ou desidratação; anúria/IR anúrica sem resposta à furosemida; hipocaliemia grave; hiponatremia grave; pré-coma e coma hepáticos; amamentação.",
  "rcm_secao": "4.3",
  "citacao": "En pacientes con hiponatremia grave. ... En mujeres en periodo de lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Ionograma e função renal. Administração IV lenta (≤4 mg/min).",
  "proposto": "Garantir a possibilidade de micção (obstrução parcial, hiperplasia da próstata). Ionograma, creatinina e função renal. Cuidado em hipotensão, estenose coronária/cerebrovascular significativa, diabetes, gota, síndrome hepatorrenal e hipoproteinemia. Administração IV lenta (≤4 mg/min; ≤2,5 mg/min na IR grave). Risperidona em idosos com demência: ↑ mortalidade.",
  "rcm_secao": "4.2/4.4",
  "citacao": "El tratamiento con este medicamento necesita de supervisión médica regular.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Evitar, salvo IC ou edema pulmonar.",
  "proposto": "Atravessa a placenta; não administrar na gravidez salvo razões médicas que o exijam (ex.: IC ou edema pulmonar), com monitorização do crescimento fetal.",
  "rcm_secao": "4.6",
  "citacao": "Furosemida no debe administrarse durante el embarazo a menos que existan razones médicas que lo requieran.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicada (passa para o leite e pode inibir a lactação).",
  "rcm_secao": "4.3/4.6",
  "citacao": "Furosemida pasa a la leche materna y puede inhibir la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "intx",
  "atual": "",
  "proposto": "Aminoglicosídeos e outros ototóxicos: potenciam a ototoxicidade (evitar; lesão irreversível). Cisplatino: ototoxicidade e nefrotoxicidade (usar furosemida em dose baixa). Sucralfato: separar ≥2 h. Lítio: ↑ litemia e toxicidade. Risperidona (idosos com demência): ↑ mortalidade.",
  "rcm_secao": "4.4/4.5",
  "citacao": "Furosemida puede potenciar la ototoxicidad de los aminoglucósidos y la de otros medicamentos ototóxicos.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "espironolactona",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "IC com FE reduzida, ascite, hiperaldosteronismo, HTA resistente.",
  "proposto": "Hipertensão arterial essencial; IC crónica NYHA III–IV (associada ao tratamento convencional); hiperaldosteronismo primário (diagnóstico/preparação pré-cirúrgica ou tratamento prolongado quando a cirurgia não está indicada); hiperaldosteronismo secundário, em particular edemas da cirrose, IC congestiva e síndrome nefrótico. Crianças: só sob supervisão de pediatra. HTA resistente (não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento de la insuficiencia cardiaca crónica clases III y IV de la NYHA, asociado a su tratamiento convencional.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "espironolactona",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "IC: 25 mg/dia (até 50 mg).\nAscite: 100–400 mg/dia.\nHTA resistente: 25–50 mg/dia.",
  "proposto": "HTA essencial: 50–100 mg/dia, subindo até 200 mg/dia em intervalos de 2 semanas. HTA resistente: 25–50 mg/dia (não consta do RCM; confirmar).\nIC NYHA III–IV: iniciar 25 mg/dia (K ≤5,0 mmol/L e creatinina ≤2,5 mg/dL); subir a 50 mg/dia se tolerado; se não tolerado, 25 mg em dias alternados; máximo 50 mg/dia.\nEdemas (hiperaldosteronismo secundário): 100 mg/dia (até 400 mg/dia); manutenção 25–200 mg/dia. Ascite da cirrose: 100 mg/dia se Na/K urinário >1; 200–400 mg/dia se <1. Síndrome nefrótico: 100–200 mg/dia.\nHiperaldosteronismo primário: pré-cirurgia 100–400 mg/dia; prova diagnóstica 400 mg/dia (4 dias ou 3–4 semanas).\nIdosos: 25 mg/dia, ou em dias alternados conforme a função renal e com K <5,0 mmol/L.",
  "rcm_secao": "4.2",
  "citacao": "La dosis para el tratamiento de la insuficiencia cardiaca congestiva no debe ser superior a 50 mg al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "espironolactona",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "Evitar se TFG <30 ou K >5,0 mmol/L.",
  "proposto": "Evitar se TFG <30 ou K >5,0 mmol/L. RCM consultado: IR ligeira 25 mg/dia; IR moderada 25 mg em dias alternados com K <5,0 mmol/L (4.2), mas contraindicada na IR moderada a grave, IR aguda e anúria (4.3): confirmar no RCM português.",
  "rcm_secao": "4.2/4.3",
  "citacao": "Espironolactona está contraindicada en adultos y pacientes pediátricos con insuficiencia renal de moderada a grave",
  "classe": "A confirmar"
 },
 {
  "id": "espironolactona",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "1–3 mg/kg/dia em tomas separadas, ajustada à resposta e tolerância; apenas sob supervisão de pediatra (dados limitados).",
  "rcm_secao": "4.2",
  "citacao": "La dosis diaria inicial es de 1-3 mg/Kg de peso, administrada en tomas separadas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "espironolactona",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Hipercaliemia, insuficiência renal grave, anúria, doença de Addison.",
  "proposto": "Hipersensibilidade; insuficiência renal aguda, função renal notoriamente alterada ou anúria; insuficiência renal moderada a grave (ver nota em IR); hipercaliemia; doença de Addison; uso concomitante de eplerenona.",
  "rcm_secao": "4.3",
  "citacao": "Uso concomitante de eplerenona",
  "classe": "Erro clínico"
 },
 {
  "id": "espironolactona",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "Potássio e creatinina à 1.ª semana, ao 1.º mês e depois periodicamente.",
  "proposto": "Potássio e creatinina à 1.ª semana, ao 1.º mês e depois periodicamente (não consta do RCM; confirmar). Hipercaliemia grave com poupadores de K, IECA, ARA, heparinas, suplementos de K, substitutos do sal; AINE e betabloqueantes também facilitam. Doença hepática grave: pode precipitar coma hepático; diabéticos; acidose metabólica hiperclorémica; vigiar Na e K.",
  "rcm_secao": "4.4",
  "citacao": "El uso concomitante de espironolactona con otros diuréticos ahorradores de potasio, inhibidores de la enzima convertidora de la angiotensina (ECA), antagonistas de la angiotensina II ... pueden conducir a una hiperpotasemia severa.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "espironolactona",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Dados limitados; toxicidade reprodutiva em animais (efeito antiandrogénico); os diuréticos podem reduzir a perfusão placentar. Não utilizar salvo se o benefício potencial justificar o risco.",
  "rcm_secao": "4.6",
  "citacao": "No debe utilizarse espironolactona durante el embarazo, a no ser que el beneficio potencial justifique el riesgo potencial.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "espironolactona",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "A canrenona excreta-se no leite; não utilizar durante a amamentação (decidir interromper a amamentação ou o tratamento).",
  "rcm_secao": "4.6",
  "citacao": "No debe utilizarse espironolactona durante la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atorvastatina",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Hipercolesterolemia; prevenção cardiovascular.",
  "proposto": "Hipercolesterolemia primária (incluindo HF heterozigótica) ou hiperlipidemia mista em adultos, adolescentes e crianças a partir dos 10 anos, como complemento da dieta; HF homozigótica em adultos (com outros hipolipemiantes); prevenção de eventos cardiovasculares em adultos de alto risco.",
  "rcm_secao": "4.1",
  "citacao": "adultos, adolescentes y niños a partir de 10 años con hipercolesterolemia primaria",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atorvastatina",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "10–80 mg/dia.",
  "proposto": "Iniciar 10 mg 1×/dia; ajustar a intervalos ≥4 semanas; máximo 80 mg/dia. HF heterozigótica: 10 mg, titular a cada 4 semanas até 40 mg e depois até 80 mg (ou 40 mg com sequestrante de ácidos biliares). HF homozigótica: 10–80 mg/dia. Com elbasvir/grazoprevir ou letermovir: máximo 20 mg/dia.",
  "rcm_secao": "4.2",
  "citacao": "La dosis inicial habitual es de 10 mg una vez al día. El ajuste de la dosis se debe hacer a intervalos de 4 o más semanas. La dosis máxima es de 80 mg una vez al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atorvastatina",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "HF heterozigótica a partir dos 10 anos: 10 mg/dia.",
  "proposto": "A partir dos 10 anos com HF heterozigótica: iniciar 10 mg/dia, ajustar a intervalos ≥4 semanas até 80 mg/dia, por médicos com experiência em hiperlipidemia pediátrica; <10 anos: não indicada.",
  "rcm_secao": "4.2",
  "citacao": "Atorvastatina no está indicada en el tratamiento de pacientes de menos de 10 años.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atorvastatina",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Doença hepática ativa; gravidez e aleitamento.",
  "proposto": "Hipersensibilidade; doença hepática ativa ou elevação persistente injustificada das transaminases >3× o LSN; gravidez, amamentação e mulheres em idade fértil sem contraceção adequada; tratamento com glecaprevir/pibrentasvir.",
  "rcm_secao": "4.3",
  "citacao": "durante el embarazo, la lactancia y en mujeres en edad fértil que no empleen medidas anticonceptivas adecuadas ... glecaprevir/pibrentasvir",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atorvastatina",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "CK se mialgias.",
  "proposto": "Função hepática antes do início e periodicamente; reduzir a dose ou suspender se transaminases persistentemente >3× LSN; precaução com álcool ou antecedentes hepáticos. CK se mialgias (não consta desta secção; confirmar). AVC hemorrágico prévio ou enfarte lacunar: benefício-risco incerto com 80 mg.",
  "rcm_secao": "4.4",
  "citacao": "En caso de un aumento persistente de las transaminasas 3 veces el valor máximo de normalidad, se recomienda una reducción de la dosis o la retirada",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atorvastatina",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Contraindicada.",
  "proposto": "Contraindicada (suspender se gravidez); mulheres em idade fértil devem usar contraceção adequada.",
  "rcm_secao": "4.3/4.6",
  "citacao": "Zarator está contraindicado durante el embarazo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atorvastatina",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicada (desconhece-se a excreção no leite; risco de reações adversas graves no lactente).",
  "rcm_secao": "4.3/4.6",
  "citacao": "las mujeres que reciban Zarator no deben amamantar a sus hijos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "atorvastatina",
  "ficheiro": "index.html",
  "campo": "intx",
  "atual": "",
  "proposto": "Inibidores potentes do CYP3A4 (ciclosporina, telitromicina, claritromicina, cetoconazol, itraconazol, voriconazol, posaconazol, alguns inibidores da protease): evitar ou usar a dose mínima. Gemfibrozilo/fibratos: dose mais baixa possível e vigilância. Ezetimiba e ácido fusídico sistémico: ↑ risco de miopatia. Elbasvir/grazoprevir, letermovir: máximo 20 mg/dia (letermovir com ciclosporina: não recomendado). Glecaprevir/pibrentasvir: contraindicado. Colestipol ↓ níveis.",
  "rcm_secao": "4.5",
  "citacao": "Debe evitarse en lo posible, la administración concomitante de inhibidores potentes de la CYP3A4",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "Hipercolesterolemia; prevenção cardiovascular.",
  "proposto": "Hipercolesterolemia primária (tipo IIa, incluindo HF heterozigótica) ou dislipidemia mista (tipo IIb) em adultos, adolescentes e crianças ≥6 anos, como complemento da dieta; HF homozigótica ≥6 anos (com outros hipolipemiantes); prevenção de eventos cardiovasculares major em doentes de alto risco.",
  "rcm_secao": "4.1",
  "citacao": "Adultos, adolescentes y niños de edad igual o mayor de 6 años con hipercolesterolemia primaria",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "5–20 mg/dia; 40 mg apenas em casos selecionados.\nDoentes asiáticos: iniciar com 5 mg.",
  "proposto": "Iniciar 5 ou 10 mg 1×/dia; aumentar após 4 semanas se necessário; 40 mg reservada a casos selecionados sob supervisão de especialista (contraindicada com fatores de predisposição à miopatia, origem asiática, IR moderada ou fibratos; confirmar critérios no RCM, 4.2). Prevenção CV: 20 mg/dia (dose do estudo). Iniciar com 5 mg em >70 anos, origem asiática, IR moderada e fatores de predisposição à miopatia.",
  "rcm_secao": "4.2",
  "citacao": "En pacientes mayores de 70 años, se recomienda una dosis de inicio de 5 mg ... En pacientes de origen asiático, la dosis de inicio recomendada es de 5 mg. La dosis de 40 mg está contraindicada",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "ClCr 30–60: iniciar 5 mg, sem 40 mg; <30: contraindicada.",
  "proposto": "ClCr ≥60: sem ajuste; 30–59: iniciar com 5 mg, 40 mg contraindicada; <30: contraindicada a qualquer dose.",
  "rcm_secao": "4.2/4.3",
  "citacao": "En pacientes con insuficiencia renal moderada (aclaramiento de creatinina <60 ml/min) la dosis de inicio recomendada es de 5 mg. ... En pacientes con insuficiencia renal grave el uso de Crestor está contraindicado a cualquier dosis",
  "classe": "Formato"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "ih",
  "atual": "Contraindicada na doença hepática ativa.",
  "proposto": "Contraindicada na doença hepática ativa (incluindo transaminases >3× LSN); exposição aumentada com Child-Pugh 8–9; sem experiência com Child-Pugh >9.",
  "rcm_secao": "4.2/4.3",
  "citacao": "sí se ha observado un aumento de la exposición sistémica en pacientes con puntuación de 8 y 9 en la escala de Child-Pugh",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "HF a partir dos 6 anos.",
  "proposto": "Uso por especialistas. HF heterozigótica: iniciar 5 mg/dia; 6–9 anos 5–10 mg/dia; 10–17 anos 5–20 mg/dia. HF homozigótica 6–17 anos: máximo 20 mg/dia (início 5–10 mg). <6 anos: não recomendado.",
  "rcm_secao": "4.2",
  "citacao": "En niños de 6 a 9 años de edad ... 5-10 mg ... En niños de 10 a 17 años ... 5-20 mg",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "ClCr <30, doença hepática ativa, ciclosporina, gravidez.",
  "proposto": "Hipersensibilidade; doença hepática ativa (incluindo elevação persistente das transaminases >3× LSN); IR grave (ClCr <30 mL/min); miopatia; ciclosporina; sofosbuvir/velpatasvir/voxilaprevir; gravidez, amamentação e mulheres em idade fértil sem contraceção adequada. Dose de 40 mg contraindicada com IR moderada (ClCr <60), hipotiroidismo, antecedentes de miopatia/toxicidade muscular, alcoolismo, origem asiática ou fibratos.",
  "rcm_secao": "4.3",
  "citacao": "en pacientes con miopatía. ... sofosbuvir/velpatasvir/voxilaprevir ... La dosis de 40 mg está contraindicada en pacientes con factores de predisposición",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "prec",
  "atual": "",
  "proposto": "Proteinuria e eventos renais mais frequentes com 40 mg (avaliar a função renal). Efeitos musculares (mialgia, miopatia, raramente rabdomiólise) com todas as doses, sobretudo >20 mg e com 40 mg. Não medir CK após exercício intenso. Cuidado com ezetimiba e fibratos.",
  "rcm_secao": "4.4",
  "citacao": "La frecuencia de notificaciones de rabdomiólisis asociada a Crestor durante el uso post-comercialización es mayor con la dosis de 40 mg.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Contraindicada.",
  "proposto": "Contraindicada; suspender de imediato se ocorrer gravidez; contraceção adequada em mulheres em idade fértil.",
  "rcm_secao": "4.6",
  "citacao": "Crestor está contraindicado durante el embarazo y la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicada (rosuvastatina presente no leite humano).",
  "rcm_secao": "4.6",
  "citacao": "Crestor está contraindicado durante la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amiodarona",
  "ficheiro": "index.html",
  "campo": "ind",
  "atual": "FA e flutter (controlo de ritmo), taquiarritmias ventriculares, PCR com ritmo desfibrilhável.",
  "proposto": "Arritmias graves quando não respondem a outros antiarrítmicos ou estes não são tolerados: taquiarritmias associadas ao síndrome de Wolff-Parkinson-White; prevenção da recidiva de fibrilhação/flutter auricular; taquicardias paroxísticas (supraventricular, nodal e ventricular) e fibrilhação ventricular. Via oral para tratamento prolongado e estabilização inicial; via IV quando é necessária resposta rápida, com monitorização cardíaca. PCR com FV resistente à desfibrilhação.",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento de las arritmias graves citadas a continuación, cuando no respondan a otros antiarrítmicos o cuando los fármacos alternativos no se toleren",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amiodarona",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "Oral: 200 mg 8/8 h na 1.ª semana, 200 mg 12/12 h na 2.ª, depois 100–200 mg/dia.\nIV: 5 mg/kg (≈300 mg) em 20 min–2 h, depois 900–1200 mg/24 h.\nPCR: 300 mg IV após o 3.º choque; 150 mg após o 5.º.",
  "proposto": "Oral: ataque 600 mg/dia (200 mg 8/8 h) durante 8–10 dias (em casos selecionados 800–1000 mg/dia); manutenção 100–400 mg/dia, à menor dose eficaz (pode ser em dias alternados ou com 2 dias de pausa por semana). Esquema da ficha com 400 mg/dia na 2.ª semana não consta do RCM; confirmar.\nIV: ataque 5 mg/kg em 250 mL de glicose a 5% (exclusivamente) em 20 min–2 h, repetível 2–3 vezes em 24 h; manutenção 10–20 mg/kg/24 h (habitualmente 600–800 mg/24 h; limite 1200 mg/24 h) em glicose a 5%, com início do relé oral no 1.º dia; por via central se prolongada. Injeção IV: 5 mg/kg em ≥3 min.\nPCR com FV resistente à desfibrilhação: 300 mg (ou 5 mg/kg) em 20 mL de glicose a 5%, em bólus rápido; 150 mg (ou 2,5 mg/kg) adicionais se a FV persistir (relação com o número de choques: não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "Tratamiento inicial de estabilización: comenzar con 3 comprimidos (600 mg)/día durante 8-10 días. / de 10 a 20 mg/kg de peso / 24 horas (generalmente de 600 a 800 mg/24 horas, límite 1.200 mg/24 horas)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amiodarona",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "Segurança e eficácia não estabelecidas. IV: precaução em recém-nascidos e crianças <3 anos (álcool benzílico).",
  "rcm_secao": "4.2",
  "citacao": "No se ha establecido la seguridad y eficacia de amiodarona en niños.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amiodarona",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "Bradicardia sinusal ou BAV sem pacemaker, disfunção tiroideia, gravidez.",
  "proposto": "Hipersensibilidade ao iodo ou à amiodarona; bradicardia sinusal, bloqueio sinoauricular, doença do nó sinusal e perturbação grave da condução AV sem pacemaker; disfunção tiroideia; associação com fármacos que induzem torsade de pointes; gravidez (salvo circunstâncias excecionais); amamentação. IV: ainda hipotensão grave, colapso circulatório, insuficiência respiratória grave, miocardiopatia ou IC, e perturbações da condução bi/trifasciculares sem pacemaker (exceto na reanimação por FV resistente).",
  "rcm_secao": "4.3",
  "citacao": "Asociación con fármacos que puedan inducir torsade de pointes ... Lactancia ... La administración IV está contraindicada en caso de hipotensión, insuficiencia respiratoria grave, miocardiopatía o insuficiencia cardiaca",
  "classe": "Erro clínico"
 },
 {
  "id": "amiodarona",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Contraindicada.",
  "proposto": "Contraindicada (efeito na tiroide fetal), salvo circunstâncias excecionais em que o benefício supere o risco.",
  "rcm_secao": "4.3/4.6",
  "citacao": "la administración de amiodarona durante el embarazo está contraindicada, salvo si los beneficios superan los riesgos",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amiodarona",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Contraindicada (passa para o leite em quantidade significativa; contém iodo).",
  "rcm_secao": "4.6",
  "citacao": "su administración está contraindicada durante la lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "amiodarona",
  "ficheiro": "index.html",
  "campo": "intx",
  "atual": "",
  "proposto": "Contraindicado com fármacos que induzem torsade de pointes: antiarrítmicos Ia (quinidina, disopiramida), sotalol, bepridil, alguns neurolépticos (clorpromazina, haloperidol, amisulprida, sulpirida, pimozida), cisaprida, eritromicina IV, pentamidina parentérica. Sofosbuvir: bradicardia sintomática grave. Betabloqueantes, verapamilo e diltiazem: bradicardia e perturbações da condução. Laxantes estimulantes: não recomendados; diuréticos hipocaliemiantes, corticoides e anfotericina B IV: corrigir a hipocaliemia. Digitálicos: bradicardia e perturbação da condução. Inibe CYP1A2, 2C9, 2D6, 3A4 e gp-P; interações persistem meses após suspender.",
  "rcm_secao": "4.5",
  "citacao": "La administración concomitante de amiodarona con pautas posológicas que contengan sofosbuvir puede dar lugar a bradicardia sintomática grave.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "digoxina",
  "ficheiro": "index.html",
  "campo": "pos",
  "atual": "Manutenção: 0,125–0,25 mg/dia.\nCarga IV: 0,25–0,5 mg, até 0,75–1 mg/24 h em doses fracionadas.\nIdosos: 0,0625–0,125 mg/dia.",
  "proposto": "Manutenção oral: a maioria dos doentes 0,125–0,75 mg/dia (0,0625 mg/dia ou menos se sensíveis; idosos 0,0625–0,125 mg/dia), com base na função renal (perda diária das reservas ≈ 14 + ClCr/5 %).\nCarga oral rápida: 0,75–1,5 mg em dose única (em doses fracionadas de 6/6 h se menos urgente ou maior risco de toxicidade); lenta: 0,25–0,75 mg/dia durante 1 semana.\nCarga IV de emergência (sem digitálico nas 2 semanas anteriores): 0,5–1 mg em doses fracionadas (metade na 1.ª dose, restantes a cada 4–8 h), cada dose em perfusão de 10–20 min. Na passagem de oral para IV reduzir a dose em, pelo menos, 33%.",
  "rcm_secao": "4.2",
  "citacao": "La dosis de carga de digoxina 0,25 mg/ml solución inyectable por vía parenteral es de 500 a 1000 microgramos (0,5 a 1,0 mg)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "digoxina",
  "ficheiro": "index.html",
  "campo": "ir",
  "atual": "Reduzir dose e vigiar digoxinemia.",
  "proposto": "Dose de manutenção proporcional à função renal (perda diária das reservas ≈ 14 + ClCr/5 %); reduzir a dose e vigiar a digoxinemia. O RCM não define escalões de ClCr.",
  "rcm_secao": "4.2",
  "citacao": "Pérdida diaria (porcentaje) = 14 + aclaramiento de creatinina (Ccr) / 5",
  "classe": "Formato"
 },
 {
  "id": "digoxina",
  "ficheiro": "index.html",
  "campo": "ped",
  "atual": "",
  "proposto": "Recém-nascidos e <10 anos (sem digitálico nas 2 semanas anteriores): carga em doses fracionadas, µg/kg/24 h (oral/IV): pré-termo <1,5 kg 25/20; 1,5–2,5 kg 30/30; termo até 2 anos 45/35; 2–5 anos 35/35; 5–10 anos 25/25. Manutenção: 25% da carga de 24 h (pré-termo 20%). >10 anos: doses de adulto proporcionais ao peso.",
  "rcm_secao": "4.2",
  "citacao": "Recién nacidos pretérmino < 1,5 kg 25 microgramos /kg durante 24 horas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "digoxina",
  "ficheiro": "index.html",
  "campo": "ci",
  "atual": "BAV de 2.º/3.º grau sem pacemaker, WPW com FA, cardiomiopatia hipertrófica obstrutiva.",
  "proposto": "Bloqueio cardíaco intermitente ou BAV de 2.º grau (sobretudo com antecedentes de Stokes-Adams); arritmias por intoxicação digitálica; arritmias supraventriculares com via acessória (WPW) salvo avaliação eletrofisiológica; taquicardia ou fibrilhação ventricular; miocardiopatia hipertrófica obstrutiva (salvo FA com IC); hipersensibilidade à digoxina ou a outros digitálicos. BAV de 3.º grau sem pacemaker (da ficha; não consta do 4.3 do RCM consultado; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "Arritmias originadas por intoxicación con glucósidos cardíacos. ... Taquicardia ventricular o en fibrilación ventricular.",
  "classe": "Erro clínico"
 },
 {
  "id": "digoxina",
  "ficheiro": "index.html",
  "campo": "gr",
  "atual": "Pode ser usada.",
  "proposto": "Usar apenas se o benefício clínico superar o risco para o feto; a dose pode ser menos previsível (por vezes são necessárias doses maiores); sem efeitos adversos significativos no feto com níveis maternos normais.",
  "rcm_secao": "4.6",
  "citacao": "su uso sólo debe considerarse cuando el beneficio clínico esperado del tratamiento para la madre supera cualquier posible riesgo para el feto",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "digoxina",
  "ficheiro": "index.html",
  "campo": "al",
  "atual": "",
  "proposto": "Excreta-se no leite em quantidades mínimas.",
  "rcm_secao": "4.6",
  "citacao": "Aunque la digoxina se excreta en la leche materna, las cantidades son mínimas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "digoxina",
  "ficheiro": "index.html",
  "campo": "intx",
  "atual": "",
  "proposto": "Aumentam a digoxinemia: amiodarona, flecainida, propafenona, quinidina, verapamilo, felodipina, espironolactona, eritromicina, tetraciclina, gentamicina, itraconazol, quinina, trimetoprim, alprazolam, indometacina. Reduzem-na: antiácidos, caulino-pectina, neomicina, rifampicina, colestiramina, metoclopramida, sulfassalazina, fenitoína. Fármacos que causam hipocaliemia (diuréticos, corticoides, sais de lítio, carbenoxolona) aumentam a sensibilidade. Nifedipina e diltiazem: variável.",
  "rcm_secao": "4.5",
  "citacao": "Los niveles séricos de digoxina se pueden INCREMENTAR por la administración concomitante de: amiodarona, flecainida, prazosin, propafenona, quinidina, espironolactona",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metildigoxina",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Insuficiência cardíaca com fibrilhação auricular; controlo da frequência ventricular na fibrilhação auricular.",
  "proposto": "Insuficiência cardíaca congestiva; alterações do ritmo cardíaco: fibrilhação auricular, flutter auricular e taquicardia paroxística supraventricular.",
  "rcm_secao": "4.1",
  "citacao": "Insuficiencia cardiaca congestiva. Alteraciones del ritmo cardiaco: fibrilación auricular, aleteo auricular, taquicardia paroxística supraventicular.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metildigoxina",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Manutenção: 0,05–0,2 mg/dia (habitualmente 0,1 mg 1–2×/dia), ajustada pela frequência e pelo nível sérico.",
  "proposto": "Manutenção: a maioria dos doentes 0,2–0,3 mg/dia; em casos isolados 0,1 mg/dia; necessidades elevadas até 0,4 mg/dia. Início semirrápido: necessidade pequena 0,2 mg 2×/dia durante 3 dias e depois 0,1 mg 2×/dia; necessidade elevada 0,1 mg 3×/dia durante 5 dias. Individualizar, monitorizando a concentração plasmática; sem digitálico nas 2 semanas anteriores.",
  "rcm_secao": "4.2",
  "citacao": "la mayoría de los pacientes necesitan de 2 a 3 comprimidos al día (esto es, entre 0,2 y 0,3 mg de β-metildigoxina al día)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metildigoxina",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "Reduzir dose e vigiar níveis. ClCr 30–49: reduzir dose cerca de 25–50%; <30: reduzir 50% ou mais e vigiar níveis.",
  "proposto": "ClCr >70: dose habitual completa; 45–70: ½ da dose habitual; 30–44: ⅓ da dose habitual; <30: ¼ da dose habitual.",
  "rcm_secao": "4.2",
  "citacao": "> 70 ml/min Dosis habitual completa; > 45 ml/min ½ de la dosis habitual; > 30 ml/min 1/3 de la dosis habitual; < 30 ml/min ¼ de la dosis habitual",
  "classe": "Erro clínico"
 },
 {
  "id": "metildigoxina",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Uso pouco frequente; preferir digoxina com dose por peso.",
  "proposto": "Sem recomendação posológica específica no RCM; preferir digoxina com dose por peso (da ficha).",
  "rcm_secao": "4.2",
  "citacao": "No existe una recomendación de uso específica para este medicamento en la población pediátrica.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metildigoxina",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Bloqueio AV de 2.º/3.º grau sem pacemaker; síndrome de Wolff-Parkinson-White com FA; taquicardia ou fibrilhação ventricular; miocardiopatia hipertrófica obstrutiva.",
  "proposto": "Hipersensibilidade; síndrome do seio carotídeo e aneurisma da aorta torácica; miocardiopatia hipertrófica obstrutiva; síndrome de Wolff-Parkinson-White ou outra via acessória; taquicardia ou fibrilhação ventricular. BAV de 2.º/3.º grau sem pacemaker (da ficha; não consta do 4.3 do RCM consultado; confirmar).",
  "rcm_secao": "4.3",
  "citacao": "Síndrome del seno carotideo y aneurisma de la aorta torácica.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metildigoxina",
  "ficheiro": "edicao/g03.json",
  "campo": "intx",
  "atual": "Os mesmos da digoxina: amiodarona, verapamilo, diltiazem, claritromicina e propafenona aumentam a concentração; diuréticos hipocaliemiantes aumentam a toxicidade.",
  "proposto": "Aumentam os níveis: verapamilo, diltiazem, captopril, quinidina, amiodarona, procainamida, propafenona. Cálcio (sobretudo IV): potencia a toxicidade. Diuréticos, laxantes, penicilinas, anfotericina B, glucocorticoides, ACTH e salicilatos: hipocaliemia/hipomagnesemia e toxicidade. Reserpina e betabloqueantes: bradicardia. Tetraciclinas e eritromicina: alteram a biodisponibilidade.",
  "rcm_secao": "4.5",
  "citacao": "Antagonistas del calcio (verapamilo, diltiazem) Captopril Quinidina, amiodarona Procainamida Propafenona | Aumento de la concentración sérica de glucósidos.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metildigoxina",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Pode ser usada se necessária, com vigilância de níveis.",
  "proposto": "Usar apenas se o benefício esperado para a mãe superar o risco para o feto.",
  "rcm_secao": "4.6",
  "citacao": "Debe utilizarse durante el embarazo sólo si el beneficio esperado para la madre supera el posible riesgo para el feto.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "metildigoxina",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Elimina-se no leite; usar apenas se estritamente necessário, sob controlo médico, vigiando a frequência cardíaca do lactente.",
  "rcm_secao": "4.6",
  "citacao": "La metildigoxina se elimina con la leche materna.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "flecainida",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Fibrilhação auricular paroxística em doentes sem cardiopatia estrutural (controlo de ritmo e cardioversão farmacológica, incluindo estratégia \"pill in the pocket\"); taquicardias supraventriculares; arritmias ventriculares graves selecionadas.",
  "proposto": "Em doentes sem cardiopatia de base: prevenção de TSV paroxística, taquicardia por reentrada AV nodal, síndrome de WPW e FA/flutter paroxísticos sintomáticos; tratamento (reversão a ritmo sinusal) de FA/flutter paroxístico sintomático, incluindo \"pill in the pocket\", e de FA com via acessória. Arritmias ventriculares documentadas com risco de vida (extrassistolia/TV não sustentada sintomáticas resistentes a outra terapêutica; TV sustentada sintomática), com início em meio hospitalar.",
  "rcm_secao": "4.1",
  "citacao": "Reversión a ritmo sinusal de la Fibrilación/Flutter supraventriculares paroxísticos sintomáticos ... El tratamiento de la arritmia ventricular con Apocard debe iniciarse en un hospital.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "flecainida",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "FA paroxística (manutenção): 50–150 mg 2×/dia (máx. 300 mg/dia); LP 100–200 mg 1×/dia.\nCardioversão oral (\"pill in the pocket\"): 200 mg (<70 kg) ou 300 mg (≥70 kg) dose única.\nIV: 2 mg/kg em 10–30 min (máx. 150 mg), com monitorização.",
  "proposto": "Arritmias supraventriculares: iniciar 50 mg 12/12 h; aumentar 50 mg 12/12 h a cada 3–5 dias até máximo 300 mg/dia.\nArritmias ventriculares: iniciar 100 mg 12/12 h; aumentar 50 mg 12/12 h a cada 3–5 dias até máximo 400 mg/dia.\nReversão de FA paroxística/recente: 300 mg oral em dose única, doente deitado (esquema por peso 200/300 mg e formulação LP 100–200 mg 1×/dia: não constam do RCM consultado; confirmar).\nIV: bólus 2 mg/kg em ≥10 min (máx. 150 mg; mais lento, <30 min, se TV persistente ou IC), com ECG contínuo; perfusão: 2 mg/kg em 30 min, depois 1,5 mg/kg/h na 1.ª hora e 0,1–0,25 mg/kg/h; máximo 600 mg nas primeiras 24 h.\nIdosos, IC prévia ou ClCr ≤35: dose inicial máxima 50 mg 12/12 h.",
  "rcm_secao": "4.2",
  "citacao": "La dosis de inicio recomendada es de 100 mg cada 12 horas. ... hasta alcanzar la dosis máxima de 400 mg al día.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "flecainida",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr <35: dose inicial máx. 100 mg/dia e ajustar por níveis/ECG.",
  "proposto": "ClCr ≤35: dose inicial máxima 100 mg/dia (50 mg 12/12 h); IV: reduzir a dose a metade; monitorizar os níveis plasmáticos.",
  "rcm_secao": "4.2",
  "citacao": "En pacientes con insuficiencia renal (aclaramiento de creatinina inferior a 35 ml/min) la dosis máxima inicial no será superior a 100 mg día",
  "classe": "Formato"
 },
 {
  "id": "flecainida",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Cardiopatia estrutural (enfarte prévio, disfunção ventricular, hipertrofia significativa); insuficiência cardíaca; choque cardiogénico; bloqueio AV de 2.º/3.º grau ou bloqueio de ramo sem pacemaker; doença do nó sinusal.",
  "proposto": "Hipersensibilidade; insuficiência cardíaca; antecedentes de EAM com ectopia ventricular assintomática ou TV não sustentada assintomática; choque cardiogénico; FA de longa duração sem tentativa de reversão; valvulopatia hemodinamicamente significativa; síndrome de Brugada; disfunção do nó sinusal, defeitos da condução AV, BAV de 2.º grau ou superior, bloqueio de ramo ou distal, salvo com pacemaker.",
  "rcm_secao": "4.3",
  "citacao": "Síndrome de Brugada conocido. ... pacientes con cardiopatía valvular hemodinámicamente significativa.",
  "classe": "Erro clínico"
 },
 {
  "id": "flecainida",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Dados limitados; usar só se benefício justificar. Passa para o leite.",
  "proposto": "Atravessa a placenta; dados limitados; usar apenas se o benefício superar o risco.",
  "rcm_secao": "4.6",
  "citacao": "Flecainida solo deberá utilizarse durante el embarazo si los beneficios son superiores a los riesgos.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "flecainida",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excreta-se no leite (concentrações no lactente 5–10× inferiores às terapêuticas); usar apenas se o benefício superar o risco.",
  "rcm_secao": "4.6",
  "citacao": "Flecainida se excreta con la leche materna.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "flecainida",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Uso especializado (cardiologia pediátrica), dose por superfície corporal.",
  "proposto": "Dados limitados em crianças; uso sob supervisão de cardiologista com experiência em arritmias pediátricas (a dose por superfície corporal não consta do RCM consultado; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "el uso de Apocard debería de estar supervisado por un cardiólogo habituado al manejo de arritmias en la población pediátrica",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propafenona",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "150 mg 3×/dia; aumentar após 3–4 dias até 300 mg 2–3×/dia (máx. 900 mg/dia).\nCardioversão oral (\"pill in the pocket\"): 450 mg (<70 kg) ou 600 mg (≥70 kg) dose única.",
  "proposto": "Ajuste e manutenção: 450–600 mg/dia em 2–3 tomas (doente de ~70 kg); ocasionalmente até 900 mg/dia (dose superior só em casos excecionais e sob controlo cardiológico). Iniciar com 150 mg 2×/dia, com aumentos só após 3–4 dias; peso mais baixo: reduzir a dose. Dano miocárdico grave, idosos ou FEVE <35%: iniciar 150 mg 1×/dia, com aumentos só após 5–8 dias. Reduzir ou suspender se alargamento do QRS, prolongamento do QTc ou BAV de 2.º/3.º grau. Reversão oral \"pill in the pocket\" 450 mg (<70 kg) / 600 mg (≥70 kg): não consta do RCM; confirmar.",
  "rcm_secao": "4.2",
  "citacao": "se recomienda una dosis diaria total de 450 a 600 mg dividida en dos o tres dosis diarias ... Ocasionalmente puede ser necesario elevar la dosis diaria a 900 mg",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propafenona",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "Usar com precaução; titular lentamente.",
  "proposto": "Possível acumulação com doses padrão; ajustar a dose com monitorização do ECG e dos níveis plasmáticos.",
  "rcm_secao": "4.2",
  "citacao": "En pacientes con insuficiencia hepática o renal, puede haber acumulación del fármaco tras la administración de dosis terapéuticas estándar.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propafenona",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Reduzir dose (cerca de 20–30% da habitual) e vigiar ECG.",
  "proposto": "Possível acumulação com doses padrão; ajustar a dose com monitorização do ECG e dos níveis plasmáticos (redução de 20–30% da ficha não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "a los pacientes en estas condiciones se les puede ajustar la dosis de hidrocloruro de propafenona con monitorización del ECG y de los niveles plasmáticos",
  "classe": "A confirmar"
 },
 {
  "id": "propafenona",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Dose diária média de 10–20 mg/kg em 3–4 tomas no ajuste e na manutenção; aumentos só após 3–4 dias; controlo cardiológico com ECG e PA.",
  "rcm_secao": "4.2",
  "citacao": "una dosis diaria media de 10 a 20 mg de hidrocloruro de propafenona por kilo de peso corporal, administrada en 3 a 4 dosis",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propafenona",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Cardiopatia estrutural significativa, insuficiência cardíaca não controlada, choque cardiogénico; bradicardia grave, doença do nó sinusal, bloqueio AV sem pacemaker; síndrome de Brugada; DPOC grave ou asma; alterações eletrolíticas não corrigidas.",
  "proposto": "Hipersensibilidade; síndrome de Brugada; EAM nos últimos 3 meses; cardiopatia estrutural significativa (IC não controlada com FEVE <35%, choque cardiogénico salvo se por arritmia, bradicardia sintomática grave, hipotensão grave); disfunção do nó sinusal, defeitos da condução AV, BAV de 2.º grau ou superior, bloqueio de ramo ou distal sem pacemaker; alterações eletrolíticas manifestas; doença pulmonar obstrutiva grave; miastenia gravis; tratamento com ritonavir.",
  "rcm_secao": "4.3",
  "citacao": "Incidente de infarto de miocardio dentro de los últimos 3 meses. ... Miastenia gravis. Tratamiento concomitante con ritonavir.",
  "classe": "Erro clínico"
 },
 {
  "id": "propafenona",
  "ficheiro": "edicao/g03.json",
  "campo": "intx",
  "atual": "Inibidores do CYP2D6 e CYP3A4 aumentam níveis. Aumenta níveis de digoxina, varfarina e metoprolol/propranolol.",
  "proposto": "Anestésicos locais e fármacos que reduzem a FC/contratilidade (betabloqueantes, tricíclicos): ↑ reações adversas. Aumenta os níveis de propranolol, metoprolol, desipramina, ciclosporina, teofilina, digoxina e substratos do CYP2D6 (ex.: venlafaxina). Inibidores do CYP2D6, CYP1A2 e CYP3A4 (cetoconazol, cimetidina, quinidina, eritromicina) e toranja aumentam os níveis de propafenona. Amiodarona: alterações da condução e repolarização. Ritonavir: contraindicado.",
  "rcm_secao": "4.5",
  "citacao": "Durante el tratamiento con propafenona se han notificado aumentos en los niveles plasmáticos y/o sanguíneos de propranolol, metoprolol, desipramina, ciclosporina, teofilina y digoxina.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propafenona",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Usar apenas se claramente necessária.",
  "proposto": "Usar apenas se o benefício esperado justificar o risco potencial para o feto; atravessa a placenta.",
  "rcm_secao": "4.6",
  "citacao": "debe utilizarse durante el embarazo sólo si el beneficio esperado justifica el riesgo potencial para el feto",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "propafenona",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Dados limitados sugerem excreção no leite; usar com precaução.",
  "rcm_secao": "4.6",
  "citacao": "La propafenona debe utilizarse con precaución en madres en periodo de lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sotalol",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Iniciar 80 mg 2×/dia; aumentar a cada 2–3 dias até 120–160 mg 2×/dia (máx. 320 mg/dia em geral).",
  "proposto": "Iniciar 80 mg/dia (dose única ou 2 tomas), em centro com monitorização do ritmo e com ECG (QTc), função renal e eletrólitos; aumentar a intervalos de 2–3 dias; resposta habitual com 160–320 mg/dia em 2 tomas de 12/12 h. Arritmias ventriculares refratárias com risco de vida: 480–640 mg/dia, só se o benefício superar o risco de proarritmia. Não suspender bruscamente (reduzir ao longo de 1–2 semanas).",
  "rcm_secao": "4.2",
  "citacao": "En la mayoría de los pacientes se obtiene una respuesta con una dosis diaria de 160 a 320 mg/día, administrada en 2 dosis divididas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sotalol",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr 30–59: cada 24 h; 10–29: cada 36–48 h; <10: evitar ou individualizar.",
  "proposto": "ClCr >60: dose habitual; 30–60: ½ da dose; 10–29: ¼ da dose; <10: evitar (contraindicado). RCM consultado define redução por fração da dose e não por intervalo (ficha: intervalos de 24 h e 36–48 h): confirmar no RCM português.",
  "rcm_secao": "4.2",
  "citacao": "30-60 1/2 Dosis recomendada de Sotapor; 10-30 1/4 Dosis recomendada de Sotapor; < 10 Evitar",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sotalol",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Asma ou broncospasmo; bradicardia sinusal, doença do nó sinusal, bloqueio AV de 2.º/3.º grau sem pacemaker; QT longo congénito ou adquirido; insuficiência cardíaca descompensada; choque; ClCr <30 (para a indicação de FA, segundo o RCM); hipocaliemia.",
  "proposto": "Doença do nó sinusal (incl. bloqueio sinoauricular) e BAV de 2.º/3.º grau sem pacemaker; síndromes de QT longo congénito ou adquirido; torsade de pointes; bradicardia sinusal sintomática; IC congestiva não controlada; choque cardiogénico; anestesia com depressão miocárdica; feocromocitoma não tratado; hipotensão (exceto por arritmia); Raynaud e perturbações circulatórias periféricas graves; antecedentes de DPOC ou asma brônquica; acidose metabólica; angina de Prinzmetal; ClCr <10 mL/min; hipersensibilidade; associação com fármacos que prolongam o QT (antiarrítmicos Ia e III, alguns antipsicóticos, antidepressivos, macrólidos, fluoroquinolonas, azóis, pentamidina, anti-histamínicos, domperidona…) e com floctafenina. Hipocaliemia e ClCr <30 na FA (da ficha): não constam do 4.3 do RCM consultado; confirmar.",
  "rcm_secao": "4.3",
  "citacao": "Insuficiencia renal (aclaramiento de creatinina < 10 ml/min) ... Antecedentes de enfermedad pulmonar obstructiva crónica o asma bronquial",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sotalol",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Eficácia e segurança não estabelecidas em <18 anos.",
  "rcm_secao": "4.2",
  "citacao": "No se ha establecido la eficacia y seguridad de Sotapor en niños menores de 18 años.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sotalol",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Pode causar bradicardia e hipoglicemia fetais; usar só se necessário.",
  "proposto": "Atravessa a placenta; usar apenas se o benefício superar o risco para o feto; os betabloqueantes reduzem a perfusão placentar; vigiar o recém-nascido 48–72 h (bradicardia, hipoglicemia, hipotensão).",
  "rcm_secao": "4.6",
  "citacao": "Sotapor debe utilizarse durante el embarazo sólo si el potencial beneficio supera el posible riesgo para el feto.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "sotalol",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excreta-se no leite; descritas hipoglicemia e bradicardia em lactentes com alguns betabloqueantes; decidir interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "Sotapor se excreta en la leche materna.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diltiazem",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Angina de peito (estável e vasospástica); hipertensão arterial; controlo da frequência ventricular na fibrilhação/flutter auricular.",
  "proposto": "Angina de peito (estável e vasospástica/Prinzmetal); hipertensão arterial (moderada, no RCM do comprimido de 60 mg); controlo da frequência ventricular na FA/flutter (não consta do RCM do comprimido de 60 mg; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "prevención y tratamiento de la angina de pecho, incluyendo la angina de Prinzmetal (vasoespástica) / tratamiento de la hipertensión arterial moderada.",
  "classe": "A confirmar"
 },
 {
  "id": "diltiazem",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Angina/HTA: 60 mg 3×/dia ou LP 120–360 mg/dia em 1–2 tomas.\nControlo de frequência na FA: 60 mg 3×/dia a LP 360 mg/dia.\nIV (FA): 0,25 mg/kg em 2 min; pode repetir 0,35 mg/kg após 15 min.",
  "proposto": "Angina: 60 mg 8/8 h, de preferência antes das refeições. HTA moderada: iniciar com 30 mg 8/8 h (90 mg/dia); ajustar conforme o doente. Formulações LP (120–360 mg/dia em 1–2 tomas), controlo de frequência na FA e perfusão IV (0,25 mg/kg em 2 min; repetir 0,35 mg/kg após 15 min) não constam do RCM do comprimido de 60 mg; confirmar.",
  "rcm_secao": "4.2",
  "citacao": "La dosis media es de 1 comprimido cada 8 horas, administrado preferentemente antes de las comidas.",
  "classe": "A confirmar"
 },
 {
  "id": "diltiazem",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Doença do nó sinusal ou bloqueio AV de 2.º/3.º grau sem pacemaker; bradicardia grave; insuficiência cardíaca com fração de ejeção reduzida; FA com síndrome de Wolff-Parkinson-White; hipotensão grave.",
  "proposto": "Hipersensibilidade; disfunção sinusal e BAV de 2.º/3.º grau sem pacemaker ventricular funcional; insuficiência ventricular esquerda com congestão pulmonar; bradicardia grave (<40 bpm); dantroleno em perfusão; ivabradina; lomitapida. FA com WPW e hipotensão grave (da ficha): não constam do 4.3 do RCM consultado; confirmar.",
  "rcm_secao": "4.3",
  "citacao": "Uso concomitante con Dantroleno (perfusión) ... Combinación con ivabradina ... Uso concomitante con lomitapida",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diltiazem",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Não estabelecido.",
  "proposto": "Eficácia e segurança não estabelecidas; não deve ser utilizado em crianças.",
  "rcm_secao": "4.2",
  "citacao": "no debe utilizarse en esta población.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diltiazem",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Evitar no 1.º trimestre; usar só se necessário.",
  "proposto": "Não recomendado na gravidez nem em mulheres em idade fértil sem contraceção eficaz (toxicidade reprodutiva em animais).",
  "rcm_secao": "4.6",
  "citacao": "no se recomienda el uso de diltiazem durante el embarazo, así como en mujeres en edad fértil que no estén utilizando un método anticonceptivo eficaz",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "diltiazem",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Passa para o leite em baixas concentrações; evitar a amamentação (alimentação alternativa se o uso for essencial).",
  "rcm_secao": "4.6",
  "citacao": "Se debe evitar la lactancia durante el tratamiento con este medicamento.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "verapamilo",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Taquicardias supraventriculares; controlo da frequência na fibrilhação/flutter auricular; angina de peito; hipertensão arterial; profilaxia de cefaleia em salvas (off-label).",
  "proposto": "Oral: angina de peito (incluindo Prinzmetal e instável); hipertensão arterial; profilaxia da TSV paroxística após tratamento IV; controlo de flutter/FA crónica (exceto com via acessória); prevenção secundária pós-EAM sem IC na fase aguda. IV: TSV paroxística (incluindo WPW) e flutter/FA sem via acessória. Profilaxia de cefaleia em salvas (off-label; não consta do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Profilaxis de la taquicardia supraventricular paroxística, después del tratamiento por vía intravenosa. ... Prevención secundaria post-infarto de miocardio",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "verapamilo",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Oral: 80–120 mg 3×/dia ou LP 240–480 mg/dia em 1–2 tomas.\nIV (TSV): 5 mg em 2–3 min (5–10 mg); pode repetir 5 mg após 5–10 min (máx. 20 mg), com monitorização.",
  "proposto": "Oral: angina e prevenção secundária pós-EAM 240–480 mg/dia (a maioria 360 mg/dia); HTA 240 mg/dia, podendo subir ao fim de 1 semana a 360 e máximo 480 mg/dia; profilaxia de TSV 240–480 mg/dia (120–360 mg/dia se digitalizado). Máximo 480 mg/dia a longo prazo; não suspender abruptamente.\nIV (TSV): 5–10 mg (0,075–0,15 mg/kg) em bólus lento ≥2 min (≥3 min em idosos), com ECG e PA contínuos; se insuficiente, 10 mg (0,15 mg/kg) 30 min depois. (Esquema da ficha com 5 mg repetidos após 5–10 min, máx. 20 mg: não consta do RCM; confirmar.)",
  "rcm_secao": "4.2",
  "citacao": "Si con la dosis anterior no es suficiente, se administrarán 10 mg (0,15 mg/kg) 30 minutos después de la primera. / La dosis diaria no debe exceder de 480 mg en un tratamiento a largo plazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "verapamilo",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Reduzir dose (cerca de 30% da habitual) em cirrose.",
  "proposto": "Metabolismo retardado: iniciar com doses baixas e ajustar com especial precaução. (Redução de cerca de 30% na cirrose: não consta do RCM; confirmar.)",
  "rcm_secao": "4.2",
  "citacao": "la dosis debe ser ajustada con especial precaución en pacientes con la función hepática alterada y se deben administrar inicialmente dosis bajas",
  "classe": "A confirmar"
 },
 {
  "id": "verapamilo",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "IV com extrema precaução e uso especializado; contraindicado em lactentes.",
  "proposto": "Oral (≥6 anos): máximo 10 mg/kg/dia em várias tomas. IV (uso especializado, com ECG contínuo): 0–1 ano 0,1–0,2 mg/kg (0,75–2 mg) em bólus ≥2 min; 1–15 anos 0,1–0,3 mg/kg (2–5 mg; máximo 5 mg); repetir a mesma dose aos 30 min se resposta inadequada.",
  "rcm_secao": "4.2",
  "citacao": "De 0 a 1 año: Dosis inicial: 0,1-0,2 mg/kg ... De 1 a 15 años: ... No exceder de 5 mg.",
  "classe": "Erro clínico"
 },
 {
  "id": "verapamilo",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Choque cardiogénico; bloqueio AV de 2.º/3.º grau ou doença do nó sinusal sem pacemaker; insuficiência cardíaca com FE reduzida; FA/flutter com via acessória (WPW); taquicardia de complexos largos de origem incerta; associação com ivabradina; bloqueador beta IV.",
  "proposto": "Hipersensibilidade; choque cardiogénico; hipotensão grave (IV); BAV de 2.º/3.º grau e síndrome do nó sinusal sem pacemaker; IC com FE <35% e/ou pressão capilar pulmonar >20 mmHg (salvo se secundária a TSV sensível ao verapamilo); flutter/FA com via acessória (WPW, Lown-Ganong-Levine); ivabradina; IV: betabloqueante IV (não administrar com poucas horas de diferença) e taquicardia ventricular de complexos largos (QRS >0,12 s).",
  "rcm_secao": "4.3",
  "citacao": "Pacientes que estén recibiendo bloqueantes beta-adrenérgicos intravenosos ... Combinación con ivabradina",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "verapamilo",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Usar só se necessário; compatível com aleitamento.",
  "proposto": "Preferível evitar na gravidez (dados insuficientes; atravessa a placenta).",
  "rcm_secao": "4.6",
  "citacao": "Como medida de precaución, es preferible evitar el uso de Manidón durante el embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "verapamilo",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excreta-se no leite (0,1–1% da dose materna); pode ser compatível com a amamentação, mas só administrar se o tratamento for essencial para a mãe (reações graves possíveis no lactente).",
  "rcm_secao": "4.6",
  "citacao": "Sólo se administrará verapamilo durante la lactancia si el tratamiento se considera esencial",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "adenosina",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "6 mg IV em bólus rápido (1–2 s) em veia grande, seguido de flush de soro; se ineficaz em 1–2 min: 12 mg; pode repetir 12 mg uma vez.",
  "proposto": "Utilizar apenas em meio hospitalar com monitorização ECG e reanimação disponível. Adultos (bólus IV rápido de 2 s, em veia grande ou o mais proximal possível, seguido de flush de soro): 3 mg; se não reverter em 1–2 min, 6 mg; se não reverter em 1–2 min, 12 mg. Não se recomendam doses superiores nem adicionais; não dar doses suplementares após BAV de alto grau.",
  "rcm_secao": "4.2",
  "citacao": "dosis inicial: 3 mg administrados en forma de bolo intravenoso (inyección de 2 segundos) ... segunda dosis: ... 6 mg ... tercera dosis: ... 12 mg.",
  "classe": "Erro clínico"
 },
 {
  "id": "adenosina",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "0,1 mg/kg (máx. 6 mg) em bólus; depois 0,2 mg/kg (máx. 12 mg).",
  "proposto": "0,1 mg/kg (máx. 6 mg) em bólus; se necessário, incrementos de 0,1 mg/kg até reversão (máximo 12 mg); com monitorização ECG contínua e reanimação disponível.",
  "rcm_secao": "4.2",
  "citacao": "primer bolo de 0,1 mg/kg de peso corporal (dosis máxima de 6 mg) incrementos de 0,1 mg/kg de peso corporal ... (dosis máxima de 12 mg)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "adenosina",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Bloqueio AV de 2.º/3.º grau ou doença do nó sinusal sem pacemaker; QT longo; asma ou DPOC com broncospasmo; hipotensão grave.",
  "proposto": "Hipersensibilidade; doença do nó sinusal e BAV de 2.º/3.º grau sem pacemaker; DPOC com broncospasmo (ex.: asma brônquica); síndrome de QT longo; hipotensão grave; estados descompensados de insuficiência cardíaca.",
  "rcm_secao": "4.3",
  "citacao": "estados descompensados de insuficiencia cardiaca.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "adenosina",
  "ficheiro": "edicao/g03.json",
  "campo": "intx",
  "atual": "Dipiridamol potencia o efeito (reduzir dose). Teofilina e cafeína antagonizam.",
  "proposto": "Dipiridamol potencia a adenosina (cerca de 4×): não administrar; se imprescindível, suspender o dipiridamol 24 h antes ou reduzir consideravelmente a dose de adenosina. Aminofilina, teofilina e outras xantinas antagonizam (evitar nas 24 h anteriores); evitar alimentos e bebidas com xantinas (chá, café, chocolate, cola) pelo menos 12 h antes.",
  "rcm_secao": "4.5",
  "citacao": "El dipiridamol inhibe la recaptación celular y el metabolismo de la adenosina, y potencia la acción de la adenosina.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "adenosina",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Usada na gravidez quando necessária (semivida muito curta).",
  "proposto": "Não administrar na gravidez salvo se o médico considerar que o benefício compensa o risco (dados insuficientes).",
  "rcm_secao": "4.6",
  "citacao": "este medicamento no debería administrarse durante el embarazo a menos que el médico considere que el beneficio compense el potencial riesgo",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "adenosina",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se a excreção no leite; não administrar durante a amamentação (alimentação alternativa se for imprescindível).",
  "rcm_secao": "4.6",
  "citacao": "no se debe administrar adenosina durante el periodo de lactancia",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipotensão ortostática grave sintomática.",
  "proposto": "Hipotensão ortostática grave por disfunção do sistema nervoso autónomo, quando as medidas corretivas não foram eficazes e outras formas de tratamento são inadequadas.",
  "rcm_secao": "4.1",
  "citacao": "hipotensión ortostática severa debida a disfunciones en el sistema nervioso autónomo, cuando las medidas correctivas no han sido eficaces",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "2,5 mg 2–3×/dia; aumentar semanalmente até 10 mg 3×/dia (tomas diurnas, intervalo 3–4 h).",
  "proposto": "Iniciar 2,5 mg 3×/dia; aumentar semanalmente, conforme a PA em decúbito e de pé, até 10 mg 3×/dia (dose habitual de manutenção); doses superiores não estudadas. Última toma ≥4 h antes de deitar. Intervalo entre tomas de 3–4 h (da ficha; não consta do RCM; confirmar).",
  "rcm_secao": "4.2",
  "citacao": "Dosis inicial: 2,5 mg tres veces al día ... hasta una dosis de 10 mg tres veces al día. ... La ultima dosis del día se deberá administrar al menos 4 horas antes de acostarse",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "Contraindicada em IR aguda; em IR crónica iniciar 2,5 mg e titular com precaução.",
  "proposto": "ClCr <30: contraindicada; doença renal aguda: contraindicada. Sem estudos de redução de dose noutros graus de IR: iniciar com precaução e monitorizar a função renal.",
  "rcm_secao": "4.2/4.3",
  "citacao": "Insuficiencia renal grave (aclaramiento de creatinina menor de 30 ml/min)",
  "classe": "Erro clínico"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Precaução.",
  "proposto": "Sem estudos em disfunção hepática: avaliar marcadores hepáticos antes de iniciar tratamento prolongado; precaução.",
  "rcm_secao": "4.4",
  "citacao": "No se ha estudiado el tratamiento con midodrina en pacientes con disfunción hepática",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Não recomendada.",
  "proposto": "Segurança e eficácia não estabelecidas; não recomendada.",
  "rcm_secao": "4.2",
  "citacao": "No se ha establecido la seguridad y eficacia de midodrina hidrocloruro en niños.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Doença cardiovascular grave, hipertensão, feocromocitoma, retenção urinária, glaucoma de ângulo fechado, IR aguda, tirotoxicose.",
  "proposto": "Disfunção cardíaca grave (bradicardia, cardiopatia isquémica, IC congestiva, arritmias, aneurisma aórtico); hipertensão; doença trombótica vascular grave, trombose cerebrovascular e espasmo vascular; doença renal aguda; IR grave (ClCr <30 mL/min); hipertrofia da próstata; retenção urinária; retinopatia diabética proliferativa; feocromocitoma; hipertiroidismo; glaucoma de ângulo fechado; hipersensibilidade.",
  "rcm_secao": "4.3",
  "citacao": "Hipertrofia de la próstata ... Retinopatía diabética proliferativa ... Insuficiencia renal grave (aclaramiento de creatinina menor de 30 ml/min)",
  "classe": "Erro clínico"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Não recomendada.",
  "proposto": "Não recomendada (sem estudos em grávidas; evitar também em mulheres em idade fértil sem contraceção).",
  "rcm_secao": "4.6",
  "citacao": "No se recomienda el uso de Gutron durante el embarazo ni su administración a mujeres en edad fértil que no utilicen métodos anticonceptivos.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se a excreção no leite; contraindicada durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "No debe tomar Gutron durante el periodo de lactancia materna.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "intx",
  "atual": "Simpaticomiméticos e fludrocortisona aumentam efeito pressor. Bloqueadores alfa antagonizam. Digitálicos: bradicardia.",
  "proposto": "Inibidor do CYP2D6 (pode aumentar a exposição a perfenazina, amiodarona, metoclopramida). Evitar simpaticomiméticos e outros vasoconstritores (reserpina, guanetidina, tricíclicos, anti-histamínicos, hormonas tiroideias, IMAO): ↑ PA. Bloqueadores alfa (prazosina, fentolamina) antagonizam o efeito. Digitálicos: não recomendado (bradicardia e bloqueio cardíaco). Corticoides: podem ↑ efeito hipertensor. Fludrocortisona potencia o efeito pressor (da ficha; não consta do RCM; confirmar).",
  "rcm_secao": "4.5",
  "citacao": "No se recomienda el uso simultáneo con preparaciones de digitálicos, dado que se potenciaría la bradicardia producida por el uso de midodrina",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "noradrenalina",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Choque distributivo (sético) e outras formas de hipotensão grave refratária ao preenchimento vascular.",
  "proposto": "Hipotensão aguda (ex.: após feocromocitomectomia, simpatectomia, anestesia espinal, EAM, choque séptico, transfusões, reações a fármacos); coadjuvante temporário na paragem cardíaca. Choque distributivo (séptico) refratário ao preenchimento vascular.",
  "rcm_secao": "4.1",
  "citacao": "empleada como vasopresor ... estados de hipotensión aguda ... coadyuvante temporal en el tratamiento de la parada cardiaca",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "noradrenalina",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Perfusão contínua: iniciar 0,05–0,1 µg/kg/min (base) e titular até PAM alvo (habitualmente ≥65 mmHg); doses habituais até 0,5–1 µg/kg/min. Desmame gradual.",
  "proposto": "Perfusão IV contínua, diluída, doses em base: iniciar 8–12 µg/min e manter 2–4 µg/min, titulando à PA pretendida; choque séptico: cerca de 0,5 µg/kg/min (máx. 1 µg/kg/min) até à PAM alvo. Alternativa moderna da ficha (não consta do RCM; confirmar): iniciar 0,05–0,1 µg/kg/min, PAM ≥65 mmHg, doses habituais até 0,5–1 µg/kg/min. Desmame gradual, evitando suspensão brusca. Associar reposição adequada da volemia.",
  "rcm_secao": "4.2",
  "citacao": "La dosis inicial es administrada a una velocidad de 8 a 12 microgramos (de 0,008 a 0,012 mg) (base) por minuto ... En el caso del shock séptico se deben ajustar las dosis alrededor de 0,5 µg/kg/min (hasta un máximo de 1,0 µg/kg/min)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "noradrenalina",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "0,05–0,1 µg/kg/min, titular (até 1–2 µg/kg/min).",
  "proposto": "Perfusão IV 0,1 µg/kg/min (base), ajustando gradualmente até à PA pretendida, máximo 1 µg/kg/min.",
  "rcm_secao": "4.2",
  "citacao": "Infusión intravenosa, 0,1 µg (base) por kg por minuto, ajustando gradualmente ... hasta 1 µg (base) por kg por minuto.",
  "classe": "Erro clínico"
 },
 {
  "id": "noradrenalina",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Hipovolemia não corrigida (relativa). Uso com anestésicos halogenados (arritmias).",
  "proposto": "Hipersensibilidade; hipotensão por hipovolemia (exceto como medida de urgência até reposição da volemia); anestésicos ciclopropano e halotano (arritmias). Evitar a administração em veias dos membros inferiores em idosos e em doentes com doença oclusiva.",
  "rcm_secao": "4.3",
  "citacao": "No utilizar con los anestésicos ciclopropano y halotano.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "noradrenalina",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Usar se necessária (pode reduzir o fluxo uteroplacentário).",
  "proposto": "Pode alterar a perfusão placentar, causar bradicardia fetal e contração do útero grávido (asfixia fetal no fim da gravidez); ponderar o benefício materno face ao risco para o feto.",
  "rcm_secao": "4.6",
  "citacao": "La noradrenalina puede alterar la perfusión placentaria e inducir bradicardia fetal.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "noradrenalina",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se a excreção no leite; em geral a amamentação não é recomendada durante o uso na hipotensão aguda.",
  "rcm_secao": "4.6",
  "citacao": "En general, no se recomienda la lactancia durante el uso de noradrenalina",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "noradrenalina",
  "ficheiro": "edicao/g03.json",
  "campo": "intx",
  "atual": "IMAO, antidepressivos tricíclicos e linezolida potenciam efeito pressor. Halotano: arritmias.",
  "proposto": "Anestésicos halogenados voláteis (halotano, ciclopropano): arritmia ventricular grave. Antidepressivos imipramínicos e serotoninérgicos-adrenérgicos: hipertensão paroxística com arritmia. Digitálicos, levodopa, anti-histamínicos (clorfenamina, tripelenamina), desipramina: ↑ toxicidade. IMAO, inibidores da MAO-A e linezolida: ↑ efeito vasopressor.",
  "rcm_secao": "4.5",
  "citacao": "Anestésicos halogenados volátiles: arritmia ventricular grave (aumento de la excitabilidad cardíaca)",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dobutamina",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Perfusão IV 2–20 µg/kg/min (iniciar 2–5 µg/kg/min e titular pela resposta hemodinâmica).",
  "proposto": "Suporte inotrópico: dose habitual 2,5–10 µg/kg/min, iniciando a 2,5 µg/kg/min e aumentando a intervalos de 10–30 min conforme FC, ritmo, PA, débito cardíaco e diurese (ocasionalmente 0,5 µg/kg/min basta; podem ser necessárias doses até 40 µg/kg/min: confirmar). Perfusão prolongada (48–72 h): possível tolerância.\nEcocardiografia/prova de esforço farmacológica: aumentos graduais de 5, 10, 20, 30 e máx. 40 µg/kg/min, 3 min por escalão (atropina opcional), com ECG contínuo e desfibrilhador disponível.",
  "rcm_secao": "4.2",
  "citacao": "La dosis habitual es de 2,5 a 10 microgramos/kg/minuto ... La dosis recomendada es un aumento gradual de las velocidades de perfusión de 5 microgramos/kg/minuto a 10, 20, 30 y un máximo de 40 microgramos/kg/minuto",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dobutamina",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Miocardiopatia hipertrófica obstrutiva; estenose aórtica grave.",
  "proposto": "Hipersensibilidade à dobutamina, ao metabissulfito de sódio ou a outros sulfitos; obstrução mecânica do enchimento/esvaziamento ventricular (tamponamento, estenose aórtica grave, pericardite constritiva, miocardiopatia hipertrófica obstrutiva, estenose subaórtica hipertrófica); hipovolemia não corrigida; arritmias ventriculares graves não controladas; feocromocitoma. Prova de esforço: ainda EAM <30 dias, dissecção ou aneurisma aórtico, angina instável, HTA ou arritmias não controladas, alterações eletrolíticas e anemia grave.",
  "rcm_secao": "4.3",
  "citacao": "Obstrucción mecánica conocida que afecte el llenado ventricular ... Feocromocitoma.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dobutamina",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Usar só se necessária.",
  "proposto": "Sem dados inequívocos de segurança; não usar na gravidez salvo se os benefícios para a mãe superarem os riscos para o feto.",
  "rcm_secao": "4.6",
  "citacao": "La dobutamina no debe usarse durante el embarazo a menos que los posibles beneficios para la madre superen los riesgos para el feto.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "dobutamina",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Desconhece-se a excreção no leite; decidir interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "Se debe decidir si interrumpir la lactancia o suspender el tratamiento con dobutamina",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "indapamida",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Não recomendada.",
  "proposto": "Segurança e eficácia não estabelecidas (sem dados).",
  "rcm_secao": "4.2",
  "citacao": "No ha sido establecida la seguridad y eficacia de Tertensif 2,5 mg en niños y adolescentes.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "indapamida",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "TFG 30–59: sem ajuste, vigiar ionograma; <30: contraindicada.",
  "proposto": "TFG 30–59: eficácia completa apenas se a função renal for normal ou minimamente alterada; vigiar ionograma e creatinina; <30: contraindicada.",
  "rcm_secao": "4.2/4.3",
  "citacao": "En insuficiencia renal grave (aclaramiento de creatinina inferior a 30 ml/min), el tratamiento está contraindicado.",
  "classe": "Formato"
 },
 {
  "id": "indapamida",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Evitar (pode reduzir o volume plasmático materno).",
  "proposto": "Preferível evitar (dados limitados; a exposição prolongada a tiazidas no 3.º trimestre pode reduzir o volume plasmático materno e o fluxo útero-placentar).",
  "rcm_secao": "4.6",
  "citacao": "Como medida de precaución, es preferible evitar el uso de indapamida durante el embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "indapamida",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Informação insuficiente sobre a excreção; relacionada com as tiazidas (que podem suprimir a lactação); não recomendada durante a amamentação.",
  "rcm_secao": "4.6",
  "citacao": "Indapamida no está recomendada durante la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clorotalidona",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; edema associado a insuficiência cardíaca, cirrose ou síndrome nefrótico.",
  "proposto": "Hipertensão arterial; edemas (IR, ascite da cirrose estável); diabetes insípida. Edema de IC e síndrome nefrótico (da ficha; não constam do RCM; confirmar).",
  "rcm_secao": "4.1",
  "citacao": "Tratamiento de la hipertensión arterial. ... Edema debido a insuficiencia renal. Ascitis debida a cirrosis hepática ... Tratamiento de diabetes insípida.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clorotalidona",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: 12,5–25 mg 1×/dia (meio comprimido de 50 mg ou menos).\nEdemas: 25–50 mg/dia (até 100 mg/dia).",
  "proposto": "HTA: 25 mg/dia (ou 50 mg 3×/semana); se necessário até 50 mg/dia (12,5 mg: dose da ficha, não consta do RCM; confirmar).\nEdemas: menor dose eficaz após titulação gradual, sem exceder 50 mg/dia.\nDiabetes insípida: 100 mg 2×/dia no início; manutenção habitual 50 mg/dia.\nToma única de manhã ao pequeno-almoço; idosos: dose mínima eficaz.",
  "rcm_secao": "4.2",
  "citacao": "No se recomienda que la dosis administrada sea mayor a 50mg/día.",
  "classe": "Erro clínico"
 },
 {
  "id": "clorotalidona",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "TFG <30: pouco eficaz em monoterapia; evitar em IR grave.",
  "proposto": "ClCr <30: contraindicada (as tiazidas perdem o efeito diurético); IR ligeira: dose eficaz mais baixa possível.",
  "rcm_secao": "4.2/4.3",
  "citacao": "Alteración renal grave (aclaramiento de creatinina <30 ml/min).",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clorotalidona",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "Uso especializado.",
  "proposto": "Não administrar em <12 anos; >12 anos: menor dose eficaz (ex.: início 0,5 mg/kg a cada 48 h; máximo 1,7 mg/kg a cada 48 h).",
  "rcm_secao": "4.2",
  "citacao": "No se debe administrar Higrotona a niños menores de 12 años de edad. ... una dosis inicial de 0,5 mg/kg/48h y una dosis máxima de 1,7mg/kg/48horas.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clorotalidona",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Anúria; IR grave; IH grave; hipocaliemia ou hiponatremia refratárias; hipercalcemia; gota sintomática; hipersensibilidade às sulfonamidas.",
  "proposto": "Hipersensibilidade (incluindo sulfonamidas); anúria; IR grave (ClCr <30 mL/min); IH grave; hipocaliemia refratária ou perdas importantes de K; hiponatremia; hipercalcemia; hiperuricemia sintomática (gota, litíase úrica); hipertensão na gravidez; doença de Addison.",
  "rcm_secao": "4.3",
  "citacao": "Hipertensión durante el embarazo. Enfermedad de Addison.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clorotalidona",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Contraindicada na hipertensão da gravidez; evitar durante a gravidez (hipoperfusão placentar, alterações eletrolíticas e trombocitopenia neonatal).",
  "rcm_secao": "4.3/4.6",
  "citacao": "Higrotona está contraindicada para la hipertensión durante el embarazo.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "clorotalidona",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excreta-se no leite em baixas quantidades; as tiazidas podem suprimir a lactação; evitar; interromper a amamentação durante o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "Debe interrumpirse la lactancia durante el tratamiento con Higrotona.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "hidroclorotiazida",
  "ficheiro": "edicao/g03.json",
  "campo": "ind",
  "atual": "Hipertensão arterial; edemas.",
  "proposto": "Adultos: hipertensão arterial (em monoterapia ou associação); edema por IC crónica estável ligeira a moderada (NYHA II–III), por IR ou ascite da cirrose estável; prevenção de recidiva de litíase de oxalato de cálcio na hipercalciúria idiopática normocalcémica; diabetes insípida nefrogénica.",
  "rcm_secao": "4.1",
  "citacao": "Prevención de cálculos de oxalato cálcico recurrentes ... Tratamiento de diabetes nefrogénica insípida",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "hidroclorotiazida",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "HTA: 12,5–25 mg 1×/dia.\nEdemas: 25–100 mg/dia.",
  "proposto": "HTA: intervalo útil 12,5–50 mg/dia; iniciar 12,5 ou 25 mg 1×/dia (efeito completo em 3–4 semanas); se insuficiente, associar outro anti-hipertensor em vez de aumentar a dose.\nEdemas: menor dose eficaz por períodos limitados; máximo 50 mg/dia.\nLitíase de oxalato de cálcio: 25–50 mg/dia.\nDiabetes insípida nefrogénica: doses iniciais até 100 mg.",
  "rcm_secao": "4.2",
  "citacao": "La dosis no debe exceder los 50 mg/día.",
  "classe": "Erro clínico"
 },
 {
  "id": "hidroclorotiazida",
  "ficheiro": "edicao/g03.json",
  "campo": "ir",
  "atual": "ClCr 30–59: eficácia reduzida; <30: evitar (preferir diurético da ansa).",
  "proposto": "TFG ≥30: sem ajuste da dose inicial; <30: usar com precaução (pode perder o efeito diurético; ineficaz em monoterapia, útil em associação a diurético da ansa); anúria: contraindicada.",
  "rcm_secao": "4.2/4.4",
  "citacao": "Utilizar con precaución en pacientes con enfermedad renal grave (IFG<30 ml/min).",
  "classe": "Formato"
 },
 {
  "id": "hidroclorotiazida",
  "ficheiro": "edicao/g03.json",
  "campo": "ped",
  "atual": "1–2 mg/kg/dia em 1–2 tomas (máx. 37,5 mg/dia <2 anos; 100 mg/dia em maiores).",
  "proposto": "Sem indicação pediátrica no RCM consultado (indicado em adultos); posologia da ficha (1–2 mg/kg/dia): não consta do RCM; confirmar.",
  "rcm_secao": "4.1",
  "citacao": "Este medicamento está indicado en adultos para:",
  "classe": "A confirmar"
 },
 {
  "id": "hidroclorotiazida",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Anúria; IR grave; IH grave; hipocaliemia refratária, hipercalcemia; gota sintomática; hipersensibilidade às sulfonamidas.",
  "proposto": "Hipersensibilidade; anúria; hipertensão durante a gravidez. IR grave, IH grave, hipocaliemia refratária, hipercalcemia, gota sintomática e hipersensibilidade a sulfonamidas (da ficha): não constam do 4.3 do RCM consultado (aparecem como precauções em 4.4); confirmar.",
  "rcm_secao": "4.3",
  "citacao": "Hipersensibilidad al principio activo ..., anuria, hipertensión durante el embarazo.",
  "classe": "A confirmar"
 },
 {
  "id": "hidroclorotiazida",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Evitar: pode causar hipoperfusão placentar, icterícia ou trombocitopenia neonatais; não usar na HTA da grávida.",
  "rcm_secao": "4.6",
  "citacao": "estos medicamentos no se deben utilizar para tratar hipertensión en mujeres embarazadas",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "hidroclorotiazida",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excreta-se no leite e pode inibir a lactação; evitar.",
  "rcm_secao": "4.6",
  "citacao": "Hidroclorotiazida se excreta por la leche y puede inhibir la lactancia. Evitar su uso en madres lactantes.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "torasemida",
  "ficheiro": "edicao/g03.json",
  "campo": "pos",
  "atual": "Edemas: 5–20 mg 1×/dia (até 200 mg/dia em IR).\nHTA: 2,5–5 mg 1×/dia.",
  "proposto": "IC congestiva: iniciar 10–20 mg/dia em toma única; IR crónica: 20 mg/dia; cirrose: 5–10 mg/dia com antagonista da aldosterona ou poupador de K (doses únicas >40 mg não estudadas); se a resposta for inadequada, duplicar aproximadamente a dose. HTA: 2,5–5 mg/dia; se insuficiente ao fim de 4–6 semanas, 10 mg/dia, depois associar outro anti-hipertensor. (Até 200 mg/dia na IR, da ficha: não consta do RCM consultado; confirmar.)",
  "rcm_secao": "4.2",
  "citacao": "Hipertensión: La dosis inicial habitual es de 2,5 a 5 mg diarios de una vez. ... Dosis únicas superiores a 40 mg no han sido adecuadamente estudiadas.",
  "classe": "A confirmar"
 },
 {
  "id": "torasemida",
  "ficheiro": "edicao/g03.json",
  "campo": "ih",
  "atual": "Precaução; risco de encefalopatia por alterações eletrolíticas.",
  "proposto": "Sem ajuste na disfunção hepática ligeira a moderada; precaução especial na cirrose com ascite (iniciar a diurese em meio hospitalar) e em antecedentes de encefalopatia hepática (risco por alterações eletrolíticas).",
  "rcm_secao": "4.2/4.4",
  "citacao": "no se requieren ajustes de dosis en estos pacientes. Se debe tener especial precaución en pacientes con cirrosis hepática y ascitis",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "torasemida",
  "ficheiro": "edicao/g03.json",
  "campo": "ci",
  "atual": "Anúria; coma hepático; hipovolemia ou hiponatremia graves; hipersensibilidade às sulfonilureias.",
  "proposto": "Hipersensibilidade à torasemida ou às sulfonilureias; anúria com falência renal; coma hepático. Hipovolemia e hiponatremia graves (da ficha): não constam do 4.3 do RCM consultado; confirmar.",
  "rcm_secao": "4.3",
  "citacao": "Anuria con fallo renal. Pacientes en coma hepático",
  "classe": "A confirmar"
 },
 {
  "id": "torasemida",
  "ficheiro": "edicao/g03.json",
  "campo": "gr",
  "atual": "Evitar.",
  "proposto": "Não utilizar na gravidez salvo se a condição clínica o exigir (dados insuficientes; toxicidade reprodutiva em animais).",
  "rcm_secao": "4.6",
  "citacao": "Torasemida no se debe utilizar durante el embarazo, a menos que la condición clínica de la mujer requiera el tratamiento con torasemida.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "torasemida",
  "ficheiro": "edicao/g03.json",
  "campo": "al",
  "atual": "",
  "proposto": "Excreção no leite desconhecida; os diuréticos da ansa podem suprimir a lactação; decidir interromper a amamentação ou o tratamento.",
  "rcm_secao": "4.6",
  "citacao": "Los diuréticos del asa pueden suprimir la lactancia.",
  "classe": "Desatualizado/incompleto"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Fichas técnicas Emconcor 5mg Comprimidos Recubiertos Con Pelicula (nreg 57654), de 19-11-2020; Emconcor Cor 5mg Comprimidos Recubiertos Con Pelicula (nreg 63048), de 19-11-2020 (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 57654, 63048; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "bisoprolol",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/57654/FT_57654.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "ramipril",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Acovil 5mg Comprimidos (AEMPS/CIMA, Espanha, nreg 59562), de 12-09-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 59562; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "ramipril",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59562/FT_59562.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "amlodipina",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Norvas 5mg Comprimidos (AEMPS/CIMA, Espanha, nreg 59159), de 02-01-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 59159; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "amlodipina",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/59159/FT_59159.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Fichas técnicas Seguril 40mg Comprimidos (nreg 39969), de 06-08-2025; Seguril 20mg/2Ml Solucion Inyectable (nreg 39968), de 27-02-2024 (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 39969, 39968; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "furosemida",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/39969/FT_39969.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "espironolactona",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Aldactone 25mg Comprimidos Recubiertos Con Pelicula (AEMPS/CIMA, Espanha, nreg 39059), de 26-11-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 39059; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "espironolactona",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/39059/FT_39059.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "atorvastatina",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Zarator 10mg Comprimidos Recubiertos Con Pelicula (AEMPS/CIMA, Espanha, nreg 61654), de 29-11-2024, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 61654; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "atorvastatina",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/61654/FT_61654.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Ficha técnica Crestor 10mg Comprimidos Recubiertos Con Pelicula (AEMPS/CIMA, Espanha, nreg 70243), de 03-11-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 70243; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "rosuvastatina",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/70243/FT_70243.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "amiodarona",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Fichas técnicas Trangorex 200mg Comprimidos (nreg 48048), de 03-08-2022; Trangorex 150mg / 3 Ml Solucion Inyectable (nreg 54723), de 06-11-2024 (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 48048, 54723; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "amiodarona",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "digoxina",
  "ficheiro": "index.html",
  "campo": "fonte",
  "atual": "",
  "proposto": "Fichas técnicas Digoxina Kern Pharma 0,25mg Comprimidos (nreg 34566), de 21-10-2026; Digoxina Kern Pharma 0,25mg/Ml Solucion Inyectable (nreg 34753), de 21-10-2026 (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 34566, 34753; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "digoxina",
  "ficheiro": "index.html",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/34566/FT_34566.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "metildigoxina",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Lanirapid 0,1mg Comprimidos (AEMPS/CIMA, Espanha, nreg 50560), de 22-12-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 50560; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "metildigoxina",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/50560/FT_50560.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "flecainida",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Apocard 100mg Comprimidos (nreg 57532), de 07-06-2025; Apocard 10mg/Ml Solucion Inyectable (nreg 57514), de 06-06-2025 (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 57532, 57514; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "flecainida",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/57532/FT_57532.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "propafenona",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Rytmonorm 150mg Comprimidos Recubiertos (AEMPS/CIMA, Espanha, nreg 55538), de 20-03-2019, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 55538; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "propafenona",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/55538/FT_55538.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "sotalol",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Sotapor 80mg Comprimidos (AEMPS/CIMA, Espanha, nreg 62001), de 19-11-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 62001; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "sotalol",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/62001/FT_62001.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "diltiazem",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Masdil 60Mg Comprimidos (AEMPS/CIMA, Espanha, nreg 55285), de 03-03-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 55285; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "diltiazem",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/55285/FT_55285.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "verapamilo",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Manidon 80mg Comprimidos Con Cubierta Pelicular (nreg 50891), de 24-06-2024; Manidon 2,5mg/Ml Solucion Inyectable (nreg 39784), de 24-06-2024 (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 50891, 39784; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "verapamilo",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/50891/FT_50891.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "adenosina",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Adenocor 6mg/2 Ml Solucion Inyectable (AEMPS/CIMA, Espanha, nreg 60375), de 01-08-2023, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 60375; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "adenosina",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/60375/FT_60375.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Gutron 5mg Comprimidos (AEMPS/CIMA, Espanha, nreg 65058), de 26-07-2021, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 65058; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "midodrina",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/65058/FT_65058.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "noradrenalina",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Noradrenalina Normon 0,5mg/Ml Concentrado Para Solucion Para Perfusion Efg (AEMPS/CIMA, Espanha, nreg 70000), de 16-09-2026, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 70000; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "noradrenalina",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/70000/FT_70000.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "dobutamina",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Dobutamina Hikma 12,5mg/Ml Concentrado Para Solucion Para Perfusion Efg (AEMPS/CIMA, Espanha, nreg 85914), de 17-11-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 85914; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "dobutamina",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/85914/FT_85914.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "indapamida",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Fichas técnicas Tertensif 2,5mg Comprimidos Recubiertos Con Pelicula (nreg 53338), de 27-04-2026; Tertensif Retard 1,5mg Comprimidos Recubiertos Con Pelicula De Liberacion Prolongada (nreg 61252), de 01-12-2021 (AEMPS/CIMA, Espanha), consultadas em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 53338, 61252; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "indapamida",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/53338/FT_53338.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "clorotalidona",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Higrotona 50mg Comprimidos (AEMPS/CIMA, Espanha, nreg 45843), de 15-09-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 45843; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "clorotalidona",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/45843/FT_45843.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "hidroclorotiazida",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Esidrex 25mg Comprimidos (AEMPS/CIMA, Espanha, nreg 31556), de 25-01-2022, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 31556; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "hidroclorotiazida",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/31556/FT_31556.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 },
 {
  "id": "torasemida",
  "ficheiro": "edicao/g03.json",
  "campo": "fonte",
  "atual": "Redigida a partir de informação clínica geral; confirmar no RCM em vigor (Infomed) antes de prescrever.",
  "proposto": "Ficha técnica Dilutol 5mg Comprimidos (AEMPS/CIMA, Espanha, nreg 60449), de 12-03-2025, consultada em 11-12-2026. Confirmar no RCM português. Não validada por revisor clínico.",
  "rcm_secao": "Documento",
  "citacao": "FT CIMA nreg 60449; data da última revisão indicada pelo CIMA (campo fecha)",
  "classe": "Formato"
 },
 {
  "id": "torasemida",
  "ficheiro": "edicao/g03.json",
  "campo": "rcm",
  "atual": "",
  "proposto": "https://cima.aemps.es/cima/dochtml/ft/60449/FT_60449.html",
  "rcm_secao": "Documento",
  "citacao": "urlHtml da ficha técnica no CIMA (medicamento de referência/comercializado com a mesma forma)",
  "classe": "Formato"
 }
]
```

## Aplicação no PR

- Aplicadas as propostas com citação, exceto: `int` (Fase 3), itens "A confirmar", `marcas`/`apres` e notas de formato sem texto.
- Fichas continuam **não validadas** até revisão do RG.
