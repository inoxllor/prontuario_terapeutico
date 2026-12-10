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
}

export interface Classificacao {
  grupos: Record<string, string>;
  subs: Record<string, string>;
  dci: Record<string, string[]>;
  revisaoBase: string | null;
}

export const NAO_DISPONIVEL = "Informação não disponível ou não validada.";

/** Ficha como a aplicação a usa: indica se é da edição base, nova ou editada pelo utilizador neste navegador. */
export interface FichaApp extends FichaV1 {
  origem: "base" | "novo" | "editado";
}
