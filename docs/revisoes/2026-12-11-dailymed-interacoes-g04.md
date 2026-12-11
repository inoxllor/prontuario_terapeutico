# DailyMed (FDA/NLM) como fonte de conferência das interações — teste no grupo 4

**Data:** 11-12-2026 · **Âmbito:** 7 fichas (`dabigatrano`, `edoxabano`, `prasugrel`, `ticagrelor` em `edicao/g04.json`; `clopidogrel`, `apixabano`, `rivaroxabano` em `index.html`, `const B`, linhas 299–301) · **Estado:** avaliação só de leitura. Nenhuma ficha foi alterada e nada foi aplicado.

> **Regra do RG.** O DailyMed (rótulo dos EUA, formato SPL) serve **apenas** para conferir **mecanismos e interações**. Nunca serve para doses, indicações, contraindicações formais nem outros campos. O rótulo dos EUA não é o RCM europeu. Quando houver divergência, **prevalece o RCM da EMA**. Neste relatório não se propõe nenhuma dose. As doses do rótulo dos EUA só são referidas quando é preciso explicar que contradizem a EMA.

## 1. Termos de uso e acesso

| Aspeto | Situação verificada |
|---|---|
| API | `https://dailymed.nlm.nih.gov/dailymed/services/v2/` é pública, não pede chave nem registo. Funcionou a partir deste ambiente com `curl` (através do proxy). A ferramenta WebFetch **não** chega ao domínio (o DNS não resolve nesta sessão). |
| `robots.txt` | **Não existe.** `https://dailymed.nlm.nih.gov/robots.txt` responde 302 para a página inicial. A página inicial tem apenas `<meta name="robots" content="noimageindex, noodp, noydir">`. Não há regras para crawlers e a página dos serviços web não indica limite de pedidos. Aplicou-se mesmo assim ≥1,2 s entre pedidos (cerca de 23 pedidos no total). |
| Direitos de autor | O rodapé do DailyMed remete para `nlm.nih.gov/copyright.html`. Essa página **está bloqueada pelo proxy desta sessão** (403), por isso não foi lida diretamente. Por pesquisa web: a NLM declara que «Government information at NLM Web sites is in the public domain» e pede que se reconheça a NLM como fonte (página DOCLINE da NLM; cópias arquivadas da página de copyright). Avisa ainda que **material de terceiros pode ter direitos próprios** e que os dados podem estar protegidos por leis de direitos de autor fora dos EUA. Os rótulos SPL são redigidos pelos fabricantes e submetidos à FDA. Por isso **não se pode afirmar com segurança que o texto do rótulo seja domínio público**. Uma entrada do catálogo data.gov indica ODbL para o conjunto de dados, o que não está confirmado. |
| Aviso do próprio DailyMed | Página «About DailyMed»: «The "in use" labeling on DailyMed may not be identical to the most recent FDA-approved labeling available at Drugs@FDA … may not have been verified by FDA. Note: NLM does not review any SPL content prior to publication.» |
| Conclusão prática | O uso para **conferência interna** (ler e comparar) não levanta problemas. **Não se deve copiar texto do rótulo para as fichas.** As fichas citam o RCM da EMA. Se o DailyMed for referido como fonte auxiliar, indicar «DailyMed, NLM» com setid e data. Para confirmar o estatuto jurídico, é preciso permitir `www.nlm.nih.gov` nas definições de rede da sessão e ler `copyright.html`. |

