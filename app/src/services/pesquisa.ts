/**
 * Pesquisa por DCI, nome comercial, grupo, subgrupo, código, indicação e classes.
 * 1) Correspondência exata (todas as palavras, sem acentos), igual à v1.
 * 2) Se não houver resultados exatos, pesquisa tolerante a erros de escrita (Fuse.js), marcada como aproximada.
 * Tudo local: funciona sem ligação.
 */
import Fuse from "fuse.js";
import type { Classificacao, FichaV1 } from "../types/medicamento";
import { norm } from "../domain/texto";
import { cmpc } from "../domain/classificacao";

export function textoPesquisavel(d: FichaV1, c: Classificacao): string {
  return norm([d.dci, d.marcas, d.sub, d.cod, d.cod && c.subs[d.cod], c.grupos[String(d.grupo)], d.ind, d.tags].join(" "));
}

export const ordenar = <T extends FichaV1>(L: T[]): T[] =>
  [...L].sort((a, b) => a.grupo - b.grupo || cmpc(a.cod, b.cod) || a.dci.localeCompare(b.dci, "pt"));

export interface ResultadoPesquisa<T> { fichas: T[]; aproximada: boolean }

interface Doc<T> { f: T; dci: string; marcas: string; resto: string }

export class Pesquisa<T extends FichaV1> {
  private readonly docs: Doc<T>[];
  private readonly fuse: Fuse<Doc<T>>;
  constructor(private readonly fichas: T[], c: Classificacao) {
    this.docs = fichas.map((f) => ({ f, dci: norm(f.dci), marcas: norm(f.marcas), resto: textoPesquisavel(f, c) }));
    this.fuse = new Fuse(this.docs, {
      keys: [{ name: "dci", weight: 3 }, { name: "marcas", weight: 2 }, { name: "resto", weight: 1 }],
      threshold: 0.34, ignoreLocation: true, minMatchCharLength: 3, includeScore: true,
    });
  }

  procurar(consulta: string): ResultadoPesquisa<T> {
    const q = norm(consulta).trim();
    if (!q) return { fichas: ordenar(this.fichas), aproximada: false };
    const palavras = q.split(/\s+/);
    const exatas = this.docs.filter((d) => palavras.every((p) => d.resto.includes(p))).map((d) => d.f);
    if (exatas.length || q.length < 3) return { fichas: ordenar(exatas), aproximada: false };
    return { fichas: this.fuse.search(q).slice(0, 30).map((r) => r.item.f), aproximada: true };
  }

  /** Sugestões automáticas de DCI e nomes comerciais enquanto se escreve (até `n`). */
  sugerir(consulta: string, n = 6): T[] {
    const q = norm(consulta).trim();
    if (q.length < 2) return [];
    const inicio = this.docs.filter((d) => d.dci.startsWith(q) || d.marcas.split(/[,;]\s*|\s+/).some((m) => m.startsWith(q))).map((d) => d.f);
    if (inicio.length >= n) return inicio.sort((a, b) => a.dci.localeCompare(b.dci, "pt")).slice(0, n);
    const mais = q.length >= 3 ? this.fuse.search(q).map((r) => r.item.f).filter((f) => !inicio.includes(f)) : [];
    return [...inicio, ...mais].slice(0, n);
  }
}

/** Pesquisa exata (compatível com a v1); usada nos testes de paridade. */
export function pesquisar<T extends FichaV1>(fichas: T[], c: Classificacao, consulta: string): T[] {
  const q = norm(consulta).trim();
  if (!q) return ordenar(fichas);
  const palavras = q.split(/\s+/);
  return ordenar(fichas.filter((d) => { const h = textoPesquisavel(d, c); return palavras.every((p) => h.includes(p)); }));
}
