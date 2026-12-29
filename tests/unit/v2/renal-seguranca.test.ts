import { describe, it, expect } from "vitest";
import { calcularRenal, escaloes, escaloesAplicaveis } from "../../../app/src/domain/renal";

const adulto = { idade: 65, sexo: "M" as const, peso: 75, altura: 175, creatinina: 1, unidade: "mg" as const };

describe("segurança da calculadora renal", () => {
  it("não calcula para menores de 18 anos nem para idades fora do intervalo", () => {
    expect(calcularRenal({ ...adulto, idade: 17 })).toBeNull();
    expect(calcularRenal({ ...adulto, idade: 0 })).toBeNull();
    expect(calcularRenal({ ...adulto, idade: 121 })).toBeNull();
  });
  it("recusa valores não finitos", () => {
    expect(calcularRenal({ ...adulto, peso: Infinity })).toBeNull();
    expect(calcularRenal({ ...adulto, creatinina: NaN })).toBeNull();
  });
  it.each(["TFGe 30–59", "TFG 30–59", "eGFR 30–59", "ClCr 30–59"])("interpreta o marcador renal em %s", (texto) => {
    const lista = escaloes(texto);
    expect(lista[0]?.min).toBe(30);
    expect(lista[0]?.max).toBeCloseTo(60, 2);
    expect(lista[0]?.usaTfg).toBe(texto.startsWith("TFG") || texto.startsWith("TFGe") || texto.startsWith("eGFR"));
  });
  it("aplica o escalão TFGe ao valor TFGe e não à ClCr", () => {
    const r = calcularRenal(adulto)!;
    const [aplicavel] = escaloesAplicaveis(escaloes("TFGe 30–59"), r);
    if (r.tfge >= 30 && r.tfge < 60) expect(aplicavel?.valor).toBe(r.tfge);
    else expect(aplicavel).toBeUndefined();
  });
});

describe("escalões: na dúvida não se destaca nada", () => {
  const regras = (ir: string, v: number) => escaloesAplicaveis(escaloes(ir), { cg: v, tfge: v }).map((h) => h.escalao.texto);
  const enoxaparina = "ClCr 50–80: sem ajuste; 15–29: profilaxia 20 mg 1×/dia; tratamento 1 mg/kg 1×/dia; STEMI <75 anos: 30 mg IV; ≥75 anos: sem bólus; <15: não recomendado.";
  it("a idade não é lida como função renal (enoxaparina)", () => {
    expect(regras(enoxaparina, 9)).toEqual(["<15: não recomendado."]);
    expect(regras(enoxaparina, 117)).toEqual([]);
  });
  it("mostra todas as regras do escalão, não só a primeira (enoxaparina)", () => {
    expect(regras(enoxaparina, 24)).toEqual(["15–29: profilaxia 20 mg 1×/dia", "tratamento 1 mg/kg 1×/dia", "STEMI <75 anos: 30 mg IV", "≥75 anos: sem bólus"]);
  });
  it.each(["em IR grave, considerar <100 mg/dia", "IR: reduzir a dose em 25–50%", "creatinina >5 mg/dL: perfusão lenta", "Adultos ≥25 kg", "crianças de 1–13 anos", "creatinina ≥250 µmol/L: evitar", "PAS <100 mmHg"])("«%s» não tem limite renal", (t) => {
    expect(escaloes(t)[0]!.min).toBeNull();
  });
  it.each([["ClCr 30-<50 ml/min: A", 30, 49], ["ClCr ≥ 50 a < 80 ml/min: A", 50, 79], ["60 > ClCr ≥ 30 ml/min: A", 30, 59], ["ClCr < 50-30 ml/min: A", 30, 49], ["ClCr 60 - 40 ml/min: A", 40, 60], ["ClCr > 30 e < 80 ml/min: A", 31, 79]] as const)("lê o intervalo «%s»", (t, de, a) => {
    for (const v of [de, a]) expect(regras(t, v)).toEqual([t]);
    for (const v of [de - 1, a + 1]) expect(regras(t, v)).toEqual([]);
  });
  it("valor entre dois escalões fica no de menor função renal", () => {
    expect(regras("ClCr >30: dose habitual; 15–30: metade", 30.6)).toEqual(["15–30: metade"]);
  });
  it("um aparte entre parênteses com «;» não cria escalões próprios", () => {
    expect(regras("<50: não usar. Esquema anterior (24/24 h se ≥60; 36/36 h se 40–59) não consta do RCM", 45)).toEqual(["<50: não usar"]);
  });
  it("uma condição renal que não se sabe ler não continua o escalão anterior", () => {
    expect(regras("ClCr <30: evitar; ClCr superior a 60 ml/min: 200 mg", 20)).toEqual(["ClCr <30: evitar"]);
  });
});
