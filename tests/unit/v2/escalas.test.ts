// Fase 4: calculadoras com casos de referência tirados das tabelas publicadas (fontes em app/src/domain/escalas.ts).
// Cada limite é testado dos dois lados; os casos completos somam os pontos da tabela original.
import { describe, it, expect } from "vitest";
import { calcularCha2ds2, calcularCurb65, calcularHasBled, calcularImc, calcularNews2, pontosSpo2, ESCALAS, type DadosCha2ds2, type DadosCurb65, type DadosHasBled, type DadosNews2 } from "../../../app/src/domain/escalas";

describe("IMC (OMS, TRS 894)", () => {
  it("calcula peso/altura²", () => {
    expect(calcularImc(70, 175)!.imc).toBeCloseTo(22.86, 2);
    expect(calcularImc(100, 180)!.imc).toBeCloseTo(30.86, 2);
  });
  it.each([
    [18.4, "Baixo peso"], [18.5, "Peso normal"], [24.9, "Peso normal"], [25, "Pré-obesidade"], [29.9, "Pré-obesidade"],
    [30, "Obesidade classe I"], [34.9, "Obesidade classe I"], [35, "Obesidade classe II"], [39.9, "Obesidade classe II"], [40, "Obesidade classe III"],
  ])("IMC %s → %s", (imc, classe) => {
    // altura 1 m: o peso é o próprio IMC
    expect(calcularImc(imc, 100)!.classe).toBe(classe);
  });
  it("recusa valores impossíveis", () => {
    expect(calcularImc(0, 170)).toBeNull();
    expect(calcularImc(70, 0)).toBeNull();
    expect(calcularImc(NaN, 170)).toBeNull();
  });
});

const semCha: DadosCha2ds2 = { insuficienciaCardiaca: false, hipertensao: false, idade: 50, diabetes: false, avcAitTromboembolismo: false, doencaVascular: false, sexoFeminino: false };
describe("CHA2DS2-VASc (Lip 2010) e CHA2DS2-VA (ESC 2024)", () => {
  it("homem de 50 anos sem fatores: 0", () => {
    const r = calcularCha2ds2(semCha)!;
    expect([r.vasc, r.va]).toEqual([0, 0]);
    expect(r.recomendacaoVa).toMatch(/não indicada/);
  });
  it("idade: 64 → 0; 65 → 1; 74 → 1; 75 → 2", () => {
    expect(calcularCha2ds2({ ...semCha, idade: 64 })!.va).toBe(0);
    expect(calcularCha2ds2({ ...semCha, idade: 65 })!.va).toBe(1);
    expect(calcularCha2ds2({ ...semCha, idade: 74 })!.va).toBe(1);
    expect(calcularCha2ds2({ ...semCha, idade: 75 })!.va).toBe(2);
  });
  it("sexo feminino conta só no CHA2DS2-VASc", () => {
    const r = calcularCha2ds2({ ...semCha, sexoFeminino: true })!;
    expect([r.vasc, r.va]).toEqual([1, 0]);
  });
  it("máximo: 9 no CHA2DS2-VASc e 8 no CHA2DS2-VA", () => {
    const r = calcularCha2ds2({ insuficienciaCardiaca: true, hipertensao: true, idade: 80, diabetes: true, avcAitTromboembolismo: true, doencaVascular: true, sexoFeminino: true })!;
    expect([r.vasc, r.va]).toEqual([9, 8]);
    expect(r.criterios).toHaveLength(7);
  });
  it("recomendação ESC 2024: 1 → considerar (IIa); 2 → recomendada (I)", () => {
    expect(calcularCha2ds2({ ...semCha, hipertensao: true })!.recomendacaoVa).toMatch(/considerada.*IIa/);
    expect(calcularCha2ds2({ ...semCha, avcAitTromboembolismo: true })!.recomendacaoVa).toMatch(/recomendada.*classe I\)/);
  });
});

