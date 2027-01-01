/**
 * Dose por peso a partir da ficha (D67, pedido do RG de 01-01-2027; substitui a exclusão da leitura automática do D53).
 *
 * O texto da ficha aparece sempre inteiro e cada «mg/kg» leva ao lado a conta com o peso escrito. Só se multiplica o que está
 * escrito, com a mesma base («15 mg/kg/dia» × 20 kg = «300 mg/dia»): a calculadora não escolhe a indicação nem a população.
 * Na dúvida (número, escalão de peso ou máximo ambíguos) não mostra número e diz porquê (D58).
 */
import { lerNumero } from "./numero";

/**
 * `ok`: conta direta. `limitada`: a conta passava o máximo escrito na ficha e mostra-se o máximo.
 * Sem número: `maximo-duvidoso` (passa um máximo que pode não ser desta dose), `outro-peso` (o escalão de peso da frase não
 * inclui este peso), `peso-duvidoso` (escalões que não se conseguem ligar à dose) e `nao-lida` (número ou unidade por reconhecer).
 */
export type EstadoConta = "ok" | "limitada" | "maximo-duvidoso" | "outro-peso" | "peso-duvidoso" | "nao-lida";

export interface Conta {
  estado: EstadoConta;
  /** «300 mg/dia»; null quando não se calcula */
  valor: string | null;
  /** «100 mg por toma», quando a ficha diz em quantas tomas se divide a dose diária */
  porToma: string | null;
  /** máximo da ficha, tal como escrito */
  maximo: string | null;
  /** resultado antes de limitar ao máximo */
  semLimite: string | null;
}
export interface PedacoDose { t: string; conta?: Conta }
export interface FraseDose { pedacos: PedacoDose[] }
export interface LinhaDose {
  frases: FraseDose[];
  /** a linha tem doses por kg e não fala de dose máxima */
  semMaximo: boolean;
  /** fala de um máximo que não se conseguiu ler («dose do adulto») */
  maximoNaoLido: boolean;
  /** a ficha manda usar outro peso (ideal, ajustado…) */
  outroPeso: string | null;
}

export const PESO_MIN = 0.3, PESO_MAX = 300;
export const pesoValido = (p: number) => Number.isFinite(p) && p >= PESO_MIN && p <= PESO_MAX;

const ESP = "[ \\u00a0\\u202f]";
const NUM = `(?:\\d{1,3}(?:${ESP}\\d{3})+(?:,\\d+)?|\\d+(?:[.,]\\d+)*)`;
const UNI = "(?:mg|g|µg|μg|mcg|ng|MUI|UI|U\\.I\\.|MU|U|mL|ml|mmol|mEq|MBq|kBq|gotas|unidades)";
const BASE = "(?:dia|24\\s?h|horas?|h|minutos?|min|semana|mês|dose|toma|refeição)";
const INT = `${ESP}*(?:[–-]|a|até)${ESP}*`;
/** «15 mg/kg», «10–20 mg/kg/dia», «15 (10–20) mg/kg», «100/12,5 mg/kg», «1,5 g de iodo/kg», «20 mg/kg de peso/dia» */
const EXPR = new RegExp(
  `(?<![\\d.,/+×^*\\p{L}])(?:(${NUM})${ESP}*\\((${NUM})${INT}(${NUM})\\)|(${NUM})((?:/${NUM}){1,2})|(${NUM})(?:${INT}(${NUM}))?)${ESP}*(${UNI})(?:${ESP}(?:de${ESP})?[\\p{L}-]{2,14})?${ESP}?/${ESP}?kg(?:(?:${ESP}de peso(?: corporal)?)?(?:${ESP}?/${ESP}?| por )(${BASE}))?(?![\\p{L}\\d/⁰-⁹])`, "gu");
const POR_KG = /\/\s?kg(?!\p{L})/gu;

const BASES: Record<string, string> = { hora: "h", horas: "h", h: "h", minuto: "min", minutos: "min", min: "min", dia: "dia", "24h": "dia", dose: "toma", toma: "toma" };
const base = (b: string | undefined): string => (b ? BASES[b.replace(/\s/g, "")] ?? b : "toma");

