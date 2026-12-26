// Fase 3: modelo de alerta (3.1), duplicações terapêuticas (3.2) e casos de referência (3.5, aprovados pelo RG a 20-12-2026).
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { normalizarAtc, normalizarFicha } from "../../../app/src/services/dados";
import { alertasInteracao, duplicacoes, textoMotivo, CLASSES_DUPLICACAO } from "../../../app/src/domain/verificador";
import type { DadosAtc, FichaV1 } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { extrairBase } from "../../../scripts/lib/dados.mjs";

const raiz = new URL("../../../", import.meta.url);
const brutas: unknown[] = [...extrairBase(readFileSync(new URL("index.html", raiz), "utf8"))];
for (const f of readdirSync(new URL("edicao/", raiz)).filter((n) => n.endsWith(".json")).sort())
  brutas.push(...JSON.parse(readFileSync(new URL(`edicao/${f}`, raiz), "utf8")));
const porId = new Map<string, FichaV1>();
for (const x of brutas) { const f = normalizarFicha(x); if (f) porId.set(f.id, f); }
const ficha = (id: string) => { const f = porId.get(id); if (!f) throw new Error(`sem ficha ${id}`); return f; };
const atc = normalizarAtc(JSON.parse(readFileSync(new URL("atc.json", raiz), "utf8")))!;

const sintetica = (id: string, extra: Partial<FichaV1> = {}): FichaV1 => ({ id, dci: id, grupo: 1, int: [], ...extra });
const atcSint = (m: Record<string, string[]>): DadosAtc => ({
  fonte: { titulo: "t", url: "https://x", obtidoEm: "2026-01-01" }, cruzamento: { titulo: "t", url: "https://x", obtidoEm: "2026-01-01" },
  estado: "nao-validada", fichas: Object.fromEntries(Object.entries(m).map(([k, v]) => [k, { codigos: v, nomes: v, ema: [], concordaEma: null }])),
});

describe("3.1 modelo de alerta", () => {
  it("efeito → consequência, sem alterar o texto; mecanismo e recomendação ficam por preencher", () => {
    const [a] = alertasInteracao([ficha("sinvastatina"), ficha("claritromicina")]);
    expect(a!.consequencia).toEqual({ valor: ficha("sinvastatina").int.find((i) => /claritromicina|cyp3a4/i.test(i[0]))![1], proveniencia: "nao-validada" });
    expect(a!.mecanismo.valor).toBeNull();
    expect(a!.recomendacao.valor).toBeNull();
    expect(a!.fonte.titulo).toMatch(/^Ficha de Sinvastatina \(não validada contra o RCM\)$/);
  });
  it("gravidade 3/2/1 → grave/moderada/ligeira; ordenado do mais grave", () => {
    const f = sintetica("x", { int: [["y", "efeito 1", 1], ["y", "efeito 3", 3], ["y", "efeito 2", 2]] });
    expect(alertasInteracao([f, sintetica("y")]).map((a) => a.gravidade)).toEqual(["grave", "moderada", "ligeira"]);
  });
  it("efeito vazio → consequência null (mostrada como não disponível)", () => {
    const f = sintetica("x", { int: [["y", "  ", 2]] });
    expect(alertasInteracao([f, sintetica("y")])[0]!.consequencia.valor).toBeNull();
  });
  it("dá os mesmos pares que o verificador da v1", async () => {
    const { verificarInteracoes } = await import("../../../app/src/domain/interacoes");
    const sel = ["sinvastatina", "gemfibrozil", "ciclosporina", "verapamilo", "atenolol"].map(ficha);
    const v1 = verificarInteracoes(sel).map((a) => `${a.a.id}|${a.b.id}|${a.interacao[1]}`).sort();
    const v2 = alertasInteracao(sel).map((a) => `${a.a.id}|${a.b.id}|${a.consequencia.valor}`).sort();
    expect(v2).toEqual(v1);
  });
});

describe("contraindicações do RCM: arteméter + lumefantrina (26-12-2026)", () => {
  // um exemplo por grupo contraindicado: QT, neuroléptico, tricíclico, CYP2D6 e indutor forte do CYP3A4
  for (const id of ["amiodarona", "fluconazol", "haloperidol", "olanzapina", "pimozida", "amitriptilina", "clomipramina", "metoprolol", "flecainida", "rifampicina", "hipericao"])
    it(`com ${id}: alerta grave`, () => {
      expect(alertasInteracao([ficha("artemeter-lumefantrina"), ficha(id)])[0]?.gravidade).toBe("grave");
    });
});

describe("etiqueta qt (D43)", () => {
  const comEtiqueta = [...porId.values()].filter((f) => (f.tags ?? "").split(",").some((t) => t.trim() === "qt"));
  it("dois fármacos com a etiqueta dão sempre alerta, por qualquer ordem", () => {
    expect(comEtiqueta.length).toBeGreaterThanOrEqual(90);
    const falhas: string[] = [];
    comEtiqueta.forEach((a, n) => comEtiqueta.slice(n + 1).forEach((b) => {
      if (!alertasInteracao([a, b]).length || !alertasInteracao([b, a]).length) falhas.push(`${a.id} + ${b.id}`);
    }));
    expect(falhas).toEqual([]);
  });
  it("gravidade 3 quando a fonte de um dos dois contraindica a associação", () => {
    for (const id of ["ziprasidona", "pimozida", "sertindol", "sulpirida", "saquinavir", "efavirenz", "mequitazina", "mizolastina"])
      expect(alertasInteracao([ficha(id), ficha("ofloxacina")])[0]?.gravidade, id).toBe("grave");
    expect(alertasInteracao([ficha("sertralina"), ficha("donepezilo")])[0]?.gravidade).toBe("moderada");
  });
  it("diuréticos que causam hipocaliemia avisam sem levar a etiqueta", () => {
    for (const id of ["furosemida", "xipamida", "perindopril-indapamida", "losartan-hidroclorotiazida"]) {
      expect(comEtiqueta.map((f) => f.id)).not.toContain(id);
      expect(alertasInteracao([ficha(id), ficha("ofloxacina")]).some((a) => /hipocaliemia/.test(a.consequencia.valor ?? "")), id).toBe(true);
    }
  });
});

