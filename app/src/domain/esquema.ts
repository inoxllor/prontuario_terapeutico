/**
 * Esquema v2 das fichas (Fase 2, tarefa 2.1) e conversão v1 ⇄ v2 sem perda.
 *
 * Regras (ver DATA_MODEL.md e CLINICAL_SAFETY.md):
 * - Nenhum texto clínico é alterado: cada campo de texto da v1 passa a { valor, proveniencia: "nao-validada" }.
 * - Campo vazio ou só com espaços → valor null (mostrado como "Informação não disponível ou não validada.").
 * - Todas as fichas convertidas ficam com estado "nao-validada"; só um revisor humano muda isso (tarefa 2.4).
 * - Gravidade das interações: 3 → grave, 2 → moderada, 1 → ligeira (mapeamento validado pelo RG em 2026-12-10).
 *   A escala original (1–3) também é guardada em escalaV1.
 * - ATC (tarefa 2.3, D16): vem de atc.json (índice ATC/DDD da OMS, cruzado com a EMA), com fonte e data, sempre "nao-validada";
 *   sem entrada ou sem código confirmado → null. Monitorização fica null até haver fonte.
 * - paraV1(paraV2(f)) devolve a ficha original (teste de ida e volta em todas as fichas).
 */
import type { DadosAtc, FichaV1, Gravidade, InfoVersao, InteracaoV1 } from "../types/medicamento";

export const VERSAO_ESQUEMA = 2;

export type Proveniencia = "oficial" | "outra-fonte" | "utilizador" | "nao-validada";
export type EstadoValidacao = "nao-validada" | "em-revisao" | "validada";
export type GravidadeV2 = "grave" | "moderada" | "ligeira" | "nao-determinada";

export interface Fonte {
  titulo: string;
  url?: string;
  identificador?: string;
  obtidoEm?: string;
  revistoEm?: string;
}

export interface Campo<T = string> {
  /** null → "Informação não disponível ou não validada." */
  valor: T | null;
  proveniencia: Proveniencia;
  fonte?: Fonte;
}

export interface InteracaoV2 {
  /** alvos (DCI, classe ou etiqueta), pela ordem da v1 */
  alvo: string[];
  mecanismo: Campo;
  consequencia: Campo;
  gravidade: GravidadeV2;
  /** escala da v1 (3 = evitar, 2 = ajustar/vigiar, 1 = menor) */
  escalaV1: Gravidade;
  recomendacao: Campo;
  revistoEm: string | null;
}

export interface Medicamento {
  esquema: typeof VERSAO_ESQUEMA;
  id: string;
  estado: EstadoValidacao;
  revistoEm: string | null;
  revisor: string | null;
  /** data de última alteração na v1 (campo `atualizado`), se existir */
  atualizadoEm: string | null;
  /** versão do registo (versoes.json): número, data e autor; null fora dos dados publicados */
  versao: InfoVersao | null;
  dci: string;
  grupo: number;
  subgrupo: { codigo: string | null; nome: string | null };
  marcas: Campo;
  atc: Campo<string[]>;
  apresentacoes: Campo;
  vias: Campo<string[]>;
  indicacoes: Campo;
  reacoesAdversas: Campo;
  contraindicacoes: Campo;
  precaucoes: Campo;
  /** texto livre de interações da v1 (`intx`) */
  interacoesTexto: Campo;
  interacoes: InteracaoV2[];
  posologiaAdulto: Campo;
  insufRenal: Campo;
  insufHepatica: Campo;
  posologiaPediatrica: Campo;
  gravidez: Campo;
  aleitamento: Campo;
  monitorizacao: Campo;
  rcm: Campo;
  /** referência bibliográfica geral da ficha (`fonte` na v1) */
  referencias: Campo;
  notas: Campo;
  /** etiquetas de classe usadas pelo verificador de interações (`tags` na v1) */
  classes: string[];
}

/** Mapeamento validado pelo RG (2026-12-10). */
export const GRAVIDADE_V1: Record<Gravidade, GravidadeV2> = { 3: "grave", 2: "moderada", 1: "ligeira" };

const vazio = (s: string | undefined): s is undefined => s === undefined || !s.trim();
const campo = (s: string | undefined): Campo => ({ valor: vazio(s) ? null : s, proveniencia: "nao-validada" });
const lista = (s: string | undefined, sep: RegExp): string[] =>
  vazio(s) ? [] : s.split(sep).map((x) => x.trim()).filter(Boolean);

function campoAtc(id: string, dados?: DadosAtc | null): Campo<string[]> {
  const e = dados?.fichas[id];
  if (!dados || !e || !e.codigos.length) return { valor: null, proveniencia: "nao-validada" };
  const { titulo, url, obtidoEm, atualizadoEm } = dados.fonte;
  return { valor: [...e.codigos], proveniencia: "nao-validada", fonte: { titulo, url, obtidoEm, ...(atualizadoEm ? { identificador: `atualizado em ${atualizadoEm}` } : {}) } };
}

