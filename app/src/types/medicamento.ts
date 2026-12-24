/**
 * Ficha no formato v1 (o formato atual dos dados, ver DATA_MODEL.md).
 * A v2 lê este formato sem o alterar; o esquema v2 com proveniência por campo chega na Fase 2.
 */
export type Gravidade = 1 | 2 | 3;
/** [alvo(s) separados por vírgula, efeito, gravidade 3 = evitar, 2 = ajustar/vigiar, 1 = menor] */
export type InteracaoV1 = [alvo: string, efeito: string, gravidade: Gravidade];

export interface FichaV1 {
  id: string;
  dci: string;
  grupo: number;
  cod?: string;
  sub?: string;
  marcas?: string;
  apres?: string;
  /** vias de administração separadas por vírgula (PO, IV, IM, SC…) */
  vias?: string;
  ind?: string;
  ea?: string;
  ci?: string;
  prec?: string;
  intx?: string;
  int: InteracaoV1[];
  pos?: string;
  ir?: string;
  ih?: string;
  ped?: string;
  gr?: string;
  al?: string;
  tags?: string;
  fonte?: string;
  rcm?: string;
  notas?: string;
  atualizado?: string;
  /** data (AAAA-MM-DD) em que o revisor clínico validou a ficha base; só nas fichas base (tarefa 2.4) */
  validada?: string;
  /** quem validou (por exemplo "RG") */
  revisor?: string;
  /** versão do registo da ficha (versoes.json); só nas fichas publicadas, nunca no formato v1 dos ficheiros */
  versao?: InfoVersao;
}

/** Versão de uma ficha publicada: número, data e autor da última alteração registada. */
export interface InfoVersao {
  numero: number;
  /** AAAA-MM-DD da alteração registada; null quando a alteração ainda não foi registada */
  em: string | null;
  autor: string | null;
  /** true quando o conteúdo mudou desde o último registo (correr scripts/versoes.mjs --atualizar) */
  pendente: boolean;
}

/** Estado das DCI da lista PT que não se deduz das fichas (scripts/lib/cobertura.mjs). */
export interface EstadoDci {
  /** Data (AAAA-MM-DD) do catálogo do Infomed consultado. */
  dataInfomed: string | null;
  /** Código do subgrupo → DCI sem medicamento comercializado em Portugal. */
  semComercializacao: Record<string, string[]>;
  /** Código do subgrupo → DCI → id da ficha que a cobre com outro nome. */
  correspondencias: Record<string, Record<string, string>>;
}

export interface Classificacao {
  grupos: Record<string, string>;
  subs: Record<string, string>;
  dci: Record<string, string[]>;
  revisaoBase: string | null;
  /** Ausente em cópias locais anteriores a esta informação. */
  estadoDci?: EstadoDci;
}

export const NAO_DISPONIVEL = "Informação não disponível ou não validada.";

/** Ficha como a aplicação a usa: indica se é da edição base, nova ou editada pelo utilizador neste navegador. */
export interface FichaApp extends FichaV1 {
  origem: "base" | "novo" | "editado";
}

/** Fonte de um conjunto de códigos ATC (ver atc.json e DATA_MODEL.md). */
export interface FonteAtc {
  titulo: string;
  url: string;
  /** data de atualização indicada pela própria fonte, se houver */
  atualizadoEm?: string;
  /** data em que a fonte foi consultada */
  obtidoEm: string;
}

/** Medicamento autorizado centralmente na EMA com a mesma substância (cruzamento). */
export interface ProdutoEma {
  nome: string;
  numero: string;
  atc: string;
  url: string;
}

/** Códigos ATC de uma ficha (5.º nível; 4.º só quando a OMS não tem 5.º). Lista vazia = não foi possível confirmar na fonte (nunca se inventa). */
export interface AtcFicha {
  codigos: string[];
  /** nome da substância no índice da OMS, pela mesma ordem de `codigos` */
  nomes: string[];
  /** produtos da EMA com a mesma substância (vazio se não houver autorização centralizada) */
  ema: ProdutoEma[];
  /** true: todos os códigos da EMA estão em `codigos`; false: há divergência; null: sem produto na EMA */
  concordaEma: boolean | null;
  nota?: string;
}

export interface DadosAtc {
  fonte: FonteAtc;
  cruzamento: FonteAtc;
  estado: "nao-validada";
  fichas: Record<string, AtcFicha>;
}

export const RE_ATC = /^[A-Z]\d\d[A-Z][A-Z](\d\d)?$/;
