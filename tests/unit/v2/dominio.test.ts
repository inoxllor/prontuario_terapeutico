// Testes da lógica clínica da v2 (app/src/domain). Os casos de referência são os mesmos da v1 (TESTING.md),
// para garantir que a migração não altera resultados.
import { TOTAL_FICHAS } from "../../total-fichas.mjs";
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import vm from "node:vm";
import { calcularRenal, escaloes, escaloesAplicaveis } from "../../../app/src/domain/renal";
import { interacoesDeAcom, verificarInteracoes } from "../../../app/src/domain/interacoes";
import { viasDe } from "../../../app/src/domain/vias";
import { normalizarFicha } from "../../../app/src/services/dados";
import { pesquisar } from "../../../app/src/services/pesquisa";
import type { Classificacao, FichaV1 } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { extrairBase, extrairPT } from "../../../scripts/lib/dados.mjs";

const html = readFileSync(new URL("../../../index.html", import.meta.url), "utf8");
const todas: FichaV1[] = [...extrairBase(html)];
for (const f of readdirSync(new URL("../../../edicao/", import.meta.url)).filter((n) => n.endsWith(".json")).sort())
  todas.push(...JSON.parse(readFileSync(new URL(`../../../edicao/${f}`, import.meta.url), "utf8")));
const fichas = todas.map((x) => normalizarFicha(x)!).filter(Boolean);
const porId = (id: string) => { const f = fichas.find((d) => d.id === id); if (!f) throw new Error(id); return f; };

describe("calculadora renal (paridade com a v1)", () => {
  it("H 60 a, 70 kg, Cr 1,0 mg/dL → CG 78, CKD-EPI 2021 86 (G2)", () => {
    const r = calcularRenal({ idade: 60, sexo: "M", peso: 70, creatinina: 1.0, unidade: "mg" })!;
    expect(Math.round(r.cg)).toBe(78);
    expect(r.cg).toBeCloseTo((80 * 70) / 72, 6);
    expect(Math.round(r.tfge)).toBe(86);
    expect(r.estadio).toBe("G2");
    expect(r.motivoPeso).toBe("peso real (sem altura)");
  });
  it("M 50 a, 60 kg, Cr 53,04 µmol/L → CG 106, CKD-EPI 2021 109", () => {
    const r = calcularRenal({ idade: 50, sexo: "F", peso: 60, creatinina: 53.04, unidade: "umol" })!;
    expect(Math.round(r.cg)).toBe(106);
    expect(Math.round(r.tfge)).toBe(109);
  });
  it("H 80 a, 60 kg, Cr 2,0 mg/dL → CKD-EPI 2021 33 (G3b)", () => {
    const r = calcularRenal({ idade: 80, sexo: "M", peso: 60, creatinina: 2.0, unidade: "mg" })!;
    expect(Math.round(r.tfge)).toBe(33);
    expect(r.estadio).toBe("G3b");
  });
  it("com altura: peso ajustado quando o peso real é >120% do ideal", () => {
    // H 170 cm: ideal = 50 + 0,91 × 17,6 = 66,0 kg; 90 kg > 79,2 → ajustado = 66,0 + 0,4 × 24,0 = 75,6 kg
    const r = calcularRenal({ idade: 60, sexo: "M", peso: 90, altura: 170, creatinina: 1.0, unidade: "mg" })!;
    expect(r.pesoIdeal).toBeCloseTo(66.016, 3);
    expect(r.pesoAjustado).toBeCloseTo(75.6096, 3);
    expect(r.motivoPeso).toMatch(/ajustado/);
    expect(Math.round(r.cg)).toBe(84);
    expect(r.superficie).toBeCloseTo(Math.sqrt((170 * 90) / 3600), 6);
  });
  it("arredondamento da creatinina só afeta o Cockcroft-Gault", () => {
    const sem = calcularRenal({ idade: 85, sexo: "F", peso: 50, creatinina: 0.6, unidade: "mg" })!;
    const com = calcularRenal({ idade: 85, sexo: "F", peso: 50, creatinina: 0.6, unidade: "mg", arredondar: true })!;
    expect(com.cg).toBeCloseTo(sem.cg * 0.6, 6);
    expect(com.tfge).toBe(sem.tfge);
  });
  it("dados incompletos ou inválidos → sem resultado", () => {
    expect(calcularRenal({ idade: NaN, sexo: "M", peso: 70, creatinina: 1, unidade: "mg" })).toBeNull();
    expect(calcularRenal({ idade: 60, sexo: "M", peso: 70, creatinina: 0, unidade: "mg" })).toBeNull();
    expect(calcularRenal({ idade: 60, sexo: "M", peso: -1, creatinina: 1, unidade: "mg" })).toBeNull();
  });
});

