#!/usr/bin/env python3
"""Reescreve a posologia das fichas na forma da norma (D48) com um modelo gratuito, sem mudar doses.

Trabalha só sobre o texto que já está na ficha (`pos`, `ir`, `ih`, `ped`), em lotes, e nunca vai buscar
doses a outro lado. Cada resposta passa por `conserva`, sem IA: nenhum número, dose, intervalo, duração,
limite ou contraindicação pode desaparecer ou mudar, e os números novos têm de ser «unidades × dosagem».
O que falha fica como estava e vai para o relatório.

Fichas não validadas: a alteração é gravada em edicao/. Fichas validadas (`--validadas`): só se escreve
a proposta em docs/revisoes/, para o RG rever; a ficha não muda.
"""
from __future__ import annotations

import argparse
import json
import re
import time
from datetime import date
from pathlib import Path

from modelos_ia import Esgotado, Modelos, NaoCabe, cadeia
from verificar_posologia import DOSE, DOSES, UNIDADES, _norm, ler_secoes, multiplos, numeros, por_extenso, verificar

RAIZ = Path(__file__).resolve().parent.parent
COMPOSICAO = RAIZ / "docs/cobertura/composicao-por-unidade.json"
MARCA = "Posologia normalizada"
PROMPT = """Reescreve a posologia de fichas de um prontuário em português de Portugal, para consulta rápida e com a mesma forma em todas. Só muda a forma: não mudes, não tires e não acrescentes nenhuma dose, número, unidade, intervalo, duração, limite, idade, condição ou contraindicação. Não uses conhecimento teu.
NORMA:
- Campo pos: uma linha (\\n) por indicação: «Indicação: dose por toma ou por dia, via, frequência, duração. Início: … Máx.: …», por esta ordem. Indicação com maiúscula inicial. Se o texto não der início ou máximo, omitir.
- Titulação, casos graves, idosos, duração e administração: frases curtas à parte, com rótulo («Ajuste da dose: …», «Idosos: …», «Duração: …», «Administração: …»).
- Dose sempre em massa e depois as unidades entre parênteses: «400 mg (2 comprimidos de 200 mg) PO 2×/dia». Se o texto conta comprimidos, multiplica pela composição indicada. Associações: mg de cada componente com o nome («75 mg de tramadol + 650 mg de paracetamol (1 comprimido)»); depois da primeira vez basta «75 mg + 650 mg». Se a composição indicada não der a dosagem por unidade, mantém as unidades e acaba o campo com «[A fonte não indica a dosagem por unidade]». Gotas, ml, inalações e aplicações ficam como estão.
- Formas fixas: PO (via oral), SL, IV, IM, SC, via tópica; «1×/dia» (uma vez por dia), «2×/dia»; «cada 12 h» (não trocar por «2×/dia», nem o inverso); intervalos com traço («400–800 mg», «7–10 dias»); «Máx.: 30 mg/dia».
- Campo ir: «ClCr a–b: ajuste; <c: ajuste» (ou TFG, como no texto) ou «Moderada: …; grave: …». Campos ih e ped: mesmo estilo.
- Mantém todas as notas entre parênteses retos e as marcas «(por precaução…)» tal como estão. Um campo que já cumpre a norma fica igual.
Exemplo. Antes: «Hipertensão arterial: 400 mg por dia, via oral, de preferência numa única toma cada manhã ou em duas tomas, podendo ser aumentada em caso de hipertensão grave.» Depois: «Hipertensão arterial: 400 mg/dia PO, em 1 toma de manhã (preferencial) ou em 2 tomas. Hipertensão grave: a dose pode ser aumentada.»
Responde só com um objeto JSON {{"<id>": {{"pos": "…", "ir": "…", "ih": "…", "ped": "…"}}, …}}, com todos os ids.

FICHAS:
{fichas}"""

VEZES = {"uma": "1", "duas": "2", "três": "3", "quatro": "4", "cinco": "5", "seis": "6"}
TEMPO = [("h", r"h(?:oras?)?"), ("min", r"min(?:utos?)?"), ("dia", r"dias?"), ("semana", r"semanas?"), ("mês", r"m[eê]s(?:es)?"), ("ano", r"anos?")]
PALAVRAS = {
    "contraindicação": r"contra-?indica", "não recomendado": r"não (?:é |está |se )?recomend", "evitar": r"\bevitar|não (?:deve|usar|administrar|utilizar|exceder|ultrapassar)",
    "máximo": r"\bmáx|não (?:deve )?(?:exceder|ultrapassar)|limite", "sem ajuste": r"(?:sem|não (?:é|são) necessári\w+|não requer\w*|não (?:se )?necessit\w+) (?:de )?(?:qualquer )?(?:ajust|adapta)",
    "precaução": r"precau|cautela|cuidado", "suspender": r"suspend|interromp|parar|descontinu",
}


