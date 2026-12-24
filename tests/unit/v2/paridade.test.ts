// Paridade v1 ↔ v2: as funções da v1 são lidas do index.html e executadas num contexto isolado,
// e comparadas com as da v2 em TODAS as fichas. Qualquer diferença de comportamento falha aqui.
import { TOTAL_FICHAS } from "../../total-fichas.mjs";
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import vm from "node:vm";
import { categoriaAleitamento, categoriaGravidez, categoriaPediatria, separarGravidez, linhasIndice } from "../../../app/src/domain/indices";
import { codigoDe, cmpc, dciSemFicha, listaPT } from "../../../app/src/domain/classificacao";
import { escaloes } from "../../../app/src/domain/renal";
import { normalizarFicha } from "../../../app/src/services/dados";
import type { Classificacao, FichaV1 } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { extrairBase, extrairPT } from "../../../scripts/lib/dados.mjs";

const html = readFileSync(new URL("../../../index.html", import.meta.url), "utf8");
const linhas = html.split("\n");
/** Extrai do index.html a(s) linha(s) que começam por `inicio`, até à linha seguinte que não é continuação. */
function trecho(inicio: string): string {
  const i = linhas.findIndex((l) => l.startsWith(inicio));
  if (i < 0) throw new Error("não encontrado no index.html: " + inicio);
  const out = [linhas[i]!];
  for (let j = i + 1; j < linhas.length && /^ /.test(linhas[j]!); j++) out.push(linhas[j]!);
  return out.join("\n");
}
const PT = extrairPT(html);
const v1 = vm.runInNewContext(
  [
    `const PT=${JSON.stringify(PT)};`,
    trecho("const norm="), trecho("const nd="), trecho("const PTL="), trecho("function codeOf("), trecho("function near("),
    trecho("function covered("), trecho("function cmpc("), trecho("const ALR="), trecho("function grSplit("), trecho("function catGr("),
    trecho("function catGr1("), trecho("function catAl("), trecho("function catPed("),
    "({codeOf,covered,cmpc,grSplit,catGr,catAl,catPed,PTL})",
  ].join("\n"),
) as {
  codeOf: (d: object) => string; covered: (p: object, L: object[]) => boolean; cmpc: (a: string, b: string) => number;
  grSplit: (s: string) => { g: string; a: string }; catGr: (t: string) => string; catAl: (t: string) => string; catPed: (t: string) => string;
  PTL: { c: string; n: string; k: string }[];
};

const brutas: Record<string, unknown>[] = [...extrairBase(html)];
for (const f of readdirSync(new URL("../../../edicao/", import.meta.url)).filter((n) => n.endsWith(".json")).sort())
  brutas.push(...JSON.parse(readFileSync(new URL(`../../../edicao/${f}`, import.meta.url), "utf8")));
const fichas = brutas.map((x) => normalizarFicha(x)!) as FichaV1[];
const c: Classificacao = { grupos: {}, ...PT, revisaoBase: null };
const pt = listaPT(c);

describe("paridade v1 ↔ v2", () => {
  it("escalões renais: a mesma divisão do texto em todas as fichas", () => {
    const bands = vm.runInNewContext(["const BAND_P=[];", trecho("function bands("), "function bandLim(){return [null,null]}", "bands"].join("\n")) as (s?: string) => { t: string }[];
    for (const d of fichas) expect(escaloes(d.ir).map((e) => e.texto), d.id).toEqual(Array.from(bands(d.ir), (b) => b.t));
  });
  it("subgrupo de cada ficha", () => {
    for (const d of fichas) expect(codigoDe(d, c, pt), d.id).toBe(v1.codeOf(d));
  });
  it("lista de DCI do Prontuário", () => {
    expect(pt).toEqual(v1.PTL);
  });
  it("DCI ainda sem ficha, em cada grupo", () => {
    for (let g = 1; g <= 22; g++) {
      const v1Lista = v1.PTL.filter((p) => p.c.split(".")[0] === String(g) && !v1.covered(p, fichas));
      const unicos = v1Lista.filter((p, i) => v1Lista.findIndex((q) => q.k === p.k) === i);
      expect(dciSemFicha(fichas, pt, g).map((p) => p.n), `grupo ${g}`).toEqual(unicos.map((p) => p.n));
    }
  });
  it("ordenação de códigos", () => {
    const cods = Object.keys(PT.subs);
    expect([...cods].sort(cmpc)).toEqual([...cods].sort(v1.cmpc));
  });
  it("categorias de gravidez, aleitamento e pediatria", () => {
    for (const d of fichas) {
      expect(separarGravidez(d.gr), d.id).toEqual(v1.grSplit(d.gr ?? ""));
      const g = separarGravidez(d.gr).g;
      expect(categoriaGravidez(g), d.id).toBe(v1.catGr(g));
      const a = d.al || separarGravidez(d.gr).a;
      expect(categoriaAleitamento(a), d.id).toBe(v1.catAl(a));
      expect(categoriaPediatria(d.ped ?? ""), d.id).toBe(v1.catPed(d.ped ?? ""));
    }
  });
  it("linhas dos índices cobrem todas as fichas", () => {
    for (const t of ["gravidez", "aleitamento", "pediatria"] as const) expect(linhasIndice(t, fichas)).toHaveLength(TOTAL_FICHAS);
  });
});
