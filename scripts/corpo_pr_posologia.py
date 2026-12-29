#!/usr/bin/env python3
"""Corpo do PR acumulado do tradutor (D38): o que rever primeiro, o que falta e porquê."""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fichas_em_espera import ler as em_espera  # noqa: E402
from traduzir_rascunhos_gemini import RAIZ  # noqa: E402


def pendentes() -> list[dict]:
    """Fichas resumidas neste ramo que ainda não estão na main."""
    out = []
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        r = subprocess.run(["git", "show", f"origin/main:edicao/{p.name}"], capture_output=True, text=True, cwd=RAIZ, encoding="utf-8")
        antes = {f["id"]: f.get("pos") for f in json.loads(r.stdout)} if r.returncode == 0 else {}
        out += [f for f in json.loads(p.read_text(encoding="utf-8"))
                if "traducao-automatica" in (f.get("tags") or "") and f.get("pos") != antes.get(f["id"])]
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--relatorio", required=True)
    r = json.loads(Path(ap.parse_args().relatorio).read_text(encoding="utf-8"))
    fs = pendentes()
    nota = [f["id"] for f in fs if "[Conferir na fonte:" in f["pos"]]
    prec = [f["id"] for f in fs if any("(por precaução, dúvida na fonte:" in str(v) for v in f.values())]
    cod = lambda ids: ", ".join(f"`{i}`" for i in ids) or "nenhuma"  # noqa: E731
    print("Resumos feitos por IA (modelos gratuitos) a partir da fonte guardada e conferidos com ela sem IA "
          "(`scripts/verificar_posologia.py`). **Não validados:** a conferência apanha erros frequentes, não prova que a ficha está certa.\n")
    print(f"**{len(fs)} fichas neste PR.** Vai acumulando fichas até ser integrado; com o segredo `BOT_TOKEN`, integra-se sozinho quando os testes passam (D41).\n")
    print(f"- **Rever primeiro** ({len(nota)}), com doses da fonte fora do resumo ou tabela ilegível: {cod(nota)}")
    print(f"- **Opção mais restritiva por precaução** ({len(prec)}), a fonte não era clara: {cod(prec)}")
    print(f"- **Precisam de uma pessoa** ({len(r['para_revisao_humana'])}), recusadas 3 vezes na conferência: {cod(r['para_revisao_humana'])}")
    print(f"- **Sem fonte guardada** ({len(r['sem_fonte'])}): {cod(r['sem_fonte'])}")
    print(f"- Fichas novas ainda em espera (D56, entram quando tiverem texto): {len(em_espera())}")
    print(f"- Na fila para as próximas execuções: {r['por_fazer']}")
    print(f"- Modelos usados nesta execução: {', '.join(f'{m} ({n})' for m, n in r['modelos'].items()) or 'nenhum'}")
    if r.get("modelos_sem_quota"):
        print("- Modelos que ficaram sem resposta: " + "; ".join(r["modelos_sem_quota"]))
    if r.get("adiadas"):
        print(f"- Adiadas por só restarem modelos pequenos: {len(r['adiadas'])}")
    print("\n<details><summary>Fichas deste PR</summary>\n\n" + cod(f["id"] for f in fs) + "\n\n</details>")


if __name__ == "__main__":
    main()
