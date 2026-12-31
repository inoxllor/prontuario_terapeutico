#!/usr/bin/env python3
"""Confere uma ficha resumida por IA com o texto da fonte guardada (secções 4.x). Não usa IA.

Não prova que a ficha está certa: apanha os erros que se repetiram nos resumos do Gemini
(dose que não está na fonte, «sem recomendações» quando a fonte as tem, doses que ficaram de
fora, texto por traduzir, fonte vazia). A validação continua a ser do RG.

`verificar(campos, secoes)` devolve {"erros": [...], "omitidas": [...]}:
- erros: a ficha não pode ser aceite como está;
- omitidas: doses da secção 4.2 que não aparecem em pos/ir/ih/ped. Podem ser omissões legítimas
  de um resumo; quem chama decide (o tradutor pede correção e depois põe-nas em nota na ficha).

Auditoria das fichas já publicadas:
  python3 scripts/verificar_posologia.py [--json saida.json] [--ids a,b]
Gate dos PRs (D41), sai com erro se um resumo automático novo ou alterado falhar:
  python3 scripts/verificar_posologia.py --desde HEAD^1
"""
from __future__ import annotations

import argparse
import gzip
import json
import re
import subprocess
from pathlib import Path

from marcas import encontrar

RAIZ = Path(__file__).resolve().parent.parent
DOSE = ("pos", "ir", "ih", "ped")

