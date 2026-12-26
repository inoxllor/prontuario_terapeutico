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

Cada resposta é conferida com a fonte sem IA (scripts/verificar_posologia.py, D38): se houver doses
que não estão na fonte, «sem recomendações» quando a fonte as tem, doses de fora ou texto por
traduzir, pede-se uma correção. Se os erros continuarem, a ficha fica como rascunho e a tentativa é
registada em docs/cobertura/posologia-tentativas.json (à terceira sai da fila, para revisão humana).
Doses da fonte que mesmo assim fiquem de fora vão numa nota no fim de `pos`.

Variáveis: GEMINI_API_KEY (obrigatória), GEMINI_MODEL (predefinição gemini-flash-latest).
"""
from __future__ import annotations

import argparse
import json
import os
import re
import time
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path

from verificar_posologia import ler_secoes, tem_fonte, verificar

RAIZ = Path(__file__).resolve().parent.parent
TENTATIVAS = RAIZ / "docs" / "cobertura" / "posologia-tentativas.json"
MAX_TENTATIVAS = 3
CAMPOS = {
    "ind": ("4.1", "Indicações autorizadas, uma frase por indicação."),
    "pos": ("4.2", "Posologia de adultos: uma linha por indicação no formato «Indicação: dose, via, intervalo, duração». Incluir TODAS as indicações com dose própria (também as graves ou especiais), doses máximas e instruções de administração. Se a dose variar por peso ou função, uma linha por escalão."),
    "ir": ("4.2", "Ajuste na insuficiência renal no formato «ClCr a–b: ajuste; <c: ajuste». Incluir hemodiálise e diálise peritoneal, se referidas. Se a fonte disser que não é preciso ajuste, escrever isso; se disser que não há dados ou que não é recomendado, escrever isso. Só se a secção não falar de função renal: «Sem recomendações específicas na FT.»"),
    "ih": ("4.2", "Ajuste na insuficiência hepática, por gravidade ou Child-Pugh. Se a fonte disser que não é preciso ajuste, que não há dados ou que não é recomendado, escrever isso. Só se a secção não falar de função hepática: «Sem recomendações específicas na FT.»"),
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

CORRIGIR = """

