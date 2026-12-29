#!/usr/bin/env python3
"""Põe a posologia das fichas na norma D48 com regras fixas, sem IA: abreviaturas, traços, frequências,
máximos e uma linha por indicação. Não interpreta o texto; o que as regras não apanham fica como está.

Um modelo gratuito foi experimentado a 29-12-2026 e recusado: trocou «uma vez por semana» por «1×/dia» no
metotrexato. Por isso `conserva` compara também a frequência com o período, a ordem das doses e as palavras.

  python3 scripts/normalizar_posologia.py [--ids a,b] [--aplicar] [--validadas] [--relatorio x.json]

Sem --aplicar só mostra. As fichas validadas ficam de fora, salvo com `--validadas`, que trata só dessas (também as de
`index.html`): o RG autorizou a 29-12-2026 a nova forma nas fichas já validadas, sem mudar doses, mantendo a validação.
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
AUX = re.compile(r"(?:Adult|Crian|Idos|Doente|Pessoas|Lactent|Adolesc|Recém|Popula|Início|Iníc|Manuten|Dose|Ajust|Titula|Máx|Peso|Mulher|Homem|Homens|ClCr|TFG|Se |Nota|Dia|Semana|Fase|Primeir|Segund|Tercei|Alternativ|Depois|Grave|Ligeir|Moderad|Com |Sem |Até|Após|Em |Outr|Restant|Quando|Habitual|Casos|Ajuste|Dura|Via |Resposta)")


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
    t = s(r"\b(?:de )?(\d+)/\1 (?:h )?a (\d+)/\2 h\b", r"cada \1–\2 h", t)
    t = s(r"\b(?:de )?(\d+)/\1 h\b", r"cada \1 h", t)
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
    t = s(r"\x00(\d+)\x00", lambda m: notas[int(m[1])], t).strip()
    return separar_administracao(t) if linhas else t


ADMIN = re.compile(r"(?<=[.;]) (?=(?:Os? (?:comprimidos?|óvulos?|conteúdo)|As? (?:cápsulas?|pastilhas?|saquetas?|suspensão|solução)|Dev(?:e|em) ser (?:engolid|tomad|administrad|deglutid|ingerid)\w+"
                   r"|Engolir|Deglutir|Ingerir|Tomar com|Dissolver|Agitar|Lavar|Administrar com|Pode(?:m)? ser tomad\w+|Não (?:mastigar|partir|esmagar|triturar))\b)")
DOSE = re.compile(rf"\d\s*(?:mg|g|µg|UI|MUI|ml|mmol|mEq|%)(?![a-zà-ÿ])|×/|cada {N}|\d (?:comprimidos?|cápsulas?|gotas?)|\b(?:dose|doses|máxim\w+|semanas?|meses|contraindicad\w+)\b", re.I)


def separar_administracao(t: str) -> str:
    """Passa para uma linha própria («Administração: …») o fim de uma linha que só diz como se toma, sem nenhuma dose."""
    out = []
    for linha in t.split("\n"):
        m = next((m for m in ADMIN.finditer(linha) if not DOSE.search(linha[m.end():]) and ":" not in linha[m.end():] and linha[:m.start()].count("(") == linha[:m.start()].count(")") and "[" not in linha[m.end():]), None)
        if m and re.match(r"[^:]{2,}: ", linha) and not re.match(r"(?:Administração|Instruções|Modo)", linha) and DOSE.search(linha[:m.start()]):
            out += [linha[:m.start()], "Administração: " + linha[m.end():]]
        else:
            out.append(re.sub(r"^(?:Instruções|Modo) de administração: *", "Administração: ", linha, flags=re.I))
    return "\n".join(out)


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
    t = re.sub(r"\b(\d+)/\1 (?:h )?a (\d+)/\2 h\b", r"cada \1 \2 h", t)
    t = re.sub(r"\b(\d+)/\1 h\b", r"cada \1 h", t)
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
    livres = set("via por em a ao à cada de o um com e dose até máximo máxima máx dia diária diárias diário diários sendo recomendada recomendado vez vezes x h horas hora administração instruções modo em no na".split())
    pal = lambda s: Counter(w for w in re.findall(r"[a-zà-ÿµ²]+", s) if w not in livres)  # noqa: E731
    fa, fd = pal(a), pal(d)
    if fa != fd:
        out.append(f"palavras: saíram {list((fa - fd).elements())[:8]}, entraram {list((fd - fa).elements())[:8]}")
    return out


def trocar(txt: str, f: dict, campos: dict) -> str:
    """Troca só o valor dos campos dados, na ficha `f`, sem mexer no resto do ficheiro (que mistura formatos)."""
    dec = json.JSONDecoder()
    for m in re.finditer(r"\{(?=\s*\"id\"\s*:\s*" + re.escape(json.dumps(f["id"])) + r")", txt):
        obj, fim = dec.raw_decode(txt, m.start())
        if obj != f:
            continue
        bloco = txt[m.start():fim]
        for c, v in campos.items():
            bloco, n = re.subn(rf'("{c}"\s*:\s*)"(?:[^"\\]|\\.)*"', lambda k: k[1] + json.dumps(v, ensure_ascii=False), bloco, count=1)
            if not n:
                raise ValueError(f"{f['id']}: campo {c} não encontrado")
        if json.loads(bloco) != {**f, **campos}:
            raise ValueError(f"{f['id']}: a troca alterou mais do que os campos pedidos")
        return txt[:m.start()] + bloco + txt[fim:]
    raise ValueError(f"{f['id']}: ficha não encontrada")


def base_validada(html: str) -> list[tuple[str, dict]]:
    """Fichas validadas escritas em `index.html` (uma por linha): a linha e os campos de posologia."""
    out = []
    for linha in re.findall(r"(?m)^\{id:\"[^\n]+", html):
        if re.search(r"[,{]validada:", linha):
            ficha = {"id": re.match(r'\{id:"([^"]+)', linha)[1]}
            for c in CAMPOS:
                if m := re.search(rf',{c}:("(?:[^"\\]|\\.)*")', linha):
                    ficha[c] = json.loads(m[1])
            out.append((linha, ficha))
    return out


def mudancas(f: dict, rel: dict) -> dict:
    novo = {c: norma(f.get(c), linhas=c == "pos") for c in CAMPOS}
    erros = {c: e for c in CAMPOS if (e := conserva(f.get(c) or "", novo[c]))}
    mud = {c: novo[c] for c in CAMPOS if c not in erros and novo[c] != (f.get(c) or "")}
    if mud or erros:
        rel[f["id"]] = {"antes": {c: f.get(c) for c in {**mud, **erros}}, "depois": mud, "recusado": erros}
    return mud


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
            mud = mudancas(f, rel)
            if a.aplicar and mud:
                txt = trocar(txt, f, mud)
        if a.aplicar:
            json.loads(txt)
            p.write_text(txt, encoding="utf-8")
    if a.validadas:
        p = RAIZ / "index.html"
        html = p.read_text(encoding="utf-8")
        for linha, f in base_validada(html):
            if ids and f["id"] not in ids:
                continue
            nova = linha
            for c, v in mudancas(f, rel).items():
                nova = nova.replace(f",{c}:" + json.dumps(f[c], ensure_ascii=False), f",{c}:" + json.dumps(v, ensure_ascii=False), 1)
            html = html.replace(linha, nova, 1)
        if a.aplicar:
            p.write_text(html, encoding="utf-8")
    print(json.dumps({"com_mudancas": sum(bool(x["depois"]) for x in rel.values()), "campos_recusados": sum(len(x["recusado"]) for x in rel.values())}))
    if a.relatorio:
        Path(a.relatorio).write_text(json.dumps(rel, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