# «Sem recomendações», «A FT não indica»: a ficha diz que a fonte nada refere.
OMISSO = re.compile(r"^\W*(sem recomenda[çc][õo]es|(a|o)\s+(ft|rcm|fonte|monografia)\s+n[ãa]o\s+(indica|refere|menciona)|n[ãa]o\s+(indicad|referid|especificad|dispon[íi]ve))", re.I)
VAZIO = re.compile(r"^\W*((a|o)\s+(ft|rcm|fonte|monografia)\s+n[ãa]o\s+(indica|refere|menciona)|sem\s+(dados|informa[çc][ãa]o))[^.]*\.?\s*$", re.I)
# A fonte trata o assunto (pt, es, fr, cs, en). Exige o órgão junto de «insuficiência/compromisso/…»
# para não confundir «children» com Child-Pugh nem «hepatite» com insuficiência hepática.
FALTA = r"(insufici[eê]nci\w*|compromisso|disfun[çc][ãa]o|disfunci[óo]n|afe[çc][ãa]o|alteraci[óo]n\w*|deterioro|insuffisance|fun[çc][ãa]o|funci[óo]n|impairment|impaired)"
RENAL = re.compile(FALTA + r"\s+(\w+\s+){0,3}(renal|r[ée]nale|renais|renales)|renal\s+(impairment|insufficiency)|(depura[çc][ãa]o|clearance|aclaramiento|clairance|clearence)\s+(\w+\s+){0,2}(creatinina|cr[ée]atinine|kreatininu)|\bClCr\b|hemodi[áa]lis|funkc[eí]\s+ledvin", re.I)
HEPAT = re.compile(FALTA + r"\s+(\w+\s+){0,3}(hep[áa]tic|h[ée]patique)|hepatic\s+(impairment|insufficiency)|Child[\s-]*Pugh|funkc[eí]\s+jater", re.I)
# Na 4.3 basta a doença do órgão («hepatite aguda», «doença hepática»): é contraindicação, não ajuste.
CI_ORGAO = {
    "ir": RENAL,
    "ih": re.compile(HEPAT.pattern + r"|(doen[çc]a|enfermedad|patologia|perturba[çc][ãa]o|maladie|les[ãa]o)\s+(\w+\s+){0,2}(hep[áa]tic|h[ée]patique)|\bhepatite\s+(aguda|cr[óo]nica|ativa)|\bhepatitis\s+(aguda|cr[óo]nica|activa)|hepatopat|cirrose|cirrosis", re.I),
}
# D42: «insuficiência renal» numa contraindicação de uso conjunto («colchicina em doentes com…») não é do próprio fármaco.
CONJUNTO = re.compile(r"colchicin|al[ie]s[qk]u?iren|concomitante|conjunta|co-?administ|associad[oa]\s+(a|com)\b", re.I)
DIZ_CI = re.compile(r"contraindic|contra-indic|n[ãa]o\s+(deve\w*\s+(ser\s+)?)?(administrad|administrar|utilizar|utilizad|usar|usad|tomar)", re.I)
AMBIGUO = re.compile(r"n[ãa]o recomendad[oa]\s*/\s*contraindicad", re.I)
# Modelo de formato do pedido copiado para a ficha (fluvastatina, PR 162).
MODELO = re.compile(r"\bClCr\s+a\s*[–-]\s*b\b|<\s*c\s*:|<idade>|Indicação: dose, via|(?:Início|Máx\.|Duração|Ajuste(?: da dose)?):\s*(?:…|\.\.\.|A fonte não)|:\s*ajuste\s*(;|\.?\s*$)", re.I)
# D42: a marca só serve para dúvidas da própria fonte; o tradutor chegou a pô-la em contraindicações claras.
PRECAUCAO = re.compile(r"\(por precaução, dúvida na fonte:[^)]*\)", re.I)
MARCA_ANTIGA = re.compile(r"\(por precaução:", re.I)
CLCR_SEM_NUMERO = re.compile(r"\bClCr\s+(grave|ligeir|moderad|agud|cr[óo]nic)", re.I)
# Cirílico, hebraico, árabe, indianos, chinês, japonês e coreano; o grego (α, β, µ) é legítimo.
OUTRO_ALFABETO = re.compile(r"[\u0400-\u052f\u0590-\u0dff\u0e00-\u0eff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]")
REMISSAO = re.compile(r"\b(ver|consultar)\s+(a\s+|as\s+)?(posologia|doses?|tabelas?)\b[^.;]{0,60}\b(na|no|da|do)\s+(FT|RCM|fonte)\b", re.I)
DIALISE = re.compile(r"di[áa]l[iy]s|dial[ií]tic|dializad|dialyz", re.I)
# Falsos amigos que os modelos deixam ao traduzir do espanhol: troca direta, sem mudar o sentido nem o género gramatical do artigo.
LEXICO = [(re.compile(r"\b" + a + r"(?!\w)"), b) for a, b in (
    (r"infarto", "enfarte"), (r"Infarto", "Enfarte"), (r"infartos", "enfartes"), (r"enfarte de miocárdio", "enfarte do miocárdio"),
    (r"trombosis", "trombose"), (r"Trombosis", "Trombose"), (r"hidrocloruro", "cloridrato"), (r"hidrocloridrato", "cloridrato"),
    (r"inhibidor", "inibidor"), (r"inhibidores", "inibidores"), (r"anticoncecional", "contracetivo"), (r"anticoncecionais", "contracetivos"),
    (r"anticonceivo", "contracetivo"), (r"anticonceivos", "contracetivos"),
    (r"envase prévio", "envase anterior"), (r"envase sucessivo", "envase seguinte"),
    (r"do envase", "da embalagem"), (r"no envase", "na embalagem"), (r"um novo envase", "uma nova embalagem"), (r"novo envase", "nova embalagem"),
    (r"o envase", "a embalagem"), (r"ao envase", "à embalagem"), (r"[Cc]ada envase", "cada embalagem"),
    (r"um remendo", "um adesivo"), (r"remendo", "adesivo"), (r"remendos", "adesivos"),
    (r"estacional", "sazonal"), (r"acarbosa", "acarbose"), (r"escasa", "escassa"), (r"falimento renal", "falência renal"),
    (r"um tentempié", "uma refeição ligeira"), (r"comida principal", "refeição principal"),
    (r"de edad", "de idade"), (r"fosa nasal", "fossa nasal"), (r"fosas nasais", "fossas nasais"),
    # «Lactante» em português é a mãe que amamenta; em espanhol é o bebé. Só se troca onde o contexto é o bebé.
    (r"(no|do|o|ao|criança) lactante", r"\1 lactente"), (r"lactantes( e crianças|, crianças| ?\(\d| de \d)", r"lactentes\1"), (r"Lactantes( de \d| ?\(\d)", r"Lactentes\1"),
    (r"((?:neonatos|crianças|[Rr]ecém-nascidos?) (?:e|ou)) lactante(s?)", r"\1 lactente\2"),
    (r"([Cc])âncer de mama", r"\1ancro da mama"), (r"([Cc])âncer", r"\1ancro"), (r"em (?:dichos|esses)", "nesses"), (r"dichos", "esses"), (r"por tanto", "portanto"), (r"não se foi estudado", "não foi estudado"),
    (r"(?:recambio plasmático|plasmaférese) terapêutico", "plasmaférese terapêutica"), (r"recambio plasmático", "plasmaférese"), (r"sostenida", "prolongada"), (r"um vial", "um frasco"), (r"([Vv])iales", "frascos"),
    (r"asma bronquial", "asma brônquica"), (r"[Aa]lívio local temporal", "Alívio local temporário"), (r"duas tomadas", "duas tomas"),
    (r"maduração folicular", "maturação folicular"), (r"no margem", "na margem"), (r"depois de lograr", "depois de conseguir"),
    (r"o síndrome", "a síndrome"),
    (r"aminotransferasa", "aminotransferase"), (r"cancro de mama", "cancro da mama"), (r"falha renal aguda", "insuficiência renal aguda"),
)]


