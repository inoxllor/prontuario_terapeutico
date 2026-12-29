/**
 * Correspondência de interações registadas nas fichas (substância e classe).
 * Portado da v1 (`hits`). Só deteta o que está registado: a ausência de alerta não garante ausência de interação.
 */
import type { FichaV1, InteracaoV1 } from "../types/medicamento";
import { norm, tagsOf } from "./texto";

/** Interações declaradas por `a` cujo alvo corresponde a `b` (id, DCI, 1.ª palavra da DCI ou classe). */
export function interacoesDeAcom(a: FichaV1, b: FichaV1): InteracaoV1[] {
  const dciB = norm(b.dci);
  const chaves = [norm(b.id), dciB, ...tagsOf(b)];
  // nas associações conta cada componente: «hidroclorotiazida» também é «enalapril + hidroclorotiazida»
  const partes = dciB.split("+").map((p) => p.trim());
  const primeiras = partes.map((p) => p.split(/[ (]/)[0]);
  return (a.int ?? []).filter((i) => {
    const alvos = String(i[0]).split(",").map((t) => norm(t).trim()).filter(Boolean);
    return alvos.some((t) => chaves.some((k) => k === t || k.startsWith(t + " ")) || partes.some((p) => p === t) || primeiras.includes(t));
  });
}

export interface AlertaInteracao {
  a: FichaV1;
  b: FichaV1;
  interacao: InteracaoV1;
}

/** Todas as interações registadas entre os fármacos selecionados, sem repetições, mais graves primeiro. */
export function verificarInteracoes(fichas: FichaV1[]): AlertaInteracao[] {
  const out: AlertaInteracao[] = [];
  const vistos = new Set<string>();
  for (const x of fichas) for (const y of fichas) {
    if (x.id === y.id) continue;
    for (const i of interacoesDeAcom(x, y)) {
      const k = [x.id, y.id].sort().join("|") + i[1];
      if (vistos.has(k)) continue;
      vistos.add(k);
      out.push({ a: x, b: y, interacao: i });
    }
  }
  return out.sort((p, q) => q.interacao[2] - p.interacao[2]);
}
