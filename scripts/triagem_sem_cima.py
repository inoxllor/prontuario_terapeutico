#!/usr/bin/env python3
"""Triagem das DCI do PT que o bot não encontrou na CIMA.

Para cada DCI em falta (inventário de scripts/reconciliar.mjs --inventario):
- CIMA: procura o princípio ativo nas «maestras» (nome espanhol). Se existir com
  o mesmo nome, o bot rejeitou-o pelos filtros (via, sal, n.º de componentes);
  se existir um nome parecido, é provável erro de grafia em para_es().
- EMA: procura o INN no ficheiro público «Medicines» (medicamentos centralizados),
  com uma conversão aproximada PT→EN e comparação difusa. É indicativo.
- Associações: quantos componentes já têm ficha no prontuário.
Não altera fichas; escreve Markdown e JSON.
"""
from __future__ import annotations

import argparse
import difflib
import json
import re
import sys
import time
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "scripts"))
from enriquecer_cima import para_es  # noqa: E402


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"[^a-z ]+", " ", s)
    for a, b in (("ph", "f"), ("th", "t"), ("y", "i"), ("k", "c"), ("qu", "c")):
        s = s.replace(a, b)
    return re.sub(r"\s+", " ", s).strip()


SUFIXOS = [("ina", "in"), ("ine", "in"), ("ona", "on"), ("one", "on"), ("ida", "id"), ("ide", "id"),
           ("ato", "at"), ("ate", "at"), ("eno", "en"), ("ene", "en"), ("ano", "an"), ("ane", "an"),
           ("ilo", "il"), ("yl", "il"), ("il", "il"), ("ol", "ol"), ("ico", "ic"), ("o", ""), ("a", ""), ("e", "")]


def raiz(s: str) -> str:
    """Forma comparável PT/EN/ES: sem sais nem «ácido», sufixos reduzidos."""
    s = norm(s)
    s = re.sub(r"\b(acido|acid|acide|sodio|sodium|sodico|potassio|potassium|calcio|calcium|cloridrato|hydrochloride|"
               r"hidrocloruro|sulfato|sulphate|sulfate|de|of|e|and|y|mesilato|mesilate|maleato|maleate|acetato|acetate|"
               r"fosfato|phosphate|tartarato|tartrate|citrato|citrate|bromidrato|hydrobromide)\b", " ", s)
    out = []
    for w in s.split():
        for a, b in SUFIXOS:
            if w.endswith(a) and len(w) > len(a) + 3:
                w = w[: -len(a)] + b
                break
        out.append(w)
    return " ".join(out)


def get(url: str, intervalo: float):
    for t in range(3):
        try:
            with urllib.request.urlopen(url, timeout=30) as r:
                corpo = r.read()
            time.sleep(intervalo)
            return json.loads(corpo) if corpo.strip() else {}
        except Exception:  # noqa: BLE001
            time.sleep(2 * (t + 1))
    return {}


def maestras(nome_es: str, intervalo: float) -> list[str]:
    q = norm(nome_es)[:6]
    d = get("https://cima.aemps.es/cima/rest/maestras?" + urllib.parse.urlencode({"maestra": 1, "nombre": q}), intervalo)
    return sorted({x["nombre"] for x in d.get("resultados") or []})


def inn_ema(xlsx: str) -> dict:
    import openpyxl
    ws = openpyxl.load_workbook(xlsx, read_only=True).active
    cab, out = None, {}
    for r in ws.iter_rows(values_only=True):
        if cab is None:
            if r and "Category" in [str(c) for c in r]:
                cab = [str(c) for c in r]
            continue
        d = dict(zip(cab, r))
        if d.get("Category") != "Human":
            continue
        for campo in ("International non-proprietary name (INN) / common name", "Active substance"):
            for inn in re.split(r"[;,/]| and ", str(d.get(campo) or "")):
                if inn.strip():
                    out.setdefault(raiz(inn), set()).add(f"{d.get('Name of medicine')} ({d.get('Medicine status')})")
    return out


