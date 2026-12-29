// Simulação de valores-limite nas calculadoras (D58): 30 e 15 certos, pesos extremos, idosos, crianças, vírgula ou ponto, unidades trocadas.
import { describe, it, expect } from "vitest";
import { lerNumero } from "../../../app/src/domain/numero";
import { calcularRenal, escaloes, escaloesAplicaveis, valorImplausivel, type DadosRenais } from "../../../app/src/domain/renal";
import { f0 } from "../../../app/src/components/CalculadoraRenal";
import { calcularDosePeso } from "../../../app/src/domain/dosePeso";
import { calcularCurb65, calcularImc, calcularNews2 } from "../../../app/src/domain/escalas";

describe("leitura de números", () => {
  it.each([["1,5", 1.5], ["1.5", 1.5], [" 70 ", 70], ["1 200", 1200], ["1\u00a0200,5", 1200.5], ["3,250", 3.25], ["0,125", 0.125]])("«%s» lê-se %d", (s, n) => expect(lerNumero(s)).toBe(n));
  it.each(["", undefined, "1O0", "70kg", "-5", "1,2,3", "1.200,5", "12/8", "1e3", "abc"])("«%s» não se lê", (s) => expect(lerNumero(s)).toBeNaN());
  it("numa dose, «1.200» e «1,200» são ambíguos e não se leem; «0,125» lê-se", () => {
    expect(lerNumero("1.200", true)).toBeNaN();
    expect(lerNumero("1,200", true)).toBeNaN();
    expect(lerNumero("0,125", true)).toBe(0.125);
  });
});

const base: DadosRenais = { idade: 80, sexo: "M", peso: 70, creatinina: 1, unidade: "mg" };
describe("função renal: unidades e extremos", () => {
  it.each<[string, Partial<DadosRenais>, RegExp]>([
    ["creatinina em µmol/L escrita como mg/dL", { creatinina: 90 }, /unidade/],
    ["creatinina em mg/dL escrita como µmol/L", { creatinina: 0.9, unidade: "umol" }, /unidade/],
    ["altura em metros", { altura: 1.7 }, /centímetros/],
    ["peso em gramas", { peso: 70000 }, /quilogramas/],
    ["peso de criança", { peso: 12 }, /quilogramas/],
  ])("%s: não calcula e diz porquê", (_, d, msg) => {
    expect(calcularRenal({ ...base, ...d })).toBeNull();
    expect(valorImplausivel({ ...base, ...d })).toMatch(msg);
  });
  it("nunca dá um resultado negativo, infinito ou nulo dentro dos limites aceites", () => {
    for (const idade of [18, 65, 90, 120]) for (const sexo of ["M", "F"] as const) for (const peso of [20, 45, 100, 250, 400])
      for (const altura of [undefined, 120, 150, 200, 250]) for (const creatinina of [0.1, 1, 30]) for (const modoPeso of ["auto", "tbw", "ibw", "adj"] as const) {
        const r = calcularRenal({ idade, sexo, peso, altura, creatinina, unidade: "mg", modoPeso });
        if (r) { expect(r.cg).toBeGreaterThan(0); expect(Number.isFinite(r.cg) && Number.isFinite(r.tfge)).toBe(true); }
      }
  });
  it("a mesma creatinina em mg/dL e em µmol/L dá o mesmo resultado", () => {
    expect(calcularRenal({ ...base, creatinina: 88.4, unidade: "umol" })!.cg).toBeCloseTo(calcularRenal(base)!.cg, 9);
  });
});

describe("escalões nos limites certos", () => {
  it("o valor mostrado nunca passa para o escalão de cima", () => {
    expect([29.6, 29.97, 30, 30.4, 77.8, 14.5].map(f0)).toEqual(["29,6", "29,9", "30", "30", "78", "14,5"]);
  });
  const regra = (ir: string, v: number) => escaloesAplicaveis(escaloes(ir), { cg: v, tfge: v }).map((h) => h.escalao.texto);
  it.each([[31, "30–50: metade"], [30, "30–50: metade"], [29.99, "15–29: um quarto"], [15, "15–29: um quarto"], [14.99, "<15: evitar"]])("%d", (v, t) => expect(regra("30–50: metade; 15–29: um quarto; <15: evitar", v)).toEqual([t]));
  it("valor exato que a ficha não atribui a nenhum escalão fica no de menor função renal", () => {
    expect(regra("ClCr > 15 ml/min: sem ajuste; < 15 ml/min: contraindicado", 15)).toEqual(["< 15 ml/min: contraindicado"]);
    expect(regra("ClCr > 15 ml/min: sem ajuste; < 15 ml/min: contraindicado", 16)).toEqual(["ClCr > 15 ml/min: sem ajuste"]);
  });
  it("um intervalo em falta maior do que um valor continua sem destaque", () => expect(regra("<30: evitar; >50: sem ajuste", 40)).toEqual([]));
});

describe("dose por peso e escalas", () => {
  const d = { peso: 20, dosePorKg: 15, base: "toma" as const, tomasPorDia: 4, maxToma: NaN, maxDia: NaN, concentracao: NaN };
  it("respeita o máximo por toma e por dia ao mesmo tempo", () => {
    expect(calcularDosePeso({ ...d, peso: 100, maxToma: 1000, maxDia: 3000 })).toMatchObject({ toma: 750, dia: 3000, limitada: "dia" });
    expect(calcularDosePeso({ ...d, peso: 100, maxToma: 1000, maxDia: 4000 })).toMatchObject({ toma: 1000, dia: 4000, limitada: "toma" });
  });
  it("recusa peso em gramas e tomas não inteiras; aceita um recém-nascido", () => {
    expect(calcularDosePeso({ ...d, peso: 3250 })).toBeNull();
    expect(calcularDosePeso({ ...d, tomasPorDia: 2.5 })).toBeNull();
    expect(calcularDosePeso({ ...d, peso: 3.25 })!.toma).toBeCloseTo(48.75, 9);
  });
  it("TA em cmHg, SpO₂ em fração e altura em metros não dão pontuação", () => {
    const c = { confusao: false, ureia: 5, unidadeUreia: "mmol" as const, frequenciaRespiratoria: 16, sistolica: 120, diastolica: 80, idade: 50 };
    expect(calcularCurb65(c)!.pontos).toBe(0);
    expect(calcularCurb65({ ...c, sistolica: 12, diastolica: 8 })).toBeNull();
    expect(calcularCurb65({ ...c, sistolica: 80, diastolica: 120 })).toBeNull();
    const n = { frequenciaRespiratoria: 16, spo2: 98, escala2: false, oxigenio: false, sistolica: 120, pulso: 70, consciencia: "A" as const, temperatura: 37 };
    expect(calcularNews2(n)!.pontos).toBe(0);
    expect(calcularNews2({ ...n, spo2: 0.98 })).toBeNull();
    expect(calcularNews2({ ...n, sistolica: 12 })).toBeNull();
    expect(calcularImc(70, 1.7)).toBeNull();
  });
});
