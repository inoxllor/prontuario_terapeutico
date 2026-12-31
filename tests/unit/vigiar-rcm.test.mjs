/** Vigilância dos RCM: comparação de versões, conferência das propostas e aplicação do que o RG aceita (D60). */
import { describe, it, expect } from "vitest";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { aplicar } from "../../scripts/rcm/aplicar.mjs";
import { idsMarcados } from "../../scripts/revisao/lib.mjs";

const py = (codigo, dados = {}) => JSON.parse(execFileSync("python3", ["-c", `import sys, json
sys.path.insert(0, "scripts/rcm")
D = json.loads(sys.argv[1])
${codigo}`, JSON.stringify(dados)], { encoding: "utf8" }).trim().split("\n").pop());
const dif = (a, b, s = "4.2") => py(`from comparar import diferencas, prioridade
d = diferencas({D["s"]: D["a"]}, {D["s"]: D["b"]})
print(json.dumps([d, prioridade(d) if d else 0]))`, { a, b, s });

describe("documentos", () => {
  it("reconhece as quatro fontes e ignora o resto", () => {
    expect(py(`from documentos import chave, endereco
u = [endereco("infomed", "4964"), endereco("ema", "eliquis"), endereco("cima", "65479"), endereco("fr", "60068034"), "https://doi.org/10.1/x", ""]
print(json.dumps([chave(x) for x in u]))`)).toEqual([["infomed", "4964"], ["ema", "eliquis"], ["cima", "65479"], ["fr", "60068034"], null, null]);
  });
  it("junta as subsecções da CIMA, onde está quase toda a posologia", () => {
    expect(py(`from documentos import juntar_cima
print(json.dumps(juntar_cima([{"seccion": "4", "contenido": "x"}, {"seccion": "4.2", "contenido": "a"}, {"seccion": "4.2.1", "contenido": "b"}, {"seccion": "4.6"}], lambda t: t)))`))
      .toEqual({ 4.2: "a\nb" });
  });

  it("lê as indicações da CIMA que vêm sem o número da 4.1 (labetalol)", () => {
    expect(py(`from documentos import juntar_cima
print(json.dumps(juntar_cima([{"seccion": "4", "contenido": "Indicaciones terapéuticas: HTA"}, {"seccion": "4.2", "contenido": "a"}], lambda t: t)))`))
      .toEqual({ 4.1: "Indicaciones terapéuticas: HTA", 4.2: "a" });
  });

  it("num PDF da EMA em que a 4.3 se perde, usa a outra leitura", () => {
    // Módulos fingidos: os verdadeiros precisam do pacote «requests», que nem todos os workflows instalam.
    expect(py(`import types, documentos
rcm_pt = sys.modules["rcm_pt"] = types.ModuleType("rcm_pt")
infomed = sys.modules["infomed"] = types.ModuleType("infomed")
infomed.rcm = sys.modules["infomed.rcm"] = types.ModuleType("infomed.rcm")
rcm_pt.secoes_do_rcm = lambda p: {"4.1": "i", "4.2": "p", "4.4": "Contraindicações misturadas"}
infomed.rcm.secoes = lambda p: {"4.1": "i", "4.2": "p", "4.3": "ci"}
print(json.dumps(documentos._ema(None)))`)["4.3"]).toBe("ci");
  });

  it("um documento guardado sem uma secção essencial volta a ser lido", () => {
    expect(py(`import datetime as dt
from vigiar import a_ler
v = {"verificado": "2027-01-03", "ema_data": "x"}
print(json.dumps(a_ler({"ema/a": [], "ema/b": []}, {"ema/a": v, "ema/b": {**v, "por_ler": True}}, dt.date(2027, 1, 4), None, {"a": ("x", ""), "b": ("x", "")})))`))
      .toEqual(["ema/b"]);
  });
  it("tira rodapés, números de página e o que vem depois da secção 4", () => {
    expect(py(`from documentos import arrumar
print(json.dumps([arrumar("Dose de 10 mg\\n\\f APROVADO EM\\n 06-05-2022\\n INFARMED\\npor dia."), arrumar("Dose de\\n12\\n\\f10 mg."), arrumar("Diálise.\\n5. PROPRIEDADES FARMACOLÓGICAS\\nATC")]))`))
      .toEqual(["Dose de 10 mg\npor dia.", "Dose de\n10 mg.", "Diálise."]);
  });
  it("lê só o que pode ter mudado", () => {
    expect(py(`import datetime as dt
from vigiar import a_ler
e = {k: {"verificado": "2027-01-03"} for k in ("cima/1", "cima/2", "ema/a", "ema/b", "infomed/1")}
e["ema/a"]["ema_data"] = e["ema/b"]["ema_data"] = "01/12/2026"
e["cima/4"] = {"verificado": "2026-09-01"}
docs = [*e, "cima/3"]
print(json.dumps(sorted(a_ler(docs, e, dt.date(2027, 1, 10), {"2"}, {"a": ("01/12/2026", ""), "b": ("05/01/2027", "")}))))`))
      .toEqual(["cima/2", "cima/3", "cima/4", "ema/b", "infomed/1"]);
  });
});

