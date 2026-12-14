#!/usr/bin/env python3
"""Enriquece a lista de DCI em falta com dados provisórios da API pública CIMA (AEMPS).

NUNCA preenche campos clínicos da ficha. Guarda o link da ficha técnica (FT) e, com
--secoes, o texto das secções 4.x da FT espanhola para o redator ler (fonte provisória:
confirmar sempre no RCM português). Mantém revisao_clinica: pendente.

Entrada (uma das duas):
  --reconciliacao docs/revisoes/AAAA-MM-DD-reconciliacao.json   (saída de scripts/reconciliar.mjs)
  --inventario lista.json                                       ([{dci, codigo, grupo}, ...])

Pesquisa por princípio ativo (practiv1), com a grafia espanhola da DCI; o parâmetro
`nombre` da API procura no nome do medicamento e falha nas marcas (ex.: cefaclor → Ceclor).
"""
from __future__ import annotations

import argparse
import html
import json
import re
import time
import unicodedata
from pathlib import Path

import requests

BASE = "https://cima.aemps.es/cima/rest"
SECOES = ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7", "4.8", "4.9"]

# Regras PT → ES (ordem importa). Só grafia; não muda o sentido.
REGRAS = [
    (r"\bbenzil", "bencil"), (r"ss", "s"), (r"ção\b", "ción"), (r"ções\b", "ciones"),
    (r"ão\b", "ón"), (r"\binterferão", "interferón"), (r"colquicina", "colchicina"),
    (r"ç", "z"), (r"nh", "ñ"), (r"lh", "ll"), (r"ómega", "omega"),
    (r"floxacina\b", "floxacino"), (r"potássic[oa]", "potásica"), (r"\bsódic[oa]", "sódica"), (r"\bcálcic[oa]", "cálcica"),
]
# Palavras de sal/forma que a CIMA põe noutra ordem ou omite no princípio ativo.
SAIS = re.compile(r"\b(cloridrato|bromidrato|sulfato|fosfato|acetato|citrato|maleato|mesilato|tartarato|"
                  r"succinato|fumarato|besilato|sódic[oa]|potáss?ic[oa]|cálcic[oa]|dipotáss?ic[oa]|procaínic[oa]|"
                  r"di-hidratad[oa]|mono-hidratad[oa]|de|do|da)\b", re.I)


def sem_acentos(s: str) -> str:
    return unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().casefold()


def para_es(dci: str) -> list[str]:
    """Candidatos de pesquisa em espanhol, do mais ao menos específico."""
    base = re.sub(r"\(.*?\)", "", dci).strip().lower()
    es = base
    for a, b in REGRAS:
        es = re.sub(a, b, es)
    cand = [es]
    if re.match(r"ceto", es):  # cetoconazol → ketoconazol, cetotifeno → ketotifeno (mas cetirizina fica)
        cand.append("k" + es[1:])
    cand.append(base)
    nucleo = re.sub(r"\s+", " ", SAIS.sub(" ", es)).strip()
    if nucleo and nucleo not in cand:
        cand.append(nucleo)
    return [c for i, c in enumerate(cand) if c and c not in cand[:i]]


def componentes(dci: str) -> int:
    return len([p for p in re.split(r"\s\+\s", dci) if p.strip()])


def get_json(session: requests.Session, url: str, params: dict) -> dict | list | None:
    r = session.get(url, params=params, timeout=30)
    if r.status_code == 204 or not r.content:
        return None
    r.raise_for_status()
    return r.json()


def pesquisar(session: requests.Session, dci: str, intervalo: float) -> tuple[list[dict], str]:
    partes = [p.strip() for p in re.split(r"\s\+\s", dci)]
    for termo in para_es(partes[0]):
        params = {"practiv1": termo}
        if len(partes) > 1:
            params["practiv2"] = para_es(partes[1])[0]
        d = get_json(session, f"{BASE}/medicamentos", params)
        time.sleep(intervalo)
        res = (d or {}).get("resultados") or [] if isinstance(d, dict) else []
        if res:
            return res, termo
    return [], ""


def tem_ft(item: dict) -> str:
    for d in item.get("docs") or []:
        if d.get("tipo") == 1 and d.get("urlHtml"):
            return d["urlHtml"]
    return ""


