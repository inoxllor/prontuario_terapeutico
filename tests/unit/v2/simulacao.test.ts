// Melhorias da simulação de consulta (D53) e sinónimos aceites pelo RG (D54).
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { calcularDosePeso, type DadosDosePeso } from "../../../app/src/domain/dosePeso";
import { encontrarPorNome, marcasLimpas, nomesDistintos } from "../../../app/src/domain/nomes";
import { extrairNotas, linhasPosologia, MARCA_NOTA, reporNotas } from "../../../app/src/domain/posologia";
import { sinonimoDe } from "../../../app/src/domain/sinonimos";
import { Pesquisa } from "../../../app/src/services/pesquisa";
import type { Classificacao, FichaV1 } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { extrairBase } from "../../../scripts/lib/dados.mjs";
import { normalizarFicha } from "../../../app/src/services/dados";
import sinonimos from "../../../sinonimos.json";

const ficha = (id: string, dci: string, mais: Partial<FichaV1> = {}): FichaV1 => ({ id, dci, grupo: 1, ...mais }) as unknown as FichaV1;
const dir = new URL("../../../edicao/", import.meta.url);
const brutas: unknown[] = [...extrairBase(readFileSync(new URL("../../../index.html", import.meta.url), "utf8")),
  ...readdirSync(dir).filter((f) => f.endsWith(".json")).sort().flatMap((f) => JSON.parse(readFileSync(new URL(f, dir), "utf8")))];
const todas = [...new Map(brutas.map((x) => normalizarFicha(x) as FichaV1).map((f) => [f.id, f])).values()];
const atc = JSON.parse(readFileSync(new URL("../../../atc.json", import.meta.url), "utf8"));
const c = { grupos: {}, subs: {}, dci: {}, revisaoBase: null } as unknown as Classificacao;

describe("dose por peso", () => {
  const d: DadosDosePeso = { peso: 20, dosePorKg: 15, base: "toma", tomasPorDia: 4, maxToma: NaN, maxDia: NaN, concentracao: NaN };
  it("por toma, por dia e volume", () => {
    expect(calcularDosePeso(d)).toMatchObject({ toma: 300, dia: 1200, volume: null, semMaximo: true, limitada: null });
    expect(calcularDosePeso({ ...d, dosePorKg: 60, base: "dia", concentracao: 40 })).toMatchObject({ toma: 300, dia: 1200, volume: 7.5 });
  });
  it("respeita os dois máximos", () => {
    expect(calcularDosePeso({ ...d, peso: 80, maxToma: 1000 })).toMatchObject({ toma: 1000, limitada: "toma", semMaximo: false });
    expect(calcularDosePeso({ ...d, peso: 80, maxToma: 1000, maxDia: 3000 })).toMatchObject({ toma: 750, dia: 3000, limitada: "dia" });
  });
  it("sem dados válidos não calcula", () => {
    for (const x of [{ peso: NaN }, { peso: 0 }, { peso: 700 }, { dosePorKg: -1 }, { tomasPorDia: NaN }, { tomasPorDia: 2.5 }]) expect(calcularDosePeso({ ...d, ...x })).toBeNull();
  });
});

describe("nomes", () => {
  const L = [ficha("a", "Fluticasona", { pos: "Asma: inalatória.", vias: ["inalatória"] } as never), ficha("b", "Paracetamol", { marcas: "Ben-u-ron, Panadol [Infomed, 21-12-2026; não validado]" }), ficha("c", "Paracetamol + cafeína", { marcas: "Panadol Extra" })];
  it("as marcas perdem só a nota de proveniência", () => expect(marcasLimpas(L[1]!.marcas)).toBe("Ben-u-ron, Panadol"));
  it("encontra pela marca, pelo nome completo antes do início, e nada quando não existe", () => {
    expect(encontrarPorNome(L, "ben-u-ron").map((f) => f.id)).toEqual(["b"]);
    expect(encontrarPorNome(L, "paracetamol").map((f) => f.id)).toEqual(["b"]);
    expect(encontrarPorNome(L, "panadol").map((f) => f.id)).toEqual(["b", "c"]);
    expect(encontrarPorNome(L, "inexistente")).toEqual([]);
  });
  it("todas as fichas publicadas ficam com um nome; nomes únicos não mudam", () => {
    const n = nomesDistintos(todas);
    const vezes = new Map<string, number>();
    for (const f of todas) vezes.set(f.dci, (vezes.get(f.dci) ?? 0) + 1);
    for (const f of todas) { expect(n.get(f.id)).toContain(f.dci); }
    expect(todas.filter((f) => vezes.get(f.dci) === 1 && !n.get(f.id)!.startsWith(f.dci))).toEqual([]);
  });
});

