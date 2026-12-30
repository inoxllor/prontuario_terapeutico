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

Variáveis: ver scripts/modelos_ia.py (pelo menos uma chave: GEMINI_API_KEY, OPENROUTER_API_KEY ou GROQ_API_KEY).
"""
from __future__ import annotations

import argparse
import json
import re
import time
from datetime import date
from pathlib import Path

from fichas_em_espera import ler as em_espera
from modelos_ia import Esgotado, Modelos, NaoCabe, cadeia, listar_gemini
from verificar_posologia import AMBIGUO, ler_secoes, nome_completo, normalizar, tem_fonte, verificar

RAIZ = Path(__file__).resolve().parent.parent
TENTATIVAS = RAIZ / "docs" / "cobertura" / "posologia-tentativas.json"
USO_CORRENTE = RAIZ / "docs/cobertura/uso-corrente.json"
MAX_TENTATIVAS = 3
CAMPOS = {
    "ind": ("4.1", "Indicações autorizadas, uma frase por indicação."),
    "pos": ("4.2", "Posologia de adultos: uma linha por indicação no formato da NORMA. Incluir TODAS as indicações com dose própria (também as graves ou especiais), doses máximas e instruções de administração. Se a dose variar por peso ou função, uma linha por escalão. Nas associações de dose fixa, dar os mg de todos os componentes, nunca só de um. Incluir condições que têm de se cumprir antes da primeira dose (intervalos, substituição de outro fármaco)."),
    "ir": ("4.2", "Ajuste na insuficiência renal no formato «ClCr a–b: ajuste; <c: ajuste», com os valores da fonte; se ela só der graus, «Insuficiência renal ligeira/moderada/grave: ajuste». Incluir hemodiálise e diálise peritoneal, se referidas. Se a fonte disser que não é preciso ajuste, escrever isso; se disser que não há dados ou que não é recomendado, escrever isso. Se a 4.3 contraindicar nesta situação, dizê-lo. Só se nem a 4.2 nem a 4.3 falarem de função renal: «Sem recomendações específicas na FT.»"),
    "ih": ("4.2", "Ajuste na insuficiência hepática, por gravidade ou Child-Pugh. Se a fonte disser que não é preciso ajuste, que não há dados ou que não é recomendado, escrever isso. Se a 4.3 contraindicar nesta situação, dizê-lo. Só se nem a 4.2 nem a 4.3 falarem de função hepática: «Sem recomendações específicas na FT.»"),
    "ped": ("4.2", "Posologia pediátrica por idade/peso, com a dose por escalão. Se não houver dose, escrever «Não recomendado em <idade>» ou «Contraindicado em <idade>», só o termo que a fonte usa. Não remeter para a FT."),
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
- Escreve tudo em português de Portugal: nenhuma palavra em espanhol, francês ou checo, nem nas listas de efeitos adversos (estreñimiento → obstipação, erupción → erupção, mareos → tonturas, mg/día → mg/dia). Usa os termos portugueses: enfarte, trombose, cloridrato, contracetivo, embalagem, adesivo transdérmico.
- Mantém números, unidades, intervalos e limites exatamente como na fonte.
- Se o texto for claro, segue-o. Se for ambíguo ou se contradisser (por exemplo, a 4.2 admite o que a 4.3 contraindica), escolhe sempre a opção mais protetora para o doente (contraindicado antes de não recomendado, não recomendado antes de precaução, a dose máxima mais baixa) e acrescenta logo a seguir «(por precaução, dúvida na fonte: <o que não bate certo>)». Usa esta marca só quando a própria fonte é ambígua ou se contradiz: uma contraindicação ou recomendação clara escreve-se sem marca, e «Contraindicado» nunca vai só entre parênteses.
- Se a secção for omissa para um campo, escreve «A FT não indica.».
- Em todos os campos, usa sempre o PRINCÍPIO ATIVO e nunca a marca comercial, mesmo que a fonte use a marca: «Aplicar Pevaryl 10 mg/g creme» → «Aplicar econazol 10 mg/g creme»; «Coveram está indicado em…» → começar logo pela indicação. Associações: os princípios ativos separados por « + ». Se a marca distinguir formas ou doses, escreve a forma e a dosagem.
- Pessoas com doença do coração: «utentes com doença cardíaca», nunca «cardiopatas» nem «cardiopatias».
- NORMA da posologia (pos, ir, ih, ped), para consulta rápida e igual em todas as fichas:
  · «Indicação: dose por toma ou por dia, via, frequência, duração. Início: … Máx.: …», sempre por esta ordem. Indicação com maiúscula inicial. Se a fonte não der dose inicial ou máxima, omitir esse campo, sem deduzir; nunca escrever «Início: …», «Máx.: …» nem «A fonte não indica».
  · Titulação, casos graves, duração e administração em frases curtas à parte, com rótulo («Ajuste da dose: …», «Idosos: …», «Administração: …»). Nada de texto corrido copiado da fonte.
  · Dose sempre em massa (mg, µg, g ou UI) e só depois as unidades entre parênteses: «400 mg (2 comprimidos de 200 mg) PO 2×/dia». Quando a fonte conta comprimidos, multiplicar pela dosagem do nome acima. Associações: «75 mg de tramadol + 650 mg de paracetamol (1 comprimido)». Se a dosagem por unidade não constar, manter as unidades e acabar com «[A fonte não indica a dosagem por unidade]».
  · Formas fixas: PO, SL, IV, IM, SC, via tópica; 1×/dia, 2×/dia; «cada 12 h» (não trocar «cada 12 h» por «2×/dia» nem o inverso); intervalos com traço, «400–800 mg»; «Máx.: 30 mg/dia».
  · Dose diária repartida: «800 mg/dia PO em 2 tomas (400 mg de manhã + 400 mg à noite)». Nunca «800 mg 2×/dia» quando 800 mg é o total do dia.
  · A posologia começa pelo nome da doença, nunca pela palavra «Indicação» nem por «Indicação 1». Aumentos de dose: «com aumentos de 25 mg cada 3–4 dias», separados da frequência das tomas.
  · Associações de dose fixa: atribui cada dose ao princípio ativo certo (a ordem das dosagens é a do nome do medicamento). Se o RCM disser que não serve para iniciar o tratamento, escreve-o em «Início: …» e diz que se usam as mesmas doses dos componentes já tomados.
  · Inclui sempre os avisos da 4.2 que mudam a segurança: início só no hospital, sem dose de carga ou sem bólus, só em associação com outro fármaco, duração máxima, vigilância obrigatória, suspensão gradual.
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
AMBIGUO_TERMO = re.compile(AMBIGUO.pattern + r"\w*", re.I)
RASCUNHOS = ("rascunho-cima", "rascunho-ema", "rascunho-componentes", "rascunho-infomed", "rascunho-hmpc", "rascunho-ue")


def e_rascunho(f: dict) -> bool:
    tags = f.get("tags") or ""
    return (any(t in tags for t in RASCUNHOS) and "traducao-automatica" not in tags
            and not f.get("validada") and re.search(r"Rascunho: consultar (a FT|o RCM|a monografia)", f.get("pos") or "") is not None)


def completo(r) -> bool:
    return isinstance(r, dict) and all(isinstance(r.get(c), str) and r[c].strip() for c in CAMPOS)


def redigir(prompt: str, secoes: dict, modelos: Modelos, intervalo: float = 0, nome: str = "") -> tuple[dict, str, dict]:
    """Pede o resumo, confere-o com a fonte e, se preciso, pede uma correção. Devolve (campos, modelo, conferência)."""
    r, m = modelos.pedir(prompt)
    v = verificar(r, secoes, nome) if completo(r) else {"erros": ["resposta sem todos os campos"], "omitidas": []}
    if v["erros"] or v["omitidas"]:
        prob = [f"- {e}" for e in v["erros"]]
        if v["omitidas"]:
            prob.append("- doses da secção 4.2 que faltam em pos/ir/ih/ped (incluir se forem doses a administrar): " + ", ".join(v["omitidas"]))
        time.sleep(intervalo)
        try:
            r2, m2 = modelos.pedir(prompt + CORRIGIR.format(problemas="\n".join(prob), anterior=json.dumps(r, ensure_ascii=False)))
        except (NaoCabe, ValueError):
            r2, m2 = {}, ""
        if completo(r2):
            v2 = verificar(r2, secoes, nome)
            if not completo(r) or (len(v2["erros"]), len(v2["omitidas"])) <= (len(v["erros"]), len(v["omitidas"])):
                r, m, v = r2, m2, v2
        if completo(r) and any(AMBIGUO.search(r[c]) for c in ("pos", "ir", "ih", "ped")):
            r = defensivo(r)
            v = verificar(r, secoes, nome)
    return r, m, v


def defensivo(r: dict) -> dict:
    """D42: se, depois da correção, a ficha ainda disser «Não recomendado/Contraindicado», fica a opção mais restritiva."""
    out = dict(r)
    for c in ("pos", "ir", "ih", "ped"):
        if AMBIGUO.search(out[c]):
            out[c] = AMBIGUO_TERMO.sub("Contraindicado", out[c]).rstrip() + " (por precaução, dúvida na fonte: «não recomendado» ou «contraindicado»)"
    return out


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
    # Fichas novas (D56): depois das que já estavam no site, pela ordem da lista de espera.
    ordem = {e["ficha"]["id"]: n for n, e in enumerate(em_espera(), 1)}
    correntes = set(json.loads(USO_CORRENTE.read_text(encoding="utf-8"))["ids"])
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
                fila.append((f["id"] not in correntes, f["id"] in ordem, tent.get(f["id"], {}).get("n", 0), ordem.get(f["id"], 0), s.get("origem") != "infomed", f["grupo"], p, f, s))
    # Uso corrente primeiro (pedido do RG, 28-12-2026); as fichas novas no fim; depois menos tentativas (uma ficha difícil não prende a fila); depois as que têm RCM português.
    fila.sort(key=lambda x: x[:6])
    print(json.dumps({"na_fila": len(fila), "sem_fonte": len(sem_fonte), "para_revisao_humana": len(paradas)}), flush=True)
    if a.fila:
        print("uso corrente por fazer: " + ", ".join(f["id"] for corrente, *_, f, _ in fila if not corrente))
        return
    fila_modelos = cadeia(listar=listar_gemini)
    if not fila_modelos:
        raise SystemExit("Nenhuma chave de modelo (GEMINI_API_KEY, OPENROUTER_API_KEY ou GROQ_API_KEY)")
    print("modelos: " + " → ".join(m.nome for m in fila_modelos), flush=True)
    modelos = Modelos(fila_modelos)
    inicio = time.monotonic()
    feitos, falhas, avisos, usados, adiadas = [], [], {}, {}, []
    for *_, p, f, s in fila:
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
        prompt = PROMPT.format(nome=nome_completo(f, s), origem=origem, acao=acao,
                               campos="\n".join(f"- {c}: (secção {sec}) {o}" for c, (sec, o) in CAMPOS.items()),
                               chaves=", ".join(CAMPOS), texto=fonte_txt)
        try:
            r, modelo, v = redigir(prompt, s["secoes"], modelos, a.intervalo, nome_completo(f, s))
        except Esgotado as e:
            print(f"quota esgotada: {e}", flush=True)
            falhas.append({"id": f["id"], "erro": "todos os modelos sem quota ou sem resposta"})
            break
        except NaoCabe:
            # Só restam modelos pequenos: a ficha espera pela próxima execução, sem contar como tentativa.
            print(f"adiada (demasiado grande para os modelos disponíveis): {f['id']}", flush=True)
            adiadas.append(f["id"])
            continue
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
            novo[c] = normalizar(r[c].strip())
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
    res = {"modelos": usados, "modelos_sem_quota": modelos.saidas, "adiadas": adiadas, "traduzidas": feitos, "falhas": falhas, "avisos": avisos, "por_fazer": len(fila) - len(feitos),
           "sem_fonte": sem_fonte, "para_revisao_humana": paradas}
    if a.relatorio:
        Path(a.relatorio).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"traduzidas": len(feitos), "falhas": len(falhas), "por_fazer": res["por_fazer"]}))


if __name__ == "__main__":
    main()
