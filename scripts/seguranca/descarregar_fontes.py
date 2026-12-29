#!/usr/bin/env python3
"""Descarrega o documento oficial citado em `rcm` das fichas sem fonte guardada, só para as conferências de segurança.

Guarda as secções 4.1–4.9 num JSON local (não vai para o repositório) e retoma onde ficou.
  python3 scripts/seguranca/descarregar_fontes.py fichas.json fontes.json.gz [--intervalo 0.5]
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
from pathlib import Path

R = Path(__file__).resolve().parent.parent
sys.path[:0] = [str(R), str(R / "infomed")]
from rcm import secoes  # noqa: E402
from verificar_posologia import ler_secoes, tem_fonte  # noqa: E402


def pdf_de(url: str) -> str:
    m = re.search(r"cima\.aemps\.es/.*?FT_(\w+)", url)
    if m:
        return f"https://cima.aemps.es/cima/pdfs/ft/{m[1]}/FT_{m[1]}.pdf"
    return url if re.match(r"https://(www\.ema\.europa\.eu|extranet\.infarmed\.pt)/", url) else ""


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("fichas")
    ap.add_argument("saida")
    ap.add_argument("--intervalo", type=float, default=0.5)
    a = ap.parse_args()
    p = Path(a.saida)
    d = json.loads(gzip.decompress(p.read_bytes())) if p.exists() else {}
    guard, falhas = ler_secoes(), []
    urls: dict = {v["url"]: v["secoes"] for v in d.values()}
    for f in json.loads(Path(a.fichas).read_text(encoding="utf-8")):
        u = pdf_de(f.get("rcm") or "")
        if not u or f["id"] in d or tem_fonte(guard.get(f["id"], {}).get("secoes", {})):
            continue
        s = urls.get(u, {})
        if not s:
            try:
                req = urllib.request.Request(u, headers={"user-agent": "Mozilla/5.0 (compatible; conferencia-bot)"})
                with urllib.request.urlopen(req, timeout=60) as r, tempfile.NamedTemporaryFile(suffix=".pdf") as tmp:
                    tmp.write(r.read())
                    tmp.flush()
                    s = secoes(Path(tmp.name))
            except Exception as e:  # noqa: BLE001 — uma falha não para as restantes
                falhas.append((f["id"], str(e)[:80]))
            time.sleep(a.intervalo)
        if tem_fonte(s):
            d[f["id"]] = {"url": u, "secoes": s}
            urls[u] = s
            if len(d) % 20 == 0:
                p.write_bytes(gzip.compress(json.dumps(d, ensure_ascii=False).encode()))
        else:
            falhas.append((f["id"], "sem secções"))
    p.write_bytes(gzip.compress(json.dumps(d, ensure_ascii=False).encode()))
    print(json.dumps({"guardadas": len(d), "falhas": falhas}, ensure_ascii=False))


if __name__ == "__main__":
    main()
