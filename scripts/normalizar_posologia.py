#!/usr/bin/env python3
"""Põe a posologia das fichas na norma D48 com regras fixas, sem IA: abreviaturas, traços, frequências,
máximos e uma linha por indicação. Não interpreta o texto; o que as regras não apanham fica como está.

Um modelo gratuito foi experimentado a 29-12-2026 e recusado: trocou «uma vez por semana» por «1×/dia» no
metotrexato. Por isso `conserva` compara também a frequência com o período, a ordem das doses e as palavras.

  python3 scripts/normalizar_posologia.py [--ids a,b] [--aplicar] [--validadas] [--relatorio x.json]

Sem --aplicar só mostra. Fichas validadas (`--validadas`) nunca são alteradas: só saem no relatório.
"""
from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CAMPOS = ("pos", "ir", "ih", "ped")
N = r"\d+(?:[.,]\d+)*"
EXT = {"uma": "1", "um": "1", "duas": "2", "dois": "2", "três": "3", "quatro": "4", "cinco": "5", "seis": "6"}
QT = rf"(?:{N}|uma|duas|três|quatro|cinco|seis)"
MASSA = r"(?:mg|g|µg|UI|MUI|ml|mmol|mEq)(?:/(?:kg|m²|dose))*"
SUFIXO = rf"(?=\s*(?:{MASSA}\b|dias?\b|semanas?\b|m[eê]s(?:es)?\b|anos?\b|h\b|horas?\b|min(?:utos?)?\b|segundos?\b|×|vez(?:es)?\b|kg\b|%|comprimidos?\b|cápsulas?\b|gotas?\b|saquetas?\b|ampolas?\b|inalaç\w+|pulverizaç\w+|aplicaç\w+|pastilhas?\b|tomas\b|doses\b|injeç\w+))"
VIAS = {"oral": "PO", "subcutânea": "SC", "intravenosa": "IV", "intramuscular": "IM", "sublingual": "SL"}
VIA = "|".join(VIAS)
AUX = re.compile(r"(?:Adult|Crian|Idos|Doente|Pessoas|Lactent|Adolesc|Recém|Popula|Início|Iníc|Manuten|Dose|Ajust|Titula|Máx|Peso|Mulher|Homem|Homens|ClCr|TFG|Se |Nota|Dia|Semana|Fase|Primeir|Segund|Tercei|Alternativ|Depois|Grave|Ligeir|Moderad|Com |Sem |Até|Após|Em |Outr|Restant)")


def _num(x: str) -> str:
    return EXT.get(x.lower(), x)


def _intervalo(m: re.Match) -> str:
    antes = m.string[max(0, m.start() - 40):m.start()]
    if re.search(r"(?:aument|reduz|redu[çc]|diminu|pass|increment|elev|titul|desce|sub)\w*[^.;:]*\bde\s*$", antes, re.I):
        return m[0]  # «aumentar de 10 a 20 mg» não é um intervalo
    a, b = m[1], m[2]
    try:
        if float(a.replace(".", "").replace(",", ".")) >= float(b.replace(".", "").replace(",", ".")) and "." not in a + b:
            return m[0]
    except ValueError:
        return m[0]
    return f"{a}–{b}"


