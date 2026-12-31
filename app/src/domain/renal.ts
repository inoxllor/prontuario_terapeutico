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

/** Creatinina em mg/dL, altura em cm e peso em kg fora destes limites são quase sempre um erro de unidade ou de escrita (D58). */
export const LIMITES_RENAIS = { creatinina: [0.1, 30], altura: [120, 250], peso: [20, 400] } as const;
const foraDe = (x: number, [min, max]: readonly [number, number]) => x > 0 && (x < min || x > max);

/** O que confirmar quando um valor não é possível num adulto; null se não houver nada a apontar. */
export function valorImplausivel(d: DadosRenais): string | null {
  const mg = d.unidade === "umol" ? d.creatinina / UMOL_POR_MG : d.creatinina;
  if (foraDe(mg, LIMITES_RENAIS.creatinina)) return `Creatinina de ${d.creatinina.toLocaleString("pt-PT")} ${d.unidade === "umol" ? "µmol/L" : "mg/dL"} não é possível: confirme o valor e a unidade.`;
  if (d.altura !== undefined && foraDe(d.altura, LIMITES_RENAIS.altura)) return "Altura fora do possível num adulto: escreva em centímetros (ex.: 170).";
  if (foraDe(d.peso, LIMITES_RENAIS.peso)) return "Peso fora do possível num adulto: confirme o valor em quilogramas.";
  return null;
}

export function calcularRenal(d: DadosRenais): ResultadoRenal | null {
  const { idade: a, peso: w, altura: h } = d;
  const F = d.sexo === "F";
  const scrReal = d.unidade === "umol" ? d.creatinina / UMOL_POR_MG : d.creatinina;
  if (!(a >= 18 && a <= 120 && w > 0 && scrReal > 0 && Number.isFinite(a) && Number.isFinite(w) && Number.isFinite(scrReal))) return null;
  if (valorImplausivel(d)) return null;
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
  /** true: segmento sem limite próprio, separado por «;», que continua o escalão anterior (ex.: «15–29: profilaxia …; tratamento …») */
  continua: boolean;
  /** Via, indicação ou população a que o escalão pertence, quando o próprio segmento não a diz (ex. «Oral» em «Oral — ClCr ≥30: …; <10: …»). Texto da ficha, nunca deduzido. */
  contexto: string | null;
  /** Cabeçalho escrito no próprio segmento («Oral» em «Oral — ClCr ≥30: …»), ou null. */
  cabecalho: string | null;
  /** Texto a seguir a esse cabeçalho («ClCr ≥30: …»); vazio num segmento que é só título; igual a `texto` nos restantes. */
  corpo: string;
}

