#!/usr/bin/env python3
"""Fichas-rascunho de DCI sem medicamento comercializado em Portugal mas comercializadas noutro país da UE (D37).

Lê docs/cobertura/comercializadas-ue.json (lista escolhida à mão: DCI, produto e código na base
nacional) e só cria a ficha se a base nacional confirmar hoje a comercialização:
  - França (BDPM): especialidade «Commercialisée» com apresentação em «Déclaration de commercialisation»;
  - Chéquia (SÚKL, DLP): DODAVKY=1, entregue a farmácias e unidades de saúde nos últimos 6 meses.
Guarda o texto das secções 4.x do RCM francês ou checo no formato dos outros rascunhos, para o tradutor
Gemini (origens "fr" e "cz"). Sem texto clínico na ficha; nunca preenche `validada`.
Espanha (CIMA) continua em gerar_rascunhos_cima.py, com o campo `sem_comercializacao_pt`.

Uso: python3 scripts/rascunhos_ue.py --data DD-MM-AAAA --infomed DD-MM-AAAA --sukl AAAAMMDD \
         --secoes-saida docs/revisoes/ue/AAAA-MM-DD-secoes.json.gz [--aplicar]
Requer pdftotext (poppler-utils) para os RCM checos.
"""
from __future__ import annotations

import argparse
import csv
import gzip
import html
import io
import json
import re
import subprocess
import urllib.request
import zipfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
BDPM = "https://base-donnees-publique.medicaments.gouv.fr"
SUKL = "https://opendata.sukl.gov.cz/soubory"
PAIS = {"FR": ("França", "em", "BDPM/ANSM", "RCM francês", "fr"), "CZ": ("Chéquia", "na", "SÚKL", "RCM checo", "cz")}
PH = "Informação não disponível ou não validada. Rascunho: consultar o RCM ({r}), secção {s}."


def ler(url: str, **cab) -> bytes:
    with urllib.request.urlopen(urllib.request.Request(url, headers=cab), timeout=90) as r:
        return r.read()


class Remoto(io.RawIOBase):
    """Ficheiro remoto lido por partes (o ZIP dos RCM checos tem 2,6 GB)."""

    def __init__(self, url: str):
        self.url, self.pos = url, 0
        with urllib.request.urlopen(urllib.request.Request(url, method="HEAD"), timeout=60) as r:
            self.tam = int(r.headers["Content-Length"])

    def readable(self):
        return True

    def seekable(self):
        return True

    def tell(self):
        return self.pos

    def seek(self, o, w=0):
        self.pos = (0, self.pos, self.tam)[w] + o
        return self.pos

    def readinto(self, b):
        if self.pos >= self.tam:
            return 0
        d = ler(self.url, Range=f"bytes={self.pos}-{min(self.pos + len(b), self.tam) - 1}")
        b[:len(d)] = d
        self.pos += len(d)
        return len(d)


def partir(texto: str) -> dict:
    """Secções 4.1–4.9 a partir do texto do RCM (títulos no início da linha)."""
    texto = re.sub(r"[ \t\xa0]+", " ", texto.replace("\x0c", "\n"))
    fim = re.search(r"^ ?5\.? *(1\.?)? *(PROPRI|FARMAKOLOG)", texto, flags=re.M | re.I)
    p = re.split(r"^ ?(4\.[1-9])\.? ", texto[:fim.start()] if fim else texto, flags=re.M)
    out: dict = {}
    for n, corpo in zip(p[1::2], p[2::2]):
        out[n] = re.sub(r"\s*\n\s*", "\n", corpo).strip()
    return out


