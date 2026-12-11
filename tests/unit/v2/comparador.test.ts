// Tarefa 4.3: comparador de 2–3 medicamentos.
import { describe, it, expect } from "vitest";
import { CAMPOS_COMPARACAO, MAX_COMPARAR, lerSelecao, linhasComparacao } from "../../../app/src/domain/comparador";
import type { FichaV1 } from "../../../app/src/types/medicamento";

const f = (id: string, extra: Partial<FichaV1> = {}): FichaV1 => ({ id, dci: id, grupo: 1, int: [], ...extra });

describe("comparador", () => {
  it("compara os mesmos campos, pela ordem definida, com posologia primeiro", () => {
    const l = linhasComparacao([f("a"), f("b")]);
    expect(l.map((x) => x.campo)).toEqual(CAMPOS_COMPARACAO.map(([k]) => k));
    expect(l[0]!.campo).toBe("pos");
  });
  it("copia o texto sem alterações; vazio ou só espaços → null", () => {
    const l = linhasComparacao([f("a", { pos: "500 mg 8/8 h\nmáx. 4 g/dia" }), f("b", { pos: "  " })]);
    expect(l[0]!.valores).toEqual(["500 mg 8/8 h\nmáx. 4 g/dia", null]);
    expect(l[0]!.iguais).toBe(false);
  });
  it("marca campos iguais (incluindo todos vazios)", () => {
    const l = linhasComparacao([f("a", { gr: "Evitar" }), f("b", { gr: "Evitar" }), f("c", { gr: "Evitar" })]);
    expect(l.find((x) => x.campo === "gr")!.iguais).toBe(true);
    expect(l.find((x) => x.campo === "al")!.iguais).toBe(true);
  });
  it("seleção do endereço: só ids existentes, sem repetidos, no máximo 3", () => {
    const existe = (i: string) => i !== "x";
    expect(lerSelecao("a, b,a,x,c,d", existe)).toEqual(["a", "b", "c"]);
    expect(lerSelecao("", existe)).toEqual([]);
    expect(MAX_COMPARAR).toBe(3);
  });
});
