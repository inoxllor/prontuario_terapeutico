/**
 * Dose por peso: só a conta, com a dose e o máximo que a pessoa lê na ficha ou no RCM e escreve (D53).
 * Nada é lido automaticamente do texto da ficha, para uma leitura errada não dar uma dose errada.
 */
export interface DadosDosePeso {
  peso: number;
  /** dose na unidade escolhida, por kg */
  dosePorKg: number;
  /** a dose escrita é por toma ou por dia */
  base: "toma" | "dia";
  tomasPorDia: number;
  /** máximos na mesma unidade; NaN = não indicado */
  maxToma: number;
  maxDia: number;
  /** unidades por mL, para o volume; NaN = não calcular */
  concentracao: number;
}
export interface ResultadoDosePeso { toma: number; dia: number; volume: number | null; limitada: "toma" | "dia" | null; semMaximo: boolean }

const positivo = (n: number) => Number.isFinite(n) && n > 0;

export function calcularDosePeso(d: DadosDosePeso): ResultadoDosePeso | null {
  if (!positivo(d.peso) || d.peso > 300 || !positivo(d.dosePorKg) || !Number.isInteger(d.tomasPorDia) || d.tomasPorDia < 1 || d.tomasPorDia > 24) return null;
  let toma = d.base === "dia" ? (d.dosePorKg * d.peso) / d.tomasPorDia : d.dosePorKg * d.peso;
  let limitada: ResultadoDosePeso["limitada"] = null;
  if (positivo(d.maxToma) && toma > d.maxToma) { toma = d.maxToma; limitada = "toma"; }
  if (positivo(d.maxDia) && toma * d.tomasPorDia > d.maxDia) { toma = d.maxDia / d.tomasPorDia; limitada = "dia"; }
  return { toma, dia: toma * d.tomasPorDia, volume: positivo(d.concentracao) ? toma / d.concentracao : null, limitada, semMaximo: !positivo(d.maxToma) && !positivo(d.maxDia) };
}
