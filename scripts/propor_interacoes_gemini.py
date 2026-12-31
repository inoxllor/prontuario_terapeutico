#!/usr/bin/env python3
"""Propõe, com o Gemini, as interações estruturadas (`int`) das fichas-rascunho a partir da secção 4.5.

Só toca em fichas `rascunho-cima`/`rascunho-ema`/`rascunho-infomed` sem `validada` e com `int` vazio (ou só com o alerta `qt`, D43) que tenham o
texto da FT/RCM guardado (ficheiros .json.gz de docs/revisoes/cima, docs/revisoes/ema e docs/revisoes/infomed; o RCM português prevalece).
O Gemini só pode usar alvos do vocabulário do projeto: etiquetas de classe já usadas nas
fichas ou DCI/ids de fichas existentes. O script volta a verificar cada alvo e descarta os
que não existem, para que o verificador de interações os consiga cruzar.

Cada proposta traz uma citação da 4.5, conferida sem IA por scripts/verificar_interacoes.py (D55).

Resultado sempre por validar: etiqueta `interacoes-automaticas` e nota na `fonte`; sem nenhuma proposta
conferida, etiqueta `interacoes-por-redigir`.
Gravidade: 3 = evitar/contraindicado, 2 = ajustar dose ou vigiar, 1 = menor.

Variáveis: ver scripts/modelos_ia.py (pelo menos uma chave).
Uso: python3 scripts/propor_interacoes_gemini.py --secoes docs/revisoes/cima/*.json.gz [--limite 30]
"""
from __future__ import annotations

import argparse
import collections
import gzip
import json
import re
import sys
import time
import unicodedata
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "scripts"))
from modelos_ia import Esgotado, Modelos, cadeia  # noqa: E402
from verificar_interacoes import conferir  # noqa: E402

PROMPT = """És um farmacêutico a estruturar interações medicamentosas para um prontuário em português de Portugal.
Abaixo está a secção 4.5 (interações) {origem} de {nome} ({dci}).
Extrai SÓ as interações clinicamente relevantes que o texto descreve. Para cada uma devolve
[alvo, efeito, gravidade, citação]:
- alvo: UMA ou mais entradas separadas por vírgula, escolhidas EXCLUSIVAMENTE desta lista de classes
  {classes}
  ou o nome em português (DCI, minúsculas, sem sal) de um fármaco desta lista de DCI existentes:
  {dcis}
  Se o fármaco ou classe citado não estiver em nenhuma das listas, omite a interação.
- efeito: frase curta em pt-PT com o efeito e a atitude («↑ concentração de X; vigiar/ajustar dose»),
  fiel ao texto; não acrescentes dados que lá não estejam.
- gravidade: 3 se o texto diz contraindicado/evitar/não usar; 2 se manda ajustar dose, vigiar ou usar com precaução; 1 se menor.
- citação: a frase ou frases da secção 4.5 que provam o alvo, o sentido do efeito e a gravidade, copiadas à letra, na língua original.
Cuidado com o sentido: «os níveis aumentam quando se interrompe X» significa que X os DIMINUI. O efeito de uma associação
(«lopinavir / ritonavir») não é o efeito de um só componente: nesse caso omite. Sem citação clara, omite a interação.
Responde só com um objeto JSON {{"int": [[alvo, efeito, gravidade, citação], ...]}} (lista vazia se nada servir).

SECÇÃO 4.5:
{texto}"""


def so_alerta_qt(lista: list) -> bool:
    """Verdadeiro se `int` está vazio ou só tem o alerta `qt` posto por decisão do RG (D43): a ficha continua por preencher."""
    return all(str(i[0]).strip() == "qt" for i in lista or [])


def juntar_int(atuais: list, novas: list) -> list:
    """Interações propostas, conservando o alerta `qt` da ficha (a proposta não o repete nem altera)."""
    if not atuais:
        return novas
    out = []
    for alvos, efeito, grav in novas:
        resto = [x.strip() for x in alvos.split(",") if x.strip() != "qt"]
        if resto:
            out.append([", ".join(resto), efeito, grav])
    return [*atuais, *out]


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"\s+", " ", re.sub(r"\(.*?\)", " ", s)).strip()


