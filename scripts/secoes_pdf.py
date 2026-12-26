#!/usr/bin/env python3
"""Secções 4.x a partir do PDF oficial, para fichas-rascunho sem texto guardado.

A API segmentada da CIMA vem vazia em alguns medicamentos que têm a FT em PDF. Também lê o RCM em
português da EMA das associações com medicamento centralizado (EMA_PT: id → nome no endereço da EMA).
Só usa o registo da própria ficha; as fichas montadas por componentes não têm FT própria na CIMA.

  python3 scripts/secoes_pdf.py [--aplicar]
"""
from __future__ import annotations

import argparse
import gzip
import json
import re
import sys
import tempfile
import time
import urllib.request
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent / "infomed"))
from rcm import secoes  # noqa: E402
from traduzir_rascunhos_gemini import RAIZ, e_rascunho  # noqa: E402
from verificar_posologia import ler_secoes, tem_fonte  # noqa: E402

EMA_PT = {"acido-alendronico-colecalciferol": ("Fosavance", "fosavance"),
          "aliscireno-hidroclorotiazida": ("Rasilez HCT", "rasilez-hct")}
SAIDA = {"cima": RAIZ / "docs/revisoes/cima/secoes-pdf.json.gz", "ema": RAIZ / "docs/revisoes/ema/secoes-pdf.json.gz"}


def alvo(f: dict) -> tuple[str, str, str] | None:
    """(origem, nome, url) do PDF da própria ficha."""
    if f["id"] in EMA_PT:
        nome, slug = EMA_PT[f["id"]]
        return "ema", nome, f"https://www.ema.europa.eu/pt/documents/product-information/{slug}-epar-product-information_pt.pdf"
    m = re.match(r"Ficha técnica (.+?) \(AEMPS/CIMA, Espanha, nreg (\w+)\)", f.get("fonte") or "")
    return ("cima", m.group(1), f"https://cima.aemps.es/cima/pdfs/ft/{m.group(2)}/FT_{m.group(2)}.pdf") if m else None


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--aplicar", action="store_true")
    a = ap.parse_args()
    guardadas, novas, faltam = ler_secoes(RAIZ), {"cima": {}, "ema": {}}, []
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        for f in json.loads(p.read_text(encoding="utf-8")):
            if not e_rascunho(f) or tem_fonte(guardadas.get(f["id"], {}).get("secoes", {})):
                continue
            t = alvo(f)
            s: dict = {}
            if t:
                try:
                    req = urllib.request.Request(t[2], headers={"user-agent": "prontuario-terapeutico-bot"})
                    with urllib.request.urlopen(req, timeout=60) as r, tempfile.NamedTemporaryFile(suffix=".pdf") as tmp:
                        tmp.write(r.read())
                        tmp.flush()
                        s = secoes(Path(tmp.name))
                except Exception as e:  # noqa: BLE001
                    print(f"  {f['id']}: {e}", file=sys.stderr)
                time.sleep(2)
            if tem_fonte(s):
                novas[t[0]][f["id"]] = {"origem": t[0], "nome": t[1], "url": t[2], "consultado": date.today().strftime("%d-%m-%Y"), "secoes": s}
                print(f"PDF: {f['id']} ← {t[1]} (4.2 com {len(s['4.2'])} caracteres)")
            else:
                faltam.append(f["id"])
    if a.aplicar:
        for o, d in novas.items():
            if d:
                antes = json.load(gzip.open(SAIDA[o], "rt", encoding="utf-8")) if SAIDA[o].exists() else {}
                with gzip.open(SAIDA[o], "wt", encoding="utf-8") as g:
                    json.dump({**antes, **d}, g, ensure_ascii=False, separators=(",", ":"))
        for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):  # proveniência da EMA na ficha
            txt = orig = p.read_text(encoding="utf-8")
            m = re.search(r"\{\n( *)\"", txt)
            k = len(m.group(1)) if m else 0
            for f in json.loads(txt):
                d = novas["ema"].get(f["id"])
                antigo = json.dumps(f, ensure_ascii=False, indent=k)
                if d and antigo in txt:
                    novo = {**f, "fonte": f"RCM em português de {d['nome']} (EMA), consultado em {d['consultado']}. " + (f.get("fonte") or ""), "rcm": d["url"]}
                    txt = txt.replace(antigo, json.dumps(novo, ensure_ascii=False, indent=k), 1)
            if txt != orig:
                json.loads(txt)
                p.write_text(txt, encoding="utf-8")
    print(json.dumps({"novas": sum(map(len, novas.values())), "sem_fonte": faltam}, ensure_ascii=False))


if __name__ == "__main__":
    main()
