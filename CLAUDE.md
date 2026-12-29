# Prontuário Terapêutico — contexto de desenvolvimento para Claude

Este ficheiro é o ponto de entrada para qualquer sessão Claude que trabalhe neste repositório. Atualizar quando decisões, arquitetura, pipelines ou estado de execução mudarem. A documentação especializada continua a ser a fonte de detalhe.

## Regras de colaboração
- Escrever em português de Portugal.
- O Claude pode analisar, implementar, testar, documentar, abrir PRs e acompanhar GitHub Actions; não substitui a revisão clínica humana.
- Não fazer push direto para main/master. Trabalhar em branch e PR.
- O responsável autorizou automerge para PRs deste trabalho depois de todos os checks obrigatórios passarem. Preferir squash.
- Não fazer merge manual se automerge falhar. Confirmar sempre merged=true e merged_at; merge_commit_sha isolado não prova integração.
- Não guardar segredos, tokens, dados de doentes ou credenciais no repositório, issues, logs ou commits.
- Antes de alterar, ler este ficheiro e os documentos relevantes. Verificar sempre o estado atual do GitHub; este contexto pode ficar desatualizado.

## Poupança de créditos (prioritário)
O responsável paga uma subscrição limitada. O Claude fica para o raciocínio clínico, a arquitetura e as decisões; o trabalho mecânico vai primeiro para ferramentas gratuitas, e o Claude só assume quando estas não chegam ou esgotaram a quota.

Ordem de trabalho:
1. **Scripts e CI (custo zero):** validação de JSON, ids repetidos, campos obrigatórios e formato do ajuste renal estão em `scripts/validar-dados.mjs` e `scripts/lib/dados.mjs`, corridos pelo `testes.yml` junto com `tsc --noEmit`, vitest e Playwright. Uma verificação repetitiva nova entra nesses scripts, não fica a ser feita à mão pelo Claude.
2. **Dados da CIMA por bot:** pesquisa, escolha da FT e descarga das secções 4.x fazem-se com `scripts/reconciliar.mjs --inventario` → `scripts/enriquecer_cima.py --secoes` (ou o workflow `inventario-diario.yml`). O Claude não consulta a API ficha a ficha nem copia texto que o bot já guardou; trabalha sobre o JSON gerado. Assim o catálogo cresce para além das fichas iniciais da v1 sem gastar créditos na recolha.
3. **Revisão de PRs:** o PR-Agent (Qodo com Gemini, `pr-agent.yml`) revê primeiro (grátis). O Claude só trata os comentários dele que se confirmem e o que exigir juízo clínico. O CodeRabbit foi retirado a 17-12-2026 (D30).
4. **Rascunhos e pesquisa simples:** preferir outro modelo gratuito (por exemplo Gemini, ver `GEMINI.md`) ou o próprio bot; o Claude revê o resultado em vez de o escrever de raiz.
5. **Claude:** decisões clínicas, conflitos entre fontes, arquitetura e revisão final.

Regras de sessão:
- Modelo: `.claude/settings.json` usa `opusplan` (Opus para planear, Sonnet para executar). Mudar para Opus só em raciocínio clínico difícil ou arquitetura; tarefas de rotina ficam no Sonnet.
- Sem subagentes em paralelo, salvo pedido explícito do responsável. Agentes de revisão usam Sonnet ou Haiku (ver `.claude/agents/`).
- Ler só o necessário: no `index.html` usar `rg -n` e ler a janela à volta (`const PT` é uma linha enorme, `const B` tem uma ficha por linha); em `edicao/*.json` e `atc.json` localizar pelo `id`.
- Depois de uma falha de testes, voltar a correr só os testes que falharam; não repetir uma bateria que passou sem alterações entretanto.
- Lotes grandes num só PR em vez de muitos PRs pequenos: cada ronda de revisão custa créditos.
- Pedidos agrupados: juntar várias tarefas numa só mensagem/sessão; cada tópico novo relê o contexto.
- Tópicos curtos: para um assunto novo, abrir uma conversa nova em vez de continuar uma longa (cada resposta relê o histórico).
- Capturas de ecrã, maquetes e verificações visuais só em decisões de design; no resto bastam os testes (Playwright/axe).

