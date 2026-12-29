// Critério da 3.0 "a pesquisa funciona": pesquisa por código ATC (completo ou parcial) e pelo nome da OMS.
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { normalizarAtc, normalizarFicha } from "../../../app/src/services/dados";
import { Pesquisa, pesquisar } from "../../../app/src/services/pesquisa";
import type { Classificacao, FichaApp } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { extrairBase, extrairPT } from "../../../scripts/lib/dados.mjs";

const raiz = new URL("../../../", import.meta.url);
const html = readFileSync(new URL("index.html", raiz), "utf8");
const brutas: unknown[] = [...extrairBase(html)];
for (const f of readdirSync(new URL("edicao/", raiz)).filter((n) => n.endsWith(".json")).sort())
  brutas.push(...JSON.parse(readFileSync(new URL(`edicao/${f}`, raiz), "utf8")));
const porId = new Map<string, FichaApp>();
for (const x of brutas) { const f = normalizarFicha(x); if (f) porId.set(f.id, { ...f, origem: "base" }); }
const fichas = [...porId.values()];
const c: Classificacao = { grupos: {}, ...extrairPT(html), revisaoBase: null };
const atc = normalizarAtc(JSON.parse(readFileSync(new URL("atc.json", raiz), "utf8")))!;
const p = new Pesquisa(fichas, c, atc);
const ids = (q: string) => p.procurar(q).fichas.map((f) => f.id);

describe("pesquisa por ATC", () => {
  it("encontra pelo código completo, sem distinguir maiúsculas", () => {
    expect(ids("J01CA04")).toContain("amoxicilina");
    expect(ids("c09aa05")).toContain("ramipril");
    expect(p.procurar("J01CA04").aproximada).toBe(false);
  });

  it("encontra todas as fichas de um nível parcial (ex.: C09AA, IECA)", () => {
    const esperadas = fichas.filter((f) => atc.fichas[f.id]?.codigos.some((k) => k.startsWith("C09AA"))).map((f) => f.id).sort();
    expect(esperadas.length).toBeGreaterThan(1);
    expect(ids("C09AA").sort()).toEqual(esperadas);
  });

  it("encontra pelo nome da substância no índice da OMS", () => {
    expect(ids("amoxicillin")).toContain("amoxicilina");
  });

  it("não atribui o código da ficha base a uma ficha nova do utilizador com o mesmo id", () => {
    const nova: FichaApp = { ...porId.get("amoxicilina")!, origem: "novo" };
    const q = new Pesquisa([nova], c, atc);
    expect(q.procurar("J01CA04").fichas).toEqual([]);
  });

  it("sem atc.json, a pesquisa continua igual à da v1", () => {
    const semAtc = new Pesquisa(fichas, c, null);
    for (const q of ["amoxicilina", "IECA", "3.4.2"]) expect(semAtc.procurar(q).fichas.map((f) => f.id)).toEqual(pesquisar(fichas, c, q).map((f) => f.id));
  });
});

describe("sugestões da barra de pesquisa", () => {
  it("dá prioridade a correspondências literais na DCI ou marca e não junta resultados aproximados sem relação", () => {
    const s = p.sugerir("amox").map((s) => s.ficha.id);
    expect(s.slice(0, 2)).toEqual(expect.arrayContaining(["amoxicilina"]));
    for (const id of s) {
      const f = fichas.find((x) => x.id === id)!;
      expect(`${f.dci} ${f.marcas}`.toLowerCase()).toContain("amox");
    }
  });
  it("mantém a pesquisa aproximada para erros de escrita", () => {
    expect(p.sugerir("amoxicilna").map((s) => s.ficha.id)).toContain("amoxicilina");
  });
});