const MASSA: Record<string, number> = { ng: 1e-6, µg: 1e-3, μg: 1e-3, mcg: 1e-3, mg: 1, g: 1000 };
/** Converte para comparar com o máximo; null = unidades que não se comparam. */
function converter(v: number, de: string, para: string): number | null {
  const norm = (u: string) => (E_UI.test(u) ? "UI" : u === "mL" ? "ml" : u);
  const a = norm(de), b = norm(para);
  if (a === b) return v;
  const mi = (u: string) => (u === "MUI" || u === "MU" ? 1e6 : u === "UI" ? 1 : 0);
  if (mi(a) && mi(b)) return (v * mi(a)) / mi(b);
  return MASSA[a] && MASSA[b] ? (v * MASSA[a]!) / MASSA[b]! : null;
}

const E_UI = /^(?:UI|U\.I\.|U|unidades)$/;
/** Número da ficha. Com ponto e 3 algarismos («50.000») só se lê em UI, onde é sempre um milhar; em massa fica por ler. */
const numeroFicha = (s: string, u: string) => lerNumero(E_UI.test(u) && /^[1-9]\d{0,2}(?:\.\d{3})+$/.test(s) ? s.replace(/\./g, "") : s, true);

/** Até 3 algarismos significativos, como na conta manual. */
export const formatarDose = (x: number) => x.toLocaleString("pt-PT", { maximumSignificantDigits: 3 });

/* ---- frases ---- */

