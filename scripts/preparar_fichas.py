#!/usr/bin/env python3
"""Gera templates de fichas (v1) sem conteúdo clínico.
Usa fonte provisória CIMA ou Infomed se existir no manifesto.
"""
from __future__ import annotations

import argparse
import json
import re
import time
from pathlib import Path

PLACEHOLDER = "Informação não disponível ou não validada."


def slugify(s: str) -> str:
    import unicodedata

    s = unicodedata.normalize("NFKD", str(s)).encode("ascii", "ignore").decode().casefold()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-") or "sem-id"


def build_ficha(pendente: dict, manifesto_entry: dict | None) -> dict:
    dci = pendente.get("dci") or ""
    id_ = (
        pendente.get("id_sugerido")
        or (manifesto_entry or {}).get("id_sugerido")
        or slugify(dci)
    )
    codigo = pendente.get("codigo") or (manifesto_entry or {}).get("codigo") or ""
    grupo = pendente.get("grupo") or (manifesto_entry or {}).get("grupo") or ""
    try:
        grupo_int = int(grupo) if str(grupo).isdigit() else None
    except (TypeError, ValueError):
        grupo_int = None

    rcm_url = ""
    fonte = ""
    estado_fonte = pendente.get("estado_fonte") or "sem_fonte"

    if manifesto_entry and (
        manifesto_entry.get("pdf_url") or manifesto_entry.get("pagina_infomed")
    ):
        rcm_url = manifesto_entry.get("pdf_url") or manifesto_entry.get("pagina_infomed") or ""
        if manifesto_entry.get("pagina_infomed"):
            fonte = (
                f"Infomed – base de dados de medicamentos do Infarmed "
                f"({manifesto_entry['pagina_infomed']}), "
                f"acedida em {str(manifesto_entry.get('capturado_em', ''))[:10]}. "
                f"Confirmar no RCM em vigor antes de preencher."
            )
            estado_fonte = "infomed_capturado"
    elif pendente.get("rcm_provisorio") or pendente.get("fonte_provisoria"):
        rcm_url = pendente.get("rcm_provisorio") or ""
        fonte = pendente.get("fonte_provisoria") or (
            "Fonte provisória CIMA/AEMPS (Espanha). "
            "Confirmar no RCM do Infomed (Portugal) antes de validar."
        )
        estado_fonte = "fonte_provisoria_cima"

    if rcm_url and not str(rcm_url).startswith("https://"):
        rcm_url = ""

    return {
        "id": id_,
        "dci": dci,
        "grupo": grupo_int if grupo_int is not None else grupo,
        "cod": codigo,
        "marcas": "",
        "apres": "",
        "ind": PLACEHOLDER,
        "ea": PLACEHOLDER,
        "ci": PLACEHOLDER,
        "prec": PLACEHOLDER,
        "intx": "",
        "int": [],
        "pos": PLACEHOLDER,
        "ir": PLACEHOLDER,
        "ih": PLACEHOLDER,
        "ped": PLACEHOLDER,
        "gr": PLACEHOLDER,
        "al": PLACEHOLDER,
        "tags": "",
        "vias": "",
        "rcm": rcm_url,
        "fonte": fonte,
        "notas": (
            "Template gerado automaticamente. Campos clínicos não preenchidos. "
            f"Estado da fonte: {estado_fonte}. "
            "Preencher e validar apenas após confirmação no RCM (preferência Infomed)."
        ),
        "_workflow": {
            "estado": "nao-validada",
            "revisao_clinica": "pendente",
            "estado_fonte": estado_fonte,
            "gerado_em": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
            "origem_inventario": pendente.get("origem", ""),
            "cima_nregistros": pendente.get("cima_nregistros") or [],
            "cima_nome_escolhido": pendente.get("cima_nome_escolhido") or "",
            "manifesto": {
                "pagina_infomed": (manifesto_entry or {}).get("pagina_infomed"),
                "pdf_local": (manifesto_entry or {}).get("pdf_local"),
                "capturado_em": (manifesto_entry or {}).get("capturado_em"),
            },
        },
    }


def run(args: argparse.Namespace) -> None:
    inventario = json.loads(Path(args.inventario).read_text(encoding="utf-8"))
    if not isinstance(inventario, list):
        raise ValueError("--inventario deve ser uma lista JSON")

    manifesto_map: dict[str, dict] = {}
    if args.manifesto and Path(args.manifesto).exists():
        manifesto = json.loads(Path(args.manifesto).read_text(encoding="utf-8"))
        for m in manifesto:
            key = (m.get("dci") or "").casefold()
            if key:
                manifesto_map[key] = m

    out = Path(args.saida)
    out.mkdir(parents=True, exist_ok=True)

    fichas = []
    for p in inventario:
        dci = p.get("dci") or ""
        m = manifesto_map.get(dci.casefold())
        ficha = build_ficha(p, m)
        fichas.append(ficha)
        (out / f"{ficha['id']}.json").write_text(
            json.dumps(ficha, ensure_ascii=False, indent=2), encoding="utf-8"
        )

    (out / "todas_pendentes.json").write_text(
        json.dumps(fichas, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    por_grupo: dict[str, list] = {}
    for f in fichas:
        g = str(f.get("grupo") or "indefinido")
        por_grupo.setdefault(g, []).append(f)

    for g, items in por_grupo.items():
        gname = f"g{str(g).zfill(2)}" if str(g).isdigit() else f"g_{g}"
        (out / f"{gname}_pendentes.json").write_text(
            json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8"
        )

    resumo = {
        "total_templates": len(fichas),
        "com_rcm": sum(1 for f in fichas if f.get("rcm")),
        "fonte_provisoria_cima": sum(
            1
            for f in fichas
            if f.get("_workflow", {}).get("estado_fonte") == "fonte_provisoria_cima"
        ),
        "infomed_capturado": sum(
            1
            for f in fichas
            if f.get("_workflow", {}).get("estado_fonte") == "infomed_capturado"
        ),
        "grupos": {k: len(v) for k, v in sorted(por_grupo.items())},
        "gerado_em": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "aviso": "Nenhum campo clínico foi preenchido automaticamente.",
    }
    (out / "resumo_templates.json").write_text(
        json.dumps(resumo, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(json.dumps(resumo, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--inventario", required=True)
    ap.add_argument("--manifesto")
    ap.add_argument("--saida", default="resultados/fichas_pendentes")
    run(ap.parse_args())
