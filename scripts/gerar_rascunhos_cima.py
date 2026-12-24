#!/usr/bin/env python3
"""Gera fichas-rascunho a partir da saída de scripts/enriquecer_cima.py.

Sem texto clínico: os campos clínicos remetem para a secção da FT (CIMA).
O bot só preenche o que a CIMA dá de forma estruturada: código ATC, vias de
administração, ligação e data da FT. Marcas e apresentações portuguesas ficam
"a confirmar". O texto espanhol das secções 4.x fica num ficheiro à parte
(--secoes-saida, JSON comprimido) para a redação em português grupo a grupo.

Uso:
  python3 scripts/gerar_rascunhos_cima.py --entrada /tmp/out*.json \
      --data 17-12-2026 --secoes-saida docs/revisoes/cima/secoes-rascunhos.json.gz \
      --relatorio /tmp/rascunhos.json [--aplicar]
Sem --aplicar só mostra o que faria.
"""
from __future__ import annotations

import argparse
import gzip
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
API = "https://cima.aemps.es/cima/rest/"

VIAS_CIMA = {
    "VÍA ORAL": "PO", "VÍA BUCAL": "PO", "VÍA SUBLINGUAL": "SL",
    "VÍA INTRAVENOSA": "IV", "VÍA INTRAMUSCULAR": "IM", "VÍA SUBCUTÁNEA": "SC",
    "VÍA INHALATORIA": "inalatória", "VÍA NASAL": "nasal", "VÍA CUTÁNEA": "tópica",
    "VÍA TÓPICA": "tópica", "USO CUTÁNEO": "tópica", "VÍA OFTÁLMICA": "oftálmica", "VÍA ÓTICA": "auricular",
    "VÍA RECTAL": "retal", "VÍA VAGINAL": "vaginal", "VÍA TRANSDÉRMICA": "transdérmica",
}
LOCAIS = {"tópica", "oftálmica", "auricular", "nasal", "vaginal"}
ORDEM = ["PO", "SL", "IV", "IM", "SC", "inalatória", "nasal", "tópica", "oftálmica",
         "auricular", "retal", "vaginal", "transdérmica"]

PH = "Informação não disponível ou não validada. Rascunho: consultar a FT (CIMA), secção {s}."


def get(path: str, params: dict, intervalo: float):
    url = API + path + "?" + urllib.parse.urlencode(params)
    for tent in range(3):
        try:
            with urllib.request.urlopen(url, timeout=30) as r:
                corpo = r.read()
            time.sleep(intervalo)
            return json.loads(corpo) if corpo.strip() else None
        except Exception:  # noqa: BLE001
            time.sleep(2 * (tent + 1))
    return None


def vias_de(lst, desconhecidas: set) -> set:
    out = set()
    for v in lst or []:
        n = (v.get("nombre") or "").upper().strip()
        if n in VIAS_CIMA:
            out.add(VIAS_CIMA[n])
        elif n:
            desconhecidas.add(n)
    return out


def local(r: dict) -> bool:
    cod = str(r.get("codigo") or "")
    return r.get("grupo") in (13, 15) or cod.startswith("14.") or cod.startswith("7.1")


def processar(r: dict, intervalo: float, desconhecidas: set) -> dict:
    nreg = r["cima_nregistros"][0]
    det = get("medicamento", {"nregistro": nreg}, intervalo) or {}
    atc5 = [a for a in det.get("atcs") or [] if a.get("nivel") == 5]
    vias = vias_de(det.get("viasAdministracion"), desconhecidas)
    if not local(r):
        res = get("medicamentos", {"practiv1": r.get("cima_termo") or r["dci"]}, intervalo) or {}
        for m in res.get("resultados") or []:
            if (m.get("vtm") or {}).get("nombre", "").casefold() == (r.get("cima_vtm") or "").casefold():
                vias |= {v for v in vias_de(m.get("viasAdministracion"), desconhecidas) if v not in LOCAIS}
    return {"atc": [(a["codigo"], a["nombre"]) for a in atc5], "vias": [v for v in ORDEM if v in vias]}


