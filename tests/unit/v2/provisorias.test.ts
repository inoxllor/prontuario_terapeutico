// As fichas provisórias importadas a 14-12-2026 não podem tapar as publicadas (v2 e v1).
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { eProvisoria } from "../../../app/src/domain/provisorias";
import { fundir } from "../../../app/src/services/locais";
import type { FichaV1 } from "../../../app/src/types/medicamento";

const raiz = new URL("../../../", import.meta.url);
const ler = (p: string) => readFileSync(new URL(p, raiz), "utf8");
const lista = JSON.parse(ler("docs/revisoes/farmacos_missing_completos_grupos_1_18.json")) as FichaV1[];
const publicadas = readdirSync(new URL("edicao/", raiz)).filter((n) => n.endsWith(".json")).flatMap((n) => JSON.parse(ler("edicao/" + n)) as FichaV1[]);
const base = [{ id: "enalapril-lercanidipina", dci: "Enalapril + lercanidipina", grupo: 3, int: [], pos: "1 comprimido 1×/dia" }] as unknown as FichaV1[];

describe("fichas provisórias importadas", () => {
  it("reconhece toda a lista importada e nenhuma ficha publicada", () => {
    expect(lista.filter((f) => !eProvisoria(f)).map((f) => f.id)).toEqual([]);
    expect(publicadas.filter(eProvisoria).map((f) => f.id)).toEqual([]);
  });
  it("mostra a ficha publicada em vez da cópia provisória", () => {
    const locais = Object.fromEntries(lista.filter((f) => /lercanidipina/i.test(f.dci)).map((f) => [f.id.replace("-+-", "-"), { ...f }]));
    const r = fundir(base, locais);
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ pos: "1 comprimido 1×/dia", origem: "base" });
  });
  it("mantém uma ficha editada pelo utilizador", () => {
    const r = fundir(base, { "enalapril-lercanidipina": { dci: "Enalapril + lercanidipina", grupo: 3, pos: "Texto meu" } });
    expect(r[0]).toMatchObject({ pos: "Texto meu", origem: "editado" });
  });
  it("a v1 usa a mesma regra", () => {
    const m = ler("index.html").match(/const PROV_DOSES=[^\n]+\nfunction eProvisoria[^\n]+/)![0];
    const v1 = new Function(`${m};return eProvisoria`)() as typeof eProvisoria;
    for (const f of [...lista, ...publicadas]) expect(v1(f)).toBe(eProvisoria(f));
  });
});
