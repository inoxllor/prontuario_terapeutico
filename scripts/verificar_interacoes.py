#!/usr/bin/env python3
"""Conferência, sem IA, das interações propostas pelo Gemini (D55). Na dúvida, a interação é recusada.

Cada proposta traz uma citação literal da secção 4.5. Só passa se:
1. a citação existir mesmo na secção 4.5 guardada;
2. o alvo for citado por si, e não apenas dentro de uma associação («lopinavir / ritonavir» não é «ritonavir»);
3. o sentido do efeito (↑ ou ↓) estiver escrito na citação, na oração do fármaco afetado. Uma frase sobre o que
   acontece quando se interrompe o outro fármaco não conta («os níveis podem aumentar com a interrupção do hipericão»).
   Sem essa prova, fica só «Associação contraindicada/não recomendada», se a mesma frase o disser do alvo;
4. a gravidade 3 tiver na citação uma contraindicação ou uma recomendação de não usar. Ao contrário, se a citação
   contraindica, a gravidade sobe para 3 (regra do RG: na dúvida, proteger o doente).
"""
from __future__ import annotations

import re
import unicodedata

SOBE = re.compile(r"\b(aument|increment|elev(?!en )|maior|mayor|superior|potenci|prolong)\w*|↑")
DESCE = re.compile(r"\b(diminu|disminu|reduz|reduc|reduj|desc[ei]|baix|baj|menor|inferior|perd)\w*|↓")
PARAGEM = re.compile(r"\b(interru|suspen|descontinu|retirad|paragem|cessa|apos parar|deixar de)\w*")
NAO_USAR = re.compile(r"\bcontra-?indicad|\bevit|\bdesaconsej|\bnunca\b"
                      r"|\b(no|nao)\s+(se\s+|es\s+|esta\s+|e\s+|estao\s+|estan\s+|sao\s+|son\s+)?"
                      r"(deb|dev|recom|utiliz|administr|usar|aconsej|aconselh)")
NEGA_CI = re.compile(r"\b(no|nao)\s+(esta|estan|estao|e|es)\s+contra-?indicad")
ESPANHOL = re.compile(r"\b(debido|dosis|concentraci[oó]n|combinaci[oó]n|es necesario|se debe|riesgo|niveles|recomienda|usar con precauci[oó]n)\b", re.I)
# palavras que designam o fármaco ou a classe em geral, ou não são um fármaco («risco de toxicidade»)
GENERICO = re.compile(r"farmac|medicam|substan|ambos|outro|princip|derivad|ergot|toxic|hipot|hemorr|reac|deplec|depres|pressa|bloque"
                      r"|anti|inib|benzodiaz|estatin|fluoropir|glicos|digit|metabol|plasm|seric|renal|hepat|nefro|sedac|arrit|prolong|alter|efeito"
                      r"|contrac|estrog|miopat|rabdo|convuls|hiper|hipo|acido|lesao|resist|mielo|sangr|absor|elimin|depur")
SETA_PERDIDA = re.compile(r"\?\s*\d")  # a extração do PDF troca as setas por «?»: o sentido não se consegue conferir
CLASSES = {  # como as classes do verificador aparecem escritas em PT e ES (texto já sem acentos)
    "aine": r"\baines?\b|anti-?inflamatori", "ieca": r"\bi?ecas?\b|inibidores da enzima|inhibidores de la enzima",
    "ara": r"\bara ?(ii|2)?\b|antagonistas? d[aeo]\w*( la)? (recetores|receptores)",
    "qt": r"\bqt", "imao": r"\bimaos?\b|monoamin", "nefrotoxico": r"nefrotoxi", "sedativo": r"sedati|sedante|depres\w+ do (snc|sistema)|depres\w+ del (snc|sistema)",
    "contracetivo-hormonal": r"contrace|anticonce", "varfarina": r"[vw]arfarina|cumarin|anticoagulante",
    "cyp3a4-forte": r"inh?ibidor\w* \w*\s*(potente|forte)?[^.]{0,40}(cyp ?3a4|3a4)", "indutor-forte": r"indut|induct",
    "betabloqueante": r"beta-?bloque|bloqueador\w* (beta|β)", "serotoninergico": r"serotonin", "vacina-viva": r"vacina|vacuna",
    "antidiabetico-hipo": r"antidiab|hipoglicemi|hipoglucemi|sulfonilur|insulina", "inibidor-pgp": r"glicoprote|glucoprote|p-?gp",
    "inibidor-cyp2d6": r"2d6", "k-poupador": r"poupador|ahorrador|potassi|potasi", "aminoglicosideo": r"aminogl[iu]c",
}


def simples(s: str) -> str:
    s = unicodedata.normalize("NFKD", str(s or "").replace("ß", "β")).lower()
    return re.sub(r"\s+", " ", "".join(c for c in s if not unicodedata.combining(c))).strip()


def _compacto(s: str) -> str:
    """Só letras e algarismos: a extração do PDF parte palavras e linhas."""
    return re.sub(r"[\W_]+", "", simples(s))


