#!/usr/bin/env python3
"""Enriquece a lista de DCI em falta com dados provisórios da API pública CIMA (AEMPS).

NUNCA preenche campos clínicos da ficha. Guarda o link da ficha técnica (FT) e, com
--secoes, o texto das secções 4.x da FT espanhola para o redator ler (fonte provisória:
confirmar sempre no RCM português). Mantém revisao_clinica: pendente.

Entrada: --inventario lista.json ([{dci, codigo, grupo, id_sugerido}, ...]), gerada por
  node scripts/reconciliar.mjs --inventario lista.json [--grupo N]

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
# Nomes cuja grafia espanhola não sai das REGRAS (confirmados na CIMA a 17-12-2026, ver
# docs/revisoes/2026-12-17-triagem-sem-cima.md). Chave: DCI PT em minúsculas, sem parênteses.
# Falsos positivos da triagem deixados de fora de propósito: piperazina (≠ piperaquina),
# cetazolam (≠ acetazolamida), desonida (≠ budesonida), lactobacillus casei (≠ L. gasseri),
# di-hidroergocriptina (≠ di-hidroergocristina).
ALIAS = {
    "benzilpenicilina procaínica": "bencilpenicilina procaina",
    "ácido para-aminossalicílico": "para-aminosalicilico acido",
    "toxina botulínica a": "toxina botulinica tipo a",
    "palonossetrom": "palonosetron",
    "clonixina": "clonixino",
    "aspartato de arginina": "aspartato arginina",
    "modafinil": "modafinilo",
    "lacidipina": "lacidipino",
    "nitrendipina": "nitrendipino",
    "mesilato de di-hidroergocristina": "dihidroergocristina",
    "mesilato de di-hidroergocriptina": "dihidroergocriptina",
    "proteínosuccinilato de ferro": "proteinsuccinilato hierro",
    "folinato de cálcio": "folinato calcio",
    "\"heparinóide\"": "heparinoide",
    "eptifibatido": "eptifibatida",
    "estreptoquinase": "estreptoquinasa",
    "reteplase": "reteplasa",
    "diclofenac": "diclofenaco",
    "bicarbonato de sódio": "sodio bicarbonato",
    "fosfato de alumínio": "aluminio fosfato",
    "simeticone": "simeticona",
    "orlistato": "orlistat",
    "tolterrodina": "tolterodina",
    "alprostadilo": "alprostadil",
    "vardenafil": "vardenafilo",
    "tetracosactido": "tetracosactida",
    "cetrorrelix": "cetrorelix",
    "deflazacorte": "deflazacort",
    "acarbose": "acarbosa",
    "salicilato de dietilamina": "salicilato dietilamina",
    "salicilato de metilo": "salicilato metilo",
    "amilase": "amilasa",
    "glucose": "glucosa",
    "cocarboxilase": "cocarboxilasa",
    "pidolato de magnésio": "pidolato magnesio",
    "cloreto de cálcio": "calcio cloruro",
    "peróxido de hidrogénio": "peroxido de hidrogeno",
    "piritiona zinco": "piritiona zincica",
    "nedocromil": "nedocromilo",
    "hipromelose": "hipromelosa",
    "triptorrelina": "triptorelina",
    "acetato de glatirâmero": "glatiramero",
    "interferão gama-1b": "interferon gamma-1b",
    "flumazenilo": "flumazenil",
}
# Palavras de sal/forma que a CIMA põe noutra ordem ou omite no princípio ativo.
SAIS = re.compile(r"\b(cloridrato|bromidrato|sulfato|fosfato|acetato|citrato|maleato|mesilato|tartarato|"
                  r"succinato|fumarato|besilato|sódic[oa]|potáss?ic[oa]|cálcic[oa]|dipotáss?ic[oa]|procaínic[oa]|procaína|procaina|"
                  r"di-hidratad[oa]|mono-hidratad[oa]|de|do|da)\b", re.I)


def sem_acentos(s: str) -> str:
    return unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().casefold()


def para_es(dci: str) -> list[str]:
    """Candidatos de pesquisa em espanhol, do mais ao menos específico."""
    base = re.sub(r"\(.*?\)", "", dci).strip().lower()
    es = ALIAS.get(base, base)
    for a, b in REGRAS:
        es = re.sub(a, b, es)
    cand = [es]
    if re.match(r"ácido \S", es):  # a CIMA escreve «fusídico ácido»
        cand.insert(0, re.sub(r"^ácido (.+)$", r"\1 ácido", es))
    if re.search(r"triptano$", es):  # almotriptano → almotriptán
        cand.insert(0, es[:-1])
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
    # Sem «Accept: application/json» o docSegmentado responde às vezes em text/plain (HTML
    # já sem tags), e o r.json() falha: as secções ficavam vazias sem aviso.
    r = session.get(url, params=params, timeout=30, headers={"Accept": "application/json"})
    if r.status_code == 204:
        return None
    r.raise_for_status()  # um 503 sem corpo é erro, não «sem resultados»
    if not r.content:
        return None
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
VIAS_GRUPO = {13: ("CUTÁNEA", "CUTÁNEO", "TÓPICA"), 15: ("OFTÁLMICA",), 14: ("NASAL", "ÓTICA", "BUCAL", "BUCOFARÍNGEA", "OROFARÍNGEA"),
              7: ("VAGINAL", "ORAL", "INTRAVESICAL")}
SISTEMICAS = ("ORAL", "INTRAVENOSA", "INTRAMUSCULAR", "SUBCUTÁNEA", "INHALATORIA", "SUBLINGUAL",
              "PERFUSIÓN", "PARENTERAL", "RECTAL", "TRANSDÉRMICA", "BUCAL")


# Subgrupos com via própria (prefixo mais longo ganha).
VIAS_COD = {"14.1": ("NASAL",), "14.2": ("ÓTICA",), "7.1": ("VAGINAL",)}


def vias_esperadas(grupo: int | None, codigo: str = "") -> tuple[str, ...]:
    for pref in sorted(VIAS_COD, key=len, reverse=True):
        if codigo == pref or codigo.startswith(pref + "."):
            return VIAS_COD[pref]
    return VIAS_GRUPO.get(grupo, SISTEMICAS) if grupo is not None else ()


def vias_ok(it: dict, grupo: int | None, codigo: str = "") -> bool:
    vias = " ".join((v.get("nombre") or "") for v in it.get("viasAdministracion") or []).upper()
    esperadas = vias_esperadas(grupo, codigo)
    if not vias or not esperadas:
        return True
    return any(v in vias for v in esperadas)


def nucleo(termo: str) -> str:
    # z/c: a CIMA escreve «bromacepam» no VTM e «bromazepam» no princípio ativo.
    return re.sub(r"\s+", " ", SAIS.sub(" ", sem_acentos(termo))).strip().replace("z", "c")


def mesmo_nome(p: str, v: str) -> bool:
    """Mesmo princípio ativo, sem depender da ordem das palavras («ácido fusídico» = «fusidico acido»)."""
    a, b = set(p.split()), set(v.split())
    return bool(a) and bool(b) and (a <= b or b <= a)


def mesmos_componentes(dci: str, vtm: str) -> bool:
    """Cada componente da DCI corresponde a um componente diferente do VTM (sem depender da ordem)."""
    pedidos = [nucleo(para_es(c)[0]) for c in re.split(r"\s\+\s", dci) if c.strip()]
    tem = [nucleo(c) for c in re.split(r"\s*(?:\+|,|/|\by\b)\s*", vtm) if c.strip()]
    if len(pedidos) != len(tem):
        return False
    livres = list(tem)
    for p in pedidos:
        m = next((v for v in livres if mesmo_nome(p, v)), None)
        if m is None:
            return False
        livres.remove(m)
    return True


def escolher(resultados: list[dict], dci: str, termo: str, grupo: int | None = None, codigo: str = "") -> dict | None:
    n = componentes(dci)
    alvo = sem_acentos(termo)
    # Sal/forma pedida na DCI (ex.: procaínica): tem de aparecer no nome ou na dose do medicamento,
    # porque o VTM da CIMA ignora o sal (benzatina e procaína são ambas «bencilpenicilina»).
    sais = [sem_acentos(m)[:6] for m in SAIS.findall(para_es(dci)[0]) if len(m) > 3] if n == 1 else []
    melhor, pontos = None, -1
    for it in resultados:
        vtm = sem_acentos(((it.get("vtm") or {}).get("nombre")) or "")
        # Filtros obrigatórios: mesmos princípios ativos (evita cloroquina → hidroxicloroquina e
        # piperacilina → piperacilina/tazobactam; sem VTM não há como confirmar) e via compatível
        # com o grupo/subgrupo (evita um colírio ou um creme para uma ficha sistémica).
        if not vtm or not mesmos_componentes(dci, vtm):
            continue
        if not vias_ok(it, grupo, codigo):
            continue
        # O sal pode vir só no VTM (FARMAPROINA = «bencilpenicilina procaína»).
        texto = sem_acentos((it.get("nombre") or "") + " " + (it.get("dosis") or "") + " " + vtm)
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
        try:
            d = get_json(session, f"{BASE}/docSegmentado/contenido/1", {"nregistro": nreg, "seccion": s})
        except (requests.RequestException, ValueError) as e:
            out.setdefault("_erros", []).append(f"{s}: {str(e)[:120]}")  # conserva as secções já obtidas
            continue
        finally:
            time.sleep(intervalo)
        if isinstance(d, list) and d:
            out[s] = limpar(" ".join(x.get("contenido") or "" for x in d))
        elif isinstance(d, dict) and d.get("contenido"):
            out[s] = limpar(d["contenido"])
    return out


def enriquecer(row: dict, session: requests.Session, intervalo: float, com_secoes: bool) -> dict:
    dci = row.get("dci") or ""
    # Começar sem os dados CIMA de uma execução anterior (o JSON de saída pode voltar a entrar).
    out = {k: v for k, v in row.items() if not k.startswith("cima_") and k not in ("erro", "rcm_provisorio", "fonte_provisoria")}
    out.update(cima_nregistros=[], fonte_provisoria="", rcm_provisorio="", cima_nome_escolhido="",
               cima_lab="", cima_termo="", estado_fonte="sem_cima", revisao_clinica="pendente")
    try:
        res, termo = pesquisar(session, dci, intervalo)
        out["cima_resultados"] = len(res)
        out["cima_termo"] = termo
        g = row.get("grupo")
        it = escolher(res, dci, termo, int(g) if str(g).isdigit() else None, str(row.get("codigo") or ""))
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
            sec = secoes(session, nreg, intervalo)
            if sec.get("_erros"):
                out["erro"] = "cima secções: " + "; ".join(sec.pop("_erros"))
            out["cima_secoes"] = sec
    except (requests.RequestException, ValueError, KeyError) as e:
        out["erro"] = f"cima: {str(e)[:200]}"
    return out


def ler_entrada(args: argparse.Namespace) -> list[dict]:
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
    ap.add_argument("--inventario", required=True, help="lista de scripts/reconciliar.mjs --inventario")
    ap.add_argument("--grupo", type=int, action="append", help="só estes grupos (repetível)")
    ap.add_argument("--secoes", action="store_true", help="descarregar texto das secções 4.1–4.9 da FT")
    ap.add_argument("--limite", type=int, default=0)
    ap.add_argument("--saida", default="resultados/inventario_enriquecido.json")
    ap.add_argument("--intervalo", type=float, default=0.35)
    a = ap.parse_args()
    if a.intervalo < 0:
        ap.error("--intervalo não pode ser negativo")
    run(a)