type Limites = [number | null, number | null];
// Os intervalos vêm antes dos limites simples: em caso de empate na posição ganha o primeiro.
const PADROES_LIMITE: [RegExp, (m: RegExpMatchArray) => Limites][] = [
  [/([>≥])\s*(\d+)(?:\s*ml\/min)?\s*(?:[–-]|e|a|mas)\s*≤\s*(\d+)/i, (m) => [+m[2]! + (m[1] === ">" ? 0.001 : 0), +m[3]! + 0.999]], // «>50 a ≤80», «≥30 a ≤50»
  [/>\s*(\d+)(?:\s*ml\/min)?\s*(?:e|a|mas)\s*<\s*(\d+)/i, (m) => [+m[1]! + 0.001, +m[2]! - 0.001]], // «>30 e <80»
  [/(?:≥\s*)?(\d+)(?:\s*ml\/min)?\s*(?:[–-]|a|e)\s*<\s*(\d+)/i, (m) => [+m[1]!, +m[2]! - 0.001]], // «30–<50», «≥50 a <80»
  [/<\s*(\d+)\s*[–-]\s*(\d+)/, (m) => [Math.min(+m[1]!, +m[2]!), Math.max(+m[1]!, +m[2]!) - 0.001]], // «<50-30»
  [/(\d+)\s*>\s*(?:ClCr|TFGe?)\s*≥\s*(\d+)/i, (m) => [+m[2]!, +m[1]! - 0.001]], // «60 > ClCr ≥ 30»
  [/(\d+)\s*[–-]\s*(\d+)/, (m) => [Math.min(+m[1]!, +m[2]!), Math.max(+m[1]!, +m[2]!) + 0.999]],
  [/≤\s*(\d+)/, (m) => [0, +m[1]! + 0.999]],
  [/<\s*(\d+)/, (m) => [0, +m[1]! - 0.001]],
  [/≥\s*(\d+)/, (m) => [+m[1]!, 1e9]],
  [/>\s*(\d+)/, (m) => [+m[1]! + 0.001, 1e9]],
];
/** Unidade a seguir ao número que mostra que não é uma função renal: idade, peso, dose, percentagem, tempo («<75 anos», «<100 mg»). */
const OUTRA_UNIDADE = /^(?:[.,]\d+)?\s*(?:anos?\b|meses\b|m[eê]s\b|semanas?\b|dias?\b|horas?\b|h\b|min\b|kg|g\b|mg|µg|mcg|ng|M?UI\b|U\/|mEq|mmol|µmol|%|[×x](?![a-z])|vezes\b|tomas?\b|comp|c[áa]ps|m²|mmHg|ml\/h)/i;
/** 1.ª expressão de limite que aparece no texto (ex. "<50: … cada 36–48 h" → <50, não 36–48). Se esse número tem unidade de idade, peso, dose ou tempo, não há limite renal: na dúvida não se destaca nada. Igual a `bandLim0` da v1. */
function primeiroLimite(t: string): Limites {
  let melhor: { i: number; fim: number; v: Limites } | null = null;
  for (const [re, f] of PADROES_LIMITE) {
    const m = t.match(re);
    if (m && (!melhor || m.index! < melhor.i)) melhor = { i: m.index!, fim: m.index! + m[0].length, v: f(m) };
  }
  return melhor && !OUTRA_UNIDADE.test(t.slice(melhor.fim)) ? melhor.v : [null, null];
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

/** Segmento que nomeia a sua própria condição renal: mesmo sem limite reconhecido («ClCr superior a 60») não continua o escalão anterior. */
const CONDICAO_RENAL = /Cl\s*Cr|CrCl|TFG|GFR|clearance|creatinina|filtração/i;

/** Fim de segmento: «;», mudança de linha ou ponto final seguido de nova frase. */
const FIM_SEGMENTO = /;|\n|\.\s+(?=[A-ZÁÉÍÓÚ<≥>≤]|\d)/g;

/** Parte o texto em [segmento, separador, segmento, …]. Não parte dentro de parênteses: «<10 (incl. DPCA): metade da dose» perdia a dose. */
function partir(txt: string): string[] {
  // Só contam os parênteses que fecham na mesma linha; um «(» esquecido não pode juntar escalões diferentes.
  const abertos: [number, number][] = [];
  const pilha: number[] = [];
  for (let i = 0; i < txt.length; i++) {
    if (txt[i] === "\n") pilha.length = 0;
    else if (txt[i] === "(") pilha.push(i);
    else if (txt[i] === ")" && pilha.length) abertos.push([pilha.pop()!, i]);
  }
  const out: string[] = [];
  let de = 0;
  for (const m of txt.matchAll(FIM_SEGMENTO)) {
    if (abertos.some(([a, b]) => m.index > a && m.index < b)) continue;
    out.push(txt.slice(de, m.index), m[0]);
    de = m.index + m[0].length;
  }
  out.push(txt.slice(de));
  return out;
}
/** Um aparte com várias regras («(24/24 h se ≥60; 36/36 h se 40–59) não consta do RCM») não é a condição do segmento. */
const semApartes = (t: string) => t.replace(/\([^()]*(?:;|\.\s)[^()]*\)/g, (m) => " ".repeat(m.length));

/** Segmento que começa logo pelo limite, com ou sem «ClCr»/«TFG» antes: não diz a que via ou indicação pertence. */
const SO_LIMITE = /^(?:(?:ClCr|CrCl|Cl\s*Cr|TFGe?|eGFR)\s*)?(?:de\s+)?[<≤≥>]?\s*=?\s*\d/i;
/** Palavras que só repetem que se trata da função renal: não identificam via, indicação nem população. */
const SO_RENAL = /^(?:(?:se|com|em|na|IR|DRC|insuficiência|compromisso|doença|função|renal|ligeir[ao]|moderad[ao]|grave|terminal|a|e|ou|utentes|doentes)\s*)+$/i;
/** Cabeçalho que começa por idade ou peso («2 a <18 anos: 31–50 ml/min, …»): só vale se a seguir vier mesmo um limite renal. */
const POPULACAO = /^[<≤≥>]?\s*\d[^:]*?\b(?:anos?|meses|semanas|kg)\b/i;
const LIMITE_A_SEGUIR = /^.{2,140}?:\s*([<≤≥>]?\s*\d+(?:\s*(?:[–-]|a|e)\s*[<≤]?\s*\d+)?\s*(?:ml\/min[^,:]*)?[,:][\s\S]*)$/i;
/** «Oral — ClCr ≥30: …», «Osteoporose (5 mg): ClCr ≥35: …» → o que vem antes da condição renal; null se não houver. */
function cabecalho(t: string): { nome: string; corpo: string } | null {
  const m = t.match(/^(.{2,140}?)\s*(?::|—|,(?=\s)|\()\s*(?=(?:(?:ClCr|CrCl|Cl\s*Cr|TFGe?|eGFR)\s*(?:de\s+)?)?[<≤≥>]?\s*=?\s*\d)/i);
  const c = m?.[1]!.trim();
  if (!m || !c || c.includes(":") || (SO_LIMITE.test(c) && !POPULACAO.test(c)) || SO_RENAL.test(c) || CONDICAO_RENAL.test(c) || /^depois\b/i.test(c)) return null;
  const resto = t.slice(m[0].length);
  if (!m[0].trimEnd().endsWith("(")) return { nome: c, corpo: resto };
  // «dose (20–50)» é uma dose com o limite a seguir, não um cabeçalho: o parêntese tem de fechar antes de «:».
  const p = resto.match(/^([^()]*)\)\s*:\s*/);
  if (!p) return null;
  return CONDICAO_RENAL.test(p[1]!) || !SO_LIMITE.test(resto.slice(p[0].length)) ? { nome: c, corpo: t } : { nome: `${c} (${p[1]})`, corpo: resto.slice(p[0].length) };
}

/** Divide o texto do ajuste renal de uma ficha em escalões. Igual a `bands` da v1. */
export function escaloes(ir: string | undefined): Escalao[] {
  const txt = String(ir ?? "");
  const tudoTfg = /\b(TFGe?|eGFR)\b/i.test(txt);
  // Cada escalão usa a medida nomeada nele ou, se não disser, a última nomeada antes («ClCr 30–50: …; <30: …. TFGe <50: …»).
  let ultimaTfg = tudoTfg;
  // Escalões por quilo de peso («1,4 ml/min/kg») não se comparam com a ClCr da calculadora: não se destaca nada.
  const porKg = /ml\/min\/kg/i.test(txt);
  let contexto: string | null = null;
  let titulo = false; // o segmento anterior era só um título («Parkinson.», «Indução:»)
  // «máx. 500 mg/dia» não é fim de frase: sem esta exceção a dose ficava separada do seu rótulo.
  return partir(txt.replace(ABREVIATURA, "$1\u0000")).reduce<Escalao[]>((lista, s, i, partes) => {
    const t = s.replaceAll("\u0000", ".").trim();
    if (i % 2 || !t) return lista;
    const idade = POPULACAO.test(t) ? t.match(LIMITE_A_SEGUIR)?.[1] : undefined;
    const [min, max] = porKg ? [null, null] : limites(semApartes(idade ?? t));
    const proprio = min === null || (POPULACAO.test(t) && !idade) ? null : cabecalho(t);
    const soLimite = SO_LIMITE.test(t);
    // Numa frase nova o contexto só passa a um limite sem nome («>30 a ≤50: …»); «ClCr <30: …» recomeça sem contexto.
    const segue = partes[i - 1] === ";" || (soLimite && (titulo || (!partes[i - 1]?.includes("\n") && !NOME_RENAL.test(t.slice(0, 6)))));
    // Um limite com texto antes que não se soube ler como cabeçalho pode ser de outra população: não herda nada.
    if (!segue || proprio || (min !== null && !soLimite)) contexto = null;
    if (/\b(TFGe?|eGFR)\b/i.test(t)) ultimaTfg = true;
    else if (/ClCr|CrCl|Cl\s*Cr/i.test(t)) ultimaTfg = false;
    lista.push({ texto: t, min, max, usaTfg: ultimaTfg, continua: min === null && partes[i - 1] === ";" && !CONDICAO_RENAL.test(t), contexto, cabecalho: null, corpo: t });
    titulo = min === null && partes[i + 1] !== ";" && SO_LIMITE.test(partes[i + 2]?.trim() ?? "") && (/:$/.test(t) ? t.length <= 140 : /^[A-ZÁÉÍÓÚ][^\d:;,]*$/.test(t) && t.split(/\s+/).length <= 3 && !/ajust|reduz|precau|contraind|recomend|dados|evitar|dose/i.test(t));
    if (proprio) Object.assign(lista.at(-1)!, { cabecalho: (contexto = proprio.nome), corpo: proprio.corpo });
    else if (titulo) Object.assign(lista.at(-1)!, { cabecalho: (contexto = t.replace(/[.:]\s*$/, "")), corpo: "" });
    return lista;
  }, []);
}

/** Escalões agrupados pelo cabeçalho, para a tabela. Um grupo de uma só linha não precisa de cabeçalho: mostra o texto inteiro. */
export interface GrupoEscaloes { nome: string | null; linhas: { escalao: Escalao; texto: string }[] }
export function agruparEscaloes(lista: Escalao[]): GrupoEscaloes[] {
  const grupos: GrupoEscaloes[] = [];
  for (const e of lista) {
    const nome = e.cabecalho ?? e.contexto;
    const g = grupos.at(-1);
    const novo = !g || g.nome !== nome || (e.cabecalho !== null && g.linhas.length > 0);
    const alvo = novo ? { nome, linhas: [] } as GrupoEscaloes : g;
    if (novo) grupos.push(alvo);
    if (e.corpo) alvo.linhas.push({ escalao: e, texto: e.corpo });
  }
  return grupos.reduce<GrupoEscaloes[]>((out, g) => {
    const sozinho = g.nome !== null && g.linhas.length === 1 && g.linhas[0]!.escalao.cabecalho !== null;
    const x = sozinho ? { nome: null, linhas: [{ escalao: g.linhas[0]!.escalao, texto: g.linhas[0]!.escalao.texto }] } : g;
    const u = out.at(-1);
    if (u && u.nome === null && x.nome === null) u.linhas.push(...x.linhas); else if (x.linhas.length) out.push(x);
    return out;
  }, []);
}

/** ClCr e TFGe do doente; NaN quando esse valor não se conhece (escrito só o outro): nenhuma regra dessa medida se aplica. */
export interface FuncaoDoDoente { cg: number; tfge: number }
export interface EscalaoDoDoente { escalao: Escalao; valor: number; usaTfg: boolean }

/**
 * Todas as regras da ficha que se aplicam ao resultado, pela ordem do texto (as várias indicações do mesmo escalão, e os
 * segmentos que continuam um escalão). Lista vazia NÃO significa que não haja ajuste. Igual a `bandHits` da v1.
 */
export function escaloesAplicaveis(lista: Escalao[], r: Pick<ResultadoRenal, "cg" | "tfge">): EscalaoDoDoente[] {
  const n = regrasEm(lista, r, 0);
  if (n.length) return n;
  // «<30: …; >30: …»: o valor exato (30) não está em nenhum; fica no de menor função renal (opção defensiva, D58).
  const abaixo = regrasEm(lista, r, -1);
  return abaixo.length && regrasEm(lista, r, 1).length ? abaixo : [];
}
function regrasEm(lista: Escalao[], r: Pick<ResultadoRenal, "cg" | "tfge">, desvio: number): EscalaoDoDoente[] {
  const out: EscalaoDoDoente[] = [];
  let anterior: EscalaoDoDoente | null = null;
  for (const e of lista) {
    if (e.min === null || e.max === null) {
      if (!e.continua) anterior = null;
      else if (anterior) out.push({ ...anterior, escalao: e });
      continue;
    }
    const v = e.usaTfg ? r.tfge : r.cg;
    // Compara-se o valor inteiro, arredondado para baixo: 30,5 fica em «15–30» e não em «>30» (opção defensiva).
    const n = Math.floor(v) + desvio;
    anterior = n >= e.min && n <= e.max ? { escalao: e, valor: v, usaTfg: e.usaTfg } : null;
    if (anterior) out.push(anterior);
  }
  return out;
}
