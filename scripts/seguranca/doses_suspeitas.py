#!/usr/bin/env python3
"""Procura doses suspeitas em todas as fichas publicadas (simulação 4 pedida pelo RG a 29-12-2026). Não usa IA.

Um sinal é só uma suspeita: confirma-se na fonte antes de lhe chamar erro. Regras:
- maximo: o «Máx.» de uma indicação é inferior à dose dessa mesma indicação;
- ddd: a maior dose diária da ficha é muito inferior, ou a menor muito superior, à dose diária definida pela OMS
  (WHO Collaborating Centre, atcddd.fhi.no; é uma medida estatística e não uma dose recomendada);
- semdose: uma linha diz quando dar ou repetir, mas não quanto;
- ausente: a dose não aparece em lado nenhum da fonte (muitas vezes é outra apresentação ou a soma de vários comprimidos);
- unidade: o número da ficha só existe na fonte com outra unidade (mg em vez de µg);
- periodo: a ficha dá uma dose por dia que na fonte só existe por semana ou mês, ou o contrário.

  node scripts/seguranca/exportar_fichas.mjs /tmp/fichas.json
  python3 scripts/seguranca/doses_suspeitas.py /tmp/fichas.json --ddd /tmp/ddd.json --saida /tmp/suspeitas.json [--ids a,b]
"""
from __future__ import annotations

import argparse
import gzip
import html
import json
import re
import sys
import time
import urllib.request
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from verificar_posologia import _limpar, _norm, ler_secoes, tem_fonte  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent.parent
N = r"\d+(?:[ \u00a0\u202f]\d{3})+(?!\d)|\d+(?:[.,]\d+)*"
UN = r"mg|g|mcg|µg|μg|ug|microgramas?|microgramos?|ng|UI|U|MUI|M\.?U\.?I\.?"
DOSE = re.compile(rf"(?<![\d.,/])({N})(?:\s*(?:{UN})?\s*(?:[-–—]|\ba\b)\s*({N}))?\s*({UN})(?![A-Za-zÀ-ÿµ])(?!\s?/\s?(?:\w*[lL]\b|kg|m2|m²|min|h\b|cm))(?!\s+(?:de\s+\w+\s+)?(?:por|/)\s*(?:kg|ml|m²))")
FATOR = {"g": 1000.0, "mg": 1.0, "ng": 1e-6}


def unidade(u: str) -> tuple[str, float]:
    """(tipo, fator): massa em mg, unidades em UI."""
    u = u.lower().replace(".", "")
    if u in ("mui", "mu"):
        return "UI", 1e6
    if u in ("ui", "u"):
        return "UI", 1.0
    return "mg", FATOR.get(u, 0.001)


def valor(n: str) -> float:
    """Vírgula = decimais; ponto seguido de três algarismos = milhares (fichas e documentos em português e espanhol)."""
    n = re.sub(r"[ \u00a0\u202f]", "", n)
    n = re.sub(r"(?<=\d)\.(?=\d{3}(?!\d))", "", n) if not n.startswith("0.") else n
    partes = n.replace(",", ".").split(".")
    return float(partes[0] + ("." + "".join(partes[1:]) if partes[1:] else ""))


PALAVRA = {"uma": 1, "una": 1, "duas": 2, "dos": 2, "três": 3, "tres": 3, "quatro": 4, "cuatro": 4}
VEZ = re.compile(r"(\d+|uma|una|duas|dos|tr[êe]s|quatro|cuatro)(?:\s*(?:[-–]|ou|a)\s*(\d+))?\s*(?:×|x|vez(?:es)?|veces)\s*(?:/|por|ao|al|a la|à|em cada|cada)\s*(d[ií]a|semana|m[êe]s)", re.I)
CADA = re.compile(r"(?:cada|em|de)\s*(\d+)(?:\s*(?:[-–]|ou|a|em)\s*(\d+))?\s*(h\b|horas|dias|semanas|meses)", re.I)
TOMAS = re.compile(r"em\s+(\d+)(?:\s*[-–a]\s*(\d+))?\s*(?:tomas|administrações|doses)", re.I)
MAX = re.compile(r"\bm[áa]x(?:\.|imo|ima)?\b", re.I)


