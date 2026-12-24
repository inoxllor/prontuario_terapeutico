/**
 * Função renal: Cockcroft-Gault e CKD-EPI 2021 (sem coeficiente racial).
 * Portado da v1 sem alterações de comportamento; verificado pelos mesmos casos de referência (TESTING.md).
 *
 * Referências:
 *  - Cockcroft DW, Gault MH. Nephron 1976;16:31-41.
 *  - Inker LA et al. New creatinine- and cystatin C-based equations to estimate GFR without race. NEJM 2021;385:1737-49.
 *  - Peso ideal (Devine 1974); peso ajustado = ideal + 0,4 × (real − ideal); superfície corporal de Mosteller.
 * Limitações: não usar em lesão renal aguda ou creatinina instável; extremos de massa muscular; gravidez.
 */
export type Sexo = "M" | "F";
export type ModoPeso = "auto" | "tbw" | "ibw" | "adj";

export interface DadosRenais {
  idade: number;
  sexo: Sexo;
  peso: number;
  /** cm; opcional */
  altura?: number;
  creatinina: number;
  unidade: "mg" | "umol";
  modoPeso?: ModoPeso;
  /** arredondar creatinina < 1,0 para 1,0 mg/dL no Cockcroft-Gault */
  arredondar?: boolean;
}

export interface ResultadoRenal {
  /** ClCr Cockcroft-Gault com o peso escolhido (mL/min) */
  cg: number;
  pesoUsado: number;
  motivoPeso: string;
  cgPesoReal: number;
  cgPesoIdeal?: number;
  cgPesoAjustado?: number;
  pesoIdeal?: number;
  pesoAjustado?: number;
  percentagemIdeal?: number;
  superficie?: number;
  /** TFGe CKD-EPI 2021 (mL/min/1,73 m²) */
  tfge: number;
  /** TFGe absoluta (mL/min), se houver altura */
  tfgeAbsoluta?: number;
  estadio: "G1" | "G2" | "G3a" | "G3b" | "G4" | "G5";
}

export const UMOL_POR_MG = 88.4;

export function calcularRenal(d: DadosRenais): ResultadoRenal | null {
  const { idade: a, peso: w, altura: h } = d;
  const F = d.sexo === "F";
  const scrReal = d.unidade === "umol" ? d.creatinina / UMOL_POR_MG : d.creatinina;
  if (!(a >= 18 && a <= 120 && w > 0 && scrReal > 0 && Number.isFinite(a) && Number.isFinite(w) && Number.isFinite(scrReal))) return null;
  const scr = d.arredondar && scrReal < 1 ? 1 : scrReal;
  const cgCom = (peso: number) => ((140 - a) * peso) / (72 * scr) * (F ? 0.85 : 1);

  let pesoIdeal: number | undefined, pesoAjustado: number | undefined, superficie: number | undefined, percentagemIdeal: number | undefined;
  if (h && h > 0) {
    pesoIdeal = (F ? 45.5 : 50) + 0.91 * (h - 152.4);
    pesoAjustado = pesoIdeal + 0.4 * (w - pesoIdeal);
    superficie = Math.sqrt((h * w) / 3600);
    percentagemIdeal = (w / pesoIdeal) * 100;
  }

  const modo = d.modoPeso ?? "auto";
  let pesoUsado = w, motivoPeso = "peso real";
  if (modo === "auto") {
    if (pesoIdeal !== undefined && pesoAjustado !== undefined) {
      if (w < pesoIdeal) { pesoUsado = w; motivoPeso = "peso real (inferior ao ideal)"; }
      else if (w > 1.2 * pesoIdeal) { pesoUsado = pesoAjustado; motivoPeso = "peso ajustado (peso real >120% do ideal)"; }
      else { pesoUsado = pesoIdeal; motivoPeso = "peso ideal"; }
    } else motivoPeso = "peso real (sem altura)";
  } else if (modo === "ibw" && pesoIdeal !== undefined) { pesoUsado = pesoIdeal; motivoPeso = "peso ideal"; }
  else if (modo === "adj" && pesoAjustado !== undefined) { pesoUsado = pesoAjustado; motivoPeso = "peso ajustado"; }

  const k = F ? 0.7 : 0.9, alfa = F ? -0.241 : -0.302;
  const tfge = 142 * Math.pow(Math.min(scrReal / k, 1), alfa) * Math.pow(Math.max(scrReal / k, 1), -1.2) * Math.pow(0.9938, a) * (F ? 1.012 : 1);
  const estadio = tfge >= 90 ? "G1" : tfge >= 60 ? "G2" : tfge >= 45 ? "G3a" : tfge >= 30 ? "G3b" : tfge >= 15 ? "G4" : "G5";

  const r: ResultadoRenal = { cg: cgCom(pesoUsado), pesoUsado, motivoPeso, cgPesoReal: cgCom(w), tfge, estadio };
  if (pesoIdeal !== undefined && pesoAjustado !== undefined && superficie !== undefined) {
    Object.assign(r, { pesoIdeal, pesoAjustado, percentagemIdeal, superficie, cgPesoIdeal: cgCom(pesoIdeal), cgPesoAjustado: cgCom(pesoAjustado), tfgeAbsoluta: (tfge * superficie) / 1.73 });
  }
  return r;
}

