#!/usr/bin/env python3
"""Marcas comerciais no texto das fichas (regra do RG, 29-12-2026: usar sempre o princípio ativo).

`encontrar(campos, nome)` devolve as marcas que aparecem nos campos clínicos; a verificação do tradutor
(`verificar_posologia.py`) recusa o texto quando há alguma. As marcas vêm do catálogo do Infomed
(`docs/infomed/catalogo.json.gz`) e do nome do medicamento da fonte. Os campos `marcas`, `apres`, `fonte`
e `notas` não contam: aí a marca identifica o documento ou o produto.

Uso: python3 scripts/marcas.py [--ids a,b] [--aplicar]   (lista as marcas que restam; --aplicar troca-as nas não validadas)
"""
from __future__ import annotations

import argparse
import functools
import gzip
import json
import re
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CAMPOS = ("ind", "pos", "ir", "ih", "ped", "ci", "prec", "intx", "gr", "al", "ea")
PALAVRA = re.compile(r"(?<![\wÀ-ú-])[A-ZÀ-Ú][\wÀ-ú]{3,}(?:-[\wÀ-ú]+)*")
# «não consta do RCM Durogesic»: aqui a marca identifica o documento consultado.
DOCUMENTO = re.compile(r"\b(?:RCM|FT|[Ff]icha técnica|rótulo)(?: d[eoa])? [A-ZÀ-Ú][\wÀ-ú-]+")
# Nomes de medicamentos que também são palavras comuns, siglas ou substâncias.
COMUNS = set("""vitamina leite tdpa nacl calcium balsamo penicilina helicobacter carga supositorios jaba tarmed cotrimoxazol
nitrendipino pred agua sais soro pasta creme gotas xarope adulto infantil solucao complexo alcool acido pomada
anti cloreto oxigenio normal glucose sodio ketoconazole comprimidos capsulas limao
bilina gh001 mm120 comp360 esteve""".split())