describe("nomes correntes e ordem das sugestões (D68)", () => {
  const nomes = nomesDistintos(todas);
  const dcis = (t: string) => encontrarPorNome(todas, t, nomes).map((f) => f.dci);
  const p = new Pesquisa(todas, c, atc);
  const primeiro = (q: string) => p.sugerir(q)[0]?.ficha.dci;
  it("o verificador aceita sinónimos e associações por outra ordem", () => {
    expect(dcis("cotrimoxazol")).toEqual(["Sulfametoxazol + trimetoprim"]);
    expect(dcis("trimetoprim + sulfametoxazol")).toEqual(["Sulfametoxazol + trimetoprim"]);
    expect(dcis("valproato de sódio")).toEqual(["Ácido valpróico"]);
    expect(dcis("epinefrina")).toEqual(["Adrenalina"]);
  });
  it("uma classe, uma indicação ou um nome desconhecido não juntam nada", () => {
    for (const t of ["IBP", "AINE", "HTA", "dronedarona"]) expect(dcis(t)).toEqual([]);
  });
  it("«valproato» sozinho não escolhe entre os sais", () => expect(dcis("valproato")).toEqual(["Valproato semisódico"]));
  it("o nome completo de cada ficha continua a encontrar essa ficha", () => {
    expect(todas.filter((f) => !encontrarPorNome(todas, nomes.get(f.id)!, nomes).some((x) => x.id === f.id)).map((f) => f.id)).toEqual([]);
  });
  it("o próprio fármaco vem antes das associações e das marcas que o referem", () => {
    for (const d of ["Paracetamol", "Metformina", "Omeprazol", "Morfina"]) {
      expect(primeiro(d)).toBe(d);
      expect(p.procurar(d).fichas[0]!.dci).toBe(d);
    }
    expect(primeiro("trimetoprim sulfametoxazol")).toBe("Sulfametoxazol + trimetoprim");
    expect(primeiro("valproato de sódio")).toBe("Ácido valpróico");
  });
});

describe("notas de rodapé da posologia", () => {
  it("passa a nota para rodapé e deixa parênteses com doses na linha", () => {
    const r = extrairNotas(["Dor: 500 mg (não consta do RCM; confirmar), máx. 3 g (confirmar se 4 g)."]);
    expect(r.notas).toEqual([" (não consta do RCM; confirmar)"]);
    expect(r.textos[0]).toContain("(confirmar se 4 g)");
  });
  it("em todas as fichas: nenhum texto se perde e nenhuma nota leva um número de dose", () => {
    let n = 0;
    for (const f of todas) for (const v of [f.pos, f.ped]) {
      const linhas = linhasPosologia(v).map((l) => JSON.stringify(l));
      const r = extrairNotas(linhas);
      expect(r.textos.map((t) => reporNotas(t, r.notas))).toEqual(linhas);
      expect(linhas.join("")).not.toMatch(MARCA_NOTA);
      n += r.notas.length;
      for (const x of r.notas) if (!/versão anterior da ficha/i.test(x)) expect(x.replace(/RCM\s+\d(\.\d)?/g, "")).not.toMatch(/\d/);
    }
    expect(n).toBeGreaterThan(0);
  });
});

describe("sinónimos e siglas", () => {
  const p = new Pesquisa(todas, c, atc);
  const primeiros = (q: string) => p.sugerir(q).map((s) => s.ficha.dci);
  it("cada fármaco e cada classe da lista encontra pelo menos uma ficha", () => {
    const semFicha = [...sinonimos.farmacos.map((x) => (x[0] as string[])[0]!), ...sinonimos.classes.map((x) => x.termos[0]!)]
      .filter((t) => !todas.some((f) => sinonimoDe(t)!.serve!(f.dci, atc.fichas[f.id]?.codigos ?? [])));
    expect(semFicha).toEqual([]);
  });
  it("nenhum termo está em duas entradas", () => {
    const t = [...sinonimos.farmacos.flatMap((x) => x[0] as string[]), ...sinonimos.classes.flatMap((x) => x.termos), ...sinonimos.indicacoes.flat()].map((x) => x.toLowerCase());
    expect(t.filter((x, i) => t.indexOf(x) !== i)).toEqual([]);
  });
  it("MTX dá metotrexato; HBPM dá só heparinas de baixo peso molecular; HBP não", () => {
    expect(primeiros("MTX")[0]).toMatch(/^Metotrexato/);
    expect(p.sugerir("MTX")[0]!.motivo).toContain("Metotrexato");
    // depois das heparinas podem vir fichas que falam delas nas indicações (protamina)
    const hbpm = p.sugerir("HBPM").filter((s) => s.motivo).map((s) => s.ficha.dci);
    expect(hbpm).toEqual(primeiros("HBPM").slice(0, hbpm.length));
    expect(hbpm.length).toBeGreaterThan(0);
    for (const d of hbpm) expect(d).toMatch(/parina/);
    for (const d of primeiros("HBP")) expect(d).not.toMatch(/parina/);
  });
  it("só com o termo inteiro", () => { expect(sinonimoDe("mt")).toBeNull(); expect(sinonimoDe("mtx 10")).toBeNull(); });
  it("a sigla e o nome da indicação dão as mesmas fichas", () => {
    const ids = (q: string) => p.procurar(q).fichas.map((f) => f.id);
    const itu = new Set(ids("ITU"));
    expect(ids("infeção urinária").filter((i) => !itu.has(i))).toEqual([]);
  });
});
