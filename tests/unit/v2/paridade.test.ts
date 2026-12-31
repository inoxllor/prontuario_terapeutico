// Paridade v1 ↔ v2: as funções da v1 são lidas do index.html e executadas num contexto isolado,
// e comparadas com as da v2 em TODAS as fichas. Qualquer diferença de comportamento falha aqui.
import { TOTAL_FICHAS } from "../../total-fichas.mjs";
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { categoriaAleitamento, categoriaGravidez, categoriaPediatria, separarGravidez, linhasIndice } from "../../../app/src/domain/indices";
import { codigoDe, cmpc, dciSemFicha, listaPT, separarDci } from "../../../app/src/domain/classificacao";
import { escaloes, escaloesAplicaveis } from "../../../app/src/domain/renal";
import { normalizarFicha } from "../../../app/src/services/dados";
import { ordenar, pesquisar } from "../../../app/src/services/pesquisa";
import { sinonimoDe } from "../../../app/src/domain/sinonimos";
import type { Classificacao, EstadoDci, FichaV1 } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { extrairBase, extrairPT } from "../../../scripts/lib/dados.mjs";
// @ts-expect-error módulo JavaScript sem tipos
import { estadoDci } from "../../../scripts/lib/cobertura.mjs";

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
const estado = estadoDci(fileURLToPath(new URL("../../../", import.meta.url))) as EstadoDci;
const v1 = vm.runInNewContext(
  [
    `const PT=${JSON.stringify(PT)};`,
    trecho("const norm="), trecho("const nd="), trecho("const PTL="), trecho("function codeOf("), trecho("function near("),
    `const ESTADO_DCI=${JSON.stringify(estado)};`, trecho("function separarDci("), trecho("function covered("), trecho("function cmpc("), trecho("const ALR="), trecho("function grSplit("), trecho("function catGr("),
    trecho("function catGr1("), trecho("function catAl("), trecho("function catPed("),
    "({codeOf,covered,separarDci,cmpc,grSplit,catGr,catAl,catPed,PTL})",
  ].join("\n"),
) as {
  codeOf: (d: object) => string; covered: (p: object, L: object[]) => boolean; cmpc: (a: string, b: string) => number;
  grSplit: (s: string) => { g: string; a: string }; catGr: (t: string) => string; catAl: (t: string) => string; catPed: (t: string) => string;
  separarDci: (U: object[], all: object[]) => { com: { p: { n: string }; L: { id: string }[] }[]; sem: { n: string }[]; falta: { n: string }[] };
  PTL: { c: string; n: string; k: string }[];
};

const brutas: Record<string, unknown>[] = [...extrairBase(html)];
for (const f of readdirSync(new URL("../../../edicao/", import.meta.url)).filter((n) => n.endsWith(".json")).sort())
  brutas.push(...JSON.parse(readFileSync(new URL(`../../../edicao/${f}`, import.meta.url), "utf8")));
const fichas = brutas.map((x) => normalizarFicha(x)!) as FichaV1[];
const c: Classificacao = { grupos: {}, ...PT, revisaoBase: null };
const pt = listaPT(c);

interface BandaV1 { t: string; lo: number | null; hi: number | null; tfg: boolean; cont: boolean; ctx: string | null }
const renalV1 = vm.runInNewContext([
  ...["function bands(", "const BAND_COND=", "function bandPartir(", "function bandSemAp(", "const BAND_SO=", "const BAND_SR=", "const BAND_POP=", "const BAND_SEG=", "function bandCab(", "function bandHits(", "function bandEm(", "const BAND_P=", "const BAND_UN=", "function bandLim0(", "const BAND_KW=", "function bandKw(", "function bandLim("].map(trecho),
  "({bands,bandHits})",
].join("\n")) as { bands: (s?: string) => BandaV1[]; bandHits: (B: BandaV1[], r: { cg: number; egfr: number }) => { b: BandaV1 }[] };

const procuraV1 = vm.runInNewContext([
  "const G={};", ...["const norm=", "function hay(", "const IND_V=", "const IND_N=", "const indRaiz=", "const indPal=", "function indDoc(", "const indCmp=", "function indHit(", "const iniPal=", "function procura("].map(trecho), "procura",
].join("\n")) as (L: FichaV1[], c: string) => FichaV1[];

