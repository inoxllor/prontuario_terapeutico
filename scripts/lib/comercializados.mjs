/**
 * Universo de medicamentos comercializados em Portugal (catálogo do Infomed) comparado com as fichas (D52).
 *
 * A lista do Prontuário Terapêutico (Despacho 4742/2014) não tem os fármacos posteriores nem vários de uso hospitalar;
 * uma cobertura medida só por ela parecia quase completa. Aqui conta-se cada substância ou associação com
 * medicamento autorizado e comercializado, pelo nome do Infomed.
 *
 * Correspondência por nome, conservadora: na dúvida a substância fica «sem ficha» e aparece na lista. Uma associação só
 * está coberta por uma ficha com as mesmas substâncias; ter ficha dos componentes não chega (regra do RG de 29-12-2026).
 */
const sem = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
// Sais, ésteres e hidratos que não mudam a substância para efeito de «existe ficha».
const SAIS = new RegExp("\\b(" + [
  "(?:di|hemi)?cloridrato", "bromidrato", "hidrobrometo", "brometo", "(?:hidrogenos)?sulfato", "fosfato", "acetato", "furoato", "propionato", "fosamilo",
  "(?:hidrogeno)?maleato", "(?:di)?mesila[td]o", "(?:hemi|bi)?tartarato", "besilato", "citrato", "succinato", "medoxomilo", "etexilato",
  "(?:hemi)?fumarato", "lactato", "gluconato", "tosilato", "nitrato", "oxalato", "embonato", "pamoato", "estearato",
  "(?:di)?sodic[oa]", "potassic[oa]", "calcic[oa]", "magnesic[oa]", "(?:di|tri|mono|hemi|sesqui)-?hidratad[oa]", "hidratad[oa]", "anidr[oa]", "base",
].join("|") + ")\\b", "g");
// Nestes o «sal» é o próprio medicamento: não se tira nada.
const SAL_E_FARMACO = /\b(sodio|potassio|calcio|magnesio|litio|zinco|ferro|ferros[oa]|ferric[oa]|aluminio|bismuto|amonio|prata|bario|selenio|cobre)\b/;
const grafia = (s) => s.replace(/cloro-hexidina/g, "clorohexidina").replace(/[cp](?=[ct])/g, "").replace(/setrom\b/g, "setron").replace(/\bion?-(?=hexol)/g, "io");
const parte = (s) => {
  const t = grafia(sem(s).replace(/\(.*?\)/g, " ")).replace(/[^a-z0-9 -]/g, " ");
  return (SAL_E_FARMACO.test(t) ? t : t.replace(SAIS, " ")).replace(/\b(de|da|do|e)\b/g, " ").replace(/\s+/g, " ").trim();
};
export const chaveSubstancia = (dci) => String(dci).replace(/\((?![^)]*\+)[^)]*\)/g, " ").split(/\s*[+/]\s*/).map(parte).filter(Boolean).sort().join(" + ");

/** Nomes de uma ficha: a DCI e, numa ficha simples, o nome entre parênteses («Colquicina (colchicina)»). */
const chavesFicha = (dci) => {
  const m = String(dci).match(/\(([^)]+)\)/);
  return [dci, ...(m && !dci.includes("+") ? [m[1]] : [])].map(chaveSubstancia).filter(Boolean);
};
/** «macrogol» e «macrogol 4000» contam como o mesmo; nunca entre simples e associação, nem em vacinas e imunoglobulinas («hepatite A» ≠ «hepatite A e hepatite B»). */
const perto = (a, b) => a === b || (!/^(vacina|imunoglobulina)/.test(a) && !a.includes("+") && !b.includes("+") && (a.length > b.length ? a.startsWith(b + " ") : b.startsWith(a + " ")));

/**
 * @param linhas linhas do catálogo do Infomed ({dci, cft, nome, aim, comerc})
 * @param fichas fichas publicadas ({id, dci, grupo, ...})
 * @param nomes nomes do Infomed que correspondem a uma ficha com outro nome: {nome do Infomed: id}
 */
export function comercializados(linhas, fichas, nomes = {}) {
  const universo = new Map();
  for (const l of linhas) {
    if (!/^autorizado$/i.test(l.aim) || !/^comercializado$/i.test(l.comerc) || !l.dci) continue;
    const k = chaveSubstancia(l.dci);
    if (!k) continue;
    const u = universo.get(k) ?? { dci: l.dci, cft: new Set(), produtos: new Set() };
    u.cft.add(l.cft); u.produtos.add(l.nome);
    universo.set(k, u);
  }
  const porChave = new Map();
  for (const f of fichas) for (const k of chavesFicha(f.dci)) porChave.set(k, [...(porChave.get(k) ?? []), f]);
  const chaves = [...porChave.keys()];
  const cmp = (a, b) => a.localeCompare(b, "pt", { numeric: true });
  return [...universo].map(([k, u]) => {
    const cft = [...u.cft].sort(cmp);
    const direta = nomes[u.dci] ? fichas.filter((f) => f.id === nomes[u.dci]) : porChave.get(k) ?? chaves.filter((c) => perto(c, k)).flatMap((c) => porChave.get(c));
    return { dci: u.dci, cft, grupo: cft[0].split(".")[0], produtos: u.produtos.size, ids: [...new Set(direta.map((f) => f.id))] };
  }).sort((a, b) => cmp(a.cft[0], b.cft[0]) || cmp(a.dci, b.dci));
}