Automação gratuita já ligada (D26):
- `gemini-traducao.yml` (4 vezes por dia, e manual; D38, D39; merge automático com o segredo `BOT_TOKEN`, D41): o Gemini, ou uma das reservas gratuitas de `scripts/modelos_ia.py` se ele ficar sem quota, resume as fichas-rascunho com fonte guardada; `scripts/verificar_posologia.py` confere cada uma com a fonte e recusa as que falham; tudo se acumula num só PR (`gemini/posologia`), marcado `traducao-automatica`. O Claude só trata as recusadas 3 vezes (`docs/cobertura/posologia-tentativas.json`), as sem fonte e as dúvidas do RG. Auditoria das publicadas: `python3 scripts/verificar_posologia.py`; fila: `python3 scripts/traduzir_rascunhos_gemini.py --fila`.
- Fichas novas (D56): `scripts/fontes_comercializados.py` guarda o RCM das substâncias comercializadas sem ficha e escreve `docs/cobertura/em-espera.json`; o tradutor liberta-as por ordem (`scripts/fichas_em_espera.py`) e só entram em `edicao/` já com texto. Não acrescentar rascunhos vazios à mão.
- `pr-agent.yml`: revisor grátis (PR-Agent da Qodo com Gemini) em cada PR; comandos `/review`, `/ask`, `/improve` nos comentários.
- `cima-alteracoes.yml` (semanal): issue com as fichas cuja FT mudou na CIMA; `ema-novidades.yml` (mensal): novidades da EMA.
- `reconciliacao-integral.yml` (semanal, prioridade, D29): reconciliar → CIMA → associações por componentes (`rascunho-componentes`) → RCM em português da EMA (`rascunho-ema`) → Infomed (D31) → triagem → relatório `docs/cobertura/cobertura.md`, num só PR (`bot/reconciliacao`, D40).
- Infomed (D31, acesso automático autorizado pelo Infarmed, confirmado pelo RG): `scripts/infomed/catalogo.py` (catálogo por subgrupo), `sincronizar.mjs` (marcas/apresentações das fichas não validadas, relatório `docs/infomed/sincronizacao.md`) e `rcm.py` (RCM português para fichas-rascunho e fichas novas `rascunho-infomed`). Nunca altera fichas validadas. DCI relevante = lista do PT menos `docs/cobertura/excluidas.json` (com motivo). Cobertura ≠ validação.
- `gemini-interacoes.yml` (semanal): o Gemini propõe `int` a partir da secção 4.5, só com alvos do vocabulário (`interacoes-automaticas`), em PR; cada uma é conferida com a fonte por `scripts/verificar_interacoes.py` (D55).
- `ligacoes-partidas.yml` (semanal): issue com as ligações `rcm` que deixaram de responder. `.github/dependabot.yml`: atualizações de npm, ações e pip.
- Bots que acrescentam fichas usam `scripts/atualizar-total-fichas.mjs` e `scripts/versoes.mjs --atualizar`.
- Revisão clínica por lotes (D34): `revisao-lote.yml` abre um issue `revisao-clinica` com checklist; o RG marca e comenta `/validar`; `revisao-validar.yml` aplica `validada`/`revisor` às marcadas e abre PR. O Claude só trata as correções que o RG deixar em comentário.
- Nada clínico fica validado sem o RG.

## Objetivo do produto
Prontuário clínico de medicamentos para prática clínica em Portugal:
- Site: https://inoxllor.github.io/prontuario_terapeutico/
- Repositório: https://github.com/inoxllor/prontuario_terapeutico
Não é publicação oficial nem substitui RCM, avaliação clínica ou decisão de prescrição. A edição de 2012 foi uma base editorial inicial, não define o universo-alvo atual.

