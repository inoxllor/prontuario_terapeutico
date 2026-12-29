// Verificador (D57): pares contraindicados não podem passar como «sem interações registadas».
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { alertasInteracao, mencoesPorPar, paresPorVerificar, temListaRevista } from "../../../app/src/domain/verificador";
import { interacoesDeAcom } from "../../../app/src/domain/interacoes";
import { mencoes } from "../../../app/src/domain/mencoes";
import { normalizarFicha } from "../../../app/src/services/dados";
import type { FichaV1 } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { extrairBase } from "../../../scripts/lib/dados.mjs";
// @ts-expect-error módulo JavaScript sem tipos
import { emFalta, etiquetasDe } from "../../../scripts/seguranca/etiquetas_classe.mjs";

const raiz = new URL("../../../", import.meta.url);
const brutas: unknown[] = [...extrairBase(readFileSync(new URL("index.html", raiz), "utf8")),
  ...readdirSync(new URL("edicao/", raiz)).filter((f) => f.endsWith(".json")).sort().flatMap((f) => JSON.parse(readFileSync(new URL("edicao/" + f, raiz), "utf8")))];
const F = new Map(brutas.map((x) => normalizarFicha(x) as FichaV1).map((f) => [f.id, f]));
const ver = (a: string, b: string) => {
  const L = [F.get(a)!, F.get(b)!], al = alertasInteracao(L);
  return { grave: al.some((x) => x.gravidade === "grave"), ci: mencoesPorPar(L, al).some((m) => m.campo === "ci"), porVerificar: paresPorVerificar(L, al).length > 0 };
};

describe("pares contraindicados (RCM, secção 4.3)", () => {
  it.each([["vardenafil", "nitroglicerina"], ["vardenafil", "mononitrato-de-isossorbida"], ["vardenafil", "dinitrato-de-isossorbida"], ["atomoxetina", "rasagilina"],
    ["clomipramina", "rasagilina"], ["trimipramina", "rasagilina"], ["espironolactona", "eplerenona"], ["sinvastatina", "saquinavir"], ["selegilina", "petidina"],
    ["edoxabano", "enoxaparina"], ["edoxabano", "dabigatrano"]])("%s + %s dá alerta grave ou cita a contraindicação", (a, b) => {
    const r = ver(a, b);
    expect(r.grave || r.ci).toBe(true);
  });
});

const f = (id: string, dci: string, mais: Partial<FichaV1> = {}) => ({ id, dci, grupo: 1, int: [], ...mais }) as unknown as FichaV1;
describe("listas e menções", () => {
  it("só conta a lista de uma ficha validada com mais do que o QT", () => {
    expect(temListaRevista(f("a", "A", { int: [["qt", "x", 2]], validada: "2026-12-12" } as never))).toBe(false);
    expect(temListaRevista(f("a", "A", { int: [["ieca", "x", 2]] } as never))).toBe(false);
    expect(temListaRevista(f("a", "A", { int: [["ieca", "x", 2]], validada: "2026-12-12" } as never))).toBe(true);
  });
  it("numa associação conta cada componente", () => {
    const a = f("litio", "Lítio", { int: [["hidroclorotiazida", "↑ litiemia", 3]] } as never);
    expect(interacoesDeAcom(a, f("e-h", "Enalapril + hidroclorotiazida"))).toHaveLength(1);
    expect(interacoesDeAcom(a, f("e", "Enalapril"))).toHaveLength(0);
  });
  it("cita a frase da ficha sem a alterar e ignora a hipersensibilidade", () => {
    const a = f("x", "Xis", { ci: "Hipersensibilidade ao ibuprofeno; uso com IMAO nos últimos 14 dias; gravidez." } as never);
    expect(mencoes(a, f("ibuprofeno", "Ibuprofeno"))).toEqual([]);
    expect(mencoes(a, f("selegilina", "Selegilina", { tags: "imao" } as never)).map((m) => m.frase)).toEqual(["uso com IMAO nos últimos 14 dias"]);
  });
});

describe("etiquetas de classe", () => {
  it("o mapa dá as classes certas", () => {
    expect(etiquetasDe(["G04BE09"])).toContain("inibidor-pde5");
    expect(etiquetasDe(["N05AN01"])).not.toContain("antipsicotico");
    expect(etiquetasDe(["C01BD01"])).toEqual([]);
  });
  it("nenhuma ficha publicada tem etiquetas de classe em falta", () => {
    expect(emFalta([...F.values()], JSON.parse(readFileSync(new URL("atc.json", raiz), "utf8")).fichas), "correr: node scripts/seguranca/etiquetas_classe.mjs --aplicar").toEqual({});
  });
});