def sem(s: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn").lower()


@functools.lru_cache(maxsize=1)
def lexico(raiz: Path = RAIZ) -> tuple[dict[str, set[str]], frozenset[str]]:
    """({marca: {DCI}}, palavras das DCI). Uma palavra que também entra no nome de uma DCI não é marca."""
    d = json.loads(gzip.decompress((raiz / "docs" / "infomed" / "catalogo.json.gz").read_bytes()))
    linhas = d if isinstance(d, list) else next(v for v in d.values() if isinstance(v, list))
    dcis = [r["dci"] for r in linhas]
    for p in sorted((raiz / "edicao").glob("g[0-9][0-9].json")):
        dcis += [f["dci"] for f in json.loads(p.read_text(encoding="utf-8"))]
    palavras = frozenset(re.findall(r"[a-z]{4,}", " ".join(map(sem, dcis))))
    raizes = {w[:-1] for w in palavras}
    m: dict[str, set[str]] = {}
    for r in linhas:
        w = re.match(r"[A-Za-zÀ-ú][\wÀ-ú]{3,}(?:-[\wÀ-ú]+)*", r["nome"])
        if w and (k := sem(w[0])) not in palavras and k not in raizes and k[:-1] not in raizes and k not in COMUNS:
            m.setdefault(k, set()).add(r["dci"])
    return m, palavras


def do_nome(nome: str) -> set[str]:
    """Marca no início do nome do medicamento da fonte («INVIRASE 500 mg comprimidos» → invirase)."""
    w = re.match(r"\s*([A-Za-zÀ-ú][\wÀ-ú]{3,}(?:-[\wÀ-ú]+)*)", nome or "")
    _, palavras = lexico()
    k = sem(w[1]) if w else ""
    if not k or k in palavras or k in COMUNS or k[:-1] in {p[:-1] for p in palavras} or any(k.startswith(p[:7]) for p in palavras if len(p) > 6):
        return set()
    return {k}


def proprias(campos: dict) -> list[str]:
    """Nomes comerciais que a própria ficha regista em `marcas` e `fonte` (inclui os de Espanha, França e Chéquia)."""
    m = re.sub(r"\[.*?\]|\(.*?\)", "", str(campos.get("marcas") or ""))
    f = re.findall(r"(?:RCM(?: \w+)?(?: de)?|[Ff]icha técnica) ([A-ZÀ-Ú][\wÀ-ú-]{3,}[^(;]*)", str(campos.get("fonte") or ""))
    return [x for x in re.split(r"[;,/]| e |: ", m) if x[:1].isupper() or x.strip()[:1].isupper()] + f


def encontrar(campos: dict, nome: str = "") -> dict[str, list[str]]:
    """{campo: [marcas]}. As vacinas ficam de fora: a marca distingue vacinas que não são intermutáveis."""
    if str(campos.get("id") or "").startswith("vacina") or sem(nome).startswith("vacina"):
        return {}
    marcas, _ = lexico()
    todas = set(marcas) | do_nome(nome) | set().union(*(do_nome(x) for x in proprias(campos)), set())
    out = {}
    for c in CAMPOS:
        v = list(dict.fromkeys(x for x in PALAVRA.findall(DOCUMENTO.sub("", str(campos.get(c) or ""))) if sem(x) in todas))
        if v:
            out[c] = v
    return out


GENERO = r"(?:indicad|contraindicad|recomendad|utilizad|usad|estudad|administrad|interrompid|suspens|descontinuad|prescrit|aplicad|tomad|associad|aprovad|autorizad|excretad|metabolizad|eliminad|iniciad|destinad|ajustad|evitad|considerad|avaliad|reservad|concebid|testad)"


def dci_texto(dci: str) -> str:
    """«Paracetamol + Codeína (sulfato)» → «paracetamol + codeína»."""
    d = re.sub(r"\s*\([^)]*\)", "", dci).strip()
    return " + ".join(x[:1].lower() + x[1:] if not x[:2].isupper() else x for x in re.split(r"\s*\+\s*", d))


def trocar_marcas(t: str, mapa: dict[str, str]) -> str:
    """Troca cada marca de `mapa` ({marca sem acentos: princípio ativo}) no texto. Não mexe em números."""
    def nome(m: re.Match) -> str:
        art, w = m[1] or "", m[2]
        d = mapa.get(sem(w))
        if not d:
            return m[0]
        antes = t[:m.start()].rstrip(" ")
        inicio = not antes or antes[-1] in ".\n" or art[:1].isupper()
        a = art.strip().lower()
        # O género do princípio ativo varia: usar a preposição sem artigo.
        prep = {"do": "de ", "da": "de ", "dos": "de ", "das": "de ", "no": "em ", "na": "em ", "nos": "em ", "nas": "em ", "ao": "a ", "à": "a ",
                "aos": "a ", "às": "a ", "pelo": "por ", "pela": "por ", "o": "", "a": "", "os": "", "as": ""}.get(a, art)
        s = prep + d
        s = s[:1].upper() + s[1:] if inicio else s
        resto = m[3] or ""
        if d.split(" + ")[0].split(" ")[0].endswith("a") and " + " not in d and " de " not in d:
            resto = re.sub(GENERO + r"o\b", lambda x: x[0][:-1] + "a", resto)
        return s + resto
    return re.sub(r"(?<![\wÀ-ú-])((?:[DdNn]?[OoAa]s?|[Aa]os?|[Àà]s?|[Pp]el[oa]s?) )?([A-ZÀ-Ú][\wÀ-ú]{3,}(?:-[\wÀ-ú]+)*)®?"
                  r"(?: (?:[NHB]|II|Duoeffect|Unidose|Forte|Fuerte|Mite|Direkt|IP|MC|Pain Relief|Kendu|Breezhaler|Hermal|Cronodose|Fol Hausmann|Hausmann|Plus|Kids|HCT)(?![\w%]))?"
                  r"((?:(?: não| nunca| só| apenas| também)*(?: (?:está|é|foi|deve|deverá|pode|poderá|tem|sido|ser|estar|não|especificamente|encontra-se|principalmente|unicamente)){1,5} " + GENERO + r"[oa]\b)?)", nome, t)


def limpar_indicacao(t: str, mapa: dict[str, str], tirado: list | None = None) -> str:
    """«Coveram está indicado no tratamento da hipertensão» → «Tratamento da hipertensão». Nunca numa frase com «não» ou vírgula antes."""
    def f(m: re.Match) -> str:
        w = PALAVRA.match(re.sub(r"^[OA] ", "", m[2]))
        if not w or sem(w[0]) not in mapa or re.search(r"\bn[ãa]o\b|\bnunca\b|[,;]", m[2]):
            return m[0]
        if tirado is not None:
            tirado.append(m[0])
        return m[1] + ("Em " + m[4] if m[3] == "em" else m[4].upper())
    return re.sub(r"(^|\n|(?<=\. )|(?<=: ))([^.:\n]{3,80}?) (?:está|é|encontra-se|estão|são) (?:principalmente )?(?:indicad|destinad)[oa]s? (no|na|nos|nas|para o|para a|para|como|em|a)\s+(\w)", f, t)


def mapa_da_ficha(f: dict) -> dict[str, str]:
    marcas, _ = lexico()
    proprio = dci_texto(f["dci"])
    m = {k: proprio for x in proprias(f) for k in do_nome(x)}
    for v in encontrar(f).values():
        for w in v:
            k = sem(w)
            if k not in m and len(marcas.get(k, ())) == 1:
                m[k] = dci_texto(next(iter(marcas[k])))
    return m


def trocar_ficha(f: dict) -> dict:
    """Campos de uma ficha com as marcas trocadas pelo princípio ativo."""
    mapa, novo = mapa_da_ficha(f), {}
    for c in encontrar(f):
        t = limpar_indicacao(f[c], mapa) if c == "ind" else f[c]
        t = trocar_marcas(t, mapa)
        for d in set(mapa.values()):  # «atropina atropina 10 mg/ml»
            t = re.sub(rf"\b({re.escape(d)})(?: \(?{re.escape(d)}\b)+", r"\1", t, flags=re.I)
        if t != f[c]:
            novo[c] = t
    return novo


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--ids", default="")
    ap.add_argument("--aplicar", action="store_true", help="troca as marcas pelo princípio ativo nas fichas não validadas")
    a = ap.parse_args()
    if a.aplicar:
        from normalizar_posologia import trocar
        for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
            txt = p.read_text(encoding="utf-8")
            for f in json.loads(txt):
                if not f.get("validada") and (novo := trocar_ficha(f)):
                    txt = trocar(txt, f, novo)
            p.write_text(txt, encoding="utf-8")
    ids = set(filter(None, a.ids.split(",")))
    n = 0
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        for f in json.loads(p.read_text(encoding="utf-8")):
            if (not ids or f["id"] in ids) and (e := encontrar(f)):
                n += 1
                print(f"{f['id']}{' (validada)' if f.get('validada') else ''}: " + "; ".join(f"{c}: {', '.join(v)}" for c, v in e.items()))
    print(f"{n} ficha(s) com marcas no texto")


if __name__ == "__main__":
    main()
