# Colquicina — revisão com o RCM português (14-12-2026)

Fonte: RCM Colchicine IP 1 mg comprimidos (importação paralela n.º 5903844, titular Jaba Recordati, S.A.), recebido em PDF a 14-12-2026. O documento não indica a data da revisão do texto e a 1.ª autorização aparece como «XX/2025» (possível versão provisória).
Substitui como fonte principal a ficha técnica espanhola (Colchicina Seid 0,5 mg, CIMA nreg 78947, 22-04-2026), que fica como fonte secundária só para o que o RCM português não cobre. Resolve os pontos «Confirmar no RCM português» de `2026-12-11-rcm-g09-locomotor.md`.

**A ficha estava validada pelo RG (2026-12-12) contra a FT espanhola. Como a fonte e o texto clínico mudaram, `validada` e `revisor` foram retirados: precisa de nova validação.**

| Campo | Alteração | RCM |
|---|---|---|
| marcas, apres | Acrescentado Colchicine IP (importação paralela); comp. 1 mg ranhurado, divisível em 0,5 mg; Colchicina Tolife passa a «(confirmar)» | 1, 3, 6.5 |
| ind | Gota (acesso agudo e prevenção) e FMF. Pericardite mantida mas marcada «não consta do RCM português» | 4.1 |
| pos | Esquema do RCM: 1 mg antes de cada refeição (3 mg/dia) 3–4 dias; prevenção de recaídas com desmame até 1 mg em dias alternados 3–5 meses; subagudas 1–2 mg/dia; FMF 1–1,5 mg/dia (máx. 3 mg). Dose baixa e pericardite mantidas como «não constam do RCM português» | 4.2 |
| ir | ClCr <50: metade da dose; <10: alternativa; IR ligeira/moderada: iniciar 0,5 mg (moderada: considerar 0,5 mg em dias alternados); IR grave contraindicada. Antes: «evitar se ClCr <30» | 4.2, 4.3 |
| ih | Iniciar 0,5 mg e reduzir/alargar intervalo. IH grave: o RCM PT não a contraindica isoladamente (a FT espanhola sim) | 4.2, 4.3 |
| ped | FMF 5–10 anos 0,5–1 mg/dia; >10 anos 1–1,5 mg/dia; até 2 mg/dia. <5 anos só na FT espanhola | 4.2 |
| ci | Alinhada com 4.3 (ver diferenças abaixo) | 4.3 |
| prec | Contraceção e paragem 3 meses antes da conceção; hemograma semestral; idosos; macrólidos/pristinamicina; claritromicina (mortes); excipientes; toxicidade (≈10 mg) | 4.4, 4.9, 5.2 |
| ea | Alinhada com 4.8 (sem frequências: a tabela do PDF não é legível por coluna) | 4.8 |
| intx, int | Acrescentados `inibidor-pgp` (3), amiodarona (2), ticagrelor (2); azitromicina 2 → 3 (macrólidos «não recomendados») | 4.4, 4.5 |
| gr, al | Contraindicadas (4.3); resumo de 4.6 | 4.3, 4.6 |
| fonte | RCM PT principal; FT espanhola para pericardite, dose baixa, <5 anos e fibratos. A ligação `rcm` continua a ser a da FT espanhola (o RCM PT não tem URL) | — |

## Diferenças na contraindicação (FT espanhola → RCM PT)

Saem por não constarem do 4.3 português: úlcera gástrica; discrasias sanguíneas; hemodiálise; IH grave isolada; «14 dias após inibidores do CYP3A4/P-gp». Entram: insuficiência cardíaca grave (antes «doenças cardíacas»), amamentação.

## Pontos para o RG

- **CRÍTICO — esquema da crise:** o RCM dá 3 mg/dia durante 3–4 dias (até 12 mg por episódio), mas o próprio RCM diz que doses >2 mg/dia levam a acumulação tecidular (5.2) e que cerca de 10 mg podem ser letais (4.9). É o esquema clássico de dose alta; as recomendações atuais (EULAR, ACR) e a FT espanhola usam dose baixa. A ficha transcreve o RCM e mantém o esquema de dose baixa marcado como «não consta do RCM português». Decidir qual aparece primeiro.
- **MAJOR — antidiarreicos:** o 4.4 aconselha associar antidiarreicos se surgir diarreia no tratamento de ataque; o 4.2 manda reduzir ou interromper. A diarreia é o primeiro sinal de toxicidade e mascará-la é perigoso. **Não transposto**; a ficha diz «reduzir ou interromper».
- **MAJOR — lista do CYP3A4 no 4.5:** mistura substratos (alprazolam, midazolam, sinvastatina…) com inibidores e indutores. Não transposta para `int`; só os inibidores da P-gp nomeados e os inibidores fortes do CYP3A4.
- **MAJOR — gravidez:** o 4.3 e o 4.6 dizem «não utilizar», mas o resto do 4.6 descreve segurança em FMF e admite manter o tratamento. A ficha diz «contraindicada» e resume o resto.
- **MINOR — IR grave:** o RCM contraindica a IR grave (4.3) sem definir o limiar e dá redução para ClCr 10–49. A ficha usa «ClCr 10–49» para a calculadora mostrar o escalão certo (com «<50» ficava à frente de «<10»).
- **MINOR — tabela de reações adversas (4.8):** colunas desalinhadas no PDF («trombocitose epistaxe»); frequências não transcritas.
- **MINOR — outras AIM:** produto de importação paralela; confirmar se Colchicina Tolife (ou outra AIM nacional) tem RCM diferente no Infomed.

Ficha **não validada** até revisão do RG.

## Decisões do RG (14-12-2026)

1. Crise de gota: o esquema de dose baixa (FT espanhola, «não consta do RCM português») aparece primeiro; o esquema do RCM PT a seguir, com o aviso de acumulação acima de 2 mg/dia e de letalidade a cerca de 10 mg.
2. Antidiarreicos: não transpor; fica «Diarreia: reduzir ou interromper».
3. CYP3A4: em `int` só inibidores da gp-P nomeados e inibidores fortes do CYP3A4; os substratos do 4.5 não entram.
4. Gravidez: «Contraindicada (RCM 4.3)» à cabeça, seguida do resumo do 4.6.

Com estas decisões a ficha fica validada pelo RG em 14-12-2026 (`validada`/`revisor`).