const semHas: DadosHasBled = { hipertensao: false, funcaoRenalAnormal: false, funcaoHepaticaAnormal: false, avc: false, hemorragia: false, inrLabil: false, idade: 60, farmacos: false, alcool: false };
describe("HAS-BLED (Pisters 2010)", () => {
  it("0 sem fatores; idade > 65 (66 conta, 65 não)", () => {
    expect(calcularHasBled(semHas)!.pontos).toBe(0);
    expect(calcularHasBled({ ...semHas, idade: 65 })!.pontos).toBe(0);
    expect(calcularHasBled({ ...semHas, idade: 66 })!.pontos).toBe(1);
  });
  it("máximo 9, com 1 ponto por letra (A e D valem até 2)", () => {
    const r = calcularHasBled({ hipertensao: true, funcaoRenalAnormal: true, funcaoHepaticaAnormal: true, avc: true, hemorragia: true, inrLabil: true, idade: 70, farmacos: true, alcool: true })!;
    expect(r.pontos).toBe(9);
  });
  it("limiar de risco alto ≥ 3", () => {
    expect(calcularHasBled({ ...semHas, hipertensao: true, avc: true })!.interpretacao).toMatch(/baixo a moderado/);
    expect(calcularHasBled({ ...semHas, hipertensao: true, avc: true, farmacos: true })!.interpretacao).toMatch(/alto/);
  });
});

const semCurb: DadosCurb65 = { confusao: false, ureia: 5, unidadeUreia: "mmol", frequenciaRespiratoria: 18, sistolica: 120, diastolica: 75, idade: 40 };
describe("CURB-65 (Lim 2003)", () => {
  it("0 sem critérios; mortalidade 1,5 % no grupo 0–1", () => {
    const r = calcularCurb65(semCurb)!;
    expect(r.pontos).toBe(0);
    expect(r.mortalidade).toBe("1,5 %");
  });
  it("limites: ureia > 7 mmol/L; FR ≥ 30; PAS < 90 ou PAD ≤ 60; idade ≥ 65", () => {
    expect(calcularCurb65({ ...semCurb, ureia: 7 })!.pontos).toBe(0);
    expect(calcularCurb65({ ...semCurb, ureia: 7.1 })!.pontos).toBe(1);
    expect(calcularCurb65({ ...semCurb, frequenciaRespiratoria: 29 })!.pontos).toBe(0);
    expect(calcularCurb65({ ...semCurb, frequenciaRespiratoria: 30 })!.pontos).toBe(1);
    expect(calcularCurb65({ ...semCurb, sistolica: 90 })!.pontos).toBe(0);
    expect(calcularCurb65({ ...semCurb, sistolica: 89 })!.pontos).toBe(1);
    expect(calcularCurb65({ ...semCurb, diastolica: 61 })!.pontos).toBe(0);
    expect(calcularCurb65({ ...semCurb, diastolica: 60 })!.pontos).toBe(1);
    expect(calcularCurb65({ ...semCurb, idade: 64 })!.pontos).toBe(0);
    expect(calcularCurb65({ ...semCurb, idade: 65 })!.pontos).toBe(1);
  });
  it("ureia em mg/dL: limiar 7 mmol/L ≈ 42 mg/dL", () => {
    expect(calcularCurb65({ ...semCurb, ureia: 42, unidadeUreia: "mg" })!.pontos).toBe(0);
    expect(calcularCurb65({ ...semCurb, ureia: 43, unidadeUreia: "mg" })!.pontos).toBe(1);
  });
  it("grupos de mortalidade: 2 → 9,2 %; 3–5 → 22 %", () => {
    expect(calcularCurb65({ ...semCurb, confusao: true, idade: 70 })!.mortalidade).toBe("9,2 %");
    const r = calcularCurb65({ confusao: true, ureia: 10, unidadeUreia: "mmol", frequenciaRespiratoria: 32, sistolica: 85, diastolica: 50, idade: 80 })!;
    expect(r.pontos).toBe(5);
    expect(r.mortalidade).toBe("22 %");
  });
});

