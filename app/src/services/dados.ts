/**
 * Carregamento das fichas e da classificação.
 * As fichas vêm dos mesmos ficheiros da v1, convertidos no build para o esquema v2 (scripts/extrair-base.mjs),
 * e são fundidas por id pela mesma ordem. Cada ficha v2 é validada e passada ao formato interno (paraV1) sem
 * alterar texto; uma cópia local antiga ainda no formato v1 continua a ser aceite.
 * Indica sempre a origem e a data dos dados: nunca apresentar dados antigos como atuais.
 */
import { RE_ATC, type AtcFicha, type InfoVersao, type Classificacao, type DadosAtc, type FichaV1, type FonteAtc, type InteracaoV1, type ProdutoEma } from "../types/medicamento";
import { slug } from "../domain/texto";
import { paraV1, VERSAO_ESQUEMA, type Medicamento } from "../domain/esquema";

export type EstadoDados = "rede" | "cache" | "incompleto";

export interface ResultadoCarga {
  fichas: FichaV1[];
  classificacao: Classificacao;
  estado: EstadoDados;
  /** ficheiros que não carregaram */
  falhas: string[];
  /** data ISO mais antiga entre as cópias locais usadas (estado "cache") */
  copiaDe: string | null;
  /** Momento ISO em que esta sessão consultou o servidor (estado "rede").
   *  Não é a data de revisão/publicação do conteúdo clínico — essa está em classificacao.revisaoBase. */
  obtidoEm: string | null;
  /** códigos ATC (atc.json); null se o ficheiro não carregou — a ficha mostra "não disponível" */
  atc: DadosAtc | null;
  /** Só o índice de pesquisa (nomes, marcas, indicações): as fichas completas ainda estão a chegar. */
  parcial?: boolean;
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
  for (const k of ["cod", "sub", "marcas", "apres", "vias", "ind", "ea", "ci", "prec", "intx", "pos", "ir", "ih", "ped", "gr", "al", "tags", "fonte", "notas", "atualizado", "validada", "revisor"] as const) {
    const v = texto(k);
    if (v !== undefined) f[k] = v;
  }
  const rcm = texto("rcm");
  if (rcm && /^https:\/\//.test(rcm)) f.rcm = rcm;
  return f;
}

const dataIso = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d\d-\d\d$/.test(v);

/** Versão da ficha (versoes.json via build): número inteiro ≥ 1; data e autor só se registados. */
export function normalizarVersao(x: unknown): InfoVersao | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  if (!Number.isInteger(o.numero) || (o.numero as number) < 1) return null;
  const pendente = o.pendente === true;
  return {
    numero: o.numero as number,
    em: !pendente && dataIso(o.em) ? o.em : null,
    autor: !pendente && typeof o.autor === "string" && o.autor.trim() ? o.autor.trim() : null,
    pendente,
  };
}

const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const campoOk = (v: unknown, lista = false) =>
  obj(v) && (v.valor === null || (lista ? Array.isArray(v.valor) && v.valor.every((x) => typeof x === "string") : typeof v.valor === "string"));
const CAMPOS_V2 = ["marcas", "apresentacoes", "indicacoes", "reacoesAdversas", "contraindicacoes", "precaucoes", "interacoesTexto",
  "posologiaAdulto", "insufRenal", "insufHepatica", "posologiaPediatrica", "gravidez", "aleitamento", "rcm", "referencias", "notas"] as const;

/** Lê uma ficha no esquema v2 (dados externos: valida a forma antes de converter). Formato inválido → null. */
export function lerMedicamento(x: unknown): FichaV1 | null {
  if (!obj(x) || x.esquema !== VERSAO_ESQUEMA) return null;
  if (typeof x.id !== "string" || typeof x.dci !== "string" || !obj(x.subgrupo)) return null;
  if (!CAMPOS_V2.every((k) => campoOk(x[k])) || !campoOk(x.vias, true)) return null;
  if (!Array.isArray(x.classes) || !Array.isArray(x.interacoes)) return null;
  const interacoes = x.interacoes.filter((i) => obj(i) && Array.isArray(i.alvo) && campoOk(i.consequencia) && [1, 2, 3].includes(i.escalaV1 as number));
  const sub = x.subgrupo;
  const m = {
    ...x,
    subgrupo: { codigo: typeof sub.codigo === "string" ? sub.codigo : null, nome: typeof sub.nome === "string" ? sub.nome : null },
    classes: x.classes.filter((c) => typeof c === "string"),
    interacoes,
    versao: null,
  } as unknown as Medicamento;
  const f = normalizarFicha(paraV1(m));
  // a versão vem do registo publicado; fichas locais ou importadas nunca a trazem (normalizarFicha não a lê)
  const versao = normalizarVersao(x.versao);
  if (f && versao) f.versao = versao;
  return f;
}