describe("paridade v1 ↔ v2", () => {
  it("pesquisa: os mesmos fármacos pela mesma ordem, por nome e por indicação (D50)", () => {
    const unicas = ordenar([...new Map(fichas.map((f) => [f.id, f])).values()]);
    for (const q of ["asma", "cistite", "diabetes tipo 2", "enxaqueca", "herpes zoster", "Dor", "estado de mal epiléptico", "infeções urinárias", "amoxicilina", "Risidon", "obstipação", "plasma"]) {
      const a = Array.from(procuraV1([...unicas], q), (f) => f.id);
      const naV1 = new Set(a);
      expect(a.length, q).toBeGreaterThan(0);
      // a v2 procura também no código e no nome do subgrupo: só pode acrescentar fichas, nunca perder nem trocar a ordem
      const v2 = pesquisar(unicas, c, q).map((f) => f.id).filter((id) => naV1.has(id));
      // só a v2 tem sinónimos (D54): nesses termos a ordem pode mudar, mas nenhuma ficha da v1 se perde
      if (sinonimoDe(q)) expect(v2.sort(), q).toEqual(a.sort());
      else expect(v2, q).toEqual(a);
    }
  });
  it("escalões renais: a mesma divisão do texto em todas as fichas", () => {
    for (const d of fichas) expect(escaloes(d.ir).map((e) => e.texto), d.id).toEqual(Array.from(renalV1.bands(d.ir), (b) => b.t));
    for (const d of fichas) expect(escaloes(d.ir).map((e) => [e.contexto, e.usaTfg]), d.id).toEqual(Array.from(renalV1.bands(d.ir), (b) => [b.ctx, b.tfg]));
  });
  it("escalões renais: os mesmos limites e as mesmas regras destacadas, em todas as fichas e de 3 a 120 mL/min", () => {
    for (const d of fichas) {
      const L = escaloes(d.ir), B = Array.from(renalV1.bands(d.ir));
      expect(L.map((e) => [e.min, e.max, e.usaTfg, e.continua]), d.id).toEqual(B.map((b) => [b.lo, b.hi, b.tfg, b.cont]));
      for (let v = 3; v <= 120; v += 1.5) expect(escaloesAplicaveis(L, { cg: v, tfge: v }).map((h) => h.escalao.texto), `${d.id} ${v}`).toEqual(Array.from(renalV1.bandHits(B, { cg: v, egfr: v }), (h) => h.b.t));
    }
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
  it("situação das DCI sem ficha, em cada grupo", () => {
    const relatorio = JSON.parse(readFileSync(new URL("../../../docs/cobertura/cobertura.json", import.meta.url), "utf8")).dci as { codigo: string; dci: string; situacao: string }[];
    const situacao = (p: { c: string; n: string }) => relatorio.find((l) => l.codigo === p.c && l.dci === p.n)?.situacao;
    for (let g = 1; g <= 22; g++) {
      const U = dciSemFicha(fichas, pt, g);
      const a = separarDci(U, fichas, estado), b = v1.separarDci(U, fichas);
      expect(a.comFicha.map((x) => [x.p.n, x.fichas.map((f) => f.id)]), `grupo ${g}`).toEqual(Array.from(b.com, (x) => [x.p.n, Array.from(x.L, (f) => f.id)]));
      expect(a.semComercializacao.map((p) => p.n), `grupo ${g}`).toEqual(Array.from(b.sem, (p) => p.n));
      expect(a.emFalta.map((p) => p.n), `grupo ${g}`).toEqual(Array.from(b.falta, (p) => p.n));
      expect(a.comFicha.length + a.semComercializacao.length + a.emFalta.length).toBe(U.length);
      // nenhuma DCI que o relatório de cobertura exclui aparece como estando em falta
      for (const p of a.emFalta) expect(situacao(p), p.n).not.toBe("excluida");
    }
  });
  it("sem o estado das DCI (cópia local antiga), só separa as que têm ficha noutro grupo", () => {
    const r = separarDci(dciSemFicha(fichas, pt, 6), fichas);
    expect(r.semComercializacao).toEqual([]);
    expect(r.comFicha.find((x) => x.p.n === "Sene")?.fichas.map((f) => f.id)).toContain("sene-folha");
    expect(r.emFalta.map((p) => p.n)).toContain("Cisaprida");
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
