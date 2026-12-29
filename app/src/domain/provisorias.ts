/**
 * Fichas provisórias da lista importada a 14-12-2026
 * (docs/revisoes/farmacos_missing_completos_grupos_1_18.json).
 * A maioria só tem um texto genérico em vez de posologia; as restantes têm doses genéricas repetidas
 * em associações diferentes (ex.: a dose do paracetamol isolado em paracetamol + codeína). Quem importou
 * a lista ficou com essas cópias por cima das fichas publicadas. Não são mostradas; continuam guardadas no
 * navegador. Uma ficha cuja posologia tenha sido editada deixa de coincidir e volta a prevalecer.
 */
const GENERICA = /^Consultar RCM(?: em vigor)? e protocolos locais\. A dose depende da indicação/;

/** Resumo (djb2, 32 bits) dos 13 textos de posologia não genéricos dessa lista. */
const DOSES_DA_LISTA = new Set([
  352245270, 536460728, 791823783, 1331245538, 1871138131, 2130876941, 2169532366,
  2406348267, 2520456529, 3188616484, 3285592502, 3815436997, 4135256514,
]);

const resumo = (s: string): number => {
  let v = 5381;
  for (let i = 0; i < s.length; i++) v = (Math.imul(v, 33) + s.charCodeAt(i)) >>> 0;
  return v;
};

export function eProvisoria(f: { pos?: unknown }): boolean {
  const pos = typeof f.pos === "string" ? f.pos.trim() : "";
  return GENERICA.test(pos) || (pos !== "" && DOSES_DA_LISTA.has(resumo(pos)));
}
