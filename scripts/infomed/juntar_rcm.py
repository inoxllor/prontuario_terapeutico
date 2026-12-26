#!/usr/bin/env python3
"""Aproveita os RCM do Infomed já descarregados num ramo por integrar (D40), para não os pedir outra vez.

Só traz os de fichas-rascunho que existem nesta cópia e ainda não têm RCM português guardado. As fichas
novas do ramo não entram aqui: rcm.py --novas volta a criá-las a partir da main.

  python3 scripts/infomed/juntar_rcm.py --ramo origin/bot/reconciliacao
"""
from __future__ import annotations

import argparse
import gzip
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from rcm import RAIZ, RASCUNHO, registar_fonte  # noqa: E402

SECOES = "docs/revisoes/infomed/secoes-infomed.json.gz"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--ramo", required=True)
    r = subprocess.run(["git", "show", f"{ap.parse_args().ramo}:{SECOES}"], capture_output=True, cwd=RAIZ)
    if r.returncode:
        print("ramo sem RCM guardados")
        return
    ramo = json.loads(gzip.decompress(r.stdout))
    atual = json.load(gzip.open(RAIZ / SECOES, "rt", encoding="utf-8"))
    rascunhos = {f["id"] for p in (RAIZ / "edicao").glob("g[0-9][0-9].json") for f in json.loads(p.read_text(encoding="utf-8"))
                 if not f.get("validada") and RASCUNHO.search(f.get("pos") or "")}
    novos = {i: d for i, d in ramo.items() if i in rascunhos and i not in atual}
    if novos:
        with gzip.open(RAIZ / SECOES, "wt", encoding="utf-8") as g:
            json.dump({**atual, **novos}, g, ensure_ascii=False, separators=(",", ":"))
        registar_fonte(novos)
    print(json.dumps({"rcm_aproveitados": len(novos)}))


if __name__ == "__main__":
    main()
