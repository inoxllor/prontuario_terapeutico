/**
 * Apresentação da posologia em tabela (proposta B, escolhida pelo RG em 11-12-2026).
 * Só divide o texto da ficha para o mostrar em colunas: nenhuma palavra é acrescentada, removida ou reescrita.
 * Juntar `rotulo + ": " + texto` devolve sempre a linha original.
 */
export interface LinhaPosologia {
  /** Situação/indicação antes de ": " (ex. "Pneumonia da comunidade"), ou null quando a linha não tem rótulo. */
  rotulo: string | null;
  texto: string;
}

/** Rótulo curto antes de ": " (dois-pontos seguidos de espaço, para não partir horas como 08:00). */
const ROTULO = /^([^:\n]{2,60}?):\s+(\S[\s\S]*)$/;

export function dividirRotulo(linha: string): LinhaPosologia {
  const t = linha.trim();
  const m = t.match(ROTULO);
  // Um rótulo com parêntese por fechar indica que os dois-pontos estão dentro de um parêntese: não se divide.
  if (!m || (m[1]!.split("(").length !== m[1]!.split(")").length)) return { rotulo: null, texto: t };
  return { rotulo: m[1]!.trim(), texto: m[2]!.trim() };
}

/** Uma linha por cada quebra de linha do texto da ficha. */
export function linhasPosologia(texto: string | undefined): LinhaPosologia[] {
  return String(texto ?? "").split("\n").map((s) => s.trim()).filter(Boolean).map(dividirRotulo);
}

/* ---------------------------------------------------------------------------------------------
 * Formatação visual (opção A, «lista limpa com doses a negrito», 20-12-2026).
 * Tal como acima, nada é acrescentado, removido ou reescrito: só se marca e divide o texto da ficha.
 * ------------------------------------------------------------------------------------------- */

/** Pedaço de texto; `dose` = quantidade, intervalo ou duração a destacar. */
export interface Segmento { t: string; dose: boolean }

const NUM = String.raw`[<>≤≥]?\d[\d.,]*`;
const UNI = String.raw`(?:mg|g|µg|mcg|microgramas?|UI|U|mL|ml|mmol|mEq)(?:\/(?:kg|m2|m²|dia|h|24 h|min|dose))*`;
const FIM = String.raw`(?![\p{L}\d])`;
const DOSE = new RegExp(
  [
    String.raw`(?:máx(?:imo|\.)?\s+)?${NUM}(?:\s*${UNI})?\s*[–-]\s*${NUM}\s*${UNI}${FIM}`,  // 500 mg–1 g, 20–90 mg/kg/dia
    String.raw`(?:máx(?:imo|\.)?\s+)?${NUM}\s*${UNI}${FIM}`,                             // 500 mg, máx. 4 g/dia
    String.raw`cada\s+\d+(?:\s*[–-]\s*\d+)?\s*h${FIM}`,                                       // cada 8 h, cada 6–8 h
    String.raw`\d+\/\d+\s*h${FIM}`,                                                       // 8/8 h
    String.raw`\d+\s*×\s*\/?\s*(?:dia|semana)${FIM}`,                                    // 1×/dia
    String.raw`dose única`,
    String.raw`\d+(?:\s*[–-]\s*\d+)?\s*(?:dias?|semanas?|meses|mês)${FIM}`,              // 7 dias, 10–30 dias
  ].join("|"),
  "gu",
);

/** Divide o texto em segmentos, marcando doses, intervalos e durações. Juntar os `t` devolve o texto original. */
export function marcarDoses(texto: string): Segmento[] {
  const out: Segmento[] = [];
  let i = 0;
  for (const m of texto.matchAll(DOSE)) {
    if (m.index! > i) out.push({ t: texto.slice(i, m.index), dose: false });
    out.push({ t: m[0], dose: true });
    i = m.index! + m[0].length;
  }
  if (i < texto.length) out.push({ t: texto.slice(i), dose: false });
  return out;
}