/** Ficha de um ficheiro de dados: esquema v2 (publicado) ou v1 (cópia local anterior à mudança). */
export const lerFicha = (x: unknown): FichaV1 | null => (obj(x) && "esquema" in x ? lerMedicamento(x) : normalizarFicha(x));

const txt = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";
const https = (v: unknown): v is string => txt(v) && /^https:\/\//.test(v);

function normalizarFonte(x: unknown): FonteAtc | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  if (!txt(o.titulo) || !https(o.url) || !txt(o.obtidoEm)) return null;
  return { titulo: o.titulo, url: o.url, obtidoEm: o.obtidoEm, ...(txt(o.atualizadoEm) ? { atualizadoEm: o.atualizadoEm } : {}) };
}

/** Normaliza atc.json (dados externos). Códigos com formato inválido são descartados; nunca se completa nada. */
export function normalizarAtc(x: unknown): DadosAtc | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  const fonte = normalizarFonte(o.fonte), cruzamento = normalizarFonte(o.cruzamento);
  if (!fonte || !cruzamento || !o.fichas || typeof o.fichas !== "object") return null;
  const fichas: Record<string, AtcFicha> = {};
  for (const [id, v] of Object.entries(o.fichas as Record<string, unknown>)) {
    if (!v || typeof v !== "object") continue;
    const e = v as Record<string, unknown>;
    const cods = Array.isArray(e.codigos) ? e.codigos : [];
    const nomes = Array.isArray(e.nomes) ? e.nomes : [];
    if (!cods.every((c) => typeof c === "string" && RE_ATC.test(c)) || nomes.length !== cods.length) continue;
    const ema: ProdutoEma[] = (Array.isArray(e.ema) ? e.ema : []).filter((p): p is ProdutoEma => {
      const q = p as Record<string, unknown>;
      return !!q && txt(q.nome) && txt(q.numero) && typeof q.atc === "string" && https(q.url);
    });
    fichas[id] = {
      codigos: cods as string[], nomes: nomes.map(String), ema,
      concordaEma: typeof e.concordaEma === "boolean" ? e.concordaEma : null,
      ...(txt(e.nota) ? { nota: e.nota } : {}),
    };
  }
  return { fonte, cruzamento, estado: "nao-validada", fichas };
}

async function lerAtc(): Promise<DadosAtc | null> {
  try {
    const r = await fetch(new URL("atc.json", base()), { cache: "no-store" });
    return r.ok ? normalizarAtc(await r.json()) : null;
  } catch {
    return null;
  }
}

/**
 * Índice de pesquisa (indice.json): permite procurar enquanto as fichas completas chegam. As fichas do índice não têm
 * posologia nem interações, por isso a aplicação nunca as abre: só servem para a lista e a pesquisa.
 */
export async function carregarIndice(): Promise<ResultadoCarga | null> {
  try {
    const [i, classificacao] = await Promise.all([
      fetch(new URL("indice.json", base()), { cache: "no-store" }).then((r) => (r.ok ? (r.json() as Promise<unknown>) : null)),
      fetch(new URL("classificacao.json", base()), { cache: "no-store" }).then((r) => r.json() as Promise<Classificacao>),
    ]);
    if (!Array.isArray(i)) return null;
    const fichas = i.map(normalizarFicha).filter((f): f is FichaV1 => !!f);
    return { fichas, classificacao, estado: "rede", falhas: [], copiaDe: null, obtidoEm: null, atc: null, parcial: true };
  } catch {
    return null;
  }
}

export async function carregarDados(): Promise<ResultadoCarga> {
  const [lista, classificacao] = await Promise.all([
    fetch(new URL("pacotes.json", base()), { cache: "no-store" }).then((r) => r.json() as Promise<string[]>),
    fetch(new URL("classificacao.json", base()), { cache: "no-store" }).then((r) => r.json() as Promise<Classificacao>),
  ]);
  const [pacotes, atc] = await Promise.all([Promise.all(lista.map(lerPacote)), lerAtc()]);
  const porId = new Map<string, FichaV1>();
  for (const p of pacotes) for (const x of p.fichas) {
    const f = lerFicha(x);
    if (f) porId.set(f.id, f);
  }
  const falhas = pacotes.filter((p) => p.falha).map((p) => p.ficheiro);
  const deCache = pacotes.filter((p) => !p.falha && p.origem === "cache");
  const estado: EstadoDados = falhas.length ? "incompleto" : deCache.length ? "cache" : "rede";
  const copiaDe = deCache.map((p) => p.obtido).filter((d): d is string => !!d).sort()[0] ?? null;
  // obtidoEm = hora da consulta HTTP nesta sessão; não confundir com revisão do conteúdo
  return { fichas: [...porId.values()], classificacao, estado, falhas, copiaDe, obtidoEm: estado === "rede" ? new Date().toISOString() : null, atc };
}
