#!/usr/bin/env bash
# Pipeline local: reconciliação com o PT → CIMA provisória → templates → checklist
# Uso (na raiz do repositório):
#   bash scripts/run_pipeline.sh
#   bash scripts/run_pipeline.sh --sem-cima

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

SAIDA="${SAIDA:-resultados}"
INTERVALO="${INTERVALO:-0.35}"
COM_CIMA=1

for arg in "$@"; do
  case "$arg" in
    --sem-cima) COM_CIMA=0 ;;
    --saida=*) SAIDA="${arg#*=}" ;;
    --intervalo=*) INTERVALO="${arg#*=}" ;;
    -h|--help)
      echo "Uso: bash scripts/run_pipeline.sh [--sem-cima] [--saida=DIR] [--intervalo=SEG]"
      exit 0
      ;;
  esac
done

mkdir -p "$SAIDA"

echo "==> 1/4 Reconciliação com o PT (DCI em falta por grupo)"
node scripts/reconciliar.mjs --json "$SAIDA/reconciliacao.json" > "$SAIDA/reconciliacao.md"
python - "$SAIDA" <<'PY'
import json, sys
s = sys.argv[1]
rec = json.load(open(f"{s}/reconciliacao.json"))
linhas = [{"dci": p["dci"], "codigo": p["cod"], "grupo": int(g)}
          for g, v in rec["emFalta"].items() for t in ("simples", "associacoes") for p in v[t]]
json.dump(linhas, open(f"{s}/inventario_pendentes.json", "w"), ensure_ascii=False, indent=1)
print(len(linhas), "DCI em falta")
PY

if [[ "$COM_CIMA" -eq 1 ]]; then
  echo "==> 2/4 Enriquecer com CIMA (fonte provisória)"
  python scripts/enriquecer_cima.py \
    --inventario "$SAIDA/inventario_pendentes.json" \
    --saida "$SAIDA/inventario_enriquecido.json" \
    --intervalo "$INTERVALO"
else
  echo "==> 2/4 CIMA saltado (--sem-cima)"
  cp "$SAIDA/inventario_pendentes.json" "$SAIDA/inventario_enriquecido.json"
fi

echo "==> 3/4 Templates de fichas"
python scripts/preparar_fichas.py \
  --inventario "$SAIDA/inventario_enriquecido.json" \
  --saida "$SAIDA/fichas_pendentes"

echo "==> 4/4 Checklist (MD + JSON)"
python scripts/gerar_checklist.py \
  --inventario "$SAIDA/inventario_enriquecido.json" \
  --saida "$SAIDA/checklist"

echo
echo "Concluído."
echo "  Checklist:  $SAIDA/checklist/checklist_revisao.md"
echo "  Templates:  $SAIDA/fichas_pendentes/"
echo "  Inventário: $SAIDA/inventario_enriquecido.json"
echo
echo "Próximo passo humano:"
echo "  1. Rever a checklist e as fichas"
echo "  2. Abrir PR com as fichas revistas + aprovados.json"
echo "  3. Após merge, o workflow aplicar-aprovados atualiza edicao/ ou farmacos.json"
