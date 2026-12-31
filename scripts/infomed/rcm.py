#!/usr/bin/env python3
"""RCM português do Infomed para fichas-rascunho (acesso autorizado pelo Infarmed).

Para cada ficha NÃO validada cujo texto clínico ainda é rascunho («Rascunho: consultar…»),
escolhe no catálogo do Infomed (scripts/infomed/catalogo.py) um medicamento autorizado e
comercializado com a MESMA substância e uma via da ficha (a mesma correspondência de
sincronizar.mjs, lida de docs/infomed/sincronizacao.json), pesquisa-o pelo nome, confirma
forma farmacêutica e dosagem na linha da tabela e descarrega o RCM dessa linha. Extrai as
secções 4.1–4.9 com pdftotext e guarda-as num JSON comprimido no formato dos outros
ficheiros de secções ({id: {origem: "infomed", nome, secoes}}), que o tradutor Gemini
resume (sem traduzir). Regista na ficha `fonte` o RCM usado; não escreve texto clínico.

Com --novas, faz o mesmo para as DCI do PT SEM ficha que têm medicamento comercializado em
Portugal (`novasPossiveis` de sincronizar.mjs --inventario) e cria fichas-rascunho
`rascunho-infomed` (sem texto clínico; marcas e apresentações preenchidas depois por
sincronizar.mjs) com entrada sem código em atc.json.

Uso:
  python3 scripts/infomed/rcm.py --sinc docs/infomed/sincronizacao.json \
      --catalogo docs/infomed/catalogo.json.gz --saida docs/revisoes/infomed/secoes-infomed.json.gz \
      [--novas] [--max 40] [--aplicar] [--relatorio /tmp/infomed-rcm.json]
"""
from __future__ import annotations

import argparse
import gzip
import hashlib
import json
import re
import subprocess
import sys
import tempfile
import unicodedata
from datetime import date
from html.parser import HTMLParser
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from catalogo import Formulario, Sessao  # noqa: E402

RAIZ = Path(__file__).resolve().parents[2]
RASCUNHO = re.compile(r"Rascunho: consultar (a FT|o RCM)")
PH = "Informação não disponível ou não validada. Rascunho: consultar o RCM português (Infomed), secção {s}."


