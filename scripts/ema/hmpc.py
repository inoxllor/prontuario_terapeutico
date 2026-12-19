#!/usr/bin/env python3
"""Fichas-rascunho de plantas medicinais (grupo 21) a partir das monografias da UE do HMPC/EMA.

Para cada planta da lista (--lista, JSON [{id, dci, pagina, tags?}]), abre a página da EMA
(/en/medicines/herbal/<pagina>), escolhe a monografia final em vigor («final-european-union-herbal-
monograph» ou «final-community-herbal-monograph»; as versões «first-version»/«superseded» só
quando não há outra), descarrega o PDF (inglês), extrai as secções 4.1–4.9 e cria uma ficha-rascunho
`rascunho-hmpc` no grupo 21, sem texto clínico. O texto fica num .json.gz (formato dos outros
ficheiros de secções, origem «hmpc») para o tradutor Gemini (traduz e resume, distinguindo uso
bem estabelecido de uso tradicional). Nada fica validado; marcas e apresentações «a confirmar».

A EMA limita pedidos (HTTP 429 ou página «Sorry»): espaçar ~20 s.

Uso:
  python3 scripts/ema/hmpc.py --lista /tmp/plantas.json --data 19-12-2026 \
      --secoes-saida docs/revisoes/ema/2026-12-19-secoes-hmpc.json.gz --relatorio /tmp/hmpc.json [--aplicar]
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
import urllib.error
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).resolve().parent))
from rcm_pt import inserir  # noqa: E402

BASE = "https://www.ema.europa.eu"
UA = "prontuario-terapeutico-ci"
PH = "Informação não disponível ou não validada. Rascunho: consultar a monografia HMPC (EMA), secção {s}."
TITULOS = r"(?=Therapeutic|Posology|Contraindication|Special warnings|Interaction|Fertility|Pregnancy|Effects on ability|Undesirable|Overdose)"


def obter(url: str, intervalo: float, tentativas: int = 4) -> bytes | None:
    for i in range(tentativas):
        time.sleep(intervalo * (i + 1))
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=90) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None
            print(f"  HTTP {e.code} em {url}; nova tentativa", flush=True)
        except Exception as e:  # noqa: BLE001
            print(f"  {e} em {url}; nova tentativa", flush=True)
    return None


def escolher_monografia(html: str) -> str | None:
    links = sorted(set(re.findall(r'/en/documents/herbal-monograph/[^"\s]+\.pdf', html)))
    nome = lambda l: l.rsplit("/", 1)[1]
    # «final-european-union-herbal-monograph-…» ou «european-union-herbal-monograph-…-final-revision-1»
    finais = [l for l in links if "final" in nome(l) and not nome(l).startswith(("draft", "superseded"))
              and "herbal-monograph" in nome(l) and "addendum" not in l]
    actuais = [l for l in finais if not re.search(r"first-version|superseded|previous", l)]
    escolha = (actuais or finais)
    if not escolha:
        return None
    # Revisões mais recentes têm «revision-N» no nome: preferir o maior N.
    escolha.sort(key=lambda l: int((re.search(r"revision-(\d+)", l) or [0, 0])[1]), reverse=True)
    return BASE + escolha[0]


def secoes(pdf: Path) -> tuple[dict, str]:
    txt = subprocess.run(["pdftotext", "-enc", "UTF-8", str(pdf), "-"], capture_output=True, text=True, check=True).stdout
    ref = re.search(r"EMA/HMPC/\d+/\d{4}(?:\s*(?:Corr\.?\s*\d*|Rev\.?\s*\d*))?", txt)
    marcas = list(re.finditer(r"^\s*(4\.[1-9])\.?\s+" + TITULOS, txt, re.M))
    fim5 = re.search(r"^\s*5\.\s+Pharmacological properties", txt, re.M | re.I)
    out = {}
    for i, m in enumerate(marcas):
        s = m.group(1)
        if s in out:
            continue
        ate = marcas[i + 1].start() if i + 1 < len(marcas) else (fim5.start() if fim5 else len(txt))
        corpo = re.sub(r"^\s*4\.[1-9]\.?[^\n]*\n", "", txt[m.start():ate], count=1)
        out[s] = re.sub(r"\n{2,}", "\n", re.sub(r"[ \t\xa0]+", " ", corpo)).strip()
    return out, (ref.group(0).strip() if ref else "")


def ficha(p: dict, url: str, ref: str, data: str) -> dict:
    return {
        "id": p["id"], "dci": p["dci"], "grupo": 21, "sub": "Plantas medicinais (monografia HMPC)",
        "marcas": "A confirmar no Infomed.", "apres": "A confirmar apresentações em Portugal.",
        "ind": PH.format(s="4.1"), "ea": PH.format(s="4.8"), "ci": PH.format(s="4.3"),
        "prec": PH.format(s="4.4"), "intx": PH.format(s="4.5"), "int": [],
        "pos": PH.format(s="4.2"), "ir": PH.format(s="4.2 (insuficiência renal)"),
        "ih": PH.format(s="4.2 (insuficiência hepática)"), "ped": PH.format(s="4.2 (população pediátrica)"),
        "gr": PH.format(s="4.6"), "al": PH.format(s="4.6 (amamentação)"),
        "tags": "rascunho-hmpc, planta" + (", " + p["tags"] if p.get("tags") else ""),
        "vias": p.get("vias", "PO"),
        "rcm": url,
        "fonte": (f"Monografia da UE (HMPC/EMA) {p['latim']}" + (f" ({ref})" if ref else "")
                  + f", consultada em {data}. Rascunho: texto clínico por redigir (monografia em inglês). "
                  "Confirmar o RCM de cada medicamento em Portugal. Não validado."),
    }


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--lista", required=True)
    ap.add_argument("--data", required=True)
    ap.add_argument("--secoes-saida", required=True)
    ap.add_argument("--relatorio", required=True)
    ap.add_argument("--intervalo", type=float, default=20.0)
    ap.add_argument("--aplicar", action="store_true")
    a = ap.parse_args()
    lista = json.loads(Path(a.lista).read_text(encoding="utf-8"))
    existentes = {f["id"] for f in json.loads((RAIZ / "edicao" / "g21.json").read_text(encoding="utf-8"))}
    saida = RAIZ / a.secoes_saida
    sec = json.load(gzip.open(saida, "rt", encoding="utf-8")) if saida.exists() else {}
    novas, atc, rel = [], {}, []
    for p in lista:
        if p["id"] in existentes:
            rel.append({"id": p["id"], "estado": "ja-existe"}); continue
        pag = f"{BASE}/en/medicines/herbal/{p['pagina']}"
        html = obter(pag, a.intervalo)
        url = escolher_monografia(html.decode("utf-8", "replace")) if html else None
        if not url:
            rel.append({"id": p["id"], "estado": "sem-monografia", "pagina": pag}); print("sem monografia:", p["id"], flush=True); continue
        if p["id"] in sec and sec[p["id"]].get("rcm") == url:
            s, ref = sec[p["id"]]["secoes"], sec[p["id"]].get("ref", "")
        else:
            corpo = obter(url, a.intervalo)
            if not corpo or not corpo.startswith(b"%PDF"):
                rel.append({"id": p["id"], "estado": "pdf-falhou", "url": url}); print("pdf falhou:", url, flush=True); continue
            with tempfile.NamedTemporaryFile(suffix=".pdf") as t:
                Path(t.name).write_bytes(corpo)
                s, ref = secoes(Path(t.name))
        if not all(k in s for k in ("4.1", "4.2", "4.3", "4.8")):
            rel.append({"id": p["id"], "estado": "secoes-incompletas", "url": url, "secoes": sorted(s)}); print("secções incompletas:", p["id"], sorted(s), flush=True); continue
        sec[p["id"]] = {"origem": "hmpc", "nome": p["latim"], "ref": ref, "ft_data": a.data, "rcm": url, "secoes": s}
        novas.append(ficha(p, url, ref, a.data))
        atc[p["id"]] = {"codigos": [], "nomes": [], "ema": [], "concordaEma": None,
                        "nota": "Planta medicinal (monografia HMPC): sem código ATC de 5.º nível atribuído pela OMS à substância vegetal; confirmar no índice da OMS."}
        rel.append({"id": p["id"], "estado": "ok", "url": url, "ref": ref, "secoes": {k: len(v) for k, v in s.items()}})
        print("ok:", p["id"], ref, flush=True)
        saida.parent.mkdir(parents=True, exist_ok=True)
        with gzip.open(saida, "wt", encoding="utf-8") as fh:
            json.dump(sec, fh, ensure_ascii=False)
    Path(a.relatorio).write_text(json.dumps(rel, ensure_ascii=False, indent=1), encoding="utf-8")
    if a.aplicar and novas:
        inserir(novas, atc)
    print(f"{len(novas)} fichas novas; relatório em {a.relatorio}")


if __name__ == "__main__":
    main()
