# Prontuário Terapêutico: contexto para o Claude

Prontuário clínico de medicamentos para a prática clínica em Portugal. Site: https://inoxllor.github.io/prontuario_terapeutico/ · Não é publicação oficial nem substitui o RCM ou a decisão clínica. O objetivo é cobrir os medicamentos comercializados em Portugal (D52), cada um com posologia rastreável até à fonte.

Escrever em português de Portugal. Este ficheiro é contexto operacional, não fonte clínica. Se divergir de `docs/DECISOES.md`, vale a decisão mais recente; avisar o RG da divergência.

## Segurança clínica
- Só o RG valida fichas. Não preencher `validada` nem `revisor`, nem declarar uma ficha validada.
- Não inventar doses, contraindicações, interações, referências, estados regulatórios ou resultados. Se a fonte for omissa, ambígua, incompleta ou inadequada, não completar por inferência: registar a lacuna e o estado de revisão. Se a fonte se contradisser, seguir D42.
- Não extrapolar posologia entre formulações, vias, concentrações, perfis de libertação ou populações.
- Comprimido e cápsula não são equivalentes nem diferentes só pelo nome: confirmar substância e sal, dose, libertação, revestimento, formulação, biodisponibilidade, via, indicação e população (D24). Exemplo: a pauta dos comprimidos de nitrofurantoína não serve para as cápsulas macrocristalinas.
- Confirmar princípio ativo e sal, dose, forma, libertação, revestimento, via, indicação, população e apresentação. Na CIMA, registar o número de registo e a versão/data da FT.
- Distinguir indicação, população, dose, frequência, duração, via, limites, ajustes renal e hepático, pediatria/neonatos e instruções de administração.
- Toda a posologia ativa tem fonte, URL, registo, secção, versão/data, apresentação, âmbito e estado de revisão.
- Separar posologia autorizada de protocolos de ensaio. Uma substância em investigação não pode parecer ter indicação autorizada.
- Texto preenchido, cobertura e testes a passar não são validação clínica.
- Não guardar segredos, tokens, credenciais nem dados de doentes no repositório, issues, logs ou commits.

## Fontes da posologia
A CIMA/AEMPS é a fonte principal para elaborar e rever posologias (D59).
1. FT da CIMA que corresponda exatamente ao medicamento, apresentação e formulação.
2. Se não existir ou não cobrir a apresentação, indicação ou população: outra fonte regulamentar oficial (EMA, HPRA ou autoridade nacional competente), documentando a razão.
3. RCM português (Infomed): confrontar sempre que exista, porque é ele que confirma a situação em Portugal. Nas fichas-rascunho e nas DCI sem ficha prevalece sobre a FT da CIMA (D31).
4. Literatura e fontes secundárias: só contexto e descoberta.

O Infomed pode ser lido automaticamente, com autorização do Infarmed (D31, D59). Usar os scripts de `scripts/infomed/`, que espaçam os pedidos.

Registar as diferenças entre fontes.

Exceções já decididas: plantas (D32), não comercializados em Portugal (D37), folheto informativo (D45), indice.eu (D46).

A CIMA é o regulador espanhol: uma FT da CIMA não prova AIM, comercialização ou disponibilidade em Portugal e nunca se chama «RCM português». Um prospecto não substitui a FT.

## Poupança de créditos
A subscrição é limitada. O Claude fica para o raciocínio clínico, conflitos entre fontes, arquitetura e revisão final; o resto vai primeiro para ferramentas gratuitas:
1. **Scripts e CI.** Uma verificação repetitiva nova entra em `scripts/validar-dados.mjs`, não se faz à mão.
2. **Bots de recolha.** Trabalhar sobre o JSON já guardado em `docs/revisoes/`; não consultar a API da CIMA ficha a ficha.
3. **PR-Agent** (Gemini) revê primeiro cada PR. Tratar só os comentários que se confirmem e os que exijam juízo clínico.
4. **Rascunhos:** o Gemini escreve, o Claude revê.

Em cada sessão:
- Opus só para raciocínio clínico difícil ou arquitetura; Sonnet na rotina. Agentes de revisão em Sonnet ou Haiku. Sem subagentes em paralelo, salvo pedido do RG.
- `index.html` e `edicao/*.json` têm linhas enormes: procurar com `rg -n` ou pelo `id`, sem ler o ficheiro inteiro.
- Depois de uma falha, repetir só os testes que falharam.
- Lotes grandes num só PR. Para um assunto novo, sugerir uma conversa nova.
- Capturas de ecrã e maquetes só em decisões de design.

