#!/usr/bin/env python3
"""Fontes das substâncias comercializadas em Portugal que ainda não têm ficha (D56).

Lê a lista de docs/cobertura/cobertura.json (`comercializados.semFichaLista`) e, para cada uma, guarda as secções
4.1–4.9 do RCM em português:
  - EMA, quando a marca do Infomed é um medicamento de AIM centralizada (a correspondência é pela MARCA comercializada
    em Portugal, por isso serve também para associações);
  - Infomed, nos restantes (a mesma pesquisa de scripts/infomed/rcm.py).
Se o PDF tiver vários RCM (formas ou dosagens) com posologias diferentes, a 4.1 e a 4.2 guardam-nos todos, com o nome
de cada um: uma posologia da suspensão não serve para os comprimidos (D24).

Não cria fichas: escreve a lista de espera docs/cobertura/em-espera.json, que scripts/fichas_em_espera.py liberta por
lotes. Pode ser interrompido e retomado: o que já tem fonte não volta a ser pedido.

  python3 scripts/fontes_comercializados.py --fonte ema --ema-xlsx /tmp/ema.xlsx [--segundos 540] [--lote 1]
  python3 scripts/fontes_comercializados.py --fonte infomed --ema-xlsx /tmp/ema.xlsx
  python3 scripts/fontes_comercializados.py --montar --ema-xlsx /tmp/ema.xlsx
"""
from __future__ import annotations

import argparse
import collections
import gzip
import json
import re
import subprocess
import sys
import tempfile
import time
import unicodedata
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
for d in ("scripts", "scripts/ema", "scripts/infomed"):
    sys.path.insert(0, str(RAIZ / d))
import rcm as infomed  # noqa: E402
from catalogo import Sessao  # noqa: E402
from rcm_pt import PDF, baixar, slug  # noqa: E402

COB = RAIZ / "docs/cobertura"
SAIDA = {k: RAIZ / f"docs/revisoes/{k}/secoes-comercializados.json.gz" for k in ("ema", "infomed", "cima")}
FALHAS = COB / "comercializados-sem-fonte.json"
ESPERA = COB / "em-espera.json"

# Marca centralizada que é uma formulação especial: a ficha da substância parte do medicamento convencional (Infomed).
PREFERIR_INFOMED = {"paclitaxel", "doxorrubicina", "irinotecano", "bupivacaina", "citarabina", "cisplatina"}

IMUNO = set("""abatacept abrocitinib alemtuzumab anacinra anagrelida anifrolumab baricitinib basiliximab belimumab brodalumab canacinumab
crovalimab dupilumab eculizumab etrasimod filgotinib fingolimod guselcumab icatibant ixecizumab lanadelumab lebricizumab miricizumab
natalizumab nintedanib ocrelizumab ofatumumab ozanimod pegcetacoplan pirfenidona ponesimod ravulizumab risancizumab ritlecitinib rituximab
secucinumab siponimod spesolimab teriflunomida tildracizumab tocilizumab tofacitinib ublituximab upadacitinib ustecinumab""".split())
IMUNO_INICIO = ("certolizumab", "efgartigimod", "fumarato de dimetilo", "imunoglobulina antilinf", "peginterferao")
RAROS = re.compile(r"^(eplontersen|inotersen|omaveloxolona|patisiran|tafamidis|vutrisiran|acoramidis|donanemab|lecanemab|amifampridina|fampridina|nusinersen"
                   r"|onasemnogene|pitolisant|risdiplam|foslevodopa|felbamato|cenobamato|delta|canabidiol|ambrisentano|bosentano|macitentano|mavacamten"
                   r"|riociguat|sotatercept|olezarsen|volanesorsen|selexipag|treprostinilo|epoprostenol|luspatercept|caplacizumab|avatrombopag|ivacaftor|deutivacaftor"
                   r"|lumacaftor|tezacaftor|benralizumab|mepolizumab|reslizumab|tezepelumab|dornase|maralixibat|seladelpar|mecassermina|somapacitano|somatrogon|pasireotido"
                   r"|metirapona|burosumab|etelcalcetido|berotralstate|voretigene|hemina|antitripsina|inibidor da estearase|toxina)")