def vocabulario() -> tuple[list[str], dict[str, str]]:
    """Classes (etiquetas e alvos já usados ≥2 vezes) e DCI simples → forma a usar como alvo."""
    usos: collections.Counter = collections.Counter()
    dcis: dict[str, str] = {}
    fichas = []
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        fichas += json.loads(p.read_text(encoding="utf-8"))
    html = (RAIZ / "index.html").read_text(encoding="utf-8")
    fichas += [{"id": i, "dci": d} for i, d in re.findall(r'\bid:"([^"]+)",dci:"([^"]+)"', html)]
    for f in fichas:
        for t in (f.get("tags") or "").split(","):
            t = t.strip()
            if t and not re.match(r"rascunho|traducao|interacoes-|em-investigacao|psicadelico", t):
                usos[t] += 1
        for i in f.get("int") or []:
            for a in str(i[0]).split(","):
                if a.strip():
                    usos[a.strip()] += 1
        if " + " not in f["dci"]:
            n = norm(f["dci"])
            dcis.setdefault(n, n)
    classes = sorted(t for t, c in usos.items() if c >= 2 and norm(t) not in dcis)
    return classes, dcis


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--secoes", required=True, nargs="+")
    ap.add_argument("--limite", type=int, default=30)
    ap.add_argument("--intervalo", type=float, default=7.0)
    ap.add_argument("--relatorio", default="")
    a = ap.parse_args()
    fila = cadeia()
    if not fila:
        raise SystemExit("GEMINI_API_KEY em falta")
    modelos, modelo, sem_modelo = Modelos(fila), fila[0].nome, False
    secoes: dict = {}
    for c in sorted(a.secoes, key=lambda c: "infomed" in c):
        with gzip.open(RAIZ / c, "rt", encoding="utf-8") as fh:
            secoes.update(json.load(fh))
    classes, dcis = vocabulario()
    permitidos = set(classes) | set(dcis)
    hoje = date.today().strftime("%d-%m-%Y")
    feitos, falhas, descartados, recusadas, provas = [], [], [], [], []
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        if len(feitos) >= a.limite or sem_modelo:
            break
        txt = p.read_text(encoding="utf-8")
        m = re.search(r"\{\n( *)\"", txt)
        k = len(m.group(1)) if m else 0
        mudou = False
        for f in json.loads(txt):
            if len(feitos) >= a.limite:
                break
            tags = f.get("tags") or ""
            s = secoes.get(f["id"])
            if (f.get("validada") or not so_alerta_qt(f.get("int")) or re.search(r"interacoes-(automaticas|por-redigir)", tags)
                    or not re.search(r"rascunho-(cima|ema|infomed|ue)", tags) or not s or not s["secoes"].get("4.5")):
                continue
            origem = "do RCM europeu em português (EMA)" if s.get("origem") == "ema" else "da ficha técnica espanhola (AEMPS/CIMA)"
            prompt = PROMPT.format(origem=origem, nome=s.get("nome") or f["dci"], dci=f["dci"],
                                   classes=", ".join(classes), dcis=", ".join(sorted(dcis)),
                                   texto=s["secoes"]["4.5"][:15000])
            try:
                r, modelo = modelos.pedir(prompt)
                lst = r.get("int") if isinstance(r, dict) else None
                if not isinstance(lst, list):
                    raise ValueError("resposta sem lista int")
            except Exception as e:  # noqa: BLE001
                falhas.append({"id": f["id"], "erro": str(e)[:300]})
                print(f"falhou: {f['id']}: {e}", flush=True)
                if isinstance(e, Esgotado):  # nenhum modelo com quota: guardar o que está feito
                    sem_modelo = True
                    break
                time.sleep(a.intervalo)
                continue
            novas = []
            for item in lst:
                # conferência sem IA com a secção 4.5 (D55): na dúvida, a interação não entra
                certo, motivo = conferir(item, s["secoes"]["4.5"], f["dci"])
                if not certo:
                    recusadas.append({"id": f["id"], "proposta": item, "motivo": motivo})
                    continue
                citacao, item = item[3], certo
                alvos = [x.strip() for x in str(item[0]).split(",") if x.strip()]
                bons = [x if x in classes else dcis[norm(x)] for x in alvos if x in classes or norm(x) in dcis]
                bons = [x for x in bons if norm(x) != norm(f["dci"])]
                descartados += [{"id": f["id"], "alvo": x} for x in alvos if x not in classes and norm(x) not in dcis]
                if bons:
                    novas.append([", ".join(dict.fromkeys(bons)), item[1].strip(), item[2]])
                    provas.append({"id": f["id"], "int": novas[-1], "citacao": citacao.strip()})
            antigo = json.dumps(f, ensure_ascii=False, indent=k)
            if antigo not in txt:
                falhas.append({"id": f["id"], "erro": "formato da ficha no ficheiro não reconhecido"})
                continue
            novo = dict(f)
            novo["int"] = juntar_int(f.get("int") or [], novas)
            # Sem nenhuma proposta conferida, a ficha não pode parecer tratada: fica para uma pessoa (brivudina, 31-12-2026).
            novo["tags"] = tags + (", interacoes-automaticas" if novas else ", interacoes-por-redigir")
            if novas:
                novo["fonte"] = (f.get("fonte") or "") + (f" Interações estruturadas propostas automaticamente ({modelo}, {hoje}) "
                                                          "a partir da secção 4.5; não validadas.")
            txt = txt.replace(antigo, json.dumps(novo, ensure_ascii=False, indent=k), 1)
            mudou = True
            feitos.append({"id": f["id"], "n": len(novas)})
            print(f"{f['id']}: {len(novas)} interações", flush=True)
            time.sleep(a.intervalo)
        if mudou:
            json.loads(txt)
            p.write_text(txt, encoding="utf-8")
    res = {"modelo": modelo, "fichas": feitos, "falhas": falhas, "alvos_descartados": descartados,
           "recusadas": recusadas, "provas": provas}
    if a.relatorio:
        Path(a.relatorio).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"fichas": len(feitos), "falhas": len(falhas), "descartados": len(descartados), "recusadas": len(recusadas)}))


if __name__ == "__main__":
    main()