def por_dia(depois: str) -> tuple[float, float, str] | None:
    """Vezes por dia (mín., máx.) do texto logo a seguir à dose; None se não se perceber."""
    t = depois[:70]
    if re.match(r"\s*(?:/|por |ao )\s*(?:dia|24\s*h)", t, re.I) or re.match(r"\s*(?:di[áa]ri[oa]s?|diari[oa]s?|por d[ií]a|al d[ií]a)", t, re.I):
        return 1, 1, "dia"
    if re.match(r"\s*(?:/|por |a la |à )\s*(?:semana|semanal)|\s*semana(?:l|is|les)\b", t, re.I):
        return 1 / 7, 1 / 7, "semana"
    m, c = VEZ.search(t), CADA.search(t)
    corte = DOSE.search(t)
    fim = corte.start() if corte else len(t)
    if m and m.start() <= fim:
        a = PALAVRA.get(m[1].lower()) or int(m[1])
        b = int(m[2] or a)
        d = {"d": 1, "s": 7, "m": 30}[m[3][0].lower()]
        return a / d, b / d, "dia" if d == 1 else m[3].lower()
    if c and c.start() <= fim and not c[0].lower().startswith(("em ", "de ")) or (c and c.start() <= fim and re.match(r"(em|de)\s*\d+\s*(?:em|/)", c[0], re.I)):
        a, b = int(c[1]), int(c[2] or c[1])
        h = {"h": 1, "d": 24, "s": 168, "m": 720}[c[3][0].lower()]
        if min(a, b) == 0:
            return None
        return 24 / (max(a, b) * h), 24 / (min(a, b) * h), "dia" if h == 1 else c[3].lower()
    return None


def ler(texto: str) -> list[dict]:
    """Doses de um texto: uma entrada por dose, com a linha, o tipo, o valor e, se se perceber, a dose diária."""
    out = []
    for i, linha in enumerate(str(texto or "").split("\n")):
        for m in DOSE.finditer(linha):
            tipo, f = unidade(m[3])
            lo, hi = valor(m[1]) * f, valor(m[2] or m[1]) * f
            if lo > hi:
                lo = hi  # «0,5–1 g» e «500 mg–1 g» já vêm certos; nos restantes conta o valor com unidade
            antes = linha[max(0, m.start() - 45):m.start()]
            ini = max(antes.rfind("."), antes.rfind(";"), antes.rfind("("))
            p = por_dia(linha[m.end():])
            out.append({"linha": i, "tipo": tipo, "lo": lo, "hi": hi, "max": bool(MAX.search(antes[ini + 1:] if not re.search(r"m[áa]x\.?\s*:?\s*$", antes, re.I) else antes)),
                        "dia": (lo * p[0], hi * p[1]) if p else None, "periodo": p[2] if p else None, "txt": linha[max(0, m.start() - 40):m.end() + 45]})
    return out


def r_maximo(f: dict) -> list[str]:
    if "+" in f["dci"]:
        return []  # o máximo é de um dos componentes
    s = []
    for campo in ("pos", "ped"):
        D = ler(f.get(campo))
        for i in {d["linha"] for d in D}:
            L = [d for d in D if d["linha"] == i]
            for x in (d for d in L if d["max"]):
                for d in L:
                    if d["max"] or d["tipo"] != x["tipo"]:
                        continue
                    if x["dia"] and d["dia"] and x["dia"][1] < d["dia"][0] * 0.98:
                        s.append(f"{campo}: máx. diário {x['dia'][1]:g} < dose diária {d['dia'][0]:g} {x['tipo']} | «…{x['txt']}…» | «…{d['txt']}…»")
                    elif x["periodo"] is None and d["lo"] > x["hi"] * 1.02:
                        s.append(f"{campo}: máx. {x['hi']:g} < dose {d['lo']:g} {x['tipo']} | «…{x['txt']}…» | «…{d['txt']}…»")
    return s[:2]


def ddds(atcs: set[str], cache: Path) -> dict:
    """{código ATC: [[valor, unidade, via], …]} do índice da OMS, um pedido por subgrupo, com cópia local."""
    d = json.loads(cache.read_text()) if cache.exists() else {}
    for g in sorted({a[:5] for a in atcs if len(a) == 7} - set(d.get("_grupos", []))):
        try:
            with urllib.request.urlopen(f"https://atcddd.fhi.no/atc_ddd_index/?code={g}&showdescription=no", timeout=40) as r:
                h = r.read().decode("utf-8", "replace")
        except OSError as e:
            print("DDD sem resposta:", g, e, file=sys.stderr)
            continue
        cod = ""
        for tr in re.findall(r"<tr[^>]*>(.*?)</tr>", h, re.S):
            c = [html.unescape(re.sub(r"<[^>]*>", "", x)).replace("\u00a0", " ").strip() for x in re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)]
            if len(c) < 5:
                continue
            cod = c[0] or cod
            if re.fullmatch(r"[\d.]+", c[2]):
                d.setdefault(cod, []).append([float(c[2]), c[3], c[4]])
        d.setdefault("_grupos", []).append(g)
        cache.write_text(json.dumps(d))
        time.sleep(0.4)
    return d


