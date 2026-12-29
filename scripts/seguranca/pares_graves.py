#!/usr/bin/env python3
"""Pares de fármacos que não se devem associar, tirados de duas fontes citadas (simulação 2 do RG, 29-12-2026):
- rcm: a secção 4.3 (contraindicações) do documento oficial de cada ficha nomeia outro fármaco ou uma classe;
- onc: lista de alta prioridade publicada (pares-onc.json).

  python3 scripts/seguranca/pares_graves.py fichas.json [fontes.json.gz] --saida pares.json
"""
from __future__ import annotations

import argparse
import gzip
import json
import re
import sys
import unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from verificar_posologia import _limpar, ler_secoes, tem_fonte  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent.parent
norm = lambda s: "".join(c for c in unicodedata.normalize("NFD", str(s or "").lower()) if unicodedata.category(c) != "Mn")


def raiz(p: str) -> str:
    """Grafias pt/es/en da mesma palavra: ritonavir, simvastatina/simvastatin, warfarina/varfarina."""
    p = norm(p).replace("th", "t").replace("ph", "f").replace("y", "i").replace("w", "v").replace("k", "c").replace("qu", "c").replace("z", "s").replace("ch", "c")
    p = re.sub(r"(.)\1", r"\1", p)
    return re.sub(r"(?:um|[aeo]|om|on|m|n)$", "", p) if len(p) > 6 else p