def normalizar(t: str) -> str:
    """Troca palavras isoladas do léxico; nunca toca em números nem em unidades."""
    for er, por in LEXICO:
        t = er.sub(por, t)
    return t


ESTRANGEIRO = re.compile(
    r"\b(tratamiento|niños|infecci[óo]n|enfermedad\w*|dosis|pacientes\s+con|comprimidos\s+recubiertos|traitement|enfants|dospěl\w+"
    # Restos de espanhol e de francês dentro de frases já traduzidas (PR de 27-12): terminações e palavras que o português não tem.
    r"|\w+(?:ión|ciones|miento|mientos)|mareos?|margen|embarazos?|\w*ñ\w*|días?|sangre|vejiga|riesgos?|dolor|mujer(?:es)?|(?:in|poco\s+)?frecuentes?|trastornos?|sequedad|diarrea|cefaleas?"
    r"|(?<!-)(?:el|los|del)|(?-i:y)|con|\w+ées?|fréquent\w*|chez|avec|céphal\w+|jours?|prises|brûs|molestias)\b(?!-)", re.I)

# dose = número (ou intervalo) seguido de unidade de quantidade de fármaco
NUM = r"\d+(?:[.,\s\u00a0\u202f]\d{3})*(?:[.,]\d+)?"
DOSES = re.compile(rf"({NUM})(?:\s*(?:[-–—]|a|to|à|e|y)\s*({NUM}))?\s*(mg|g|mcg|µg|μg|ug|microgramas?|microgramos?|UI|U\.\s?I\.?|M\.\s?U\.\s?I\.?|MUI)(?![A-Za-zÀ-ÿ]|\s?/\s?d?[lL]\b)")


def _norm(x: str) -> str:
    x = re.sub(r"[\s\u00a0\u202f]", "", x)
    if re.fullmatch(r"\d{1,3}(?:[.,]\d{3})+", x):  # separador de milhares: 1.000 = 1000
        # «0.018» e «0,125» são decimais, não milhares
        if not x.startswith("0"):
            return re.sub(r"[.,]", "", x)
    x = x.replace(",", ".")
    if x.count(".") > 1:
        cab, dec = x.rsplit(".", 1)
        x = cab.replace(".", "") + "." + dec
    if "." in x:
        x = x.rstrip("0").rstrip(".")
    return x


def numeros(s: str) -> set[str]:
    """Todos os números; «65 800» conta como 65, 800 e 65800 (nas tabelas são colunas, noutros textos milhares)."""
    s = str(s)
    junto = re.sub(r"(?<=\d)[ \u00a0\u202f](?=\d{3}(?!\d))", "", s)
    return {_norm(x) for t in (s, junto) for x in re.findall(r"\d+(?:[.,]\d+)*", t)}


# «Seis semanas» na fonte e «6 semanas» na ficha é fiel (rabeprazol, 28-12). O «um» fica de fora por ser também artigo.
EXTENSO = {n: str(i) for i, ns in enumerate((
    "dos dois duas deux", "tres três trois", "cuatro quatro quatre", "cinco cinq", "seis six", "siete sete sept", "ocho oito huit",
    "nueve nove neuf", "diez dez dix", "once onze", "doce doze douze"), 2) for n in ns.split()}