HOSPITAL = re.compile(r"^(levossimendano|milrinona|esmolol|dopamina|efedrina|landiolol|papaverina|regadenosona|manitol|poractante|dinoprostona|sulprostona|atosibano"
                      r"|argipressina|tirotropina|droperidol|fosaprepitant|granissetrom|netupitant|alfentanilo|sufentanilo|cafeina|parecoxib|pamidronato|acido clodronico"
                      r"|aflibercept|brolucizumab|faricimab|ranibizumab|tropicamida|fenilefrina \+ tropicamida|fluoresceina|agua para|protoxido|oxido nitrico|fibrinogenio)")


def sem(s) -> str:
    return "".join(c for c in unicodedata.normalize("NFD", str(s or "").lower()) if unicodedata.category(c) != "Mn").strip()


def lote(dci: str, cft: str) -> int:
    """1 uso corrente, 2 hospitalar, 3 especialidade e doenças raras, 4 diagnóstico e gases, 5 oncologia (ordem aceite pelo RG a 29-12-2026)."""
    d, g = sem(dci), int(cft.split(".")[0])
    if g == 16:
        return 3 if d in IMUNO or d.startswith(IMUNO_INICIO) else 5
    if "samario" in d or "lutecio" in d:
        return 5
    if RAROS.match(d):
        return 3
    if HOSPITAL.match(d):
        return 2
    if g in (19, 20):
        return 4
    if cft.startswith(("1.3", "4.4.2")):
        return 3
    if g == 11 and cft.startswith("11.4"):
        return 3
    if g in (1, 4, 11, 12, 17, 18) or cft.startswith(("2.1", "2.2", "2.4")):
        return 2
    return 1