describe("escalões de ajuste renal", () => {
  it("lê os escalões da metformina e escolhe o de TFG 30–44 para TFGe 33", () => {
    const lista = escaloes(porId("metformina").ir);
    expect(lista.every((e) => e.usaTfg)).toBe(true);
    const r = calcularRenal({ idade: 80, sexo: "M", peso: 60, creatinina: 2.0, unidade: "mg" })!;
    expect(escaloesAplicaveis(lista, r)[0]?.escalao.texto).toMatch(/30–44/);
  });
  it("função renal normal: nenhum escalão (a interface avisa que isso não dispensa o RCM)", () => {
    const r = calcularRenal({ idade: 30, sexo: "M", peso: 80, creatinina: 0.8, unidade: "mg" })!;
    expect(escaloesAplicaveis(escaloes(porId("metformina").ir), r)).toEqual([]);
  });
  it("formatos <, ≤, ≥ e intervalos", () => {
    const l = escaloes("ClCr 30–49: metade; <30: evitar; ≥50: sem ajuste");
    expect(l.map((e) => [e.min, e.max])).toEqual([[30, 49.999], [0, 29.999], [50, 1e9]]);
    expect(l.every((e) => !e.usaTfg)).toBe(true);
  });
  it("usa os limites da condição renal e não o intervalo de administração (famotidina)", () => {
    const [e] = escaloes(porId("famotidina").ir);
    expect([e!.min, e!.max]).toEqual([0, 49.999]);
    const r = calcularRenal({ idade: 80, sexo: "M", peso: 60, creatinina: 2.0, unidade: "mg" })!;
    expect(escaloesAplicaveis(escaloes(porId("famotidina").ir), r)[0]?.escalao.texto).toContain("<50");
  });
  it("não lê a idade como limite renal (oseltamivir: «adultos e ≥13 anos: ClCr 31–60»)", () => {
    const [e] = escaloes(porId("oseltamivir").ir);
    expect([e!.min, e!.max]).toEqual([31, 60.999]);
    const r = calcularRenal({ idade: 80, sexo: "M", peso: 60, creatinina: 2.0, unidade: "mg" })!;
    expect(escaloesAplicaveis(escaloes(porId("oseltamivir").ir), r)[0]?.escalao.texto).toContain("11–30");
  });
  it("um segmento que começa pelo limite mantém esse limite (paracetamol: «<10: … (ClCr >50: 4 h)»)", () => {
    const l = escaloes("<10: intervalo mínimo de 8 h (ClCr >50: 4 h)");
    expect([l[0]!.min, l[0]!.max]).toEqual([0, 9.999]);
    const [p] = escaloes("IR <10: intervalo mínimo de 8 h (ClCr >50: 4 h)");
    expect([p!.min, p!.max]).toEqual([0, 9.999]);
    const [h] = escaloes("adultos e ≥13 anos (ClCr 31–60): dose A; ClCr 11–30: dose B");
    expect([h!.min, h!.max]).toEqual([31, 60.999]);
  });
});