def _raiz(palavra: str) -> str:
    """Raiz comum às grafias portuguesa e espanhola (fenitoína/fenitoína, hipericão/hipérico, quinidina)."""
    p = simples(palavra)
    for a, b in (("ph", "f"), ("th", "t"), ("h", ""), ("y", "i"), ("qu", "k"), ("c", "k"), ("z", "s"), ("x", "s"), ("w", "v")):
        p = p.replace(a, b)
    return re.sub(r"(.)\1", r"\1", p)


def _posicoes(alvo: str, texto: str) -> list[tuple[int, int]]:
    """Onde o alvo é citado em `texto` (já passado por `simples`)."""
    a = simples(alvo)
    if a in CLASSES:
        return [m.span() for m in re.finditer(CLASSES[a], texto)]
    partes = [p for p in re.split(r"[\s-]+", a) if len(p) > 3 and p not in ("acido", "sodio", "forte")] or [a]
    raiz = _raiz(partes[0])[:7]
    corte = max(4, len(raiz) - 1)
    return [m.span() for m in re.finditer(r"[a-zβ]{3,}", texto) if _raiz(m[0]).startswith(raiz[:corte])]


def _so_em_associacao(pos: list[tuple[int, int]], texto: str) -> bool:
    def junto(i: int, f: int) -> bool:
        return bool(re.search(r"[a-z]\s*(\([^)]*\)\s*)?[/+]\s*$", texto[:i]) or re.match(r"\s*[/+]\s*[a-z]", texto[f:]))
    return bool(pos) and all(junto(i, f) for i, f in pos)


def sentido(efeito: str) -> tuple[str, str] | None:
    """(«↑» ou «↓», fármaco afetado ou «») do primeiro efeito descrito."""
    e = simples(efeito)
    m = re.search(r"[↑↓]", e)
    if not m:
        return None
    alvo = re.match(r"\s*(?:da |das |do |dos |de )?(?:concentracao|concentracoes|niveis|exposicao|efeito|efeitos)?"
                    r"(?: plasmatic\w+)?\s*(?:da |das |do |dos |de |a |ao )\s*([a-z]{5,})", e[m.end():])
    return m[0], alvo[1] if alvo else ""


def conferir(item: list, texto45: str, dci: str) -> tuple[list | None, str]:
    """([alvo, efeito, gravidade], "") se passa; (None, motivo) se é recusada."""
    if not (isinstance(item, list) and len(item) == 4 and all(isinstance(item[i], str) for i in (0, 1, 3)) and item[2] in (1, 2, 3)):
        return None, "resposta sem citação ou mal formada"
    alvos, efeito, grav, citacao = item
    if ESPANHOL.search(efeito):
        return None, "efeito por traduzir"
    if len(_compacto(citacao)) < 20:
        return None, "citação demasiado curta"
    if _compacto(citacao) not in _compacto(texto45):
        return None, "a citação não está na secção 4.5"
    c = simples(citacao)
    if SETA_PERDIDA.search(c):
        return None, "a citação tem setas ilegíveis"
    bons = []
    for a in (x.strip() for x in alvos.split(",")):
        pos = _posicoes(a, c)
        if a and pos and not _so_em_associacao(pos, c):
            bons.append(a)
    if not bons:
        return None, f"o alvo «{alvos}» não é citado por si"
    s = sentido(efeito)
    if s and s[1] and not GENERICO.match(s[1]):
        r = _raiz(s[1])[:6]
        nomes = _raiz(" ".join([*bons, dci]).replace("-", " "))
        if r not in nomes:
            return None, f"o efeito é sobre outro fármaco («{s[1]}»)"
    if s:
        certo, oposto = (SOBE, DESCE) if s[0] == "↑" else (DESCE, SOBE)
        oracoes = [o for o in re.split(r"[.;:](?!\d)|,(?!\d)", c) if o.strip()]
        uteis = [o for o in oracoes if not PARAGEM.search(o)]
        if s[1]:
            uteis = [o for o in uteis if _posicoes(s[1], o)] or uteis
        if not any(certo.search(o) for o in uteis):
            # sem prova do sentido: fica só a proibição, se a frase que a diz citar o alvo por si
            for f in re.split(r"(?<=\.)\s", c) if grav == 3 else []:
                aqui = [a for a in bons if (p := _posicoes(a, f)) and not _so_em_associacao(p, f)]
                if aqui and NAO_USAR.search(f) and not NEGA_CI.search(f):
                    ci = bool(re.search(r"\bcontra-?indicad", f))
                    return [", ".join(dict.fromkeys(aqui)), "Associação contraindicada" if ci else "Associação não recomendada", 3], ""
            return None, f"a citação não diz «{s[0]}»"
        if any(oposto.search(o) and not certo.search(o) for o in uteis):
            return None, "a citação tem efeitos nos dois sentidos"
    proibe = bool(NAO_USAR.search(c)) and not NEGA_CI.search(c)
    if grav == 3 and not proibe:
        return None, "gravidade 3 sem contraindicação nem recomendação de não usar"
    if re.search(r"\bcontra-?indicad", c) and proibe:
        grav = 3
    return [", ".join(dict.fromkeys(bons)), efeito.strip(), grav], ""