def por_extenso(s: str) -> set[str]:
    # «dos» só é número em espanhol: exige-se que venha antes de um substantivo contável.
    return {EXTENSO[m[1].lower()] for m in re.finditer(
        r"\b(" + "|".join(EXTENSO) + r")\b(?=\s+(?:(?:o|a|ou|à|y|e|et)\s+\w+\s+)?(?:d[ií]as?|jours?|semanas?|semaines?|mes(?:es)?|mois|a[ñn]os?|anos?|ans?|horas?|heures?"
        r"|veces|vezes|fois|tomas?|dosis|doses?|prises?|comprimid\w+|comprimés?|gotas?|gouttes?|c[aá]psulas?|aplica\w+|minutos?|minutes?)\b)", s, re.I)} | {
        EXTENSO[m[1].lower()] for m in re.finditer(r"\b(?:a|o|ou|à|y|e|et)\s+(" + "|".join(EXTENSO) + r")\s+(?:d[ií]as?|jours?|semanas?|semaines?|mes(?:es)?|mois|horas?|heures?)\b", s, re.I)}


def _limpar(s: str) -> str:
    s = re.sub(r"APROVADO EM\s+[\d-]+\s+INFARMED", " ", str(s or ""))
    s = re.sub(r"\((?:ver|véase|voir|see)[^)]*\)", " ", s, flags=re.I)
    return re.sub(r"\s+", " ", s)


def doses(s: str) -> dict[str, str]:
    """{número normalizado: texto como está na fonte} das quantidades de fármaco."""
    out: dict[str, str] = {}
    for m in DOSES.finditer(_limpar(s)):
        for n in (m.group(1), m.group(2)):
            if not n:
                continue
            partes = n.split()
            # «65 800 mg» numa tabela é «65 | 800 mg»; «240 000 UI» é um só número
            if len(partes) == 2 and partes[1] != "000":
                n = partes[1]
            if _norm(n).strip("0."):
                out.setdefault(_norm(n), f"{n.strip()} {m.group(3)}")
    return out


def tem_fonte(secoes: dict) -> bool:
    """Sem 4.1 e 4.2 não há o que resumir. A 4.1 pode ser só «Anticoncepción oral»."""
    return len((secoes.get("4.1") or "").strip()) >= 8 and len((secoes.get("4.2") or "").strip()) >= 20


TABELA = re.compile(r"tabla siguiente|siguiente tabla|tabla \d|tabela seguinte|seguinte tabela|tabela \d|tabela abaixo|quadro seguinte|tableau (?:ci-dessous|suivant)", re.I)


def tabela_perdida(s42: str) -> bool:
    """A 4.2 remete para uma tabela que não ficou no texto (na fonte é uma imagem, como no entecavir)."""
    s = _limpar(s42)
    refs = list(TABELA.finditer(s))
    return bool(refs) and any(len(re.findall(r"\d", s[m.end():m.end() + 500])) < 8 for m in refs) and "[Tabela transcrita" not in s


def contraindica_orgao(campo: str, s43: str) -> str:
    """Excerto da 4.3 que contraindica o próprio fármaco na insuficiência renal (ir) ou hepática (ih); "" se não houver."""
    for m in CI_ORGAO[campo].finditer(s43):
        if not CONJUNTO.search(s43[max(0, m.start() - 120):m.start()]):
            return s43[max(0, m.start() - 60):m.start() + 160].strip()
    return ""


# Posologia sempre em massa (regra do RG de 29-12-2026, D48): «1 comprimido» sozinho não chega quando o nome da fonte dá a dosagem.
UNIDADES = re.compile(r"\b(?:\d+(?:[.,]\d+)?|½|mei[oa]|uma?|dois|duas|três|quatro)\s+(?:comprimidos?|cápsulas?|pastilhas?|saquetas?|supositórios?|óvulos?|drageias?|ampolas?)\b", re.I)
MASSA = re.compile(r"\d\s*(?:mg|g|µg|mcg|microgramas?|UI|U|MUI|mmol|mEq|kcal|UFC|%)(?![A-Za-zÀ-ÿ])", re.I)


