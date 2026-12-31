#!/usr/bin/env python3
"""Verifica se as ligações `rcm` das fichas (FT da CIMA, RCM da EMA, DOI) ainda respondem.

Não altera fichas: escreve um relatório Markdown com as ligações partidas e um resumo JSON
na saída padrão. Um pedido de cada vez, com pausa por servidor (a EMA limita pedidos e
responde com uma página HTML «Sorry» em vez do PDF). Os RCM do Infomed e da EMA ficam de fora:
a vigilância semanal (scripts/rcm/vigiar.py, D60) já os lê e avisa quando falham ou perdem a AIM,
e à cadência que a EMA aceita eram mais de duas horas de pedidos repetidos.

Uso: python3 scripts/verificar_ligacoes.py --saida /tmp/ligacoes.md [--limite N]
"""
from __future__ import annotations

import argparse
import json
import re
import time
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import urlparse

RAIZ = Path(__file__).resolve().parent.parent
UA = "prontuario-terapeutico-ci (verificação semanal de ligações)"
PAUSA = {"www.ema.europa.eu": 15.0}
IGNORAR = re.compile(r"infarmed\.pt/|ema\.europa\.eu/pt/documents/product-information/")


def ligacoes() -> dict[str, list[str]]:
    """url → ids das fichas que a usam."""
    out: dict[str, list[str]] = {}
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        for f in json.loads(p.read_text(encoding="utf-8")):
            if f.get("rcm"):
                out.setdefault(f["rcm"], []).append(f["id"])
    html = (RAIZ / "index.html").read_text(encoding="utf-8")
    for m in re.finditer(r'\bid:"([^"]+)"[^\n]*?\brcm:"([^"]+)"', html):
        out.setdefault(m.group(2), []).append(m.group(1))
    return out


def testar(url: str) -> tuple[bool, str]:
    for metodo in ("HEAD", "GET"):
        req = urllib.request.Request(url, method=metodo, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                if metodo == "GET" and url.lower().endswith(".pdf") and not r.read(5).startswith(b"%PDF"):
                    return False, "não devolveu PDF (limite de pedidos ou página de erro)"
                return True, str(r.status)
        except urllib.error.HTTPError as e:
            if metodo == "HEAD" and e.code in (403, 405, 501):  # alguns servidores recusam HEAD
                continue
            if e.code == 403 and "doi.org/" in url:  # o DOI existe (senão seria 404); a editora recusa bots
                return True, "HTTP 403 da editora"
            return False, f"HTTP {e.code}"
        except Exception as e:  # noqa: BLE001
            if metodo == "HEAD":
                continue
            return False, type(e).__name__ + ": " + str(e)[:80]
    return False, "sem resposta"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--saida", required=True)
    ap.add_argument("--limite", type=int, default=0)
    a = ap.parse_args()
    todas = ligacoes()
    urls = [u for u in todas if not IGNORAR.search(u)]
    ignoradas = len(todas) - len(urls)
    if a.limite:
        urls = urls[: a.limite]
    partidas, ultimo = [], {}
    for i, u in enumerate(urls, 1):
        host = urlparse(u).hostname or ""
        espera = PAUSA.get(host, 0.5) - (time.time() - ultimo.get(host, 0))
        if espera > 0:
            time.sleep(espera)
        ok, estado = testar(u)
        if not ok:  # segunda tentativa antes de dar como partida
            time.sleep(PAUSA.get(host, 5.0))
            ok, estado = testar(u)
        ultimo[host] = time.time()
        if not ok:
            partidas.append((u, estado, todas[u]))
            print(f"[{i}/{len(urls)}] PARTIDA {u} ({estado})", flush=True)
    linhas = [f"Verificadas {len(urls)} ligações `rcm` das fichas ({ignoradas} do Infomed e da EMA são lidas pela vigilância dos RCM).", ""]
    if partidas:
        linhas += [f"**{len(partidas)} ligação(ões) não respondem.** Procurar a FT/RCM atual e corrigir a ficha (o bot não altera fichas).",
                   "", "| Ficha(s) | Ligação | Estado |", "|---|---|---|"]
        linhas += [f"| {', '.join(ids)} | {u} | {e} |" for u, e, ids in partidas]
    else:
        linhas.append("Todas as ligações responderam.")
    Path(a.saida).write_text("\n".join(linhas) + "\n", encoding="utf-8")
    print(json.dumps({"verificadas": len(urls), "partidas": len(partidas)}))


if __name__ == "__main__":
    main()