/** Rótulo de uma frase seguinte: começa por maiúscula, número ou símbolo de comparação e acaba em ": ". */
const ROTULO_FRASE = /^[\p{Lu}\d<>≤≥][^:;\n]{0,40}?:\s/u;

/**
 * Parte um parágrafo em frases com rótulo próprio (ex. «Recém-nascidos: … . 2–12 anos: …» ou
 * «ClCr 10–30: …; <10: …»). Só parte depois de «. » ou «; » quando a frase seguinte tem rótulo.
 * Com `minusculas`, aceita também rótulos em minúscula depois de «; » (ex. «…; graves: 1 g 8/8 h»).
 * `partes.join(" ")` devolve o texto com os espaços normalizados.
 */
export function partirFrases(texto: string, minusculas = false): string[] {
  const t = texto.replace(/\s+/g, " ").trim();
  const partes: string[] = [];
  let ini = 0;
  for (const m of t.matchAll(/[.;] /g)) {
    const corte = m.index! + 1;
    const resto = t.slice(corte + 1);
    const ok = ROTULO_FRASE.test(resto) || (minusculas && m[0][0] === ";" && /^[\p{Ll}][^:;\n]{1,30}?:\s/u.test(resto));
    const antes = t.slice(ini, corte);
    // Não partir a seguir a abreviaturas de uma letra («H. pylori», «S. aureus») nem deixar pedaços minúsculos.
    if (!ok || antes.trim().length < 4 || /(?:^|[\s(])\p{Lu}\.$/u.test(antes)) continue;
    const rotulo = dividirRotulo(resto).rotulo;
    if (!rotulo) continue;
    partes.push(antes.trim());
    ini = corte + 1;
  }
  partes.push(t.slice(ini).trim());
  return partes.filter(Boolean);
}

/** Separa uma nota editorial final entre parênteses retos («[… a confirmar]») para mostrar como aviso. */
export function separarNota(texto: string): { texto: string; nota: string | null } {
  const m = texto.match(/^([\s\S]*?)\s*(\[[^\[\]]+\])\s*$/);
  return m && m[1]!.trim() ? { texto: m[1]!, nota: m[2]! } : { texto, nota: null };
}

/* ---------------------------------------------------------------------------------------------
 * Notas de rodapé (D53): «(não consta do RCM; confirmar)» no meio da dose passa a um sinal na linha e o texto da nota
 * fica por baixo da tabela. Só muda a apresentação; `reporNotas` devolve o texto original.
 * ------------------------------------------------------------------------------------------- */

/** Caracteres de uso privado que marcam o lugar de uma nota no texto; o 1.º é a nota 1. */
const MARCA0 = 0xe000;
export const MARCA_NOTA = /[\ue000-\ue0ff]/;
export const numeroNota = (c: string): number => c.charCodeAt(0) - MARCA0 + 1;

const E_NOTA = /\bn[ãa]o const|\bconfirmar\b|vers[ãa]o anterior da ficha/i;
/** Só passam para rodapé os parênteses que são apenas nota: com números (doses, idades) ficam na linha. */
const soNota = (p: string) => E_NOTA.test(p) && (/vers[ãa]o anterior da ficha/i.test(p) || !/\d/.test(p.replace(/\bRCM\s+\d(?:\.\d)?/g, "")));

export function extrairNotas(textos: string[]): { textos: string[]; notas: string[] } {
  const notas: string[] = [];
  const out = textos.map((t) => t.replace(/\s?\(([^()]*)\)/g, (tudo, dentro: string) => {
    if (!soNota(dentro)) return tudo;
    let i = notas.indexOf(tudo);
    if (i < 0) { if (notas.length > 0xff) return tudo; i = notas.push(tudo) - 1; }
    return String.fromCharCode(MARCA0 + i);
  }));
  return { textos: out, notas };
}
export const reporNotas = (texto: string, notas: string[]): string => texto.replace(new RegExp(MARCA_NOTA, "g"), (c) => notas[numeroNota(c) - 1] ?? "");
/** Texto da nota sem os parênteses, para o rodapé. */
export const textoNota = (n: string): string => n.trim().replace(/^\(|\)$/g, "");