def norma(t: str, linhas: bool = False) -> str:
    """Texto na norma. As notas entre parênteses retos ficam intactas."""
    notas: list[str] = []
    t = re.sub(r"\[[^\]]*\]", lambda m: notas.append(m[0]) or f"\x00{len(notas) - 1}\x00", str(t or ""))
    s = re.sub
    t = s(r"\b(?:microgram[ao]s?|mcg)\b|μg", "µg", t)
    t = s(r"\bm2\b", "m²", t)
    t = s(r"\bi\.\s?v\.(?=\s*[a-zà-ÿ(,;])", "IV", t)
    t = s(r"\bi\.\s?m\.(?=\s*[a-zà-ÿ(,;])", "IM", t)
    # vias
    t = s(rf"(,\s*)?\b(?:por |em )?(?:via|administração por via) ({VIA}) (ou|e) (?:por )?(?:via )?({VIA})\b", lambda m: (", " if m[1] else "") + f"{VIAS[m[2]]} {m[3]} {VIAS[m[4]]}", t)
    t = s(rf"(,\s*)?\b(?:por |em )?via ({VIA})\b(?! d)", lambda m: (", " if m[1] else "") + VIAS[m[2]], t)
    t = s(r", oral(?=[,.;\n]|$)", ", PO", t)
    t = s(r", intramuscular profunda\b", ", IM profunda", t)
    t = s(r"\b(perfusão|perfusões|bólus|injeção|injeções) intravenosas?\b", r"\1 IV", t)
    # frequências: o período mantém-se sempre
    for per in ("dia", "semana", "mês"):
        t = s(rf"\b(?:de )?({QT}) (ou|a) ({QT}) vezes (?:por|ao|à) {per}\b", lambda m: f"{_num(m[1])}{'–' if m[2] == 'a' else ' ou '}{_num(m[3])}×/{per}", t, flags=re.I)
        t = s(rf"\b({N})\s*[-–]\s*({N}) (?:vezes|x) (?:por|ao|à) {per}\b", rf"\1–\2×/{per}", t)
        t = s(rf"\b({QT}) (?:vez|vezes|x) (?:por |ao |à |/ ?){per}\b", lambda m: f"{_num(m[1])}×/{per}", t, flags=re.I)
        t = s(rf"\b({N})\s*x\s*/\s*{per}\b", rf"\1×/{per}", t)
    t = s(rf"(?<=\d )({MASSA}) (?:por|ao) dia\b", r"\1/dia", t)
    t = s(rf"(?<=\d )({MASSA}) diári[ao]s?\b(?! (?:a|de|em|dividid|repartid))", r"\1/dia", t)
    # intervalos de tempo
    t = s(rf"\bde ({N}) em \1 (?:horas|h)\b", r"cada \1 h", t)
    t = s(rf"\b(?:a )?cada (?=(?:{N}|duas|três|quatro)\b)", "cada ", t)
    t = s(rf"\b({N}) horas?\b", r"\1 h", t)
    # traços
    t = s(rf"(?<![\d.,/–-])({N})\s*(?:-|–|a)\s*({N}){SUFIXO}", _intervalo, t)
    # máximo em fim de frase
    alvo = rf"(?:de |: ?)?((?:{N}(?:[–-]{N})?) (?:{MASSA})(?:/dia|/semana)?)(?=\s*(?:\.|;|$|\n))"
    t = s(rf"(?:(?:,|;)\s*|(?<=[.:] )|(?<=\n)|^)(?:com |sendo |e )?(?:até )?(?:à |a |uma? )?dose máxima (?:recomendada )?(diária )?(?:recomendada )?{alvo}",
          lambda m: f". Máx.: {m[2]}" + ("/dia" if m[1] and not re.search(r"/(?:dia|semana)$", m[2]) else ""), t)
    t = s(rf"(?:,|;)\s*(?:com |até )(?:a?o |um )máximo {alvo}", r". Máx.: \1", t)
    t = s(r"\.\s*\. Máx", ". Máx", t)
    t = s(r"([.:;]) *\. Máx\.:", lambda m: (". " if m[1] == "." else m[1] + " ") + "Máx.:", t)
    t = s(r"^\. Máx", "Máx", t)
    if linhas:
        def quebra(m: re.Match) -> str:
            ini = m.string[:m.start()].rsplit("\n", 1)[-1]
            if AUX.match(m[1]) or m.string[:m.start()].count("(") != m.string[:m.start()].count(")") or not re.match(r"[^:\n]{2,90}: ", ini) or AUX.match(ini):
                return m[0]
            return f".\n{m[1]}: "
        t = s(r"\. ([A-ZÁÉÍÓÚÂÊÔÃÕÇ][^:.;\n]{3,85}): ", quebra, t)
    t = s(r"[ \t]{2,}", " ", t)
    t = s(r" +([,.;])", r"\1", t)
    t = s(r"^([a-zà-ÿ])", lambda m: m[1].upper(), t)
    return s(r"\x00(\d+)\x00", lambda m: notas[int(m[1])], t).strip()