export interface Escalao {
  texto: string;
  /** limites inclusivos; null quando o segmento não tem intervalo reconhecível */
  min: number | null;
  max: number | null;
  /** true: o escalão refere-se à TFGe; false: à ClCr */
  usaTfg: boolean;
}

type Limites = [number | null, number | null];
const PADROES_LIMITE: [RegExp, (m: RegExpMatchArray) => Limites][] = [
  [/(\d+)\s*[–-]\s*(\d+)/, (m) => [+m[1]!, +m[2]! + 0.999]],
  [/≤\s*(\d+)/, (m) => [0, +m[1]! + 0.999]],
  [/<\s*(\d+)/, (m) => [0, +m[1]! - 0.001]],
  [/≥\s*(\d+)/, (m) => [+m[1]!, 1e9]],
  [/>\s*(\d+)/, (m) => [+m[1]! + 0.001, 1e9]],
];
/** 1.ª expressão de limite que aparece no texto (ex. "<50: … cada 36–48 h" → <50, não 36–48). Igual a `bandLim` da v1. */
function primeiroLimite(t: string): Limites {
  let melhor: { i: number; v: Limites } | null = null;
  for (const [re, f] of PADROES_LIMITE) {
    const m = t.match(re);
    if (m && (!melhor || m.index! < melhor.i)) melhor = { i: m.index!, v: f(m) };
  }
  return melhor ? melhor.v : [null, null];
}
const NOME_RENAL = /ClCr|CrCl|Cl\s*Cr|TFGe?|eGFR|clearance/i;
/** Se o segmento não começa por um limite e nomeia ClCr/TFG fora de parênteses, o limite é o que vem depois do nome (ex. "adultos e ≥13 anos: ClCr 31–60" → 31–60, não ≥13). Igual a `bandLim` da v1. */
function limites(t: string): Limites {
  // ClCr/TFG entre parênteses é um aparte («IR <10: … (ClCr >50: 4 h)»), não a condição do segmento.
  const fora = t.replace(/\([^)]*\)/g, (m) => " ".repeat(m.length)).search(NOME_RENAL);
  // Dentro de parênteses só conta no cabeçalho, antes do 1.º «:» («adultos e ≥13 anos (ClCr 31–60): …»).
  const dentro = t.search(NOME_RENAL);
  const k = fora >= 0 ? fora : dentro >= 0 && t.indexOf(":") > dentro ? dentro : -1;
  if (k > 0 && !/^[<≤≥>\d]/.test(t)) {
    const v = primeiroLimite(t.slice(k));
    if (v[0] !== null) return v;
  }
  return primeiroLimite(t);
}

/** Ponto de abreviatura, protegido antes de dividir (sem lookbehind: o Safari anterior ao 16.4 não o lê). */
const ABREVIATURA = /((?:^|[\s(])(?:máx|mín|aprox))\.(?=\s)/gi;

/** Divide o texto do ajuste renal de uma ficha em escalões. Igual a `bands` da v1. */
export function escaloes(ir: string | undefined): Escalao[] {
  const txt = String(ir ?? "");
  const tudoTfg = /\b(TFGe?|eGFR)\b/i.test(txt);
  // «máx. 500 mg/dia» não é fim de frase: sem esta exceção a dose ficava separada do seu rótulo.
  return txt.replace(ABREVIATURA, "$1\u0000").split(/;|\n|\.\s+(?=[A-ZÁÉÍÓÚ<≥>≤]|\d)/).map((s) => s.replaceAll("\u0000", ".").trim()).filter(Boolean).map((t) => {
    const [min, max] = limites(t);
    return { texto: t, min, max, usaTfg: /\b(TFGe?|eGFR)\b/i.test(t) || tudoTfg };
  });
}

/** Primeiro escalão que corresponde ao resultado, ou null. A ausência de escalão NÃO significa que não haja ajuste. */
export function escalaoAplicavel(lista: Escalao[], r: ResultadoRenal): { escalao: Escalao; valor: number } | null {
  for (const e of lista) {
    if (e.min === null || e.max === null) continue;
    const v = e.usaTfg ? r.tfge : r.cg;
    if (v >= e.min && v <= e.max) return { escalao: e, valor: v };
  }
  return null;
}
