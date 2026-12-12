// Tarefa 2.3 (decisão D16): códigos ATC com fonte e data, sempre "não validados", nunca inventados.
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { paraV2 } from "../../../app/src/domain/esquema";
import { normalizarAtc, normalizarFicha } from "../../../app/src/services/dados";
import { RE_ATC, type DadosAtc, type FichaV1 } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { extrairBase } from "../../../scripts/lib/dados.mjs";
// @ts-expect-error módulo JavaScript sem tipos
import { validarAtc } from "../../../scripts/lib/atc.mjs";

const raiz = new URL("../../../", import.meta.url);
const html = readFileSync(new URL("index.html", raiz), "utf8");
const brutas: unknown[] = [...extrairBase(html)];
for (const f of readdirSync(new URL("edicao/", raiz)).filter((n) => n.endsWith(".json")).sort())
  brutas.push(...JSON.parse(readFileSync(new URL(`edicao/${f}`, raiz), "utf8")));
const fichas = brutas.map((x) => normalizarFicha(x)!) as FichaV1[];
const bruto: unknown = JSON.parse(readFileSync(new URL("atc.json", raiz), "utf8"));
const atc = normalizarAtc(bruto)!;

describe("atc.json", () => {
  it("passa a validação estrutural e cobre todas as fichas", () => {
    const r = validarAtc(bruto, new Set(fichas.map((f) => f.id)));
    expect(r.erros).toEqual([]);
    expect(r.avisos["ficha sem entrada em atc.json"]).toBeUndefined();
  });

  it("tem fonte com data, estado não validado e só códigos ATC bem formados", () => {
    expect(atc.fonte.url).toMatch(/^https:\/\/atcddd\.fhi\.no\//);
    expect(atc.fonte.obtidoEm).toMatch(/^\d{4}-\d\d-\d\d$/);
    expect(atc.cruzamento.url).toMatch(/^https:\/\/www\.ema\.europa\.eu\//);
    expect(atc.estado).toBe("nao-validada");
    for (const [id, e] of Object.entries(atc.fichas)) {
      for (const c of e.codigos) expect(c, id).toMatch(RE_ATC);
      if (!e.codigos.length) expect(e.nota, id).toBeTruthy();
    }
  });

  it("a normalização não perde entradas válidas", () => {
    expect(Object.keys(atc.fichas).length).toBe(Object.keys((bruto as DadosAtc).fichas).length);
  });
});

describe("normalizarAtc", () => {
  const fonte = { titulo: "T", url: "https://exemplo.pt/", obtidoEm: "2026-12-10" };
  it("descarta entradas com código mal formado (não corrige nada)", () => {
    const r = normalizarAtc({ fonte, cruzamento: fonte, estado: "nao-validada", fichas: {
      a: { codigos: ["N02BE01"], nomes: ["x"], ema: [], concordaEma: null },
      b: { codigos: ["N02B"], nomes: ["x"], ema: [], concordaEma: null },
      c: { codigos: ["N02BE01"], nomes: [], ema: [], concordaEma: null },
    } })!;
    expect(Object.keys(r.fichas)).toEqual(["a"]);
  });
  it("rejeita ficheiro sem fonte", () => expect(normalizarAtc({ fichas: {} })).toBeNull());
});

describe("esquema v2 com ATC", () => {
  it("preenche o campo atc com fonte e data, sem validar", () => {
    const comCodigo = fichas.find((f) => atc.fichas[f.id]?.codigos.length)!;
    const m = paraV2(comCodigo, atc);
    expect(m.atc.valor).toEqual(atc.fichas[comCodigo.id]!.codigos);
    expect(m.atc.proveniencia).toBe("nao-validada");
    expect(m.atc.fonte?.obtidoEm).toBe(atc.fonte.obtidoEm);
    // o ATC continua não validado mesmo quando a ficha foi validada pelo RG (a validação é do conteúdo contra o RCM)
    expect(m.estado).toBe(comCodigo.validada ? "validada" : "nao-validada");
  });
  it("sem código confirmado fica null", () => {
    const sem = fichas.find((f) => !atc.fichas[f.id]?.codigos.length);
    if (sem) expect(paraV2(sem, atc).atc.valor).toBeNull();
    expect(paraV2(fichas[0]!).atc.valor).toBeNull();
  });
});