const normal: DadosNews2 = { frequenciaRespiratoria: 16, spo2: 98, escala2: false, oxigenio: false, sistolica: 120, pulso: 70, consciencia: "A", temperatura: 37 };
const p = (d: Partial<DadosNews2>) => calcularNews2({ ...normal, ...d })!.pontos;
describe("NEWS2 (RCP 2017)", () => {
  it("parâmetros normais: 0", () => {
    const r = calcularNews2(normal)!;
    expect(r.pontos).toBe(0);
    expect(r.risco).toBe("baixo");
  });
  it.each([[8, 3], [9, 1], [11, 1], [12, 0], [20, 0], [21, 2], [24, 2], [25, 3]])("FR %s → %s", (fr, pts) => expect(p({ frequenciaRespiratoria: fr })).toBe(pts));
  it.each([[91, 3], [92, 2], [93, 2], [94, 1], [95, 1], [96, 0]])("SpO2 escala 1: %s %% → %s", (s, pts) => expect(pontosSpo2(s, false, false)).toBe(pts));
  it("SpO2 escala 2", () => {
    expect([83, 84, 85, 86, 87, 88, 92].map((s) => pontosSpo2(s, true, false))).toEqual([3, 2, 2, 1, 1, 0, 0]);
    expect(pontosSpo2(97, true, false)).toBe(0); // ≥ 93 % em ar ambiente
    expect([93, 94, 95, 96, 97].map((s) => pontosSpo2(s, true, true))).toEqual([1, 1, 2, 2, 3]);
  });
  it("oxigénio suplementar: +2", () => expect(p({ oxigenio: true })).toBe(2));
  it.each([[90, 3], [91, 2], [100, 2], [101, 1], [110, 1], [111, 0], [219, 0], [220, 3]])("PAS %s → %s", (s, pts) => expect(p({ sistolica: s })).toBe(pts));
  it.each([[40, 3], [41, 1], [50, 1], [51, 0], [90, 0], [91, 1], [110, 1], [111, 2], [130, 2], [131, 3]])("pulso %s → %s", (s, pts) => expect(p({ pulso: s })).toBe(pts));
  it.each([[35.0, 3], [35.1, 1], [36.0, 1], [36.1, 0], [38.0, 0], [38.1, 1], [39.0, 1], [39.1, 2]])("temperatura %s → %s", (t, pts) => expect(p({ temperatura: t })).toBe(pts));
  it("consciência CVPU: 3 e risco baixo-médio (parâmetro vermelho)", () => {
    const r = calcularNews2({ ...normal, consciencia: "CVPU" })!;
    expect(r.pontos).toBe(3);
    expect(r.vermelho).toBe(true);
    expect(r.risco).toBe("baixo-médio");
  });
  it("limiares agregados: 4 baixo; 5–6 médio; ≥ 7 alto", () => {
    expect(calcularNews2({ ...normal, frequenciaRespiratoria: 22, oxigenio: true })!.risco).toBe("baixo"); // 2 + 2
    expect(calcularNews2({ ...normal, frequenciaRespiratoria: 22, oxigenio: true, pulso: 95 })!.risco).toBe("médio"); // 5
    expect(calcularNews2({ ...normal, frequenciaRespiratoria: 26, oxigenio: true, pulso: 115 })!.risco).toBe("alto"); // 3 + 2 + 2
  });
});

describe("metadados", () => {
  it("cada escala tem versão, referência com ligação e limitações", () => {
    for (const e of ESCALAS) {
      expect(e.versao, e.id).toBeTruthy();
      expect(e.referencias.length, e.id).toBeGreaterThan(0);
      for (const r of e.referencias) expect(r.url, e.id).toMatch(/^https:\/\//);
      expect(e.limitacoes.length, e.id).toBeGreaterThan(0);
    }
  });
});