def r_ddd(f: dict, codigos: list[str], tab: dict, fator: float) -> list[str]:
    if "+" in f["dci"]:
        return []
    D = [x for c in codigos for x in tab.get(c, [])]
    ref = {"mg": [], "UI": []}
    for v, u, _ in D:
        if u.upper() in ("TU", "MU", "U"):
            ref["UI"].append(v * {"TU": 1e3, "MU": 1e6, "U": 1}[u.upper()])
        elif u in ("g", "mg", "mcg"):
            ref["mg"].append(v * {"g": 1000, "mg": 1, "mcg": 0.001}[u])
    s = []
    for tipo, R in ref.items():
        T = [d for d in ler(f.get("pos")) if d["tipo"] == tipo and d["dia"]]
        if not R or not T:
            continue
        alto = max(T, key=lambda d: d["dia"][1])
        if alto["dia"][1] > max(R) * fator:
            s.append(f"dose diária {alto['dia'][1]:g} {tipo}, {alto['dia'][1] / max(R):.1f}× a DDD ({max(R):g}) | «…{alto['txt']}…»")
        if alto["dia"][1] < min(R) / fator:
            s.append(f"maior dose diária {alto['dia'][1]:g} {tipo}, {alto['dia'][1] / min(R):.2f}× a DDD ({min(R):g}) | «…{alto['txt']}…»")
    return s


def r_unidade(f: dict, fonte: str) -> list[str]:
    larga = re.compile(rf"({N})(?:\s*(?:[-–—]|a|to|à|e|y|ou|o)\s*({N}))?\s*({UN})(?![A-Za-zÀ-ÿµ])", re.I)
    F: dict[str, set] = {}
    todos = set()
    for m in larga.finditer(fonte):
        for n in (m[1], m[2]):
            if n:
                t, k = unidade(m[3])
                F.setdefault(_norm(n), set()).add((t, k))
                todos.add((t, round(valor(n) * k, 9)))
    s = []
    for campo in ("pos", "ped", "ir", "ih"):
        for m in larga.finditer(str(f.get(campo) or "")):
            for n in (m[1], m[2]):
                if not n:
                    continue
                t, k = unidade(m[3])
                outras = F.get(_norm(n))
                if outras and (t, k) not in outras and (t, round(valor(n) * k, 9)) not in todos and any(o[0] == t for o in outras):
                    s.append(f"{campo}: {n} {m[3]}; na fonte {n} só aparece com outra unidade | «…{str(f[campo])[max(0, m.start() - 40):m.end() + 40]}…»")
    return s


def r_ausente(f: dict, fonte: str) -> list[str]:
    """Doses da posologia cujo valor não aparece em lado nenhum da fonte (nem noutra unidade, nem como produto simples)."""
    nums = {round(valor(x), 6) for x in re.findall(N, fonte)}
    s = []
    for d in ler(f.get("pos")):
        for v in {d["lo"], d["hi"]}:
            if not any(round(v * k, 6) in nums for k in (1, 1000, 0.001, 1e-6, 1e6)):
                s.append(f"{v:g} {d['tipo']} não aparece na fonte | «…{d['txt']}…»")
    return s


QUANTIDADE = re.compile(r"\d\s*(?:[a-zA-Zµ%.]*)?(?:mg|µg|mcg|g\b|U\.?I|MUI|M\.U|milh|m[lL]\b|%|mEq|mmol|MBq)|aplica|gota|comp|cáps|pulver|inala|saquet|supos|óvulo|ampola|pastilh|sistema|adesivo|penso|implant|colher|dose|frasco|enema|anel|camada|creme|pomada|gel|champô|embalag|quantidade|cutânea|tópic|sess|\buma?\b", re.I)
REPETE = re.compile(r"×/|cada \d|/dia|repetir|por dia", re.I)


def r_semdose(f: dict) -> list[str]:
    """Linhas «Indicação: …» que dizem quando dar ou repetir, mas não quanto (caso da adrenalina na asma)."""
    return [f"linha sem dose | «{x[:160]}»" for x in str(f.get("pos") or "").split("\n")
            if REPETE.search(x) and not QUANTIDADE.search(x) and not re.match(r"\s*(?:Duração|Administração|ECG|Esquema)", x)]


