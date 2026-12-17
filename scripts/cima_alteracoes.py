#!/usr/bin/env python3
"""Lista as fichas cuja FT da CIMA mudou desde uma data (registroCambios).

Lê o n.º de registo da ligação `rcm` das fichas (…/dochtml/ft/<nreg>/…) e
cruza com https://cima.aemps.es/cima/rest/registroCambios?fecha=dd/mm/aaaa.
Escreve Markdown (para o corpo de uma issue) em --saida; não altera fichas.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
API = "https://cima.aemps.es/cima/rest/registroCambios"
RE_FT = re.compile(r"cima\.aemps\.es/cima/dochtml/ft/(\d+)/")


def fichas_com_ft() -> dict:
    out: dict = {}
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        for f in json.loads(p.read_text(encoding="utf-8")):
            m = RE_FT.search(f.get("rcm") or "")
            if m:
                out.setdefault(m.group(1), []).append((f["id"], f.get("validada")))
    html = (RAIZ / "index.html").read_text(encoding="utf-8")
    for linha in html.splitlines():
        m, i = RE_FT.search(linha), re.search(r'\bid:"([^"]+)"', linha)
        if m and i:
            v = re.search(r'\bvalidada:"([^"]+)"', linha)
            out.setdefault(m.group(1), []).append((i.group(1), v.group(1) if v else None))
    return out


def cambios(desde: str, intervalo: float):
    pagina = 1
    while True:
        url = API + "?" + urllib.parse.urlencode({"fecha": desde, "pagina": pagina})
        with urllib.request.urlopen(url, timeout=60) as r:
            d = json.load(r)
        for x in d.get("resultados") or []:
            yield x
        if pagina * (d.get("tamanioPagina") or 200) >= (d.get("totalFilas") or 0):
            return
        pagina += 1
        time.sleep(intervalo)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dias", type=int, default=7)
    ap.add_argument("--saida", required=True)
    ap.add_argument("--intervalo", type=float, default=0.3)
    a = ap.parse_args()
    desde = (dt.date.today() - dt.timedelta(days=a.dias)).strftime("%d/%m/%Y")
    nossas = fichas_com_ft()
    achados: dict = {}
    for c in cambios(desde, a.intervalo):
        n = str(c.get("nregistro"))
        if n in nossas and "ft" in (c.get("cambio") or []):
            data = dt.datetime.fromtimestamp((c.get("fecha") or 0) / 1000, dt.timezone.utc).strftime("%d-%m-%Y")
            achados[n] = (c.get("nombre"), data)
    linhas = [f"Fichas cuja ficha técnica (FT) mudou na CIMA desde {desde} ({len(achados)} registos).", "",
              "Gerado por `scripts/cima_alteracoes.py`. Rever as secções 4.x alteradas; nada foi mudado nas fichas.", ""]
    if achados:
        linhas += ["| Ficha(s) | Validada | Medicamento CIMA | Data | FT |", "|---|---|---|---|---|"]
        for n, (nome, data) in sorted(achados.items()):
            ids = ", ".join(f"`{i}`" for i, _ in nossas[n])
            val = ", ".join(v or "não" for _, v in nossas[n])
            linhas.append(f"| {ids} | {val} | {nome} | {data} | https://cima.aemps.es/cima/dochtml/ft/{n}/FT_{n}.html |")
    Path(a.saida).write_text("\n".join(linhas) + "\n", encoding="utf-8")
    print(json.dumps({"desde": desde, "fichas_ft": len(nossas), "alteradas": len(achados)}))


if __name__ == "__main__":
    main()
