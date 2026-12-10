/**
 * Pesquisa por DCI, nome comercial, grupo, subgrupo, indicação e classes.
 * Comportamento igual ao da v1 (todas as palavras têm de aparecer, sem acentos).
 * A pesquisa tolerante a erros (Fuse.js) entra na tarefa 1.4.
 */
import type { Classificacao, FichaV1 } from "../types/medicamento";
import { norm } from "../domain/texto";

export function textoPesquisavel(d: FichaV1, c: Classificacao): string {
  return norm([d.dci, d.marcas, d.sub, d.cod && c.subs[d.cod], c.grupos[String(d.grupo)], d.ind, d.tags].join(" "));
}

export function pesquisar(fichas: FichaV1[], c: Classificacao, consulta: string): FichaV1[] {
  const q = norm(consulta).trim();
  const ordenadas = [...fichas].sort((a, b) => a.grupo - b.grupo || String(a.cod ?? "").localeCompare(String(b.cod ?? ""), "pt", { numeric: true }) || a.dci.localeCompare(b.dci, "pt"));
  if (!q) return ordenadas;
  const palavras = q.split(/\s+/);
  return ordenadas.filter((d) => {
    const h = textoPesquisavel(d, c);
    return palavras.every((p) => h.includes(p));
  });
}
