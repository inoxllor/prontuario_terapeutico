import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { TOTAL_FICHAS } from "../total-fichas.mjs";
import { validarFicha, validarConjunto, extrairPT, extrairBase } from "../../scripts/lib/dados.mjs";

const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
const PT = extrairPT(html);

// Ficha de teste: valores estruturais apenas, sem conteúdo clínico.
const valida = () => ({
  id: "farmaco-teste", dci: "Fármaco de teste", grupo: 1, cod: "1.1.1", marcas: "", apres: "", ind: "", ea: "", ci: "",
  prec: "", pos: "", ir: "", ih: "", ped: "", gr: "", tags: "", int: [],
});

describe("extração do index.html", () => {
  it("lê a tabela PT com subgrupos e DCI", () => {
    expect(Object.keys(PT.subs).length).toBeGreaterThan(100);
    expect(PT.subs["1.1.1"]).toBe("Penicilinas");
  });
  it("lê as fichas base (B)", () => {
    const B = extrairBase(html);
    expect(B.length).toBe(45);
    expect(B.every((f) => f.id && f.dci)).toBe(true);
  });
});

describe("validarFicha", () => {
  it("recusa a etiqueta qt sem alerta qt na própria ficha (D43)", () => {
    expect(validarFicha({ ...valida(), tags: "isrs, qt" }, PT).erros).toEqual(["etiqueta qt sem alerta qt em int"]);
    expect(validarFicha({ ...valida(), tags: "isrs, qt", int: [["qt, antipsicotico", "efeito", 2]] }, PT).erros).toEqual([]);
  });
  it("aceita uma ficha completa", () => {
    expect(validarFicha(valida(), PT).erros).toEqual([]);
  });
  it("rejeita id com maiúsculas, espaços ou acentos", () => {
    for (const id of ["Amoxicilina", "acido valproico", "ácido", "", 3]) expect(validarFicha({ ...valida(), id }, PT).erros.join()).toMatch(/id inválido/);
  });
  it("rejeita grupo fora de 1–22", () => {
    for (const grupo of [0, 23, "1", 1.5]) expect(validarFicha({ ...valida(), grupo }, PT).erros.join()).toMatch(/grupo inválido/);
  });
  it("rejeita subgrupo inexistente ou de outro grupo", () => {
    expect(validarFicha({ ...valida(), cod: "1.99.9" }, PT).erros.join()).toMatch(/inexistente/);
    expect(validarFicha({ ...valida(), cod: "2.1" }, PT).erros.join()).toMatch(/não pertence/);
  });
  it("rejeita interações mal formadas", () => {
    for (const int of [[["a", "b"]], [["a", "b", 4]], [["", "b", 1]], "texto"]) expect(validarFicha({ ...valida(), int }, PT).erros.length).toBeGreaterThan(0);
  });
  it("só aceita ligação RCM https", () => {
    expect(validarFicha({ ...valida(), rcm: "javascript:alert(1)" }, PT).erros.join()).toMatch(/https/);
    expect(validarFicha({ ...valida(), rcm: "http://exemplo.pt" }, PT).erros.join()).toMatch(/https/);
    expect(validarFicha({ ...valida(), rcm: "https://exemplo.pt" }, PT).erros).toEqual([]);
  });
  it("rejeita campos clínicos que não são texto", () => {
    expect(validarFicha({ ...valida(), pos: { x: 1 } }, PT).erros.join()).toMatch(/pos não é texto/);
    const { ind, ...sem } = valida();
    expect(validarFicha(sem, PT).erros.join()).toMatch(/campo em falta: ind/);
  });
  it("não é um objeto", () => {
    expect(validarFicha(null, PT).erros).toEqual(["não é um objeto"]);
    expect(validarFicha([], PT).erros).toEqual(["não é um objeto"]);
  });
});

describe("validarConjunto", () => {
  it("deteta ids repetidos entre origens", () => {
    const r = validarConjunto([{ origem: "a", fichas: [valida()] }, { origem: "b", fichas: [valida()] }], PT);
    expect(r.erros.join()).toMatch(/id repetido/);
  });
  it("os dados reais do repositório não têm erros estruturais", () => {
    const pacotes = [{ origem: "B", fichas: extrairBase(html) }];
    for (const f of readdirSync(new URL("../../edicao/", import.meta.url)).filter((n) => n.endsWith(".json")))
      pacotes.push({ origem: f, fichas: JSON.parse(readFileSync(new URL(`../../edicao/${f}`, import.meta.url), "utf8")) });
    pacotes.push({ origem: "farmacos.json", fichas: JSON.parse(readFileSync(new URL("../../farmacos.json", import.meta.url), "utf8")) });
    const r = validarConjunto(pacotes, PT);
    expect(r.erros).toEqual([]);
    expect(r.total).toBe(TOTAL_FICHAS);
  });
});

describe("service worker", () => {
  it("guarda para uso offline exatamente os mesmos ficheiros de fichas que a página carrega", () => {
    const sw = readFileSync(new URL("../../sw.js", import.meta.url), "utf8");
    const doSw = JSON.parse(sw.match(/const PACOTES = (\[[\s\S]*?\]);/)[1].replace(/,\s*\]/, "]"));
    const daPagina = JSON.parse(html.match(/const PACKS=(\[.*?\]);/)[1]);
    expect(doSw).toEqual(daPagina);
  });
});
