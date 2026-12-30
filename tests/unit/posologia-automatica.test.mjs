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

describe("etiqueta qt nos bots (D43)", () => {
  it("o PR das posologias não perde etiquetas que entraram na main", () => {
    expect(py(`from juntar_pendentes import juntar_tags
print(json.dumps(juntar_tags("rascunho-cima, qt", "rascunho-cima, traducao-automatica")))`)).toBe("rascunho-cima, traducao-automatica, qt");
  });
  it("uma ficha só com o alerta qt continua na fila das interações, e o alerta é preservado", () => {
    expect(py(`from propor_interacoes_gemini import so_alerta_qt, juntar_int
qt = [["qt", "x", 3]]
print(json.dumps([so_alerta_qt([]), so_alerta_qt(qt), so_alerta_qt(qt + [["imao", "y", 3]]),
  juntar_int(qt, [["qt", "z", 1], ["qt, imao", "w", 2]]), juntar_int([], [["qt", "z", 1]])]))`))
      .toEqual([true, true, false, [["qt", "x", 3], ["imao", "w", 2]], [["qt", "z", 1]]]);
  });
});

describe("verificar_posologia", () => {
  it("aceita um resumo fiel", () => {
    expect(verificar(ok, "Adultos: 10 mg por via oral, uma vez por dia.").erros).toEqual([]);
  });
  it("recusa uma dose que não está na fonte", () => {
    expect(verificar({ ...ok, pos: "Adultos: 100 mg por dia." }, "Adultos: 10 mg por via oral, uma vez por dia.").erros.join()).toMatch(/pos: números que não estão na fonte: 100/);
  });
  it("exige a dose em massa quando a fonte conta comprimidos (D48)", () => {
    const v = (pos, nome) => py(`from verificar_posologia import verificar
print(json.dumps(verificar(D["c"], {"4.1": "Tratamento da dor moderada a intensa em adultos.", "4.2": "Adultos com dor moderada: tomar 2 comprimidos por via oral, no máximo 8 comprimidos por dia, com água."}, D["n"])))`, { c: { ...ok, pos }, n: nome }).erros.join();
    const nome = "Captor 37,5 mg/325 mg comprimidos";
    expect(v("Dor: 2 comprimidos, no máximo 8 comprimidos por dia.", nome)).toMatch(/só em unidades, sem a massa/);
    expect(v("Dor: 75 mg + 650 mg (2 comprimidos) PO. Máx.: 300 mg + 2600 mg/dia (8 comprimidos).", nome)).toBe("");
    expect(v("Dor: 80 mg + 650 mg (2 comprimidos) PO.", nome)).toMatch(/não estão na fonte: 80/);
    expect(v("Dor: 2 comprimidos PO.", "Marca comprimidos")).toBe("");
  });
  it("aceita em algarismos uma duração que a fonte dá por extenso, mas não uma inventada", () => {
    const fonte = "20 mg una vez al día durante un período de cuatro a ocho semanas; gástrica: seis semanas.";
    expect(verificar({ ...ok, pos: "Refluxo: 20 mg uma vez por dia, 4 a 8 semanas. Úlcera gástrica: 6 semanas." }, fonte).erros).toEqual([]);
    expect(verificar({ ...ok, pos: "Refluxo: 20 mg uma vez por dia, 12 semanas." }, fonte).erros.join()).toMatch(/números que não estão na fonte: 12/);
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
  it("recusa restos de espanhol e francês, mas aceita português parecido", () => {
    const fonte = "Adultos: 10 mg por via oral, uma vez por dia.";
    for (const ea of ["Frequentes: estreñimiento.", "Frequentes: Mareo, náuseas.", "erupción cutânea", "10 mg/día", "vómitos y náuseas", "Frequentes: Céphalées."])
      expect(verificar({ ...ok, ea }, fonte).erros.join(), ea).toMatch(/ea: texto por traduzir/);
    for (const ea of ["Pouco frequentes: micção dolorosa, agravá-las, tonturas.", "Serogrupos C, W-135 e Y: sem interferência.", "Diarreia, cefaleia, sangramento, dores."])
      expect(verificar({ ...ok, ea }, fonte).erros, ea).toEqual([]);
  });
  it("assinala doses da fonte que ficaram de fora e tabelas ilegíveis", () => {
    const v = verificar(ok, "Dose normal: 10 mg por dia. Endocardite: 24 M.U.I./dia. Ajustar conforme a tabela seguinte. Via oral.");
    expect(v.omitidas).toEqual(["24 M.U.I."]);
    expect(v.tabela_perdida).toBe(true);
  });
  it("vê as contraindicações da 4.3 e recusa termos ambíguos e remissões", () => {
    const f = "Adultos: 10 mg por dia, via oral.";
    expect(verificar(ok, f, { "4.3": "Hepatite aguda ou doença hepática grave." }).erros.join()).toMatch(/^ih: .*4\.3 contraindica/);
    expect(verificar(ok, f, { "4.3": "Hipersensibilidade à substância ativa." }).erros).toEqual([]);
    expect(verificar({ ...ok, ped: "Não recomendado/Contraindicado em <12 anos" }, f).erros.join()).toMatch(/ambíguo/);
    expect(verificar({ ...ok, ped: "Epilepsia: ver posologia por peso na FT." }, f).erros.join()).toMatch(/remete para a fonte/);
  });
  it("D42: a 4.3 prevalece quando o ajuste não diz que é contraindicado, exceto em uso conjunto", () => {
    const f = "Adultos: 10 mg por dia, via oral. Insuficiência renal: precaução.", ir = "Recomenda-se precaução.";
    expect(verificar({ ...ok, ir }, f, { "4.3": "Insuficiência renal grave." }).erros.join()).toMatch(/^ir: .*4\.3 contraindica/);
    expect(verificar({ ...ok, ir: "Grave: contraindicado. Restantes: precaução." }, f, { "4.3": "Insuficiência renal grave." }).erros).toEqual([]);
    expect(verificar({ ...ok, ir }, f, { "4.3": "Administração conjunta de colchicina em doentes com insuficiência renal." }).erros).toEqual([]);
  });
  it("D42: recusa a marca de precaução mal usada e a contraindicação só entre parênteses", () => {
    const f = "Adultos: 10 mg por dia, via oral.", m = "(por precaução, dúvida na fonte: a 4.2 e a 4.3 não coincidem)";
    expect(verificar({ ...ok, ih: `Contraindicado ${m}.` }, f, { "4.3": "Insuficiência hepática grave." }).erros).toEqual([]);
    expect(verificar({ ...ok, ih: "Contraindicado (por precaução: contraindicação na 4.3)." }, f).erros.join()).toMatch(/^ih: «por precaução»/);
    expect(verificar({ ...ok, ih: "Usar com cuidado (contraindicado se grave)." }, f, { "4.3": "Insuficiência hepática grave." }).erros.join()).toMatch(/^ih: não diz que é contraindicado/);
    expect(verificar({ ...ok, ir: "ClCr grave: contraindicado." }, f).erros.join()).toMatch(/^ir: «ClCr» só com valores/);
  });
  it("recusa caracteres de outro alfabeto (nortriptilina, PR 165), mas aceita letras gregas", () => {
    const f = "Adultos: 10 mg por dia, via oral.";
    expect(verificar({ ...ok, ea: "Raros: ac اینacatisia." }, f).erros.join()).toMatch(/^ea: caracteres de outro alfabeto/);
    expect(verificar({ ...ok, ea: "Interferão β; bloqueadores α." }, f).erros).toEqual([]);
  });
  it("recusa rótulos vazios do modelo (mifepristona, petidina)", () => {
    const f = "Adultos: 10 mg por dia, via oral.";
    expect(verificar({ ...ok, pos: "Dor: 10 mg PO, 1×/dia. Máx.: …" }, f).erros.join()).toMatch(/modelo de formato/);
    expect(verificar({ ...ok, pos: "Dor: 10 mg PO, 1×/dia. Máx.: A fonte não indica." }, f).erros.join()).toMatch(/modelo de formato/);
  });
  it("recusa a marca comercial em vez do princípio ativo (econazol, RG, 29-12-2026)", () => {
    const f = "Adultos: 10 mg por dia, via oral.";
    expect(verificar({ ...ok, ind: "Aplicar Pevaryl creme nas regiões afetadas." }, f).erros.join()).toMatch(/^ind: tem a marca comercial.*Pevaryl/);
    expect(verificar({ ...ok, ind: "Aplicar econazol creme nas regiões afetadas." }, f).erros).toEqual([]);
    expect(verificar({ ...ok, ind: "Dor crónica (não consta do RCM Durogesic; confirmar)." }, f).erros).toEqual([]);
  });
  it("recusa a dose do dia inteiro escrita como dose por toma (ribavirina, 29-12-2026)", () => {
    const f = "Adultos: 800 mg al día, 4 comprimidos de 200 mg: 2 por la mañana y 2 por la noche.";
    expect(verificar({ ...ok, pos: "Hepatite C: 800 mg (4 comprimidos de 200 mg) PO 2×/dia (2 de manhã, 2 à noite)." }, f).erros.join()).toMatch(/^pos: a dose do dia inteiro/);
    expect(verificar({ ...ok, pos: "Hepatite C: 800 mg/dia PO em 2 tomas (400 mg de manhã + 400 mg à noite)." }, f).erros.join()).not.toMatch(/dia inteiro/);
    expect(verificar({ ...ok, pos: "Hepatite C: 400 mg (2 comprimidos de 200 mg) PO 2×/dia (2 de manhã, 2 à noite)." }, f).erros.join()).not.toMatch(/dia inteiro/);
  });
  it("recusa o modelo de formato copiado do pedido", () => {
    expect(verificar({ ...ok, ir: "ClCr a–b: ajuste; <c: ajuste" }, "Adultos: 10 mg por dia, via oral.").erros.join()).toMatch(/^ir: tem o modelo de formato/);
  });
  it("recusa um resumo sem nenhuma das doses da fonte", () => {
    expect(verificar({ ...ok, pos: "Conforme a indicação." }, "Adultos: 10 mg por dia, via oral.").erros.join()).toMatch(/faltam 1 das 1 doses/);
  });
  it("normaliza falsos amigos do espanhol sem tocar nos números", () => {
    expect(py(`from verificar_posologia import normalizar
print(json.dumps(normalizar(D["t"])))`, { t: "infarto; 1 remendo do envase prévio, 850 mg de hidrocloruro de metformina; anticoncecional" }))
      .toBe("enfarte; 1 adesivo da embalagem anterior, 850 mg de cloridrato de metformina; contracetivo");
    expect(py(`from verificar_posologia import normalizar
print(json.dumps(normalizar(D["t"])))`, { t: "Lactantes (3-23 meses) e lactantes (3-23 meses); efeitos no lactante; mães lactantes; ratos lactantes" }))
      .toBe("Lactentes (3-23 meses) e lactentes (3-23 meses); efeitos no lactente; mães lactantes; ratos lactantes");
  });
  it("o gate dos PRs (D41) só apanha resumos automáticos por validar que mudaram", () => {
    const ids = py(`import tempfile, subprocess
from pathlib import Path
from verificar_posologia import alteradas
d = Path(tempfile.mkdtemp()); (d / "edicao").mkdir()
g = lambda *a: subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", *a], cwd=d, check=True, capture_output=True)
esc = lambda fs: (d / "edicao/g01.json").write_text(json.dumps(fs))
base = [{"id": i, "pos": "x", "tags": "traducao-automatica"} for i in ("igual", "mudou", "validada")] + [{"id": "humana", "pos": "x", "tags": ""}]
esc(base); g("init"); g("add", "."); g("commit", "-m", "x")
for f in base[1:]: f["pos"] = "y"
base[2]["validada"] = "2026-12-26"
esc(base + [{"id": "nova", "pos": "z", "tags": "rascunho-cima, traducao-automatica"}])
print(json.dumps(sorted(alteradas("HEAD", d))))`);
    expect(ids).toEqual(["mudou", "nova"]);
  });
  it("lê milhares e colunas de tabela", () => {
    expect(verificar({ ...ok, pos: "Peso < 65 kg: 800 mg/dia; dose máxima 1200 mg." }, "Peso (kg) Dose < 65 800 mg. Dose máxima 1.200 mg por dia.")).toMatchObject({ erros: [], omitidas: [] });
  });
});

describe("tradutor", () => {
  const simular = (respostas) => py(`import traduzir_rascunhos_gemini as t
r = [json.loads(x) if isinstance(x, str) else x for x in D["r"]]
pedidos = []
class Falso:
    def __init__(self, nome): self.nome, self.intervalo, self.max_chars = nome, 0, D.get("max", {}).get(nome, 10**6)
    def pedir(self, prompt):
        pedidos.append(self.nome)
        x = r.pop(0)
        if isinstance(x, dict) and x.get("falha"): raise t.Esgotado(x["falha"])
        return {**{c: "Texto." for c in t.CAMPOS}, **x}
m = t.Modelos([Falso(n) for n in D.get("cadeia", ["principal", "reserva"])])
out = []
for _ in range(D["n"]):
    try: c, modelo, v = t.redigir("p" * 100, D["s"], m)
    except Exception as e:
        out.append({"excecao": type(e).__name__}); continue
    out.append({"pos": c["pos"], "modelo": modelo, "erros": v["erros"], "nota": t.nota_conferencia(v)})
print(json.dumps({"out": out, "pedidos": pedidos}))`, respostas);
  const F = { falha: "HTTP 503" }, DIA = { falha: "DEFINITIVO HTTP 429 PerDay" };
  const s = { "4.1": "Tratamento da hipertensão arterial em adultos.", "4.2": "Adultos: 10 mg por via oral, uma vez por dia." };

  it("pede uma correção quando a conferência falha e fica com a melhor resposta", () => {
    const r = simular({ n: 1, s, r: [{ ...ok, pos: "100 mg por dia." }, ok] });
    expect(r.out[0]).toMatchObject({ pos: ok.pos, erros: [], nota: "" });
  });
  it("D42: se o termo continuar ambíguo, fica o mais restritivo, assinalado", () => {
    const x = { ...ok, pos: "10 mg por dia. Idosos: não recomendado/contraindicado." };
    const r = simular({ n: 1, s, r: [x, x] }).out[0];
    expect(r.erros).toEqual([]);
    expect(r.pos).toMatch(/^10 mg por dia\. Idosos: Contraindicado\. \(por precaução, dúvida na fonte: /);
  });
  it("devolve os erros se a correção também falhar", () => {
    expect(simular({ n: 1, s, r: [{ ...ok, pos: "10 mg; máximo 100 mg." }, { ...ok, pos: "10 mg; máximo 100 mg." }] }).out[0].erros).toHaveLength(1);
  });
  it("põe de lado o modelo principal depois de 2 falhas seguidas e regista o modelo que respondeu", () => {
    const r = simular({ n: 3, s, r: [F, ok, F, ok, ok] });
    expect(r.out.map((x) => x.modelo)).toEqual(["reserva", "reserva", "reserva"]);
    expect(r.pedidos).toEqual(["principal", "reserva", "principal", "reserva", "reserva"]);
  });
  it("com todos os modelos sobrecarregados, não tira nenhum ao fim de 2 falhas", () => {
    const r = simular({ n: 3, s, r: [F, F, F, F, ok] });
    expect(r.out[2].modelo).toBe("principal");
  });
  it("sem quota no dia, percorre a cadeia toda e só para quando não resta nenhum modelo", () => {
    const r = simular({ n: 3, s, cadeia: ["gemini", "lite", "gemma", "openrouter"], r: [DIA, DIA, DIA, ok, DIA] });
    expect(r.out[0].modelo).toBe("openrouter");
    expect(r.out[1].excecao).toBe("Esgotado");
    expect(r.out[2].excecao).toBe("Esgotado");
    expect(r.pedidos).toEqual(["gemini", "lite", "gemma", "openrouter", "openrouter"]);
  });
  it("D44: a lista de uso corrente só tem ids de fichas existentes, sem repetidos", () => {
    expect(py(`import glob
ids = json.load(open("docs/cobertura/uso-corrente.json"))["ids"]
fichas = {f["id"] for p in glob.glob("edicao/g*.json") for f in json.load(open(p))}
print(json.dumps([len(ids) - len(set(ids)), sorted(set(ids) - fichas)]))`)).toEqual([0, []]);
  });
  it("adia a ficha se só restarem modelos onde ela não cabe", () => {
    const r = simular({ n: 1, s, cadeia: ["gemini", "groq"], max: { groq: 10 }, r: [DIA] });
    expect(r.out[0].excecao).toBe("NaoCabe");
  });
  it("mostra em nota as doses que ficaram de fora", () => {
    const f = { ...s, "4.2": s["4.2"] + " Dose máxima: 40 mg por dia." };
    expect(simular({ n: 1, s: f, r: [ok, ok] }).out[0].nota).toMatch(/\[Conferir na fonte: .*40 mg.*\]$/);
  });
});

describe("modelos_ia", () => {
  it("uma sobrecarga passageira não tira o último modelo; ao fim de 6 falhas seguidas tira", () => {
    const correr = (falhas) => py(`import modelos_ia as M
class F:
    nome, max_chars, intervalo, n = "lite", 10**6, 0, 0
    def pedir(self, _):
        self.n += 1
        if self.n <= D["f"]: raise M.Esgotado("HTTP 503")
        return {"ok": 1}
M.Modelos.ESPERA = 0
m, out = M.Modelos([F()]), []
for _ in range(7):
    try: m.pedir("x"); out.append("ok")
    except Exception as e: out.append(type(e).__name__)
print(json.dumps(out))`, { f: falhas });
    expect(correr(3)).toEqual(["ValueError", "ValueError", "ValueError", "ok", "ok", "ok", "ok"]);
    expect(correr(9)).toEqual([...Array(5).fill("ValueError"), "Esgotado", "Esgotado"]);
  });
  it("as reservas externas só entram com chave e as variáveis vazias contam como ausentes", () => {
    const c = (env) => py(`from modelos_ia import cadeia
print(json.dumps([m.nome for m in cadeia(D)]))`, env);
    expect(c({ GEMINI_API_KEY: "x", GEMINI_MODEL: "", OPENROUTER_API_KEY: "", GROQ_API_KEY: "" })).toEqual(["gemini-flash-latest", "gemini-flash-lite-latest", "gemma-4-31b-it"]);
    expect(c({ OPENROUTER_API_KEY: "x", OPENROUTER_MODEL: "a/b:free", GROQ_API_KEY: "y" })).toEqual(["OpenRouter: a/b:free", "Groq: openai/gpt-oss-120b"]);
    expect(c({})).toEqual([]);
  });
  it("junta outras versões do Gemini, só de texto e da mais recente para a mais antiga", () => {
    const g = (n, m = "generateContent") => ({ name: `models/${n}`, supportedGenerationMethods: [m] });
    const m = [g("gemini-2.5-flash"), g("gemini-3.5-flash"), g("gemini-3.1-flash-lite"), g("gemini-3.5-flash-preview-09-2026"), g("gemini-3.5-flash-image"),
      g("gemini-2.5-flash-preview-tts"), g("gemini-3.5-pro"), g("gemini-3-flash", "bidiGenerateContent")];
    expect(py(`from modelos_ia import cadeia, escolher_gemini
print(json.dumps([m.nome for m in cadeia({"GEMINI_API_KEY": "x"}, lambda c: escolher_gemini(D))]))`, m)).toEqual(["gemini-flash-latest", "gemini-3.5-flash",
      "gemini-3.5-flash-preview-09-2026", "gemini-2.5-flash", "gemini-flash-lite-latest", "gemini-3.1-flash-lite", "gemma-4-31b-it"]);
  });
  it("escolhe modelos gratuitos com contexto suficiente e lê JSON com texto à volta", () => {
    expect(py(`from modelos_ia import escolher_openrouter, ler_json
print(json.dumps([escolher_openrouter(D["m"]), ler_json(D["t"])]))`, {
      m: [{ id: "z-ai/glm-5.3", context_length: 1e6 }, { id: "z-ai/glm-5.3:free", context_length: 1e6 }, { id: "google/gemma-4-31b-it:free", context_length: 262144 }, { id: "nvidia/nemotron-3-ultra:free", context_length: 8000 }],
      t: "<think>{x}</think>Aqui está:\n```json\n{\"pos\": \"10 mg\"}\n```",
    })).toEqual([["z-ai/glm-5.3:free", "google/gemma-4-31b-it:free"], { pos: "10 mg" }]);
  });
});

describe("lotes de revisão", () => {
  it("«A FT não indica.» em posologia conta como por escrever", () => {
    const f = Object.fromEntries(["ind", "ea", "ci", "prec", "intx", "pos", "ir", "ih", "ped", "gr", "al"].map((c) => [c, "Texto."]));
    expect(camposPorEscrever({ ...f, pos: "A FT não indica." })).toEqual(["pos"]);
    expect(camposPorEscrever(f)).toEqual([]);
  });
});

describe("fontes (D40)", () => {
  it("aceita uma 4.1 curta e recusa uma 4.2 vazia", () => {
    const tem = (s) => py("from verificar_posologia import tem_fonte\nprint(json.dumps(tem_fonte(D)))", s);
    expect(tem({ "4.1": "Anticoncepción oral", "4.2": "Un comprimido diario durante 28 días." })).toBe(true);
    expect(tem({ "4.1": "Anticoncepción oral", "4.2": "" })).toBe(false);
  });
});

describe("normalizar_posologia: a forma muda, o conteúdo não (D48)", () => {
  const norma = (t, linhas = false) => py(`from normalizar_posologia import norma
print(json.dumps(norma(D["t"], D["l"])))`, { t, l: linhas });
  const conserva = (a, d) => py(`from normalizar_posologia import conserva
print(json.dumps(conserva(D["a"], D["d"])))`, { a, d });
  it("metotrexato semanal nunca passa a diário (erro de um modelo a 29-12-2026)", () => {
    const antes = "Artrite reumatoide: 7,5 mg uma vez por semana, por via oral.";
    expect(norma(antes)).toBe("Artrite reumatoide: 7,5 mg 1×/semana, PO.");
    expect(conserva(antes, norma(antes))).toEqual([]);
    expect(conserva(antes, "Artrite reumatoide: 7,5 mg 1×/dia, PO.").join()).toMatch(/período/);
  });
  it("abrevia vias, frequências, intervalos e máximos", () => {
    expect(norma("Dor: 400 a 800 mg, via oral, duas a três vezes ao dia, de 8 em 8 horas, dose máxima de 2400 mg por dia."))
      .toBe("Dor: 400–800 mg, PO, 2–3×/dia, cada 8 h. Máx.: 2400 mg/dia.");
    expect(norma("Aumentar de 10 a 20 mg.")).toBe("Aumentar de 10 a 20 mg.");
    expect(norma("Não exceder a dose máxima de 40 mg.")).toBe("Não exceder a dose máxima de 40 mg.");
  });
  it("põe cada indicação na sua linha e não toca nas notas", () => {
    expect(norma("Dor: 1 g. Febre: 500 mg. [Fonte: via oral]", true)).toBe("Dor: 1 g.\nFebre: 500 mg. [Fonte: via oral]");
  });
  it("intervalos «8/8 h» passam a «cada 8 h», sem virar vezes por dia", () => {
    const antes = "Dor: 500 mg de 6/6 a 8/8 h; graves: 1 g 12/12 h.";
    expect(norma(antes)).toBe("Dor: 500 mg cada 6–8 h; graves: 1 g cada 12 h.");
    expect(conserva(antes, norma(antes))).toEqual([]);
    expect(conserva("1 g 12/12 h", "1 g cada 8 h")).not.toEqual([]);
  });
  it("troca só os campos pedidos da ficha certa", () => {
    const txt = '[{"id":"a","pos":"x"},\n{ "id": "b", "pos": "x", "validada": "2026-12-20" }]';
    expect(py(`from normalizar_posologia import trocar
print(json.dumps(trocar(D, json.loads(D)[1], {"pos": "y"})))`, txt)).toBe(txt.replace('"b", "pos": "x"', '"b", "pos": "y"'));
  });
  it("recusa números, ordem ou palavras trocadas", () => {
    expect(conserva("5 mg, depois 10 mg", "10 mg, depois 5 mg").join()).toMatch(/ordem/);
    expect(conserva("Não usar", "Usar").join()).toMatch(/palavras/);
  });
  it("aplicada duas vezes dá o mesmo", () => {
    const t = norma("HTA: 5 mg por via oral uma vez por dia. Angina: 10 mg a cada 12 horas.", true);
    expect(norma(t, true)).toBe(t);
  });
});

describe("nome da fonte com a dosagem", () => {
  const nome = (f, s) => py(`from verificar_posologia import nome_completo
print(json.dumps(nome_completo(D["f"], D["s"])))`, { f, s });
  const f = { dci: "Pravastatina + Fenofibrato", apres: "Cápsula 40 mg + 160 mg [Infomed, 21-12-2026; não validado]" };
  it("junta DCI e apresentações quando o RCM só traz a marca", () => {
    expect(nome(f, { nome: "Pravafenix" })).toBe("Pravafenix (Pravastatina + Fenofibrato; apresentações: Cápsula 40 mg + 160 mg)");
  });
  it("não mexe no nome que já tem a dosagem", () => {
    expect(nome(f, { nome: "Pravafenix 40 mg cápsulas" })).toBe("Pravafenix 40 mg cápsulas");
  });
});
