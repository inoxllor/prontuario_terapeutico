#!/usr/bin/env python3
"""Vigia os RCM/FT das fichas: guarda o texto por secções, compara com a versão anterior e propõe a atualização (D60).

O arquivo é uma pasta (no CI, o ramo `dados/rcm`), fora da main para não a fazer crescer:
  documentos/<origem>/<código>.json   texto das secções 4.x da última versão lida
  estado.json                         quando foi verificado cada documento e leituras falhadas
  relatorios/<data>.md                todas as diferenças dessa execução
  propostas/<data>.json               textos que esperam pela escolha do RG, lidos por aplicar.mjs
  propostas/<data>-auto.json          textos que entram sozinhos, por PR (D61)
  pendentes.json                      alterações que ficaram sem proposta por falta de quota

Só descarrega o que pode ter mudado: a CIMA e a EMA publicam a data das alterações; o Infomed e a BDPM não,
e são relidos em cada execução. Não altera fichas: quem o faz é aplicar.mjs.

  python3 scripts/rcm/vigiar.py --arquivo /tmp/rcm [--ema-xlsx ema.xlsx] [--corpo issue.md] [--resumo resumo.json]
  python3 scripts/rcm/vigiar.py --arquivo /tmp/rcm --mostrar metformina [--seccao 4.2]
"""
from __future__ import annotations

import argparse
import concurrent.futures as cf
import datetime as dt
import json
import os
import re
import sys
import threading
import time
import urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from documentos import CIMA, ESSENCIAIS, INTERVALO, RAIZ, chave, descarregar, documentos, endereco, ler_fichas, obter  # noqa: E402
from comparar import NOMES, diferencas, doses_desatualizadas, prioridade  # noqa: E402

RELER_DIAS = 90   # rede de segurança para uma alteração que a CIMA ou a EMA não tenham anunciado
FALHAS_AVISO = 3
MAX_CORPO = 60_000  # o GitHub recusa issues com mais de 65 536 caracteres
SITE = "https://inoxllor.github.io/prontuario_terapeutico/#/ficha/"
MARCA = "<!-- rcm-alterado:{} -->"


def ler_json(p: Path, vazio):
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else vazio


