/**
 * Lê um número escrito à mão numa calculadora. Na dúvida não lê nada (NaN), em vez de adivinhar: `parseFloat` lia
 * «1 200» como 1 e «1O0» como 1 (D58). Aceita vírgula ou ponto nas decimais e espaço nos milhares.
 * `milhares`: em campos de dose, «1.200» tanto pode ser 1200 como 1,2 e por isso também não se lê; no peso, «3,250 kg» é normal.
 */
export function lerNumero(s: string | undefined, milhares = false): number {
  let t = String(s ?? "").trim();
  if (/^\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[.,]\d+)?$/.test(t)) t = t.replace(/[ \u00a0\u202f]/g, "");
  if (!/^\d+(?:[.,]\d+)?$/.test(t) || (milhares && /^[1-9]\d{0,2}[.,]\d{3}$/.test(t))) return NaN;
  return Number(t.replace(",", "."));
}
export const AJUDA_NUMERO = "Número não lido. Escreva só algarismos, com vírgula nas decimais (ex.: 1200 ou 1,2).";
