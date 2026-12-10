/**
 * Carregamento das fichas e da classificação.
 * As fichas vêm dos mesmos ficheiros da v1 (copiados para data/ no build), fundidas por id pela mesma ordem.
 * Indica sempre a origem e a data dos dados: nunca apresentar dados antigos como atuais.
 */
import type { Classificacao, FichaV1, InteracaoV1 } from "../types/medicamento";
import { slug } from "../domain/texto";

export type EstadoDados = "rede" | "cache" | "incompleto";

export interface ResultadoCarga {
  fichas: FichaV1[];
  classificacao: Classificacao;
  estado: EstadoDados;
  /** ficheiros que não carregaram */
  falhas: string[];
  /** data ISO mais antiga entre as cópias locais usadas (estado "cache") */
  copiaDe: string | null;
  /** data ISO em que os dados foram obtidos do servidor (estado "rede") */
  obtidoEm: string | null;
}

interface Pacote { ficheiro: string; fichas: unknown[]; falha: boolean; origem: "rede" | "cache"; obtido: string | null }

const base = () => new URL("data/", document.baseURI);

async function lerPacote(ficheiro: string): Promise<Pacote> {
  try {
    const r = await fetch(new URL(ficheiro, base()), { cache: "no-store" });
    if (!r.ok) return { ficheiro, fichas: [], falha: true, origem: "rede", obtido: null };
    const j: unknown = await r.json();
    return { ficheiro, fichas: Array.isArray(j) ? j : [], falha: false, origem: r.headers.get("x-origem") === "cache" ? "cache" : "rede", obtido: r.headers.get("x-obtido") };
  } catch {
    return { ficheiro, fichas: [], falha: true, origem: "rede", obtido: null };
  }
}

/** Normaliza uma ficha lida de JSON (dados externos: nunca confiar no tipo). */
export function normalizarFicha(x: unknown): FichaV1 | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  if (typeof o.dci !== "string" || !o.dci.trim()) return null;
  const texto = (k: string) => (typeof o[k] === "string" ? (o[k] as string) : undefined);
  const int: InteracaoV1[] = Array.isArray(o.int)
    ? o.int.filter((i): i is InteracaoV1 => Array.isArray(i) && typeof i[0] === "string" && typeof i[1] === "string" && [1, 2, 3].includes(i[2] as number))
    : [];
  const f: FichaV1 = { id: texto("id") || slug(o.dci), dci: o.dci, grupo: Number(o.grupo) || 1, int };
  for (const k of ["cod", "sub", "marcas", "apres", "vias", "ind", "ea", "ci", "prec", "intx", "pos", "ir", "ih", "ped", "gr", "al", "tags", "fonte", "notas", "atualizado"] as const) {
    const v = texto(k);
    if (v !== undefined) f[k] = v;
  }
  const rcm = texto("rcm");
  if (rcm && /^https:\/\//.test(rcm)) f.rcm = rcm;
  return f;
}

export async function carregarDados(): Promise<ResultadoCarga> {
  const [lista, classificacao] = await Promise.all([
    fetch(new URL("pacotes.json", base()), { cache: "no-store" }).then((r) => r.json() as Promise<string[]>),
    fetch(new URL("classificacao.json", base()), { cache: "no-store" }).then((r) => r.json() as Promise<Classificacao>),
  ]);
  const pacotes = await Promise.all(lista.map(lerPacote));
  const porId = new Map<string, FichaV1>();
  for (const p of pacotes) for (const x of p.fichas) {
    const f = normalizarFicha(x);
    if (f) porId.set(f.id, f);
  }
  const falhas = pacotes.filter((p) => p.falha).map((p) => p.ficheiro);
  const deCache = pacotes.filter((p) => !p.falha && p.origem === "cache");
  const estado: EstadoDados = falhas.length ? "incompleto" : deCache.length ? "cache" : "rede";
  const copiaDe = deCache.map((p) => p.obtido).filter((d): d is string => !!d).sort()[0] ?? null;
  return { fichas: [...porId.values()], classificacao, estado, falhas, copiaDe, obtidoEm: estado === "rede" ? new Date().toISOString() : null };
}