Objetivo de dados: construir uma base abrangente a partir do catálogo integral CIMA, extrair posologias da secção 4.2 das fichas técnicas aplicáveis e reconciliar/normalizar essa informação para as monografias. Cada medicamento deve ter posologia de trabalho inicial rastreável, sem inventar valores quando a fonte adequada não existe.

## Documentação obrigatória
Ler conforme a tarefa:
1. CLINICAL_SAFETY.md — segurança clínica e fontes.
2. docs/DECISOES.md — decisões técnicas/editoriais, incluindo D24.
3. docs/PIPELINE.md — pipeline de dados.
4. ARCHITECTURE.md — arquitetura.
5. DATA_MODEL.md — modelo e campos das monografias.
6. ROADMAP.md — fases e backlog.
7. TESTING.md — testes e gates.
8. docs/PROBLEMAS_CONHECIDOS.md — limitações conhecidas.
9. GEMINI.md, .gemini/styleguide.md e .github/copilot-instructions.md — instruções para outros agentes.

Relatórios prioritários:
- docs/revisoes/2026-12-17-universo-integral-cima.md
- docs/revisoes/2026-12-17-base-inicial-medicamentos-posologias-cima.md
- docs/revisoes/2026-12-17-primeiro-lote-cima-posologias.md
- docs/revisoes/2026-12-17-equivalencia-formas-orais-nitrofurantoina.md
- docs/revisoes/2026-12-17-flucloxacilina-discrepancias-posologia.md
- docs/revisoes/2026-12-17-propiltiouracilo-hpra.md
- docs/revisoes/2026-12-16-fontes-12-fichas-posologia.md
- docs/revisoes/2026-12-16-auditoria-ajustes-renais-hepaticos.md
- docs/revisoes/2026-12-15-auditoria-posologia.md

## Política de fontes e posologias — decisão prioritária
CIMA/AEMPS é a fonte regulamentar principal de trabalho para descobrir medicamentos, apresentações e elaborar/rever posologias. Esta decisão foi confirmada pelo responsável e formalizada na documentação do projeto. Não repetir automaticamente a política antiga do README que coloca o Infomed como única referência principal.

Hierarquia operacional:
1. FT CIMA/AEMPS que corresponda exatamente ao medicamento, apresentação e formulação.
2. Se não existir FT CIMA adequada ou não cobrir apresentação/indicação/população, procurar fonte regulamentar oficial alternativa (EMA, HPRA ou autoridade nacional competente), documentando a razão.
3. Confrontar com RCM português/Infomed e documentação EMA quando acessíveis, registando diferenças nacionais/europeias. CIMA é fonte principal de elaboração; RCM português é essencial para confirmar a situação em Portugal.
4. Literatura e fontes secundárias servem para contexto e descoberta, não substituem fonte regulamentar adequada.

Regras:
- CIMA é o regulador espanhol. Uma FT CIMA não prova AIM, comercialização ou disponibilidade em Portugal. Nunca chamar-lhe RCM português.
- Confirmar princípio ativo e sal, concentração/dose, forma farmacêutica, libertação, revestimento/gastrorresistência, via, indicação, população e apresentação. Registar número de registo CIMA e versão/data da FT.
- Não extrapolar posologia entre formulações, vias, concentrações, perfis de libertação ou populações.
- Comprimido e cápsula são formas potencialmente equivalentes, não equivalentes por definição. D24 exige confirmar substância/sal, dose, libertação, revestimento, formulação e biodisponibilidade, além de via, indicação e população. A diferença nominal, isoladamente, não confirma nem exclui equivalência.
- Distinguir indicação, população, dose, frequência, duração, via, limites, ajustes renal/hepático, pediatria/neonatos e instruções de administração.
- Se a FT for omissa, ambígua, incompleta ou inadequada, não completar por inferência. Registar lacuna e estado de revisão.
- Separar posologia terapêutica autorizada de protocolos de ensaio. Substâncias em investigação não devem parecer medicamentos com indicação autorizada.
- Toda a posologia ativa deve ter proveniência rastreável: fonte, URL, registo, secção, versão/data, apresentação, âmbito e estado de revisão.
- Não declarar validada sem revisão humana explícita. Não inventar doses, contraindicações, interações, referências, estados regulatórios ou resultados.

