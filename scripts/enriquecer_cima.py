#!/usr/bin/env python3
"""Enriquece o inventário com dados provisórios da API pública CIMA (AEMPS).
NUNCA preenche campos clínicos. Mantém revisao_clinica: pendente.
"""
from __future__ import annotations

import argparse
import json
import time
from pathlib import Path
from urllib.parse import quote

import requests

BASE = "https://cima.aemps.es/cima/rest"


def fetch_medicamentos(session: requests.Session, nombre: str) -> list[dict]:
    url = f"{BASE}/medicamentos?nombre={quote(nombre)}"
    r = session.get(url, timeout=25)
    r.raise_for_status()
    data = r.json()
    if not isinstance(data, dict):
        return []
    return data.get("resultados") or []


def fetch_medicamento(session: requests.Session, nregistro: str) -> dict | None:
    url = f"{BASE}/medicamento?nregistro={quote(str(nregistro))}"
    r = session.get(url, timeout=25)
    if r.status_code == 204:
        return None
    r.raise_for_status()
    data = r.json()
    return data if isinstance(data, dict) else None


def escolher_melhor(resultados: list[dict], dci: str) -> dict | None:
    if not resultados:
        return None
    dci_l = dci.casefold()
    scored = []
    for item in resultados:
        nome = (item.get("nombre") or "").casefold()
        score = 0
        if nome.startswith(dci_l) or dci_l in nome.split():
            score += 10
        if item.get("comerc"):
            score += 3
        if item.get("nregistro"):
            score += 1
        scored.append((score, item))
    scored.sort(key=lambda x: -x[0])
    return scored[0][1]


def link_ft_html(nregistro: str) -> str:
    return f"https://cima.aemps.es/cima/dochtml/ft/{nregistro}/FT_{nregistro}.html"


def enriquecer(row: dict, session: requests.Session) -> dict:
    dci = row.get("dci") or ""
    out = dict(row)
    out.setdefault("cima_nregistros", [])
    out["fonte_provisoria"] = ""
    out["rcm_provisorio"] = ""
    out["cima_nome_escolhido"] = ""
    out["cima_lab"] = ""
    out["estado_fonte"] = "sem_cima"

    try:
        resultados = fetch_medicamentos(session, dci)
        out["cima_resultados"] = len(resultados)
        melhor = escolher_melhor(resultados, dci)
        if not melhor:
            return out

        nreg = str(melhor.get("nregistro") or "")
        if nreg and nreg not in out["cima_nregistros"]:
            out["cima_nregistros"] = [nreg] + [x for x in out["cima_nregistros"] if x != nreg]

        out["cima_nome_escolhido"] = melhor.get("nombre") or ""
        out["cima_lab"] = melhor.get("labtitular") or ""
        out["rcm_provisorio"] = link_ft_html(nreg) if nreg else ""
        out["fonte_provisoria"] = (
            f"Ficha técnica CIMA/AEMPS (Espanha), nregistro {nreg}, "
            f"«{out['cima_nome_escolhido']}». "
            f"Fonte provisória — confirmar no RCM do Infomed (Portugal) antes de validar."
        )
        out["estado_fonte"] = "fonte_provisoria_cima"
        out["revisao_clinica"] = "pendente"

        detalhe = fetch_medicamento(session, nreg) if nreg else None
        if detalhe:
            docs = detalhe.get("docs") or []
            for d in docs:
                if str(d.get("tipo") or "").upper() in ("FT", "1") and d.get("urlHtml"):
                    out["rcm_provisorio"] = d["urlHtml"]
                    break
                if d.get("urlHtml") and "ft" in (d.get("urlHtml") or "").casefold():
                    out["rcm_provisorio"] = d["urlHtml"]
                    break

    except (requests.RequestException, ValueError, KeyError) as e:
        out["erro"] = (out.get("erro") or "") + f" | cima: {str(e)[:200]}"

    return out


def run(args: argparse.Namespace) -> None:
    inventario = json.loads(Path(args.inventario).read_text(encoding="utf-8"))
    if not isinstance(inventario, list):
        raise ValueError("--inventario deve ser lista JSON")

    session = requests.Session()
    session.headers.update(
        {
            "User-Agent": "prontuario-terapeutico-bot/1.0 (cima-enrich; +https://github.com/inoxllor/prontuario_terapeutico)",
            "Accept": "application/json",
        }
    )

    enriquecidos = []
    for i, row in enumerate(inventario):
        print(f"[{i+1}/{len(inventario)}] {row.get('dci', '')}")
        enriquecidos.append(enriquecer(row, session))
        time.sleep(max(0.0, args.intervalo))

    out = Path(args.saida)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(enriquecidos, ensure_ascii=False, indent=2), encoding="utf-8")

    com_cima = sum(1 for r in enriquecidos if r.get("estado_fonte") == "fonte_provisoria_cima")
    resumo = {
        "total": len(enriquecidos),
        "com_fonte_provisoria_cima": com_cima,
        "sem_cima": len(enriquecidos) - com_cima,
        "saida": str(out),
    }
    print(json.dumps(resumo, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Enriquece inventário com fonte provisória CIMA")
    ap.add_argument("--inventario", required=True)
    ap.add_argument("--saida", default="resultados/inventario_enriquecido.json")
    ap.add_argument("--intervalo", type=float, default=0.35)
    run(ap.parse_args())