def gravar(p: Path, d) -> None:
    p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_suffix(".tmp")
    tmp.write_text(json.dumps(d, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")
    tmp.replace(p)


def cima_alteradas(desde: dt.date) -> set[str]:
    """Registos cuja ficha técnica mudou na CIMA desde a data."""
    out, pagina = set(), 1
    while True:
        q = urllib.parse.urlencode({"fecha": desde.strftime("%d/%m/%Y"), "pagina": pagina})
        d = json.loads(obter(f"{CIMA}/rest/registroCambios?{q}", "cima", {"accept": "application/json"}))
        out |= {str(x["nregistro"]) for x in d.get("resultados") or [] if "ft" in (x.get("cambio") or [])}
        if not d.get("resultados") or pagina * (d.get("tamanioPagina") or 200) >= (d.get("totalFilas") or 0):
            return out
        pagina += 1


def ema_datas(xlsx: str) -> dict[str, tuple[str, str]]:
    """{nome no endereço: (última atualização, estado da AIM)} dos medicamentos humanos."""
    import openpyxl
    cab, out = None, {}
    for r in openpyxl.load_workbook(xlsx, read_only=True).active.iter_rows(values_only=True):
        if cab is None:
            cab = [str(c) for c in r] if r and r[0] == "Category" else None
            continue
        d = dict(zip(cab, r))
        if d.get("Category") == "Human" and (m := re.search(r"/EPAR/([^/?#]+)", str(d.get("Medicine URL") or ""))):
            out[m.group(1)] = (str(d.get("Last updated date") or ""), str(d.get("Medicine status") or ""))
    return out


def a_ler(docs, estado: dict, hoje: dt.date, cima: set[str] | None, ema: dict) -> list[str]:
    """Documentos a descarregar: primeiro os nunca lidos, depois os verificados há mais tempo."""
    out = []
    for k in docs:
        origem, cod = k.split("/", 1)
        e = estado.get(k, {})
        if not e.get("verificado") or e.get("falhas") or e.get("por_ler"):
            out.append(k)
            continue
        velho = (hoje - dt.date.fromisoformat(e["verificado"])).days >= RELER_DIAS
        if (origem in ("infomed", "fr") or velho or (origem == "cima" and (cima is None or cod in cima))
                or (origem == "ema" and cod in ema and ema[cod][0] != e.get("ema_data"))):
            out.append(k)
    return sorted(out, key=lambda k: (estado.get(k, {}).get("verificado") or "", k))


def bloco(d: dict, maximo: int = 1500) -> str:
    """Antes e depois em ```diff, que o GitHub mostra a vermelho e verde."""
    corta = lambda t: t if len(t) <= maximo else t[:maximo] + " […]"  # noqa: E731
    linhas = [f"- {x}" for x in corta("\n".join(d["saiu"])).split("\n") if x] + [f"+ {x}" for x in corta("\n".join(d["entrou"])).split("\n") if x]
    return "```diff\n" + "\n".join(linhas).replace("```", "'''") + "\n```"


def texto_item(it: dict) -> str:
    val = "validada pelo RG" if it["validada"] else "não validada"
    L = [f"### {it['dci']} ({val})", f"[Ficha]({SITE}{it['id']}) · [Documento]({it['url']})" + (f" · texto de {it['versao']}" if it["versao"] else ""), ""]
    if it["desatualizadas"]:
        L += [f"**A ficha ainda diz {', '.join(it['desatualizadas'])}, que já não está no documento.**", ""]
    for d in it["difs"]:
        if d["disposicao"]:
            L += [f"**{d['seccao']} {NOMES[d['seccao']]}:** as mesmas palavras por outra ordem (tabela lida de outra forma ou valores trocados de linha).", ""]
            continue
        n = "; ".join(x for x in (f"saíram os números {', '.join(d['numeros_saiu'][:12])}" if d["numeros_saiu"] else "",
                                  f"entraram {', '.join(d['numeros_entrou'][:12])}" if d["numeros_entrou"] else "") if x)
        L += [f"**{d['seccao']} {NOMES[d['seccao']]}**" + (f" ({n})" if n else ""), "", bloco(d), ""]
    p = it.get("proposta") or {}
    if it.get("auto"):
        L += ["**Entra sozinha na ficha**" + (", que deixa de estar validada até a confirmares:" if it["validada"] else ":"), ""]
        for c, x in it["auto"].items():
            L += [f"`{c}`", "", bloco({"saiu": x["antes"].split("\n"), "entrou": x["depois"].split("\n")}, 6000), f"Frase do documento: «{x['citacao']}»", ""]
    if p.get("campos"):
        L += [f"- [ ] `{it['id']}` aceitar esta proposta ({p['modelo']}):", ""]
        for c, x in p["campos"].items():
            L += [f"`{c}`", "", bloco({"saiu": x["antes"].split("\n"), "entrou": x["depois"].split("\n")}, 6000), f"Frase do documento: «{x['citacao']}»", "",
                  f"Não entrou sozinha: {it.get('espera', {}).get(c, '')}.", ""]
    if p.get("recusados"):  # sem isto, parecia que estes campos não precisavam de mudar
        L += ["**A mudar à mão** (proposta recusada na conferência): " + "; ".join(f"`{c}`: {', '.join(m)}" for c, m in p["recusados"].items())[:600], ""]
    if it["motivo"]:
        L += [f"_Sem proposta automática: {it['motivo']}._", ""]
    return "\n".join(L)


def relatorio(itens: list[dict], avisos: list[str], data: str, limite: int | None) -> str:
    grupos = ((1, "Doses e contraindicações"), (2, "Indicações, advertências, interações e gravidez"), (3, "Outras secções"), (4, "Só a disposição do texto"))
    com = sum(bool((i.get("proposta") or {}).get("campos")) for i in itens)
    auto = [i for i in itens if i.get("auto")]
    L = [MARCA.format(data), f"O RCM de **{len(itens)} fichas** mudou.", ""]
    if auto:
        n = sum(i["validada"] for i in auto)
        L += [f"**{len(auto)} atualizam-se sozinhas**, por um PR: a mudança está na frase do documento, passou duas verificações e não torna a ficha mais permissiva."
              + (f" {n} estavam validadas e passam a não validadas até as confirmares." if n else ""), ""]
    if com:
        L += [f"**{com} esperam por ti**, porque retiram texto, sobem uma dose ou deixam dúvida. Marca as que aceitas e comenta **`/aplicar`**. "
              "São escritas por um modelo gratuito: lê sempre a frase do documento.", ""]
    if avisos:
        L += ["## Avisos", "", *[f"- {a}" for a in avisos], ""]
    tam, fora = sum(map(len, L)) + 400, []
    for p, titulo in grupos:
        meus = sorted((i for i in itens if i["prioridade"] == p), key=lambda i: (not (i.get("proposta") or {}).get("campos"), not i["validada"], i["dci"]))
        primeiro = True
        for it in meus:
            t = texto_item(it)
            if limite and tam + len(t) + 80 > limite:
                fora.append(it["dci"])
                continue
            if primeiro:
                L += [f"## {titulo}", ""]
                primeiro = False
            L.append(t)
            tam += len(t) + 80
    if fora:
        lista = ", ".join(fora)
        L += [f"**Não couberam aqui {len(fora)} fichas**; estão no [relatório completo](../blob/dados/rcm/relatorios/{data}.md): {lista[:250]}{'…' if len(lista) > 250 else ''}"]
    return "\n".join(L) + "\n"


def novo_item(i: str, f: dict, doc: str, d: dict, difs: list[dict], antes: dict) -> dict:
    return {"id": i, "dci": f.get("dci") or i, "nome": f.get("dci") or i, "validada": bool(f.get("validada")), "doc": doc, "url": endereco(*doc.split("/", 1)),
            "versao": d["versao"], "difs": difs, "prioridade": prioridade(difs), "desatualizadas": doses_desatualizadas(f, antes, d["secoes"]),
            "motivo": "", "_antes": antes, "_agora": d["secoes"]}


def mostrar(arq: Path, ident: str, seccao: str) -> int:
    f = ler_fichas().get(ident)
    k = chave((f or {}).get("rcm") or "")
    d = ler_json(arq / "documentos" / f"{'/'.join(k)}.json", None) if k else None
    if not d:
        print(f"{ident}: {'ficha inexistente' if not f else 'sem documento guardado'}", file=sys.stderr)
        return 1
    print(f"{f['dci']} · {endereco(*k)} · {d.get('versao') or 'sem data no documento'}")
    for s, t in d["secoes"].items():
        if not seccao or s == seccao:
            print(f"\n[{s} {NOMES[s]}]\n{t}")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--arquivo", required=True, type=Path)
    ap.add_argument("--ema-xlsx", default="")
    ap.add_argument("--ids", default="", help="só estas fichas")
    ap.add_argument("--max", type=int, default=0, help="n.º máximo de documentos por serviço (0 = todos)")
    ap.add_argument("--tempo-max", type=float, default=0, help="segundos; os que faltarem ficam para a execução seguinte")
    ap.add_argument("--max-propostas", type=int, default=40, help="pedidos ao modelo: a quota é partilhada com o tradutor")
    ap.add_argument("--corpo", type=Path)
    ap.add_argument("--resumo", type=Path)
    ap.add_argument("--mostrar", default="")
    ap.add_argument("--seccao", default="")
    a = ap.parse_args()
    if a.mostrar:
        return mostrar(a.arquivo, a.mostrar, a.seccao)

    inicio, hoje = time.monotonic(), dt.date.today()
    data = hoje.isoformat()
    fichas = ler_fichas()
    if a.ids:
        fichas = {i: fichas[i] for i in a.ids.split(",")}
    docs, fora = documentos(fichas)
    tudo = ler_json(a.arquivo / "estado.json", {"documentos": {}})
    estado, avisos = tudo["documentos"], []

    cima, cima_ok = None, True
    if tudo.get("cima_desde"):
        try:  # dois dias de sobreposição: a CIMA publica alterações com data anterior
            cima = cima_alteradas(dt.date.fromisoformat(tudo["cima_desde"]) - dt.timedelta(days=2))
        except Exception as e:  # noqa: BLE001 — sem a lista, relê-se tudo
            print(f"registo de alterações da CIMA indisponível ({e}): releio todas as FT", flush=True)
            cima_ok = False
    ema = ema_datas(a.ema_xlsx) if a.ema_xlsx else {}
    # O que a CIMA anunciou e não couber nesta execução tem de ser lido na próxima.
    for k in docs:
        if k.startswith("cima/") and cima and k[5:] in cima and k in estado:
            estado[k]["por_ler"] = True
    for k in docs:  # guardado sem uma das secções essenciais: tenta-se outra vez, mesmo que o documento não tenha mudado
        d = ler_json(a.arquivo / "documentos" / f"{k}.json", None)
        if d and k in estado and not all(d["secoes"].get(n) for n in ESSENCIAIS):
            estado[k]["por_ler"] = True
    fila = a_ler(docs, estado, hoje, None if cima is None else cima | {k[5:] for k, e in estado.items() if e.get("por_ler")}, ema)
    print(json.dumps({"fichas": len(fichas), "documentos": len(docs), "a_ler": len(fila), "fora_da_vigilancia": len(fora)}), flush=True)

    itens, tranca, lidos, novos = [], threading.Lock(), [], []

    def ler_origem(origem: str) -> None:
        meus = [k for k in fila if k.startswith(origem + "/")]
        seguidas = 0
        for k in meus[: a.max or None]:
            if a.tempo_max and time.monotonic() - inicio > a.tempo_max:
                print(f"{origem}: tempo esgotado", flush=True)
                return
            cod, e, erro = k.split("/", 1)[1], dict(estado.get(k, {})), ""
            try:
                d = descarregar(origem, cod)
            except Exception as x:  # noqa: BLE001
                erro = f"{type(x).__name__}: {x}"[:200]
            with tranca:
                if erro:
                    e.update(falhas=e.get("falhas", 0) + 1, erro=erro)
                    estado[k] = e
                    print(f"falhou {k}: {erro}", flush=True)
                else:
                    p = a.arquivo / "documentos" / f"{k}.json"
                    antes = ler_json(p, None)
                    if antes and any(d["secoes"].get(n) and not antes["secoes"].get(n) for n in ESSENCIAIS):
                        print(f"{k}: uma secção que não se conseguia ler passou a ler-se; o texto de hoje é a nova base", flush=True)
                        antes = None
                    e.pop("falhas", None), e.pop("erro", None), e.pop("por_ler", None)
                    e["verificado"] = data
                    if cod in ema and origem == "ema":
                        e["ema_data"] = ema[cod][0]
                    estado[k] = e
                    lidos.append(k)
                    if antes is None:
                        novos.append(k)
                    difs = diferencas(antes["secoes"], d["secoes"]) if antes else []
                    if antes is None or difs:
                        gravar(p, {**d, "url": endereco(origem, cod), "desde": data})
                    for i in docs[k] if difs else []:
                        f = fichas[i]
                        itens.append(novo_item(i, f, k, d, difs, antes["secoes"]))
            seguidas = seguidas + 1 if erro else 0
            if seguidas >= 15:
                print(f"{origem}: 15 falhas seguidas, serviço indisponível; continua na próxima execução", flush=True)
                with tranca:  # a culpa é do serviço: não conta contra cada documento
                    avisos.append(f"O serviço «{origem}» esteve indisponível; os documentos em falta são lidos na próxima execução.")
                    for q in meus:
                        if estado.get(q, {}).get("falhas"):
                            estado[q]["falhas"] -= 1
                return

    # Serviços diferentes em paralelo; dentro de cada um, os pedidos são espaçados.
    with cf.ThreadPoolExecutor(len(INTERVALO)) as ex:
        for r in [ex.submit(ler_origem, o) for o in INTERVALO]:
            r.result()
    itens.sort(key=lambda i: (i["prioridade"], not i["validada"], i["id"]))

    pend = {i: x for i, x in ler_json(a.arquivo / "pendentes.json", {}).items() if i in fichas and x["doc"] in docs}
    for i, x in pend.items():  # sem proposta da última vez: compara-se com o texto que a ficha conhece
        d = ler_json(a.arquivo / "documentos" / f"{x['doc']}.json", None)
        itens = [it for it in itens if it["id"] != i]
        if d and (difs := diferencas(x["antes"], d["secoes"])):
            itens.append(novo_item(i, fichas[i], x["doc"], d, difs, x["antes"]))
    itens.sort(key=lambda i: (i["prioridade"], not i["validada"], i["id"]))
    sem_quota: dict = {}
    if any(i["prioridade"] <= 2 for i in itens):
        from modelos_ia import Esgotado, Modelos, cadeia
        from propor import decidir, propor
        from traduzir_rascunhos_gemini import e_rascunho
        from verificar_posologia import ler_secoes
        nomes = {i: v.get("nome") for i, v in ler_secoes().items()}  # o nome da fonte dá a dosagem por unidade
        fila_m = cadeia()
        modelos = Modelos(fila_m) if fila_m and a.max_propostas else None
        pedidos = 0
        for it in itens:
            f = fichas[it["id"]]
            it["nome"] = nomes.get(it["id"]) or it["nome"]
            if it["prioridade"] > 2:
                continue
            if f.get("_v1"):
                it["motivo"] = "a ficha está no index.html e altera-se à mão"
                continue
            if e_rascunho(f):
                it["motivo"] = "a ficha ainda não tem texto"
                continue
            falhou = "sem quota gratuita nesta execução"
            if modelos and pedidos < a.max_propostas:
                pedidos += 1
                try:
                    p = propor(f, it["nome"], it["doc"].split("/")[0], it["difs"], it["_antes"], it["_agora"], modelos)
                    auto, manual, espera = decidir(f, it["nome"], it["difs"], it["_agora"], p["campos"], modelos)
                    it.update(proposta={**p, "campos": manual}, auto=auto, espera=espera)
                    if not p["campos"] and not p["recusados"]:
                        it["motivo"] = "o modelo não encontrou nada a mudar na ficha"
                    continue
                except Esgotado:
                    modelos = None
                except Exception as x:  # noqa: BLE001
                    falhou = f"resposta ilegível do modelo ({type(x).__name__})"
            it["motivo"] = falhou + "; volta a tentar na próxima"
            sem_quota[it["id"]] = {"doc": it["doc"], "antes": it["_antes"]}
    # Com --ids, as pendentes das outras fichas ficam como estavam.
    outras = {i: x for i, x in ler_json(a.arquivo / "pendentes.json", {}).items() if a.ids and i not in fichas}
    gravar(a.arquivo / "pendentes.json", {**outras, **sem_quota})

    for k in docs:
        e = estado.get(k, {})
        if e.get("falhas") == FALHAS_AVISO:
            avisos.append(f"`{', '.join(docs[k])}`: o documento falha há {FALHAS_AVISO} execuções ({e['erro']}). Confirmar se o medicamento ainda tem AIM: {endereco(*k.split('/', 1))}")
        cod = k.split("/", 1)[1]
        if k.startswith("ema/") and cod in ema and k in estado:
            if ema[cod][1] != "Authorised" and estado[k].get("ema_estado") != ema[cod][1]:
                avisos.append(f"`{', '.join(docs[k])}`: a EMA tem a AIM de {cod} como «{ema[cod][1]}».")
            estado[k]["ema_estado"] = ema[cod][1]
    if not a.ids:
        if cima_ok:
            tudo["cima_desde"] = data
        for k in set(estado) - set(docs):  # a ficha passou a seguir outro documento
            del estado[k]
            (a.arquivo / "documentos" / f"{k}.json").unlink(missing_ok=True)
    gravar(a.arquivo / "estado.json", tudo)

    def lote(campos) -> dict:
        return {i["id"]: {"documento": i["doc"], "url": i["url"], "versao": i["versao"], "consultado": data, "nome": i["nome"], "campos": campos(i), "secoes": i["_agora"]}
                for i in itens if campos(i)}
    props, autos = lote(lambda i: (i.get("proposta") or {}).get("campos")), lote(lambda i: i.get("auto"))
    if itens or avisos:
        rel = a.arquivo / "relatorios" / f"{data}.md"
        # Duas execuções no mesmo dia não apagam o relatório nem as propostas da primeira.
        n = 1
        while rel.exists():
            n += 1
            rel = a.arquivo / "relatorios" / f"{data}-{n}.md"
        rel.parent.mkdir(parents=True, exist_ok=True)
        rel.write_text(relatorio(itens, avisos, rel.stem, None), encoding="utf-8")
        gravar(a.arquivo / "propostas" / f"{rel.stem}.json", props)
        gravar(a.arquivo / "propostas" / f"{rel.stem}-auto.json", autos)
        if a.corpo:
            a.corpo.write_text(relatorio(itens, avisos, rel.stem, MAX_CORPO), encoding="utf-8")
    res = {"lidos": len(lidos), "novos": len(novos), "alteradas": len(itens), "doses_ou_ci": sum(i["prioridade"] == 1 for i in itens), "propostas": len(props), "automaticas": sorted(autos), "lote": rel.stem if itens or avisos else "",
           "avisos": len(avisos), "por_ler": len(fila) - len(lidos), "documentos": len(docs), "guardados": sum(bool(e.get("verificado")) for e in estado.values())}
    if a.resumo:
        a.resumo.write_text(json.dumps(res), encoding="utf-8")
    print(json.dumps(res))
    return 0


if __name__ == "__main__":
    sys.exit(main())
