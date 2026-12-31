import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { agruparEscaloes, calcularRenal, escaloes, escaloesAplicaveis } from "../../../app/src/domain/renal";

const adulto = { idade: 65, sexo: "M" as const, peso: 75, altura: 175, creatinina: 1, unidade: "mg" as const };

describe("segurança da calculadora renal", () => {
  it("não calcula para menores de 18 anos nem para idades fora do intervalo", () => {
    expect(calcularRenal({ ...adulto, idade: 17 })).toBeNull();
    expect(calcularRenal({ ...adulto, idade: 0 })).toBeNull();
    expect(calcularRenal({ ...adulto, idade: 121 })).toBeNull();
  });
  it("recusa valores não finitos", () => {
    expect(calcularRenal({ ...adulto, peso: Infinity })).toBeNull();
    expect(calcularRenal({ ...adulto, creatinina: NaN })).toBeNull();
  });
  it.each(["TFGe 30–59", "TFG 30–59", "eGFR 30–59", "ClCr 30–59"])("interpreta o marcador renal em %s", (texto) => {
    const lista = escaloes(texto);
    expect(lista[0]?.min).toBe(30);
    expect(lista[0]?.max).toBeCloseTo(60, 2);
    expect(lista[0]?.usaTfg).toBe(texto.startsWith("TFG") || texto.startsWith("TFGe") || texto.startsWith("eGFR"));
  });
  it("aplica o escalão TFGe ao valor TFGe e não à ClCr", () => {
    const r = calcularRenal(adulto)!;
    const [aplicavel] = escaloesAplicaveis(escaloes("TFGe 30–59"), r);
    if (r.tfge >= 30 && r.tfge < 60) expect(aplicavel?.valor).toBe(r.tfge);
    else expect(aplicavel).toBeUndefined();
  });
});

describe("escalões: na dúvida não se destaca nada", () => {
  const regras = (ir: string, v: number) => escaloesAplicaveis(escaloes(ir), { cg: v, tfge: v }).map((h) => h.escalao.texto);
  const enoxaparina = "ClCr 50–80: sem ajuste; 15–29: profilaxia 20 mg 1×/dia; tratamento 1 mg/kg 1×/dia; STEMI <75 anos: 30 mg IV; ≥75 anos: sem bólus; <15: não recomendado.";
  it("a idade não é lida como função renal (enoxaparina)", () => {
    expect(regras(enoxaparina, 9)).toEqual(["<15: não recomendado."]);
    expect(regras(enoxaparina, 117)).toEqual([]);
  });
  it("mostra todas as regras do escalão, não só a primeira (enoxaparina)", () => {
    expect(regras(enoxaparina, 24)).toEqual(["15–29: profilaxia 20 mg 1×/dia", "tratamento 1 mg/kg 1×/dia", "STEMI <75 anos: 30 mg IV", "≥75 anos: sem bólus"]);
  });
  it.each(["em IR grave, considerar <100 mg/dia", "IR: reduzir a dose em 25–50%", "creatinina >5 mg/dL: perfusão lenta", "Adultos ≥25 kg", "crianças de 1–13 anos", "creatinina ≥250 µmol/L: evitar", "PAS <100 mmHg"])("«%s» não tem limite renal", (t) => {
    expect(escaloes(t)[0]!.min).toBeNull();
  });
  it.each([["ClCr 30-<50 ml/min: A", 30, 49], ["ClCr ≥ 50 a < 80 ml/min: A", 50, 79], ["60 > ClCr ≥ 30 ml/min: A", 30, 59], ["ClCr < 50-30 ml/min: A", 30, 49], ["ClCr 60 - 40 ml/min: A", 40, 60], ["ClCr > 30 e < 80 ml/min: A", 31, 79]] as const)("lê o intervalo «%s»", (t, de, a) => {
    for (const v of [de, a]) expect(regras(t, v)).toEqual([t]);
    for (const v of [de - 1, a + 1]) expect(regras(t, v)).toEqual([]);
  });
  it("valor entre dois escalões fica no de menor função renal", () => {
    expect(regras("ClCr >30: dose habitual; 15–30: metade", 30.6)).toEqual(["15–30: metade"]);
  });
  it("um aparte entre parênteses com «;» não cria escalões próprios", () => {
    expect(regras("<50: não usar. Esquema anterior (24/24 h se ≥60; 36/36 h se 40–59) não consta do RCM", 45)).toEqual(["<50: não usar"]);
  });
  it("uma condição renal que não se sabe ler não continua o escalão anterior", () => {
    expect(regras("ClCr <30: evitar; ClCr superior a 60 ml/min: 200 mg", 20)).toEqual(["ClCr <30: evitar"]);
  });
});

