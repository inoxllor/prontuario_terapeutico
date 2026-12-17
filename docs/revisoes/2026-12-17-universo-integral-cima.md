# Universo de medicamentos: catálogo integral CIMA

**Decisão de âmbito (17/12/2026):** a edição do Prontuário Terapêutico de 2012 deixa de ser usada como universo-alvo. O universo de descoberta passa a ser o catálogo integral da CIMA/AEMPS, consultado diretamente através da API REST pública. A edição de 2012 pode continuar como referência histórica/editorial, mas não limita a cobertura.

## Porque a reconciliação antiga era insuficiente

O inventário anterior de 901 entradas resultava da comparação entre as fichas existentes e as entradas em falta na 11.ª edição do Prontuário Terapêutico. Não era um inventário integral de medicamentos. A API CIMA disponibiliza endpoints paginados distintos para medicamentos (/medicamentos) e apresentações (/presentaciones). Na consulta de referência desta revisão, sem filtros, devolveu 25 585 registos de medicamentos e 42 145 apresentações. Os números variam com as atualizações e serão registados em cada execução.

## Rotina integral

scripts/catalogo_cima_completo.py descarrega todas as páginas dos dois endpoints, sem filtros, e valida o total declarado/recebido, número de página e estabilidade de totalFilas. A execução falha se algum endpoint não for descarregado integralmente.

O workflow Catálogo integral CIMA corre semanalmente e também pode ser iniciado manualmente. Publica um artefacto comprimido durante 90 dias:
- medicamentos.json.gz: registos de medicamentos, estado, VTM, vias, forma, dose e documentos associados, conforme devolvido pela API;
- apresentacoes.json.gz: apresentações/códigos nacionais, princípios ativos, quantidades, estado e comercialização;
- resumo.json: totais, substâncias, VTM, comercialização, FT associadas e paginação.

O catálogo bruto não é commitado no repositório, para evitar snapshots grandes e commits desnecessários.

## Como transformar o catálogo em cobertura do prontuário

A fase seguinte é reconciliar o catálogo com as fichas do site, ligando princípio ativo e sal, associações, forma farmacêutica, libertação, concentração, apresentação, via, indicação, população, estado de autorização, comercialização e revogação. O relatório deve identificar:
- substâncias/associações CIMA sem ficha;
- substâncias com ficha, mas sem cobertura de formas/vias relevantes;
- apresentações com FT e sem FT;
- registos revogados, suspensos, não comercializados ou sem estado claro;
- duplicados, sais e associações que exijam revisão manual;
- fichas do prontuário sem correspondência CIMA.

Não criar automaticamente uma monografia por cada registo/apresentação: várias marcas, genéricos e embalagens podem corresponder à mesma substância e âmbito clínico. A unidade editorial é uma monografia por âmbito clínico coerente, com apresentações e vias delimitadas.

## Limites regulatórios e clínicos

- CIMA/AEMPS é a fonte regulamentar principal de trabalho por decisão do utilizador, mas é o regulador espanhol.
- Presença na CIMA não demonstra AIM, comercialização ou disponibilidade em Portugal.
- Estado de autorização, revogação e campo comerc são atributos distintos.
- Ter FT associada não prova que a apresentação seja adequada à ficha em revisão.
- O catálogo é uma base de descoberta e cobertura, não uma fonte de posologia por si só. Cada pauta exige leitura da FT exata e confirmação de princípio ativo/sal, concentração, forma, libertação, via, indicação e população.
- Se não existir FT CIMA adequada, procurar fonte regulamentar oficial alternativa e documentar a razão. Não preencher lacunas por analogia.
- Medicamentos veterinários, dispositivos, suplementos, cosméticos e substâncias de investigação sem estatuto de medicamento humano devem ser classificados separadamente, não misturados com monografias terapêuticas humanas.

## Fonte técnica

AEMPS, documentação oficial CIMA REST API: https://www.aemps.gob.es/apps/cima/docs/CIMA_REST_API.pdf

Endpoints:
- https://cima.aemps.es/cima/rest/medicamentos?pagina=1
- https://cima.aemps.es/cima/rest/presentaciones?pagina=1