/** Data de validação clínica, só quando a ficha tem data (AAAA-MM-DD) e revisor (tarefa 2.4). */
export const validadaEm = (f: Pick<FichaV1, "validada" | "revisor">): string | null =>
  f.validada && dataValida(f.validada) && f.revisor?.trim() ? f.validada : null;
/** AAAA-MM-DD que existe no calendário (rejeita, por exemplo, 2026-02-30). */
export function dataValida(s: string): boolean {
  if (!/^\d{4}-\d\d-\d\d$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** Converte uma ficha v1 para o esquema v2. Não altera nenhum texto. `atc` = conteúdo de atc.json (opcional). */
export function paraV2(f: FichaV1, atc?: DadosAtc | null, versao?: InfoVersao | null): Medicamento {
  const vias = lista(f.vias, /,/);
  return {
    esquema: VERSAO_ESQUEMA,
    id: f.id,
    estado: validadaEm(f) ? "validada" : "nao-validada",
    revistoEm: validadaEm(f),
    revisor: validadaEm(f) ? f.revisor!.trim() : null,
    atualizadoEm: vazio(f.atualizado) ? null : f.atualizado,
    versao: versao ?? null,
    dci: f.dci,
    grupo: f.grupo,
    subgrupo: { codigo: vazio(f.cod) ? null : f.cod, nome: vazio(f.sub) ? null : f.sub },
    marcas: campo(f.marcas),
    atc: campoAtc(f.id, atc),
    apresentacoes: campo(f.apres),
    vias: { valor: vias.length ? vias : null, proveniencia: "nao-validada" },
    indicacoes: campo(f.ind),
    reacoesAdversas: campo(f.ea),
    contraindicacoes: campo(f.ci),
    precaucoes: campo(f.prec),
    interacoesTexto: campo(f.intx),
    interacoes: (f.int ?? []).map(([alvo, efeito, g]) => ({
      alvo: lista(alvo, /,/),
      mecanismo: { valor: null, proveniencia: "nao-validada" },
      consequencia: campo(efeito),
      gravidade: GRAVIDADE_V1[g],
      escalaV1: g,
      recomendacao: { valor: null, proveniencia: "nao-validada" },
      revistoEm: null,
    })),
    posologiaAdulto: campo(f.pos),
    insufRenal: campo(f.ir),
    insufHepatica: campo(f.ih),
    posologiaPediatrica: campo(f.ped),
    gravidez: campo(f.gr),
    aleitamento: campo(f.al),
    monitorizacao: { valor: null, proveniencia: "nao-validada" },
    rcm: campo(f.rcm),
    referencias: campo(f.fonte),
    notas: campo(f.notas),
    classes: lista(f.tags, /[,\s]+/),
  };
}

/** Converte de volta para o formato v1 (o que a v1 e os ficheiros edicao/*.json usam). */
export function paraV1(m: Medicamento): FichaV1 {
  const f: FichaV1 = { id: m.id, dci: m.dci, grupo: m.grupo, int: [] };
  const por = (k: keyof FichaV1, v: string | null | undefined) => {
    if (v != null) (f as unknown as Record<string, unknown>)[k] = v;
  };
  por("cod", m.subgrupo.codigo);
  por("sub", m.subgrupo.nome);
  por("marcas", m.marcas.valor);
  por("apres", m.apresentacoes.valor);
  por("vias", m.vias.valor?.join(", "));
  por("ind", m.indicacoes.valor);
  por("ea", m.reacoesAdversas.valor);
  por("ci", m.contraindicacoes.valor);
  por("prec", m.precaucoes.valor);
  por("intx", m.interacoesTexto.valor);
  f.int = m.interacoes.map((i): InteracaoV1 => [i.alvo.join(", "), i.consequencia.valor ?? "", i.escalaV1]);
  por("pos", m.posologiaAdulto.valor);
  por("ir", m.insufRenal.valor);
  por("ih", m.insufHepatica.valor);
  por("ped", m.posologiaPediatrica.valor);
  por("gr", m.gravidez.valor);
  por("al", m.aleitamento.valor);
  por("tags", m.classes.length ? m.classes.join(", ") : null);
  por("fonte", m.referencias.valor);
  por("rcm", m.rcm.valor);
  por("notas", m.notas.valor);
  por("atualizado", m.atualizadoEm);
  if (m.estado === "validada") { por("validada", m.revistoEm); por("revisor", m.revisor); }
  if (m.versao) f.versao = { ...m.versao };
  return f;
}
