import { describe, it, expect } from "vitest";
import { idsMarcados, idsNoLote, validar, editarFicha, revisavel, motivoNaoRevisavel, corpoLote } from "../../scripts/revisao/lib.mjs";

const base = {
  id: "x", dci: "X", grupo: 1, cod: "1.1", marcas: "M [Infomed, 18-12-2026; não validado]", apres: "A",
  ind: "i", ea: "e", ci: "c", pos: "1 g/dia", ir: "ClCr <30: 500 mg", ih: "sem ajuste", ped: "não", prec: "p", intx: "n", gr: "g", al: "a", tags: "rascunho-cima, traducao-automatica, betalactamico",
  rcm: "https://exemplo", fonte: "Ficha técnica X (AEMPS/CIMA). Rascunho gerado automaticamente: texto clínico por redigir. Confirmar no RCM português. Texto traduzido e resumido automaticamente (gemini, 17-12-2026) a partir da FT espanhola; não revisto por humano.",
};

describe("revisão clínica por lotes (D34)", () => {
  it("lê só as caixas marcadas", () => {
    const corpo = "- [x] `a-b` — A\n- [ ] `c` — C\n  - [X] `d` — D\n- [x] texto sem id\n";
    expect(idsMarcados(corpo)).toEqual(["a-b", "d"]);
    expect(idsNoLote(corpo)).toEqual(["a-b", "c", "d"]);
  });

  it("valida sem tocar em texto clínico", () => {
    const n = validar(base, "2026-12-20", "RG");
    expect(n.validada).toBe("2026-12-20");
    expect(n.revisor).toBe("RG");
    expect(n.fonte).toBe("Ficha técnica X (AEMPS/CIMA). Confirmar no RCM português. Texto traduzido e resumido automaticamente (gemini, 17-12-2026) a partir da FT espanhola. Validada pelo RG em 20-12-2026.");
    expect(n.tags).toBe("betalactamico");
    expect(n.marcas).toBe("M [Infomed, 18-12-2026]");
    for (const c of ["ind", "ea", "ci", "pos", "ir", "ih", "ped", "prec", "intx", "gr", "al", "apres"]) expect(n[c]).toBe(base[c]);
  });

  it("recusa rascunhos por escrever e fichas sem fonte", () => {
    expect(revisavel(base)).toBe(true);
    expect(revisavel({ ...base, pos: "Informação não disponível ou não validada. Rascunho: consultar a FT (CIMA), secção 4.2." })).toBe(false);
    expect(revisavel({ ...base, fonte: "" })).toBe(false);
    expect(revisavel({ ...base, validada: "2026-12-12", revisor: "RG" })).toBe(false);
  });

  it("recusa fichas sem precauções, interações, gravidez ou aleitamento", () => {
    for (const c of ["prec", "intx", "gr", "al"]) {
      const semCampo = { ...base };
      delete semCampo[c];
      for (const f of [semCampo, { ...base, [c]: "" }, { ...base, [c]: "Informação não disponível ou não validada. Rascunho: consultar o RCM português (Infomed), secção 4.6." }]) {
        expect(revisavel(f)).toBe(false);
        expect(motivoNaoRevisavel(f)).toBe(`campos por escrever: ${c}`);
      }
    }
  });

  it("retira «não revisto por humano» também dos resumos sem tradução", () => {
    const f = { ...base, fonte: "RCM português de X (Infomed, MED ID 1). Texto resumido automaticamente (gemini, 17-12-2026) a partir do RCM português (Infomed); não revisto por humano." };
    expect(validar(f, "2026-12-20", "RG").fonte).toBe("RCM português de X (Infomed, MED ID 1). Texto resumido automaticamente (gemini, 17-12-2026) a partir do RCM português (Infomed). Validada pelo RG em 20-12-2026.");
  });

  for (const [nome, ser] of [
    ["recuo 1", (o) => JSON.stringify([o], null, 1)],
    ["sem recuo", (o) => JSON.stringify([o], null, 1).replace(/^ +/gm, "")],
    ["uma chave por linha sem espaços", (o) => "[\n{" + Object.entries(o).map(([c, v]) => JSON.stringify(c) + ":" + JSON.stringify(v)).join(",\n") + "}\n]"],
  ]) {
    it(`edita só os campos que mudam (${nome})`, () => {
      const outra = { ...base, id: "y", fonte: base.fonte };
      const txt = ser(base).replace(/\]$/, ",\n" + JSON.stringify(outra) + "\n]");
      const r = editarFicha(txt, base, validar(base, "2026-12-20", "RG"));
      expect(r.erro).toBeUndefined();
      const arr = JSON.parse(r.txt);
      expect(arr[0].validada).toBe("2026-12-20");
      expect(arr[1]).toEqual(outra);
      expect(r.txt.split("\n").length - txt.split("\n").length).toBe(2);
    });
  }

  it("gera checklist com ligações para a ficha e a fonte", () => {
    const c = corpoLote([{ ficha: base, ficheiro: "g01.json" }], "Lote teste");
    expect(c).toContain("<!-- revisao-clinica -->");
    expect(c).toContain("- [ ] `x` — **X**");
    expect(c).toContain("#/ficha/x");
    expect(c).toContain("tradução automática");
  });
});

describe("scripts de revisão (linha de comandos)", () => {
  it("aplicar.mjs e criar-lote.mjs arrancam sem erros", async () => {
    const { execFileSync } = await import("node:child_process");
    const { writeFileSync, mkdtempSync } = await import("node:fs");
    const { join } = await import("node:path");
    const { tmpdir } = await import("node:os");
    const f = join(mkdtempSync(join(tmpdir(), "rev-")), "corpo.md");
    writeFileSync(f, "<!-- revisao-clinica -->\n- [ ] `nada` — nada\n");
    expect(execFileSync("node", ["scripts/revisao/aplicar.mjs", "--corpo", f, "--revisor", "RG"], { encoding: "utf8" })).toContain("Validadas: 0.");
    // ficha já validada: não é recusa (repetir /validar no mesmo lote é o uso normal)
    writeFileSync(f, "- [x] `amoxicilina` — já validada\n");
    expect(execFileSync("node", ["scripts/revisao/aplicar.mjs", "--corpo", f, "--revisor", "RG"], { encoding: "utf8" })).toContain("Já validadas antes: 1. Recusadas: 0.");
    expect(JSON.parse(execFileSync("node", ["scripts/revisao/criar-lote.mjs", "--resumo"], { encoding: "utf8" }))).toBeTypeOf("object");
  });
});