A tua resposta anterior foi conferida com o texto e tem problemas. Corrige-os e devolve o JSON completo, com todas as chaves.
Problemas:
{problemas}
RESPOSTA ANTERIOR:
{anterior}"""


class Esgotado(Exception):
    """O modelo não responde (quota ou sobrecarga): passar ao de reserva."""


def chamar_gemini(prompt: str, chave: str, modelo: str) -> dict:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent"
    corpo = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0, "responseMimeType": "application/json"},
    }).encode()
    ultimo = ""
    for tent in range(2):
        req = urllib.request.Request(url, data=corpo, headers={"content-type": "application/json", "x-goog-api-key": chave})
        try:
            print(f"  pedido ao {modelo} (tentativa {tent + 1})", flush=True)
            with urllib.request.urlopen(req, timeout=120) as r:
                d = json.load(r)
            return json.loads(d["candidates"][0]["content"]["parts"][0]["text"])
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 503):
                raise
            ultimo = f"HTTP {e.code} " + e.read().decode(errors="replace")[:600]
            if "PerDay" in ultimo:  # quota do dia: esperar não adianta
                break
        except (TimeoutError, urllib.error.URLError) as e:
            ultimo = str(e)
        if tent == 0:
            time.sleep(30)
    raise Esgotado(ultimo[:400])


class Modelos:
    """Usa o modelo principal enquanto responder. Depois de 2 falhas seguidas (ou da quota do dia), fica
    pelo de reserva até ao fim: insistir em cada ficha gastava cerca de 3 minutos e quase toda a execução."""

    def __init__(self, chave: str, principal: str, reserva: str):
        self.chave, self.fila, self.falhas = chave, [m for m in (principal, reserva) if m], 0

    def pedir(self, prompt: str) -> tuple[dict, str]:
        while self.fila:
            m = self.fila[0]
            try:
                r = chamar_gemini(prompt, self.chave, m)
                self.falhas = 0
                return r, m
            except Esgotado as e:
                self.falhas += 1
                print(f"  {m} sem resposta: {e}", flush=True)
                if self.falhas >= 2 or "PerDay" in str(e):
                    self.fila.pop(0)
                    self.falhas = 0
                    print(f"  {m} posto de lado nesta execução", flush=True)
                elif len(self.fila) > 1:
                    try:
                        return chamar_gemini(prompt, self.chave, self.fila[1]), self.fila[1]
                    except Esgotado as e2:
                        print(f"  {self.fila[1]} sem resposta: {e2}", flush=True)
        raise Esgotado("nenhum modelo disponível")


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


def completo(r) -> bool:
    return isinstance(r, dict) and all(isinstance(r.get(c), str) and r[c].strip() for c in CAMPOS)


def redigir(prompt: str, secoes: dict, modelos: Modelos, intervalo: float = 0) -> tuple[dict, str, dict]:
    """Pede o resumo, confere-o com a fonte e, se preciso, pede uma correção. Devolve (campos, modelo, conferência)."""
    r, m = modelos.pedir(prompt)
    v = verificar(r, secoes) if completo(r) else {"erros": ["resposta sem todos os campos"], "omitidas": []}
    if v["erros"] or v["omitidas"]:
        prob = [f"- {e}" for e in v["erros"]]
        if v["omitidas"]:
            prob.append("- doses da secção 4.2 que faltam em pos/ir/ih/ped (incluir se forem doses a administrar): " + ", ".join(v["omitidas"]))
        time.sleep(intervalo)
        r2, m2 = modelos.pedir(prompt + CORRIGIR.format(problemas="\n".join(prob), anterior=json.dumps(r, ensure_ascii=False)))
        if completo(r2):
            v2 = verificar(r2, secoes)
            if not completo(r) or (len(v2["erros"]), len(v2["omitidas"])) <= (len(v["erros"]), len(v["omitidas"])):
                r, m, v = r2, m2, v2
    return r, m, v


def nota_conferencia(v: dict) -> str:
    """A interface mostra como aviso uma nota final entre parênteses retos."""
    partes = []
    if v["omitidas"]:
        partes.append(f"a secção 4.2 refere também {', '.join(v['omitidas'][:8])}{' e outras doses' if len(v['omitidas']) > 8 else ''}, que não estão neste resumo")
    if v.get("tabela_perdida"):
        partes.append("a secção 4.2 remete para uma tabela que não foi possível ler")
    return f" [Conferir na fonte: {'; '.join(partes)}]" if partes else ""


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--grupo", type=int, action="append")
    ap.add_argument("--limite", type=int, default=20)
    ap.add_argument("--tempo-max", type=float, default=0,
                    help="segundos; parar com o trabalho feito antes deste tempo (um job cancelado por tempo perde tudo)")
    ap.add_argument("--intervalo", type=float, default=7.0, help="segundos entre pedidos (quota grátis)")
    ap.add_argument("--relatorio", default="")
    ap.add_argument("--fila", action="store_true", help="mostrar só a fila de trabalho, sem chamar o Gemini")
    a = ap.parse_args()
    secoes = ler_secoes(RAIZ)
    tent = json.loads(TENTATIVAS.read_text(encoding="utf-8")) if TENTATIVAS.exists() else {}
    hoje = date.today().strftime("%d-%m-%Y")

    textos, fila, sem_fonte, paradas = {}, [], [], []
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        textos[p] = p.read_text(encoding="utf-8")
        for f in json.loads(textos[p]):
            if not e_rascunho(f) or (a.grupo and f["grupo"] not in a.grupo):
                continue
            s = secoes.get(f["id"])
            if not s or not tem_fonte(s["secoes"]):
                sem_fonte.append(f["id"])
            elif tent.get(f["id"], {}).get("n", 0) >= MAX_TENTATIVAS:
                paradas.append(f["id"])
            else:
                fila.append((tent.get(f["id"], {}).get("n", 0), s.get("origem") != "infomed", f["grupo"], p, f, s))
    # Menos tentativas primeiro (uma ficha difícil não prende a fila); depois as que têm RCM português.
    fila.sort(key=lambda x: x[:3])
    print(json.dumps({"na_fila": len(fila), "sem_fonte": len(sem_fonte), "para_revisao_humana": len(paradas)}), flush=True)
    if a.fila:
        return
    chave = os.environ.get("GEMINI_API_KEY")
    if not chave:
        raise SystemExit("GEMINI_API_KEY em falta")
    modelos = Modelos(chave, os.environ.get("GEMINI_MODEL") or "gemini-flash-latest",
                      os.environ.get("GEMINI_MODEL_RESERVA", "gemini-flash-lite-latest"))
    inicio = time.monotonic()
    feitos, falhas, avisos, usados = [], [], {}, {}
    for _, _, _, p, f, s in fila:
        if len(feitos) >= a.limite:
            break
        if a.tempo_max and time.monotonic() - inicio > a.tempo_max:
            print(f"tempo esgotado ({a.tempo_max:.0f} s): paro aqui e guardo o que está feito", flush=True)
            break
        # A 4.2 vai quase sempre inteira: cortá-la foi uma das causas de doses em falta.
        fonte_txt = "\n\n".join(f"[{n}]\n{(s['secoes'].get(n) or '')[:40000 if n == '4.2' else 15000]}"
                                for n in ("4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.8"))
        origem, acao, de_onde, etiqueta = ORIGENS[s.get("origem", "cima")]
        etiqueta = next(t for t in ((etiqueta,) if etiqueta and etiqueta in f["tags"] else RASCUNHOS) if t in f["tags"])
        prompt = PROMPT.format(nome=s.get("nome") or f["dci"], origem=origem, acao=acao,
                               campos="\n".join(f"- {c}: (secção {sec}) {o}" for c, (sec, o) in CAMPOS.items()),
                               chaves=", ".join(CAMPOS), texto=fonte_txt)
        try:
            r, modelo, v = redigir(prompt, s["secoes"], modelos, a.intervalo)
        except Esgotado as e:
            print(f"quota esgotada: {e}", flush=True)
            falhas.append({"id": f["id"], "erro": "quota do Gemini esgotada"})
            break
        except Exception as e:  # noqa: BLE001
            falhas.append({"id": f["id"], "erro": str(e)[:400]})
            print(f"falhou: {f['id']}: {e}", flush=True)
            time.sleep(a.intervalo)
            continue
        if v["erros"]:
            tent[f["id"]] = {"n": tent.get(f["id"], {}).get("n", 0) + 1, "data": hoje, "erros": [e[:300] for e in v["erros"]]}
            falhas.append({"id": f["id"], "erro": "recusada na conferência: " + "; ".join(v["erros"])[:300]})
            print(f"recusada: {f['id']}: {v['erros']}", flush=True)
            time.sleep(a.intervalo)
            continue
        txt = textos[p]
        m = re.search(r"\{\n( *)\"", txt)
        k = len(m.group(1)) if m else 0
        antigo = json.dumps(f, ensure_ascii=False, indent=k)
        if antigo not in txt:
            falhas.append({"id": f["id"], "erro": "formato da ficha no ficheiro não reconhecido"})
            continue
        novo = dict(f)
        for c in CAMPOS:
            novo[c] = r[c].strip()
        novo["pos"] += nota_conferencia(v)
        novo["tags"] = f["tags"].replace(etiqueta, f"{etiqueta}, traducao-automatica", 1)
        novo["fonte"] = (f.get("fonte") or "") + (f" Texto {'traduzido e ' if acao != 'resume' else ''}resumido automaticamente "
                                                   f"({modelo}, {hoje}) {de_onde}; não revisto por humano.")
        textos[p] = txt.replace(antigo, json.dumps(novo, ensure_ascii=False, indent=k), 1)
        json.loads(textos[p])
        p.write_text(textos[p], encoding="utf-8")
        tent.pop(f["id"], None)
        feitos.append(f["id"])
        usados[modelo] = usados.get(modelo, 0) + 1
        if v["omitidas"] or v.get("tabela_perdida"):
            avisos[f["id"]] = v["omitidas"] + (["tabela ilegível"] if v.get("tabela_perdida") else [])
        print(f"traduzida: {f['id']} ({modelo})", flush=True)
        time.sleep(a.intervalo)
    if tent or TENTATIVAS.exists():
        TENTATIVAS.write_text(json.dumps(dict(sorted(tent.items())), ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    paradas = sorted(i for i, t in tent.items() if t["n"] >= MAX_TENTATIVAS)
    res = {"modelos": usados, "traduzidas": feitos, "falhas": falhas, "avisos": avisos, "por_fazer": len(fila) - len(feitos),
           "sem_fonte": sem_fonte, "para_revisao_humana": paradas}
    if a.relatorio:
        Path(a.relatorio).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"traduzidas": len(feitos), "falhas": len(falhas), "por_fazer": res["por_fazer"]}))


if __name__ == "__main__":
    main()