def multiplos(nome: str, fonte: set[str]) -> set[str]:
    """Doses obtidas de «N unidades × dosagem do nome»: 2 comprimidos de 37,5 mg = 75 mg. N tem de estar na fonte."""
    dosagens = [float(_norm(m[1])) for m in re.finditer(rf"({NUM})(?=\s*(?:mg|g|mcg|µg|microgram[ao]s?|UI)?\s*(?:[/+]\s*{NUM}\s*)*(?:mg|g|mcg|µg|microgram[ao]s?|UI)\b)", nome)]
    ns = {0.5, 1.0} | {float(n) for n in fonte if re.fullmatch(r"\d{1,2}(?:\.5)?", n)}
    return {_norm(f"{round(n * d, 4):g}") for n in ns for d in dosagens}


CONTA = re.compile(UNIDADES.pattern + r"|\bml\b|\bcolher|\bpulveriza|\ban[eé]l\b|\binala[çc]|\bnebuliza", re.I)
SEM_DOSE = re.compile(r"\s*(?:Instruções|(?:Dose|Comprimido|Cápsula)s? (?:ativo )?esquecid[oa]|Modo de|Administração|Para substituir|Mudança)", re.I)


def _composicao(raiz: Path = RAIZ) -> dict:
    """Dosagem por unidade tirada da secção 2 da fonte, para as fichas cujo nome não a dá por completo."""
    p = raiz / "docs" / "cobertura" / "composicao-por-unidade.json"
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else {}


# «800 mg (4 comprimidos) PO 2×/dia (2 de manhã, 2 à noite)»: lê-se 800 mg por toma, mas é a dose do dia inteiro.
TOTAL_REPARTIDO = re.compile(r"\((\d+)\s+(?:comprimido|cápsula|saqueta)s?[^)]*\)[^.\n(]{0,40}?\b([2-4])×/dia[^.\n(]{0,20}\(([^)]*)\)")


def dose_diaria_por_toma(t: str) -> str:
    """Excerto em que a soma das tomas é igual à dose dada como «N×/dia» (o doente tomaria o dobro ou mais)."""
    for m in TOTAL_REPARTIDO.finditer(t):
        tomas = [int(x) for x in re.findall(r"(\d+)\s*(?:comprimidos?\s*|cápsulas?\s*|saquetas?\s*)?(?:de manhã|ao almoço|à tarde|ao jantar|à noite|ao deitar)", m.group(3))]
        if len(tomas) > 1 and sum(tomas) == int(m.group(1)):
            return m.group(0)
    return ""


def nome_completo(ficha: dict, fonte: dict) -> str:
    """Nome da fonte com a dosagem. Os RCM da EMA só trazem a marca («Pravafenix»): juntam-se a DCI e as apresentações da ficha."""
    nome = fonte.get("nome") or ficha.get("dci") or ""
    apres = re.sub(r"\[[^\]]*\]|\(confirmar[^)]*\)", "", ficha.get("apres") or "").strip()
    if MASSA.search(nome) or not MASSA.search(apres):
        return nome
    return f"{nome} ({ficha.get('dci', '')}; apresentações: {apres})"


def _gramas(t: str) -> str:
    """Junta o equivalente em mg às doses em gramas da composição («0,500 g» também é 500 mg)."""
    return t + " " + " ".join(f"{float(_norm(m[1])) * 1000:g} mg" for m in re.finditer(rf"({NUM})\s*g\b", t))


