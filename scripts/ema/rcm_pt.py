#!/usr/bin/env python3
"""Fichas-rascunho a partir do RCM em português da EMA (medicamentos de AIM centralizada).

Para cada DCI do PT em falta (lista de scripts/reconciliar.mjs --inventario) com medicamento
autorizado na EMA, descarrega o PDF «product information» em português, extrai as secções
4.1–4.9 do Anexo I e cria uma ficha-rascunho com a ligação ao RCM. O texto fica num ficheiro
.json.gz (mesmo formato do da CIMA) para o tradutor/resumidor Gemini; a ficha não leva texto
clínico nem fica validada.

O RCM da EMA está em português, mas é o RCM europeu: confirmar a comercialização em Portugal
no Infomed (marcas e apresentações ficam «a confirmar»).

Uso:
  curl -fsSL -o /tmp/ema.xlsx https://www.ema.europa.eu/en/documents/report/medicines-output-medicines-report_en.xlsx
  python3 scripts/ema/rcm_pt.py --inventario /tmp/inv.json --ema-xlsx /tmp/ema.xlsx --data 17-12-2026 \
      --secoes-saida docs/revisoes/ema/2026-12-17-secoes-ema.json.gz --relatorio /tmp/ema-rcm.json [--aplicar]
"""
from __future__ import annotations

import argparse
import gzip
import json
import re
import subprocess
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "scripts"))
from triagem_sem_cima import raiz  # noqa: E402

PDF = "https://www.ema.europa.eu/pt/documents/product-information/{slug}-epar-product-information_pt.pdf"
UA = "prontuario-terapeutico-ci"
PH = "Informação não disponível ou não validada. Rascunho: consultar o RCM (EMA), secção {s}."
SECOES = [f"4.{i}" for i in range(1, 10)]
# Subgrupos de uso local: a lista da EMA não diz a via, e um medicamento centralizado com o mesmo
# INN é quase sempre de outra forma (Quinsair inalado ≠ colírio de levofloxacina; Neofordex oral
# ≠ dexametasona tópica). Ficam para fonte própria.
LOCAIS = re.compile(r"^(13|14|15)(\.|$)|^7\.1(\.|$)|^6\.7(\.|$)|^9\.1\.10(\.|$)")
# Mesmo INN, indicação diferente da do subgrupo do PT (D24: não extrapolar entre indicações).
EXCLUIR = {
    "cetoconazol": "Ketoconazole Esteve só está autorizado na síndrome de Cushing; o subgrupo 1.2 é de antifúngicos.",
}


def chave(s: str) -> str:
    return raiz(s).replace("rr", "r")  # ganirrelix (PT) = ganirelix (INN)


def produtos_ema(xlsx: str) -> dict[str, list[dict]]:
    """raiz(INN) → medicamentos humanos AUTORIZADOS (originais primeiro)."""
    import openpyxl
    ws = openpyxl.load_workbook(xlsx, read_only=True).active
    cab, out = None, {}
    for r in ws.iter_rows(values_only=True):
        if cab is None:
            if r and r[0] == "Category":
                cab = [str(c) for c in r]
            continue
        d = dict(zip(cab, r))
        if d.get("Category") != "Human" or d.get("Medicine status") != "Authorised":
            continue
        inn = str(d.get("International non-proprietary name (INN) / common name") or "")
        if not inn or re.search(r"[;,/]| and ", inn):  # só monocomponentes
            continue
        out.setdefault(chave(inn), []).append(d)
    for lst in out.values():
        lst.sort(key=lambda d: (str(d.get("Generic")).lower() == "yes", str(d.get("Name of medicine"))))
    return out


def slug(d: dict) -> str:
    url = str(d.get("Medicine URL") or "")
    m = re.search(r"/EPAR/([^/?#]+)", url)
    return m.group(1) if m else re.sub(r"[^a-z0-9]+", "-", str(d["Name of medicine"]).lower()).strip("-")


