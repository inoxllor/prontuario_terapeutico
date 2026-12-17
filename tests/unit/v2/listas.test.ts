import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { itensTexto } from "../../../app/src/domain/listas";

const so = (s: string) => s.replace(/[\s;]+/g, "");

describe("itensTexto (só apresentação)", () => {
  it("divide em «;» fora de parênteses", () => {
    expect(itensTexto("A; B (x; y); C.")).toEqual(["A", "B (x; y)", "C."]);
  });
  it("divide frases sem partir abreviaturas", () => {
    expect(itensTexto("Evitar na mononucleose. Erradicação de H. pylori com doses altas. Ex. anafilaxia: suspender.")).toEqual([
      "Evitar na mononucleose.", "Erradicação de H. pylori com doses altas.", "Ex. anafilaxia: suspender.",
    ]);
  });
  it("não perde nem acrescenta texto em nenhuma ficha", () => {
    for (const f of readdirSync("edicao").filter((n) => /^g\d+\.json$/.test(n))) {
      const j = JSON.parse(readFileSync(`edicao/${f}`, "utf8"));
      const fichas: Record<string, unknown>[] = Array.isArray(j) ? j : (Object.values(j).find(Array.isArray) as Record<string, unknown>[]);
      for (const d of fichas) for (const k of ["ind", "ci", "ea", "prec"]) {
        const v = d[k];
        if (typeof v === "string") expect(so(itensTexto(v).join(" "))).toBe(so(v));
      }
    }
  });
});
