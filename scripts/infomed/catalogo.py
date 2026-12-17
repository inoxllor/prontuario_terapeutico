#!/usr/bin/env python3
"""Catálogo do Infomed por classificação farmacoterapêutica (acesso autorizado pelo Infarmed).

Para cada um dos ~380 subgrupos da classificação farmacoterapêutica, faz uma pesquisa
avançada no Infomed e descarrega a exportação Excel oficial da própria página
(«lista_infomed.xlsx»): substância/DCI, nome, forma farmacêutica, dosagem, titular,
genérico, estado da AIM e comercialização. São 3 pedidos por subgrupo, espaçados
(--intervalo, 4 s por omissão), com retoma por ficheiro de progresso.

O RG confirmou (17-12-2026) ter autorização escrita do Infarmed para acesso automático
(ver docs/INFOMED_RCM_PILOT.md). Só leitura: não escreve fichas.

Saída: JSON comprimido {gerado, fonte, subgrupos:{codigo: nome}, linhas:[{cft, dci, nome,
forma, dosagem, titular, generico, aim, comerc}]}.

Uso:
  python3 scripts/infomed/catalogo.py --saida docs/infomed/catalogo.json.gz \
      [--progresso /tmp/infomed-progresso.jsonl] [--max 60] [--so 1.1]
"""
from __future__ import annotations

import argparse
import gzip
import io
import json
import re
import sys
import time
from datetime import datetime, timezone
from http.cookiejar import CookieJar
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urljoin
from urllib.request import HTTPCookieProcessor, Request, build_opener

BASE = "https://extranet.infarmed.pt/INFOMED-fo/"
PESQUISA = urljoin(BASE, "pesquisa-avancada.xhtml")
UA = "SITE-PRONTUARIO-InfomedAutorizado/1.0 (+https://github.com/inoxllor/prontuario_terapeutico)"
CAMPO_CFT = "mainForm:classif-farmacoterapeutica_input"
BOTAO_EXCEL = "mainForm:dt-medicamentos:btnExpExcel"
COLUNAS = {
    "Substância Ativa/DCI": "dci", "Nome do Medicamento": "nome", "Forma Farmacêutica": "forma",
    "Dosagem": "dosagem", "Titular de AIM": "titular", "Genérico": "generico",
    "Estado da AIM": "aim", "Comercialização": "comerc",
}