## Bots: o que o Claude não deve duplicar
Os horários e passos estão em `.github/workflows/`; as razões em `docs/DECISOES.md`.
- **Posologias** (`gemini-traducao.yml`, D38, D39, D41): PR único `gemini/posologia`, com merge automático do que passa a conferência. O Claude trata só as recusadas 3 vezes (`docs/cobertura/posologia-tentativas.json`), as sem fonte e as dúvidas do RG. Fila: `python3 scripts/traduzir_rascunhos_gemini.py --fila`. Auditoria das publicadas: `python3 scripts/verificar_posologia.py`.
- **Fichas novas** (D56): vêm da lista `docs/cobertura/em-espera.json` e só entram em `edicao/` já com texto. Não acrescentar rascunhos vazios à mão.
- **Reconciliação** (`reconciliacao-integral.yml`, D29, D31, D40): PR único `bot/reconciliacao`. Nunca altera fichas validadas. Resultado em `docs/cobertura/cobertura.md`. Uma DCI só se exclui em `docs/cobertura/excluidas.json`, com motivo.
- **Interações** (`gemini-interacoes.yml`, D55): propostas conferidas com a secção 4.5.
- **Revisão clínica** (`revisao-lote.yml`, D34): o RG marca e comenta `/validar`. O Claude trata só as correções que o RG deixar em comentário.
- **Vigilância dos RCM** (`vigiar-rcm.yml`, D60, D61): lê os documentos das fichas todas as semanas e abre um issue com o antes e o depois. As mudanças que não tornam a ficha mais permissiva entram por PR automático, e uma ficha validada volta a não validada até o RG a confirmar (D61); as outras esperam que o RG as marque e comente `/aplicar`. O Claude trata só as «a mudar à mão» que o RG pedir. Texto atual de um RCM, sem ir ao site: `git fetch origin dados/rcm && git worktree add /tmp/rcm FETCH_HEAD`, depois `python3 scripts/rcm/vigiar.py --arquivo /tmp/rcm --mostrar <id> --seccao 4.2`.
- **Outra vigilância** (`ema-novidades.yml`, `ligacoes-partidas.yml`): abrem issues.
- **Catálogo integral CIMA** (`catalogo-cima-integral.yml`): publica artefactos, que não estão integrados no site. A extração da 4.2 é texto bruto: não importar em massa sem deduplicar e mapear indicação, formulação e população.

Um bot que acrescente fichas corre `scripts/atualizar-total-fichas.mjs` e `scripts/versoes.mjs --atualizar`.

## Alterar dados e código
- As fichas estão em `edicao/gNN.json`, em `farmacos.json` e na `const B` do `index.html` (v1). O mesmo `id` não se repete entre ficheiros.
- A v1 continua publicada em `/v1/`. A v2 (`app/`) lê as mesmas fichas, convertidas no build (D27): editar os ficheiros de origem, nunca o resultado. Manter a paridade funcional e clínica entre as duas, quando aplicável.
- Depois de alterar fichas: `VERSOES_AUTOR="Nome" node scripts/versoes.mjs --atualizar`.
- Norma da posologia: `DATA_MODEL.md` (D48). Princípio ativo e não marca nos campos clínicos (D51).

## Terminado quando
- Passam `npm run validar`, `npx tsc --noEmit`, `npm test -- --run`, `npm run build` e `npm run test:e2e`. Da primeira vez: `npm ci` e `npx playwright install --with-deps chromium`.
- O PR sai de uma branch, nunca de um push para a main, e diz que testes foram corridos e com que resultado. O Lighthouse é informativo (`TESTING.md`).
- O RG autorizou automerge, de preferência squash, depois de passarem os checks obrigatórios e de verificados conflitos e reviews. Se o automerge falhar, não fazer merge manual. Um workflow `queued` ou `in_progress` ainda não passou.
- A integração confirma-se com `merged=true` e `merged_at`; `merge_commit_sha` sozinho não prova nada.
- As decisões duradouras ficam em `docs/DECISOES.md`. Este ficheiro só muda quando muda uma regra, não para registar estado, PRs ou contagens.

## Ler conforme a tarefa
| Tarefa | Documento |
|---|---|
| Conteúdo clínico | `CLINICAL_SAFETY.md`, `DATA_MODEL.md` |
| Porquê de uma regra | `docs/DECISOES.md` |
| Estrutura do código | `ARCHITECTURE.md` |
| Testes | `TESTING.md` |
| Dados e bots | `docs/PIPELINE.md`, `docs/PROBLEMAS_CONHECIDOS.md` |
| Fases e prioridades | `ROADMAP.md` |
| Um fármaco com discrepâncias | procurar o nome em `docs/revisoes/` |
