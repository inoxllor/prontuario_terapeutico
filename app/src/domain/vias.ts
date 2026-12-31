/**
 * Vias de administração.
 * Se a ficha tiver o campo `vias`, é esse o valor mostrado. Caso contrário, as vias são DEDUZIDAS apenas
 * do que o próprio texto da ficha diz (apresentações e posologia: "comp.", "IV", "IM", "SC", "colírio"…),
 * e mostradas como deduzidas e não validadas. Nada é deduzido de conhecimento externo.
 * Mantém-se igual à função `viasDe` do index.html (v1); os testes verificam a paridade.
 */
export const VIAS = ["PO", "SL", "IV", "IM", "SC", "inalatória", "nasal", "tópica", "oftálmica", "auricular", "retal", "vaginal", "transdérmica"] as const;
export type Via = (typeof VIAS)[number];

const PADROES: [Via, RegExp][] = [
  ["PO", /\b(PO|oral|per os)\b|\bcomp\.|\bcáps|\bxarope|\bsaquetas?\b|\bgranulado|\bpó oral/i],
  ["SL", /\bSL\b|sublingua/i],
  ["IV", /\bIV\b|intraven/i],
  ["IM", /\bIM\b|intramusc/i],
  ["SC", /\bSC\b|subcut/i],
  ["inalatória", /inala|nebuliz|\bpMDI\b|\bDPI\b/i],
  ["nasal", /\b(spray|pulveriza\w*|gotas) nasa|intranasal|\bnasal\b/i],
  ["tópica", /\btópic|\bcreme\b|\bpomada\b|\bloção\b|\bgel cutâneo|\bsolução cutânea/i],
  ["oftálmica", /colírio|oftálm/i],
  ["auricular", /auricular|otológ/i],
  ["retal", /\bretal|supositório|enema/i],
  ["vaginal", /vaginal|óvulo/i],
  ["transdérmica", /transdérm|adesivo/i],
];

const PO_APRES = /\b(PO|orais|oral|per os)\b|\bcomp|\bcáps|xarope|saqueta|granulado|\bgotas\b/i;

export interface ViasFicha { vias: Via[] | string[]; deduzidas: boolean }

export function viasDe(d: { vias?: string; apres?: string; pos?: string }): ViasFicha {
  if (d.vias && d.vias.trim()) return { vias: d.vias.split(",").map((s) => s.trim()).filter(Boolean), deduzidas: false };
  const t = `${d.apres ?? ""}\n${d.pos ?? ""}`;
  // Num medicamento só injetável, um «PO» na posologia é de outro fármaco (pré-medicação, associação): não é via deste (D64).
  const soInjetavel = /injet|perfus/i.test(d.apres ?? "") && !PO_APRES.test(d.apres ?? "");
  return { vias: PADROES.filter(([v, re]) => re.test(t) && !(v === "PO" && soInjetavel)).map(([v]) => v), deduzidas: true };
}
