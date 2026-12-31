"""Documentos (RCM/FT) a que as fichas estão ligadas e leitura das secções 4.x de cada um (D60).

Só segue o campo `rcm` das fichas: um documento por ligação, com todas as fichas que dependem dele.
Reutiliza os extratores que já criaram as fichas, para que a mesma versão dê sempre o mesmo texto.
"""
from __future__ import annotations

import http.client
import json
import re
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
for _p in ("scripts", "scripts/infomed", "scripts/ema"):
    sys.path.insert(0, str(RAIZ / _p))

UA = "prontuario-terapeutico-bot"
CIMA = "https://cima.aemps.es/cima"
# Segundos entre pedidos ao mesmo serviço. A EMA responde 429 quando os pedidos são seguidos.
INTERVALO = {"infomed": 3.0, "ema": 12.0, "cima": 0.5, "fr": 2.0}
SECOES = [f"4.{i}" for i in range(1, 10)]
ESSENCIAIS = ("4.1", "4.2", "4.3")
RX = (
    ("infomed", re.compile(r"extranet\.infarmed\.pt/INFOMED-fo/download-ficheiro\.xhtml\?med_id=(\d+)&tipo_doc=rcm")),
    ("ema", re.compile(r"ema\.europa\.eu/pt/documents/product-information/([\w-]+)-epar-product-information_pt\.pdf")),
    ("cima", re.compile(r"cima\.aemps\.es/cima/(?:dochtml|pdfs)/ft/(\w+)/")),
    ("fr", re.compile(r"base-donnees-publique\.medicaments\.gouv\.fr/medicament/(\d+)/extrait")),
)


def chave(url: str) -> tuple[str, str] | None:
    """(origem, código) do documento, ou None se a ligação não for de uma fonte vigiada."""
    for origem, rx in RX:
        if m := rx.search(url or ""):
            return origem, m.group(1)
    return None


def endereco(origem: str, cod: str) -> str:
    return {
        "infomed": f"https://extranet.infarmed.pt/INFOMED-fo/download-ficheiro.xhtml?med_id={cod}&tipo_doc=rcm",
        "ema": f"https://www.ema.europa.eu/pt/documents/product-information/{cod}-epar-product-information_pt.pdf",
        "cima": f"{CIMA}/dochtml/ft/{cod}/FT_{cod}.html",
        "fr": f"https://base-donnees-publique.medicaments.gouv.fr/medicament/{cod}/extrait",
    }[origem]


def ler_fichas(raiz: Path = RAIZ) -> dict[str, dict]:
    """{id: ficha}. As fichas do index.html (v1) vêm só com os campos simples, para as poder avisar."""
    out: dict[str, dict] = {}
    for p in sorted((raiz / "edicao").glob("g[0-9][0-9].json")):
        for f in json.loads(p.read_text(encoding="utf-8")):
            out[f["id"]] = f
    html = (raiz / "index.html").read_text(encoding="utf-8")
    html = html[html.find("const B=["):html.find("const BASE_REV")]
    for bloco in re.split(r"\n(?=\{id:\")", html)[1:]:
        f = {k: json.loads(v) for k, v in re.findall(r'(?:^\{|[,\n]\s*)(\w+):("(?:[^"\\]|\\.)*")', bloco)}
        out.setdefault(f["id"], {**f, "_v1": True})
    return out


def documentos(fichas: dict[str, dict]) -> tuple[dict[str, list[str]], list[str]]:
    """({"origem/código": [ids]}, ids sem documento vigiado)."""
    docs, fora = {}, []
    for i, f in fichas.items():
        if k := chave(f.get("rcm") or ""):
            docs.setdefault("/".join(k), []).append(i)
        else:
            fora.append(i)
    return docs, fora


_ultimo: dict[str, float] = {}


def obter(url: str, origem: str, cab: dict | None = None, tentativas: int = 4) -> bytes:
    """GET espaçado por serviço; repete nos 429 e 5xx, respeitando o Retry-After."""
    for t in range(tentativas):
        espera = _ultimo.get(origem, -1e9) + INTERVALO[origem] - time.monotonic()
        if espera > 0:
            time.sleep(espera)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"user-agent": UA, **(cab or {})}), timeout=90) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504) or t == tentativas - 1:
                raise
            try:
                pedido = float(e.headers.get("retry-after") or 0)
            except ValueError:
                pedido = 0
            time.sleep(min(max(pedido, 15 * (t + 1)), 120))
        except (http.client.HTTPException, ConnectionError, TimeoutError):  # descarga cortada a meio
            if t == tentativas - 1:
                raise
        finally:
            _ultimo[origem] = time.monotonic()
    raise RuntimeError("sem resposta")