describe("interações (paridade com a v1)", () => {
  it("deteta sinvastatina + gemfibrozil nos dois sentidos, sem duplicar o mesmo efeito", () => {
    const a = verificarInteracoes([porId("sinvastatina"), porId("gemfibrozil")]);
    expect(a.length).toBeGreaterThan(0);
    expect(a[0]!.interacao[2]).toBe(3);
    const chaves = a.map((x) => [x.a.id, x.b.id].sort().join("|") + x.interacao[1]);
    expect(new Set(chaves).size).toBe(chaves.length);
  });
  it("corresponde por classe (tag)", () => {
    const a: FichaV1 = { id: "x", dci: "X", grupo: 1, int: [["aine", "efeito de teste", 2]] };
    const b: FichaV1 = { id: "y", dci: "Y", grupo: 9, int: [], tags: "aine" };
    expect(interacoesDeAcom(a, b)).toHaveLength(1);
    expect(interacoesDeAcom(b, a)).toHaveLength(0);
  });
  it("ordena os alertas do mais grave para o menos grave", () => {
    const a = verificarInteracoes(["sinvastatina", "gemfibrozil", "ciclosporina", "verapamilo", "atenolol"].map(porId));
    const g = a.map((x) => x.interacao[2]);
    expect(g).toEqual([...g].sort((p, q) => q - p));
  });
});

describe("vias de administração", () => {
  it("v1 e v2 deduzem exatamente as mesmas vias em todas as fichas", () => {
    const linha = html.split("\n").find((l) => l.startsWith("const VIAS_RE="))!;
    const fn = html.split("\n").find((l) => l.startsWith("function viasDe("))!;
    const v1 = vm.runInNewContext(`${linha}\n${fn}\nviasDe`) as (d: object) => { v: string[]; ded: boolean };
    for (const d of todas) expect(viasDe(d).vias, d.id).toEqual(v1(d).v);
  });
  it("só deduz o que o texto diz e marca como deduzido", () => {
    expect(viasDe({ apres: "comp. 500 mg; sol. inj. 1 g", pos: "500 mg 8/8 h PO ou 1 g IV" })).toEqual({ vias: ["PO", "IV"], deduzidas: true });
    expect(viasDe({ apres: "pó e solvente p/ sol. inj.", pos: "" }).vias).toEqual([]);
    // D64: o PO da pré-medicação não é via de um medicamento só injetável.
    expect(viasDe({ apres: "Concentrado para solução para perfusão 6 mg/ml", pos: "175 mg/m² IV. Pré-medicação: dexametasona 20 mg PO" }).vias).toEqual(["IV"]);
    expect(viasDe({ apres: "Solução injetável; Comprimido 10 mg", pos: "10 mg PO" }).vias).toEqual(["PO"]);
  });
  it("o campo vias da ficha prevalece", () => {
    expect(viasDe({ vias: "IM, SC", apres: "comp." })).toEqual({ vias: ["IM", "SC"], deduzidas: false });
  });
});

describe("dados importados", () => {
  it("rejeita ligações RCM que não são https e interações mal formadas", () => {
    const f = normalizarFicha({ dci: "Teste", rcm: "javascript:alert(1)", int: [["a", "b", 9], ["c", "d", 2], "x"] })!;
    expect(f.rcm).toBeUndefined();
    expect(f.int).toEqual([["c", "d", 2]]);
    expect(f.id).toBe("teste");
  });
  it("ignora objetos sem DCI", () => {
    expect(normalizarFicha({ id: "x" })).toBeNull();
    expect(normalizarFicha(null)).toBeNull();
  });
  it("lê todas as fichas sem perder nenhuma", () => {
    expect(new Set(fichas.map((f) => f.id)).size).toBe(TOTAL_FICHAS);
  });
});

describe("pesquisa", () => {
  const c: Classificacao = { grupos: { "8": "Hormonas e doenças endócrinas" }, ...extrairPT(html), revisaoBase: null };
  it("encontra por DCI, marca, sem acentos, e exige todas as palavras", () => {
    expect(pesquisar(fichas, c, "metformina").map((f) => f.id)).toContain("metformina");
    expect(pesquisar(fichas, c, "Risidon").map((f) => f.id)).toContain("metformina");
    expect(pesquisar(fichas, c, "acido valproico").map((f) => f.id)).toContain("acido-valproico");
    expect(pesquisar(fichas, c, "metformina xyzxyz")).toHaveLength(0);
  });
});
