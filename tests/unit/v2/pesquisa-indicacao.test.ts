// Pesquisa por indicação (D50): palavras inteiras, sem negações, e nomes sempre à frente quando se escreve um nome.
import { describe, it, expect } from "vitest";
import { acertoIndicacao, docIndicacao, inicioDePalavra, palavrasDe } from "../../../app/src/domain/indicacao";
import { Pesquisa } from "../../../app/src/services/pesquisa";
import type { Classificacao, FichaV1 } from "../../../app/src/types/medicamento";

const ficha = (id: string, dci: string, ind: string, marcas = "", validada = ""): FichaV1 => ({ id, dci, ind, marcas, validada, grupo: 1 }) as unknown as FichaV1;
const c: Classificacao = { grupos: {}, subs: {}, dci: {}, revisaoBase: null } as unknown as Classificacao;
const acerta = (ind: string, q: string) => !!acertoIndicacao(docIndicacao({ ind }), palavrasDe(q));

describe("acerto na indicação", () => {
  it("só conta palavras inteiras", () => {
    expect(acerta("Asma persistente.", "asma")).toBe(true);
    expect(acerta("Expansão do plasma.", "asma")).toBe(false);
    expect(inicioDePalavra("plasma asma", ["asma"])).toBe(true);
    expect(inicioDePalavra("plasma", ["asma"])).toBe(false);
  });
  it("ignora plurais, acentos e a grafia antiga", () => {
    expect(acerta("Infecções urinárias.", "infeção urinária")).toBe(true);
    expect(acerta("Estado de mal epilético.", "estado de mal epiléptico")).toBe(true);
  });
  it("não conta frases que negam a indicação ou dizem que não consta do RCM", () => {
    expect(acerta("Bacteriemia. Não usar na pneumonia (ineficaz).", "pneumonia")).toBe(false);
    expect(acerta("Broncospasmo; hipercaliemia (nebulizado; não consta do RCM; confirmar).", "hipercaliemia")).toBe(false);
    expect(acerta("Cistite aguda não complicada.", "cistite")).toBe(true);
  });
  it("todas as palavras têm de estar na mesma frase", () => {
    expect(acerta("Diabetes insípida. Tumor de tipo 2.", "diabetes tipo 2")).toBe(false);
  });
});

describe("sugestões", () => {
  const p = new Pesquisa([
    ficha("dorzolamida", "Dorzolamida", "Glaucoma."), ficha("a", "Alfa", "Dor aguda."), ficha("b", "Beta", "Febre; dor.", "", "2026-01-01"),
    ficha("g", "Gama", "Dor crónica."), ficha("r", "Ringer lactato", "Reposição.", "Plasma-Lyte"), ficha("s", "Sigma", "Asma; dor."),
  ], c);
  const ids = (q: string) => p.sugerir(q).map((s) => s.ficha.id);
  it("uma palavra que é indicação de vários fármacos vem antes dos nomes que começam assim", () => {
    expect(ids("dor")).toEqual(["b", "a", "g", "s", "dorzolamida"]);
    expect(p.sugerir("dor")[0]!.trecho).toBe("dor");
    expect(ids("dorz")).toEqual(["dorzolamida"]);
  });
  it("a indicação vem antes de pedaços de palavra e aparece enquanto se escreve", () => {
    expect(ids("asma")[0]).toBe("s");
    expect(ids("glauc")).toEqual(["dorzolamida"]);
  });
  it("os resultados não juntam pedaços de palavra quando há palavras inteiras", () => {
    expect(p.procurar("asma").fichas.map((f) => f.id)).toEqual(["s"]);
    expect(p.procurar("lasma").fichas.map((f) => f.id)).toEqual(["r"]);
  });
});
