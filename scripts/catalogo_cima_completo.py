#!/usr/bin/env python3
"""Descarrega todas as páginas CIMA de medicamentos e apresentações; não importa posologias."""
from __future__ import annotations
import argparse, gzip, json, sys, time
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
import requests

BASE = "https://cima.aemps.es/cima/rest"

def page(session, endpoint, number, retries):
    url = f"{BASE}/{endpoint}"
    for attempt in range(retries + 1):
        try:
            r = session.get(url, params={"pagina": number}, timeout=(15, 90))
            r.raise_for_status()
            data = r.json()
            if not isinstance(data, dict) or not isinstance(data.get("resultados"), list):
                raise ValueError(f"Resposta inválida: {endpoint}, página {number}")
            if int(data.get("pagina") or 0) != number:
                raise ValueError(f"Página devolvida incorreta: {endpoint}, {number}")
            return data
        except (requests.RequestException, ValueError):
            if attempt == retries:
                raise
            time.sleep(min(2 ** attempt, 30))
    raise RuntimeError("Estado inalcançável")

def download(session, endpoint, interval, retries):
    first = page(session, endpoint, 1, retries)
    total, size = int(first.get("totalFilas") or 0), int(first.get("tamanioPagina") or 0)
    if total <= 0 or size <= 0:
        raise RuntimeError(f"Paginação inválida: {endpoint}")
    pages = (total + size - 1) // size
    rows = list(first["resultados"])
    print(f"{endpoint}: {total} registos, {pages} páginas", flush=True)
    for n in range(2, pages + 1):
        time.sleep(interval)
        data = page(session, endpoint, n, retries)
        if int(data.get("totalFilas") or -1) != total:
            raise RuntimeError(f"totalFilas mudou durante a descarga: {endpoint}")
        rows.extend(data["resultados"])
        if n % 10 == 0 or n == pages:
            print(f"{endpoint}: {n}/{pages} páginas ({len(rows)}/{total})", flush=True)
    if len(rows) != total:
        raise RuntimeError(f"Descarga incompleta: {endpoint} ({len(rows)}/{total})")
    return rows, {"total_declarado": total, "total_recebido": len(rows), "tamanho_pagina": size, "paginas": pages}

def dump_gz(path, value):
    tmp = path.with_suffix(path.suffix + ".tmp")
    with gzip.open(tmp, "wt", encoding="utf-8") as f:
        json.dump(value, f, ensure_ascii=False, separators=(",", ":"))
        f.write("\n")
    tmp.replace(path)

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--saida", default="resultados/catalogo-cima")
    ap.add_argument("--intervalo", type=float, default=0.12)
    ap.add_argument("--retries", type=int, default=4)
    a = ap.parse_args()
    if a.intervalo < 0 or a.retries < 0:
        ap.error("intervalo/retries não podem ser negativos")
    s = requests.Session()
    s.headers.update({"User-Agent": "prontuario-terapeutico-catalogo/1.0", "Accept": "application/json"})
    output = Path(a.saida)
    output.mkdir(parents=True, exist_ok=True)
    all_rows, paging = {}, {}
    for endpoint in ("medicamentos", "presentaciones"):
        all_rows[endpoint], paging[endpoint] = download(s, endpoint, a.intervalo, a.retries)
    stamp = datetime.now(timezone.utc).isoformat()
    # Escrever só depois de ambas as descargas completas.
    for endpoint, filename in (("medicamentos", "medicamentos.json.gz"), ("presentaciones", "apresentacoes.json.gz")):
        dump_gz(output / filename, {"fonte": f"{BASE}/{endpoint}", "data_hora_utc": stamp,
                                    "paginacao": paging[endpoint], "resultados": all_rows[endpoint]})
    meds, pres = all_rows["medicamentos"], all_rows["presentaciones"]
    pa = Counter()
    vtms = set()
    for row in pres:
        for ingredient in row.get("principiosActivos") or []:
            if ingredient.get("nombre"):
                pa[ingredient["nombre"]] += 1
    for row in meds:
        if (row.get("vtm") or {}).get("nombre"):
            vtms.add(row["vtm"]["nombre"])
    summary = {
        "data_hora_utc": stamp, "fonte": "AEMPS/CIMA — API REST pública",
        "documentacao": "https://www.aemps.gob.es/apps/cima/docs/CIMA_REST_API.pdf",
        "nota": "Inventário de descoberta; não equivale a catálogo português nem valida posologias.",
        "paginacao": paging,
        "medicamentos": {"registos": len(meds), "nregistros_unicos": len({r.get("nregistro") for r in meds}),
                         "vtm_unicos": len(vtms), "registos_comerc": sum(r.get("comerc") is True for r in meds),
                         "registos_com_ft": sum(any(d.get("tipo") == 1 for d in (r.get("docs") or [])) for r in meds)},
        "apresentacoes": {"registos": len(pres), "codigos_nacionais_unicos": len({r.get("cn") for r in pres if r.get("cn")}),
                          "principios_ativos_distintos": len(pa),
                          "comercializadas": sum(r.get("comerc") is True for r in pres),
                          "nao_comercializadas": sum(r.get("comerc") is False for r in pres),
                          "com_estado_revogado": sum(bool((r.get("estado") or {}).get("rev")) for r in pres)},
        "principios_ativos_mais_frequentes": [{"nome": k, "apresentacoes": v} for k, v in pa.most_common(30)]
    }
    (output / "resumo.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERRO: inventário CIMA incompleto — {exc}", file=sys.stderr)
        raise
