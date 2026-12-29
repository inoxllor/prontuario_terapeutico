/**
 * Pesquisa por DCI, nome comercial, grupo, subgrupo, código, indicação, classes e código ATC
 * (completo ou parcial, ex.: "C09AA02" ou "C09AA", e o nome da substância no índice da OMS).
 * 1) Correspondência exata (todas as palavras, sem acentos), igual à v1: primeiro o nome, depois a indicação, depois o resto (D50).
 * 2) Se não houver resultados exatos, pesquisa tolerante a erros de escrita (Fuse.js), marcada como aproximada.
 * Tudo local: funciona sem ligação.
 */
import Fuse from "fuse.js";
import type { Classificacao, DadosAtc, FichaV1 } from "../types/medicamento";
import { norm } from "../domain/texto";
import { cmpc } from "../domain/classificacao";
import { sinonimoDe } from "../domain/sinonimos";
import { acertoIndicacao, compararAcertos, docIndicacao, inicioDePalavra, palavrasDe, type AcertoIndicacao, type DocIndicacao } from "../domain/indicacao";

export function textoPesquisavel(d: FichaV1, c: Classificacao): string {
  return norm([d.dci, d.marcas, d.sub, d.cod, d.cod && c.subs[d.cod], c.grupos[String(d.grupo)], d.ind, d.tags].join(" "));
}

export const ordenar = <T extends FichaV1>(L: T[]): T[] =>
  [...L].sort((a, b) => a.grupo - b.grupo || cmpc(a.cod, b.cod) || a.dci.localeCompare(b.dci, "pt"));

export interface ResultadoPesquisa<T> { fichas: T[]; aproximada: boolean; /** nome ou indicação que a sigla ou o sinónimo escrito também procura */ tambem?: string }
/** `trecho`: frase das indicações que explica a sugestão, quando não é pelo nome. */
export interface Sugestao<T> { ficha: T; trecho?: string; /** sigla ou sinónimo que levou a esta ficha */ motivo?: string }

interface Doc<T> { f: T; dci: string; marcas: string; resto: string; ind: DocIndicacao; atc: string[] }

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
      return { f, ind: docIndicacao(f), atc: a ? atc?.fichas[f.id]?.codigos ?? [] : [], dci: norm(f.dci), marcas: norm(f.marcas), resto: a ? `${textoPesquisavel(f, c)} ${a}` : textoPesquisavel(f, c) };
    });
    this.fuse = new Fuse(this.docs, {
      keys: [{ name: "dci", weight: 3 }, { name: "marcas", weight: 2 }, { name: "resto", weight: 1 }],
      threshold: 0.34, ignoreLocation: true, minMatchCharLength: 3, includeScore: true,
    });
  }

  /** Fichas em que a consulta é uma indicação, das mais diretas para as menos diretas. */
  private porIndicacao(consulta: string, prefixo = false): { d: Doc<T>; a: AcertoIndicacao }[] {
    const formas = [palavrasDe(consulta), ...(sinonimoDe(consulta)?.indicacoes ?? [])];
    return this.docs.flatMap((d) => { const a = acertoFormas(d.ind, formas, prefixo); return a ? [{ d, a }] : []; })
      .sort((x, y) => compararAcertos(x.a, y.a) || x.d.f.dci.localeCompare(y.d.f.dci, "pt"));
  }

  /** Fichas do fármaco ou da classe que a sigla ou o sinónimo indica: primeiro o fármaco sozinho, depois as associações. */
  private porSinonimo(consulta: string): Doc<T>[] {
    const serve = sinonimoDe(consulta)?.serve;
    if (!serve) return [];
    return this.docs.flatMap((d) => { const r = serve(d.f.dci, d.atc); return r ? [{ d, ordem: r.ordem }] : []; })
      .sort((x, y) => x.ordem - y.ordem || Number(!x.d.f.validada) - Number(!y.d.f.validada) || x.d.f.dci.localeCompare(y.d.f.dci, "pt")).map((x) => x.d);
  }

  procurar(consulta: string): ResultadoPesquisa<T> {
    const q = norm(consulta).trim();
    if (!q) return { fichas: ordenar(this.fichas), aproximada: false };
    const sinonimo = this.porSinonimo(consulta).map((d) => d.f);
    const exatas = [...sinonimo, ...procurarExatas(this.docs, consulta).filter((f) => !sinonimo.includes(f))];
    const tambem = exatas.length ? sinonimoDe(consulta)?.nome : undefined;
    if (exatas.length || q.length < 3) return { fichas: exatas, aproximada: false, ...(tambem ? { tambem } : {}) };
    return { fichas: this.fuse.search(q).slice(0, 30).map((r) => r.item.f), aproximada: true };
  }

  /** Sugestões automáticas por DCI, nome comercial e indicação enquanto se escreve (até `n`). */
  sugerir(consulta: string, n = 6): Sugestao<T>[] {
    const q = norm(consulta).trim();
    if (q.length < 2) return [];
    const sug = (L: Doc<T>[]) => L.map((d): Sugestao<T> => ({ ficha: d.f }));
    const juntar = (...listas: Sugestao<T>[][]) => {
      const vistos = new Set<string>();
      return listas.flat().filter((s) => !vistos.has(s.ficha.id) && vistos.add(s.ficha.id)).slice(0, n);
    };
    const indicacao = (prefixo: boolean) => this.porIndicacao(q, prefixo).map(({ d, a }): Sugestao<T> => ({ ficha: d.f, trecho: a.trecho }));
    const inicio = this.docs.filter((d) => d.dci.startsWith(q) || d.marcas.split(/[,;]\s*|\s+/).some((m) => m.startsWith(q)));
    const nomes = sug([...inicio].sort((a, b) => a.f.dci.localeCompare(b.f.dci, "pt")));
    // «dor» é uma indicação e não o nome de um fármaco: as indicações vêm antes de «Dorzolamida».
    const eNome = this.docs.some((d) => [d.dci, ...d.marcas.split(/[,;]\s*/)].some((m) => m.startsWith(q) && !/[a-z0-9]/.test(m[q.length] ?? " ")));
    const sigla = /^[A-Z]{2,5}$/.test(consulta.trim()); // «FA», «IC»: só em maiúsculas, para não apanhar o início de um nome
    const inteiras = (q.length < 3 && !sigla && !sinonimoDe(consulta)) || eNome ? [] : indicacao(false);
    const sinonimo = this.porSinonimo(consulta);
    if (sinonimo.length) {
      const nome = `«${consulta.trim()}»: ${sinonimoDe(consulta)!.nome}`;
      return juntar(sinonimo.map((d) => ({ ficha: d.f, motivo: nome })), nomes, inteiras);
    }
    if (inteiras.length && sinonimoDe(consulta)) return juntar(inteiras, nomes);
    if (inteiras.length >= 3) return juntar(inteiras, nomes);
    if (nomes.length >= n) return nomes.slice(0, n);
    // Depois do início, o texto no meio da DCI ou da marca (ex. «amox» em Diamox) e a indicação ainda incompleta;
    // a pesquisa aproximada só entra quando não há nenhuma correspondência literal (erros de escrita).
    const contem = sug(this.docs.filter((d) => d.dci.includes(q) || d.marcas.includes(q)));
    const literais = juntar(sug(inicio), inteiras, contem);
    if (literais.length || q.length < 3) return literais;
    const incompletas = indicacao(true);
    return incompletas.length ? incompletas.slice(0, n) : sug(this.fuse.search(q).map((r) => r.item)).slice(0, n);
  }
}

