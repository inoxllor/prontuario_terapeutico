/**
 * Verificador de interações v2 (Fase 3).
 *
 * 3.1 Modelo de alerta com mecanismo, consequência, recomendação, gravidade, fonte e data.
 *     Os dados atuais (campo `int` das fichas) só têm alvo, efeito e gravidade: o efeito passa a "consequência";
 *     mecanismo e recomendação ficam null ("Informação não disponível ou não validada.") até haver fonte.
 *     Nada é inventado nem deduzido.
 * 3.2 Duplicações terapêuticas, por regra determinística:
 *     - mesmo código ATC de 5.º nível → mesma substância;
 *     - mesmo subgrupo químico ATC (4.º nível, ex.: C09AA), exceto os subgrupos "outros" (terminados em X), que juntam
 *       substâncias diferentes;
 *     - mesma classe terapêutica nas etiquetas da ficha (lista fechada CLASSES_DUPLICACAO).
 *     É um aviso para confirmar, não uma interação: há associações intencionais (ex.: dupla antiagregação).
 */
import type { DadosAtc, FichaV1 } from "../types/medicamento";
import { GRAVIDADE_V1, type Campo, type Fonte, type GravidadeV2 } from "./esquema";
import { interacoesDeAcom } from "./interacoes";
import { mencoes, type Mencao } from "./mencoes";
import { norm, tagsOf } from "./texto";

export interface AlertaInteracaoV2 {
  tipo: "interacao";
  /** ficha onde a interação está registada */
  a: FichaV1;
  b: FichaV1;
  alvo: string;
  gravidade: GravidadeV2;
  consequencia: Campo;
  mecanismo: Campo;
  recomendacao: Campo;
  fonte: Fonte;
  /** data da última alteração da ficha de origem, se houver */
  data: string | null;
}

export type MotivoDuplicacao =
  | { tipo: "substancia"; atc: string }
  | { tipo: "atc4"; atc: string }
  | { tipo: "classe"; classe: string };

export interface AlertaDuplicacao {
  tipo: "duplicacao";
  a: FichaV1;
  b: FichaV1;
  motivos: MotivoDuplicacao[];
}

/**
 * Classes das etiquetas (`tags`) que contam como duplicação terapêutica quando duas fichas as partilham.
 * Lista fechada para revisão clínica: só classes em que a associação de dois fármacos é, em regra, redundante.
 * Etiquetas de propriedades (qt, sedativo, serotoninergico, cyp…) não entram: essas já são tratadas como interações.
 */
export const CLASSES_DUPLICACAO = [
  "aine", "ieca", "ara", "betabloqueante", "estatina", "ibp", "isrs", "irsn", "benzodiazepina", "anticoagulante",
  "antipsicotico", "opioide", "sulfonilureia", "idpp4", "agonista-glp1", "isglt2",
] as const;

const NIVEL4 = /^[A-Z]\d\d[A-Z][A-Z]/;

/** Converte um alerta da v1 para o modelo v2 (sem alterar o texto). */
function paraAlerta(a: FichaV1, b: FichaV1, i: FichaV1["int"][number]): AlertaInteracaoV2 {
  const nao = { valor: null, proveniencia: "nao-validada" } as const;
  const efeito = i[1].trim();
  const fonte: Fonte = { titulo: `Ficha de ${a.dci} (não validada contra o RCM)`, ...(a.rcm ? { url: a.rcm } : {}), ...(a.fonte ? { identificador: a.fonte } : {}) };
  return {
    tipo: "interacao", a, b, alvo: i[0],
    gravidade: GRAVIDADE_V1[i[2]] ?? "nao-determinada",
    consequencia: efeito ? { valor: efeito, proveniencia: "nao-validada" } : nao,
    mecanismo: nao, recomendacao: nao, fonte, data: a.atualizado?.trim() || null,
  };
}

const ORDEM: Record<GravidadeV2, number> = { grave: 0, moderada: 1, ligeira: 2, "nao-determinada": 3 };

/** Interações registadas entre os fármacos selecionados, no modelo v2, sem repetições, mais graves primeiro. */
export function alertasInteracao(fichas: FichaV1[]): AlertaInteracaoV2[] {
  const out: AlertaInteracaoV2[] = [];
  const vistos = new Set<string>();
  for (const x of fichas) for (const y of fichas) {
    if (x.id === y.id) continue;
    for (const i of interacoesDeAcom(x, y)) {
      const k = [x.id, y.id].sort().join("|") + i[1];
      if (vistos.has(k)) continue;
      vistos.add(k);
      out.push(paraAlerta(x, y, i));
    }
  }
  return out.sort((p, q) => ORDEM[p.gravidade] - ORDEM[q.gravidade]);
}

