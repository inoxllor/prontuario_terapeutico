"""Proposta de texto para uma ficha cujo RCM mudou: um modelo gratuito escreve, regras fixas conferem (D60).

Cada campo é recusado se a citação não estiver no RCM novo, se trouxer um número ou uma frequência
que não esteja na citação, ou se a ficha passar a falhar a conferência com a fonte (D38).
O que passa só entra sozinho na ficha se não a tornar mais permissiva (`mais_permissiva`) e se uma segunda
leitura, com outro pedido, o confirmar (D61). O resto espera que o RG o marque no issue.
"""
from __future__ import annotations

import difflib
import json
import re

from documentos import RAIZ  # noqa: F401 — acrescenta scripts/ ao caminho
from comparar import _igual
from verificar_posologia import EXTENSO, _norm, nome_completo, normalizar, numeros, por_extenso, verificar

CAMPOS = {"4.1": ("ind",), "4.2": ("pos", "ir", "ih", "ped"), "4.3": ("ci", "ir", "ih"), "4.4": ("prec",), "4.5": ("intx",), "4.6": ("gr", "al")}
LINGUA = {"cima": "espanhol", "fr": "francês"}
PROMPT = """És um farmacêutico que mantém um prontuário em português de Portugal. O documento oficial ({lingua}) de {nome} mudou.
Diz que campos da ficha têm de mudar por causa DESTA alteração, e só esses. Regras:
- Muda o mínimo: copia o texto atual do campo e altera apenas o que a alteração do documento obriga. Não resumas nem reescrevas o resto.
- Se a alteração for só de redação, ou se a ficha já disser o mesmo, não proponhas nada para esse campo.
- Não acrescentes doses, limites ou populações que não estejam nas frases novas. Mantém números, unidades e frequências exatamente como lá estão («uma vez por semana» nunca passa a «1×/dia»).
- Se uma contraindicação ou um limite de segurança tiver saído do documento, não o apagues da ficha: não proponhas nada.
- Usa o princípio ativo, nunca a marca. Sem palavras estrangeiras.
- «citacao»: a frase NOVA do documento, copiada letra a letra, na língua original, que justifica a mudança.
Responde só com JSON: {{"<campo>": {{"texto": "<campo completo já alterado>", "citacao": "<frase do documento>"}}}}. Sem alterações: {{}}.

CAMPOS ATUAIS DA FICHA:
{campos}

ALTERAÇÃO DO DOCUMENTO:
{alteracao}"""

_N = {**EXTENSO, "uma": "1", "um": "1", "una": "1", "une": "1", "duas": "2", "deux": "2", "trois": "3", "quatre": "4", "once": "11"}
_PER = {"dia": "dia", "día": "dia", "jour": "dia", "diaria": "dia", "diária": "dia", "semana": "semana", "semaine": "semana", "semanal": "semana",
        "mês": "mes", "mes": "mes", "mois": "mes", "mensal": "mes", "ano": "ano", "año": "ano", "an": "ano"}
_NUM = r"(\d+(?:[.,]\d+)?|" + "|".join(sorted(_N, key=len, reverse=True)) + r")"
_VEZES = re.compile(_NUM + r"\s*(?:×|x|(?:(?:única|sola)\s+)?(?:vez|vezes|veces|fois|tomas?|doses?|dosis|prises?)\b)(?:\s+(?:diárias?|diarias?))?"
                    r"\s*(?:/|por|ao|à|al|a\s+la|par|cada)?\s*(dia|día|jour|semana|semaine|mês|mes|mois|ano|año|an)\b", re.I)
_CADA = re.compile(r"(?:cada|a\s+cada|de|toutes\s+les)\s+" + _NUM + r"(?:\s+em\s+\w+)?\s*(h|horas?|heures?|dias?|días?|jours?|semanas?|semaines?|meses|mes|mois)\b", re.I)
_ADV = re.compile(r"\b(semanal|mensal|mensual|semanalmente|mensalmente|semanalmente|hebdomadaire|em\s+dias\s+alternados|en\s+días\s+alternos)\b", re.I)


def frequencias(t: str) -> set[str]:
    """«1×/dia», «uma vez por dia» e «una vez al día» dão «1/dia»; «cada 12 h» dá «12h»."""
    t, out = re.sub(r"\s+", " ", str(t or "")), set()
    val = lambda x: _N.get(x.lower(), x.replace(",", "."))  # noqa: E731
    for m in _VEZES.finditer(t):
        out.add(f"{val(m[1])}/{_PER[m[2].lower()]}")
    for m in _CADA.finditer(t):
        u = m[2].lower()
        out.add(f"cada {val(m[1])} {'h' if u[0] == 'h' else 'dia' if u[0] in 'dj' else 'semana' if u[0] == 's' else 'mes'}")
    for m in _ADV.finditer(t):
        a = m[1].lower()
        out.add("dias alternados" if "altern" in a else "~semana" if a[0] in "sh" else "~mes")
    return out


