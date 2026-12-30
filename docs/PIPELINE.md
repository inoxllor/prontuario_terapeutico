# Pipeline de inventário, CIMA provisória, checklist e aprovação por PR

## Objectivos

1. Identificar DCIs sem ficha com conteúdo clínico.
2. Enriquecer com **fonte provisória CIMA** (link FT + metadados) — sem preencher campos clínicos.
3. Gerar templates de fichas + **checklist** (Markdown + JSON).
4. Aprovação humana via **PR** com `aprovados.json`.
5. Após merge, aplicar automaticamente as fichas a `edicao/` ou `farmacos.json` e validar.

## Regras

- Nunca inventar texto clínico.
- A CIMA é a fonte principal de elaboração (D59); o RCM do Infomed confronta-se sempre que exista e prevalece nas fichas-rascunho (D31).
- `revisao_clinica: pendente` e `_workflow.estado: nao-validada` até revisão humana.
- O Infomed é lido automaticamente por `scripts/infomed/`, com autorização do Infarmed (D31, D59).

## Fluxo

```
edicao/ + farmacos.json
        │
        ▼
automacao.py              → inventário de pendentes
        │
        ▼
enriquecer_cima.py        → rcm_provisorio + fonte CIMA
        │
        ▼
preparar_fichas.py        → templates (campos clínicos = placeholder)
        │
        ▼
gerar_checklist.py        → checklist_revisao.md + .json
        │
        │  (humano)
        ▼
PR com fichas revistas + aprovados.json
        │
        ▼ (merge em main)
aplicar_aprovados.py      → edicao/gNN.json ou farmacos.json
        │
        ▼
npm run validar + deploy do site
```

## Scripts

| Script | Função | Cloud? |
|--------|--------|--------|
| `scripts/automacao.py` | Inventário | Sim |
| `scripts/enriquecer_cima.py` | Fonte provisória CIMA | Sim |
| `scripts/preparar_fichas.py` | Templates | Sim |
| `scripts/gerar_checklist.py` | Checklist MD+JSON | Sim |
| `scripts/aplicar_aprovados.py` | Aplicar após aprovação | Sim (no merge) |
| `scripts/bot_infomed.py` | Captura supervisionada Infomed | Não |

## Aprovação por PR

No PR inclua (raiz ou `resultados/`):

```json
{
  "aprovados": ["amoxicilina", "cefadroxil"],
  "revisor": "RG",
  "data": "2026-12-14",
  "notas": "Confirmado no Infomed / aceite CIMA provisória com ressalvas X"
}
```

Os `id`s devem corresponder aos ficheiros em `resultados/fichas_pendentes/<id>.json`.

Após o merge, o workflow `aplicar-aprovados.yml`:
1. Lê `aprovados.json`
2. Faz upsert em `edicao/gNN.json` (ou `farmacos.json`)
3. Corre `npm run validar`
4. Faz commit das alterações e arquiva o `aprovados.json` processado

## Execução local completa

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements-bot.txt

python scripts/automacao.py \
  --catalogo edicao/ --existentes farmacos.json \
  --saida resultados --consultar-cima

python scripts/enriquecer_cima.py \
  --inventario resultados/inventario_pendentes.json \
  --saida resultados/inventario_enriquecido.json

python scripts/preparar_fichas.py \
  --inventario resultados/inventario_enriquecido.json \
  --saida resultados/fichas_pendentes

python scripts/gerar_checklist.py \
  --inventario resultados/inventario_enriquecido.json \
  --saida resultados/checklist

# Depois da revisão humana:
python scripts/aplicar_aprovados.py \
  --aprovados aprovados.json \
  --fichas-dir resultados/fichas_pendentes \
  --dry-run   # remover --dry-run para gravar
```

## Activar no repositório GitHub

1. Os ficheiros já estão no repositório após este PR.
2. Garantir `requirements-bot.txt` (incluído).
3. Após merge em `main`, correr uma vez o workflow “Inventário diário” manualmente.
