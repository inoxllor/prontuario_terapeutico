#!/usr/bin/env python3
"""Cadeia de modelos gratuitos para resumir as fichas (D38, D39). Se um ficar sem quota, segue o próximo.

Ordem: Gemini principal → Gemini de reserva → Gemma (mesma chave, quota própria) → OpenRouter → Groq.
Os dois últimos só entram se existirem os segredos OPENROUTER_API_KEY e GROQ_API_KEY.

Trocar de modelo não baixa a exigência: todas as respostas passam por verificar_posologia.py e a
ficha regista em `fonte` o modelo que a escreveu. Só se envia texto regulamentar público, nunca
dados de doentes: alguns serviços gratuitos podem usar os pedidos para treino.
"""
from __future__ import annotations

import json
import os
import re
import time
import urllib.error
import urllib.request

GEMINI = "https://generativelanguage.googleapis.com/v1beta/models/"


class Esgotado(Exception):
    """O modelo não responde (quota ou sobrecarga)."""


class NaoCabe(Exception):
    """O pedido é maior do que os modelos ainda disponíveis aceitam."""


def ler_json(txt: str) -> dict:
    """JSON da resposta, mesmo com raciocínio antes ou dentro de ```json (modelos sem modo JSON)."""
    txt = re.sub(r"<think>.*?</think>", "", txt, flags=re.S).strip()
    try:
        return json.loads(txt)
    except json.JSONDecodeError:
        i, j = txt.find("{"), txt.rfind("}")
        if i < 0 or j <= i:
            raise
        return json.loads(txt[i:j + 1])


def _pedir(url: str, corpo: dict, cab: dict, prazo: float) -> dict:
    """POST com uma repetição. Quota ou sobrecarga → Esgotado; outros erros seguem."""
    ultimo = ""
    for tent in range(2):
        req = urllib.request.Request(url, data=json.dumps(corpo).encode(), headers={
            "content-type": "application/json", "user-agent": "prontuario-terapeutico-bot", **cab})
        try:
            with urllib.request.urlopen(req, timeout=prazo) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            txt = e.read().decode(errors="replace")[:600]
            if e.code == 413:
                raise NaoCabe(txt) from e
            if e.code not in (401, 402, 403, 404, 408, 429, 500, 502, 503, 504):
                raise RuntimeError(f"HTTP {e.code} {txt[:300]}") from e
            ultimo = f"HTTP {e.code} {txt}"
            # Quota do dia, chave recusada ou modelo retirado: esperar não adianta.
            if e.code in (401, 402, 403, 404) or re.search(r"PerDay|per day|per-day|\(TPD\)|\(RPD\)", txt):
                raise Esgotado("DEFINITIVO " + ultimo[:400]) from e
        except (TimeoutError, urllib.error.URLError) as e:
            ultimo = str(e)
        if tent == 0:
            time.sleep(30)
    raise Esgotado(ultimo[:400])


class Gemini:
    def __init__(self, modelo: str, chave: str):
        self.nome, self.chave, self.intervalo, self.max_chars = modelo, chave, 0.0, 400_000

    def pedir(self, prompt: str) -> dict:
        cfg: dict = {"temperature": 0}
        if not self.nome.startswith("gemma"):
            cfg["responseMimeType"] = "application/json"
        d = _pedir(f"{GEMINI}{self.nome}:generateContent", {"contents": [{"parts": [{"text": prompt}]}], "generationConfig": cfg},
                   {"x-goog-api-key": self.chave}, 120)
        partes = d["candidates"][0]["content"]["parts"]
        return ler_json("".join(p.get("text", "") for p in partes if not p.get("thought")))


class Compativel:
    """Serviço com a API de chat da OpenAI (OpenRouter, Groq)."""

    def __init__(self, servico: str, url: str, modelo: str, chave: str, intervalo: float, max_chars: int, max_saida: int):
        self.nome, self.url, self.modelo, self.chave = f"{servico}: {modelo}", url, modelo, chave
        self.intervalo, self.max_chars, self.max_saida = intervalo, max_chars, max_saida

    def pedir(self, prompt: str) -> dict:
        d = _pedir(self.url, {"model": self.modelo, "temperature": 0, "max_tokens": self.max_saida,
                              "messages": [{"role": "user", "content": prompt}]},
                   {"authorization": f"Bearer {self.chave}"}, 180)
        if d.get("error"):  # o OpenRouter pode devolver o erro com HTTP 200
            raise Esgotado(str(d["error"])[:400])
        return ler_json(d["choices"][0]["message"].get("content") or "")


# A lista gratuita do OpenRouter muda muito: escolhe-se na altura, por esta ordem de preferência.
PREFERIDOS = (r"^z-ai/glm-", r"^nvidia/nemotron-3-ultra", r"^google/gemma-4-31b")


def escolher_openrouter(modelos: list[dict]) -> list[str]:
    livres = [m["id"] for m in modelos if m["id"].endswith(":free") and (m.get("context_length") or 0) >= 64_000]
    return [i for p in PREFERIDOS for i in sorted(livres, reverse=True) if re.search(p, i)][:2]


def listar_openrouter() -> list[str]:
    try:
        with urllib.request.urlopen("https://openrouter.ai/api/v1/models", timeout=30) as r:
            return escolher_openrouter(json.load(r)["data"])
    except Exception as e:  # noqa: BLE001 — sem lista não há reserva, mas o resto continua
        print(f"  lista do OpenRouter indisponível: {e}", flush=True)
        return []