def ficha(r: dict, extra: dict, data: str) -> dict:
    nome = r.get("cima_nome_escolhido") or ""
    fonte = (f"Ficha técnica {nome} (AEMPS/CIMA, Espanha, nreg {r['cima_nregistros'][0]})"
             + (f", de {r['cima_ft_data']}" if r.get("cima_ft_data") else "")
             + f", consultada em {data}."
             + (" Autorização revogada em Espanha." if r.get("cima_revogado") else "")
             + " Rascunho gerado automaticamente: texto clínico por redigir. Confirmar no RCM português.")
    f = {
        "id": r["id_sugerido"], "dci": r["dci"], "grupo": int(r["grupo"]),
    }
    if r.get("codigo") and r["grupo"] != 17:
        f["cod"] = r["codigo"]
    elif r["grupo"] == 17:
        f["sub"] = "Antídotos"
    f.update({
        "marcas": "A confirmar no Infomed.",
        "apres": f"A confirmar apresentações em Portugal (FT de referência: {nome}).",
        "ind": PH.format(s="4.1"),
        "ea": PH.format(s="4.8"),
        "ci": PH.format(s="4.3"),
        "prec": PH.format(s="4.4"),
        "intx": PH.format(s="4.5"),
        "int": [],
        "pos": PH.format(s="4.2"),
        "ir": PH.format(s="4.2 (insuficiência renal)"),
        "ih": PH.format(s="4.2 (insuficiência hepática)"),
        "ped": PH.format(s="4.2 (população pediátrica)"),
        "gr": PH.format(s="4.6"),
        "al": PH.format(s="4.6 (amamentação)"),
        "tags": "rascunho-cima",
    })
    if r.get("sem_comercializacao_pt"):  # data do catálogo do Infomed consultado (DD-MM-AAAA); D37
        f["marcas"] = f"Sem medicamento comercializado em Portugal (Infomed, {r['sem_comercializacao_pt']}). Em Espanha: {nome}."
        f["apres"] = f"Só em Espanha: {nome}."
        f["fonte"] = fonte.replace(" Confirmar no RCM português.", " Sem RCM português em vigor.")
        f["notas"] = ("Medicamento não comercializado em Portugal; comercializado em Espanha (CIMA/AEMPS, "
                      f"{data}). A ficha segue a ficha técnica espanhola.")
    if extra["vias"]:
        f["vias"] = ", ".join(extra["vias"])
    f["rcm"] = r["rcm_provisorio"]
    f.setdefault("fonte", fonte)
    return f


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--entrada", nargs="+", required=True)
    ap.add_argument("--data", required=True, help="DD-MM-AAAA da consulta")
    ap.add_argument("--secoes-saida")
    ap.add_argument("--relatorio", required=True)
    ap.add_argument("--intervalo", type=float, default=0.15)
    ap.add_argument("--aplicar", action="store_true")
    a = ap.parse_args()

    regs = [x for p in a.entrada for x in json.loads(Path(p).read_text(encoding="utf-8"))]
    existentes = set()
    pacotes = {}
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        pacotes[p.name] = json.loads(p.read_text(encoding="utf-8"))
        existentes |= {f["id"] for f in pacotes[p.name]}
    html = (RAIZ / "index.html").read_text(encoding="utf-8")
    existentes |= set(re.findall(r'\bid:"([^"]+)"', html))

    atc = json.loads((RAIZ / "atc.json").read_text(encoding="utf-8"))
    desconhecidas: set = set()
    novas, sem_cima, ignoradas, secoes = [], [], [], {}
    for i, r in enumerate(regs, 1):
        if not r.get("cima_nregistros"):
            sem_cima.append({"dci": r["dci"], "grupo": r["grupo"], "codigo": r.get("codigo"),
                             "termo": r.get("cima_termo"), "motivo": r.get("cima_motivo") or r.get("estado_fonte")})
            continue
        if r["id_sugerido"] in existentes:
            ignoradas.append({"id": r["id_sugerido"], "motivo": "id já existe"})
            continue
        extra = processar(r, a.intervalo, desconhecidas)
        f = ficha(r, extra, a.data)
        novas.append(f)
        existentes.add(f["id"])
        secoes[f["id"]] = {"nregistro": r["cima_nregistros"][0], "nome": r.get("cima_nome_escolhido"),
                           "ft_data": r.get("cima_ft_data"), "secoes": r.get("cima_secoes") or {}}
        atc["fichas"][f["id"]] = {"codigos": [c for c, _ in extra["atc"]], "nomes": [n for _, n in extra["atc"]],
                                  "ema": [], "concordaEma": None,
                                  "nota": ("Código da ficha da CIMA (AEMPS); confirmar no índice ATC/DDD da OMS."
                                           if extra["atc"] else
                                           "A ficha da CIMA não indica código ATC de 5.º nível; procurar no índice da OMS.")}
        print(f"[{i}/{len(regs)}] {f['id']} vias={f.get('vias', '')} atc={[c for c, _ in extra['atc']]}", flush=True)

    rel = {"novas": [{"id": f["id"], "dci": f["dci"], "grupo": f["grupo"], "cod": f.get("cod"),
                      "vias": f.get("vias"), "rcm": f["rcm"], "revogada": "revogada" in f["fonte"]} for f in novas],
           "sem_cima": sem_cima, "ignoradas": ignoradas, "vias_desconhecidas": sorted(desconhecidas)}
    Path(a.relatorio).write_text(json.dumps(rel, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"novas": len(novas), "sem_cima": len(sem_cima), "ignoradas": len(ignoradas),
                      "vias_desconhecidas": sorted(desconhecidas)}, ensure_ascii=False))
    if not a.aplicar:
        return
    # Acrescenta por texto para não reformatar os ficheiros (cada um tem o seu estilo).
    por_pacote: dict = {}
    for f in novas:
        por_pacote.setdefault(f"g{f['grupo']:02d}.json", []).append(f)
    for nome, lst in por_pacote.items():
        p = RAIZ / "edicao" / nome
        txt = p.read_text(encoding="utf-8")
        m = re.search(r"\{\n( *)\"", txt)
        k = len(m.group(1)) if m else 0
        i = txt.rindex("}")
        txt = txt[:i + 1] + "".join(",\n" + json.dumps(f, ensure_ascii=False, indent=k) for f in lst) + txt[i + 1:]
        json.loads(txt)
        p.write_text(txt, encoding="utf-8")
    txt = (RAIZ / "atc.json").read_text(encoding="utf-8")
    novos_atc = [f"  ,{json.dumps(i, ensure_ascii=False)}: {json.dumps(e, ensure_ascii=False)}"
                 for i, e in atc["fichas"].items() if i in {f["id"] for f in novas}]
    if novos_atc:
        i = txt.rstrip().rindex("}"); j = txt[:i].rstrip().rindex("}"); k = txt[:j].rstrip().rindex("}")
        txt = txt[:k + 1] + "\n" + "\n".join(novos_atc) + txt[k + 1:]
        json.loads(txt)
        (RAIZ / "atc.json").write_text(txt, encoding="utf-8")
    if a.secoes_saida and secoes:  # nada novo: não criar ficheiro vazio
        s = RAIZ / a.secoes_saida
        s.parent.mkdir(parents=True, exist_ok=True)
        with gzip.open(s, "wt", encoding="utf-8") as fh:
            json.dump(secoes, fh, ensure_ascii=False)


if __name__ == "__main__":
    main()
