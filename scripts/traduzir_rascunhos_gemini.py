#!/usr/bin/env python3
"""Traduz e resume, com o Gemini, o texto espanhol das FT para as fichas-rascunho.

Só toca em fichas com a etiqueta `rascunho-cima`, `rascunho-ema`, `rascunho-componentes`, `rascunho-infomed`,
`rascunho-hmpc` ou `rascunho-ue`,
sem `validada`, cujo campo `pos` ainda é o texto-padrão («Rascunho: consultar a FT/o RCM…»).
O texto de origem vem dos ficheiros gerados por scripts/gerar_rascunhos_cima.py (FT espanhola),
scripts/ema/rcm_pt.py (RCM da EMA em português), scripts/rascunhos_ue.py (RCM francês ou checo) ou scripts/infomed/rcm.py (RCM português do
Infomed, que prevalece sobre os outros); nos RCM em português só resume.

O resultado é tradução automática: a etiqueta passa a `traducao-automatica`
e a `fonte` diz que o texto não foi revisto. Nunca preenche `validada`,
`revisor`, `int`, `marcas` ou `apres`.

Variáveis: GEMINI_API_KEY (obrigatória), GEMINI_MODEL (predefinição gemini-flash-latest).
"""
from __future__ import annotations

import argparse
import gzip
import json
import os
import re
import time
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CAMPOS = {
    "ind": ("4.1", "Indicações autorizadas, uma frase por indicação."),
    "pos": ("4.2", "Posologia de adultos: uma linha por indicação no formato «Indicação: dose, via, intervalo, duração». Incluir doses máximas e instruções de administração."),
    "ir": ("4.2", "Ajuste na insuficiência renal no formato «ClCr a–b: ajuste; <c: ajuste». Se a FT nada disser, «Sem recomendações específicas na FT.»"),
    "ih": ("4.2", "Ajuste na insuficiência hepática. Se a FT nada disser, «Sem recomendações específicas na FT.»"),
    "ped": ("4.2", "Posologia pediátrica por idade/peso, ou «Não recomendado/Contraindicado em <idade>» conforme a FT."),
    "ci": ("4.3", "Contraindicações."),
    "prec": ("4.4", "Advertências e precauções principais (as mais relevantes para a prescrição)."),
    "intx": ("4.5", "Interações relevantes: «Fármaco/classe: efeito; atitude»."),
    "ea": ("4.8", "Efeitos adversos por frequência (Muito frequentes / Frequentes / graves)."),
    "gr": ("4.6", "Gravidez."),
    "al": ("4.6", "Amamentação."),
}
PROMPT = """És um farmacêutico a preparar uma ficha de prontuário em português de Portugal (pt-PT, acordo ortográfico de 1990).
Abaixo estão secções {origem} de {nome}.
Para cada campo do JSON pedido, {acao} fielmente o que a secção indicada diz. Regras:
- Usa só informação presente no texto. Não acrescentes doses, indicações, interações ou dados que lá não estejam.
- Mantém números, unidades, intervalos e limites exatamente como na fonte.
- Se a secção for omissa para um campo, escreve «A FT não indica.».
- Texto clínico conciso, sem markdown, sem referências a «esta ficha técnica».
Campos:
{campos}
Responde só com um objeto JSON com as chaves: {chaves}.

TEXTO DA FT:
{texto}"""


def chamar_gemini(prompt: str, chave: str, modelo: str) -> dict:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent"
    corpo = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0, "responseMimeType": "application/json"},
    }).encode()
    for tent in range(4):
        req = urllib.request.Request(url, data=corpo, headers={"content-type": "application/json", "x-goog-api-key": chave})
        try:
            print(f"  pedido ao {modelo} (tentativa {tent + 1})", flush=True)
            with urllib.request.urlopen(req, timeout=180) as r:
                d = json.load(r)
            txt = d["candidates"][0]["content"]["parts"][0]["text"]
            return json.loads(txt)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 503) and tent < 3:  # quota por minuto ou sobrecarga: esperar
                time.sleep(30 * (tent + 1))
                continue
            raise
        except TimeoutError:
            if tent < 3:
                continue
            raise
    raise RuntimeError("Gemini sem resposta")


ORIGENS = {
    "cima": ("da ficha técnica espanhola (AEMPS/CIMA)", "traduz e resume", "a partir da FT espanhola", "rascunho-cima"),
    "ema": ("do RCM europeu em português (EMA)", "resume", "a partir do RCM da EMA", "rascunho-ema"),
    "fr": ("do RCM francês (BDPM/ANSM)", "traduz e resume", "a partir do RCM francês", "rascunho-ue"),
    "cz": ("do RCM checo (SÚKL)", "traduz e resume", "a partir do RCM checo", "rascunho-ue"),
    "infomed": ("do RCM português (Infomed)", "resume", "a partir do RCM português (Infomed)", None),
    "hmpc": ("da monografia da UE de uma planta medicinal (HMPC/EMA, em inglês). Separa sempre «Uso bem estabelecido» de "
             "«Uso tradicional» (este só com base no uso prolongado) e diz a que preparação se refere cada dose",
             "traduz e resume", "a partir da monografia HMPC", "rascunho-hmpc"),
}
RASCUNHOS = ("rascunho-cima", "rascunho-ema", "rascunho-componentes", "rascunho-infomed", "rascunho-hmpc", "rascunho-ue")