def escolher_gemini(modelos: list[dict]) -> tuple[list[str], list[str]]:
    """(flash, flash-lite) de texto, do mais recente para o mais antigo. Cada modelo tem a sua quota gratuita diária."""
    flash, lite = {}, {}
    for m in modelos:
        n = re.fullmatch(r"models/(gemini-(\d+(?:\.\d+)?)-flash(-lite)?(-preview(?:-[\d-]+)?)?)", m.get("name", ""))
        if n and "generateContent" in m.get("supportedGenerationMethods", []):
            (lite if n[3] else flash).setdefault(n[1], (float(n[2]), not n[4]))
    return tuple(sorted(d, key=d.get, reverse=True)[:4] for d in (flash, lite))


def listar_gemini(chave: str) -> tuple[list[str], list[str]]:
    try:
        req = urllib.request.Request(GEMINI.rstrip("/") + "?pageSize=1000", headers={"x-goog-api-key": chave})
        with urllib.request.urlopen(req, timeout=30) as r:
            return escolher_gemini(json.load(r).get("models", []))
    except Exception as e:  # noqa: BLE001 — sem lista ficam só os modelos fixos
        print(f"  lista do Gemini indisponível: {type(e).__name__}", flush=True)
        return [], []


def cadeia(env=os.environ, listar=lambda chave: ([], [])) -> list:
    """Modelos disponíveis, por ordem. As variáveis vazias do GitHub Actions contam como ausentes.
    `listar` acrescenta outras versões do Gemini (só no tradutor, que gasta a quota toda)."""
    v = lambda n, p="": (env.get(n) or p).strip()  # noqa: E731
    out: list = []
    if v("GEMINI_API_KEY"):
        flash, lite = listar(v("GEMINI_API_KEY"))
        nomes = [v("GEMINI_MODEL", "gemini-flash-latest"), *flash, v("GEMINI_MODEL_RESERVA", "gemini-flash-lite-latest"),
                 *lite, v("GEMMA_MODEL", "gemma-4-31b-it")]
        out += [Gemini(n, v("GEMINI_API_KEY")) for n in dict.fromkeys(nomes)]
    if v("OPENROUTER_API_KEY"):
        ids = [v("OPENROUTER_MODEL")] if v("OPENROUTER_MODEL") else listar_openrouter()
        out += [Compativel("OpenRouter", "https://openrouter.ai/api/v1/chat/completions", i, v("OPENROUTER_API_KEY"), 4, 200_000, 12_000)
                for i in ids]
    if v("GROQ_API_KEY"):
        # 8000 tokens por minuto, contando a resposta: só fichas curtas e um pedido por minuto.
        out.append(Compativel("Groq", "https://api.groq.com/openai/v1/chat/completions", v("GROQ_MODEL", "openai/gpt-oss-120b"),
                              v("GROQ_API_KEY"), 62, 14_000, 3_500))
    return out


class Modelos:
    """Usa o primeiro modelo da cadeia que responda. Ao fim de 2 falhas seguidas, ou logo que a quota do dia
    acabe, o modelo sai até ao fim da execução: insistir em cada ficha gastava cerca de 3 minutos.
    O último modelo da fila aguenta 6 falhas, com esperas maiores: a sobrecarga (HTTP 503) costuma passar em
    minutos e, a 28-12, duas seguidas acabaram a execução ainda com quota."""

    ESPERA = 60.0

    def __init__(self, fila: list):
        self.fila, self.falhas, self.ultimo, self.saidas, self.respondeu = list(fila), {}, {}, {}, set()

    def _falhou(self, m, motivo: str) -> None:
        self.falhas[m.nome] = self.falhas.get(m.nome, 0) + 1
        print(f"  {m.nome} sem resposta: {motivo}", flush=True)
        ultimo = len(self.fila) == 1
        # Sobrecarga (503) não é falta de quota: a 29-12, duas seguidas tiraram o único modelo com quota e perdeu-se a
        # execução. Só se tira depressa quando outro modelo da fila está a responder.
        paciencia = ultimo or ("HTTP 503" in motivo and not any(x.nome in self.respondeu for x in self.fila if x is not m))
        if self.falhas[m.nome] >= (6 if paciencia else 2) or motivo.startswith("DEFINITIVO"):
            self.fila.remove(m)
            self.saidas[m.nome] = motivo.removeprefix("DEFINITIVO ")[:200]
            print(f"  {m.nome} posto de lado nesta execução", flush=True)
        elif ultimo:
            time.sleep(min(self.ESPERA * self.falhas[m.nome], 180))

    def pedir(self, prompt: str) -> tuple[dict, str]:
        grande = erro = None
        for m in list(self.fila):
            if len(prompt) > m.max_chars:
                grande = m
                continue
            espera = self.ultimo.get(m.nome, -1e9) + m.intervalo - time.monotonic()
            if espera > 0:
                time.sleep(espera)
            self.ultimo[m.nome] = time.monotonic()
            try:
                print(f"  pedido a {m.nome}", flush=True)
                r = m.pedir(prompt)
                self.falhas[m.nome] = 0
                self.respondeu.add(m.nome)
                return r, m.nome
            except NaoCabe:
                grande = m
            except Esgotado as e:
                self._falhou(m, str(e))
            except (ValueError, KeyError, IndexError, TypeError) as e:  # resposta ilegível: tentar o seguinte
                erro = e
                print(f"  {m.nome}: resposta ilegível ({e})", flush=True)
        if erro:
            raise ValueError(f"nenhum modelo devolveu uma resposta legível: {erro}")
        if grande and self.fila:
            raise NaoCabe(f"pedido de {len(prompt)} caracteres")
        if not self.fila:
            raise Esgotado("todos os modelos sem quota ou sem resposta")
        raise ValueError("nenhum modelo respondeu a esta ficha")