def _junta(t: str) -> str:
    t = re.sub(r"(?<=\d)[ \u00a0\u202f](?=\d{3}(?!\d))", "", str(t or ""))
    return re.sub(r"μ", "µ", t)


def _tempos(t: str) -> set[tuple[str, str]]:
    out = set()
    for nome, er in TEMPO:
        for m in re.finditer(rf"(\d+(?:[.,]\d+)?)(?:\s*(?:[-–—]|a|e|ou)\s*(\d+(?:[.,]\d+)?))?\s*{er}(?![A-Za-zÀ-ÿ])", t, re.I):
            out |= {(_norm(x), nome) for x in m.groups() if x}
        for m in re.finditer(rf"\b({'|'.join(VEZES)})\s+{er}\b", t, re.I):
            out.add((VEZES[m[1].lower()], nome))
    return out


def _vezes(t: str) -> set[str]:
    t = re.sub(rf"\b({'|'.join(VEZES)})(?=\s+(?:a\s+\w+\s+|ou\s+\w+\s+)?(?:vez|toma|administra|aplica))", lambda m: VEZES[m[1].lower()], t, flags=re.I)
    t = re.sub(rf"(?<=\d\s[aou]\s)({'|'.join(VEZES)})\b", lambda m: VEZES[m[1].lower()], t, flags=re.I)
    return {x for m in re.finditer(r"(\d+)(?:\s*(?:[-–]|a|ou)\s*(\d+))?\s*(?:×|x|vez(?:es)?)\s*(?:/|por |ao |à )", t, re.I) for x in m.groups() if x}


def _massas(t: str) -> list[tuple[str, str]]:
    out = []
    for m in DOSES.finditer(t):
        u = re.sub(r"microgramas?|microgramos?|mcg|ug", "µg", re.sub(r"[.\s]", "", m[3]), flags=re.I)
        out += [(_norm(x), u) for x in m.groups()[:2] if x]
    return out