# Vias esperadas por grupo do PT: evita escolher um colírio ou um creme para uma ficha sistémica.
VIAS_GRUPO = {13: ("CUTÁNEA", "TÓPICA"), 15: ("OFTÁLMICA",), 14: ("NASAL", "ÓTICA", "BUCAL", "BUCOFARÍNGEA", "OROFARÍNGEA"),
              7: ("VAGINAL", "ORAL", "INTRAVESICAL")}
SISTEMICAS = ("ORAL", "INTRAVENOSA", "INTRAMUSCULAR", "SUBCUTÁNEA", "INHALATORIA", "SUBLINGUAL",
              "PERFUSIÓN", "PARENTERAL", "RECTAL", "TRANSDÉRMICA", "BUCAL")


def vias_ok(it: dict, grupo: int | None) -> bool:
    vias = " ".join((v.get("nombre") or "") for v in it.get("viasAdministracion") or []).upper()
    if not vias or grupo is None:
        return True
    return any(v in vias for v in VIAS_GRUPO.get(grupo, SISTEMICAS))


def escolher(resultados: list[dict], dci: str, termo: str, grupo: int | None = None) -> dict | None:
    n = componentes(dci)
    alvo = sem_acentos(termo)
    # Sal/forma pedida na DCI (ex.: procaínica): tem de aparecer no nome ou na dose do medicamento,
    # porque o VTM da CIMA ignora o sal (benzatina e procaína são ambas «bencilpenicilina»).
    sais = [sem_acentos(m)[:6] for m in SAIS.findall(para_es(dci)[0]) if len(m) > 3] if n == 1 else []
    melhor, pontos = None, -1
    for it in resultados:
        vtm = sem_acentos(((it.get("vtm") or {}).get("nombre")) or "")
        nvtm = len([p for p in re.split(r"\s*(?:\+|,|\by\b)\s*", vtm) if p.strip()]) if vtm else 0
        # Filtros obrigatórios: mesmo princípio ativo (evita cloroquina → hidroxicloroquina),
        # mesmo número de componentes (evita piperacilina → piperacilina/tazobactam) e via
        # compatível com o grupo (evita um colírio ou um creme para uma ficha sistémica).
        if n == 1 and vtm and not (vtm == alvo or alvo.startswith(vtm + " ") or vtm.startswith(alvo + " ")):
            continue
        if vtm and nvtm != n:
            continue
        if not vias_ok(it, grupo):
            continue
        texto = sem_acentos((it.get("nombre") or "") + " " + (it.get("dosis") or ""))
        if any(x not in texto for x in sais):
            continue
        p = 10
        if vtm == alvo:
            p += 5
        if not (it.get("estado") or {}).get("rev"):
            p += 10  # autorizado
        if it.get("comerc"):
            p += 5
        if tem_ft(it):
            p += 8
        if p > pontos:
            melhor, pontos = it, p
    return melhor if pontos >= 10 else None


def limpar(h: str) -> str:
    # Estripar as tags ANTES de decodificar as entidades (senão "&lt;30" vira tag e desaparece).
    t = re.sub(r"<(br|/p|/li|/tr|/h\d)\s*/?>", "\n", h, flags=re.I)
    t = re.sub(r"<[^>]+>", " ", t)
    t = html.unescape(t)
    t = re.sub(r"[ \t\xa0]+", " ", t)
    return re.sub(r"\n\s*\n+", "\n", t).strip()


def secoes(session: requests.Session, nreg: str, intervalo: float) -> dict:
    out = {}
    for s in SECOES:
        d = get_json(session, f"{BASE}/docSegmentado/contenido/1", {"nregistro": nreg, "seccion": s})
        time.sleep(intervalo)
        if isinstance(d, list) and d:
            out[s] = limpar(" ".join(x.get("contenido") or "" for x in d))
        elif isinstance(d, dict) and d.get("contenido"):
            out[s] = limpar(d["contenido"])
    return out