/** O melhor acerto entre as várias formas de escrever a mesma indicação («ITU», «infeção urinária»). */
function acertoFormas(d: DocIndicacao, formas: string[][], prefixo = false): AcertoIndicacao | null {
  return formas.map((q, i) => acertoIndicacao(d, q, prefixo && i === 0)).filter((a): a is AcertoIndicacao => !!a).sort(compararAcertos)[0] ?? null;
}

/** Correspondências exatas por ordem: nome (DCI ou marca), indicação, resto. Pedaços de palavra só se não houver mais nada. */
function procurarExatas<T extends FichaV1>(docs: Doc<T>[], consulta: string): T[] {
  const palavras = norm(consulta).trim().split(/\s+/);
  const formas = [palavrasDe(consulta), ...(sinonimoDe(consulta)?.indicacoes ?? [])];
  const acertos = new Map(docs.flatMap((d) => { const a = acertoFormas(d.ind, formas); return a ? [[d.f.id, a] as const] : []; }));
  const contem = docs.filter((d) => palavras.every((p) => d.resto.includes(p)));
  const inteiras = docs.filter((d) => acertos.has(d.f.id) || inicioDePalavra(d.resto, palavras));
  const lista = inteiras.length ? inteiras : contem;
  const nome = new Set(lista.filter((d) => inicioDePalavra(`${d.dci} ${d.marcas}`, palavras)).map((d) => d.f.id));
  const nivel = (f: T) => (nome.has(f.id) ? 0 : acertos.has(f.id) ? 1 : 2);
  return ordenar(lista.map((d) => d.f)).sort((a, b) => nivel(a) - nivel(b) || (nivel(a) === 1 ? compararAcertos(acertos.get(a.id)!, acertos.get(b.id)!) : 0));
}

/** Pesquisa exata sem ATC (igual à v1); usada nos testes de paridade. */
export function pesquisar<T extends FichaV1>(fichas: T[], c: Classificacao, consulta: string): T[] {
  if (!norm(consulta).trim()) return ordenar(fichas);
  return procurarExatas(fichas.map((f) => ({ f, ind: docIndicacao(f), atc: [], dci: norm(f.dci), marcas: norm(f.marcas), resto: textoPesquisavel(f, c) })), consulta);
}