def verificar(campos: dict, secoes: dict, nome: str = "") -> dict:
    erros: list[str] = []
    s42 = _limpar(secoes.get("4.2"))
    if not tem_fonte(secoes):
        erros.append("fonte sem texto nas secções 4.1 ou 4.2")
        return {"erros": erros, "omitidas": []}
    for c in ("ind", "pos"):
        if not str(campos.get(c) or "").strip() or VAZIO.search(str(campos.get(c))):
            erros.append(f"{c}: vazio ou «não indica», mas a fonte tem a secção")
    tudo = numeros(" ".join(_limpar(v) for v in secoes.values())) | por_extenso(" ".join(str(v or "") for v in secoes.values()))
    if re.search(r"\b(?:una|uma|une)\s+(?:sola\s+|única\s+)?(?:vez|fois|aplica\w+)", " ".join(str(v or "") for v in secoes.values()), re.I):
        tudo.add("1")  # «uma vez por dia» na fonte, «1×/dia» na ficha
    tudo |= numeros(nome)  # a dosagem do próprio medicamento («creme de 50 mg/g») é da fonte
    if CONTA.search(" ".join(str(campos.get(c) or "") for c in DOSE)):
        tudo |= multiplos(nome, tudo)
    for c in ("pos", "ped"):
        if x := dose_diaria_por_toma(str(campos.get(c) or "")):
            erros.append(f"{c}: a dose do dia inteiro está escrita como dose por toma (escrever «N mg/dia em 2 tomas (a mg de manhã + b mg à noite)»): «{x[:120]}»")
    if MASSA.search(nome):
        for c in ("pos", "ped"):
            for linha in str(campos.get(c) or "").split("\n"):
                if UNIDADES.search(linha) and not MASSA.search(linha) and not SEM_DOSE.match(linha):
                    erros.append(f"{c}: dose só em unidades, sem a massa (dar a dose em mg e as unidades entre parênteses): «{linha[:120]}»")
    for c in ("ind",) + DOSE:
        fora = sorted(numeros(re.sub(r"\[[^\]]*\]\s*$|\(por precaução, dúvida na fonte:[^)]*\)|\b(secç(ão|ões)|a|na|da|à|pela)\s+4\.[1-9]\b(?!\s*(mg|g|ml|µg|UI))", "", str(campos.get(c) or ""))) - tudo)
        if fora:
            erros.append(f"{c}: números que não estão na fonte: {', '.join(fora)}")
    for c, rx in (("ir", RENAL), ("ih", HEPAT)):
        if OMISSO.search(str(campos.get(c) or "")):
            m = rx.search(s42)
            if m:
                erros.append(f"{c}: diz que a fonte não tem recomendações, mas a 4.2 refere: «{s42[max(0, m.start() - 30):m.start() + 260].strip()}»")
    for c in ("ir", "ih"):
        ex = contraindica_orgao(c, _limpar(secoes.get("4.3")))
        if ex and not DIZ_CI.search(re.sub(r"\([^)]*\)", " ", str(campos.get(c) or ""))):
            erros.append(f"{c}: não diz que é contraindicado, mas a 4.3 contraindica: «{ex}»")
    for c, v in campos.items():
        t = str(v or "") if isinstance(v, str) else ""
        m = OUTRO_ALFABETO.search(t)
        if m:
            erros.append(f"{c}: caracteres de outro alfabeto («{t[max(0, m.start() - 10):m.end() + 10]}»)")
        if MARCA_ANTIGA.search(t) or (PRECAUCAO.search(t) and OMISSO.search(t)):
            erros.append(f"{c}: «por precaução» só se usa, com o formato pedido, quando a própria fonte é ambígua ou se contradiz; se é clara, escrever só o que diz")
    if CLCR_SEM_NUMERO.search(str(campos.get("ir") or "")):
        erros.append("ir: «ClCr» só com valores; para graus escrever «Insuficiência renal ligeira/moderada/grave»")
    for c in DOSE:
        t = str(campos.get(c) or "")
        if AMBIGUO.search(t):
            erros.append(f"{c}: «Não recomendado/Contraindicado» é ambíguo; usar só o termo da fonte")
        if MODELO.search(t):
            erros.append(f"{c}: tem o modelo de formato em vez do conteúdo («{MODELO.search(t).group(0)}»)")
        if REMISSAO.search(t):
            erros.append(f"{c}: remete para a fonte em vez de dar a dose («{REMISSAO.search(t).group(0)}»)")
    for c, m in encontrar(campos, nome).items():
        erros.append(f"{c}: tem a marca comercial em vez do princípio ativo: {', '.join(m)}. Escrever o princípio ativo; se a marca distinguir formas ou doses, escrever a forma e a dosagem")
    if DIALISE.search(s42) and not DIALISE.search(" ".join(str(campos.get(c) or "") for c in DOSE + ("ci",))):
        m = DIALISE.search(s42)
        erros.append(f"ir: a 4.2 refere diálise e a ficha não: «{s42[max(0, m.start() - 120):m.start() + 160].strip()}»")
    for c, v in campos.items():
        m = ESTRANGEIRO.search(str(v or "")) if c in ("ind", "ea", "ci", "prec", "intx", "gr", "al") + DOSE else None
        if m:
            erros.append(f"{c}: texto por traduzir («{m.group(0)}»)")
    na_ficha = numeros(" ".join(str(campos.get(c) or "") for c in DOSE))
    da_fonte = doses(secoes.get("4.2", ""))
    omitidas = [t for n, t in da_fonte.items() if n not in na_ficha]
    if da_fonte and (len(omitidas) == len(da_fonte) or (len(omitidas) >= 4 and len(omitidas) > len(da_fonte) / 2)):
        erros.append(f"pos: faltam {len(omitidas)} das {len(da_fonte)} doses da secção 4.2: {', '.join(omitidas[:12])}")
    return {"erros": erros, "omitidas": omitidas, "tabela_perdida": tabela_perdida(secoes.get("4.2", ""))}


