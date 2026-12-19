import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { dividirRotulo, linhasPosologia } from "../../../app/src/domain/posologia";
import { escaloes } from "../../../app/src/domain/renal";

const junta = (l: { rotulo: string | null; texto: string }) => (l.rotulo ? `${l.rotulo}: ${l.texto}` : l.texto);

describe("posologia em tabela", () => {
  it("separa a situação da dose sem alterar o texto", () => {
    const pos = "500 mg–1 g 8/8 h.\nPneumonia da comunidade: 1 g 8/8 h.\nH. pylori: 1 g 12/12 h (em associação).";
    const l = linhasPosologia(pos);
    expect(l).toEqual([
      { rotulo: null, texto: "500 mg–1 g 8/8 h." },
      { rotulo: "Pneumonia da comunidade", texto: "1 g 8/8 h." },
      { rotulo: "H. pylori", texto: "1 g 12/12 h (em associação)." },
    ]);
    expect(l.map(junta).join("\n")).toBe(pos);
  });
  it("não parte horas nem dois-pontos dentro de parênteses", () => {
    expect(dividirRotulo("Tomar às 08:00 e 20:00.").rotulo).toBeNull();
    expect(dividirRotulo("40–90 mg/kg/dia (otite média aguda: 80–90 mg/kg/dia).").rotulo).toBeNull();
  });
  it("divide os escalões renais em limite e ajuste", () => {
    const e = escaloes("ClCr 10–30: máximo 500 mg 12/12 h; <10: máximo 500 mg 24/24 h.").map((x) => dividirRotulo(x.texto));
    expect(e).toEqual([{ rotulo: "ClCr 10–30", texto: "máximo 500 mg 12/12 h" }, { rotulo: "<10", texto: "máximo 500 mg 24/24 h." }]);
  });
  it("rótulo seguido de lista em linhas separadas (texto do tradutor Gemini) reconstrói o original", () => {
    const t = "Adolescentes, adultos e idosos:\n- Preparação a: 15–65 mg 1–3×/dia\n- Preparação b: 14–18 mg 3×/dia";
    expect(linhasPosologia(t).map(junta).join("\n")).toBe(t);
  });
  it("em todas as fichas de edicao/ a tabela reconstrói o texto original", () => {
    const limpa = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean).join("\n").replace(/:[ \t]+/g, ": ");  // não junta linhas: «Rótulo:\n- item» fica em linhas separadas
    let n = 0;
    for (const f of readdirSync("edicao").filter((x) => /^g\d+\.json$/.test(x)))
      for (const d of JSON.parse(readFileSync(`edicao/${f}`, "utf8")) as Record<string, string>[])
        for (const k of ["pos", "ih", "ped"]) if (d[k]) { n++; expect(linhasPosologia(d[k]).map(junta).join("\n")).toBe(limpa(d[k]!)); }
    expect(n).toBeGreaterThan(1000);
  });
});