describe("comparar", () => {
  it("quebras de linha, traços e hifenização do PDF não são alterações", () => {
    expect(dif("Tomar 10–20 mg uma vez\npor dia. Não adminis-\ntrar à noite.", "Tomar 10-20 mg uma vez por dia. Não administrar à noite.")[0]).toEqual([]);
  });
  it.each([["2,5 mg por dia.", "25 mg por dia."], ["Dose se ClCr < 30.", "Dose se ClCr ≤ 30."], ["Uma vez por semana.", "Uma vez por dia."]])("apanha «%s» → «%s»", (a, b) => {
    expect(dif(a, b)[0]).toHaveLength(1);
  });
  it("põe primeiro os números da posologia e as contraindicações", () => {
    expect(dif("Máximo 3 g por dia.", "Máximo 2 g por dia.")[1]).toBe(1);
    expect(dif("Alergia.", "Alergia. Gravidez.", "4.3")[1]).toBe(1);
    expect(dif("Tomar com água.", "Tomar com comida.")[1]).toBe(2);
    expect(dif("Náuseas.", "Náuseas. Tosse.", "4.8")[1]).toBe(3);
  });
  it("valores trocados de linha numa tabela são assinalados, não escondidos", () => {
    const [d, p] = dif("ClCr 30: 10 mg ClCr 60: 20 mg", "ClCr 30: 20 mg ClCr 60: 10 mg");
    expect([d[0].disposicao, p]).toEqual([true, 4]);
  });
  it("diz que doses da ficha já não estão no documento", () => {
    expect(py(`from comparar import doses_desatualizadas
print(json.dumps(doses_desatualizadas({"pos": "Crise: 1 mg. Máx.: 3 mg/dia."}, {"4.2": "1 mg; máximo 3 mg por dia"}, {"4.2": "1 mg; máximo 2 mg por dia"})))`)).toEqual(["3 mg"]);
  });
});

describe("propostas", () => {
  const A = { 4.1: "Tratamento da artrite reumatoide ativa em adultos.", 4.2: "Adultos: 7,5 mg uma vez por semana. Máximo 25 mg por semana." };
  const B = { ...A, 4.2: "Adultos: 7,5 mg uma vez por semana. A dose máxima é de 20 mg por semana." };
  const ficha = { ind: "Artrite reumatoide.", pos: "Artrite reumatoide: 7,5 mg PO 1×/semana. Máx.: 25 mg/semana.", ir: "Não estudado.", ih: "Não estudado.", ped: "Não estudado." };
  const conferir = (texto, citacao = "A dose máxima é de 20 mg por semana.", campo = "pos") => py(`from propor import conferir
print(json.dumps(conferir(D["f"], D["c"], D["p"], D["a"], D["b"], {"pos"}, {"nome": "X 2,5 mg comprimidos"})))`, { f: ficha, c: campo, p: { texto, citacao }, a: A, b: B }).join(" | ");
  it("aceita a mudança que a frase nova justifica", () => {
    expect(conferir("Artrite reumatoide: 7,5 mg PO 1×/semana. Máx.: 20 mg/semana.")).toBe("");
  });
  it("recusa a troca de «por semana» por «por dia»", () => {
    expect(conferir("Artrite reumatoide: 7,5 mg PO 1×/dia. Máx.: 20 mg/semana.")).toMatch(/frequências que não estão na citação: 1\/dia/);
  });
  it("recusa números inventados, citações falsas ou antigas e campos de outra secção", () => {
    expect(conferir("Artrite reumatoide: 7,5 mg PO 1×/semana. Máx.: 30 mg/semana.")).toMatch(/números que não estão na citação: 30/);
    expect(conferir("Máx.: 20 mg/semana.", "A dose máxima é de 20 mg em cada mês.")).toMatch(/não está no documento novo/);
    expect(conferir("Dose: 7,5 mg 1×/semana.", "Adultos: 7,5 mg uma vez por semana.")).toMatch(/já estava na versão anterior/);
    expect(conferir("Contraindicado.", undefined, "ci")).toMatch(/não corresponde às secções/);
  });
  it("lê as frequências em várias línguas", () => {
    expect(py(`from propor import frequencias
print(json.dumps([sorted(frequencias(x)) for x in D]))`, ["uma vez por dia", "una vez al día", "2×/dia", "dos veces al día", "cada 12 h", "de 8 em 8 horas", "une fois par semaine", "dose semanal"]))
      .toEqual([["1/dia"], ["1/dia"], ["2/dia"], ["2/dia"], ["cada 12 h"], ["cada 8 h"], ["1/semana"], ["~semana"]]);
  });
});