def melhor(alvo: str, opcoes, corte: float):
    m = difflib.get_close_matches(alvo, list(opcoes), n=1, cutoff=corte)
    return m[0] if m else None


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--inventario", required=True)
    ap.add_argument("--ema-xlsx", required=True)
    ap.add_argument("--saida-md", required=True)
    ap.add_argument("--saida-json", required=True)
    ap.add_argument("--intervalo", type=float, default=0.15)
    a = ap.parse_args()

    inv = json.loads(Path(a.inventario).read_text(encoding="utf-8"))
    ema = inn_ema(a.ema_xlsx)
    fichas = set()
    for p in (RAIZ / "edicao").glob("g[0-9][0-9].json"):
        fichas |= {raiz(f["dci"]) for f in json.loads(p.read_text(encoding="utf-8"))}
    html = (RAIZ / "index.html").read_text(encoding="utf-8")
    fichas |= {raiz(m) for m in re.findall(r'\bdci:"([^"]+)"', html)}

    res = []
    for i, x in enumerate(inv, 1):
        dci = x["dci"]
        partes = [p.strip() for p in re.split(r"\s\+\s", dci) if p.strip()]
        r = {"dci": dci, "grupo": x["grupo"], "codigo": x.get("codigo"), "associacao": len(partes) > 1}
        if r["associacao"]:
            com = [p for p in partes if melhor(raiz(p), fichas, 0.9)]
            r["componentes_com_ficha"] = f"{len(com)}/{len(partes)}"
            r["categoria"] = "componentes" if len(com) == len(partes) else "componentes-parcial" if com else "sem-componentes"
        else:
            es = para_es(dci)[0]
            nomes = maestras(es, a.intervalo)
            exato = [n for n in nomes if norm(n) == norm(es)]
            parecido = melhor(raiz(es), {raiz(n): n for n in nomes}, 0.85) if not exato else None
            k = melhor(raiz(dci), ema, 0.88)
            r["ema"] = sorted(ema[k])[:3] if k else []
            if exato:
                r["categoria"], r["cima"] = "cima-filtrado", exato[0]
            elif parecido:
                r["categoria"], r["cima"] = "cima-grafia", {raiz(n): n for n in nomes}[parecido]
            elif r["ema"]:
                r["categoria"] = "ema"
            else:
                r["categoria"] = "sem-fonte"
        res.append(r)
        print(f"[{i}/{len(inv)}] {dci}: {r['categoria']}", flush=True)

    Path(a.saida_json).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    from collections import Counter
    c = Counter(r["categoria"] for r in res)
    rot = {
        "cima-filtrado": "Princípio ativo existe na CIMA, mas o bot rejeitou (via, sal ou n.º de componentes não batem com o grupo)",
        "cima-grafia": "Nome parecido na CIMA: provável grafia espanhola diferente (corrigir para_es e voltar a correr o bot)",
        "ema": "Não está na CIMA mas há medicamento centralizado na EMA com INN parecido (RCM em PT na EMA)",
        "sem-fonte": "Nem CIMA nem EMA: só nacional, retirado do mercado ou nome antigo — precisa do RCM português",
        "componentes": "Associação: todos os componentes já têm ficha (ficha montada a partir deles)",
        "componentes-parcial": "Associação: só alguns componentes têm ficha",
        "sem-componentes": "Associação: nenhum componente tem ficha",
    }
    L = ["# Triagem das DCI do PT sem FT na CIMA", "",
         f"Gerado por `scripts/triagem_sem_cima.py` ({len(res)} DCI). Correspondências por nome, aproximadas: confirmar antes de criar fichas.", "",
         "| Categoria | N.º | O que fazer |", "|---|---|---|"]
    L += [f"| `{k}` | {c[k]} | {rot[k]} |" for k in rot if c[k]]
    for k in rot:
        sel = [r for r in res if r["categoria"] == k]
        if not sel:
            continue
        L += ["", f"## {k} ({len(sel)})", "", rot[k] + ".", "", "| Grupo | Código | DCI | Pista |", "|---|---|---|---|"]
        for r in sorted(sel, key=lambda r: (r["grupo"], r.get("codigo") or "")):
            pista = r.get("cima") or "; ".join(r.get("ema") or []) or r.get("componentes_com_ficha") or ""
            L.append(f"| {r['grupo']} | {r.get('codigo') or ''} | {r['dci']} | {pista} |")
    Path(a.saida_md).write_text("\n".join(L) + "\n", encoding="utf-8")
    print(json.dumps(dict(c), ensure_ascii=False))


if __name__ == "__main__":
    main()
