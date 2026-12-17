/**
 * Pesquisa por DCI, nome comercial, grupo, subgrupo, código, indicação, classes e código ATC
 * (completo ou parcial, ex.: "C09AA02" ou "C09AA", e o nome da substância no índice da OMS).
 * 1) Correspondência exata (todas as palavras, sem acentos), igual à v1.
 * 2) Se não houver resultados exatos, pesquisa tolerante a erros de escrita (Fuse.js), marcada como aproximada.
 * Tudo local: funciona sem ligação.
 */
import Fuse from "fuse.js";
import type { Classificacao, DadosAtc, FichaV1 } from "../types/medicamento";
import { norm } from "../domain/texto";
import { cmpc } from "../domain/classificacao";

export function textoPesquisavel(d: FichaV1, c: Classificacao): string {
  return norm([d.dci, d.marcas, d.sub, d.cod, d.cod && c.subs[d.cod], c.grupos[String(d.grupo)], d.ind, d.tags].join(" "));
}

export const ordenar = <T extends FichaV1>(L: T[]): T[] =>
  [...L].sort((a, b) => a.grupo - b.grupo || cmpc(a.cod, b.cod) || a.dci.localeCompare(b.dci, "pt"));

export interface ResultadoPesquisa<T> { fichas: T[]; aproximada: boolean }

interface Doc<T> { f: T; dci: string; marcas: string; resto: string }

/** Códigos ATC e nomes da OMS de uma ficha, como texto pesquisável (vazio se não houver). */
export function textoAtc(id: string, atc: DadosAtc | null | undefined): string {
  const a = atc?.fichas[id];
  return a ? norm([...a.codigos, ...a.nomes].join(" ")) : "";
}

export class Pesquisa<T extends FichaV1> {
  private readonly docs: Doc<T>[];
  private readonly fuse: Fuse<Doc<T>>;
  /** `atc`: códigos de atc.json; as fichas novas do utilizador ficam de fora (o código só vale para a ficha base). */
  constructor(private readonly fichas: T[], c: Classificacao, atc?: DadosAtc | null) {
    this.docs = fichas.map((f) => {
      const a = (f as { origem?: string }).origem === "novo" ? "" : textoAtc(f.id, atc);
      return { f, dci: norm(f.dci), marcas: norm(f.marcas), resto: a ? `${textoPesquisavel(f, c)} ${a}` : textoPesquisavel(f, c) };
    });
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
    // Depois do início, o texto no meio da DCI ou da marca (ex. «amox» em Diamox); a pesquisa aproximada só entra
    // quando não há nenhuma correspondência literal (erros de escrita), para não sugerir fármacos sem relação.
    const contem = this.docs.filter((d) => !inicio.includes(d.f) && (d.dci.includes(q) || d.marcas.includes(q))).map((d) => d.f);
    const literais = [...inicio, ...contem];
    if (literais.length || q.length < 3) return literais.slice(0, n);
    return this.fuse.search(q).map((r) => r.item.f).slice(0, n);
  }
}

/** Pesquisa exata (compatível com a v1); usada nos testes de paridade. */
export function pesquisar<T extends FichaV1>(fichas: T[], c: Classificacao, consulta: string): T[] {
  const q = norm(consulta).trim();
  if (!q) return ordenar(fichas);
  const palavras = q.split(/\s+/);
  return ordenar(fichas.filter((d) => { const h = textoPesquisavel(d, c); return palavras.every((p) => h.includes(p)); }));
}