def conserva(antes: dict, depois: dict, composicao: str = "") -> dict:
    """{"erros": [...], "rever": [...]}: o que se perdeu ou mudou entre as duas versões, campo a campo."""
    erros, rever = [], []
    for c in DOSE:
        a, d = _junta(antes.get(c)), _junta(depois.get(c))
        if a.strip() and not d.strip():
            erros.append(f"{c}: ficou vazio")
            continue
        na, nd = numeros(a), numeros(d)
        falta = sorted(na - nd - {"1"})
        if falta:
            erros.append(f"{c}: números que desapareceram: {', '.join(falta)}")
        extenso = por_extenso(a) | {VEZES[m.lower()] for m in re.findall(rf"\b({'|'.join(VEZES)})\b", a, re.I)}
        aceites = na | extenso | {"1"}
        if UNIDADES.search(a):
            aceites |= numeros(composicao) | multiplos(composicao, aceites)
        novos = sorted(nd - aceites)
        if novos:
            erros.append(f"{c}: números novos: {', '.join(novos)}")
        ma, md = _massas(a), _massas(d)
        for x in dict.fromkeys(ma):
            if x not in md:
                erros.append(f"{c}: dose que mudou ou desapareceu: {x[0]} {x[1]}")
        for x in sorted(_tempos(a) - _tempos(d)):
            erros.append(f"{c}: tempo que mudou ou desapareceu: {x[0]} {x[1]}")
        for x in sorted(_vezes(a) - _vezes(d)):
            erros.append(f"{c}: frequência que mudou ou desapareceu: {x}×")
        for nome, er in PALAVRAS.items():
            tem, fica = bool(re.search(er, a, re.I)), bool(re.search(er, d, re.I))
            if tem and not fica:
                erros.append(f"{c}: perdeu-se «{nome}»")
            elif fica and not tem:
                rever.append(f"{c}: apareceu «{nome}»")
        for nota in re.findall(r"\[[^\]]+\]|\(por precaução[^)]*\)", a):
            if nota not in d:
                erros.append(f"{c}: nota alterada: {nota[:80]}")
        ordem = [x for x in dict.fromkeys(md) if x in ma]
        if ordem != list(dict.fromkeys(ma)):
            rever.append(f"{c}: a ordem das doses mudou (confirmar a que indicação pertencem)")
        if len(d) < 0.45 * len(a):
            rever.append(f"{c}: texto muito mais curto")
    return {"erros": erros, "rever": rever}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--ids", default="")
    ap.add_argument("--validadas", action="store_true", help="só propostas para o RG, sem mudar fichas")
    ap.add_argument("--limite", type=int, default=2000)
    ap.add_argument("--lote", type=int, default=6)
    ap.add_argument("--tempo-max", type=float, default=0)
    ap.add_argument("--intervalo", type=float, default=7.0)
    ap.add_argument("--relatorio", default="/tmp/norma.json")
    a = ap.parse_args()
    ids = set(filter(None, a.ids.split(",")))
    comp, sec, fila, textos = json.loads(COMPOSICAO.read_text(encoding="utf-8")), ler_secoes(RAIZ), [], {}
    proposta = RAIZ / "docs/revisoes/2026-12-29-norma-posologia-validadas.json"
    ja = json.loads(proposta.read_text(encoding="utf-8")) if a.validadas and proposta.exists() else {}
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        textos[p] = p.read_text(encoding="utf-8")
        for f in json.loads(textos[p]):
            if (ids and f["id"] not in ids) or bool(f.get("validada")) != a.validadas or f["id"] in ja:
                continue
            if f["grupo"] == 22 or MARCA in (f.get("fonte") or "") or re.search(r"Rascunho: consultar|não disponível ou não", f.get("pos") or "Rascunho: consultar"):
                continue
            fila.append((p, f))
    print(json.dumps({"na_fila": len(fila)}), flush=True)
    fila = fila[: a.limite]
    modelos, inicio, rel, tentadas = Modelos(cadeia()), time.monotonic(), {}, {}
    hoje = date.today().strftime("%d-%m-%Y")
    lotes = [fila[i:i + a.lote] for i in range(0, len(fila), a.lote)]
    while lotes:
        if a.tempo_max and time.monotonic() - inicio > a.tempo_max:
            break
        lote = lotes.pop(0)
        blocos, nomes = [], {}
        for _, f in lote:
            nomes[f["id"]] = comp.get(f["id"]) or sec.get(f["id"], {}).get("nome") or ""
            e = tentadas.get(f["id"])
            blocos.append(json.dumps({"id": f["id"], "farmaco": f["dci"], "composicao por unidade": nomes[f["id"]], **{c: f.get(c) or "" for c in DOSE},
                                      **({"a tua tentativa anterior falhou": e} if e else {})}, ensure_ascii=False))
        try:
            r, modelo = modelos.pedir(PROMPT.format(fichas="\n".join(blocos)))
        except (Esgotado, NaoCabe) as e:
            print(f"sem quota: {e}", flush=True)
            break
        except Exception as e:  # noqa: BLE001
            print(f"falhou o lote: {str(e)[:200]}", flush=True)
            r, modelo = {}, ""
        time.sleep(a.intervalo)
        repetir = []
        for p, f in lote:
            n = r.get(f["id"]) if isinstance(r, dict) else None
            if not isinstance(n, dict) or not all(isinstance(n.get(c), str) for c in DOSE):
                v = {"erros": ["resposta sem todos os campos"], "rever": []}
            else:
                n = {c: n[c].strip() for c in DOSE}
                v = conserva(f, n, nomes[f["id"]])
                s = sec.get(f["id"], {}).get("secoes", {})
                if s and not a.validadas:
                    velhos = {e.split(":")[0] + e.split(":")[1][:25] for e in verificar(f, s, nomes[f["id"]])["erros"]}
                    v["erros"] += [e for e in verificar({**f, **n}, s, nomes[f["id"]])["erros"] if e.split(":")[0] + e.split(":")[1][:25] not in velhos]
            if v["erros"]:
                if f["id"] not in tentadas:
                    tentadas[f["id"]] = v["erros"][:6]
                    repetir.append((p, f))
                else:
                    rel[f["id"]] = {"estado": "recusada", **v, "proposta": n}
                continue
            rel[f["id"]] = {"estado": "proposta" if a.validadas else "mudada", "modelo": modelo, **v,
                            "antes": {c: f.get(c) for c in DOSE if f.get(c) != n[c]}, "depois": {c: n[c] for c in DOSE if f.get(c) != n[c]}}
            if a.validadas:
                continue
            k = re.search(r"\{\n( *)\"", textos[p])
            for ind in dict.fromkeys((len(k[1]) if k else 0, 0, 1, 2, None)):
                antigo = json.dumps(f, ensure_ascii=False, indent=ind)
                if antigo in textos[p]:
                    break
            else:
                rel[f["id"]] = {"estado": "recusada", "erros": ["formato da ficha no ficheiro não reconhecido"], "rever": [], "proposta": n}
                continue
            novo = {**f, **n, "fonte": (f.get("fonte") or "") + f" {MARCA} ({modelo}, {hoje})."}
            textos[p] = textos[p].replace(antigo, json.dumps(novo, ensure_ascii=False, indent=ind), 1)
            json.loads(textos[p])
            p.write_text(textos[p], encoding="utf-8")
        if repetir:
            lotes.append(repetir)
        print(f"{len(rel)}/{len(fila)}", flush=True)
    conta = {e: sum(x["estado"] == e for x in rel.values()) for e in ("mudada", "proposta", "recusada")}
    print(json.dumps({**conta, "por_rever": sum(bool(x["rever"]) for x in rel.values()), "por_fazer": len(fila) - len(rel)}))
    destino = proposta if a.validadas else Path(a.relatorio)
    destino.write_text(json.dumps({**ja, **rel}, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
