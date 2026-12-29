#!/usr/bin/env python3
"""Fichas novas em espera: só entram no site quando já têm texto (D56).

docs/cobertura/em-espera.json guarda, por ordem de prioridade, as substâncias comercializadas sem ficha que já têm a
fonte guardada (scripts/fontes_comercializados.py). Uma ficha sem indicações e posologia não serve ao clínico (regra do RG
de 29-12-2026), por isso o tradutor trabalha assim:

  1. --libertar N [--ramo origin/gemini/posologia]: põe em edicao/ e atc.json as fichas que já têm texto no PR pendente
     e as N seguintes da fila;
  2. scripts/traduzir_rascunhos_gemini.py escreve o texto das que a quota permitir;
  3. --devolver: tira de edicao/ e atc.json as que ficaram sem texto e tira da lista de espera as que o têm.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ESPERA = RAIZ / "docs/cobertura/em-espera.json"
TENTATIVAS = RAIZ / "docs/cobertura/posologia-tentativas.json"
MAX_TENTATIVAS = 3
SECCAO = {"ind": "4.1", "ea": "4.8", "ci": "4.3", "prec": "4.4", "intx": "4.5", "pos": "4.2", "ir": "4.2 (insuficiência renal)",
          "ih": "4.2 (insuficiência hepática)", "ped": "4.2 (população pediátrica)", "gr": "4.6", "al": "4.6 (amamentação)"}


def ler() -> list[dict]:
    return json.loads(ESPERA.read_text(encoding="utf-8")) if ESPERA.exists() else []


def gravar(espera: list[dict]) -> None:
    ESPERA.write_text("[\n" + ",\n".join(json.dumps(e, ensure_ascii=False) for e in espera) + "\n]\n", encoding="utf-8")


def rascunho(f: dict) -> dict:
    """A ficha-rascunho completa, com o texto-padrão que o tradutor reconhece."""
    ph = {c: f"Informação não disponível ou não validada. Rascunho: consultar o RCM, secção {s}." for c, s in SECCAO.items()}
    antes = {k: v for k, v in f.items() if k not in ("tags", "rcm", "fonte")}
    return {**antes, **{c: ph[c] for c in ("ind", "ea", "ci", "prec", "intx")}, "int": [],
            **{c: ph[c] for c in ("pos", "ir", "ih", "ped", "gr", "al")}, **{k: f[k] for k in ("tags", "rcm", "fonte")}}


def pacote(grupo: int) -> Path:
    return RAIZ / "edicao" / f"g{grupo:02d}.json"


def recuo(txt: str) -> int:
    m = re.search(r"\{\n( *)\"", txt)
    return len(m[1]) if m else 0


def acrescentar(itens: list[dict]) -> None:
    """Por texto, para não reformatar os ficheiros."""
    for g in sorted({e["ficha"]["grupo"] for e in itens}):
        p = pacote(g)
        txt = p.read_text(encoding="utf-8")
        k, i = recuo(txt), txt.rindex("}")
        novas = "".join(",\n" + json.dumps(rascunho(e["ficha"]), ensure_ascii=False, indent=k) for e in itens if e["ficha"]["grupo"] == g)
        txt = txt[:i + 1] + novas + txt[i + 1:]
        json.loads(txt)
        p.write_text(txt, encoding="utf-8")
    if itens:
        p = RAIZ / "atc.json"
        txt = p.read_text(encoding="utf-8")
        i = txt.rstrip().rindex("}")
        j = txt[:i].rstrip().rindex("}")
        k = txt[:j].rstrip().rindex("}")
        txt = txt[:k + 1] + "".join("\n" + linha_atc(e) for e in itens) + txt[k + 1:]
        json.loads(txt)
        p.write_text(txt, encoding="utf-8")


def linha_atc(e: dict) -> str:
    return f"  ,{json.dumps(e['ficha']['id'], ensure_ascii=False)}: {json.dumps(e['atc'], ensure_ascii=False)}"


def publicadas() -> dict[str, dict]:
    return {f["id"]: f for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")) for f in json.loads(p.read_text(encoding="utf-8"))}


def do_ramo(ramo: str, grupos: set[int]) -> set[str]:
    """Ids com texto automático no ramo do PR pendente."""
    ids = set()
    for g in grupos:
        r = subprocess.run(["git", "show", f"{ramo}:edicao/g{g:02d}.json"], capture_output=True, text=True, cwd=RAIZ, encoding="utf-8")
        if r.returncode == 0:
            ids |= {f["id"] for f in json.loads(r.stdout) if "traducao-automatica" in (f.get("tags") or "")}
    return ids


def libertar(n: int, ramo: str = "") -> list[str]:
    ja = publicadas()
    tent = json.loads(TENTATIVAS.read_text(encoding="utf-8")) if TENTATIVAS.exists() else {}
    espera = [e for e in ler() if e["ficha"]["id"] not in ja]
    prontas = do_ramo(ramo, {e["ficha"]["grupo"] for e in espera}) if ramo else set()
    sai = [e for e in espera if e["ficha"]["id"] in prontas]
    sai += [e for e in espera if e["ficha"]["id"] not in prontas and tent.get(e["ficha"]["id"], {}).get("n", 0) < MAX_TENTATIVAS][:max(n, 0)]
    acrescentar(sai)
    return [e["ficha"]["id"] for e in sai]


def devolver() -> tuple[int, int]:
    from traduzir_rascunhos_gemini import e_rascunho
    ja, espera, ficam, escritas = publicadas(), ler(), [], 0
    atc_p = RAIZ / "atc.json"
    atc = atc_p.read_text(encoding="utf-8")
    for e in espera:
        f = ja.get(e["ficha"]["id"])
        if f and not e_rascunho(f):
            escritas += 1
            continue
        ficam.append(e)
        if f:
            p = pacote(f["grupo"])
            txt = p.read_text(encoding="utf-8")
            alvo = ",\n" + json.dumps(f, ensure_ascii=False, indent=recuo(txt))
            if alvo not in txt or "\n" + linha_atc(e) not in atc:
                raise SystemExit(f"não encontro {f['id']} para a devolver à lista de espera")
            txt = txt.replace(alvo, "", 1)
            json.loads(txt)
            p.write_text(txt, encoding="utf-8")
            atc = atc.replace("\n" + linha_atc(e), "", 1)
    json.loads(atc)
    atc_p.write_text(atc, encoding="utf-8")
    gravar(ficam)
    return escritas, len(ficam)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--libertar", type=int)
    ap.add_argument("--ramo", default="")
    ap.add_argument("--devolver", action="store_true")
    a = ap.parse_args()
    if a.libertar is not None:
        print(json.dumps({"libertadas": len(libertar(a.libertar, a.ramo)), "em_espera": len(ler())}))
    if a.devolver:
        escritas, ficam = devolver()
        print(json.dumps({"escritas": escritas, "em_espera": ficam}))


if __name__ == "__main__":
    main()