describe("aplicação automática (D61)", () => {
  const perm = (campo, antes, depois) => py(`from propor import mais_permissiva
print(json.dumps(mais_permissiva(D["c"], D["a"], D["d"])))`, { c: campo, a: antes, d: depois });
  it.each([
    ["pos", "Dor: 10 mg PO 3×/dia. Máx.: 30 mg/dia.", "Dor: 10 mg PO 3×/dia. Máx.: 20 mg/dia."],
    ["ci", "Alergia.", "Alergia. Gravidez."],
    ["prec", "Vigiar a função renal.", "Vigiar a função renal. Suspender se houver icterícia."],
    ["ir", "ClCr < 30: 5 mg/dia.", "ClCr < 30: 5 mg/dia. ClCr < 15: contraindicado."],
  ])("deixa entrar a que protege mais (%s)", (c, a, d) => expect(perm(c, a, d)).toBe(""));
  it.each([
    ["pos", "Máx.: 20 mg/dia.", "Máx.: 30 mg/dia."],
    ["pos", "Dor: 10 mg cada 12 h.", "Dor: 10 mg cada 8 h."],
    ["pos", "Dor: 10 mg 1×/semana.", "Dor: 10 mg 1×/dia."],
    ["pos", "Máx.: 20 mg/dia.", "Máx.: 20 mg/dia. Casos graves: 40 mg/dia."],
    ["ci", "Alergia. Gravidez.", "Alergia."],
    ["ir", "ClCr < 30: contraindicado.", "ClCr < 15: contraindicado."],
    ["ih", "Não estudado.", "Não estudado. Na forma ligeira não é necessário ajuste."],
  ])("segura a que pode proteger menos (%s: %s → %s)", (c, a, d) => expect(perm(c, a, d)).not.toBe(""));
  it("só entra com a segunda leitura a confirmar", () => {
    const decidir = (r) => py(`from propor import decidir
class M:
    def pedir(self, p): return D, "falso"
x = {"ci": {"antes": "Alergia.", "depois": "Alergia. Gravidez.", "citacao": "Gravidez."}}
a, m, e = decidir({"ci": "Alergia."}, "X", [{"seccao": "4.3", "saiu": [], "entrou": ["Gravidez."]}], {}, x, M())
print(json.dumps([list(a), list(m)]))`, r);
    expect(decidir({ fiel: true })).toEqual([["ci"], []]);
    for (const r of [{ fiel: false, motivo: "x" }, { fiel: "true" }, {}, []]) expect(decidir(r)).toEqual([[], ["ci"]]);
  });
});

