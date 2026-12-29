// Cobertura pelos medicamentos comercializados em Portugal (D52), e não só pela lista do Despacho de 2014.
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { extrairBase } from "../../scripts/lib/dados.mjs";
import { chaveSubstancia, comercializados } from "../../scripts/lib/comercializados.mjs";

const l = (dci, cft = "1.1", nome = dci, mais = {}) => ({ dci, cft, nome, aim: "Autorizado", comerc: "Comercializado", ...mais });
const semFicha = (linhas, dcis, nomes) => comercializados(linhas, dcis.map((dci) => ({ id: dci, dci })), nomes).filter((u) => !u.ids.length).map((u) => u.dci);

describe("medicamentos comercializados", () => {
  it("aponta o que não tem ficha e ignora sais e grafia", () => {
    expect(semFicha([l("Cefazolina"), l("Cloridrato de tramadol"), l("Ondansetrom")], ["Tramadol", "Ondansetron"])).toEqual(["Cefazolina"]);
  });
  it("uma associação não fica coberta pelos componentes, nem o contrário", () => {
    expect(semFicha([l("Ramipril + Amlodipina"), l("Ramipril")], ["Ramipril", "Amlodipina"])).toEqual(["Ramipril + Amlodipina"]);
    expect(semFicha([l("Amlodipina")], ["Ramipril + amlodipina"])).toEqual(["Amlodipina"]);
  });
  it("não confunde sais em que o ião é o medicamento, nem vacinas diferentes", () => {
    expect(chaveSubstancia("Cloreto de potássio")).not.toBe(chaveSubstancia("Citrato de potássio"));
    expect(semFicha([l("Vacina contra a hepatite A e a hepatite B")], ["Vacina contra a hepatite A"])).toHaveLength(1);
  });
  it("conta cada substância uma vez, só com medicamento comercializado", () => {
    const u = comercializados([l("Cefazolina", "1.1", "A"), l("Cefazolina sódica", "1.2", "B"), l("Xpto", "1.1", "X", { comerc: "Não comercializado" })], []);
    expect(u.map((x) => [x.dci, x.produtos, x.cft])).toEqual([["Cefazolina", 2, ["1.1", "1.2"]]]);
  });
  it("os nomes do Infomed em nomes-infomed.json apontam para fichas que existem", () => {
    const ids = new Set(extrairBase(readFileSync("index.html", "utf8")).map((f) => f.id));
    for (const n of readdirSync("edicao").filter((x) => x.endsWith(".json"))) for (const f of JSON.parse(readFileSync(`edicao/${n}`, "utf8"))) ids.add(f.id);
    for (const [n, id] of Object.entries(JSON.parse(readFileSync("docs/cobertura/nomes-infomed.json", "utf8")).nomes)) expect(ids.has(id), n).toBe(true);
  });
});