def _numeros(t: str) -> set[str]:
    return numeros(t) | por_extenso(t) | ({"1"} if re.search(r"\b(?:uma|una|une)\s+(?:\w+\s+)?(?:vez|fois)\b", t, re.I) else set())


def conferir(ficha: dict, campo: str, proposta: dict, antes: dict, agora: dict, permitidos: set[str], fonte: dict) -> list[str]:
    """Motivos de recusa de um campo proposto; lista vazia se passar."""
    if campo not in permitidos:
        return [f"o campo {campo} não corresponde às secções que mudaram"]
    novo, cit, velho = str(proposta.get("texto") or "").strip(), str(proposta.get("citacao") or "").strip(), str(ficha.get(campo) or "")
    if len(novo) < 3 or len(cit) < 15:
        return ["sem texto ou sem citação"]
    if novo == velho.strip():
        return ["igual ao texto atual"]
    e = []
    if _igual(cit).rstrip(".") not in _igual(" ".join(agora.values())):
        e.append("a citação não está no documento novo")
    elif _igual(cit).rstrip(".") in _igual(" ".join(antes.values())):
        e.append("a citação já estava na versão anterior")
    if fora := sorted(_numeros(novo) - _numeros(velho) - _numeros(cit)):
        e.append(f"números que não estão na citação: {', '.join(fora)}")
    if fora := sorted(frequencias(novo) - frequencias(velho) - frequencias(cit)):
        e.append(f"frequências que não estão na citação: {', '.join(fora)}")
    # A mudança tem de ser localizada: um campo reescrito de alto a baixo não se consegue rever pela citação.
    if len(velho) > 200 and len(novo) < 0.6 * len(velho):
        e.append("o campo ficou muito mais curto")
    nome = nome_completo(ficha, fonte)
    ja = set(verificar(ficha, agora, nome)["erros"])
    e += [x for x in verificar({**ficha, campo: novo}, agora, nome)["erros"] if x not in ja and x.startswith(f"{campo}:")]
    return e


MASSA = {"mg", "g", "µg", "mcg", "ui", "mui"}
PERMITE = re.compile(r"não\s+(?:é|são|foi|requer|necessita|precisa)\w*\s*(?:necessári|preciso|ajust|contraindic)|sem\s+(?:necessidade|ajuste|restri)|pode(?:m)?\s+(?:ser\s+)?(?:utiliz|us|administr|tom|aument)|deixou\s+de|exceto|seguro", re.I)
_TOK = re.compile(r"\d+(?:[.,]\d+)*|[^\W\d_]+|[^\w\s]")


def mais_permissiva(campo: str, antes: str, depois: str) -> str:
    """Motivo para a mudança não entrar sozinha; "" se só acrescenta cautela ou baixa uma dose.

    Regra do RG (31-12-2026): aplicar o melhor para o doente e, na dúvida, ficar na opção mais segura."""
    a, b = _TOK.findall(antes.lower()), _TOK.findall(depois.lower())
    val = lambda x: float(_norm(x))  # noqa: E731
    e_num = lambda x: re.fullmatch(r"\d+(?:[.,]\d+)?", x) is not None  # noqa: E731
    tecto: dict[str, float] = {}
    for x, u in zip(a, a[1:]):
        if e_num(x) and u in MASSA:
            tecto[u] = max(tecto.get(u, 0), val(x))
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "equal":
            continue
        baixa = (op == "replace" and i2 - i1 == j2 - j1 == 1 and campo in ("pos", "ir", "ih", "ped") and e_num(a[i1]) and e_num(b[j1])
                 and a[i2:i2 + 1] == b[j2:j2 + 1] and a[i2:i2 + 1] and a[i2] in MASSA and val(b[j1]) < val(a[i1]))
        if op != "insert" and not baixa and any(re.search(r"\w", x) for x in a[i1:i2]):
            return f"retira ou troca texto da ficha («{' '.join(a[i1:i2])[:80]}»)"
        if not baixa:
            for j in range(j1, j2):
                if e_num(b[j]) and b[j + 1:j + 2] and b[j + 1] in MASSA and tecto and val(b[j]) > tecto.get(b[j + 1], 0):
                    return f"acrescenta uma dose mais alta do que as da ficha ({b[j]} {b[j + 1]})"
            novo = " ".join(b[max(0, j1 - 3):j2 + 3])
            if m := PERMITE.search(novo):
                return f"torna a ficha mais permissiva («{m.group(0)}»)"
    if frequencias(antes) - frequencias(depois):
        return "muda a frequência das tomas"
    return ""