## CIMA: catálogo e extração da secção 4.2
PR #75 foi integrada em main em 17-12-2026 (merge commit fe2fc50836bf4d573307b838dc71627207663314). Inclui:
- scripts/catalogo_cima_completo.py: inventário sem filtros dos endpoints de medicamentos e apresentações, com paginação/totais, snapshots comprimidos e resumo.
- scripts/extrair_posologias_cima.py: consulta detalhe de cada registo e obtém secção 4.2 da FT (tipo de documento 1), preserva HTML original, metadados e estados explícitos de falha/ausência; checkpoint JSONL para retoma.
- .github/workflows/catalogo-cima-integral.yml: execução agendada e manual; publica artefactos.

A API CIMA não fornece toda a posologia como campo estruturado. A secção 4.2 é obtida da FT segmentada. Endpoint documentado: docSegmentado/contenido/1?nregistro=...&seccion=4.2; tipoDoc 1 = Ficha Técnica.

Artefactos previstos: medicamentos.json.gz, presentaciones.json.gz, resumo.json, base-posologias-cima.jsonl.gz, resumo de extração e checkpoint JSONL.

Limites:
- Extração bruta não é monografia pronta nem validação clínica.
- Registos sem FT, sem secção 4.2, erros de API ou metadados incompletos permanecem identificados como lacunas.
- Não importar automaticamente todos os registos para a interface. Medir cobertura, deduplicar, reconciliar apresentações e mapear indicação/formulação/população primeiro.
- Artefacto GitHub Actions não significa que os dados estejam integrados no site.
- O catálogo antigo de 901 correspondências era apenas reconciliação com a edição de 2012, não universo completo.

## Estado de trabalho conhecido em 17-12-2026
Verificado no GitHub:
- PR #70 — política de fontes com CIMA como principal: integrada.
- PR #71 — primeiro lote CIMA (ampicilina e arteméter/lumefantrina; tinidazol mantido sem alteração por falta de FT adequada): integrada.
- PR #72 — equivalência oral e auditoria da nitrofurantoína: integrada. A FT CIMA Furantoína 50 mg comprimidos não demonstra equivalência com cápsulas macrocristalinas 50/100 mg; não transportar pauta.
- PR #73 — propiltiouracilo com FT HPRA: integrada; fonte estrangeira e revisão clínica/RCM PT pendentes.
- PR #74 — auditoria de flucloxacilina: integrada sem alterar doses; pesquisa não identificou FT CIMA adequada. Cloxacilina foi excluída por ser substância diferente.
- PR #75 — catálogo integral CIMA e extração da secção 4.2: integrada. A integração do código não comprova que o workflow completo já foi executado nem que a base esteja na interface.
Estas PRs não significam que todas as posologias estejam clinicamente validadas.

Exemplos de decisões:
- Ampicilina e arteméter/lumefantrina atualizados com FT CIMA específicas, revisão clínica pendente.
- Tinidazol: não alterar até obter FT adequada; prospecto não substitui FT.
- Nitrofurantoína: não importar pauta de comprimidos para cápsulas macrocristalinas sem prova de equivalência.
- Flucloxacilina: discrepâncias por apresentação/população; não alterar sem FT exata ou fonte oficial adequada.
- Propiltiouracilo: atualização baseada em HPRA; confirmar RCM PT.