def ident(dci: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", re.sub(r"\b(de|da|do|a|o|e|contra)\b", " ", sem(dci))).strip("-") if len(dci) > 60 else re.sub(r"[^a-z0-9]+", "-", sem(dci)).strip("-")


def ler_gz(p: Path) -> dict:
    return json.load(gzip.open(p, "rt", encoding="utf-8")) if p.exists() else {}


def gravar_gz(p: Path, d: dict) -> None:
    with open(p, "wb") as fh, gzip.GzipFile(fileobj=fh, mode="wb", mtime=0) as g:
        g.write(json.dumps(d, ensure_ascii=False, separators=(",", ":")).encode())


def catalogo_ema(xlsx: str) -> dict:
    import openpyxl
    cab, out = None, {}
    for r in openpyxl.load_workbook(xlsx, read_only=True).active.iter_rows(values_only=True):
        if cab is None:
            cab = [str(c) for c in r] if r and r[0] == "Category" else None
            continue
        d = dict(zip(cab, r))
        if d["Category"] == "Human" and d["Medicine status"] == "Authorised":
            out[re.sub(r"\s*\(previously.*", "", sem(d["Name of medicine"]))] = d
    return out


def alvos(xlsx: str) -> list[dict]:
    """As substâncias sem ficha, com subgrupo, lote, linhas do catálogo e medicamentos centralizados com a mesma marca."""
    falta = json.loads((COB / "cobertura.json").read_text(encoding="utf-8"))["comercializados"]["semFichaLista"]
    outros = json.loads((COB / "nomes-infomed.json").read_text(encoding="utf-8"))["nomes"]
    cat, ema, out = ler_gz(RAIZ / "docs/infomed/catalogo.json.gz")["linhas"], catalogo_ema(xlsx), []
    for x in falta:
        if x["dci"] in outros:
            continue
        ls = [l for l in cat if l["dci"] == x["dci"] and sem(l["aim"]) == "autorizado" and sem(l["comerc"]) == "comercializado"]
        if x["dci"] == "Cromoglicato de sódio":  # o colírio já tem ficha (acido-cromoglicico-g15); falta a forma oral
            ls = [l for l in ls if l["cft"] == "6.8"]
        # Subgrupo com mais apresentações; em empate, o mais específico.
        cft = max(collections.Counter(l["cft"] for l in ls).items(), key=lambda t: (t[1], len(t[0])))[0]
        ls = [l for l in ls if l["cft"].split(".")[0] == cft.split(".")[0]]
        em = [ema[n] for n in sorted({sem(l["nome"]) for l in ls}) if n in ema]
        em.sort(key=lambda d: any(sem(d.get(k)) == "yes" for k in ("Generic", "Biosimilar")))
        if sem(x["dci"]) in PREFERIR_INFOMED:
            em = []
        out.append({"id": ident(x["dci"]), "dci": x["dci"], "cft": cft, "lote": lote(x["dci"], cft), "linhas": ls, "ema": em})
    return sorted(out, key=lambda a: a["lote"])


TITULO = re.compile(r"^\s*(4\. ?[1-9])\.?\s+(?=Indica|Posologia|Contra-?\s?indica|Advert|Intera|Fertilidade|Gravidez|Efeitos|Sobredos)", re.M | re.I)


def marcas_seccao(t: str) -> list:
    """Início de cada secção. Se o título não vier logo a seguir (pdftotext troca a ordem), aceita o número isolado na linha,
    desde que esteja entre a secção anterior e a seguinte: sem a 4.3 a ficha perdia as contraindicações."""
    prim: dict = {}
    for m in TITULO.finditer(t):
        prim.setdefault(m[1].replace(" ", ""), m)
    for n in range(1, 10):
        k = f"4.{n}"
        if k in prim:
            continue
        antes = max((m.end() for q, m in prim.items() if q < k), default=0)
        depois = min((m.start() for q, m in prim.items() if q > k), default=len(t))
        m = re.compile(rf"^\s*({re.escape(k)})\.?[ \t]*\n", re.M).search(t, antes, depois)
        if m:
            prim[k] = m
    return sorted(prim.values(), key=lambda m: m.start())


def seccionar(pdf: Path, layout: bool = False, so: str = "") -> dict:
    """Secções 4.1–4.9. Com vários RCM no mesmo PDF, junta a 4.1 e a 4.2 dos que têm números diferentes."""
    txt = subprocess.run(["pdftotext", *(["-layout"] if layout else []), "-enc", "UTF-8", str(pdf), "-"], capture_output=True, text=True, check=True).stdout
    txt = re.sub(r"\n[ \t]*\d{1,3}[ \t]*\n\s*\f", "\n", txt)  # número de página: não é uma dose
    fim = re.search(r"\n\s*ANEXO II\b", txt)
    txt = txt[: fim.start()] if fim else txt
    inicios = [m.start() for m in re.finditer(r"^\s*1\.\s+(?:NOME|DENOMINAÇÃO) DO MEDICAMENTO", txt, re.M | re.I)] or [0]
    docs = []
    for a, b in zip(inicios, inicios[1:] + [len(txt)]):
        t = txt[a:b]
        nome = re.search(r"DO MEDICAMENTO\s+([^\n]+)", t, re.I)
        ms = marcas_seccao(t)
        f5 = re.search(r"^\s*5\.\s+PROPRIEDADES FARMACOL", t, re.M | re.I)
        s: dict = {}
        for i, m in enumerate(ms):
            k = m[1].replace(" ", "")
            if k in s:
                continue
            c = t[m.start(): ms[i + 1].start() if i + 1 < len(ms) else (f5.start() if f5 and f5.start() > m.start() else len(t))]
            c = re.sub(r"^\s*4\. ?[1-9]\.?[^\n]*\n", "", c, count=1)
            s[k] = re.sub(r"\n{2,}", "\n", re.sub(r"[ \t\xa0]+", " ", c)).strip()
        if s.get("4.2") and so.lower() in (nome[1].lower() if nome else ""):
            docs.append((nome[1].strip() if nome else "", s))
    if not docs:
        return {}
    base = dict(docs[0][1])
    nums = lambda s: set(re.findall(r"\d+(?:[.,]\d+)?", s))  # noqa: E731
    juntos = [docs[0]]
    for nome, s in docs[1:]:
        if all(nums(s["4.2"]) - nums(j["4.2"]) for _, j in juntos):
            juntos.append((nome, s))
    if len(juntos) > 1:
        for k in ("4.1", "4.2"):
            base[k] = "\n\n".join(f"[RCM de {n}]\n{s.get(k, '')}" for n, s in juntos)
    return base


def boas(s: dict) -> bool:
    return len(s.get("4.1", "")) >= 8 and len(s.get("4.2", "")) >= 20 and all(
        len(re.findall(r"[^\W\d_]", re.sub(r"Contra-?indicações", "", s.get(k, "")))) >= 6 for k in ("4.3", "4.4", "4.8"))


def baralhado(s: dict) -> bool:
    """Marcas de lista sem texto a seguir (o texto foi parar a outro sítio) ou doses em tabela: ler com -layout."""
    return any(re.search(r"(?:^[ \t]*[•\-–][ \t]*\n){3}", s.get(k, ""), re.M) for k in ("4.1", "4.2", "4.3")) or \
        bool(re.search(r"\b(?:Quadro|Tabela)\b", s.get("4.2", "")))


def extrair(pdf: Path, so: str = "") -> dict:
    s = seccionar(pdf, so=so)
    if not boas(s) or baralhado(s):
        com = seccionar(pdf, layout=True, so=so)
        s = com if boas(com) else s
    return s if boas(s) else {}


def da_ema(a: dict, tmp: Path, espera: float) -> dict | None:
    for d in a["ema"][:2]:
        url, pdf = PDF.format(slug=slug(d)), tmp / "x.pdf"
        ok = baixar(url, pdf)
        time.sleep(espera)
        s = extrair(pdf) if ok else {}
        if s:
            return {"origem": "ema", "nome": str(d["Name of medicine"]), "rcm": url, "consultado": date.today().strftime("%d-%m-%Y"), "secoes": s}
    return None


def do_infomed(a: dict, tmp: Path, sessao: Sessao) -> dict | None:
    vistos = set()
    for l in infomed.escolher(a["linhas"]):
        if l["nome"] in vistos or len(vistos) >= 3:
            continue
        vistos.add(l["nome"])
        try:
            info = infomed.baixar_rcm(sessao, l, tmp / "y.pdf")
        except Exception as e:  # noqa: BLE001
            print(f"  {a['id']}: {e}", flush=True)
            continue
        if not info:
            continue
        s = extrair(tmp / "y.pdf")
        if s:
            return {"origem": "infomed", "nome": f"{l['nome']} {l['dosagem']} {l['forma'].lower()}", "medid": info["medid"], "sha256": info["sha256"],
                    "consultado": date.today().strftime("%d-%m-%Y"), "secoes": s}
    return None


def manual(pedido: str) -> None:
    """Fonte escolhida à mão para o que a procura automática não encontra: `id=cima:NREG` (ficha técnica espanhola) ou
    `id=ema:endereco[:texto do nome]` (só os RCM do PDF cujo nome tem esse texto)."""
    i, resto = pedido.split("=", 1)
    tipo, ref, *so = resto.split(":")
    hoje = date.today().strftime("%d-%m-%Y")
    if tipo == "cima":
        import requests
        from enriquecer_cima import BASE, get_json, secoes
        ses = requests.Session()
        d = {"origem": "cima", "nome": get_json(ses, f"{BASE}/medicamento", {"nregistro": ref})["nombre"], "nreg": ref,
             "rcm": f"https://cima.aemps.es/cima/dochtml/ft/{ref}/FT_{ref}.html", "consultado": hoje, "secoes": secoes(ses, ref, 1.0)}
    else:
        url, pdf = PDF.format(slug=ref), Path(tempfile.mkdtemp()) / "x.pdf"
        d = {"origem": "ema", "nome": ref.replace("-", " ").title(), "rcm": url, "consultado": hoje,
             "secoes": {}}
        if baixar(url, pdf):
            d["secoes"] = extrair(pdf, so[0] if so else "")
    if not boas(d["secoes"]):
        raise SystemExit(f"{pedido}: sem as secções necessárias ({ {k: len(v) for k, v in d['secoes'].items()} })")
    tudo = ler_gz(SAIDA[tipo])
    gravar_gz(SAIDA[tipo], {**tudo, i: d})
    print(f"RCM: {i} ← {d['nome']} ({len(d['secoes']['4.2'])})")


def marcas_e_apres(ls: list[dict]) -> tuple[str, str]:
    """O mesmo texto que scripts/infomed/sincronizar.mjs escreve."""
    nota = f"[Infomed, {'-'.join(reversed(ler_gz(RAIZ / 'docs/infomed/catalogo.json.gz')['gerado'].split('-')))}; não validado]"
    marcas = sorted({l["nome"] for l in ls if sem(l["generico"]) != "sim"}, key=sem)
    n = len({l["titular"] for l in ls if sem(l["generico"]) == "sim"})
    partes = [", ".join(marcas[:15]) + (f" e mais {len(marcas) - 15}" if len(marcas) > 15 else "")] if marcas else []
    if n:
        partes.append(f"{'genéricos' if marcas else 'só genéricos'} ({n} {'titular' if n == 1 else 'titulares'})")
    formas: dict = {}
    for l in ls:
        formas.setdefault(l["forma"], set()).add(l["dosagem"])
    dose = lambda d: (float((re.match(r"[\d.]+", d.replace(",", ".")) or ["0"])[0].strip(".") or 0), d)  # noqa: E731
    apres = "; ".join(f"{f} {', '.join(sorted(ds, key=dose))}" for f, ds in sorted(formas.items(), key=lambda t: sem(t[0])))
    return f"{'; '.join(partes)} {nota}", f"{apres} {nota}"


def codigos_pt() -> set[str]:
    """Subgrupos da classificação do Prontuário (o Infomed tem alguns mais recentes)."""
    js = ("import('./scripts/lib/dados.mjs').then(async (m) => { const { readFileSync } = await import('node:fs');"
          "const PT = m.extrairPT(readFileSync('index.html', 'utf8')); console.log(JSON.stringify(Object.keys(PT.subs))) })")
    return set(json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True, cwd=RAIZ).stdout))