def sem(s: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFD", str(s or "").lower()) if unicodedata.category(c) != "Mn").strip()


class Tabela(HTMLParser):
    """Linhas da tabela de resultados (dt-medicamentos): índice, MED ID, nome, DCI, forma, dosagem."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.linhas: list[dict] = []
        self._tr = None
        self._td = None
        self._script = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "tr" and re.match(r"^\d+$", a.get("data-ri", "")):
            self._tr = {"i": int(a["data-ri"]), "cels": []}
        elif tag == "td" and self._tr is not None:
            self._td = []
        elif tag == "script":
            self._script = True

    def handle_endtag(self, tag):
        if tag == "script":
            self._script = False
        elif tag == "td" and self._tr is not None and self._td is not None:
            self._tr["cels"].append(" ".join(" ".join(self._td).split()))
            self._td = None
        elif tag == "tr" and self._tr is not None:
            c = self._tr["cels"]
            if len(c) >= 5:
                self.linhas.append({"i": self._tr["i"], "medid": c[0], "nome": re.sub(r"^\s*\S+\s+", "", c[1]).strip(),
                                    "nome_bruto": c[1], "dci": c[2], "forma": c[3], "dosagem": c[4]})
            self._tr = None

    def handle_data(self, data):
        if self._td is not None and not self._script:
            self._td.append(data)


def secoes(pdf: Path) -> dict:
    txt = subprocess.run(["pdftotext", "-layout", "-enc", "UTF-8", str(pdf), "-"], capture_output=True, text=True, check=True).stdout
    # «4.2 Posologia» ou «4.2.Posologia»; «4.8).» e «4.2 e 5.1» no início de uma linha são remissões.
    marcas = list(re.finditer(r"^\s*(4\.[1-9])(?:\.\s*|\s+)(?=[A-ZÀ-Ý])", txt, re.M))
    if not {"4.1", "4.2"} <= {m.group(1) for m in marcas}:
        marcas = list(re.finditer(r"^\s*(4\.[1-9])\.?\s+\S", txt, re.M))
    fim5 = re.search(r"^\s*5\.\s*PROPR?IEDADES FARMACOL", txt, re.M | re.I)
    out = {}
    for i, m in enumerate(marcas):
        s = m.group(1)
        if s in out:
            continue
        ate = marcas[i + 1].start() if i + 1 < len(marcas) else (fim5.start() if fim5 else len(txt))
        corpo = re.sub(r"^\s*4\.[1-9]\.?[^\n]*\n", "", txt[m.start():ate], count=1)
        out[s] = re.sub(r"\n{2,}", "\n", re.sub(r"[ \t\xa0]+", " ", corpo)).strip()
    return out


def com_fonte() -> set:
    """ids com texto da secção 4.2 em qualquer ficheiro de secções (CIMA, EMA, UE, Infomed)."""
    ids = set()
    for p in (RAIZ / "docs" / "revisoes").glob("*/*.json.gz"):
        with gzip.open(p, "rt", encoding="utf-8") as fh:
            d = json.load(fh)
        if isinstance(d, dict):
            ids |= {i for i, v in d.items() if isinstance(v, dict) and ((v.get("secoes") or {}).get("4.2") or "").strip()}
    return ids


def escolher(linhas: list[dict]) -> list[dict]:
    """Candidatos por ordem: marca de referência (não genérico) antes de genéricos; depois por nome."""
    return sorted(linhas, key=lambda l: (l.get("generico", "").lower() == "sim", l["nome"], l["forma"], l["dosagem"]))


def url_rcm(medid) -> str:
    """Ligação direta e estável ao PDF do RCM no Infomed (não precisa de sessão)."""
    return f"https://extranet.infarmed.pt/INFOMED-fo/download-ficheiro.xhtml?med_id={medid}&tipo_doc=rcm"


def baixar_rcm(s: Sessao, l: dict, destino: Path) -> dict | None:
    s.ultimo = None
    f, url = s.pagina()
    corpo, _, url2 = s.post(f, url, [("mainForm:btnDoSearch", "")],
                            {"mainForm:medicamento_input": l["nome"], "mainForm:dci_input": l["dci"]})
    html = corpo.decode("utf-8", "replace")
    t = Tabela()
    t.feed(html)
    alvo = next((x for x in t.linhas if sem(x["forma"]) == sem(l["forma"]) and sem(x["dosagem"]) == sem(l["dosagem"])
                 and sem(l["nome"]) in sem(x["nome_bruto"])), None)
    if not alvo:
        return None
    f2 = Formulario()
    f2.feed(html)
    botao = f"mainForm:dt-medicamentos:{alvo['i']}:pesqAvancadaDatableRcmIcon"
    corpo, tipo, _ = s.post(f2, url2, [(botao, botao)])
    if not corpo.startswith(b"%PDF"):
        return None
    destino.write_bytes(corpo)
    return {"medid": alvo["medid"], "sha256": hashlib.sha256(corpo).hexdigest(), "bytes": len(corpo)}


def criar(novas: list[dict], sec: dict) -> None:
    """Acrescenta as fichas-rascunho por texto (cada ficheiro tem o seu estilo) e a entrada em atc.json."""
    por: dict = {}
    for f in novas:
        d = sec[f["id"]]
        f.update({
            "marcas": "A confirmar no Infomed.", "apres": "A confirmar apresentações em Portugal.",
            "ind": PH.format(s="4.1"), "ea": PH.format(s="4.8"), "ci": PH.format(s="4.3"),
            "prec": PH.format(s="4.4"), "intx": PH.format(s="4.5"), "int": [],
            "pos": PH.format(s="4.2"), "ir": PH.format(s="4.2 (insuficiência renal)"),
            "ih": PH.format(s="4.2 (insuficiência hepática)"), "ped": PH.format(s="4.2 (população pediátrica)"),
            "gr": PH.format(s="4.6"), "al": PH.format(s="4.6 (amamentação)"),
            "tags": "rascunho-infomed",
            "rcm": url_rcm(d["medid"]),
            "fonte": (f"RCM português de {d['nome']} (Infomed, MED ID {d['medid']}), consultado em {d['consultado']}. "
                      "Rascunho gerado automaticamente: texto clínico por redigir. Não validado."),
        })
        por.setdefault(f"g{f['grupo']:02d}.json", []).append(f)
    for nome, lst in por.items():
        p = RAIZ / "edicao" / nome
        txt = p.read_text(encoding="utf-8")
        m = re.search(r"\{\n( *)\"", txt)
        k = len(m.group(1)) if m else 0
        i = txt.rindex("}")
        txt = txt[:i + 1] + "".join(",\n" + json.dumps(f, ensure_ascii=False, indent=k) for f in lst) + txt[i + 1:]
        json.loads(txt)
        p.write_text(txt, encoding="utf-8")
    p = RAIZ / "atc.json"
    txt = p.read_text(encoding="utf-8")
    nota = "Ficha criada a partir do RCM português (Infomed); código ATC por confirmar no índice da OMS."
    linhas = [f"  ,{json.dumps(f['id'], ensure_ascii=False)}: "
              + json.dumps({"codigos": [], "nomes": [], "ema": [], "concordaEma": None, "nota": nota}, ensure_ascii=False)
              for f in novas]
    i = txt.rstrip().rindex("}"); j = txt[:i].rstrip().rindex("}"); k = txt[:j].rstrip().rindex("}")
    txt = txt[:k + 1] + "\n" + "\n".join(linhas) + txt[k + 1:]
    json.loads(txt)
    p.write_text(txt, encoding="utf-8")


def registar_fonte(feitos: dict) -> None:
    """Regista em `fonte` e `rcm` das fichas o RCM português guardado."""
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        txt = p.read_text(encoding="utf-8")
        m = re.search(r"\{\n( *)\"", txt)
        k = len(m.group(1)) if m else 0
        mudou = False
        for f in json.loads(txt):
            d = feitos.get(f["id"])
            if not d or f.get("validada") or f"MED ID {d['medid']})" in (f.get("fonte") or ""):
                continue
            antigo = json.dumps(f, ensure_ascii=False, indent=k)
            if antigo not in txt:
                continue
            novo = dict(f)
            novo["fonte"] = (f"RCM português de {d['nome']} (Infomed, MED ID {d['medid']}), consultado em {d['consultado']}. "
                             + (f.get("fonte") or "") + " Texto clínico por redigir a partir do RCM português. Não validado.")
            # O texto é escrito a partir deste RCM: a ligação e a vigilância semanal (D60) têm de ser as dele.
            if "ema.europa.eu" not in (f.get("rcm") or ""):
                novo["rcm"] = url_rcm(d["medid"])
            txt = txt.replace(antigo, json.dumps(novo, ensure_ascii=False, indent=k), 1)
            mudou = True
        if mudou:
            json.loads(txt)
            p.write_text(txt, encoding="utf-8")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--sinc", required=True)
    ap.add_argument("--catalogo", required=True)
    ap.add_argument("--saida", required=True)
    ap.add_argument("--max", type=int, default=40)
    ap.add_argument("--intervalo", type=float, default=4.0)
    ap.add_argument("--aplicar", action="store_true", help="regista o RCM em `fonte` das fichas (e cria as novas)")
    ap.add_argument("--novas", action="store_true", help="criar fichas para as DCI do PT sem ficha")
    ap.add_argument("--so-sem-fonte", action="store_true", help="só fichas sem secção 4.2 guardada de nenhuma fonte")
    ap.add_argument("--relatorio", default="")
    a = ap.parse_args()

    sinc = {r["id"]: r for r in json.loads(Path(a.sinc).read_text(encoding="utf-8"))["fichas"]}
    cat = json.load(gzip.open(a.catalogo, "rt", encoding="utf-8"))
    hoje = date.today().strftime("%d-%m-%Y")
    saida = Path(a.saida)
    guardado = json.load(gzip.open(saida, "rt", encoding="utf-8")) if saida.exists() else {}

    existentes = set(re.findall(r'\bid:"([^"]+)"', (RAIZ / "index.html").read_text(encoding="utf-8")))
    alvos = []
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        for f in json.loads(p.read_text(encoding="utf-8")):
            existentes.add(f["id"])
            if a.novas:
                continue
            # Fichas-alvo: rascunho por redigir, não validadas, com correspondência no Infomed e ainda sem RCM guardado.
            r = sinc.get(f["id"])
            if (f.get("validada") or f["id"] in guardado or not r or not r.get("linhasVia")
                    or not RASCUNHO.search(f.get("pos") or "")):
                continue
            alvos.append((p, f, r))
    # Primeiro as fichas sem nenhuma fonte: sem texto da 4.2 o tradutor não as pode preencher.
    tem = com_fonte()
    alvos.sort(key=lambda t: t[1]["id"] in tem)
    if a.so_sem_fonte:
        alvos = [t for t in alvos if t[1]["id"] not in tem]
    if a.novas:
        for x in json.loads(Path(a.sinc).read_text(encoding="utf-8")).get("novasPossiveis", []):
            if x["id_sugerido"] in existentes or x["id_sugerido"] in guardado:
                continue
            f = {"id": x["id_sugerido"], "dci": x["dci"], "grupo": int(x["grupo"])}
            if int(x["grupo"]) == 17:
                f["sub"] = "Antídotos"
            elif x.get("codigo"):
                f["cod"] = x["codigo"]
            alvos.append((RAIZ / "edicao" / f"g{int(x['grupo']):02d}.json", f, x))
            existentes.add(f["id"])
    print(f"{len(alvos)} {'DCI sem ficha' if a.novas else 'fichas-rascunho'} com medicamento no Infomed e sem RCM guardado;"
          f" nesta execução até {a.max}")

    s = Sessao(a.intervalo)
    feitos, falhas = {}, []
    with tempfile.TemporaryDirectory() as tmp:
        for p, f, r in alvos[: a.max]:
            from_sinc = set(r["dciInfomed"])
            linhas = [l for l in cat["linhas"] if l.get("dci") in from_sinc and l.get("aim", "").lower() == "autorizado"
                      and l.get("comerc", "").lower() == "comercializado" and l.get("cft") in set(r["cftInfomed"])
                      and l.get("forma") in set(r["formas"])]
            ok = None
            for l in escolher(linhas)[:3]:
                try:
                    pdf = Path(tmp) / f"{f['id']}.pdf"
                    info = baixar_rcm(s, l, pdf)
                    if info:
                        sec = secoes(pdf)
                        if "4.2" in sec and len(sec) >= 5:
                            ok = (l, info, sec)
                            break
                except Exception as e:  # noqa: BLE001
                    print(f"  {f['id']}: {e}", file=sys.stderr)
            if not ok:
                falhas.append(f["id"])
                print(f"sem RCM: {f['id']}")
                continue
            l, info, sec = ok
            nome = f"{l['nome']} {l['dosagem']} {l['forma'].lower()}"
            feitos[f["id"]] = {"origem": "infomed", "nome": nome, "medid": info["medid"], "sha256": info["sha256"],
                               "consultado": hoje, "secoes": sec}
            print(f"RCM: {f['id']} ← {nome} (MED ID {info['medid']})")

    if a.relatorio:
        Path(a.relatorio).write_text(json.dumps({"novas" if a.novas else "rcm": [{"id": i, "nome": d["nome"], "medid": d["medid"]}
                                                 for i, d in feitos.items()], "falhas": falhas}, ensure_ascii=False, indent=1),
                                     encoding="utf-8")
    if a.novas and a.aplicar and feitos:
        criar([f for _, f, _ in alvos if f["id"] in feitos], feitos)  # as fichas novas já levam a fonte
    guardado.update(feitos)
    saida.parent.mkdir(parents=True, exist_ok=True)
    with gzip.open(saida, "wt", encoding="utf-8") as g:
        json.dump(guardado, g, ensure_ascii=False, separators=(",", ":"))

    if a.aplicar and feitos and not a.novas:
        registar_fonte(feitos)
    print(json.dumps({"alvos": len(alvos), "rcm": len(feitos), "falhas": len(falhas)}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