def franca(cis: str, listas: dict) -> tuple[bool, dict, str]:
    ok = listas["cis"].get(cis) == "Commercialisée" and cis in listas["cip"]
    s = ler(f"{BDPM}/medicament/{cis}/extrait").decode("utf-8", "replace")
    m = re.search(r"Mis à jour le : (\d\d)/(\d\d)/(\d{4})", s)
    s = re.sub(r"\s*\n\s*", " ", s)
    s = re.sub(r"<(br|/p|/li|/tr|/h\d|/div)\s*/?>", "\n", s, flags=re.I)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    # O índice lateral e o folheto repetem os títulos: fica o corpo mais comprido de cada secção.
    ini = s.rfind("4.1. Indications th")
    return ok, partir("\n" + s[ini:]), "-".join(m.groups()) if m else ""


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", required=True)
    ap.add_argument("--infomed", required=True, help="data do catálogo do Infomed usado para excluir Portugal")
    ap.add_argument("--sukl", required=True, help="data dos ficheiros da SÚKL (AAAAMMDD)")
    ap.add_argument("--secoes-saida", required=True)
    ap.add_argument("--aplicar", action="store_true")
    a = ap.parse_args()
    lista = json.loads((RAIZ / "docs/cobertura/comercializadas-ue.json").read_text(encoding="utf-8"))["dci"]
    existentes = {f["id"] for p in (RAIZ / "edicao").glob("g[0-9][0-9].json") for f in json.loads(p.read_text(encoding="utf-8"))}
    existentes |= set(re.findall(r'\bid:"([^"]+)"', (RAIZ / "index.html").read_text(encoding="utf-8")))
    lista = [r for r in lista if r["id"] not in existentes]
    fr = {"cis": {}, "cip": set()}
    if any(r["pais"] == "FR" for r in lista):
        for linha in ler(f"{BDPM}/download/file/CIS_bdpm.txt").decode("latin-1").splitlines():
            c = linha.split("\t")
            fr["cis"][c[0]] = c[6]
        for linha in ler(f"{BDPM}/download/file/CIS_CIP_bdpm.txt").decode("utf-8", "replace").splitlines():
            c = linha.split("\t")
            if c[4].startswith("Déclaration de commercialisation"):
                fr["cip"].add(c[0])
    cz, docs, spc = {}, {}, None
    if any(r["pais"] == "CZ" for r in lista):
        z = zipfile.ZipFile(io.BytesIO(ler(f"{SUKL}/SOD{a.sukl}/DLP{a.sukl}.zip")))
        tab = lambda n: csv.DictReader(io.StringIO(z.read(n).decode("cp1250", "replace")), delimiter=";")  # noqa: E731
        cz = {r["KOD_SUKL"]: r for r in tab("dlp_lecivepripravky.csv")}
        docs = {r["KOD_SUKL"]: r for r in tab("dlp_nazvydokumentu.csv")}
        spc = zipfile.ZipFile(io.BufferedReader(Remoto(f"{SUKL}/SOD{a.sukl}/SPC{a.sukl}.zip"), 1 << 20))
        nomes = {n.split("/")[-1]: n for n in spc.namelist()}

    novas, secoes, atc = [], {}, {}
    for r in lista:
        pais, em, base, doc, origem = PAIS[r["pais"]]
        if r["pais"] == "FR":
            ok, sec, data = franca(r["codigo_produto"], fr)
            ref = f"CIS {r['codigo_produto']}"
        else:
            d = docs[r["codigo_produto"]]
            ok, data = cz[r["codigo_produto"]]["DODAVKY"] == "1", d["DAT_ROZ_SPC"].replace(".", "-")
            txt = subprocess.run(["pdftotext", "-layout", "-", "-"], input=spc.read(nomes[d["SPC"]]), capture_output=True, check=True)
            sec, ref = partir(txt.stdout.decode("utf-8", "replace")), f"código SÚKL {r['codigo_produto']}, {d['SPC']}"
        falta = [s for s in ("4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.8") if len(sec.get(s, "")) < 15]
        print(r["id"], "comercializado" if ok else "NÃO COMERCIALIZADO", data, {k: len(v) for k, v in sec.items()}, "falta:", falta, flush=True)
        if not ok or {"4.1", "4.2", "4.3"} & set(falta):
            print("  ignorada", flush=True)
            continue
        ph = lambda s: PH.format(r=pais, s=s)  # noqa: E731
        f = {
            "id": r["id"], "dci": r["dci"], "grupo": r["grupo"], "cod": r["cod"],
            "marcas": f"Sem medicamento comercializado em Portugal (Infomed, {a.infomed}). {em.capitalize()} {pais}: {r['produto']}.",
            "apres": f"Só noutros países da UE ({pais}: {r['produto']}).",
            "ind": ph("4.1"), "ea": ph("4.8"), "ci": ph("4.3"), "prec": ph("4.4"), "intx": ph("4.5"), "int": [],
            "pos": ph("4.2"), "ir": ph("4.2 (insuficiência renal)"), "ih": ph("4.2 (insuficiência hepática)"),
            "ped": ph("4.2 (população pediátrica)"), "gr": ph("4.6"), "al": ph("4.6 (amamentação)"),
            "tags": "rascunho-ue", "vias": r["vias"],
            "fonte": f"{doc} de {r['produto']} ({base}, {ref})" + (f", de {data}" if data else "") + f", consultado em {a.data}. "
                     "Rascunho gerado automaticamente: texto clínico por redigir. Sem RCM português em vigor.",
            "notas": f"Medicamento não comercializado em Portugal; comercializado {em} {pais} ({base}, {a.data}). A ficha segue o {doc}."
                     + (f" {r['nota']}" if r.get("nota") else ""),
        }
        if r["pais"] == "FR":
            f["rcm"] = f"{BDPM}/medicament/{r['codigo_produto']}/extrait"
        novas.append(f)
        secoes[f["id"]] = {"nome": r["produto"], "ft_data": data, "origem": origem, "secoes": sec}
        cod = r.get("atc") or ""
        atc[f["id"]] = {"codigos": [cod] if cod else [], "nomes": [r["dci"]] if cod else [], "ema": [], "concordaEma": None,
                        "nota": "Código da base nacional de origem; confirmar no índice ATC/DDD da OMS." if cod else
                                "Código ATC por procurar no índice da OMS."}
    print(json.dumps({"novas": len(novas), "lista": len(lista)}))
    if not a.aplicar or not novas:
        return
    # Acrescenta por texto para não reformatar os ficheiros (como gerar_rascunhos_cima.py).
    for g in sorted({f["grupo"] for f in novas}):
        p = RAIZ / "edicao" / f"g{g:02d}.json"
        txt = p.read_text(encoding="utf-8")
        m = re.search(r"\{\n( *)\"", txt)
        k, i = len(m.group(1)) if m else 0, txt.rindex("}")
        txt = txt[:i + 1] + "".join(",\n" + json.dumps(f, ensure_ascii=False, indent=k) for f in novas if f["grupo"] == g) + txt[i + 1:]
        json.loads(txt)
        p.write_text(txt, encoding="utf-8")
    p = RAIZ / "atc.json"
    txt = p.read_text(encoding="utf-8")
    i = txt.rstrip().rindex("}")
    j = txt[:i].rstrip().rindex("}")
    k = txt[:j].rstrip().rindex("}")
    txt = txt[:k + 1] + "\n" + "\n".join(f"  ,{json.dumps(i, ensure_ascii=False)}: {json.dumps(e, ensure_ascii=False)}" for i, e in atc.items()) + txt[k + 1:]
    json.loads(txt)
    p.write_text(txt, encoding="utf-8")
    s = RAIZ / a.secoes_saida
    s.parent.mkdir(parents=True, exist_ok=True)
    with gzip.open(s, "wt", encoding="utf-8") as fh:
        json.dump(secoes, fh, ensure_ascii=False)


if __name__ == "__main__":
    main()