def ler_secoes(raiz: Path = RAIZ) -> dict:
    """Secções por id; o RCM português (Infomed) prevalece (D31), e a versão com que a ficha foi atualizada prevalece sobre todas (D60)."""
    out: dict = {}
    for p in sorted((raiz / "docs" / "revisoes").glob("*/*.json.gz"), key=lambda c: (c.parent.name == "vigilancia", "infomed" in str(c), str(c))):
        with gzip.open(p, "rt", encoding="utf-8") as fh:
            d = json.load(fh)
        if isinstance(d, dict):
            for i, v in d.items():
                if isinstance(v, dict) and isinstance(v.get("secoes"), dict):
                    if i in out and tem_fonte(out[i]["secoes"]) and not tem_fonte(v["secoes"]):
                        continue
                    out[i] = v
    return out


def alteradas(ref: str, raiz: Path = RAIZ) -> set[str]:
    """Resumos automáticos por validar que mudaram desde `ref`. Os textos validados pelo RG não entram."""
    out: set[str] = set()
    for p in sorted((raiz / "edicao").glob("g[0-9][0-9].json")):
        r = subprocess.run(["git", "show", f"{ref}:edicao/{p.name}"], capture_output=True, text=True, cwd=raiz, encoding="utf-8", check=True)
        antes = {f["id"]: f for f in json.loads(r.stdout)}
        out |= {f["id"] for f in json.loads(p.read_text(encoding="utf-8"))
                if "traducao-automatica" in (f.get("tags") or "") and not f.get("validada") and f != antes.get(f["id"])}
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", default="")
    ap.add_argument("--ids", default="")
    ap.add_argument("--desde", default="", help="só os resumos automáticos alterados desde esta revisão git; sai com erro se algum falhar")
    a = ap.parse_args()
    ids = set(filter(None, a.ids.split(",")))
    if a.desde:
        ids = alteradas(a.desde)
        if not ids:
            print("Nenhum resumo automático alterado.")
            return
    sec, res, comp = ler_secoes(), {}, _composicao()
    for p in sorted((RAIZ / "edicao").glob("g[0-9][0-9].json")):
        for f in json.loads(p.read_text(encoding="utf-8")):
            if ids and f["id"] not in ids:
                continue
            if not ids and "traducao-automatica" not in (f.get("tags") or ""):
                continue
            r = verificar(f, sec.get(f["id"], {}).get("secoes", {}), nome_completo(f, sec.get(f["id"], {})) + " " + _gramas(comp.get(f["id"], "")))
            res[f["id"]] = r
            if r["erros"] or r["omitidas"]:
                print(f"{f['id']}: " + " | ".join(r["erros"] + ([f"doses da 4.2 fora da ficha: {', '.join(r['omitidas'])}"] if r["omitidas"] else [])))
    print(json.dumps({"conferidas": len(res), "com_erros": sum(bool(r["erros"]) for r in res.values()),
                      "com_doses_omitidas": sum(bool(r["omitidas"]) for r in res.values())}))
    if a.json:
        Path(a.json).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    if a.desde and any(r["erros"] for r in res.values()):
        raise SystemExit("Há resumos automáticos que falham a conferência com a fonte.")


if __name__ == "__main__":
    main()