def e_rascunho(f: dict) -> bool:
    tags = f.get("tags") or ""
    return (any(t in tags for t in RASCUNHOS) and "traducao-automatica" not in tags
            and not f.get("validada") and re.search(r"Rascunho: consultar (a FT|o RCM|a monografia)", f.get("pos") or "") is not None)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--secoes", required=True, nargs="+", help="ficheiro(s) .json.gz com o texto das FT")
    ap.add_argument("--grupo", type=int, action="append")
    ap.add_argument("--limite", type=int, default=20)
    ap.add_argument("--tempo-max", type=float, default=0,
                    help="segundos; parar com o trabalho feito antes deste tempo (o Gemini pode levar minutos por ficha "
                         "e um job cancelado por tempo perde tudo)")
    ap.add_argument("--intervalo", type=float, default=7.0, help="segundos entre pedidos (quota grátis)")
    ap.add_argument("--relatorio", default="")
    a = ap.parse_args()
    chave = os.environ.get("GEMINI_API_KEY")
    if not chave:
        raise SystemExit("GEMINI_API_KEY em falta")
    modelo = os.environ.get("GEMINI_MODEL") or "gemini-flash-latest"
    reserva = os.environ.get("GEMINI_MODEL_RESERVA", "gemini-flash-lite-latest")
    secoes: dict = {}
    # O RCM português (Infomed) prevalece sobre a FT espanhola e o RCM da EMA: lido em último lugar.
    for caminho in sorted(a.secoes, key=lambda c: "infomed" in c):
        with gzip.open(RAIZ / caminho, "rt", encoding="utf-8") as fh:
            secoes.update(json.load(fh))
    hoje = date.today().strftime("%d-%m-%Y")
    inicio = time.monotonic()

    def esgotado() -> bool:
        if a.tempo_max and time.monotonic() - inicio > a.tempo_max:
            print(f"tempo esgotado ({a.tempo_max:.0f} s): paro aqui e guardo o que está feito", flush=True)
            return True
        return False
    feitos, falhas = [], []
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        if len(feitos) >= a.limite or esgotado():
            break
        txt = p.read_text(encoding="utf-8")
        m = re.search(r"\{\n( *)\"", txt)
        k = len(m.group(1)) if m else 0
        mudou = False
        for f in json.loads(txt):
            if len(feitos) >= a.limite or esgotado():
                break
            if not e_rascunho(f) or (a.grupo and f["grupo"] not in a.grupo) or f["id"] not in secoes:
                continue
            s = secoes[f["id"]]
            fonte_txt = "\n\n".join(f"[{n}]\n{s['secoes'].get(n, '')[:12000]}" for n in ("4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.8"))
            origem, acao, de_onde, etiqueta = ORIGENS[s.get("origem", "cima")]
            etiqueta = etiqueta or next(t for t in RASCUNHOS if t in (f.get("tags") or ""))
            prompt = PROMPT.format(nome=s.get("nome") or f["dci"], origem=origem, acao=acao,
                                   campos="\n".join(f"- {c}: (secção {sec}) {o}" for c, (sec, o) in CAMPOS.items()),
                                   chaves=", ".join(CAMPOS), texto=fonte_txt)
            try:
                try:
                    r = chamar_gemini(prompt, chave, modelo)
                except Exception:  # noqa: BLE001 — modelo principal sobrecarregado: tentar o de reserva
                    if not reserva:
                        raise
                    print(f"  a usar o modelo de reserva {reserva}", flush=True)
                    r = chamar_gemini(prompt, chave, reserva)
                if not all(isinstance(r.get(c), str) and r[c].strip() for c in CAMPOS):
                    raise ValueError("resposta sem todos os campos")
            except Exception as e:  # noqa: BLE001
                detalhe = e.read().decode(errors="replace")[:300] if isinstance(e, urllib.error.HTTPError) else ""
                falhas.append({"id": f["id"], "erro": (str(e) + " " + detalhe)[:400]})
                print(f"falhou: {f['id']}: {e} {detalhe}", flush=True)
                if "429" in str(e):
                    break
                time.sleep(a.intervalo)
                continue
            antigo = json.dumps(f, ensure_ascii=False, indent=k)
            if antigo not in txt:
                falhas.append({"id": f["id"], "erro": "formato da ficha no ficheiro não reconhecido"})
                continue
            novo = dict(f)
            for c in CAMPOS:
                novo[c] = r[c].strip()
            novo["tags"] = (f.get("tags") or "").replace(etiqueta, f"{etiqueta}, traducao-automatica", 1)
            novo["fonte"] = (f.get("fonte") or "") + (f" Texto {'traduzido e ' if acao != 'resume' else ''}resumido automaticamente "
                                                       f"({modelo}, {hoje}) {de_onde}; não revisto por humano.")
            txt = txt.replace(antigo, json.dumps(novo, ensure_ascii=False, indent=k), 1)
            mudou = True
            feitos.append(f["id"])
            print(f"traduzida: {f['id']}", flush=True)
            time.sleep(a.intervalo)
        if mudou:
            json.loads(txt)
            p.write_text(txt, encoding="utf-8")
    res = {"modelo": modelo, "traduzidas": feitos, "falhas": falhas}
    if a.relatorio:
        Path(a.relatorio).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"traduzidas": len(feitos), "falhas": len(falhas)}))


if __name__ == "__main__":
    main()
