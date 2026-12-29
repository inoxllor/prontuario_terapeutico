import { describe, it, expect } from "vitest";
import { execFileSync } from "node:child_process";

// Copia mínima do repositório numa pasta temporária, para não tocar nos dados reais.
const py = (codigo) => JSON.parse(execFileSync("python3", ["-c", `import sys, json, tempfile, pathlib
sys.path.insert(0, "scripts")
import fichas_em_espera as m
t = pathlib.Path(tempfile.mkdtemp())
(t / "edicao").mkdir(); (t / "docs/cobertura").mkdir(parents=True)
(t / "edicao/g01.json").write_text('[\\n{\\n "id": "a",\\n "dci": "A",\\n "grupo": 1\\n}\\n]\\n')
(t / "atc.json").write_text('{\\n "fichas": {\\n  "a": {"codigos": []}\\n }\\n}\\n')
m.RAIZ, m.ESPERA, m.TENTATIVAS = t, t / "docs/cobertura/em-espera.json", t / "docs/cobertura/tent.json"
m.gravar([{"lote": 1, "ficha": {"id": i, "dci": i.upper(), "grupo": 1, "cod": "1.1", "marcas": "M", "apres": "P", "tags": "rascunho-ema", "rcm": "https://x", "fonte": "F"}, "atc": {"codigos": [], "nota": "n"}} for i in ("b", "c", "d")])
ler = lambda p: (t / p).read_text()
antes = [ler("edicao/g01.json"), ler("atc.json")]
${codigo}
`], { encoding: "utf8" }));

describe("fichas novas em espera (D56)", () => {
  it("liberta por ordem e, sem texto, devolve tudo sem deixar rasto", () => {
    const r = py(`ids = m.libertar(2)
meio = [f["id"] for f in json.loads(ler("edicao/g01.json"))]
d = m.devolver()
print(json.dumps({"ids": ids, "meio": meio, "d": d, "igual": [ler("edicao/g01.json"), ler("atc.json")] == antes}))`);
    expect(r).toEqual({ ids: ["b", "c"], meio: ["a", "b", "c"], d: [0, 3], igual: true });
  });

  it("a ficha com texto fica no site e sai da lista de espera", () => {
    const r = py(`m.libertar(2)
p = t / "edicao/g01.json"
fs = json.loads(p.read_text())
fs[1].update(pos="Dose: 1 mg PO 1×/dia.", tags="rascunho-ema, traducao-automatica")
p.write_text(json.dumps(fs, ensure_ascii=False, indent=1).replace("\\n  ", "\\n ").replace("\\n {", "\\n{").replace("\\n }", "\\n}"))
d = m.devolver()
print(json.dumps({"d": d, "site": [f["id"] for f in json.loads(p.read_text())], "atc": list(json.loads(ler("atc.json"))["fichas"]), "espera": [e["ficha"]["id"] for e in m.ler()]}))`);
    expect(r).toEqual({ d: [1, 2], site: ["a", "b"], atc: ["a", "b"], espera: ["c", "d"] });
  });

  it("uma ficha recusada três vezes deixa de ser libertada", () => {
    const r = py(`m.TENTATIVAS.write_text(json.dumps({"b": {"n": 3}}))
print(json.dumps(m.libertar(1)))`);
    expect(r).toEqual(["c"]);
  });
});
