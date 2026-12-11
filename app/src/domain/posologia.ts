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
