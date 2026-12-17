// Critério 3.0 «dados existentes preservados» na v2: a app lê as fichas publicadas no esquema v2
// (scripts/extrair-base.mjs) e obtém exatamente o mesmo texto que lia do formato v1.
import { describe, it, expect } from "vitest";
import { paraV2 } from "../../../app/src/domain/esquema";
import { lerFicha, lerMedicamento, normalizarFicha, normalizarVersao } from "../../../app/src/services/dados";
import type { FichaV1 } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { pacotesPublicados, fichasPublicadas, lerRegisto, versaoDe, hashFicha } from "../../../scripts/lib/versoes.mjs";

const raiz = new URL("../../../", import.meta.url).pathname;
const pacotes: { nome: string; fichas: FichaV1[] }[] = pacotesPublicados(raiz);
const publicadas: Map<string, FichaV1> = fichasPublicadas(raiz, pacotes);
const registo = lerRegisto(raiz);

const semVazios = (f: FichaV1) =>
  Object.fromEntries(Object.entries(f).filter(([, v]) => !(typeof v === "string" && !v.trim()))) as unknown as FichaV1;

describe("app lê o esquema v2", () => {
  it("todas as fichas publicadas: v1 → v2 (JSON) → app dá o mesmo texto que a leitura v1", () => {
    let n = 0;
    for (const p of pacotes) for (const raw of p.fichas) {
      const json = JSON.parse(JSON.stringify(paraV2(raw)));
      expect(lerFicha(json), `${p.nome}: ${raw.id}`).toEqual(semVazios(normalizarFicha(raw)!));
      n++;
    }
    expect(n).toBeGreaterThan(0);
  });

  it("uma cópia local antiga no formato v1 continua a ser lida", () => {
    const raw = pacotes[1]!.fichas[0]!;
    expect(lerFicha(raw)).toEqual(normalizarFicha(raw));
  });

  it("ficha v2 malformada é rejeitada, nunca completada", () => {
    const bom = JSON.parse(JSON.stringify(paraV2({ id: "x", dci: "X", grupo: 1, int: [], pos: "1 g/dia" })));
    expect(lerMedicamento(bom)).toMatchObject({ id: "x", pos: "1 g/dia" });
    expect(lerMedicamento({ ...bom, esquema: 3 })).toBeNull();
    expect(lerMedicamento({ ...bom, posologiaAdulto: { valor: 5 } })).toBeNull();
    expect(lerMedicamento({ ...bom, vias: { valor: "IV" } })).toBeNull();
    expect(lerMedicamento({ ...bom, subgrupo: null })).toBeNull();
    expect(lerMedicamento({ ...bom, interacoes: [{ alvo: ["y"], consequencia: { valor: "z" }, escalaV1: 9 }] })!.int).toEqual([]);
  });
});

describe("versão por ficha (versoes.json)", () => {
  it("a versão chega à app com número, data e autor", () => {
    const [id, f] = [...publicadas][0]!;
    const lida = lerFicha(JSON.parse(JSON.stringify(paraV2(f, null, versaoDe(registo, id, f)))))!;
    expect(lida.versao).toEqual({ numero: registo.fichas[id].versao, em: registo.fichas[id].em, autor: registo.fichas[id].autor, pendente: false });
  });

  it("conteúdo alterado → versão seguinte marcada pendente, sem data nem autor", () => {
    const [id, f] = [...publicadas][0]!;
    const v = versaoDe(registo, id, { ...f, pos: (f.pos ?? "") + " (alterado)" });
    expect(v).toEqual({ numero: registo.fichas[id].versao + 1, em: null, autor: null, pendente: true });
  });

  it("o hash não depende da ordem das chaves", () => {
    expect(hashFicha({ a: 1, b: [{ c: 2, d: 3 }] })).toBe(hashFicha({ b: [{ d: 3, c: 2 }], a: 1 }));
  });

  it("versão inválida é ignorada; pendente nunca mostra data ou autor", () => {
    expect(normalizarVersao({ numero: 0 })).toBeNull();
    expect(normalizarVersao({ numero: 1.5 })).toBeNull();
    expect(normalizarVersao({ numero: 2, em: "2026-12-17", autor: "RG", pendente: true })).toEqual({ numero: 2, em: null, autor: null, pendente: true });
    expect(normalizarVersao({ numero: 2, em: "ontem", autor: " ", pendente: false })).toEqual({ numero: 2, em: null, autor: null, pendente: false });
  });

  it("fichas locais ou importadas não trazem versão", () => {
    expect(normalizarFicha({ id: "x", dci: "X", versao: { numero: 9, em: "2026-01-01", autor: "?", pendente: false } })!.versao).toBeUndefined();
  });
});