CONFIRMAR = """És um farmacêutico a verificar uma alteração feita por outra pessoa numa ficha de {nome}.
FRASE DO DOCUMENTO OFICIAL: «{citacao}»
TEXTO DO DOCUMENTO QUE SAIU: {saiu}
TEXTO DO DOCUMENTO QUE ENTROU: {entrou}
CAMPO «{campo}» ANTES: {antes}
CAMPO «{campo}» DEPOIS: {depois}
Confirma se tudo o que mudou no campo está dito no documento, para o mesmo princípio ativo, a mesma indicação, população, via, dose e frequência,
e se o doente não fica menos protegido. Na dúvida, responde que não.
Responde só com JSON: {{"fiel": true ou false, "motivo": "<uma frase>"}}."""


def decidir(ficha: dict, nome: str, difs: list[dict], agora: dict, campos: dict, modelos) -> tuple[dict, dict, dict]:
    """Separa os campos aceites na conferência: (entram sozinhos, esperam pelo RG, {campo: motivo da espera})."""
    auto, manual, motivos = {}, {}, {}
    for c, x in campos.items():
        m = mais_permissiva(c, x["antes"], x["depois"])
        if not m:
            meus = [d for d in difs if c in CAMPOS.get(d["seccao"], ())]
            r, _ = modelos.pedir(CONFIRMAR.format(nome=ficha.get("dci") or nome, campo=c, citacao=x["citacao"], antes=x["antes"], depois=x["depois"],
                                                  saiu=" ".join(" ".join(d["saiu"]) for d in meus)[:8000] or "(nada)", entrou=" ".join(" ".join(d["entrou"]) for d in meus)[:8000] or "(nada)"))
            if not (isinstance(r, dict) and r.get("fiel") is True):
                m = "a segunda leitura não a confirmou" + (f" ({str(r.get('motivo'))[:200]})" if isinstance(r, dict) and r.get("motivo") else "")
        if m:
            manual[c], motivos[c] = x, m
        else:
            auto[c] = x
    if auto and "traducao-automatica" in (ficha.get("tags") or "") and not ficha.get("validada"):
        # O check obrigatório confere a ficha inteira com o documento novo: uma que falhe parava o PR de todas.
        e = verificar({**ficha, **{c: x["depois"] for c, x in auto.items()}}, agora, nome_completo(ficha, {"nome": nome}))["erros"]
        if e:
            for c in auto:
                motivos[c] = f"a ficha tem outros pontos que não batem com o documento novo ({e[0][:200]})"
            manual, auto = {**manual, **auto}, {}
    return auto, manual, motivos


def propor(ficha: dict, nome: str, origem: str, difs: list[dict], antes: dict, agora: dict, modelos) -> dict:
    """{"campos": {campo: {antes, depois, citacao}}, "recusados": {campo: [motivos]}, "modelo": nome}"""
    difs = [d for d in difs if d["seccao"] in CAMPOS and not d["disposicao"]]
    permitidos = {c for d in difs for c in CAMPOS[d["seccao"]] if isinstance(ficha.get(c), str)}
    if not permitidos:
        return {"campos": {}, "recusados": {}, "modelo": ""}
    alteracao = "\n\n".join(f"Secção {d['seccao']}\nSAIU: {' '.join(d['saiu'])[:12000] or '(nada)'}\nENTROU: {' '.join(d['entrou'])[:12000] or '(nada)'}" for d in difs)
    r, modelo = modelos.pedir(PROMPT.format(lingua=LINGUA.get(origem, "português"), nome=ficha.get("dci") or nome, alteracao=alteracao,
                                            campos=json.dumps({c: ficha[c] for c in sorted(permitidos)}, ensure_ascii=False, indent=1)))
    ok, nao = {}, {}
    for c, p in (r if isinstance(r, dict) else {}).items():
        if not isinstance(p, dict):
            continue
        p["texto"] = normalizar(str(p.get("texto") or "").strip())
        if p["texto"] == str(ficha.get(c) or "").strip():
            continue
        if m := conferir(ficha, c, p, antes, agora, permitidos, {"nome": nome}):
            nao[c] = m
        else:
            ok[c] = {"antes": ficha[c], "depois": p["texto"], "citacao": p["citacao"].strip()}
    return {"campos": ok, "recusados": nao, "modelo": modelo}