describe("issue e aplicação", () => {
  const f = { id: "xpto", dci: "Xpto", grupo: 1, pos: "Dor: 10 mg. Máx.: 30 mg/dia.", fonte: "RCM Xpto.", validada: "2026-12-12", revisor: "RG" };
  const prop = (antes = f.pos) => ({ xpto: { documento: "infomed/1", url: "u", versao: "01-01-2027", consultado: "2027-01-03", nome: "Xpto", campos: { pos: { antes, depois: "Dor: 10 mg. Máx.: 20 mg/dia.", citacao: "c" } }, secoes: { 4.2: "Máximo 20 mg." } } });
  const raiz = () => {
    const r = mkdtempSync(join(tmpdir(), "rcm-"));
    mkdirSync(join(r, "edicao"));
    writeFileSync(join(r, "edicao", "g01.json"), JSON.stringify([f, { id: "outra", pos: "1 mg" }], null, 1));
    return r;
  };
  it("muda só o campo aceite, regista a fonte e não toca na validação", () => {
    const r = raiz();
    expect(aplicar(r, ["xpto"], prop(), "2027-01-04", "RG")).toEqual({ aplicadas: ["xpto"], recusadas: [], porConfirmar: [] });
    const [n, outra] = JSON.parse(readFileSync(join(r, "edicao", "g01.json"), "utf8"));
    expect(n).toEqual({ ...f, pos: "Dor: 10 mg. Máx.: 20 mg/dia.", fonte: "RCM Xpto. Atualizada (pos) segundo a versão do documento de 01-01-2027 consultada em 03-01-2027; alteração aceite pelo RG em 04-01-2027." });
    expect(outra.pos).toBe("1 mg");
    expect(existsSync(join(r, "docs/revisoes/vigilancia/secoes-atualizadas.json.gz"))).toBe(true);
  });
  it("aplicada sozinha, a ficha deixa de estar validada e a fonte diz porquê", () => {
    const r = raiz(), p = join(r, "edicao", "g01.json");
    const val = { ...f, fonte: "RCM Xpto. Validada pelo RG em 12-12-2026." };
    writeFileSync(p, JSON.stringify([val], null, 1));
    expect(aplicar(r, ["xpto"], prop(), "2027-01-04", "").porConfirmar).toEqual(["xpto"]);
    const { validada: _v, revisor: _r, ...resto } = val;
    expect(JSON.parse(readFileSync(p, "utf8"))[0]).toEqual({ ...resto, pos: "Dor: 10 mg. Máx.: 20 mg/dia.", fonte: "RCM Xpto. Versão anterior validada pelo RG em 12-12-2026. Atualizada (pos) segundo a versão do documento de 01-01-2027 consultada em 03-01-2027; alteração automática, não revista por humano, em 04-01-2027." });
  });
  it("recusa se a ficha mudou entretanto, ou se a proposta mexer na validação", () => {
    expect(aplicar(raiz(), ["xpto"], prop("outro texto"), "2027-01-04", "RG").recusadas[0].motivo).toMatch(/mudou depois da proposta/);
    const p = prop();
    p.xpto.campos = { validada: { antes: "2026-12-12", depois: "2027-01-04" } };
    expect(aplicar(raiz(), ["xpto"], p, "2027-01-04", "RG").recusadas[0].motivo).toMatch(/não permitido/);
    expect(aplicar(raiz(), ["constructor"], prop(), "2027-01-04", "RG").aplicadas).toEqual([]);
  });
  it("o issue põe as doses primeiro, cabe no GitHub e nenhuma caixa vem marcada", () => {
    const corpo = py(`from vigiar import relatorio
d = lambda s: {"seccao": s, "saiu": ["Máximo 3 g."], "entrou": ["Máximo 2 g. " + "x" * 900], "disposicao": False, "numeros_saiu": ["3"], "numeros_entrou": ["2"]}
b = {"validada": False, "url": "u", "versao": "", "desatualizadas": [], "motivo": "m"}
its = [{**b, "id": f"b{i}", "dci": f"Beta{i}", "difs": [d("4.8")], "prioridade": 3} for i in range(90)]
its.append({**b, "id": "alfa", "dci": "Alfa", "difs": [d("4.2")], "prioridade": 1, "proposta": {"modelo": "g", "recusados": {"ir": ["números que não estão na citação: 9"]}, "campos": {"pos": {"antes": "3 g", "depois": "2 g", "citacao": "Máximo 2 g."}}}})
print(json.dumps(relatorio(its, ["aviso"], "2027-01-03", 60000)))`);
    expect(corpo.length).toBeLessThan(65000);
    expect(corpo.indexOf("### Alfa")).toBeLessThan(corpo.indexOf("### Beta"));
    expect(corpo).toMatch(/Não couberam aqui \d+ fichas/);
    expect(corpo).toMatch(/A mudar à mão\*\* .*`ir`: números que não estão na citação: 9/);
    expect(idsMarcados(corpo)).toEqual([]);
    expect(idsMarcados(corpo.replace("- [ ] `alfa`", "- [x] `alfa`"))).toEqual(["alfa"]);
  });
});
