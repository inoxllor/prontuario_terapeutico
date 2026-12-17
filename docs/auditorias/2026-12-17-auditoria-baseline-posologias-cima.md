# Auditoria de posologias — baseline estrutural e triagem CIMA

**Data:** 17-12-2026  
**Base auditada:** `main`, árvore `f4bbbcf22dcc3bc72b1f0fe4ec09ac1465e8075d`  
**Âmbito:** 22 ficheiros `edicao/g01.json` a `edicao/g22.json`.

> **Estado: auditoria clínica integral ainda não concluída.** Este relatório regista a verificação estrutural de todas as fichas e uma triagem clínica documental de um caso prioritário. A existência de uma posologia e de uma fonte não demonstra que a pauta esteja conforme com a ficha técnica aplicável. Nenhuma posologia foi automaticamente validada por este levantamento.

## 1. Resultado estrutural

Foram lidos e analisados os 22 ficheiros JSON. Todos foram interpretados como JSON válido.

| Grupo | Fichas | Posologia vazia/ausente | Sem URL em `rcm` | Sem `validada` |
|---|---:|---:|---:|---:|
| g01 | 55 | 0 | 3 | 18 |
| g02 | 75 | 0 | 1 | 5 |
| g03 | 60 | 0 | 0 | 0 |
| g04 | 25 | 0 | 0 | 3 |
| g05 | 21 | 0 | 0 | 1 |
| g06 | 23 | 0 | 1 | 1 |
| g07 | 16 | 0 | 0 | 1 |
| g08 | 34 | 0 | 1 | 2 |
| g09 | 20 | 0 | 1 | 1 |
| g10 | 10 | 0 | 1 | 1 |
| g11 | 5 | 0 | 0 | 0 |
| g12 | 13 | 0 | 1 | 1 |
| g13 | 17 | 0 | 0 | 0 |
| g14 | 3 | 0 | 0 | 0 |
| g15 | 14 | 0 | 0 | 0 |
| g16 | 15 | 0 | 0 | 0 |
| g17 | 11 | 0 | 1 | 1 |
| g18 | 16 | 0 | 1 | 1 |
| g19 | 3 | 0 | 0 | 0 |
| g20 | 2 | 0 | 0 | 0 |
| g21 | 3 | 0 | 0 | 3 |
| g22 | 8 | 0 | 0 | 8 |
| **Total** | **449** | **0** | **11** | **47** |

**Interpretação:**
- As 449 fichas têm atualmente texto não vazio em `pos`. Isto confirma cobertura textual, não correção, adequação, atualidade ou segurança clínica.
- 11 fichas não têm URL no campo `rcm`; 2 destas também não têm texto em `fonte`.
- 47 fichas não têm valor no campo `validada`. A ausência desse campo não prova que nunca tenham sido revistas, mas impede considerar a validação rastreável através do esquema atual.
- Os campos de proveniência variam: há fontes CIMA/AEMPS, EMA e fontes nacionais. A prioridade CIMA definida na política não foi demonstrada como cumprida para todas as fichas.

## 2. Fichas sem URL de RCM

| Grupo | ID | DCI | Observação |
|---|---|---|---|
| g01 | flucloxacilina | Flucloxacilina | Sem URL em `rcm` e sem texto em `fonte`; posologia existente carece de fonte rastreável no registo. |
| g01 | tinidazol | Tinidazol | Sem URL em `rcm` e sem texto em `fonte`; documento CIMA previamente localizado era prospecto, não ficha técnica. Não usar como fonte de posologia. |
| g01 | nitrofurantoina | Nitrofurantoína | Tem fonte nacional indicada no campo `fonte`, mas não URL CIMA no campo `rcm`; correspondência de formulação por confirmar. |
| g02 | tiocolquicosido | Tiocolquicosido | Sem URL em `rcm`; existe texto de fonte, requer confirmar se é ficha técnica oficial adequada. |
| g06 | sucralfato | Sucralfato | Sem URL em `rcm`; existe texto de fonte. |
| g08 | propiltiouracilo | Propiltiouracilo | Sem URL em `rcm`; existe texto de fonte. |
| g09 | nimesulida | Nimesulida | Sem URL em `rcm`; existe texto de fonte. |
| g10 | clemastina | Clemastina | Sem URL em `rcm`; existe texto de fonte. |
| g12 | gluconato-de-calcio | Gluconato de cálcio | Sem URL em `rcm`; existe texto de fonte. |
| g17 | anticorpos-antidigoxina | Fragmentos Fab antidigoxina | Sem URL em `rcm`; existe texto de fonte. |
| g18 | vacina-encefalite-carraca | Vacina contra a encefalite da carraça | Sem URL em `rcm`; existe texto de fonte. |

