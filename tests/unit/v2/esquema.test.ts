// Tarefa 2.1: conversão v1 → v2 → v1 sem perda de texto, em TODAS as fichas.
import { TOTAL_FICHAS } from "../../total-fichas.mjs";
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { paraV1, paraV2 } from "../../../app/src/domain/esquema";
import { normalizarFicha } from "../../../app/src/services/dados";
import type { FichaV1 } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { extrairBase } from "../../../scripts/lib/dados.mjs";

const html = readFileSync(new URL("../../../index.html", import.meta.url), "utf8");
const brutas: unknown[] = [...extrairBase(html)];
for (const f of readdirSync(new URL("../../../edicao/", import.meta.url)).filter((n) => n.endsWith(".json")).sort())
  brutas.push(...JSON.parse(readFileSync(new URL(`../../../edicao/${f}`, import.meta.url), "utf8")));
const fichas = brutas.map((x) => normalizarFicha(x)!) as FichaV1[];

/** Retira campos de texto vazios (não têm conteúdo a preservar). */
function semVazios(f: FichaV1): FichaV1 {
  return Object.fromEntries(Object.entries(f).filter(([, v]) => !(typeof v === "string" && !v.trim()))) as unknown as FichaV1;
}

describe("estado de validação (tarefa 2.4)", () => {
  const base: FichaV1 = { id: "x", dci: "X", grupo: 1, int: [] };
  it("sem revisor ou com data inválida não conta como validada", () => {
    expect(paraV2({ ...base, validada: "2026-12-12" }).estado).toBe("nao-validada");
    expect(paraV2({ ...base, validada: "12-12-2026", revisor: "RG" }).estado).toBe("nao-validada");
    expect(paraV2({ ...base, validada: "2026-02-30", revisor: "RG" }).estado).toBe("nao-validada");
  });
  it("com data e revisor fica validada e volta igual para a v1", () => {
    const f = { ...base, validada: "2026-12-12", revisor: "RG" };
    expect(paraV2(f)).toMatchObject({ estado: "validada", revisor: "RG", revistoEm: "2026-12-12" });
    expect(paraV1(paraV2(f))).toEqual(f);
  });
});

describe("esquema v2", () => {
  it("lê todas as fichas", () => expect(fichas).toHaveLength(TOTAL_FICHAS));

  it("ida e volta v1 → v2 → v1 sem perda", () => {
    for (const f of fichas) expect(paraV1(paraV2(f)), f.id).toEqual(semVazios(f));
  });

  it("só fica validada a ficha com data e revisor (tarefa 2.4); nada de dados inventados", () => {
    for (const f of fichas) {
      const m = paraV2(f);
      if (f.validada && f.revisor) {
        expect(m.estado, f.id).toBe("validada");
        expect(m.revisor).toBe(f.revisor);
        expect(m.revistoEm).toBe(f.validada);
      } else {
        expect(m.estado, f.id).toBe("nao-validada");
        expect(m.revisor).toBeNull();
      }
      expect(m.atc.valor).toBeNull();
      expect(m.monitorizacao.valor).toBeNull();
      for (const v of Object.values(m)) if (v && typeof v === "object" && "proveniencia" in v) expect(v.proveniencia).toBe("nao-validada");
      for (const i of m.interacoes) {
        expect(i.gravidade).toBe({ 3: "grave", 2: "moderada", 1: "ligeira" }[i.escalaV1]);
        expect(i.mecanismo.valor).toBeNull();
        expect(i.recomendacao.valor).toBeNull();
      }
    }
  });

  it("campo vazio passa a null", () => {
    const m = paraV2({ id: "x", dci: "X", grupo: 1, int: [], ind: "  ", ea: "" });
    expect(m.indicacoes.valor).toBeNull();
    expect(m.reacoesAdversas.valor).toBeNull();
    expect(m.posologiaAdulto.valor).toBeNull();
  });
});