Fontes (termos): [NLM DOCLINE copyright](https://www.nlm.nih.gov/docline/docline_copyright.html) · [NLM Copyright (arquivo UNT, 2020)](https://webarchive.library.unt.edu/web/20201218011109/http://www.nlm.nih.gov/copyright.html) · [NLM data download (arquivo)](https://webarchive.library.unt.edu/web/20121002180130/http://www.nlm.nih.gov/databases/download.html) · [data.gov — DailyMed](https://catalog.data.gov/dataset/dailymed-ea98e) · [About DailyMed](https://dailymed.nlm.nih.gov/dailymed/about-dailymed.cfm).

## 2. Método

1. `spls.json?drug_name=<DCI em inglês>&pagesize=100`. Na lista, escolheu-se o rótulo do titular original pelo nome do laboratório, excluindo os reembaladores (RemedyRepack, Cardinal, A-S Medication, etc.).
2. Descarregou-se `spls/<setid>.xml`. Com um script Python (ElementTree, namespace `urn:hl7-org:v3`) extraíram-se as secções com código LOINC **34073-7** (7 DRUG INTERACTIONS) e **43682-4** (12.3 Pharmacokinetics), incluindo o resumo «Highlights».
3. Comparou-se cada interação da secção 7, e o mecanismo da 12.3, com `int`/`intx` da ficha e com as propostas `int` do relatório EMA (`docs/revisoes/2026-12-11-rcm-g04-anticoagulantes-antiagregantes.md`).
4. Os itens que aparecem **só** no DailyMed foram procurados no RCM da EMA em PT (PDF da EMA, `pdftotext`). Assim distingue-se «lacuna da ficha que a EMA também cobre» de «informação exclusiva dos EUA». Nota: o servidor da EMA devolveu **HTTP 429** com pedidos espaçados de 1,2 s. Foi preciso esperar 20 s entre PDF.

Classificação usada:
- **coincide com EMA**: o DailyMed diz o mesmo que a EMA, a ficha ou as propostas.
- **coincide com EMA — lacuna da ficha/propostas**: está no RCM da EMA, mas falta na ficha **e** nas propostas do relatório anterior. É o ganho real do teste.
- **só no DailyMed (mecanismo útil para a Fase 3)**: não está no RCM da EMA. Serve só como contexto mecanístico e não entra na ficha sem fonte europeia.
- **contradiz EMA (prevalece EMA)**: a recomendação dos EUA é diferente da europeia.
- **só na EMA/ficha**: a ficha tem o item, mas a secção 7 do rótulo dos EUA não. Não é erro. Mostra uma limitação do DailyMed.

### Rótulos usados

| Ficha | Rótulo (titular) | setid | Versão SPL | effectiveTime |
|---|---|---|---|---|
| apixabano | Eliquis (E.R. Squibb & Sons) | e9481622-7cc6-418a-acb6-c5450daae9b0 | 39 | 2026-08-17 |
| rivaroxabano | Xarelto (Janssen) | 10db92f9-2300-4a80-836b-673e1ae91610 | 65 | 2026-09-10 |
| dabigatrano | Pradaxa cápsulas (Boehringer Ingelheim) | ba74e3cd-b06f-4145-b284-5fd6b84ff3c9 | 48 | 2025-06-25 |
| edoxabano | Savaysa (Daiichi Sankyo) | e77d3400-56ad-11e3-949a-0800200c9a66 | 28 | 2025-07-10 |
| clopidogrel | Plavix (Sanofi-Aventis U.S.) | de8b0b67-eb25-4684-83b5-7ad785314227 | 5 | 2025-05-30 |
| prasugrel | Effient (Cosette Pharmaceuticals; a Lilly já não figura como titular) | 69ea2d58-5353-4222-b61f-cab976fa7e5e | 2 | 2022-09-07 |
| ticagrelor | Brilinta (AstraZeneca) | f7b3f443-e83d-4bf2-0e96-023448fed9a8 | 56 | 2026-05-07 |

## 3. Resultados por ficha

### Apixabano (`apixabano`)

Mecanismo (12.3): substrato do CYP3A4 (vias menores 1A2, 2C8, 2C9, 2C19, 2J2), da P-gp e da BCRP. Não inibe nem induz CYP e não inibe a P-gp de forma relevante.

| Interação DailyMed (secção 7) | Mecanismo | Ficha / proposta EMA | Classificação |
|---|---|---|---|
| Inibidores combinados P-gp + CYP3A4 fortes (cetoconazol, itraconazol, ritonavir) ↑ apixabano | substrato CYP3A4 + P-gp | `cyp3a4-forte` «↑ exposição: evitar…» | coincide com EMA (a recomendação dos EUA inclui ajuste de dose, que **não** se usa; a EMA diz «não recomendado») |
| Claritromicina: sem ajuste apesar de ser inibidor combinado | dados de PK | não consta | coincide com EMA (RCM 4.5: claritromicina ↑ AUC 1,6×, sem ajuste; «não potentes»). Nuance útil para a Fase 3 |
| Indutores combinados P-gp + CYP3A4 fortes (rifampicina, carbamazepina, fenitoína, hipericão): evitar | ↓ exposição | proposta EMA `indutor-forte` «evitar no tratamento de TVP/EP; precaução nas restantes» | contradiz EMA no grau (EUA: evitar em todas as indicações; EMA: diferenciado por indicação) — prevalece EMA |
| Antiagregantes, fibrinolíticos, heparina, AAS, AINE crónicos ↑ hemorragia | farmacodinâmico | `anticoagulante` (3); `antiagregante, aine, isrs` (2) | coincide com EMA |
| (ISRS/IRSN) | — | `isrs` na ficha | só na EMA/ficha (o RCM 4.4/4.5 refere ISRS/IRSN; a secção 7 dos EUA não) |

### Rivaroxabano (`rivaroxabano`)

Mecanismo (7.1/12.3): substrato do CYP3A4/5, do CYP2J2, da P-gp e da ABCG2/BCRP. Não inibe nem induz CYP.

| Interação DailyMed | Mecanismo | Ficha / proposta EMA | Classificação |
|---|---|---|---|
| Inibidores combinados P-gp + CYP3A fortes (cetoconazol, ritonavir): evitar | substrato CYP3A + P-gp | `cyp3a4-forte` | coincide com EMA |
| Claritromicina: sem precauções | PK | não consta | coincide com EMA (RCM 4.5: 1,5×, «provavelmente não clinicamente relevante», salvo doentes de alto risco/IR) |
| Inibidores combinados P-gp + CYP3A **moderados** (eritromicina) em doentes com ClCr 15–<80: não usar salvo benefício > risco | efeito aditivo ao compromisso renal | não consta | coincide com EMA — **lacuna da ficha/propostas** (RCM 4.5: eritromicina ↑ AUC 1,8× (IR ligeira) e 2,0× (IR moderada), «efeito aditivo»; 4.4 remete para IR). A EMA refere também o fluconazol |
| Indutores combinados fortes (carbamazepina, fenitoína, rifampicina, hipericão): evitar | ↓ exposição | proposta EMA `indutor-forte` «evitar ou vigiar» | coincide com EMA |
| Enoxaparina, varfarina, AAS, clopidogrel, AINE crónicos ↑ hemorragia; evitar outros anticoagulantes | aditivo (anti-Xa/TP); clopidogrel: tempo de hemorragia 2× | `anticoagulante` (3); `antiagregante, aine, isrs` | coincide com EMA |
| (ISRS/IRSN) | — | `isrs` na ficha | só na EMA/ficha |

### Dabigatrano (`dabigatrano`)

Mecanismo (12.3): pró-fármaco, substrato da P-gp. O dabigatrano não altera a PK de amiodarona, atorvastatina, claritromicina, diclofenac, clopidogrel, digoxina, pantoprazol nem ranitidina. IBP, anti-H2 e digoxina não alteram de forma relevante a concentração mínima.

| Interação DailyMed | Mecanismo | Ficha / proposta EMA | Classificação |
|---|---|---|---|
| Indutores da P-gp (rifampicina): evitar | ↓ exposição | `indutor-forte` (3) | coincide com EMA |
| Dronedarona, cetoconazol sistémico: nos EUA ajusta-se a dose na IR moderada | inibição da P-gp + IR | proposta EMA: **contraindicado** (cetoconazol, itraconazol, ciclosporina, dronedarona, glecaprevir/pibrentasvir) | **contradiz EMA (prevalece EMA)**: na UE é contraindicação (4.3) |
| Verapamilo, amiodarona, quinidina, claritromicina, ticagrelor: sem ajuste nos EUA | inibidores da P-gp | ficha: verapamilo (110 mg), amiodarona; proposta: quinidina, ticagrelor | contradiz EMA no verapamilo (a UE prevê ajuste, mantém-se a EMA). Os restantes coincidem em mecanismo |
| P-gp + IR grave/ClCr < 50 (TEV): evitar | aditivo P-gp + função renal | não consta como interação | só no DailyMed (mecanismo útil para a Fase 3: a combinação inibidor da P-gp + IR é o principal fator de exposição). Não transpor: a ficha segue a ClCr da EMA |
| Artroplastia: separar a toma do inibidor da P-gp por várias horas | intervalo de toma | proposta EMA: ticagrelor de carga 2 h após o dabigatrano | só no DailyMed (genérico). A EMA dá um caso concreto |
| (antiagregantes, AINE, ISRS) | — | na ficha | só na EMA/ficha. No rótulo dos EUA estão em 5.2/5.3 (avisos), **não** na secção 7 |

### Edoxabano (`edoxabano`)

Mecanismo (12.3): substrato da P-gp. Não inibe nem induz CYP nem P-gp. Aumenta a Cmax da digoxina em 28% (AUC sem alteração).

| Interação DailyMed | Mecanismo | Ficha / proposta EMA | Classificação |
|---|---|---|---|
| Anticoagulantes, antiagregantes, trombolíticos, ISRS/IRSN ↑ hemorragia (Highlights: «avoid») | farmacodinâmico | `antiagregante`, `aine`, `isrs`. Proposta EMA: AAS >100 mg e AINE crónicos não recomendados | coincide com EMA no mecanismo. O grau dos EUA nos Highlights («evitar») é mais forte do que a EMA (precaução), prevalece EMA |
| Rifampicina: evitar | indutor da P-gp | proposta EMA `indutor-forte` «usar com precaução» | **contradiz EMA (prevalece EMA)**. A proposta EMA mantém-se |
| Inibidores da P-gp: **sem** redução de dose na FA (ENGAGE AF) | P-gp | ficha: ciclosporina (30 mg); `intx`: dronedarona, eritromicina, cetoconazol | **contradiz EMA (prevalece EMA)**: na UE reduz-se a dose com ciclosporina, dronedarona, eritromicina e cetoconazol (RCM 4.2/4.5) |
| Amiodarona, quinidina, verapamilo (Figura 12.1, em imagem) | P-gp | não consta | coincide com EMA (RCM 4.2/4.5: sem redução de dose) |

### Clopidogrel (`clopidogrel`)

Mecanismo (12.3): pró-fármaco ativado em parte pelo CYP2C19. O metabolito acil-β-glucuronido é inibidor forte do CYP2C8. In vitro, inibe o CYP2C9 em concentrações altas.

| Interação DailyMed | Mecanismo | Ficha / proposta EMA | Classificação |
|---|---|---|---|
| Indutores do CYP2C19 (rifampicina: metabolito ativo ↑ 3,8×): evitar | ↑ ativação → ↑ hemorragia | **não consta** | coincide com EMA — **lacuna da ficha/propostas** (RCM 4.4/4.5: «o uso concomitante de indutores fortes do CYP2C19 deve ser desencorajado») |
| Inibidores do CYP2C19: omeprazol/esomeprazol (evitar). Dexlansoprazol, lansoprazol e pantoprazol têm menos efeito | ↓ ativação | `omeprazol, esomeprazol` (preferir pantoprazol); proposta: fluoxetina, fluvoxamina | coincide com EMA |
| Opioides (morfina: metabolito ↓ 34%): considerar antiagregante parentérico na SCA | atraso do esvaziamento gástrico | **não consta** | coincide com EMA — **lacuna da ficha/propostas** (RCM 4.5: «Considerar o uso parentérico de um agente antiagregante plaquetário…») |
| AINE ↑ hemorragia GI | farmacodinâmico | não consta na `int` atual | coincide com EMA (RCM 4.5) — lacuna da ficha |
| Varfarina ↑ hemorragia (sem alteração da PK da S-varfarina) | farmacodinâmico | `anticoagulante` (2) | coincide com EMA |
| ISRS/IRSN ↑ hemorragia | ativação plaquetária | **não consta** | coincide com EMA — **lacuna da ficha/propostas** (RCM 4.5: «ISRS's … deve ser realizada com precaução»). A EMA não refere IRSN |
| Outros antiagregantes: aditivo | farmacodinâmico | não consta | coincide com EMA (4.4/4.5) |
| Repaglinida (substratos do CYP2C8) ↑ 3,9–5,1× | inibição do CYP2C8 | proposta EMA: repaglinida | coincide com EMA (a dose de repaglinida dos EUA **não** se usa) |

### Prasugrel (`prasugrel`)

Mecanismo (12.3): o metabolito ativo **não** depende de forma clinicamente relevante de CYP3A ou de indutores. O cetoconazol baixa a Cmax 34–46% sem alterar a AUC nem a inibição plaquetária. A rifampicina não altera a PK. Inibidor fraco do CYP2B6. Não inibe a P-gp.

| Interação DailyMed | Mecanismo | Ficha / proposta EMA | Classificação |
|---|---|---|---|
| Varfarina ↑ hemorragia | farmacodinâmico | `anticoagulante` (3); proposta `varfarina` (2) | coincide com EMA |
| AINE crónicos ↑ hemorragia | farmacodinâmico | `aine` (2) | coincide com EMA |
| Opioides: ↓ exposição; considerar antiagregante parentérico | esvaziamento gástrico | proposta `morfina, opioides` | coincide com EMA |
| Indutores/inibidores de CYP, AAS, heparina, inibidores GPIIb/IIIa, estatinas, digoxina, IBP/anti-H2: podem ser coadministrados | ausência de interação PK | não consta (correto) | coincide com EMA (RCM 4.5). **Informação negativa útil para a Fase 3**: evita criar pares `cyp3a4-forte`/`indutor-forte` para o prasugrel |

### Ticagrelor (`ticagrelor`)

Mecanismo (12.3): substrato principal do CYP3A4 (que também forma o metabolito ativo). Substrato e inibidor fraco da P-gp. Inibidor da BCRP. Inibidor fraco do CYP3A4.

| Interação DailyMed | Mecanismo | Ficha / proposta EMA | Classificação |
|---|---|---|---|
| Inibidores fortes do CYP3A (cetoconazol, itraconazol, voriconazol, claritromicina, nefazodona, ritonavir, saquinavir, nelfinavir, indinavir, atazanavir, telitromicina): **evitar** | ↑ exposição | `cyp3a4-forte` «contraindicado» (3) | contradiz EMA no grau (EUA: evitar; UE: contraindicado, 4.3). Prevalece EMA, a ficha está correta |
| Indutores fortes do CYP3A (rifampicina, fenitoína, carbamazepina, fenobarbital): evitar | ↓ eficácia | `indutor-forte` «↓ eficácia» (2) | coincide com EMA |
| Opioides: ↓ exposição (morfina −25 a −36%; fentanil semelhante) | esvaziamento gástrico | proposta `morfina, opioides` (1) | coincide com EMA |
| Sinvastatina/lovastatina > 40 mg | inibição do CYP3A4 | `sinvastatina` (2) | coincide com EMA. Faltam a lovastatina na `int` (está em `intx`) e a atorvastatina |
| Rosuvastatina ↑ | inibição da BCRP | proposta `rosuvastatina` | coincide com EMA |
| Digoxina: vigiar níveis | inibição da P-gp | `digoxina` (1) | coincide com EMA |
| Inibidores da P-gp (ciclosporina) ↑ ticagrelor (12.3) | P-gp | «a confirmar» no relatório EMA | coincide com EMA (RCM 4.5: ciclosporina ↑ AUC 2,8×). Reforça a inclusão. A gravidade é decisão do RG |
| Inibidores moderados do CYP3A (diltiazem): efeito menor (12.3) | CYP3A4 | não consta | coincide com EMA (RCM 4.5). Opcional para a Fase 3 |
| (anticoagulantes, AINE, ISRS; AAS > 100 mg) | — | na ficha / proposta | só na EMA/ficha na secção 7. No rótulo dos EUA o AAS > 100 mg está no aviso em caixa e em 5.x |

## 4. Síntese

| Classificação | N.º de itens | Exemplos |
|---|---|---|
| coincide com EMA (ficha ou proposta já cobre) | ~26 | quase todos os pares CYP3A4/P-gp/BCRP; opioides no prasugrel e no ticagrelor |
| coincide com EMA — **lacuna da ficha e das propostas** | 5 | clopidogrel: indutores do CYP2C19, opioides, ISRS, AINE; rivaroxabano: eritromicina + IR |
| só no DailyMed (mecanismo útil para a Fase 3) | 2 | dabigatrano: P-gp + IR como fator principal; separação das tomas |
| contradiz EMA (prevalece EMA) | 7 | dabigatrano: dronedarona/cetoconazol (UE contraindica), verapamilo; edoxabano: inibidores da P-gp sem redução nos EUA e rifampicina «evitar»; apixabano: indutores; ticagrelor: CYP3A4 forte (evitar vs contraindicado); edoxabano: antiagregantes «evitar» |
| só na EMA/ficha | 4 | ISRS/IRSN (apixabano, rivaroxabano); hemorragia no dabigatrano e no ticagrelor (no rótulo dos EUA está em 5.x, não em 7) |

Nenhuma das 7 contradições obriga a mudar a ficha. Em todas a ficha ou a proposta seguem a EMA. Servem só como **alerta**: um revisor que use o DailyMed sem esta regra poderia introduzir erros de dose (edoxabano, dabigatrano).

## 5. Vale a pena?

**Sim, como segunda leitura automática das interações, e só para isso.**

- **Ganho observado.** Neste teste o DailyMed encontrou **5 interações que estão no RCM da EMA mas escaparam à revisão anterior** (4 no clopidogrel e 1 no rivaroxabano). A secção 7 do SPL é curta e estruturada (7.1, 7.2…). Funciona como lista de verificação para ir depois procurar no RCM europeu, que é longo. Também confirma mecanismos (CYP2C19/CYP2C8 no clopidogrel, BCRP no ticagrelor e no rivaroxabano, ausência de interações por CYP no prasugrel). Isto ajuda a Fase 3 (vocabulário de alvos como `cyp3a4-forte`, `indutor-forte`, P-gp).
- **Tempo.** A extração é automática e rápida: cerca de 3 pedidos por fármaco (lista, XML, eventual 2.ª página), menos de 10 s por fármaco com pausas de 1,2 s, e um script de cerca de 20 linhas. A comparação com a ficha e a confirmação no RCM da EMA leva cerca de 5–10 min por ficha para um agente e 10–15 min para um revisor humano. Sem a lista do DailyMed, a mesma verificação exaustiva das secções 4.4/4.5 da EMA leva cerca de 20–30 min por ficha. **Estimativa: poupa 30–50% do tempo na parte de interações e aumenta a sensibilidade.** O DailyMed nunca substitui a leitura do RCM da EMA, porque cada item «novo» tem de ser confirmado lá.
- **Escala.** A API não tem chave e não se encontraram limites publicados. Pode correr em lote para todo o Prontuário. O passo que limita é o descarregamento dos RCM da EMA, que dá HTTP 429 com menos de cerca de 20 s entre pedidos.

**Limitações**

1. **As recomendações (graus e doses) divergem da UE.** Isso aconteceu em 7 itens. É obrigatório ignorar doses e graus do rótulo dos EUA e aplicar sempre a regra do RG.
2. **A secção 7 não esgota as interações.** Os riscos hemorrágicos aditivos estão por vezes em 5.x ou no aviso em caixa (dabigatrano, ticagrelor). Os dados quantitativos estão em **figuras (imagens)** em 12.3 (apixabano Fig. 2, rivaroxabano Fig. 3, edoxabano Fig. 12.1, ticagrelor Fig. 8) e não saem como texto.
3. **Escolher o rótulo certo exige critério.** Há dezenas de reembaladores e genéricos. Alguns titulares mudaram (o Effient passou da Lilly para a Cosette e o rótulo atual é de 2022). O Pradaxa tem setid diferentes para cápsulas e para granulado.
4. **Medicamentos sem equivalente nos EUA** (ou com DCI diferente) não têm rótulo. Para esses o método não ajuda.
5. **O estatuto de direitos de autor do texto do rótulo não está confirmado** (a página `nlm.nih.gov/copyright.html` está bloqueada nesta sessão). Usar só para conferência interna, sem copiar texto para as fichas.
6. O DailyMed avisa que o rótulo «in use» pode não coincidir com o aprovado mais recentemente (Drugs@FDA), e que a NLM não revê o conteúdo.

**Recomendação.** Integrar como passo opcional da revisão de interações. Em lote: o agente extrai a secção 7 e a 12.3 e lista os itens que faltam na ficha. Cada item só entra na ficha com citação do RCM da EMA. Antes de aplicar as propostas `int` do relatório EMA, juntar-lhes as 5 lacunas da secção 4, confirmadas na EMA: clopidogrel (indutores do CYP2C19, opioides, ISRS, AINE) e rivaroxabano (eritromicina + IR). A redação e a gravidade ficam para decisão do RG.
