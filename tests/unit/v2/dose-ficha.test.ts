// Dose por peso a partir do texto da ficha (D67): conta certa, máximos, escalões de peso e, na dúvida, nenhum número.
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { dosesDaFicha, lerLinha, pesoValido, type Conta } from "../../../app/src/domain/doseFicha";
import type { FichaV1 } from "../../../app/src/types/medicamento";
// @ts-expect-error módulo JavaScript sem tipos
import { extrairBase } from "../../../scripts/lib/dados.mjs";
import { normalizarFicha } from "../../../app/src/services/dados";

const contas = (t: string, peso: number): Conta[] => lerLinha(t, peso).frases.flatMap((f) => f.pedacos.flatMap((p) => p.conta ?? []));
/** Valor quando há número; senão o estado que o explica. */
const ver = (t: string, peso: number) => contas(t, peso).map((c) => c.valor ?? c.estado);

describe("conta", () => {
  it.each([
    ["Dor: 10–15 mg/kg cada 6 h", 20, ["200–300 mg"]],
    ["50 mg/kg/dia PO", 3.2, ["160 mg/dia"]],
    ["4 mg/kg/dia a 8 mg/kg/dia", 30, ["120 mg/dia", "240 mg/dia"]],
    ["15 (10–20) mg/kg/dia", 10, ["150 (100–200) mg/dia"]],
    ["100/12,5 mg/kg cada 8 h", 20, ["2000/250 mg"]],
    ["5 µg/kg/min", 70, ["350 µg/min"]],
    ["Sífilis: 50 000 UI/kg IM", 10, ["500 000 UI"]],
    ["50.000 U.I./kg/dia", 10, ["500 000 U.I./dia"]],
    ["0,3 g de iodo/kg", 10, ["3 g"]],
    ["40 mg/kg de peso/dia", 10, ["400 mg/dia"]],
    ["10 ou 20 mg/kg cada 8 h", 20, ["20 mg/kg = 400 mg"]],
  ])("%s com %d kg", (t, p, e) => expect(ver(t, p).map((x) => x.replace(/[\u00a0\u202f]/g, " "))).toEqual(e));

  it("divide a dose diária só quando a ficha diz um número único de tomas", () => {
    const t = (s: string) => contas(s, 30)[0]!.porToma;
    expect(t("30 mg/kg/dia em 3 tomas")).toBe("300 mg por toma (3 tomas)");
    expect(t("20 mg/kg/dia dividida cada 12 h")).toBe("300 mg por toma (2 tomas)");
    for (const s of ["30 mg/kg/dia em 2–3 tomas", "30 mg/kg/dia em 1 (preferível) ou 2 doses", "20 mg/kg/dia em ≥2 tomas", "15 mg/kg/dia repartida em 3 doses (½, ¼ às 8 h, ¼ às 16 h)", "10 mg/kg/dia, dose única ou 2 tomas"]) expect(t(s), s).toBeNull();
  });
  it("número ambíguo ou parcela fixa: sem conta", () => {
    expect(ver("1.200 mg/kg", 10)).toEqual(["nao-lida"]);
    expect(ver("500 ml + 25 ml/kg", 15)).toEqual(["nao-lida"]);
    expect(ver("2 × 10⁶ células/kg", 15)).toEqual(["nao-lida"]);
  });
  it("limites do peso", () => { expect([0, 0.2, 301, NaN].some(pesoValido)).toBe(false); expect([0.3, 3.2, 300].every(pesoValido)).toBe(true); });
});

describe("dose máxima", () => {
  it("limita ao máximo da própria dose e mostra o que a conta dava", () => {
    expect(contas("50 mg/kg dose única (máximo 2 g)", 70)[0]).toMatchObject({ estado: "limitada", valor: "2000 mg", maximo: "2 g", semLimite: "3500 mg" });
    expect(ver("Até 1 mg/kg/dia. Máx.: 35 mg/dia.", 70)).toEqual(["35 mg/dia"]);
    expect(ver("60 UI/kg, máx. 4000–5000 UI", 80)).toEqual(["4000 UI"]);
    expect(ver("50 000 UI/kg (máx. 2,4 MUI)", 70).map((x) => x.replace(/\D/g, ""))).toEqual(["2400000"]);
  });
  it("cada dose usa o seu máximo", () => expect(ver("3 mg/kg no dia 1 (máx. 115 mg) e 2 mg/kg nos dias 2 e 3 (máx. 80 mg)", 60)).toEqual(["115 mg", "80 mg"]));
  it("um máximo que pode ser de outra dose ou de outra base não deixa mostrar um número acima dele", () => {
    expect(ver("início 5 mg/kg/dia; manutenção 4 mg/kg/dia; máx. 300 mg/dia", 70)[0]).toBe("maximo-duvidoso");
    expect(ver("60 mg/kg/dia em 3 ou 4 doses; dose máxima de 500 mg por toma", 70)).toEqual(["maximo-duvidoso"]);
    expect(dosesDaFicha({ pos: "Dor: 10 mg/kg\nDose máxima: 400 mg" }, 70)[0]!.comDose[0]!.frases[0]!.pedacos.find((p) => p.conta)!.conta!.estado).toBe("maximo-duvidoso");
  });
  it("numa associação não se mostra um componente sozinho", () => expect(ver("50 mg/kg de ceftazidima + 12,5 mg/kg de avibactam (máx. 2 g + 0,5 g por toma)", 70)).toEqual(["maximo-duvidoso", "maximo-duvidoso"]));
  it("um máximo por quilo não é lido como máximo fixo", () => expect(ver("0,75 mg/kg, com dose máxima de 3 mg de mepivacaína/kg", 20)).toEqual(["15 mg", "60 mg"]));
  it("avisa quando não há máximo ou quando não o aplicou", () => {
    expect(lerLinha("10 mg/kg", 20)).toMatchObject({ semMaximo: true, maximoNaoLido: false });
    expect(lerLinha("50 mg/kg cada 6 h (sem exceder a dose máxima do adulto)", 20)).toMatchObject({ semMaximo: false, maximoNaoLido: true });
    expect(lerLinha("10 mg/kg (máx. 1 g)", 20)).toMatchObject({ semMaximo: false, maximoNaoLido: false });
  });
});

