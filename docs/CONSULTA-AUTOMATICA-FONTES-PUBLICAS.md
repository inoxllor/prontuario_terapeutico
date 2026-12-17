# Consulta automática das fontes públicas

O workflow **Consulta automática de fontes públicas** percorre o catálogo em lotes de 30 DCI, diariamente, sem exigir preenchimento de parâmetros ou credenciais.

## Fontes consultadas automaticamente

- **CIMA/AEMPS**: pesquisa por nome do medicamento no endpoint oficial `GET /medicamentos?nombre=...&pagina=1`. É a fonte regulamentar principal de trabalho do projeto.
- **RxNav/RxNorm**: correspondências terminológicas por DCI.
- **openFDA**: metadados de rótulos norte-americanos. A chave `OPENFDA_API_KEY` é opcional; sem ela, usa-se a quota pública.

O lote é escolhido de forma determinística a partir do número da execução do workflow. Assim, as execuções agendadas avançam pelo catálogo sem exigir uma lista manual de DCI. Uma execução manual também é possível, sem inputs.

## Limites que não podem ser automatizados sem autorização

- **EMA PMS**: a API requer credenciais OAuth2 provisionadas pela EMA. Sem essas credenciais, não existe acesso autenticado que o workflow possa obter legitimamente em nome do titular.
- **INFARMED/Infomed**: não foi identificada uma API pública oficial de pesquisa com contrato técnico estável. O projeto não inventa endpoints nem faz scraping da interface.

## Saída e segurança

Cada execução publica um artefacto JSON com os resultados, URLs, códigos HTTP e estado individual de cada fonte. O artefacto tem retenção de 30 dias.

A consulta automática:
- não altera `edicao/*.json`, `farmacos.json` nem monografias;
- não copia texto de posologia, indicações, contraindicações ou advertências;
- não declara equivalência entre produtos;
- não prova AIM/comercialização em Portugal;
- não valida clinicamente qualquer ficha.

Os resultados são evidência para triagem e reconciliação. A identidade de cada medicamento exige confirmar substância/sal, concentração, forma, libertação, via, indicação e população. A posologia continua a exigir correspondência com a ficha técnica CIMA adequada e revisão clínica.

## Referências técnicas

- [API REST oficial CIMA/AEMPS](https://www.aemps.gob.es/apps/cima/docs/CIMA_REST_API.pdf) — parâmetros de pesquisa `nombre` e recurso `medicamentos`.
- [RxNav APIs](https://lhncbc.nlm.nih.gov/RxNav/APIs/).
- [openFDA APIs](https://open.fda.gov/apis/).
- [EMA PMS Public API](https://api.pms.ema.europa.eu/public/v1/swagger).
- [Infomed](https://extranet.infarmed.pt/INFOMED-fo/).