SEM = re.compile(r"\bseman|\bweek|\bsemaine|\bt[ýy]dn|\bhebdo", re.I)


def r_periodo(f: dict, s42: str) -> list[str]:
    s = []
    pos = str(f.get("pos") or "") + "\n" + str(f.get("ped") or "")
    toma_sem = re.compile(r"(?:(?:uma|una|1|duas|dos|2|3|tr[êe]s)\s*(?:vez|vezes|veces|×|x)|dose|dosis)?\s*(?:/|por|a la|à|cada)\s*(?:(?:uma|duas|dos|\d+)\s*)?semana|semanal", re.I)
    if toma_sem.search(s42) and not re.search(r"seman|\b(?:7|14|21|28)\s*dias", pos, re.I):
        m = toma_sem.search(s42)
        s.append(f"a fonte tem doses por semana e a ficha não | fonte: «…{s42[max(0, m.start() - 90):m.end() + 60]}…»")
    if toma_sem.search(pos) and not SEM.search(s42) and not re.search(r"\b(?:7|14|21|28|sete|siete)\s*d[ií]as", s42, re.I):
        m = toma_sem.search(pos)
        s.append(f"a ficha tem dose por semana e a fonte não | «…{pos[max(0, m.start() - 60):m.end() + 40]}…»")
    # a mesma quantidade: por dia na ficha, e na fonte sempre por semana (ou o contrário)
    ficha, font = {}, {}
    for t, out in ((pos, ficha), (s42, font)):
        for d in ler(re.sub(r"\n", " ", t) if t is s42 else t):
            if d["periodo"]:
                out.setdefault((d["tipo"], round(d["hi"], 6)), set()).add("dia" if d["periodo"] == "dia" else "outro")
    for k in ficha.keys() & font.keys():
        if not ficha[k] & font[k]:
            s.append(f"{k[1]:g} {k[0]}: na ficha por {'/'.join(ficha[k])}, na fonte por {'/'.join(font[k])}")
    return s


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("fichas")
    ap.add_argument("--ddd", default="", help="cópia local das DDD; sem ela a regra ddd não corre")
    ap.add_argument("--fator", type=float, default=5)
    ap.add_argument("--fontes", default="", help="documentos guardados por descarregar_fontes.py, para as fichas sem fonte no repositório")
    ap.add_argument("--ids", default="")
    ap.add_argument("--saida", default="")
    a = ap.parse_args()
    ids = set(filter(None, a.ids.split(",")))
    L = [f for f in json.loads(Path(a.fichas).read_text(encoding="utf-8")) if not ids or f["id"] in ids]
    atc = json.loads((RAIZ / "atc.json").read_text(encoding="utf-8"))["fichas"]
    cod = {f["id"]: atc.get(f["id"], {}).get("codigos") or [] for f in L}
    tab = ddds({c for v in cod.values() for c in v}, Path(a.ddd)) if a.ddd else {}
    sec, res, conta = ler_secoes(), [], Counter()
    if a.fontes:
        for k, v in json.loads(gzip.decompress(Path(a.fontes).read_bytes())).items():
            sec.setdefault(k, {"secoes": v.get("secoes", v)})
    for f in L:
        S = sec.get(f["id"], {}).get("secoes", {})
        sinais = {"maximo": r_maximo(f), "ddd": r_ddd(f, cod[f["id"]], tab, a.fator), "semdose": r_semdose(f)}
        conta["com_dose_diaria_lida"] += any(d["dia"] for d in ler(f.get("pos")))
        conta["com_ddd"] += any(c in tab for c in cod[f["id"]])
        if tem_fonte(S):
            conta["com_fonte"] += 1
            s42 = _limpar(S.get("4.2"))
            sinais["ausente"] = r_ausente(f, " ".join(_limpar(v) for v in S.values()))
            sinais["unidade"] = r_unidade(f, " ".join(_limpar(v) for v in S.values()))
            sinais["periodo"] = r_periodo(f, s42)
        sinais = {k: v for k, v in sinais.items() if v}
        for k in sinais:
            conta[k] += 1
        if sinais:
            res.append({"id": f["id"], "dci": f["dci"], "validada": bool(f.get("validada")), "sinais": sinais})
    print(json.dumps({"fichas": len(L), "com_sinal": len(res), **conta}, ensure_ascii=False))
    if a.saida:
        Path(a.saida).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