describe("escalões de peso", () => {
  it("só calcula no escalão do doente", () => {
    const t = ">33–50 kg 15 mg/kg (sem exceder 3 g); >10–33 kg 15 mg/kg (sem exceder 2 g); ≤10 kg 7,5 mg/kg";
    expect(ver(t, 20)).toEqual(["outro-peso", "300 mg", "outro-peso"]);
    expect(ver("8 mg/kg se ≥ 30 kg ou 12 mg/kg se < 30 kg", 20)).toEqual(["outro-peso", "240 mg"]);
    expect(ver("Crianças com mais de 12 kg: 10 mg/kg", 10)).toEqual(["outro-peso"]);
  });
  it("o escalão do rótulo vale para as frases seguintes, na dúvida sem número", () => expect(ver("Crianças (<45 kg): 10 mg/kg/dia; otite: 30 mg/kg", 60)).toEqual(["outro-peso", "peso-duvidoso"]));
  it("uma tabela de comprimidos ou um exemplo não condicionam a dose", () => {
    expect(ver("200 µg/kg dose única (comp. 3 mg: 15–24 kg 1; 25–35 kg 2; 36–50 kg 3)", 70).map((x) => x.replace(/\D/g, ""))).toEqual(["14000"]);
    expect(ver("2 mg/kg/dia (por exemplo, 140 mg com 70 kg)", 50)).toEqual(["100 mg/dia"]);
  });
});

describe("todas as fichas publicadas", () => {
  const dir = new URL("../../../edicao/", import.meta.url);
  const todas = [...extrairBase(readFileSync(new URL("../../../index.html", import.meta.url), "utf8")),
    ...readdirSync(dir).filter((f) => f.endsWith(".json")).sort().flatMap((f) => JSON.parse(readFileSync(new URL(f, dir), "utf8")))].map((x) => normalizarFicha(x) as FichaV1);
  const num = (s: string) => Number(s.replace(/[\s\u00a0\u202f]/g, "").replace(",", "."));

  it.each([3.2, 20, 70])("com %d kg: o texto fica igual e cada número é o da ficha × peso, ou menos se houver máximo", (peso) => {
    let n = 0;
    for (const f of todas) for (const s of dosesDaFicha(f, peso)) {
      const linhas = String(f[s.campo]).split("\n").map((x) => x.trim()).filter((x) => /\/\s?kg(?!\p{L})/u.test(x));
      expect(s.comDose.map((l) => l.frases.map((x) => x.pedacos.map((p) => p.t).join("")).join(" "))).toEqual(linhas.map((x) => x.replace(/\s+/g, " ")));
      for (const p of s.comDose.flatMap((l) => l.frases.flatMap((x) => x.pedacos))) {
        if (!p.conta?.valor) continue;
        // Leitura independente: o último número antes da unidade.
        const escrito = num(p.t.replace(/(?<=[1-9]\d{0,2})\.(?=\d{3})/g, "").match(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:[.,]\d+)?)\)?\s*\p{L}[^\d]*?\/\s?kg/u)![1]!);
        const dado = num(p.conta.valor.split("=").pop()!.match(/(\d[\d\s\u00a0\u202f,]*)\)?\s*[\p{L}µμ]/u)![1]!);
        const esperado = escrito * peso;
        if (p.conta.estado === "ok") expect(Math.abs(dado - esperado) / esperado, `${f.id}: ${p.t} → ${p.conta.valor}`).toBeLessThan(0.006);
        else expect(dado, f.id).toBeLessThan(esperado);
        n++;
      }
    }
    expect(n).toBeGreaterThan(1500);
  });
});