describe("escalões: a via ou a indicação acompanha sempre a dose", () => {
  const regras = (ir: string, v: number, tfge = v) => escaloesAplicaveis(escaloes(ir), { cg: v, tfge }).map((h) => [h.escalao.contexto, h.escalao.texto]);
  it("oral e IV no mesmo texto (cefuroxima)", () => {
    expect(regras("Oral — ClCr ≥30: sem ajuste; <10: dose habitual cada 48 h; hemodiálise: no fim da sessão. IV — ClCr >20: sem ajuste; <10: 750 mg cada 24 h.", 9)).toEqual([
      ["Oral", "<10: dose habitual cada 48 h"], ["Oral", "hemodiálise: no fim da sessão"], ["IV", "<10: 750 mg cada 24 h."],
    ]);
  });
  it("não corta a dose num parêntese com abreviatura ou «;» (aciclovir)", () => {
    expect(regras("IV: ClCr 25–50: cada 12 h; <10 (incl. DPCA e hemodiálise): metade da dose cada 24 h. Oral: ClCr <10: 200 mg cada 12 h", 9)).toEqual([
      ["IV", "<10 (incl. DPCA e hemodiálise): metade da dose cada 24 h"], [null, "Oral: ClCr <10: 200 mg cada 12 h"],
    ]);
  });
  it("um título em linha própria vale até ao seguinte (pramipexol)", () => {
    expect(regras("Parkinson. ClCr >50: A; <20: B. Pernas inquietas. ClCr ≥20: C; <20: D", 10)).toEqual([["Parkinson", "<20: B"], ["Pernas inquietas", "<20: D"]]);
  });
  it("as doses pediátricas não herdam «Adultos» (ceftazidima + avibactam)", () => {
    expect(regras("Adultos: ClCr 31–50 ml/min, 1 g; 16–30 ml/min, 0,75 g.\n2 a <18 anos: 31–50 ml/min/1,73 m², 25 mg/kg; 16–30, 18,75 mg/kg", 20)).toEqual([["Adultos", "16–30 ml/min, 0,75 g"], ["2 a <18 anos", "16–30, 18,75 mg/kg"]]);
  });
  it("texto que não se sabe ler como cabeçalho não passa o anterior", () => {
    expect(regras("Oral: ClCr <30: A; em crianças pequenas com ClCr <30 ml/min: B; <10: C", 5).map((r) => r[0])).toEqual([null, null, null]);
  });
  it("uma frase nova que nomeia a ClCr recomeça sem contexto", () => {
    expect(regras("Oral: ClCr <30: A. ClCr <15: B", 10)).toEqual([[null, "Oral: ClCr <30: A"], [null, "ClCr <15: B"]]);
  });
  it.each([["ClCr >50 a ≤80 ml/min: A", 51, 80], ["ClCr ≥30 a ≤50 ml/min: A", 30, 50]] as const)("lê «%s»", (t, de, a) => {
    for (const v of [de, a]) expect(regras(t, v)).toEqual([[null, t]]);
    for (const v of [de - 1, a + 1]) expect(regras(t, v)).toEqual([]);
  });
  it("escalões por quilo de peso não se destacam (foscarneto)", () => {
    expect(regras("Indução, por ClCr em ml/min/kg:\n>1,6: 60. 1,6–1,4: 60", 90)).toEqual([]);
  });
  it("cada escalão usa a medida que nomeia, mesmo com ClCr e TFGe no mesmo texto", () => {
    expect(regras("ClCr <30: A; <15: B. TFGe <50: C", 40, 20)).toEqual([[null, "TFGe <50: C"]]);
  });
});

describe("tabela renal agrupada (D63)", () => {
  it("cefuroxima: um grupo por via, pela ordem do texto", () => {
    const g = agruparEscaloes(escaloes("Oral — ClCr ≥30: A; <10: B. IV — ClCr >20: C; <10: D"));
    expect(g.map((x) => [x.nome, x.linhas.map((l) => l.texto)])).toEqual([["Oral", ["ClCr ≥30: A", "<10: B"]], ["IV", ["ClCr >20: C", "<10: D"]]]);
  });
  it("em todas as fichas, nenhuma linha se perde e cada uma mostra o seu texto e o seu cabeçalho", () => {
    const dir = new URL("../../../edicao/", import.meta.url);
    for (const f of readdirSync(dir).filter((n) => n.endsWith(".json"))) for (const d of JSON.parse(readFileSync(new URL(f, dir), "utf8")) as { id: string; ir?: string }[]) {
      const lista = escaloes(d.ir), grupos = agruparEscaloes(lista);
      expect(grupos.flatMap((g) => g.linhas.map((l) => l.escalao)), d.id).toEqual(lista.filter((e) => e.corpo));
      for (const g of grupos) for (const { escalao: e, texto } of g.linhas) {
        expect(e.texto.endsWith(texto), d.id).toBe(true);
        const nome = e.cabecalho ?? e.contexto;
        if (nome && texto !== e.texto) expect(g.nome, d.id).toBe(nome);
        if (e.contexto) expect(g.nome, d.id).toBe(e.contexto);
      }
    }
  });
});
