#!/usr/bin/env python3
"""Gera checklist de revisão pendente (Markdown + JSON)."""
from __future__ import annotations

import argparse
import json
import time
from pathlib import Path


def run(args: argparse.Namespace) -> None:
    data = json.loads(Path(args.inventario).read_text(encoding="utf-8"))
    if not isinstance(data, list):
        raise ValueError("--inventario deve ser lista JSON")

    out_dir = Path(args.saida)
    out_dir.mkdir(parents=True, exist_ok=True)

    def sort_key(r):
        tem_cima = 0 if r.get("estado_fonte") == "fonte_provisoria_cima" else 1
        try:
            g = int(r.get("grupo") or 999)
        except (TypeError, ValueError):
            g = 999
        return (tem_cima, g, (r.get("dci") or "").casefold())

    ordered = sorted(data, key=sort_key)

    itens = []
    for i, r in enumerate(ordered, 1):
        item = {
            "n": i,
            "id_sugerido": r.get("id_sugerido") or "",
            "dci": r.get("dci") or "",
            "codigo": r.get("codigo") or "",
            "grupo": r.get("grupo") or "",
            "estado_fonte": r.get("estado_fonte") or "sem_cima",
            "rcm_provisorio": r.get("rcm_provisorio") or "",
            "fonte_provisoria": r.get("fonte_provisoria") or "",
            "cima_nregistros": r.get("cima_nregistros") or [],
            "cima_nome_escolhido": r.get("cima_nome_escolhido") or "",
            "pagina_infomed": r.get("rcm_infomed") or "",
            "revisao_clinica": r.get("revisao_clinica") or "pendente",
            "aprovado": False,
            "notas_revisor": "",
            "acao_sugerida": (
                "Confirmar RCM no Infomed e preencher ficha"
                if r.get("estado_fonte") == "fonte_provisoria_cima"
                else "Pesquisar no Infomed / CIMA e decidir se entra no prontuário"
            ),
        }
        itens.append(item)

    checklist = {
        "gerado_em": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "total": len(itens),
        "com_fonte_provisoria_cima": sum(
            1 for x in itens if x["estado_fonte"] == "fonte_provisoria_cima"
        ),
        "instrucoes": (
            "1. Rever cada linha.\n"
            "2. Abrir o link CIMA (fonte provisória) e, se possível, o Infomed.\n"
            "3. Preencher/corrigir a ficha em resultados/fichas_pendentes/.\n"
            "4. No PR de aprovação, listar os id_sugerido em aprovados.json.\n"
            "5. Só após merge do PR as fichas entram em edicao/ ou farmacos.json."
        ),
        "itens": itens,
    }

    json_path = out_dir / "checklist_revisao.json"
    json_path.write_text(json.dumps(checklist, ensure_ascii=False, indent=2), encoding="utf-8")

    lines = [
        f"# Checklist de revisão pendente",
        f"",
        f"Gerado em: {checklist['gerado_em']}",
        f"",
        f"- **Total:** {checklist['total']}",
        f"- **Com fonte provisória CIMA:** {checklist['com_fonte_provisoria_cima']}",
        f"",
        f"## Instruções",
        f"",
        checklist["instrucoes"],
        f"",
        f"## Lista",
        f"",
        f"| # | DCI | Grupo | Código | Fonte | Link CIMA | Ação | Aprovado |",
        f"|---|-----|-------|--------|-------|-----------|------|----------|",
    ]
    for it in itens:
        link = it["rcm_provisorio"]
        link_md = f"[FT]({link})" if link else "—"
        fonte = "CIMA (provisória)" if it["estado_fonte"] == "fonte_provisoria_cima" else "—"
        lines.append(
            f"| {it['n']} | {it['dci']} | {it['grupo']} | {it['codigo']} | {fonte} | {link_md} | {it['acao_sugerida']} | [ ] |"
        )

    lines.extend(
        [
            "",
            "## Como aprovar (PR)",
            "",
            "1. Crie um PR a partir da branch do bot (ou da sua branch de trabalho).",
            "2. Inclua no PR um ficheiro `aprovados.json`:",
            "",
            "```json",
            "{",
            '  "aprovados": ["id-da-dci-1", "id-da-dci-2"],',
            '  "revisor": "RG",',
            '  "data": "2026-12-14",',
            '  "notas": "..."',
            "}",
            "```",
            "",
            "3. Após o merge, o workflow `aplicar-aprovados.yml` aplica as fichas.",
            "",
        ]
    )

    md_path = out_dir / "checklist_revisao.md"
    md_path.write_text("\n".join(lines), encoding="utf-8")

    print(
        json.dumps(
            {
                "json": str(json_path),
                "markdown": str(md_path),
                "total": checklist["total"],
                "com_cima": checklist["com_fonte_provisoria_cima"],
            },
            ensure_ascii=False,
            indent=2,
        )
    )


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--inventario", required=True)
    ap.add_argument("--saida", default="resultados/checklist")
    run(ap.parse_args())
