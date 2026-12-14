#!/usr/bin/env python3
"""Aplica fichas aprovadas (via aprovados.json) aos ficheiros do repositório."""
from __future__ import annotations

import argparse
import json
import time
from pathlib import Path


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def save_json(path: Path, data) -> None:
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def limpar_workflow(ficha: dict) -> dict:
    return {k: v for k, v in ficha.items() if not k.startswith("_")}


def grupo_para_ficheiro(grupo) -> str | None:
    try:
        g = int(grupo)
        if 1 <= g <= 22:
            return f"g{g:02d}.json"
    except (TypeError, ValueError):
        pass
    return None


def run(args: argparse.Namespace) -> None:
    aprovados_doc = load_json(Path(args.aprovados))
    ids = aprovados_doc.get("aprovados") or []
    if not ids:
        print("Nenhum id em aprovados.json — nada a fazer.")
        return

    revisor = aprovados_doc.get("revisor") or ""
    data_aprov = aprovados_doc.get("data") or time.strftime("%Y-%m-%d")
    notas_aprov = aprovados_doc.get("notas") or ""

    fichas_dir = Path(args.fichas_dir)
    edicao_dir = Path(args.edicao_dir)
    farmacos_path = Path(args.farmacos)

    aplicadas = []
    erros = []

    if farmacos_path.exists():
        farmacos = load_json(farmacos_path)
        if not isinstance(farmacos, list):
            farmacos = []
    else:
        farmacos = []

    edicao_cache: dict[str, list] = {}

    for id_ in ids:
        ficha_path = fichas_dir / f"{id_}.json"
        if not ficha_path.exists():
            erros.append({"id": id_, "erro": f"Ficheiro não encontrado: {ficha_path}"})
            continue

        ficha = limpar_workflow(load_json(ficha_path))
        nota_extra = (
            f"Aprovada em PR/workflow em {data_aprov}"
            + (f" por {revisor}" if revisor else "")
            + (f". {notas_aprov}" if notas_aprov else "")
        )
        if ficha.get("notas"):
            ficha["notas"] = ficha["notas"].rstrip() + " | " + nota_extra
        else:
            ficha["notas"] = nota_extra

        grupo = ficha.get("grupo")
        gfile = grupo_para_ficheiro(grupo)

        if gfile and edicao_dir.exists():
            target = edicao_dir / gfile
            if target.name not in edicao_cache:
                if target.exists():
                    edicao_cache[target.name] = load_json(target)
                    if not isinstance(edicao_cache[target.name], list):
                        edicao_cache[target.name] = []
                else:
                    edicao_cache[target.name] = []

            lista = edicao_cache[target.name]
            idx = next((i for i, x in enumerate(lista) if x.get("id") == id_), None)
            if idx is not None:
                lista[idx] = ficha
            else:
                lista.append(ficha)
            aplicadas.append({"id": id_, "destino": str(target), "acao": "upsert"})
        else:
            idx = next((i for i, x in enumerate(farmacos) if x.get("id") == id_), None)
            if idx is not None:
                farmacos[idx] = ficha
            else:
                farmacos.append(ficha)
            aplicadas.append({"id": id_, "destino": str(farmacos_path), "acao": "upsert"})

    if args.dry_run:
        print(json.dumps({"dry_run": True, "aplicadas": aplicadas, "erros": erros}, ensure_ascii=False, indent=2))
        return

    for name, lista in edicao_cache.items():
        save_json(edicao_dir / name, lista)

    if any(a["destino"] == str(farmacos_path) for a in aplicadas):
        save_json(farmacos_path, farmacos)

    relatorio = {
        "aplicadas": aplicadas,
        "erros": erros,
        "revisor": revisor,
        "data": data_aprov,
        "executado_em": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
    }
    Path(args.relatorio).parent.mkdir(parents=True, exist_ok=True)
    save_json(Path(args.relatorio), relatorio)
    print(json.dumps(relatorio, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Aplica fichas aprovadas aos dados do repositório")
    ap.add_argument("--aprovados", required=True)
    ap.add_argument("--fichas-dir", default="resultados/fichas_pendentes")
    ap.add_argument("--edicao-dir", default="edicao")
    ap.add_argument("--farmacos", default="farmacos.json")
    ap.add_argument("--relatorio", default="resultados/aplicacao_aprovados.json")
    ap.add_argument("--dry-run", action="store_true")
    run(ap.parse_args())