describe("3.2 duplicações terapêuticas", () => {
  it("mesma substância (ATC de 5.º nível)", () => {
    const d = duplicacoes([sintetica("a"), sintetica("b")], atcSint({ a: ["N04BA02"], b: ["N04BA02"] }));
    expect(d[0]!.motivos).toEqual([{ tipo: "substancia", atc: "N04BA02" }]);
  });
  it("mesmo subgrupo químico ATC (4.º nível), sem repetir quando já é a mesma substância", () => {
    expect(duplicacoes([sintetica("a"), sintetica("b")], atcSint({ a: ["C09AA05"], b: ["C09AA02"] }))[0]!.motivos).toEqual([{ tipo: "atc4", atc: "C09AA" }]);
  });
  it("subgrupos 'outros' (terminados em X) não contam", () => {
    expect(duplicacoes([sintetica("a"), sintetica("b")], atcSint({ a: ["N03AX14"], b: ["N03AX09"] }))).toEqual([]);
  });
  it("mesma classe só se estiver na lista fechada", () => {
    expect(duplicacoes([sintetica("a", { tags: "aine" }), sintetica("b", { tags: "AINE, qt" })])[0]!.motivos).toEqual([{ tipo: "classe", classe: "aine" }]);
    expect(duplicacoes([sintetica("a", { tags: "qt, sedativo" }), sintetica("b", { tags: "qt, sedativo" })])).toEqual([]);
  });
  it("fichas novas do utilizador não herdam o ATC da ficha base", () => {
    const nova = { ...sintetica("a"), origem: "novo" } as FichaV1;
    expect(duplicacoes([nova, sintetica("b")], atcSint({ a: ["C09AA05"], b: ["C09AA02"] }))).toEqual([]);
  });
  it("sem atc.json continua a usar as classes", () => {
    expect(duplicacoes([ficha("ibuprofeno"), ficha("naproxeno")], null)[0]!.motivos.map(textoMotivo)).toEqual(["mesma classe (aine)"]);
  });
  it("as classes da lista existem nas etiquetas das fichas", () => {
    const tags = new Set([...porId.values()].flatMap((f) => String(f.tags ?? "").split(",").map((t) => t.trim().toLowerCase())));
    for (const c of CLASSES_DUPLICACAO) expect(tags.has(c), c).toBe(true);
  });
});

/**
 * 3.5 Casos de referência: resultado atual do verificador com os dados das fichas.
 * Aprovados pelo RG a 20-12-2026 (docs/revisoes/interacoes-2026-12-11.md). Se uma ficha mudar, o teste avisa.
 * [ficha 1, ficha 2, gravidade mais alta esperada ou null, motivos de duplicação]
 */
const CASOS: [string, string, string | null, string[]][] = [
  ["varfarina", "ibuprofeno", "moderada", []],
  ["varfarina", "amiodarona", "grave", []],
  ["sinvastatina", "claritromicina", "grave", []],
  ["sinvastatina", "gemfibrozil", "grave", []],
  ["ramipril", "espironolactona", "moderada", []],
  ["sildenafil", "dinitrato-de-isossorbida", "grave", []],
  ["clopidogrel", "omeprazol", "moderada", []],
  ["metotrexato", "cotrimoxazol", "grave", []],
  ["linezolida", "sertralina", "grave", []],
  ["tramadol", "sertralina", "grave", []],
  ["digoxina", "amiodarona", "grave", []],
  ["alopurinol", "azatioprina", "grave", []],
  ["litio", "ibuprofeno", "grave", []],
  ["ramipril", "losartan", "grave", []],
  ["apixabano", "enoxaparina", "grave", ["mesma classe (anticoagulante)"]],
  ["acido-acetilsalicilico", "clopidogrel", "moderada", ["mesmo subgrupo químico ATC (B01AC)"]],
  ["ibuprofeno", "naproxeno", null, ["mesmo subgrupo químico ATC (M01AE)", "mesma classe (aine)"]],
  ["ramipril", "enalapril", null, ["mesmo subgrupo químico ATC (C09AA)", "mesma classe (ieca)"]],
  ["levodopa-carbidopa", "levodopa-benserazida", null, ["mesma substância (ATC N04BA02)"]],
  ["paracetamol", "amoxicilina", null, []],
];

describe("3.5 casos de referência (aprovados pelo RG)", () => {
  it.each(CASOS)("%s + %s", (a, b, grav, dup) => {
    const sel = [ficha(a), ficha(b)];
    expect(alertasInteracao(sel)[0]?.gravidade ?? null).toBe(grav);
    expect(duplicacoes(sel, atc).flatMap((d) => d.motivos.map(textoMotivo))).toEqual(dup);
  });
});
