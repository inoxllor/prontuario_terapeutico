/** Nomes das fichas para listas, sugestões e escolha de fármacos (D53). Só apresentação: não altera as fichas. */
import type { FichaV1 } from "../types/medicamento";
import { norm } from "./texto";
import { viasDe } from "./vias";
import { farmacoDe, sinonimoDe } from "./sinonimos";

/** Marcas sem a indicação de proveniência da sincronização («[Infomed, 21-12-2026; não validado]»), que fica na ficha. */
export const marcasLimpas = (marcas?: string): string => String(marcas ?? "").replace(/\s*\[Infomed,[^\]]*\]/g, "").trim();

/** Nome de cada ficha; quando duas têm a mesma DCI acrescenta as vias (e o subgrupo, se ainda não chegar). */
export function nomesDistintos(fichas: FichaV1[], subgrupo: (f: FichaV1) => string = (f) => f.sub ?? ""): Map<string, string> {
  const repetidos = (nome: (f: FichaV1) => string) => {
    const n = new Map<string, number>();
    for (const f of fichas) n.set(norm(nome(f)), (n.get(norm(nome(f))) ?? 0) + 1);
    return (f: FichaV1) => n.get(norm(nome(f)))! > 1;
  };
  const comVia = (f: FichaV1) => { const v = viasDe(f).vias; return v.length ? `${f.dci} (${v.join(", ")})` : f.dci; };
  const mesmaDci = repetidos((f) => f.dci), mesmaVia = repetidos(comVia);
  return new Map(fichas.map((f) => {
    if (!mesmaDci(f)) return [f.id, f.dci];
    const s = mesmaVia(f) ? subgrupo(f) : "";
    return [f.id, s ? `${comVia(f)} · ${s}` : comVia(f)];
  }));
}

/** Componentes de uma associação sem contar a ordem: «trimetoprim + sulfametoxazol» = «Sulfametoxazol + trimetoprim». */
export const componentes = (dci: string): string => norm(dci).split("+").map((p) => p.trim()).filter(Boolean).sort().join(" + ");

/**
 * Fichas que correspondem ao nome escrito, por ordem de certeza: nome completo (DCI ou nome distinto), associação com
 * os componentes por outra ordem, marca, sinónimo do fármaco (sinonimos.json), início da DCI, início da marca. Várias fichas no mesmo nível → devolve todas, para a pessoa escolher.
 */
export function encontrarPorNome<T extends FichaV1>(fichas: T[], texto: string, nomes?: Map<string, string>): T[] {
  const q = norm(texto).trim();
  if (q.length < 2) return [];
  const marcas = (f: T) => norm(marcasLimpas(f.marcas)).split(/[,;]\s*/).map((m) => m.trim()).filter(Boolean);
  const palavra = (s: string) => s === q || (s.startsWith(q) && !/[a-z0-9]/.test(s.charAt(q.length)));
  const comps = q.includes("+") ? componentes(q) : "";
  const serve = farmacoDe(texto) ? sinonimoDe(texto)?.serve : null;
  const niveis: ((f: T) => boolean)[] = [
    (f) => norm(nomes?.get(f.id)) === q,
    (f) => norm(f.dci) === q,
    (f) => comps !== "" && componentes(f.dci) === comps,
    (f) => marcas(f).some(palavra),
    (f) => serve?.(f.dci, [])?.ordem === 0,
    (f) => norm(f.dci).startsWith(q),
    (f) => marcas(f).some((m) => m.startsWith(q)),
  ];
  for (const n of niveis) { const L = fichas.filter(n); if (L.length) return L; }
  return [];
}
