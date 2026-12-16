import { describe, it, expect } from "vitest";
import { calcularRenal, escaloes, escalaoAplicavel } from "../../../app/src/domain/renal";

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
    const aplicavel = escalaoAplicavel(escaloes("TFGe 30–59"), r);
    if (r.tfge >= 30 && r.tfge < 60) expect(aplicavel?.valor).toBe(r.tfge);
    else expect(aplicavel).toBeNull();
  });
});