GENERICAS = set("acido acid cloreto carbonato hidroxido oxido azul potassium sodium calcium magnesium potassio sodio calcio fosfato citrato gluconato hepatitis hepatite mononitrato dinitrato isosorbide".split())
SAIS = set("cloridrato sulfato maleato fumarato sodico sodica calcico potassico de do da magnesico acetato fosfato bromidrato tartarato mesilato succinato".split())
# Classes escritas por extenso na 4.3 → prefixos ATC. Só classes fechadas e sem ambiguidade.
CLASSES = [
    (r"inhibidores\s+(?:\w+\s+){0,4}(?:de\s+la\s+)?(?:monoamino|mono\s*amino|MAO)|inibidores\s+(?:\w+\s+){0,4}(?:da\s+)?(?:monoamino|mono\s*amino|MAO)|\bIMAO", ["N06AF", "N06AG", "N04BD"], "IMAO"),
    (r"nitratos|dadores\s+de\s+[óo]xido\s+n[íi]trico|donadores\s+de\s+[óo]xido\s+n[íi]trico", ["C01DA"], "nitratos"),
    (r"(?:ergotam[íi]nic\w+|derivados\s+(?:da|do|del|de\s+la)\s+(?:ergotamina|cravagem|cornezuelo|ergot)|alcaloides?\s+(?:da|del|do|de\s+la)?\s*(?:cravagem|cornezuelo|ergot)|alcal[óo]ides\s+(?:da|do)\s+(?:cravagem|ergot))", ["N02CA", "G02AB"], "cravagem"),
    (r"inhibidores\s+de\s+la\s+PDE\s*-?5|inibidores\s+da\s+PDE\s*-?5|fosfodiesterase\s*(?:do\s+)?(?:tipo\s*)?5|fosfodiesterasa\s*(?:de\s+)?(?:tipo\s*)?5", ["G04BE"], "PDE5"),
]
# Frases em que o nome aparece sem ser uma associação proibida.
FORA = re.compile(r"hipersens|al[ée]rgic|alergia|(?:reac[çc]\w+|reacci\w+)\s+(?:\w+\s+){0,6}(?:a|ao|à|al)\b|excipient|intoler[âa]nc|angioedema|asma\b|broncoesp", re.I)
JUNTO = re.compile(r"concomit|junto|simult|associa|asocia|combina|tratad|tratamient|tratament|recib|receb|toma|administra|com\b|con\b|uso|utiliza", re.I)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("fichas")
    ap.add_argument("fontes", nargs="?")
    ap.add_argument("--saida", required=True)
    a = ap.parse_args()
    L = json.loads(Path(a.fichas).read_text(encoding="utf-8"))
    atc = json.loads((RAIZ / "atc.json").read_text(encoding="utf-8"))["fichas"]
    sec = {i: v["secoes"] for i, v in ler_secoes().items() if tem_fonte(v["secoes"])}
    if a.fontes:
        for i, v in json.loads(gzip.decompress(Path(a.fontes).read_bytes())).items():
            sec.setdefault(i, v["secoes"])
    simples = [f for f in L if "+" not in f["dci"]]
    # nome (raiz da palavra ou das duas palavras) → fichas
    nomes: dict[str, set[str]] = {}
    for f in simples:
        for n in [re.sub(r"\(.*?\)", "", f["dci"])] + (atc.get(f["id"], {}).get("nomes") or []):
            w = [x for x in re.split(r"[^a-z0-9]+", norm(n)) if x and x not in SAIS]
            if not w or re.search(r"vacina|imunoglob|insulin", norm(n)) or norm(f["dci"]).startswith("vacina"):
                continue
            k = " ".join(raiz(x) for x in w[:2]) if w[0] in GENERICAS or len(w[0]) < 5 else (raiz(w[0]) if len(w) == 1 or len(w[0]) > 6 else " ".join(raiz(x) for x in w[:2]))
            if len(k) >= 5:
                nomes.setdefault(k, set()).add(f["id"])
    por_id = {f["id"]: f for f in L}
    cod = lambda i: atc.get(i, {}).get("codigos") or []
    pares: dict = {}

    def junta(x: str, y: str, origem: str, prova: str) -> None:
        if x == y or set(re.split(r"\s*\+\s*", norm(por_id[x]["dci"]))) & {norm(por_id[y]["dci"])} or set(cod(x)) & set(cod(y)):
            return
        k = "|".join(sorted((x, y)))
        pares.setdefault(k, {"a": x, "b": y, "origem": origem, "prova": prova[:320]})

    com43 = 0
    for f in L:
        t = _limpar((sec.get(f["id"]) or {}).get("4.3"))
        if len(t) < 15:
            continue
        com43 += 1
        for frase in re.split(r"(?<=[.;•·\uf0b7])\s+|\s-\s|\s–\s", t):
            if FORA.search(frase) or not JUNTO.search(frase):
                continue
            w = [raiz(x) for x in re.split(r"[^a-z0-9]+", norm(frase)) if x and x not in SAIS]
            achados = {i for j in range(len(w)) for k in (w[j], " ".join(w[j:j + 2])) for i in nomes.get(k, ())}
            for i in achados:
                junta(f["id"], i, "rcm", frase)
            for rx, pre, nome in CLASSES:
                if re.search(rx, frase, re.I):
                    for g in simples:
                        if any(c.startswith(tuple(pre)) for c in cod(g["id"])):
                            junta(f["id"], g["id"], "rcm", frase)
    onc, sem = json.loads((Path(__file__).parent / "pares-onc.json").read_text(encoding="utf-8"))["grupos"], set()
    def fichas_de(n: str) -> set[str]:
        n = {"Meperidine": "Pethidine", "Rifampin": "Rifampicin", "Ergonovine": "Ergometrine", "Methylergonovine": "Methylergometrine", "Esmoprazole": "Esomeprazole", "St. John’s wort": "Hipericao"}.get(n, n)
        w = [raiz(x) for x in re.split(r"[^a-z0-9]+", norm(n))]
        r = nomes.get(w[0], set()) | nomes.get(" ".join(w[:2]), set())
        if not r:
            sem.add(n)
        return r
    for g in onc:
        for x in g["a"]:
            for y in g["b"]:
                for i in fichas_de(x):
                    for j in fichas_de(y):
                        k = "|".join(sorted((i, j)))
                        junta(i, j, "onc", g["grupo"])
                        if k in pares:
                            pares[k]["onc"] = g["grupo"]
    Path(a.saida).write_text(json.dumps(list(pares.values()), ensure_ascii=False, indent=0), encoding="utf-8")
    print(json.dumps({"fichas": len(L), "com_4.3": com43, "pares": len(pares), "rcm": sum(p["origem"] == "rcm" for p in pares.values()), "onc": sum("onc" in p for p in pares.values()), "onc_sem_ficha": sorted(sem)}, ensure_ascii=False))


if __name__ == "__main__":
    main()
