/** Sinónimos e siglas da pesquisa (sinonimos.json, aceites pelo RG a 29-12-2026; D54). */
import dados from "../../../sinonimos.json";
import { palavrasDe } from "./indicacao";
import { norm } from "./texto";

/** DCI da ficha para um sinónimo de fármaco («epinefrina» → «Adrenalina»); `null` para classes, indicações e termos desconhecidos. */
export const farmacoDe = (termo: string): string | null => farmacos.find(([t]) => t.some((x) => chave(x) === chave(termo)))?.[1] ?? null;

interface Classe { termos: string[]; nome: string; atc: string[]; exceto?: string[] }
const farmacos = dados.farmacos as [string[], string][];
const classes = dados.classes as Classe[];
const indicacoes = dados.indicacoes as string[][];

const chave = (s: string) => norm(s).replace(/[^a-z0-9]+/g, " ").trim();
const partes = (dci: string) => dci.split("+").map((p) => chave(p.replace(/\(.*?\)/g, "")));

export interface Sinonimo {
  /** o que a pesquisa procura também, para mostrar */
  nome: string;
  /** a ficha corresponde ao fármaco ou à classe; `ordem`: 0 = só esse fármaco, 1 = associação */
  serve: ((dci: string, atc: string[]) => { ordem: number } | null) | null;
  /** outras formas de escrever a mesma indicação, já em palavras (sem a que foi escrita) */
  indicacoes: string[][];
}

/** Só com o termo inteiro («MTX», não «mt»): nunca a partir de um início ou de uma parte. */
export function sinonimoDe(consulta: string): Sinonimo | null {
  const q = chave(consulta);
  if (!q) return null;
  const f = farmacos.find(([t]) => t.some((x) => chave(x) === q));
  if (f) {
    const alvo = partes(f[1]);
    return { nome: f[1], indicacoes: [], serve: (dci) => {
      const p = partes(dci);
      if (!alvo.every((a) => p.some((x) => x === a || x.startsWith(a + " ")))) return null;
      return { ordem: p.length === alvo.length ? 0 : 1 };
    } };
  }
  const c = classes.find((x) => x.termos.some((t) => chave(t) === q));
  if (c) return { nome: c.nome, indicacoes: [], serve: (dci, atc) =>
    atc.some((a) => c.atc.some((p) => a.startsWith(p)) && !c.exceto?.some((p) => a.startsWith(p))) ? { ordem: dci.includes("+") ? 1 : 0 } : null };
  const pal = palavrasDe(consulta).join(" ");
  const g = indicacoes.find((x) => x.some((t) => palavrasDe(t).join(" ") === pal));
  if (!g) return null;
  const outras = g.filter((t) => palavrasDe(t).join(" ") !== pal);
  return { nome: outras.join(", "), serve: null, indicacoes: outras.map(palavrasDe) };
}
