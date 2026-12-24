/**
 * Classificação PT (Despacho n.º 4742/2014; subgrupos e DCI da 11.ª edição do Prontuário).
 * Portado da v1 (codeOf, near, covered, cmpc) sem alterações de comportamento.
 */
import type { Classificacao, EstadoDci, FichaV1 } from "../types/medicamento";
import { norm } from "./texto";

/** DCI normalizada sem parênteses nem espaços duplicados. */
export const nd = (s: string): string => norm(String(s).replace(/\(.*?\)/g, "")).replace(/\s+/g, " ").trim();

/** Mesma DCI, aceitando sufixo de sal ("metformina" ~ "metformina cloridrato"), mas não associações com "+". */
export function near(a: string, b: string): boolean {
  if (a === b) return true;
  const [l, s] = a.length > b.length ? [a, b] : [b, a];
  return l.startsWith(s + " ") && !l.slice(s.length).includes("+");
}

/** Compara códigos de subgrupo numericamente ("3.10" depois de "3.9"); sem código vai para o fim. */
export function cmpc(a?: string, b?: string): number {
  const x = (a || "99").split(".").map(Number), y = (b || "99").split(".").map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] ?? -1) - (y[i] ?? -1); if (d) return d; }
  return 0;
}

export interface EntradaPT { c: string; n: string; k: string }
export const listaPT = (c: Classificacao): EntradaPT[] =>
  Object.entries(c.dci).flatMap(([cod, nomes]) => nomes.map((n) => ({ c: cod, n, k: nd(n) })));

/** Subgrupo de uma ficha: `cod` válido, código no início de `sub`, ou a DCI encontrada na lista PT do mesmo grupo. */
export function codigoDe(d: FichaV1, c: Classificacao, pt: EntradaPT[]): string {
  if (d.cod && c.subs[d.cod]) return d.cod;
  const m = String(d.sub ?? "").match(/^(\d+(?:\.\d+)+)/);
  if (m && c.subs[m[1]!]) return m[1]!;
  const k = nd(d.dci), g = String(d.grupo) + ".";
  const mesmo = pt.filter((p) => p.c.startsWith(g));
  return (mesmo.find((p) => p.k === k) ?? mesmo.find((p) => near(p.k, k)))?.c ?? "";
}

/** DCI da lista PT de um grupo (e subgrupo) que ainda não têm ficha. */
export function dciSemFicha(fichas: FichaV1[], pt: EntradaPT[], grupo: number, subgrupo = ""): EntradaPT[] {
  const vistos = new Set<string>();
  return pt.filter((p) => {
    const g = p.c.split(".")[0];
    if (g !== String(grupo)) return false;
    if (subgrupo && p.c !== subgrupo && !p.c.startsWith(subgrupo + ".")) return false;
    if (fichas.some((d) => String(d.grupo) === g && near(p.k, nd(d.dci)))) return false;
    if (vistos.has(p.k)) return false;
    vistos.add(p.k);
    return true;
  });
}

export interface DciPorSituacao<F> {
  /** Com ficha noutro grupo, ou no mesmo grupo com outro nome. */
  comFicha: { p: EntradaPT; fichas: F[] }[];
  /** Sem ficha e sem medicamento comercializado em Portugal (Infomed). */
  semComercializacao: EntradaPT[];
  /** Falta mesmo a ficha. */
  emFalta: EntradaPT[];
}

/** Separa as DCI de dciSemFicha pela situação. Ter ficha prevalece sobre não estar comercializada, como em scripts/cobertura.mjs. */
export function separarDci<F extends FichaV1>(semFicha: EntradaPT[], fichas: F[], estado?: EstadoDci): DciPorSituacao<F> {
  const r: DciPorSituacao<F> = { comFicha: [], semComercializacao: [], emFalta: [] };
  for (const p of semFicha) {
    const id = estado?.correspondencias[p.c]?.[p.n];
    const corresp = id ? fichas.filter((d) => d.id === id) : [];
    const com = corresp.length ? corresp : fichas.filter((d) => near(p.k, nd(d.dci)));
    if (com.length) r.comFicha.push({ p, fichas: com });
    else if (estado?.semComercializacao[p.c]?.includes(p.n)) r.semComercializacao.push(p);
    else r.emFalta.push(p);
  }
  return r;
}