def montar(lista: list[dict]) -> None:
    """Escreve a lista de espera: a ficha-rascunho e a entrada de atc.json de cada substância com fonte guardada."""
    fontes, espera, codigos = {k: ler_gz(p) for k, p in SAIDA.items()}, [], codigos_pt()
    subs = ler_gz(RAIZ / "docs/infomed/catalogo.json.gz")["subgrupos"]
    for a in lista:
        d = fontes["infomed"].get(a["id"]) or fontes["ema"].get(a["id"]) or fontes["cima"].get(a["id"])
        if not d:
            continue
        cod = a["cft"]
        g = int(cod.split(".")[0])
        while cod not in codigos and "." in cod:  # subgrupo que a classificação do Prontuário não tem: o de cima
            cod = cod.rsplit(".", 1)[0]
        de = {"ema": lambda: f"RCM português de {d['nome']} (EMA, AIM centralizada, versão portuguesa)",
              "infomed": lambda: f"RCM português de {d['nome']} (Infomed, MED ID {d['medid']})",
              "cima": lambda: f"Ficha técnica {d['nome']} (AEMPS/CIMA, Espanha, nreg {d.get('nreg')}); RCM português não disponível"}[d["origem"]]()
        marcas, apres = marcas_e_apres(a["linhas"])
        f = {"id": a["id"], "dci": a["dci"], "grupo": g, **({"sub": "Antídotos"} if g == 17 else {"cod": cod} if cod in codigos else {"sub": subs.get(a["cft"], "Outros")}),
             "marcas": marcas, "apres": apres,
             "tags": f"rascunho-{d['origem']}",
             "rcm": d.get("rcm") or infomed.url_rcm(d["medid"]),
             "fonte": f"{de}, consultado em {d['consultado']}. "
                      "Rascunho gerado automaticamente: texto clínico por redigir. Não validado."}
        cods, em = [], []
        e = next((x for x in a["ema"] if str(x["Name of medicine"]) == d["nome"]), None) if d["origem"] == "ema" else None
        if e:
            cods = [c for c in re.split(r"[;,\s]+", str(e.get("ATC code (human)") or "")) if re.fullmatch(r"[A-Z]\d\d[A-Z][A-Z]\d\d", c)][:1]
            em = [{"nome": d["nome"], "numero": str(e.get("EMA product number") or ""), "atc": cods[0] if cods else "", "url": str(e["Medicine URL"])}]
        nomes = [str(e.get("International non-proprietary name (INN) / common name") or "").strip().lower()] if cods else []
        espera.append({"lote": a["lote"], "ficha": f, "atc": {
            "codigos": cods, "nomes": nomes, "ema": em, "concordaEma": True if cods else None,
            "nota": "Código ATC da lista de medicamentos da EMA; confirmar no índice ATC/DDD da OMS." if cods else "Código ATC por confirmar no índice da OMS."}})
    ESPERA.write_text("[\n" + ",\n".join(json.dumps(e, ensure_ascii=False) for e in espera) + "\n]\n", encoding="utf-8")
    tem = {e["ficha"]["id"] for e in espera}
    FALHAS.write_text(json.dumps([{"dci": a["dci"], "cft": a["cft"], "lote": a["lote"], "marcas": sorted({l["nome"] for l in a["linhas"]})[:4]}
                                  for a in lista if a["id"] not in tem], ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps({"em_espera": len(espera), "sem_fonte": len(lista) - len(espera), "por_lote": dict(collections.Counter(e["lote"] for e in espera))}))


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--ema-xlsx", required=True)
    ap.add_argument("--fonte", choices=["ema", "infomed"])
    ap.add_argument("--lote", type=int)
    ap.add_argument("--segundos", type=float, default=1e9)
    ap.add_argument("--intervalo", type=float, default=15.0, help="segundos entre PDF da EMA (limita pedidos)")
    ap.add_argument("--manual", action="append", default=[], help="id=cima:NREG ou id=ema:endereco[:texto do nome]")
    ap.add_argument("--montar", action="store_true")
    ap.add_argument("--listar", action="store_true")
    a = ap.parse_args()
    if a.manual:
        for m in a.manual:
            manual(m)
        return
    lista = alvos(a.ema_xlsx)
    if a.listar:
        for n in range(1, 6):
            x = [t for t in lista if t["lote"] == n]
            print(n, len(x), "ema", sum(bool(t["ema"]) for t in x), "|", "; ".join(t["dci"] for t in x))
        return
    if a.montar:
        return montar(lista)
    p, inicio = SAIDA[a.fonte], time.monotonic()
    feito, tent = ler_gz(p), Path(tempfile.gettempdir()) / f"tentadas-{a.fonte}.json"
    ja = set(json.loads(tent.read_text())) if tent.exists() else set()
    outra = ler_gz(SAIDA["ema"]) if a.fonte == "infomed" else {}
    feito = {i: d for i, d in feito.items() if boas(d["secoes"])}
    fila = [t for t in lista if t["id"] not in feito and t["id"] not in outra and t["id"] not in ja and (a.lote is None or t["lote"] == a.lote)
            and bool(t["ema"]) == (a.fonte == "ema")]
    print(f"{len(fila)} por pedir", flush=True)
    s = Sessao(4.0) if a.fonte == "infomed" else None
    with tempfile.TemporaryDirectory() as td:
        for t in fila:
            if time.monotonic() - inicio > a.segundos:
                break
            r = da_ema(t, Path(td), a.intervalo) if a.fonte == "ema" else do_infomed(t, Path(td), s)
            ja.add(t["id"])
            tent.write_text(json.dumps(sorted(ja)))
            print(("RCM: " if r else "sem RCM: ") + t["id"] + (f" ← {r['nome']} ({len(r['secoes']['4.2'])})" if r else ""), flush=True)
            if r:
                feito[t["id"]] = r
                gravar_gz(p, feito)
    print(json.dumps({"guardadas": len(feito)}))


if __name__ == "__main__":
    main()