/** Possíveis duplicações terapêuticas entre pares de fármacos selecionados. */
export function duplicacoes(fichas: FichaV1[], atc?: DadosAtc | null): AlertaDuplicacao[] {
  // fichas novas do utilizador não herdam o código da ficha base com o mesmo id
  const codigos = (f: FichaV1) => ((f as { origem?: string }).origem === "novo" ? [] : atc?.fichas[f.id]?.codigos ?? []);
  const out: AlertaDuplicacao[] = [];
  for (let i = 0; i < fichas.length; i++) for (let j = i + 1; j < fichas.length; j++) {
    const a = fichas[i]!, b = fichas[j]!;
    if (a.id === b.id) continue;
    const motivos: MotivoDuplicacao[] = [];
    const ca = codigos(a), cb = new Set(codigos(b));
    const iguais = ca.filter((c) => cb.has(c));
    for (const c of iguais) if (c.length === 7) motivos.push({ tipo: "substancia", atc: c });
    const n4b = new Set([...cb].filter((c) => NIVEL4.test(c)).map((c) => c.slice(0, 5)));
    const n4 = [...new Set(ca.filter((c) => NIVEL4.test(c)).map((c) => c.slice(0, 5)))].filter((c) => n4b.has(c) && !c.endsWith("X"));
    for (const c of n4) if (!motivos.some((m) => m.tipo === "substancia" && m.atc.startsWith(c))) motivos.push({ tipo: "atc4", atc: c });
    const tb = new Set(tagsOf(b));
    for (const t of tagsOf(a)) if ((CLASSES_DUPLICACAO as readonly string[]).includes(t) && tb.has(t)) motivos.push({ tipo: "classe", classe: t });
    if (motivos.length) out.push({ tipo: "duplicacao", a, b, motivos });
  }
  return out;
}

export function textoMotivo(m: MotivoDuplicacao): string {
  if (m.tipo === "substancia") return `mesma substância (ATC ${m.atc})`;
  if (m.tipo === "atc4") return `mesmo subgrupo químico ATC (${m.atc})`;
  return `mesma classe (${m.classe})`;
}

/**
 * Só uma lista revista por uma pessoa permite dizer «sem interações registadas» (D57). A lista de uma ficha por validar,
 * ou só com a entrada automática do QT, está incompleta: tratá-la como completa calava pares contraindicados.
 */
export const temListaRevista = (f: FichaV1): boolean => !!f.validada && (f.int ?? []).some((i) => norm(i[0]).trim() !== "qt");

/**
 * Pares sem alerta em que pelo menos uma das fichas não tem lista de interações (`int`), só texto corrido ou nada.
 * Nestes não se pode dizer «sem interações»: a interface mostra que não foi possível verificar e o texto das fichas.
 */
export function paresPorVerificar(fichas: FichaV1[], alertas: AlertaInteracaoV2[]): [FichaV1, FichaV1][] {
  const comAlerta = new Set(alertas.map((x) => [x.a.id, x.b.id].sort().join("|")));
  const out: [FichaV1, FichaV1][] = [];
  fichas.forEach((a, i) => fichas.slice(i + 1).forEach((b) => {
    if (a.id !== b.id && !(temListaRevista(a) && temListaRevista(b)) && !comAlerta.has([a.id, b.id].sort().join("|"))) out.push([a, b]);
  }));
  return out;
}

/** Frases das fichas que nomeiam o outro fármaco, nos pares sem alerta grave (ou sem nenhum, se não for contraindicação). */
export function mencoesPorPar(fichas: FichaV1[], alertas: AlertaInteracaoV2[]): Mencao[] {
  const par = (x: FichaV1, y: FichaV1) => [x.id, y.id].sort().join("|");
  const graves = new Set(alertas.filter((x) => x.gravidade === "grave").map((x) => par(x.a, x.b)));
  const todos = new Set(alertas.map((x) => par(x.a, x.b)));
  return fichas.flatMap((a, i) => fichas.slice(i + 1).flatMap((b) => {
    const k = par(a, b);
    return a.id === b.id || graves.has(k) ? [] : mencoes(a, b).filter((m) => m.campo === "ci" || !todos.has(k));
  }));
}

/** Texto das interações da ficha (lista e texto corrido), sem alterações; vazio se não houver. */
export const textoInteracoes = (f: FichaV1): string =>
  [(f.int ?? []).map((i) => `${i[0]}: ${i[1]}`).join("; "), f.intx?.trim()].filter(Boolean).join("\n");
