/**
 * Comparador de 2–3 medicamentos (Fase 4, tarefa 4.3).
 * Mostra lado a lado os mesmos campos de cada ficha, sem alterar nem resumir o texto.
 * Campo vazio → null (a interface mostra "Informação não disponível ou não validada.").
 */
import type { FichaV1 } from "../types/medicamento";

export const MAX_COMPARAR = 3;

/** Campos comparados, pela ordem da monografia (posologia primeiro: apoio à prescrição). */
export const CAMPOS_COMPARACAO = [
  ["pos", "Posologia (adultos)"],
  ["ir", "Insuficiência renal"],
  ["ih", "Insuficiência hepática"],
  ["ped", "Crianças"],
  ["apres", "Apresentações"],
  ["ind", "Indicações"],
  ["ea", "Reações adversas"],
  ["ci", "Contraindicações"],
  ["prec", "Precauções"],
  ["gr", "Gravidez"],
  ["al", "Aleitamento"],
  ["intx", "Interações (texto)"],
] as const satisfies readonly (readonly [keyof FichaV1, string])[];

export interface LinhaComparacao {
  campo: (typeof CAMPOS_COMPARACAO)[number][0];
  titulo: string;
  valores: (string | null)[];
  /** todos os valores são iguais (incluindo todos vazios) */
  iguais: boolean;
}

const valor = (f: FichaV1, k: keyof FichaV1): string | null => {
  const v = f[k];
  return typeof v === "string" && v.trim() ? v : null;
};

export function linhasComparacao(fichas: FichaV1[]): LinhaComparacao[] {
  return CAMPOS_COMPARACAO.map(([campo, titulo]) => {
    const valores = fichas.map((f) => valor(f, campo));
    return { campo, titulo, valores, iguais: valores.every((v) => v === valores[0]) };
  });
}

/** Lê a seleção do endereço (#/comparar?ids=a,b,c): só ids existentes, sem repetidos, no máximo 3. */
export function lerSelecao(ids: string, existe: (id: string) => boolean): string[] {
  return [...new Set(ids.split(",").map((s) => s.trim()).filter(Boolean))].filter(existe).slice(0, MAX_COMPARAR);
}
