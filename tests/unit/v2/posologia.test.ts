import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { dividirRotulo, linhasPosologia, marcarDoses, partirFrases, separarNota } from "../../../app/src/domain/posologia";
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
  it("«máx.» não separa a dose do seu rótulo nos escalões renais", () => {
    const e = escaloes("<10: máximo 500 mg/dia. Diálise peritoneal: máx. 500 mg/dia.").map((x) => dividirRotulo(x.texto));
    expect(e).toEqual([{ rotulo: "<10", texto: "máximo 500 mg/dia" }, { rotulo: "Diálise peritoneal", texto: "máx. 500 mg/dia." }]);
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

describe("formatação visual da posologia (opção A)", () => {
  const doses = (t: string) => marcarDoses(t).filter((s) => s.dose).map((s) => s.t);
  it("destaca doses, intervalos e durações", () => {
    expect(doses("250–500 mg 8/8 h ou 750 mg–1 g 12/12 h; graves: 750 mg–1 g 8/8 h.")).toEqual(["250–500 mg", "8/8 h", "750 mg–1 g", "12/12 h", "750 mg–1 g", "8/8 h"]);
    expect(doses("precoce 500 mg–1 g 8/8 h (máx. 4 g/dia), 14 dias (10–21)")).toEqual(["500 mg–1 g", "8/8 h", "máx. 4 g/dia", "14 dias"]);
    expect(doses("20–90 mg/kg/dia em 3 tomas; 2 g dose única")).toEqual(["20–90 mg/kg/dia", "2 g", "dose única"]);
    expect(doses("Gengivite: bochechar; 5 mg PO")).toEqual(["5 mg"]);
  });
  it("parte frases com rótulo sem partir abreviaturas", () => {
    expect(partirFrases("Recém-nascidos: 4–7 mg/kg/dia. Lactentes após o 1.º mês: 4,5 mg/kg/dia. 2–12 anos: 3–6 mg/kg/dia.")).toEqual(
      ["Recém-nascidos: 4–7 mg/kg/dia.", "Lactentes após o 1.º mês: 4,5 mg/kg/dia.", "2–12 anos: 3–6 mg/kg/dia."]);
    expect(partirFrases("1 g 12/12 h. H. pylori: 1 g.")).toEqual(["1 g 12/12 h.", "H. pylori: 1 g."]);
    expect(partirFrases("1 g 8/8 h; graves: 2 g 8/8 h.", true)).toEqual(["1 g 8/8 h;", "graves: 2 g 8/8 h."]);
    expect(partirFrases("1 g 8/8 h; graves: 2 g 8/8 h.")).toEqual(["1 g 8/8 h; graves: 2 g 8/8 h."]);
  });
  it("separa a nota editorial final", () => {
    expect(separarNota("≥40 kg: dose de adulto. [a confirmar]")).toEqual({ texto: "≥40 kg: dose de adulto.", nota: "[a confirmar]" });
    expect(separarNota("[só nota]").nota).toBeNull();
  });
  it("em todas as fichas a formatação devolve o texto original", () => {
    const norm = (s: string) => s.replace(/\s+/g, " ").trim();
    let n = 0;
    for (const f of readdirSync("edicao").filter((x) => /^g\d+\.json$/.test(x)))
      for (const d of JSON.parse(readFileSync(`edicao/${f}`, "utf8")) as Record<string, string>[])
        for (const k of ["pos", "ir", "ih", "ped"]) if (d[k]) for (const linha of d[k]!.split("\n")) {
          n++;
          expect(marcarDoses(linha).map((s) => s.t).join("")).toBe(linha);
          for (const min of [false, true]) expect(partirFrases(linha, min).join(" ")).toBe(norm(linha));
          const { texto, nota } = separarNota(linha);
          expect(nota ? `${texto} ${nota}`.replace(/\s+/g, " ").trim() : texto).toBe(nota ? norm(linha) : linha);
        }
    expect(n).toBeGreaterThan(1000);
  });
});
