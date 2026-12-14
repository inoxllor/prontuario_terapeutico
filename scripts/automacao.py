#!/usr/bin/env python3
"""Inventário de DCIs em falta + consulta CIMA (API pública).
Nunca preenche conteúdo clínico.
"""
from __future__ import annotations

import argparse
import csv
import json
import re
import time
import unicodedata
from pathlib import Path
from urllib.parse import quote

import requests


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", str(s)).encode("ascii", "ignore").decode().casefold()
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def entries(obj):
    if isinstance(obj, list):
        for x in obj:
            yield from entries(x)
    elif isinstance(obj, dict):
        if any(k in obj for k in ("dci", "nome", "name", "id")):
            yield obj
        else:
            for v in obj.values():
                yield from entries(v)


def load(path: str | Path) -> list[dict]:
    p = Path(path)
    files = sorted(p.rglob("*.json")) if p.is_dir() else [p]
    found = []
    for f in files:
        try:
            data = json.loads(f.read_text(encoding="utf-8"))
        except (ValueError, UnicodeError, OSError):
            continue
        for x in entries(data):
            name = x.get("dci") or x.get("nome") or x.get("name")
            if name:
                found.append(
                    {
                        "dci": name,
                        "id": x.get("id") or "",
                        "codigo": str(x.get("cod") or x.get("sub") or x.get("codigo") or ""),
                        "grupo": x.get("grupo") or "",
                        "origem": str(f),
                        "dados": x,
                    }
                )
    return found


def has_clinical_content(dados: dict) -> bool:
    keys = ("ind", "pos", "ci", "ea", "prec", "ir", "ih", "ped", "gr", "al")
    return any(str(dados.get(k, "")).strip() for k in keys)


def run(args: argparse.Namespace) -> None:
    catalog = load(args.catalogo)
    existing = load(args.existentes) if args.existentes else []
    existing_names = {norm(x["dci"]) for x in existing if has_clinical_content(x["dados"])}
    existing_ids = {x["id"] for x in existing if x.get("id")}

    out = Path(args.saida)
    out.mkdir(parents=True, exist_ok=True)

    seen: set[tuple[str, str]] = set()
    rows: list[dict] = []
    session = requests.Session()
    session.headers.update(
        {"User-Agent": "prontuario-terapeutico-bot/1.0 (+https://github.com/inoxllor/prontuario_terapeutico)"}
    )

    for x in catalog:
        key = (norm(x["dci"]), x["codigo"])
        if key in seen:
            continue
        seen.add(key)
        if norm(x["dci"]) in existing_names:
            continue
        if x.get("id") and x["id"] in existing_ids:
            continue

        grupo = str(x.get("grupo") or (x["codigo"].split(".")[0] if x["codigo"] else ""))
        row = {
            "dci": x["dci"],
            "id_sugerido": re.sub(r"[^a-z0-9]+", "-", norm(x["dci"])).strip("-"),
            "codigo": x["codigo"],
            "grupo": grupo,
            "estado": "sem_ficha_validada",
            "origem": x["origem"],
            "cima_url": "https://cima.aemps.es/cima/rest/medicamentos?nombre=" + quote(x["dci"]),
            "cima_resultados": "",
            "cima_nregistros": [],
            "erro": "",
            "revisao_clinica": "pendente",
            "rcm_infomed": "",
            "notas": "",
        }

        if args.consultar_cima:
            try:
                r = session.get(row["cima_url"], timeout=20)
                r.raise_for_status()
                data = r.json()
                resultados = data.get("resultados", []) if isinstance(data, dict) else []
                row["cima_resultados"] = len(resultados)
                nregs = []
                for item in resultados[:5]:
                    nreg = item.get("nregistro")
                    if nreg:
                        nregs.append(str(nreg))
                row["cima_nregistros"] = nregs
            except (requests.RequestException, ValueError) as e:
                row["erro"] = str(e)[:250]
            time.sleep(max(0.0, args.intervalo))

        rows.append(row)

    def sort_key(r):
        g = r["grupo"]
        try:
            gnum = int(g)
        except (TypeError, ValueError):
            gnum = 999
        return (gnum, r["codigo"] or "", norm(r["dci"]))

    rows.sort(key=sort_key)

    (out / "inventario_pendentes.json").write_text(
        json.dumps(rows, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    fieldnames = [
        "dci", "id_sugerido", "codigo", "grupo", "estado", "cima_resultados",
        "cima_nregistros", "revisao_clinica", "origem", "cima_url", "erro",
        "rcm_infomed", "notas",
    ]
    with (out / "inventario_pendentes.csv").open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fieldnames, extrasaction="ignore")
        w.writeheader()
        w.writerows(rows)

    grupos: dict[str, list] = {}
    for row in rows:
        g = row["grupo"] or "indefinido"
        grupos.setdefault(g, []).append(row)

    for g, items in grupos.items():
        gname = f"g{str(g).zfill(2)}" if str(g).isdigit() else f"g_{g}"
        (out / f"{gname}_pendentes.json").write_text(
            json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8"
        )

    resumo = {
        "catalogo_total": len(catalog),
        "fichas_existentes_com_conteudo": len(existing_names),
        "pendentes": len(rows),
        "grupos": {k: len(v) for k, v in sorted(grupos.items(), key=lambda x: str(x[0]))},
        "gerado_em": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
    }
    (out / "resumo.json").write_text(json.dumps(resumo, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(resumo, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    p = argparse.ArgumentParser(description="Inventário de DCIs em falta + consulta CIMA")
    p.add_argument("--catalogo", required=True)
    p.add_argument("--existentes")
    p.add_argument("--saida", default="resultados")
    p.add_argument("--consultar-cima", action="store_true")
    p.add_argument("--intervalo", type=float, default=0.4)
    run(p.parse_args())
