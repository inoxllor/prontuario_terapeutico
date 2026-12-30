# Integração das fontes de medicamentos

## Arquitetura

A integração é executada no processo de enriquecimento de monografias, mas cada fornecedor mantém um adaptador e um estado independente. O ficheiro `*.sources.json` é o sidecar de proveniência; o ficheiro de ficha continua a ser um rascunho e não recebe texto clínico importado automaticamente.

| Fonte | Adaptador | Uso permitido | Limites |
|---|---|---|---|
| AEMPS/CIMA | existente em `scripts/enriquecer-monografia.mjs` | Identidade do medicamento, registos, apresentações e ligação à FT; referência principal de trabalho para posologia | Espanha; verificar sempre registo, sal, forma, libertação, concentração, via, indicação e população |
| EMA PMS Public API | `scripts/fontes-regulatorias.mjs` | Identificação estruturada de medicamentos humanos, nomes, estado e dados FHIR R5 | Beta; OAuth2 obrigatório; conjunto público limitado; não substitui RCM nacional |
| RxNav/RxNorm/RxClass | existente | Normalização terminológica, conceitos RxCUI e classes ATC | Terminologia norte-americana; não determina posologia europeia |
| openFDA Drug Label | existente | Rótulos e secções de segurança como fonte complementar | EUA; informação não validada para uso clínico/produção; não substituir RCM europeu |
| INFARMED/Infomed | `scripts/fontes-regulatorias.mjs` | Consulta nacional quando existir endpoint oficial autorizado/configurado; caso contrário, ligação para pesquisa manual | Não foi identificada documentação pública oficial de API de pesquisa estável. Este adaptador não faz captura automatizada nem presume endpoint; a leitura automática do Infomed é feita à parte, em `scripts/infomed/` (D31, D59) |

## Credenciais e configuração

As credenciais devem ser guardadas em GitHub Actions Secrets, nunca no código, nos JSON de saída, nos logs ou em commits.

### EMA PMS Public API

Solicitar acesso à Public PMS API através do portal de gestão de contas EMA. A mensagem de provisionamento fornece Client ID, Client Secret, OAuth2 Token Endpoint e Scope.

Configurar os seguintes secrets do repositório:

- `EMA_PMS_CLIENT_ID`
- `EMA_PMS_CLIENT_SECRET`
- `EMA_PMS_TOKEN_URL`
- `EMA_PMS_SCOPE`

O token é obtido pelo fluxo OAuth2 Client Credentials e usado como Bearer token. O endpoint do token é o fornecido pela EMA para a conta; não assumir um URL fixo.

Documentação: https://api.pms.ema.europa.eu/public/v1/swagger

### openFDA

Opcional: pedir uma chave gratuita em https://open.fda.gov/apis/authentication/ e guardar como secret `OPENFDA_API_KEY`. Sem chave, o adaptador usa os limites públicos sem chave e regista os erros/limites devolvidos pela API.

### INFARMED

O Infomed continua a ser a referência nacional para o RCM dos medicamentos com AIM em Portugal. Não foi encontrada documentação oficial pública que defina uma API de pesquisa estável e autorizada. Por isso, o adaptador não inventa URLs nem faz scraping.

À parte deste adaptador, os scripts de `scripts/infomed/` leem o Infomed automaticamente, com pedidos espaçados e autorização escrita do Infarmed (D31, D59).

Se o INFARMED disponibilizar ao projeto um endpoint/API autorizado, configurar:

- `INFARMED_API_URL_TEMPLATE`: URL HTTPS que inclua `{query}`, por exemplo um template fornecido pelo próprio serviço;
- `INFARMED_API_TOKEN`: opcional, se o serviço exigir Bearer token.

Sem esse endpoint, o resultado fica como `manual_source_only` e inclui a ligação ao Infomed. A configuração só deve ser ativada após confirmação dos termos de utilização e autorização de acesso.

## Execução

GitHub Actions → **Enriquecer monografia (fontes API)** → Run workflow.

Parâmetros obrigatórios:
- DCI portuguesa;
- ATC a investigar;
- grupo farmacoterapêutico português.

Parâmetros opcionais: nome internacional e sinónimos de pesquisa.

A execução publica um artefacto com:
- `<slug>.rascunho.json`: ficha estrutural com secções clínicas por rever;
- `<slug>.rascunho.sources.json`: respostas, estados, URLs e proveniência de cada fonte.

A execução não altera `edicao/*.json`, `farmacos.json`, nem cria commits ou PRs automaticamente.

## Regras de reconciliação e segurança

1. A DCI portuguesa é a identidade local da monografia. Sinónimos e nomes internacionais são apenas termos de pesquisa.
2. Uma correspondência não é aceite apenas por semelhança textual. Confirmar substância e sal, associação e componentes, concentração, forma, libertação, via, indicação e população.
3. Comprimido/cápsula podem ser equivalentes em determinadas circunstâncias; a designação da forma, isoladamente, não decide. Libertação, revestimento, formulação, biodisponibilidade e dose têm de ser compatíveis.
4. CIMA mantém prioridade como fonte regulamentar de trabalho para posologias. EMA, RxNorm e openFDA são complementares. O Infomed/RCM português deve ser confrontado antes de publicar para uso em Portugal.
5. Nenhum texto de dose, indicação, contraindicação, interação ou segurança é copiado automaticamente para a monografia.
6. Resultados ausentes, não configurados, erros HTTP e diferenças entre reguladores permanecem explícitos; não equivalem a prova de inexistência.
7. Nenhuma ficha fica validada por ter sido encontrada numa API. Exige revisão humana qualificada e proveniência adequada.

## Referências técnicas

- CIMA REST API: https://www.aemps.gob.es/apps/cima/docs/CIMA_REST_API.pdf
- EMA PMS Public API e OpenAPI: https://api.pms.ema.europa.eu/public/v1/swagger
- RxNav APIs: https://lhncbc.nlm.nih.gov/RxNav/APIs/
- openFDA: https://open.fda.gov/apis/
- Infomed: https://extranet.infarmed.pt/INFOMED-fo/