## Dados existentes e auditorias
- Monografias por grupo em edicao/gNN.json; fármacos partilhados em farmacos.json. Confirmar modelo atual em DATA_MODEL.md.
- Auditoria estrutural de 17-12-2026: 449 fichas nos 22 ficheiros edicao/g01.json a edicao/g22.json; todas tinham pos não vazio. Duas sem campos fonte/rcm nessa verificação: flucloxacilina e tinidazol.
- Isto comprova presença de texto, não correção, adequação de formulação, completude nem validação clínica.
- Campos pos, ir, ih e ped preenchidos não garantem qualidade nem proveniência.
- Repetir auditorias contra SHA atual antes de usar números como estado atual.

## Estrutura técnica e pontos de entrada
- index.html: aplicação v1.
- edicao/gNN.json: monografias por grupo.
- farmacos.json: fármacos partilhados acrescentados.
- app/: aplicação v2 (React + TypeScript + Vite + Tailwind).
- app/src/domain/: domínio e lógica clínica da v2.
- tests/unit/v2/: testes unitários v2.
- tests/e2e/: testes Playwright.
- scripts/validar-dados.mjs: validação estrutural.
- versoes.json + scripts/versoes.mjs: versão, data e autor de cada ficha publicada (correr `VERSOES_AUTOR="Nome" node scripts/versoes.mjs --atualizar` depois de alterar fichas). A v2 lê as fichas no esquema v2, convertidas no build por scripts/extrair-base.mjs (D27); os ficheiros de origem ficam em v1.
- scripts/metricas.mjs: métricas.
- scripts/montar-site.mjs: montagem/publicação.
- scripts/catalogo_cima_completo.py e scripts/extrair_posologias_cima.py: pipeline CIMA.
- .github/workflows/: CI, publicação, Lighthouse, EMA, CIMA e automações.

Antes de modificar estrutura, consultar ARCHITECTURE.md, DATA_MODEL.md e docs/PIPELINE.md. Preservar paridade funcional/clínica entre v1 e v2 quando aplicável. Identificar sempre a fonte de verdade e o processo de geração antes de alterar dados.

## Desenvolvimento e gates
Comandos documentados no README/TESTING; confirmar scripts no package.json antes de usar:
npm ci
npm run validar
npx tsc --noEmit
npm test -- --run
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
npm run test:all

Não abrir PR com gates falhados. Registar testes efetivamente executados e resultados. Lighthouse móvel e testes obrigatórios devem passar antes de automerge; verificar conflitos, reviews e regras de branch. Não assumir sucesso quando um workflow está queued ou in_progress.

## Próximos passos prioritários
1. Confirmar no GitHub Actions se o workflow Catálogo integral CIMA foi executado após a PR #75; se não, executar manualmente.
2. Avaliar execução, duração, paginação, taxa de erros e cobertura da secção 4.2. Usar checkpoints para retomar sem perder progresso.
3. Produzir relatório por estado: registos com FT/4.2 extraída, sem FT, sem 4.2, erros de detalhe/secção e apresentações sem ligação.
4. Reconciliar catálogo com monografias por substância, sal, forma, dose, via e população; separar duplicados, associações, apresentações e estados de autorização.
5. Definir modelo normalizado de posologias e proveniência; não despejar HTML bruto nas monografias públicas.
6. Priorizar posologias sem fonte, discrepâncias e apresentações não correspondentes (incluindo flucloxacilina, tinidazol e nitrofurantoína).
7. Só depois importar lotes para a interface, com testes, relatório de diferenças e revisão clínica humana.

## Manutenção deste contexto
- Atualizar estado de PRs/workflows e próximos passos quando houver alterações relevantes.
- Registar decisões duradouras em docs/DECISOES.md e atualizar documentos especializados, não apenas este ficheiro.
- Não usar números históricos como atuais; anotar data e SHA da auditoria.
- Este ficheiro é contexto operacional, não fonte clínica primária. Em caso de divergência, prevalecem FT/RCM oficiais aplicáveis, política aprovada e relatórios específicos mais recentes.