/** Parte em frases depois de «; » ou «. », fora de parênteses e sem partir abreviaturas. Juntar com espaço devolve o texto. */
export function frasesDe(linha: string): string[] {
  const t = linha.replace(/\s+/g, " ").trim(), out: string[] = [];
  let ini = 0, nivel = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i]!;
    if (c === "(" || c === "[") nivel++;
    else if (c === ")" || c === "]") nivel = Math.max(0, nivel - 1);
    else if ((c === ";" || c === ".") && t[i + 1] === " " && nivel === 0) {
      if (c === "." && (/(?:^|[\s(])(?:máx|mín|aprox|ex|comp|cp|cps|cáps|amp|inj|vs)$/iu.test(t.slice(ini, i)) || /(?:^|[\s(])\p{Lu}$/u.test(t.slice(ini, i)) || !/^[\p{Lu}\d<>≤≥(\[]/u.test(t.slice(i + 2)))) continue;
      out.push(t.slice(ini, i + 1));
      ini = i + 2;
    }
  }
  out.push(t.slice(ini));
  return out.filter(Boolean);
}

/* ---- escalões de peso ---- */

interface Escalao { serve: (p: number) => boolean; i: number; lido: boolean }
const N = "(\\d+(?:,\\d+)?)";
const KG = "\\s*(?:kg|quilos)(?![\\p{L}/])";
const RE_ESC = new RegExp(
  `(?:entre\\s+)?[≥>]?\\s*${N}\\s*(?:kg)?\\s*(?:[–-]|a|e|até)\\s*([<≤]?)\\s*${N}${KG}`
  + `|(<|≤|>|≥|menos de|menor(?:es)? (?:de|que|do que|a)|inferior(?:es)? a|abaixo (?:de|dos)|até(?: aos)?|mais de|maior(?:es)? (?:de|que|do que|a)|superior(?:es)? a|acima (?:de|dos)|a partir (?:de|dos)|pelo menos|(?:igual ou superior|superior ou igual) a|(?:igual ou inferior|inferior ou igual) a)\\s*${N}${KG}`
  + `|${N}${KG}(\\s+ou (?:mais|menos|superior|inferior))?`, "giu");

function escaloes(t: string): Escalao[] {
  return [...t.matchAll(RE_ESC)].map((m) => {
    const i = m.index!;
    const n = (s: string | undefined) => Number(String(s).replace(",", "."));
    if (m[3]) { const a = n(m[1]), b = n(m[3]), aberto = m[2] === "<"; return { i, lido: a < b, serve: (p) => p >= a && (aberto ? p < b : p <= b) }; }
    if (m[5]) {
      const v = n(m[5]), o = m[4]!.toLowerCase();
      if (/^(?:≥|a partir|pelo menos)|igual ou superior|superior ou igual/.test(o)) return { i, lido: true, serve: (p) => p >= v };
      if (/^(?:≤|até)|igual ou inferior|inferior ou igual/.test(o)) return { i, lido: true, serve: (p) => p <= v };
      return /^(?:<|menos|menor|inferior|abaixo)/.test(o) ? { i, lido: true, serve: (p) => p < v } : { i, lido: true, serve: (p) => p > v };
    }
    const v = n(m[6]), o = m[7] ?? "";
    if (/mais|superior/.test(o)) return { i, lido: true, serve: (p) => p >= v };
    if (/menos|inferior/.test(o)) return { i, lido: true, serve: (p) => p <= v };
    return { i, lido: false, serve: () => false };
  });
}
/** Uma tabela («comp. 3 mg: 15–24 kg 1; 25–35 kg 2; …») ou um exemplo («140 mg com 70 kg») entre parênteses não condiciona a dose. */
const EXEMPLO = /por exemplo|\bex\.|(?:num|numa|para um|para uma) (?:adulto|doente|criança|utente|pessoa) (?:de|com)/i;
const semTabelas = (t: string) => t.replace(/\([^()]*\)/g, (p) => (!/\/\s?kg/.test(p) && (EXEMPLO.test(p) || (p.includes(";") && escaloes(p).length >= 3)) ? " ".repeat(p.length) : p));

/** O peso serve para a dose que está em [ini, fim) da frase? `herdado`: escalão do rótulo de uma frase anterior da mesma linha. */
function pesoServe(frase: string, ini: number, fim: number, peso: number, herdado: Escalao[]): "ok" | "outro-peso" | "peso-duvidoso" {
  const t = semTabelas(frase);
  let E = escaloes(t);
  if (!E.length) return herdado.length === 0 || (herdado.length === 1 && herdado[0]!.lido && herdado[0]!.serve(peso)) ? "ok" : "peso-duvidoso";
  if (E.length > 1) {
    // «8 mg/kg se ≥30 kg ou 10 mg/kg se <30 kg»: cada pedaço com dose tem de ter um só escalão.
    const cortes = [0, ...[...t.matchAll(/, | ou (?!mais|menos|superior|inferior|igual)|; /g)].map((m) => m.index!), t.length];
    const pedacos = cortes.slice(1).map((f, k) => ({ a: cortes[k]!, b: f }));
    const dentro = (p: { a: number; b: number }) => E.filter((e) => e.i >= p.a && e.i < p.b);
    const comDose = pedacos.filter((p) => /\/\s?kg/.test(t.slice(p.a, p.b)));
    const meu = pedacos.find((p) => ini >= p.a && fim <= p.b);
    if (!meu || !comDose.every((p) => dentro(p).length === 1)) return "peso-duvidoso";
    E = dentro(meu);
  }
  if (!E[0]!.lido) return "peso-duvidoso";
  return E[0]!.serve(peso) ? "ok" : "outro-peso";
}

/* ---- máximos ---- */

export interface Maximo { v: number; u: string; base: string | null; i: number; fim: number; texto: string }
const TEM_MAX = /\bm[áa]x(?:\.|im[oa]s?)?(?!\p{L})|(?:sem|não) (?:se )?(?:deve )?(?:exceder|ultrapassar|passar)/iu;
/** Máximos que não são de dose («máx. 3 tomas», «máx. 24 meses») e máximos por kg, que têm a sua própria conta. */
const DURACAO_MAX = /^[^\d;]{0,20}\d+(?:\s*[–-]\s*\d+)?\s*(?:meses|dias|semanas|anos|h|min|tomas|doses|administrações|ciclos|vezes|injeções)(?!\p{L})/iu;
const MAX_KG = /^[^;]{0,60}?\d[^;]{0,25}?\/\s?kg/iu;
const RE_MAX = new RegExp(`(?:m[áa]x(?:\\.|im[oa]s?)?(?!\\p{L})|(?:sem|não) (?:se )?(?:deve )?(?:exceder|ultrapassar|passar))([^\\d;]{0,45}?)(${NUM})(?:${INT}${NUM})?${ESP}*(${UNI})(?![\\p{L}]|(?:${ESP}(?:de${ESP})?[\\p{L}-]{2,20})?${ESP}?/${ESP}?(?:kg|m2|m²|ml|mL))(?:${ESP}?(?:/|por|em|cada)${ESP}?(${BASE}|injeção|perfusão|administração)(?!\\p{L}))?`, "giu");

function maximos(t: string): Maximo[] {
  return [...t.matchAll(RE_MAX)].flatMap((m) => {
    // Num máximo em intervalo («4000–5000 UI») conta o mais baixo.
    const v = numeroFicha(m[2]!, m[3]!);
    if (!(v > 0)) return [];
    const b = m[4] ? (/inje|perf|admin/i.test(m[4]) ? "toma" : base(m[4])) : /di[áa]ri|por dia/i.test(m[1]!) ? "dia" : /por (?:dose|toma)|dose única/i.test(m[1]!) ? "toma" : null;
    return [{ v, u: m[3]!, base: b, i: m.index!, fim: m.index! + m[0].length, texto: m[0].slice(m[0].indexOf(m[2]!, m[1]!.length)) }];
  });
}

/** Número de tomas em que a ficha divide a dose diária; null se não o diz de forma única. */
function tomas(t: string): number | null {
  const L = [...t.matchAll(/(\d+)(\s*[–-]\s*\d+|\s+(?:a|ou)\s+\d+)?\s+(?:tomas|doses|administrações|frações|vezes)(?!\p{L})|cada\s+(\d+)(\s*[–-]\s*\d+|\s+(?:a|ou)\s+\d+)?\s*h(?!\p{L})|(\d+)(\s*[–-]\s*\d+)?\s*×\s*\/\s*dia/giu)];
  if (L.length !== 1) return null;
  const m = L[0]!;
  // «em 1 (preferível) ou 2 doses», «dose única ou 2 tomas»: a ficha deixa escolher.
  if (m[2] || m[4] || m[6] || /(?:\bou|[≥>≤<]|até|pelo menos|mínimo(?: de)?)\s*$|dose única|toma única/i.test(t.slice(0, m.index)) || /[½¼⅓⅔¾]|metade|desigua/i.test(t) || /^\s*(?:\/dia\s*)?ou\b/i.test(t.slice(m.index! + m[0].length))) return null;
  const n = m[3] ? 24 / Number(m[3]) : Number(m[1] ?? m[5]);
  return Number.isInteger(n) && n >= 1 && n <= 6 ? n : null;
}

/* ---- linha ---- */

const sem = (estado: EstadoConta, maximo: string | null = null): Conta => ({ estado, valor: null, porToma: null, maximo, semLimite: null });
/** Base escrita a seguir à unidade: sem «/kg» e sem «/toma» acrescentado quando a ficha não o diz. */
const sufixo = (b: string | undefined) => (b ? `/${b}` : "");

export function lerLinha(linha: string, peso: number, gerais: Maximo[] = []): LinhaDose {
  const frases = frasesDe(linha);
  let herdado: Escalao[] = [];
  const out = frases.map((frase, k): FraseDose => {
    const achados = [...frase.matchAll(EXPR)];
    const pedacos: PedacoDose[] = [];
    let pos = 0;
    const acrescentar = (fim: number, conta?: Conta) => { if (fim > pos) { pedacos.push({ t: frase.slice(pos, fim), ...(conta ? { conta } : {}) }); pos = fim; } };
    // «/kg» que a leitura não reconhece: assinala-se, para a falta da conta não passar despercebida.
    const porLer = [...frase.matchAll(POR_KG)].filter((m) => /\d[^;]{0,40}$/.test(frase.slice(0, m.index)) && !achados.some((a) => m.index! >= a.index! && m.index! < a.index! + a[0].length));
    const marcas = [...achados.map((m) => ({ m, lida: true })), ...porLer.map((m) => ({ m, lida: false }))].sort((a, b) => a.m.index! - b.m.index!);
    for (const { m, lida } of marcas) {
      const ini = m.index!, fim = ini + m[0].length;
      if (!lida) { acrescentar(fim, sem("nao-lida")); continue; }
      acrescentar(ini);
      const prox = marcas.find((x) => x.m.index! >= fim)?.m.index ?? frase.length;
      acrescentar(fim, contaDe(m as RegExpMatchArray, frase, prox, marcas.length, k));
    }
    acrescentar(frase.length);
    // «20 mg/kg de A + 10 mg/kg de B»: se um dos componentes fica sem número ou limitado, o outro não se mostra sozinho.
    const C = pedacos.flatMap((x, i) => (x.conta ? [i] : []));
    for (const volta of [C, [...C].reverse()]) for (let i = 1; i < volta.length; i++) {
      const a = volta[i - 1]!, z = volta[i]!, entre = pedacos.slice(Math.min(a, z) + 1, Math.max(a, z)).map((x) => x.t).join("");
      const ca = pedacos[a]!.conta!, cz = pedacos[z]!.conta!;
      if (/^[^,;:]*\+[^,;:]*$/.test(entre) && (ca.estado !== "ok" || cz.estado !== "ok")) {
        const pior = ca.valor === null ? ca : cz.valor === null ? cz : ca.estado === "limitada" ? ca : cz;
        const conta = sem(pior.estado === "limitada" ? "maximo-duvidoso" : pior.estado, pior.maximo);
        if (ca.valor !== null) pedacos[a]!.conta = conta;
        if (cz.valor !== null) pedacos[z]!.conta = conta;
      }
    }
    const dp = frase.indexOf(": ");
    const rot = dp > 0 ? escaloes(frase.slice(0, dp)) : [];
    if (rot.length) herdado = rot;
    return { pedacos };
  });

  function contaDe(m: RegExpMatchArray, frase: string, prox: number, quantas: number, k: number): Conta {
    const ini = m.index!, fim = ini + m[0].length;
    const brutos = m[1] ? [m[1], m[2]!, m[3]!] : m[4] ? [m[4], ...m[5]!.slice(1).split("/")] : [m[6]!, ...(m[7] ? [m[7]] : [])];
    const assoc = !!m[4], u = m[8]!, b = base(m[9]);
    const n = brutos.map((s) => numeroFicha(s, u));
    if (n.some((x) => !(x > 0)) || (!assoc && n.length === 2 && n[0]! >= n[1]!) || (m[1] && !(n[1]! <= n[0]! && n[0]! <= n[2]!))) return sem("nao-lida");
    const p = pesoServe(frase, ini, fim, peso, herdado);
    if (p !== "ok") return sem(p);

    const bruto = n.map((x) => x * peso);
    // «10 ou 20 mg/kg», «25/3,6 a 45/6,4 mg/kg»: a conta é só a do último número e diz-se qual é.
    const so = /\d\s*(?:ou|a|e|,|–|-)\s*$/.test(frase.slice(0, ini)) ? `${m[0].trim()} = ` : "";
    const escrever = (v: number[], s: string) => {
      const f = v.map(formatarDose);
      return `${assoc ? f.join("/") : m[1] ? `${f[0]} (${f[1]}–${f[2]})` : [...new Set(f)].join("–")} ${u}${s}`;
    };
    // Uma quantidade fixa somada («500 ml + 25 ml/kg») não se resolve só com esta conta.
    if (new RegExp(`${NUM}${ESP}*${UNI}${ESP}*\\+${ESP}*$`, "u").test(frase.slice(0, ini))) return sem("nao-lida");

    // O máximo é desta dose se vier antes da dose por kg seguinte, ou numa frase «Máx.: …» logo a seguir à única dose da frase.
    // Os outros máximos da linha (e os que a ficha escreve em linha própria) só servem para não mostrar um número acima deles.
    type M = Maximo & { certo: boolean };
    const M: M[] = [...maximos(frase).map((x) => ({ ...x, certo: x.i >= fim && x.i < prox })), ...gerais.map((x) => ({ ...x, certo: false }))];
    let seguida = quantas === 1;
    frases.forEach((s, i) => { if (i === k) return; if (i > k && !/^(?:dose )?m[áa]x/i.test(s)) seguida = false; M.push(...maximos(s).map((x) => ({ ...x, certo: i > k && seguida }))); });
    const nt = b === "dia" ? tomas(frase.slice(fim, prox)) : null;
    const alto = Math.max(...(assoc ? [bruto[0]!] : bruto));
    const ritmo = (x: string | null) => x === "h" || x === "min";
    /** Máximo na unidade e na base desta dose; «por toma» passa a diário quando se sabe o número de tomas. */
    const L = M.flatMap((x) => {
      const v = converter(x.v, x.u, u);
      if (v === null || ((ritmo(b) || ritmo(x.base)) && x.base !== b)) return [];
      const comparavel = x.base === b || (b === "toma" && (x.base === null || x.base === "dia")) || (b === "dia" && ((x.base === "toma" && !!nt) || (x.base === null && (nt ?? 1) === 1)));
      return [{ ...x, v: b === "dia" && x.base === "toma" && nt ? v * nt : v, certo: x.certo && comparavel && !assoc }];
    });
    const certos = L.filter((x) => x.certo).sort((x, y) => x.v - y.v);
    const passa = (x: number, max: number) => x > max * (1 + 1e-9);
    const limite = certos[0] && passa(alto, certos[0].v) ? certos[0] : null;
    const lim = limite?.v ?? Infinity, limTexto = limite?.texto ?? null;
    const duvida = L.find((x) => !x.certo && passa(Math.min(alto, lim), x.v) && (!certos.length || (b === "toma" && x.base === "dia")));
    if (duvida) return sem("maximo-duvidoso", duvida.texto);
    const final = bruto.map((x) => Math.min(x, lim));
    const toma = nt && nt > 1 ? `${escrever(final.map((x) => x / nt), "")} por toma (${nt} tomas)` : null;
    return { estado: limTexto ? "limitada" : "ok", valor: so + escrever(final, sufixo(m[9])), porToma: toma, maximo: limTexto, semLimite: limTexto ? escrever(bruto, sufixo(m[9])) : null };
  }

  const tem = out.some((f) => f.pedacos.some((x) => x.conta));
  const lidos = maximos(linha);
  const falas = [...linha.matchAll(new RegExp(TEM_MAX.source, "giu"))].filter((m) => !DURACAO_MAX.test(linha.slice(m.index)));
  return {
    frases: out,
    semMaximo: tem && !falas.length,
    maximoNaoLido: tem && falas.some((m) => !lidos.some((x) => m.index! >= x.i && m.index! < x.fim) && !MAX_KG.test(linha.slice(m.index))),
    outroPeso: tem ? linha.match(/peso (?:corporal )?(?:ideal|ajustado|corrigido|magro|seco|sem gordura|à nascença|ao nascer)/i)?.[0] ?? null : null,
  };
}

export interface SeccaoDose { campo: "pos" | "ped"; comDose: LinhaDose[]; outras: string[] }
/** Posologia geral e pediátrica da ficha: linhas com dose por kg, calculadas, e as restantes tal como estão. */
export function dosesDaFicha(f: { pos?: string; ped?: string }, peso: number): SeccaoDose[] {
  return (["pos", "ped"] as const).flatMap((campo) => {
    const L = String(f[campo] ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
    if (!L.length) return [];
    const gerais = L.filter((s) => /^(?:dose )?m[áa]x/i.test(s) && !/\/\s?kg/.test(s)).flatMap(maximos);
    const tem = (s: string) => /\/\s?kg(?!\p{L})/u.test(s);
    return [{ campo, comDose: L.filter(tem).map((s) => lerLinha(s, peso, gerais)), outras: L.filter((s) => !tem(s)) }];
  });
}