def enriquecer(row: dict, session: requests.Session, intervalo: float, com_secoes: bool) -> dict:
    dci = row.get("dci") or ""
    out = dict(row)
    out.update(cima_nregistros=[], fonte_provisoria="", rcm_provisorio="", cima_nome_escolhido="",
               cima_lab="", cima_termo="", estado_fonte="sem_cima", revisao_clinica="pendente")
    try:
        res, termo = pesquisar(session, dci, intervalo)
        out["cima_resultados"] = len(res)
        out["cima_termo"] = termo
        g = row.get("grupo")
        it = escolher(res, dci, termo, int(g) if str(g).isdigit() else None)
        if not it:
            return out
        nreg = str(it.get("nregistro") or "")
        url = tem_ft(it) or f"https://cima.aemps.es/cima/dochtml/ft/{nreg}/FT_{nreg}.html"
        estado = it.get("estado") or {}
        out.update(
            cima_nregistros=[nreg],
            cima_nome_escolhido=it.get("nombre") or "",
            cima_lab=it.get("labtitular") or "",
            cima_vtm=((it.get("vtm") or {}).get("nombre")) or "",
            cima_revogado=bool(estado.get("rev")),
            rcm_provisorio=url,
            cima_ft_data=next((time.strftime("%d-%m-%Y", time.gmtime(d["fecha"] / 1000)) for d in it.get("docs") or []
                               if d.get("tipo") == 1 and d.get("fecha")), ""),
            fonte_provisoria=(f"Ficha técnica {it.get('nombre', '')} (AEMPS/CIMA, Espanha, nreg {nreg}). "
                              "Fonte provisória — confirmar no RCM português antes de validar."),
            estado_fonte="fonte_provisoria_cima",
        )
        if com_secoes and nreg:
            out["cima_secoes"] = secoes(session, nreg, intervalo)
    except (requests.RequestException, ValueError, KeyError) as e:
        out["erro"] = f"cima: {str(e)[:200]}"
    return out


def ler_entrada(args: argparse.Namespace) -> list[dict]:
    if args.reconciliacao:
        rec = json.loads(Path(args.reconciliacao).read_text(encoding="utf-8"))
        linhas = []
        for g, v in sorted(rec["emFalta"].items(), key=lambda x: int(x[0])):
            if args.grupo and int(g) not in args.grupo:
                continue
            tipos = ["simples"] + (["associacoes"] if args.associacoes else [])
            for t in tipos:
                for p in v[t]:
                    linhas.append({"dci": p["dci"], "codigo": p["cod"], "grupo": int(g)})
        return linhas
    inv = json.loads(Path(args.inventario).read_text(encoding="utf-8"))
    if not isinstance(inv, list):
        raise ValueError("--inventario deve ser lista JSON")
    return [r for r in inv if not args.grupo or int(r.get("grupo") or 0) in args.grupo]


def run(args: argparse.Namespace) -> None:
    linhas = ler_entrada(args)
    if args.limite:
        linhas = linhas[: args.limite]
    session = requests.Session()
    session.headers.update({"User-Agent": "prontuario-terapeutico-bot/1.1 (cima-enrich)", "Accept": "application/json"})
    out = []
    for i, row in enumerate(linhas):
        r = enriquecer(row, session, args.intervalo, args.secoes)
        print(f"[{i+1}/{len(linhas)}] {row.get('dci', '')} → {r.get('cima_nome_escolhido') or '—'}")
        out.append(r)
    dest = Path(args.saida)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    com = sum(1 for r in out if r.get("estado_fonte") == "fonte_provisoria_cima")
    print(json.dumps({"total": len(out), "com_fonte_provisoria_cima": com, "sem_cima": len(out) - com,
                      "saida": str(dest)}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Enriquece DCI em falta com fonte provisória CIMA")
    ap.add_argument("--reconciliacao", help="JSON de scripts/reconciliar.mjs --json")
    ap.add_argument("--inventario", help="lista [{dci, codigo, grupo}]")
    ap.add_argument("--grupo", type=int, action="append", help="só estes grupos (repetível)")
    ap.add_argument("--associacoes", action="store_true", help="incluir associações (com «+»)")
    ap.add_argument("--secoes", action="store_true", help="descarregar texto das secções 4.1–4.9 da FT")
    ap.add_argument("--limite", type=int, default=0)
    ap.add_argument("--saida", default="resultados/inventario_enriquecido.json")
    ap.add_argument("--intervalo", type=float, default=0.35)
    a = ap.parse_args()
    if not (a.reconciliacao or a.inventario):
        ap.error("indicar --reconciliacao ou --inventario")
    run(a)