def _canon(t: str) -> str:
    """Forma comum às duas escritas, para as comparar."""
    t = re.sub(r"\s+", " ", str(t or "").lower())
    t = re.sub(r"\b(?:microgram[ao]s?|mcg)\b|μg", "µg", t).replace("m2", "m²")
    t = re.sub(r"\bi\.\s?v\.", "iv", t)
    t = re.sub(r"\bi\.\s?m\.", "im", t)
    for k, v in VIAS.items():
        t = re.sub(rf"\b{k}s?\b", v.lower(), t)
    for k, v in EXT.items():
        t = re.sub(rf"\b{k}\b", v, t)
    t = re.sub(rf"\bde ({N}) em \1 (?:horas|h)\b", r"cada \1 h", t)
    t = re.sub(r"\b1 (?=dose máxima|máximo)", "", t)
    return re.sub(r"[-–]", " ", t)


PERIODO = {"dia": r"/dia\b|(?:por|ao) dia\b|\bdiári\w*", "semana": r"/semana\b|(?:por|à) semana\b|\bseman(?:al|ais|almente)\b",
           "mês": r"/mês\b|(?:por|ao) mês\b|\bmensa\w+", "alternados": r"dias? alternad\w+|dias alternos"}


def conserva(antes: str, depois: str) -> list[str]:
    """O que mudou de conteúdo entre as duas escritas (lista vazia = só mudou a forma)."""
    a, d, out = _canon(antes), _canon(depois), []
    na, nd = re.findall(N, a), re.findall(N, d)
    if na != nd:
        out.append(f"números ou ordem: {[x for x in na if x not in nd] or na} → {[x for x in nd if x not in na] or nd}"[:300])
    for p, er in PERIODO.items():
        ca, cd = len(re.findall(er, a)), len(re.findall(er, d))
        if ca != cd:
            out.append(f"período «{p}»: {ca} → {cd}")
    livres = set("via por em a ao à cada de o um com e dose até máximo máxima máx dia diária diárias diário diários sendo recomendada recomendado vez vezes x h horas hora administração em no na".split())
    pal = lambda s: Counter(w for w in re.findall(r"[a-zà-ÿµ²]+", s) if w not in livres)  # noqa: E731
    fa, fd = pal(a), pal(d)
    if fa != fd:
        out.append(f"palavras: saíram {list((fa - fd).elements())[:8]}, entraram {list((fd - fa).elements())[:8]}")
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--ids", default="")
    ap.add_argument("--aplicar", action="store_true")
    ap.add_argument("--validadas", action="store_true")
    ap.add_argument("--relatorio", default="")
    a = ap.parse_args()
    ids, rel = set(filter(None, a.ids.split(","))), {}
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        txt = p.read_text(encoding="utf-8")
        for f in json.loads(txt):
            if (ids and f["id"] not in ids) or bool(f.get("validada")) != a.validadas or f["grupo"] == 22:
                continue
            novo = {c: norma(f.get(c), linhas=c == "pos") for c in CAMPOS}
            erros = {c: e for c in CAMPOS if (e := conserva(f.get(c) or "", novo[c]))}
            mud = {c: novo[c] for c in CAMPOS if c not in erros and novo[c] != (f.get(c) or "")}
            if not mud and not erros:
                continue
            rel[f["id"]] = {"antes": {c: f.get(c) for c in {**mud, **erros}}, "depois": mud, "recusado": erros}
            if a.aplicar and mud and not a.validadas:
                for ind in (0, 1, 2, None):
                    antigo = json.dumps(f, ensure_ascii=False, indent=ind)
                    if antigo in txt:
                        txt = txt.replace(antigo, json.dumps({**f, **mud}, ensure_ascii=False, indent=ind), 1)
                        break
                else:
                    rel[f["id"]]["recusado"]["ficheiro"] = ["formato não reconhecido"]
        if a.aplicar and not a.validadas:
            json.loads(txt)
            p.write_text(txt, encoding="utf-8")
    print(json.dumps({"com_mudancas": sum(bool(x["depois"]) for x in rel.values()), "campos_recusados": sum(len(x["recusado"]) for x in rel.values())}))
    if a.relatorio:
        Path(a.relatorio).write_text(json.dumps(rel, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