class Formulario(HTMLParser):
    """Campos do mainForm (inputs com valor e selects com as opções)."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.acao = None
        self.campos: list[tuple[str, str]] = []
        self.opcoes: dict[str, list[tuple[str, str]]] = {}
        self._dentro = False
        self._select = None
        self._opcao = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "form" and a.get("id") == "mainForm":
            self._dentro, self.acao = True, a.get("action", "")
        elif not self._dentro:
            return
        elif tag in ("input", "textarea") and a.get("name"):
            self.campos.append((a["name"], a.get("value") or ""))
        elif tag == "select" and a.get("name"):
            self._select = a["name"]
            self.opcoes[self._select] = []
            self.campos.append((self._select, None))
        elif tag == "option" and self._select:
            self._opcao = [a.get("value", ""), ""]
            if "selected" in a:
                self._fixar(self._select, a.get("value", ""))

    def _fixar(self, nome, valor):
        self.campos = [(k, valor if k == nome else v) for k, v in self.campos]

    def handle_data(self, data):
        if self._opcao is not None:
            self._opcao[1] += data

    def handle_endtag(self, tag):
        if tag == "form" and self._dentro:
            self._dentro = False
        elif tag == "option" and self._opcao is not None and self._select:
            self.opcoes[self._select].append((self._opcao[0], self._opcao[1].strip()))
            self._opcao = None
        elif tag == "select" and self._select:
            # select sem opção marcada: o browser envia a primeira opção
            if dict(self.campos).get(self._select) is None:
                ops = self.opcoes[self._select]
                self._fixar(self._select, ops[0][0] if ops else "")
            self._select = None


class Sessao:
    def __init__(self, intervalo: float, tempo: int = 120):
        self.op = build_opener(HTTPCookieProcessor(CookieJar()))
        self.intervalo = intervalo
        self.tempo = tempo
        self.cab = {"User-Agent": UA, "Accept": "text/html,application/xhtml+xml"}
        self.ultimo = None
        self.pesquisas = 0

    def _abrir(self, req):
        for tentativa in range(3):
            try:
                time.sleep(self.intervalo * (1 + 2 * tentativa))
                with self.op.open(req, timeout=self.tempo) as r:
                    return r.read(), r.headers.get("Content-Type", ""), r.geturl()
            except (HTTPError, URLError, TimeoutError) as e:
                if tentativa == 2:
                    raise
                print(f"  aviso: {e}; nova tentativa", file=sys.stderr)

    def pagina(self):
        corpo, _, url = self._abrir(Request(PESQUISA, headers=self.cab))
        f = Formulario()
        f.feed(corpo.decode("utf-8", "replace"))
        if f.acao is None or not any(k == "javax.faces.ViewState" for k, _ in f.campos):
            raise RuntimeError("mainForm/ViewState em falta: a página do Infomed mudou")
        return f, url

    def post(self, f: Formulario, url: str, extra: list[tuple[str, str]], valores: dict[str, str] | None = None):
        dados = [(k, (valores or {}).get(k, v)) for k, v in f.campos] + extra
        cab = {**self.cab, "Content-Type": "application/x-www-form-urlencoded",
               "Referer": url, "Origin": "https://extranet.infarmed.pt"}
        return self._abrir(Request(urljoin(url, f.acao), data=urlencode(dados).encode(), headers=cab, method="POST"))

    def exportar(self, valores: dict[str, str]):
        """Pesquisa com os critérios dados e devolve as linhas da exportação Excel."""
        import openpyxl  # noqa: PLC0415

        # Reaproveita o formulário da última página de resultados (poupa um pedido);
        # na primeira pesquisa ou depois de um erro, abre a página de pesquisa.
        # A sessão JSF fica lenta com muitas pesquisas seguidas (de ~10 s para ~40 s por subgrupo):
        # sessão nova a cada 12 pesquisas.
        self.pesquisas += 1
        if self.pesquisas % 12 == 0:
            self.op = build_opener(HTTPCookieProcessor(CookieJar()))
            self.ultimo = None
        if self.ultimo is None:
            self.ultimo = self.pagina()
        f, url = self.ultimo
        limpar = {k: "" for k in valores if k != CAMPO_CFT}
        try:
            corpo, _, url2 = self.post(f, url, [("mainForm:btnDoSearch", "")], {**limpar, **valores})
        except Exception:
            self.ultimo = None
            raise
        html = corpo.decode("utf-8", "replace")
        if BOTAO_EXCEL not in html.replace("\\-", "-"):
            self.ultimo = None
            return []  # sem resultados
        f2 = Formulario()
        f2.feed(html)
        self.ultimo = (f2, url2)
        corpo, tipo, _ = self.post(f2, url2, [(BOTAO_EXCEL, BOTAO_EXCEL)])
        if "spreadsheet" not in tipo:
            raise RuntimeError(f"exportação devolveu {tipo!r} em vez de Excel")
        ws = openpyxl.load_workbook(io.BytesIO(corpo)).active
        linhas = list(ws.iter_rows(values_only=True))
        if not linhas:
            return []
        cab = [COLUNAS.get(str(c or "").strip(), str(c)) for c in linhas[0]]
        return [{k: (str(v).strip() if v is not None else "") for k, v in zip(cab, x)} for x in linhas[1:]]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--saida", required=True)
    ap.add_argument("--progresso", default="/tmp/infomed-catalogo-progresso.jsonl")
    ap.add_argument("--intervalo", type=float, default=4.0)
    ap.add_argument("--max", type=int, default=0, help="máximo de subgrupos nesta execução (0 = todos)")
    ap.add_argument("--so", default="", help="só subgrupos com este prefixo (ex.: 1.1)")
    a = ap.parse_args()
    if a.intervalo < 2:
        ap.error("--intervalo mínimo 2 s")

    s = Sessao(a.intervalo)
    f, _ = s.pagina()
    subgrupos = {}
    for valor, nome in f.opcoes.get(CAMPO_CFT, []):
        m = re.match(r"REF_CLASS_CFT:(.+)", valor)
        if m:
            subgrupos[m.group(1)] = re.sub(r"^\S+\s+-\s+", "", nome)
    if len(subgrupos) < 100:
        raise RuntimeError(f"só {len(subgrupos)} subgrupos na lista: a página mudou")

    prog = Path(a.progresso)
    feitos = {}
    if prog.exists():
        for l in prog.read_text(encoding="utf-8").splitlines():
            if l.strip():
                d = json.loads(l)
                feitos[d["cft"]] = d["linhas"]
    falta = [c for c in subgrupos if c not in feitos and c.startswith(a.so)]
    if a.max:
        falta = falta[: a.max]
    print(f"{len(subgrupos)} subgrupos; já feitos {len(feitos)}; nesta execução {len(falta)}")
    with prog.open("a", encoding="utf-8") as out:
        for i, c in enumerate(falta, 1):
            linhas = s.exportar({CAMPO_CFT: f"REF_CLASS_CFT:{c}"})
            feitos[c] = linhas
            out.write(json.dumps({"cft": c, "linhas": linhas}, ensure_ascii=False) + "\n")
            out.flush()
            print(f"  [{i}/{len(falta)}] {c}: {len(linhas)}")

    pendentes = [c for c in subgrupos if c not in feitos]
    if pendentes and not a.so:
        print(f"Faltam {len(pendentes)} subgrupos: volte a correr para retomar.")
        return 3
    todas = [{"cft": c, **x} for c in subgrupos if c in feitos for x in feitos[c]]
    res = {
        "gerado": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "fonte": "Infomed (Infarmed), pesquisa avançada por classificação farmacoterapêutica, exportação Excel",
        "subgrupos": subgrupos,
        "linhas": todas,
    }
    Path(a.saida).parent.mkdir(parents=True, exist_ok=True)
    with gzip.open(a.saida, "wt", encoding="utf-8") as g:
        json.dump(res, g, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(todas)} linhas → {a.saida}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