def baixar(url: str, destino: Path) -> bool:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            corpo = r.read()
    except Exception as e:  # noqa: BLE001
        print(f"  falhou {url}: {e}", flush=True)
        return False
    if not corpo.startswith(b"%PDF"):  # a EMA devolve uma página HTML «Sorry» quando limita pedidos
        print(f"  não é PDF: {url}", flush=True)
        return False
    destino.write_bytes(corpo)
    return True


def secoes_do_rcm(pdf: Path) -> dict:
    txt = subprocess.run(["pdftotext", "-enc", "UTF-8", str(pdf), "-"], capture_output=True, text=True, check=True).stdout
    # Só o Anexo I (RCM); o resto do PDF é rotulagem e folheto informativo.
    fim = re.search(r"\n\s*ANEXO II\b", txt)
    txt = txt[: fim.start()] if fim else txt
    # Só títulos reais: «4.2 e 5.1.» no início de uma linha é uma remissão, não o início da secção 4.2.
    marcas = list(re.finditer(r"^\s*(4\.[1-9])\.?\s+(?=Indica|Posologia|Contra-?indica|Advert|Intera|Fertilidade|Gravidez|Efeitos|Sobredos)", txt, re.M))
    fim5 = re.search(r"^\s*5\.\s+PROPRIEDADES FARMACOL", txt, re.M)
    out = {}
    for i, m in enumerate(marcas):
        s = m.group(1)
        if s in out:  # o primeiro RCM do PDF (dosagens diferentes repetem as secções)
            continue
        ate = marcas[i + 1].start() if i + 1 < len(marcas) else (fim5.start() if fim5 else len(txt))
        corpo = txt[m.start():ate]
        corpo = re.sub(r"^\s*4\.[1-9]\.?[^\n]*\n", "", corpo, count=1)  # tira o título
        out[s] = re.sub(r"\n{2,}", "\n", re.sub(r"[ \t\xa0]+", " ", corpo)).strip()
    return out


def ficha(x: dict, d: dict, url: str, data: str) -> dict:
    nome = str(d["Name of medicine"])
    f = {"id": x["id_sugerido"], "dci": x["dci"], "grupo": int(x["grupo"])}
    if x.get("codigo") and int(x["grupo"]) != 17:
        f["cod"] = x["codigo"]
    elif int(x["grupo"]) == 17:
        f["sub"] = "Antídotos"
    f.update({
        "marcas": f"{nome} (AIM centralizada da UE; confirmar comercialização em Portugal no Infomed).",
        "apres": "A confirmar apresentações em Portugal.",
        "ind": PH.format(s="4.1"), "ea": PH.format(s="4.8"), "ci": PH.format(s="4.3"),
        "prec": PH.format(s="4.4"), "intx": PH.format(s="4.5"), "int": [],
        "pos": PH.format(s="4.2"), "ir": PH.format(s="4.2 (insuficiência renal)"),
        "ih": PH.format(s="4.2 (insuficiência hepática)"), "ped": PH.format(s="4.2 (população pediátrica)"),
        "gr": PH.format(s="4.6"), "al": PH.format(s="4.6 (amamentação)"),
        "tags": "rascunho-ema",
        "rcm": url,
        "fonte": (f"RCM {nome} (EMA, AIM centralizada, versão portuguesa), consultado em {data}. "
                  "Rascunho gerado automaticamente: texto clínico por redigir. Não validado."),
    })
    return f


