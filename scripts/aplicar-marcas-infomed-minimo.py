#!/usr/bin/env python3
"""Aplica marcas Infomed com diff mínimo (só campo marcas)."""
import json, re
from pathlib import Path
raiz = Path(__file__).resolve().parent.parent
mapa = json.loads((raiz / "scripts/marcas-infomed-2026-12-15.json").read_text(encoding="utf-8"))
n = 0
for path in sorted((raiz / "edicao").glob("g*.json")):
    text = path.read_text(encoding="utf-8")
    orig = text
    for id_, new in mapa.items():
        pattern = re.compile(
            rf'("id"\s*:\s*"{re.escape(id_)}".*?"marcas"\s*:\s*")([^"]*)(")',
            re.DOTALL,
        )
        def repl(m, new=new):
            return m.group(1) + new + m.group(3)
        text, k = pattern.subn(repl, text, count=1)
        n += k
    if text != orig:
        path.write_text(text, encoding="utf-8")
        print(path.name)
print(f"linhas marcas actualizadas: {n}")
