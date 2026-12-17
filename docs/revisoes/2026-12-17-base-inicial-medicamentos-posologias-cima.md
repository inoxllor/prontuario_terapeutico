# Base inicial de medicamentos e posologias CIMA

A base inicial deve partir do universo integral de medicamentos CIMA e incluir a posologia regulamentar sempre que exista FT com secção 4.2. Não basta um catálogo de nomes, princípios ativos ou apresentações.

A API REST AEMPS fornece catálogo paginado, detalhe por número de registo (princípios ativos, apresentações, forma, vias, dose e documentos) e conteúdo segmentado da FT. O script `scripts/extrair_posologias_cima.py` percorre cada registo e recolhe a secção 4.2 original em HTML, preservando URL e data da FT, sem resumir, traduzir, normalizar ou inventar posologias.

O workflow publica `base-posologias-cima.jsonl.gz`, com um registo por número CIMA, metadados clínico-regulamentares e conteúdo original da secção 4.2. Inclui estados explícitos para sem FT, secção inexistente ou erros. Mantém checkpoint para retoma de execuções interrompidas.

A secção 4.2 é específica do medicamento, forma/apresentação, via, indicação e população da FT. Não se colapsam registos diferentes automaticamente. A etapa seguinte é normalizar para campos pesquisáveis mantendo texto integral e referência da FT, com revisão e correspondência exata.

«Todos» significa todos os registos devolvidos pelo endpoint integral de medicamentos CIMA na data da extração, incluindo estados regulamentares distintos. Estado de autorização, comercialização e existência de FT são registados separadamente. Registos sem FT/secção 4.2 permanecem como lacunas explícitas, nunca recebem posologia inventada.

CIMA/AEMPS é o regulador espanhol; esta base não prova AIM, comercialização ou disponibilidade em Portugal. Fonte técnica: https://www.aemps.gob.es/apps/cima/docs/CIMA_REST_API.pdf (endpoint `docSegmentado/contenido/1`, parâmetros `nregistro` e `seccion=4.2`).