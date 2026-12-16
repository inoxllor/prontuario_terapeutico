# Reconciliação das entradas em falta com a CIMA — 16/12/2026

## Universo revisto

A reconciliação mais recente disponível no repositório, executada em 16/12/2026, leu 492 fichas ativas e comparou-as com 1 308 entradas da 11.ª edição do Prontuário Terapêutico (2012). Identificou 610 DCI simples sem ficha no grupo correspondente e 291 associações sem ficha, num total de **901 entradas**. Das 610 DCI simples, 71 já têm ficha noutro grupo; são casos de arrumação/formulação a rever, não novas fichas automáticas.

## Resultado do cruzamento CIMA

| Resultado automático | Entradas |
|---|---:|
| Total em falta | 901 |
| Correspondência CIMA selecionada | 321 |
| Registo CIMA assinalado como revogado | 26 |
| Correspondência sem indicação de revogação no resultado consultado | 295 |
| Sem correspondência selecionada | 580 |

A seleção é automatizada por princípio ativo/VTM e compatibilidade de via. O estado «não assinalado como revogado» **não prova** que o medicamento esteja atualmente autorizado ou comercializado em Espanha, muito menos em Portugal. Os 580 sem correspondência não são prova de inexistência: podem exigir sinónimos, revisão manual de sais, associações, grafias, formas ou pesquisa noutros reguladores.

O manifesto integral por DCI, grupo, código, registo CIMA, nome de medicamento, URL da ficha técnica, data do documento e estado de revogação está em [inventario-cima-901.json](./2026-12-16-inventario-cima-901.json).

## Fichas criadas nesta PR (primeiro lote): neomicina e ofloxacina

Foi criada a monografia `neomicina` em `edicao/g01.json`, usando a FT CIMA/AEMPS da **Neomicina Salvat 500 mg comprimidos**, registo 45462, com documento datado de 07/08/2026.

- Âmbito da fonte: comprimidos orais de 500 mg; não extrapolado a outras formas.
- Indicações e posologia: apenas descontaminação intestinal pré-operatória e hiperamonemia/encefalopatia hepática em adultos, conforme secção 4.2.
- População pediátrica: a FT consultada recomenda não utilizar abaixo dos 18 anos.
- Insuficiência renal: a FT não fornece pauta numérica; a ficha não inventa ajuste.
- Estado: fonte regulamentar estrangeira provisória; revisão clínica e confirmação do RCM português/Infomed pendentes.
- A ficha não afirma que esta apresentação tenha AIM ou comercialização em Portugal.

Fonte primária: https://cima.aemps.es/cima/dochtml/ft/45462/FT_45462.html

### Neomicina
Foi criada a monografia `neomicina` em `edicao/g01.json`, usando a FT CIMA/AEMPS da **Neomicina Salvat 500 mg comprimidos**, registo 45462, com documento datado de 07/08/2026.

- Âmbito: comprimidos orais de 500 mg; não extrapolado a outras formas.
- Indicações/posologia: descontaminação intestinal pré-operatória e hiperamonemia/encefalopatia hepática em adultos, conforme secção 4.2.
- Pediatria: a FT recomenda não utilizar abaixo dos 18 anos.
- Insuficiência renal: sem pauta numérica na FT; não foi inventado ajuste.
- Estado: fonte regulamentar estrangeira provisória; revisão clínica e confirmação do RCM português/Infomed pendentes.
- Não se afirma AIM/comercialização em Portugal.

Fonte primária: https://cima.aemps.es/cima/dochtml/ft/45462/FT_45462.html

### Ofloxacina
Foi criada a monografia `ofloxacina` em `edicao/g01.json`, usando a FT CIMA/AEMPS **OFLOVIR 200 mg comprimidos**, registo 59653, com documento datado de 20/06/2025.

- Âmbito: comprimidos orais de 200 mg; não extrapolado a formas oftálmicas ou outras apresentações.
- Posologia separada por indicação e duração, conforme secção 4.2; inclui ajuste renal numérico e limite na insuficiência hepática grave.
- Mantidas as restrições de utilização da FT: adultos, indicações limitadas e utilização apenas quando outras opções antibacterianas recomendadas não sejam apropriadas em determinadas infeções.
- Estado: fonte regulamentar estrangeira provisória; revisão clínica e confirmação do RCM português/Infomed pendentes.
- Não se afirma AIM/comercialização em Portugal.

Fonte primária: https://cima.aemps.es/cima/dochtml/ft/59653/FT_59653.html

## Limites e próximos passos

Esta PR **não importa 295 monografias incompletas nem cria 580 fichas sem fonte**. Para cada correspondência CIMA é ainda necessário ler as secções 4.1–4.9, verificar apresentação, concentração, forma, via, indicação e população e redigir a ficha com proveniência. As 26 correspondências revogadas devem ser substituídas por uma fonte vigente ou ficar em revisão. As 580 sem correspondência exigem pesquisa por sinónimos/associações e, depois, fontes regulatórias alternativas.

A API CIMA é um serviço REST público da AEMPS que disponibiliza pesquisa de medicamentos e documentos técnicos; a documentação oficial descreve os parâmetros de princípio ativo e o acesso às secções/documentos da ficha técnica. Isto permite localizar fontes, mas não substitui a validação de cada monografia.