## 3. Caso prioritário: nitrofurantoína

Ficha atual: `edicao/g01.json`, ID `nitrofurantoina`. A apresentação descrita é «cáps. 50 e 100 mg (macrocristais)» e a fonte indicada é o RCM português de Furadantina MC 100 mg cápsulas, revisão 09-2025, sem URL registado.

A pesquisa CIMA encontrou, entre outros, documentos oficiais para:
- Furantoína 50 mg **comprimidos**, n.º de registo 22974: https://cima.aemps.es/cima/dochtml/ft/22974/FT_22974.html
- Furantoína 10 mg/ml **suspensão oral**, n.º de registo 34388: https://cima.aemps.es/cima/dochtml/ft/34388/FT_34388.html

A FT de comprimidos 50 mg descreve tratamento de cistite aguda não complicada em mulheres adultas, 50–100 mg de 8/8 h durante 5–7 dias, e população pediátrica específica. A FT também contraindica tratamentos prolongados contínuos (>7 dias) ou intermitentes e refere contraindicação com ClCr <45 ml/min, com ressalvas específicas em documentos CIMA para ClCr 30–44 ml/min.

**Decisão:** não transpor estes regimes para as cápsulas Furadantina MC. A forma nominal comprimido/cápsula não é, isoladamente, impeditiva nem prova equivalência. Porém, neste caso a ficha CIMA localizada não corresponde à apresentação macrocristalina/cápsula identificada no prontuário e as indicações/pautas documentadas não coincidem integralmente. A pauta atual da ficha inclui profilaxia/supressão prolongada e regimes que a FT CIMA localizada não suporta. Manter a ficha como **pendente de reconciliação**, sem apagar ou substituir doses até obter e comparar a FT específica da formulação nacional e, se aplicável, documentar diferenças de formulação/biodisponibilidade.

## 4. Política de equivalência de formas sólidas orais

Aplicar a decisão D24: comprimido e cápsula são formas potencialmente equivalentes para correspondência documental, nunca por simples semelhança nominal. Confirmar substância e sal, dose, libertação imediata/modificada, revestimento/gastrorresistência, composição relevante, biodisponibilidade, via, indicação e população. Quando a FT disponível não corresponde à formulação, não extrapolar a posologia.

## 5. Próximas fases obrigatórias para conclusão clínica

1. Obter o universo atualizado da CIMA e reconciliar medicamento, registo e apresentação; não usar a edição de 2012 como universo-alvo.
2. Para cada ficha, identificar todas as apresentações e vias abrangidas e ligar cada pauta à FT CIMA correspondente (secções 2, 3, 4.1 e 4.2).
3. Auditar separadamente adultos, pediatria/neonatos, insuficiência renal/hepática, gravidez e aleitamento, profilaxias, limites máximos, duração, dose de carga/manutenção e ajustes por indicação.
4. Registar divergências entre FT CIMA, RCM português/Infomed e EMA; CIMA é fonte principal de trabalho, mas não prova AIM/comercialização em Portugal.
5. Preencher proveniência explícita por apresentação e indicação, com data de revisão, e estado de validação clínica. Não converter ausência de evidência em dose presumida.
6. Rever primeiro fichas sem fonte/URL, sem validação rastreável e casos com apresentações múltiplas ou formulações especiais. Tinidazol, nitrofurantoína, gluconato de cálcio e ampicilina têm questões documentais já identificadas.
7. Só declarar conclusão quando todas as posologias ativas tiverem comparação documentada com FT adequada ou fonte oficial alternativa justificada, e revisão clínica final.

## 6. Limitações deste levantamento

Este baseline não é uma validação linha a linha das 449 posologias. Não confirma que as URLs atuais estejam acessíveis ou atualizadas, nem que as fichas técnicas citadas correspondam a todas as concentrações/formas de cada monografia. Também não confirma autorização ou comercialização em Portugal. As alterações clínicas devem ser propostas em lotes pequenos, com fontes e revisão explícitas; nenhuma posologia foi alterada por inferência neste relatório.
