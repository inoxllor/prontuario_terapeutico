"""Diferenças entre duas versões de um RCM, frase a frase, sem IA (D60)."""
from __future__ import annotations

import difflib
import re

from documentos import RAIZ  # noqa: F401 — acrescenta scripts/ ao caminho
from verificar_posologia import doses, numeros

NOMES = {"4.1": "Indicações", "4.2": "Posologia", "4.3": "Contraindicações", "4.4": "Advertências e precauções", "4.5": "Interações",
         "4.6": "Gravidez e aleitamento", "4.7": "Condução", "4.8": "Efeitos adversos", "4.9": "Sobredosagem"}


def frases(t: str) -> list[str]:
    """As quebras de linha do PDF não contam: só o fim de frase e os pontos de uma lista separam."""
    t = re.sub(r"\n\s*(?=[-•–·▪]\s)", "\x00", str(t or ""))
    t = re.sub(r"\s+", " ", t)
    return [f.strip() for f in re.split(r"\x00|(?<=[.;:!?])\s+(?=[A-ZÀ-Ý«“\"<≥≤•-])", t) if f.strip()]


def _igual(f: str) -> str:
    """Só ignora espaços, maiúsculas e o tipo de traço. Vírgulas, sinais e números contam: 2,5 mg não é 25 mg."""
    f = re.sub(r"[\ue000-\uf8ff•▪]", "", f)
    f = re.sub(r"^\s*(?:[-–·]\s+)+", "", f)
    f = re.sub(r"\s+", "", re.sub(r"[‐‑‒–—−]", "-", f)).lower()
    return re.sub(r"(?<=[^\W\d_])-(?=[^\W\d_])", "", f)  # palavra partida no fim da linha do PDF


def _palavras(fs: list[str]) -> list[str]:
    return sorted(re.findall(r"[^\s•]+", re.sub(r"[‐‑‒–—−]", "-", " ".join(fs)).lower()))


def diferencas(antes: dict, agora: dict) -> list[dict]:
    """[{seccao, saiu, entrou, disposicao, numeros_saiu, numeros_entrou}] das secções que mudaram.

    `disposicao`: as mesmas palavras por outra ordem. Quase sempre é o pdftotext a ler a tabela de outra
    maneira, mas também pode ser uma troca de doses entre linhas: assinala-se à parte, não se esconde."""
    out = []
    for s in sorted(set(antes) | set(agora)):
        a, b = frases(antes.get(s, "")), frases(agora.get(s, ""))
        ka, kb = [_igual(x) for x in a], [_igual(x) for x in b]
        if "".join(ka) == "".join(kb):
            continue
        saiu, entrou = [], []
        for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, ka, kb, autojunk=False).get_opcodes():
            if op == "equal" or "".join(ka[i1:i2]) == "".join(kb[j1:j2]):
                continue
            saiu += a[i1:i2]
            entrou += b[j1:j2]
        # Uma frase que só mudou de sítio não é uma alteração; mudar de população dentro da 4.2 pode ser, e fica.
        if s != "4.2":
            ks, ke = {_igual(x) for x in saiu}, {_igual(x) for x in entrou}
            saiu, entrou = [x for x in saiu if _igual(x) not in ke], [x for x in entrou if _igual(x) not in ks]
        if saiu or entrou:
            na, nb = numeros(" ".join(saiu)), numeros(" ".join(entrou))
            out.append({"seccao": s, "saiu": saiu, "entrou": entrou, "disposicao": _palavras(saiu) == _palavras(entrou), "numeros_saiu": sorted(na - nb), "numeros_entrou": sorted(nb - na)})
    return out


def prioridade(difs: list[dict]) -> int:
    """4: só a disposição; 1: números da posologia ou contraindicações; 2: resto do que muda a prescrição; 3: outras secções."""
    por = {d["seccao"]: d for d in difs if not d["disposicao"]}
    if not por:
        return 4
    p = por.get("4.2")
    if "4.3" in por or (p and (p["numeros_saiu"] or p["numeros_entrou"])):
        return 1
    return 2 if set(por) & {"4.1", "4.2", "4.4", "4.5", "4.6"} else 3


def doses_desatualizadas(ficha: dict, antes: dict, agora: dict) -> list[str]:
    """Doses que a ficha dá, que estavam no RCM anterior e já não estão no atual."""
    velhas, novas = doses(antes.get("4.2", "")), numeros(" ".join(agora.values()))
    na_ficha = doses(" ".join(str(ficha.get(c) or "") for c in ("pos", "ir", "ih", "ped")))
    return [t for n, t in na_ficha.items() if n in velhas and n not in novas]