def inserir(novas: list[dict], atc_extra: dict) -> None:
    """Acrescenta por texto para não reformatar os ficheiros (cada um tem o seu estilo)."""
    por: dict = {}
    for f in novas:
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
    linhas = [f"  ,{json.dumps(i, ensure_ascii=False)}: {json.dumps(e, ensure_ascii=False)}" for i, e in atc_extra.items()]
    if linhas:
        i = txt.rstrip().rindex("}"); j = txt[:i].rstrip().rindex("}"); k = txt[:j].rstrip().rindex("}")
        txt = txt[:k + 1] + "\n" + "\n".join(linhas) + txt[k + 1:]
        json.loads(txt)
        p.write_text(txt, encoding="utf-8")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--inventario", required=True)
    ap.add_argument("--ema-xlsx", required=True)
    ap.add_argument("--data", required=True, help="DD-MM-AAAA da consulta")
    ap.add_argument("--secoes-saida", required=True)
    ap.add_argument("--relatorio", required=True)
    ap.add_argument("--intervalo", type=float, default=15.0, help="segundos entre PDF (a EMA limita pedidos)")
    ap.add_argument("--aplicar", action="store_true")
    a = ap.parse_args()

    inv = json.loads(Path(a.inventario).read_text(encoding="utf-8"))
    ema = produtos_ema(a.ema_xlsx)
    existentes = set()
    for p in (RAIZ / "edicao").glob("g[0-9][0-9].json"):
        existentes |= {f["id"] for f in json.loads(p.read_text(encoding="utf-8"))}
    existentes |= set(re.findall(r'\bid:"([^"]+)"', (RAIZ / "index.html").read_text(encoding="utf-8")))

    novas, sem_pdf, secoes, atc_extra = [], [], {}, {}
    tmp = Path(tempfile.mkdtemp())
    for x in inv:
        if re.search(r"\s\+\s", x["dci"]) or x["id_sugerido"] in existentes or LOCAIS.search(x.get("codigo") or ""):
            continue
        base = re.sub(r"\(.*?\)", "", x["dci"]).strip()
        if base.lower() in EXCLUIR:
            sem_pdf.append({"dci": x["dci"], "motivo": EXCLUIR[base.lower()]})
            continue
        cands = ema.get(chave(base))
        if not cands:
            continue
        ok = None
        for d in cands[:3]:
            url = PDF.format(slug=slug(d))
            pdf = tmp / f"{slug(d)}.pdf"
            print(f"{x['dci']} → {d['Name of medicine']}", flush=True)
            if baixar(url, pdf):
                s = secoes_do_rcm(pdf)
                if "4.2" in s:
                    ok = (d, url, s)
            time.sleep(a.intervalo)
            if ok:
                break
        if not ok:
            sem_pdf.append({"dci": x["dci"], "candidatos": [str(d["Name of medicine"]) for d in cands[:3]]})
            continue
        d, url, s = ok
        f = ficha(x, d, url, a.data)
        novas.append(f)
        existentes.add(f["id"])
        secoes[f["id"]] = {"origem": "ema", "nome": str(d["Name of medicine"]), "ft_data": a.data, "rcm": url, "secoes": s}
        atc = [c.strip() for c in str(d.get("ATC code (human)") or "").split(";") if c.strip()]
        inn = str(d.get("International non-proprietary name (INN) / common name") or "").strip().lower()
        atc_extra[f["id"]] = {"codigos": atc, "nomes": [inn] * len(atc),  # nome do 5.º nível ATC = INN
                              "ema": [{"nome": str(d["Name of medicine"]), "numero": str(d.get("EMA product number") or ""),
                                       "atc": atc[0] if atc else "", "url": str(d.get("Medicine URL") or "")}],
                              "concordaEma": True if atc else None,
                              "nota": "Código ATC da lista de medicamentos da EMA; confirmar no índice ATC/DDD da OMS."
                              if atc else "A EMA não indica código ATC; procurar no índice da OMS."}

    Path(a.relatorio).write_text(json.dumps({"novas": [{"id": f["id"], "dci": f["dci"], "rcm": f["rcm"]} for f in novas],
                                             "sem_pdf": sem_pdf}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"novas": len(novas), "sem_pdf": len(sem_pdf)}))
    if not a.aplicar or not novas:
        return
    inserir(novas, atc_extra)
    out = RAIZ / a.secoes_saida
    out.parent.mkdir(parents=True, exist_ok=True)
    with gzip.open(out, "wt", encoding="utf-8") as fh:
        json.dump(secoes, fh, ensure_ascii=False)


if __name__ == "__main__":
    main()
