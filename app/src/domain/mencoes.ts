/**
 * O texto de uma ficha (contraindicações, interações, precauções) nomeia o outro fármaco ou a classe dele (D57).
 * Só cita a frase da ficha, sem a interpretar: serve para o verificador não ficar calado quando a lista `int` não tem
 * o par, mas o texto da própria ficha o proíbe.
 */
import type { FichaV1 } from "../types/medicamento";
import { norm, tagsOf } from "./texto";

export interface Mencao { de: FichaV1; sobre: FichaV1; campo: "ci" | "intx" | "prec"; frase: string }

/** Como cada etiqueta de classe aparece escrita nas fichas (texto já sem acentos e em minúsculas). */
const CLASSES: Record<string, RegExp> = {
  imao: /\bimaos?\b|inibidor\w* (?:\S+ ){0,6}(?:mao\b|monoamin)/,
  nitrato: /\bnitratos?\b|nitroderivad|oxido nitrico/,
  "inibidor-pde5": /\bpde ?-?5\b|fosfodiesterase.{0,12}\b5\b/,
  triptano: /triptan/, ergotamina: /ergotamin|cravagem|\bergot\b/,
  "k-poupador": /poupador\w* de potassio/, potassio: /(?:suplementos?|sais) de potassio|farmacos com potassio/,
  "cyp3a4-forte": /inibidor\w* (?:\S+ ){0,3}(?:potentes?|fortes?).{0,40}3a4|inibidor\w* da protease/,
  "indutor-forte": /indutor\w* .{0,40}(?:3a4|enzim|cyp|hepatic)/,
  opioide: /\bopioides?\b|\bopiaceos?\b/, benzodiazepina: /benzodiazepin/, sedativo: /depressor\w* do (?:snc|sistema nervoso central)/,
  anticoagulante: /anticoagulante/, antiagregante: /antiagregante/, aine: /\baines?\b|anti-?inflamatorios? nao[- ]est/,
  ieca: /\biecas?\b|inibidor\w* da (?:enzima (?:de )?conver|eca\b)/, ara: /\baras?(?: ?ii)?\b|antagonistas? dos? rec\S+ da angiotensina/,
  estatina: /estatinas?\b|hmg-?coa/, macrolido: /macrolid/, isrs: /\bisrs\b|recaptacao da serotonina/, serotoninergico: /serotoninergic/,
  "contracetivo-hormonal": /contracetiv\w+ (?:orais|oral|hormona)/, corticoide: /corticoid|corticosteroid|glucocorticoid/,
  betabloqueante: /beta-?bloque|bloqueador\w* (?:adrenergicos? )?beta/, "vacina-viva": /vacinas? (?:\S+ )?viv/,
  imunossupressor: /imunossupressor/, "antidepressivo-triciclico": /triciclic/, aminoglicosideo: /aminoglicosid/,
  anticolinergico: /anticolinergic/, qt: /prolong\w+ (?:\S+ ){0,4}qt\b/,
};
const GENERICAS = new Set(["acido", "cloreto", "carbonato", "hidroxido", "oxido", "azul", "vacina", "citrato", "sulfato", "fosfato", "gluconato", "bicarbonato", "insulina", "extrato", "vitamina", "imunoglobulina", "alcool", "glucose", "lactose", "ferro", "magnesio", "calcio", "potassio", "sodio", "zinco"]);

/** Nomes a procurar: cada componente da DCI, pela 1.ª palavra, ou pelas duas primeiras quando a 1.ª é genérica. */
function nomes(f: FichaV1): RegExp[] {
  return norm(f.dci).replace(/\([^)]*\)/g, "").split("+").flatMap((p) => {
    const w = p.trim().split(/\s+/).filter((x) => x && x !== "de");
    const t = GENERICAS.has(w[0] ?? "") ? w.slice(0, 2) : w.slice(0, 1);
    if (t.join("").length < 5 || (t.length < 2 && GENERICAS.has(t[0]!))) return [];
    return [new RegExp("\\b" + t.map((x) => x.replace(/[^a-z0-9-]/g, "")).join("(?: de)? ") + "\\b")];
  });
}

/** Frases que falam de alergia, e não de associação. */
const ALERGIA = /hipersensib|alergi|\basma\b|broncosp|broncoesp|urticaria|intolerancia|excipiente|previa por/;
/** Classes em que juntar dois fármacos da mesma classe também é perigoso; nas outras, a ficha está a falar de si própria. */
const REPETIDAS = new Set(["k-poupador", "imao", "anticoagulante", "potassio"]);
const CAMPOS = ["ci", "intx", "prec"] as const;

function de(a: FichaV1, b: FichaV1): Mencao[] {
  const proprios = nomes(a).map(String), rx = nomes(b).filter((r) => !proprios.includes(String(r)));
  const tagsA = new Set(tagsOf(a));
  const classes = tagsOf(b).flatMap((t) => (CLASSES[t] && !(tagsA.has(t) && !REPETIDAS.has(t)) ? [CLASSES[t]!] : []));
  for (const campo of CAMPOS) {
    const frases = String(a[campo] ?? "").split(/;|\n|\.(?=\s|$)/).filter((x) => x.trim());
    // o nome do fármaco vale mais do que o da classe
    const f = [rx, classes].map((R) => frases.find((x) => { const n = norm(x); return !ALERGIA.test(n) && R.some((r) => r.test(n)); })).find(Boolean);
    if (f) return [{ de: a, sobre: b, campo, frase: f.trim() }];
  }
  return [];
}

export const mencoes = (a: FichaV1, b: FichaV1): Mencao[] => [...de(a, b), ...de(b, a)];