def _pdf(corpo: bytes, extrair) -> dict:
    if not corpo.startswith(b"%PDF"):
        raise ValueError("a resposta não é um PDF")
    with tempfile.NamedTemporaryFile(suffix=".pdf") as tmp:
        tmp.write(corpo)
        tmp.flush()
        return extrair(Path(tmp.name))


RODAPE = re.compile(r"\f?[ \t]*APROVADO EM\s+(\d\d-\d\d-\d{4})\s+INFARMED[ \t]*\n?")


# Alguns extratores deixam o título da secção no texto e outros não.
TITULO = re.compile(r"^(?:Indicações terapêuticas|Posologia e modo de administração|Contraindicações|Advertências e precauções especiais de utilização|"
                    r"Interações medicamentosas e outras formas de interação|Fertilidade, gravidez e aleitamento|"
                    r"Efeitos sobre a capacidade de conduzir e utilizar máquinas|Efeitos indesejáveis|Sobredosagem)[ \t]*(?:\n|$)", re.I)


def arrumar(s: str) -> str:
    """Tira rodapés de página: mudam de sítio sem o RCM mudar."""
    s = RODAPE.sub("\n", str(s or ""))
    # Num PDF com vários RCM, a última secção 4 trazia tudo o que vem a seguir.
    s = re.split(r"\n\s*5\.\s*PROPR?IEDADES\s+FARMACOL", s, maxsplit=1)[0]
    s = re.sub(r"(?m)^[ \t\f]*\d{1,3} de \d{1,3}[ \t]*$", "", s)
    s = re.sub(r"(?:^|\n)[ \t]*\d{1,3}[ \t]*\n+[ \t]*\f", "\n", s)
    s = re.sub(r"\n[ \t]*\d{1,3}[ \t]*$", "", s) if "\f" in s else s
    s = re.sub(r"\n{2,}", "\n", s.replace("\f", "")).strip()
    return TITULO.sub("", s, count=1).strip()


def juntar_cima(partes: list[dict], limpar) -> dict:
    """Junta as subsecções (4.2.1, 4.2.2…) à secção: é nelas que está quase toda a posologia."""
    s: dict[str, str] = {}
    for x in partes:
        n, txt = ".".join(str(x.get("seccion") or "").split(".")[:2]), limpar(x.get("contenido") or "")
        if n == "4" and re.match(r"\W*Indicaciones terap", txt):  # FT sem o número da 4.1
            n = "4.1"
        if n in SECOES and txt:
            s[n] = f"{s[n]}\n{txt}" if n in s else txt
    return s


def _ema(pdf: Path) -> dict:
    """Em alguns PDF a leitura simples separa o número da secção do título e a 4.2 ou a 4.3 vai parar à secção vizinha."""
    from infomed.rcm import secoes as secoes_infomed
    from rcm_pt import secoes_do_rcm
    s = secoes_do_rcm(pdf)
    if all(s.get(n) for n in ESSENCIAIS):
        return s
    outra = secoes_infomed(pdf)
    return outra if all(outra.get(n) for n in ESSENCIAIS) else s


def descarregar(origem: str, cod: str) -> dict:
    """{"versao": data do texto se o documento a der, "secoes": {"4.1": …}}"""
    from infomed.rcm import secoes as secoes_infomed
    url, versao = endereco(origem, cod), ""
    if origem == "infomed":
        s = _pdf(obter(url, origem), secoes_infomed)
        datas = [m.group(1) for t in s.values() for m in RODAPE.finditer(t)]
        versao = max(datas, key=lambda d: d[6:] + d[3:5] + d[:2], default="")
    elif origem == "ema":
        s = _pdf(obter(url, origem), _ema)
    elif origem == "cima":
        from enriquecer_cima import limpar
        q = urllib.parse.urlencode({"nregistro": cod})
        # Sem este cabeçalho a CIMA responde às vezes em text/plain.
        corpo = obter(f"{CIMA}/rest/docSegmentado/contenido/1?{q}", origem, {"accept": "application/json"})
        d = json.loads(corpo) if corpo.strip() else []
        s = juntar_cima(d if isinstance(d, list) else [], limpar)  # sem secções vem {"error": …}
        if not (s.get("4.1") and s.get("4.2")):
            s = _pdf(obter(f"{CIMA}/pdfs/ft/{cod}/FT_{cod}.pdf", origem), secoes_infomed)
    else:
        from rascunhos_ue import franca
        _, s, versao = franca(cod, {"cis": {}, "cip": set()})
    s = {k: arrumar(v) for k, v in s.items() if k in SECOES and arrumar(v)}
    # Um PDF mal lido não pode passar por uma alteração do RCM.
    if len(s.get("4.1", "")) < 8 or len(s.get("4.2", "")) < 20:
        raise ValueError("documento sem texto nas secções 4.1 ou 4.2")
    return {"versao": versao, "secoes": s}
