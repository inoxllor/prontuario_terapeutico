# Integração do bot no repositório prontuario_terapeutico

## Ficheiros a adicionar

```
scripts/
  automacao.py
  enriquecer_cima.py
  preparar_fichas.py
  gerar_checklist.py
  aplicar_aprovados.py
  bot_infomed.py          # opcional, só uso local supervisionado
  run_pipeline.sh

.github/workflows/
  inventario-diario.yml
  aplicar-aprovados.yml

docs/
  PIPELINE.md

aprovados.exemplo.json
requirements-bot.txt      # ou juntar `requests` ao requirements/package do repo
```

## Passos

1. Copiar os ficheiros para a raiz do clone do repositório (manter a estrutura acima).
2. Garantir dependência Python: `requests` (e `playwright` só se for usar `bot_infomed.py` localmente).
3. Commit numa branch, abrir PR (texto sugerido abaixo).
4. Após merge em `main`, correr uma vez o workflow **Inventário diário** (Actions → Run workflow).
5. Criar a label `bot-inventario` (opcional).

## Texto sugerido para o PR de infraestrutura

**Título:** `chore(bot): pipeline de inventário, CIMA provisória, checklist e aprovação por PR`

**Corpo:**

```markdown
## O que é

Pipeline para identificar DCIs em falta, anexar **fonte provisória CIMA** (só links/metadados), gerar templates de fichas **sem conteúdo clínico** e uma checklist de revisão (MD + JSON). A aprovação é por PR (`aprovados.json`); após o merge as fichas são aplicadas a `edicao/` ou `farmacos.json`.

## O que não faz

- Não preenche indicações, posologia, CI, EA, etc.
- Não marca fichas como `validada`.
- Não acede automaticamente ao Infomed (termos de utilização; captura continua supervisionada em `scripts/bot_infomed.py`).

## Como usar depois do merge

1. Actions → **Inventário diário** → Run workflow (ou esperar o cron).
2. Ver checklist em `resultados/checklist/checklist_revisao.md` (branch `bot/inventario-automatico` ou artefactos).
3. Rever/preencher fichas em `resultados/fichas_pendentes/`.
4. Abrir PR de conteúdo com as fichas + `aprovados.json` (ver `aprovados.exemplo.json`).
5. Merge → workflow **Aplicar fichas aprovadas** atualiza os dados e corre `npm run validar`.

Documentação: `docs/PIPELINE.md`.
Local: `bash scripts/run_pipeline.sh`.
```

## Teste local rápido

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements-bot.txt
bash scripts/run_pipeline.sh --sem-cima   # ou sem --sem-cima para chamar a CIMA
```
