#!/usr/bin/env python3
"""Traz para a cópia atual as fichas já resumidas que esperam merge no ramo do tradutor (D38).

O tradutor parte sempre da main. Sem isto, refazia todos os dias as fichas do PR ainda por
integrar. Copia ficha a ficha (só as que na main continuam por redigir), por isso não há
conflitos de merge, e volta a conferi-las com a fonte antes de as aceitar.

  python3 scripts/juntar_pendentes.py --ramo origin/gemini/posologia
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from traduzir_rascunhos_gemini import CAMPOS, RAIZ, TENTATIVAS, e_rascunho  # noqa: E402
from verificar_posologia import ler_secoes, nome_completo, verificar  # noqa: E402


def do_ramo(ramo: str, caminho: str) -> str | None:
    r = subprocess.run(["git", "show", f"{ramo}:{caminho}"], capture_output=True, text=True, cwd=RAIZ, encoding="utf-8")
    return r.stdout if r.returncode == 0 else None


def juntar_tags(main: str, ramo: str) -> str:
    """Etiquetas do ramo mais as que entretanto entraram na main (p. ex. `qt`, D43)."""
    lista = [x.strip() for x in f"{ramo or ''},{main or ''}".split(",") if x.strip()]
    return ", ".join(dict.fromkeys(lista))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--ramo", required=True)
    a = ap.parse_args()
    secoes, juntas, recusadas = ler_secoes(RAIZ), [], []
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        outro = do_ramo(a.ramo, f"edicao/{p.name}")
        if not outro:
            continue
        pend = {f["id"]: f for f in json.loads(outro) if "traducao-automatica" in (f.get("tags") or "")}
        txt = p.read_text(encoding="utf-8")
        m = re.search(r"\{\n( *)\"", txt)
        k = len(m.group(1)) if m else 0
        for f in json.loads(txt):
            n = pend.get(f["id"])
            if not n or not e_rascunho(f):
                continue
            antigo = json.dumps(f, ensure_ascii=False, indent=k)
            if antigo not in txt or verificar(n, secoes.get(f["id"], {}).get("secoes", {}), nome_completo(f, secoes.get(f["id"], {})))["erros"]:
                recusadas.append(f["id"])
                continue
            novo = {**f, **{c: n[c] for c in (*CAMPOS, "tags", "fonte") if c in n}}
            novo["tags"] = juntar_tags(f.get("tags", ""), n.get("tags", ""))
            txt = txt.replace(antigo, json.dumps(novo, ensure_ascii=False, indent=k), 1)
            juntas.append(f["id"])
        json.loads(txt)
        p.write_text(txt, encoding="utf-8")
    t = do_ramo(a.ramo, str(TENTATIVAS.relative_to(RAIZ)))
    if t:
        atual = json.loads(TENTATIVAS.read_text(encoding="utf-8")) if TENTATIVAS.exists() else {}
        TENTATIVAS.write_text(json.dumps({**atual, **json.loads(t)}, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")
    print(json.dumps({"juntas": len(juntas), "recusadas": recusadas}, ensure_ascii=False))


if __name__ == "__main__":
    main()
