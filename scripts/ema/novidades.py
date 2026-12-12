#!/usr/bin/env python3
"""Novidades da EMA (medicamentos de uso humano, autorização centralizada) para o Prontuário.

Lê o ficheiro público da EMA "Medicines" (medicines-output-medicines-report_en.xlsx) e escreve em
Markdown, para um issue mensal:
  1. medicamentos autorizados nos últimos N dias (data da decisão da Comissão Europeia);
  2. pareceres positivos do CHMP nos últimos N dias (ainda sem decisão);
  3. autorizações retiradas/expiradas/revogadas/suspensas nos últimos N dias;
e indica, para cada um, se a substância já tem ficha (pelo código ATC ou pelo nome em atc.json).
Não altera fichas nem dados: só informa. O RG escolhe no issue o que entra.

Uso: python3 scripts/ema/novidades.py <ficheiro.xlsx> [--dias 35] > novidades.md
"""
import argparse
import datetime as dt
import json
import pathlib
import re
import sys

import openpyxl

RAIZ = pathlib.Path(__file__).resolve().parents[2]


RETIRADA = "Withdrawal / expiry / revocation / lapse of marketing authorisation date"
SUSPENSAO = "Suspension of marketing authorisation date"
COLUNAS = ["Category", "Name of medicine", "Medicine status", "Opinion status",
           "International non-proprietary name (INN) / common name", "ATC code (human)", "Therapeutic indication",
           "Generic", "Biosimilar", "Orphan medicine", "Opinion adopted date", "Marketing authorisation date",
           RETIRADA, SUSPENSAO, "Medicine URL"]


def norm(s):
    return re.sub(r"\s+", " ", str(s or "").strip().lower())


def data(s):
    try:
        return dt.datetime.strptime(str(s).strip(), "%d/%m/%Y").date()
    except ValueError:
        return None


def ler(caminho):
    ws = openpyxl.load_workbook(caminho, read_only=True).active
    cab, linhas, gerado = None, [], ""
    for r in ws.iter_rows(values_only=True):
        if cab is None:
            if r and r[0] == "Content type:" and len(r) > 3:
                gerado = str(r[3] or "")
            if r and r[0] == "Category":
                cab = [str(c or "").replace("\n", " ").strip() for c in r]
            continue
        if r and r[0]:
            linhas.append(dict(zip(cab, r)))
    if cab is None:
        sys.exit("Cabeçalho 'Category' não encontrado: o formato do ficheiro da EMA mudou.")
    falta = [c for c in COLUNAS if c not in cab]
    if falta:
        sys.exit("Colunas em falta no ficheiro da EMA (o formato mudou, relatório não publicado): " + "; ".join(falta))
    return linhas, gerado


def conhecidas():
    atc = json.loads((RAIZ / "atc.json").read_text(encoding="utf-8"))["fichas"]
    codigos, nomes = set(), set()
    for f in atc.values():
        codigos.update(c for c in f.get("codigos", []) if len(c) == 7)
        nomes.update(norm(n) for n in f.get("nomes", []))
    return codigos, nomes


def tem_ficha(m, codigos, nomes):
    atcs = [c.strip() for c in str(m.get("ATC code (human)") or "").split(";") if c.strip()]
    inns = [norm(x) for x in re.split(r"[;/]", str(m.get("International non-proprietary name (INN) / common name") or "")) if x.strip()]
    return any(c in codigos for c in atcs) or (bool(inns) and all(i in nomes for i in inns))


def linha(m, codigos, nomes, campo_data):
    inn = m.get("International non-proprietary name (INN) / common name") or ""
    marcas = [k for k, v in (("genérico", "Generic"), ("biossimilar", "Biosimilar"), ("órfão", "Orphan medicine")) if m.get(v) == "Yes"]
    ficha = "sim" if tem_ficha(m, codigos, nomes) else "**não**"
    indic = re.sub(r"<[^>]+>|&nbsp;", " ", str(m.get("Therapeutic indication") or ""))
    indic = re.sub(r"\s+", " ", indic).strip()
    indic = indic[:160] + ("…" if len(indic) > 160 else "")
    return (f"| [{m.get('Name of medicine')}]({m.get('Medicine URL')}) | {inn} | {m.get('ATC code (human)') or '–'} | "
            f"{m.get(campo_data) or '–'} | {', '.join(marcas) or '–'} | {ficha} | {indic.replace('|', '/')} |")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("xlsx")
    ap.add_argument("--dias", type=int, default=35)
    ap.add_argument("--hoje", default=None, help="AAAA-MM-DD (testes)")
    a = ap.parse_args()
    hoje = dt.date.fromisoformat(a.hoje) if a.hoje else dt.date.today()
    desde = hoje - dt.timedelta(days=a.dias)
    todas, gerado = ler(a.xlsx)
    humanos = [m for m in todas if m.get("Category") == "Human"]
    codigos, nomes = conhecidas()

    def recentes(campo, filtro=lambda m: True):
        r = [m for m in humanos if filtro(m) and (d := data(m.get(campo))) and desde <= d <= hoje]
        return sorted(r, key=lambda m: data(m.get(campo)), reverse=True)

    aut = recentes("Marketing authorisation date", lambda m: m.get("Medicine status") == "Authorised")
    par = recentes("Opinion adopted date", lambda m: m.get("Medicine status") == "Opinion" and m.get("Opinion status") == "Positive")
    # Só autorizações efetivas (com data de autorização); exclui retiradas de pedidos ou de rolling review.
    ret = [m for campo in (RETIRADA, SUSPENSAO) for m in recentes(campo, lambda m: data(m.get("Marketing authorisation date")))]

    cab = "| Medicamento | INN | ATC | Data | Tipo | Tem ficha? | Indicação (EMA, EN) |\n|---|---|---|---|---|---|---|"
    out = [f"Novidades da EMA entre {desde:%d-%m-%Y} e {hoje:%d-%m-%Y} (medicamentos de uso humano, autorização centralizada).",
           "", f"Fonte: ficheiro público da EMA “Medicines” (gerado pela EMA em {gerado or 'data desconhecida'}). Gerado automaticamente; **não altera fichas**.",
           "Para pedir uma ficha nova, responder neste issue com o nome do medicamento. As fichas são escritas a partir do RCM e ficam não validadas até revisão.", ""]
    for titulo, lista, campo in (("Autorizados (decisão da Comissão Europeia)", aut, "Marketing authorisation date"),
                                 ("Pareceres positivos do CHMP (ainda sem decisão)", par, "Opinion adopted date"),
                                 ("Retirados, expirados, revogados ou suspensos", ret, None)):
        out += [f"## {titulo}: {len(lista)}", ""]
        if lista:
            out += [cab] + [linha(m, codigos, nomes, campo or next(c for c in (RETIRADA, SUSPENSAO) if m.get(c))) for m in lista]
        else:
            out.append("Nenhum.")
        out.append("")
    print("\n".join(out))


if __name__ == "__main__":
    main()
