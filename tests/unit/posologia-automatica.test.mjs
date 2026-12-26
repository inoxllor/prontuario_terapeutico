/** Conferência automática dos resumos do Gemini com a fonte e fluxo do tradutor (D38). */
import { describe, it, expect } from "vitest";
import { execFileSync } from "node:child_process";
import { camposPorEscrever } from "../../scripts/revisao/lib.mjs";

const py = (codigo, dados = {}) => JSON.parse(execFileSync("python3", ["-c", `import sys, json
sys.path.insert(0, "scripts")
D = json.loads(sys.argv[1])
${codigo}`, JSON.stringify(dados)], { encoding: "utf8" }).trim().split("\n").pop());
const verificar = (campos, s42, extra = {}) => py(`from verificar_posologia import verificar
print(json.dumps(verificar(D["c"], D["s"])))`, { c: campos, s: { "4.1": "Tratamento da hipertensão arterial em adultos.", "4.2": s42, ...extra } });
const ok = { ind: "Hipertensão em adultos.", pos: "Adultos: 10 mg, via oral, uma vez por dia.", ir: "Sem recomendações específicas na FT.", ih: "Sem recomendações específicas na FT.", ped: "Não recomendado." };

describe("verificar_posologia", () => {
  it("aceita um resumo fiel", () => {
    expect(verificar(ok, "Adultos: 10 mg por via oral, uma vez por dia.").erros).toEqual([]);
  });
  it("recusa uma dose que não está na fonte", () => {
    expect(verificar({ ...ok, pos: "Adultos: 100 mg por dia." }, "Adultos: 10 mg por via oral, uma vez por dia.").erros.join()).toMatch(/pos: números que não estão na fonte: 100/);
  });
  it("recusa «sem recomendações» quando a fonte fala da função renal ou hepática", () => {
    const e = verificar(ok, "Dose de 10 mg por dia. Insuficiencia renal: ajustar si aclaramiento de creatinina < 50. Compromisso hepático: não é necessário ajuste.").erros;
    expect(e.some((x) => x.startsWith("ir:"))).toBe(true);
    expect(e.some((x) => x.startsWith("ih:"))).toBe(true);
  });
  it("não confunde «children» com Child-Pugh", () => {
    expect(verificar(ok, "Dose de 10 mg. The use in children under 12 years is not recommended.", {}).erros).toEqual([]);
  });
  it("recusa fonte vazia, texto por traduzir e diálise esquecida", () => {
    expect(verificar(ok, "").erros).toEqual(["fonte sem texto nas secções 4.1 ou 4.2"]);
    expect(verificar({ ...ok, ind: "Tratamiento de la hipertensión." }, "Adultos: 10 mg por dia, via oral.").erros.join()).toMatch(/por traduzir/);
    expect(verificar({ ...ok, ir: "ClCr < 30 ml/min: 10 mg." }, "10 mg por dia. ClCr < 30 ml/min: 10 mg. Hemodiálise: 10 mg após a sessão.").erros.join()).toMatch(/diálise/);
  });
  it("assinala doses da fonte que ficaram de fora e tabelas ilegíveis", () => {
    const v = verificar(ok, "Dose normal: 10 mg por dia. Endocardite: 24 M.U.I./dia. Ajustar conforme a tabela seguinte. Via oral.");
    expect(v.omitidas).toEqual(["24 M.U.I."]);
    expect(v.tabela_perdida).toBe(true);
  });
  it("recusa um resumo sem nenhuma das doses da fonte", () => {
    expect(verificar({ ...ok, pos: "Conforme a indicação." }, "Adultos: 10 mg por dia, via oral.").erros.join()).toMatch(/faltam 1 das 1 doses/);
  });
  it("lê milhares e colunas de tabela", () => {
    expect(verificar({ ...ok, pos: "Peso < 65 kg: 800 mg/dia; dose máxima 1200 mg." }, "Peso (kg) Dose < 65 800 mg. Dose máxima 1.200 mg por dia.")).toMatchObject({ erros: [], omitidas: [] });
  });
});

describe("tradutor", () => {
  const simular = (respostas) => py(`import traduzir_rascunhos_gemini as t
r = [json.loads(x) if isinstance(x, str) else x for x in D["r"]]
pedidos = []
def falso(prompt, chave, modelo):
    pedidos.append(modelo)
    x = r.pop(0)
    if x is None: raise t.Esgotado("HTTP 503")
    return {**{c: "Texto." for c in t.CAMPOS}, **x}
t.chamar_gemini = falso
m = t.Modelos("k", "principal", "reserva")
out = []
for _ in range(D["n"]):
    c, modelo, v = t.redigir("p", D["s"], m)
    out.append({"pos": c["pos"], "modelo": modelo, "erros": v["erros"], "nota": t.nota_conferencia(v)})
print(json.dumps({"out": out, "pedidos": pedidos}))`, respostas);
  const s = { "4.1": "Tratamento da hipertensão arterial em adultos.", "4.2": "Adultos: 10 mg por via oral, uma vez por dia." };

  it("pede uma correção quando a conferência falha e fica com a melhor resposta", () => {
    const r = simular({ n: 1, s, r: [{ ...ok, pos: "100 mg por dia." }, ok] });
    expect(r.out[0]).toMatchObject({ pos: ok.pos, erros: [], nota: "" });
  });
  it("devolve os erros se a correção também falhar", () => {
    expect(simular({ n: 1, s, r: [{ ...ok, pos: "10 mg; máximo 100 mg." }, { ...ok, pos: "10 mg; máximo 100 mg." }] }).out[0].erros).toHaveLength(1);
  });
  it("põe de lado o modelo principal depois de 2 falhas seguidas e regista o modelo que respondeu", () => {
    const r = simular({ n: 3, s, r: [null, ok, null, ok, ok] });
    expect(r.out.map((x) => x.modelo)).toEqual(["reserva", "reserva", "reserva"]);
    expect(r.pedidos).toEqual(["principal", "reserva", "principal", "reserva", "reserva"]);
  });
  it("mostra em nota as doses que ficaram de fora", () => {
    const f = { ...s, "4.2": s["4.2"] + " Dose máxima: 40 mg por dia." };
    expect(simular({ n: 1, s: f, r: [ok, ok] }).out[0].nota).toMatch(/\[Conferir na fonte: .*40 mg.*\]$/);
  });
});

describe("lotes de revisão", () => {
  it("«A FT não indica.» em posologia conta como por escrever", () => {
    const f = Object.fromEntries(["ind", "ea", "ci", "prec", "intx", "pos", "ir", "ih", "ped", "gr", "al"].map((c) => [c, "Texto."]));
    expect(camposPorEscrever({ ...f, pos: "A FT não indica." })).toEqual(["pos"]);
    expect(camposPorEscrever(f)).toEqual([]);
  });
});
