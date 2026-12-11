/**
 * Validação de atc.json (tarefa 2.3, decisão D16).
 * Regras: cada ficha tem uma entrada; códigos no formato ATC de 5.º nível (ou de 4.º nível quando a OMS não tem 5.º, p. ex. B03AC); nomes alinhados com os códigos;
 * fonte e data obrigatórias; estado sempre "nao-validada". Não verifica se o código está clinicamente certo.
 */
export const RE_ATC = /^[A-Z]\d\d[A-Z][A-Z](\d\d)?$/;
const RE_DATA = /^\d{4}-\d\d-\d\d$/;

function validarFonte(f, nome, erros) {
  if (!f || typeof f !== "object") return erros.push(`atc.json: falta ${nome}`);
  if (!f.titulo) erros.push(`atc.json: ${nome}.titulo em falta`);
  if (!/^https:\/\//.test(f.url || "")) erros.push(`atc.json: ${nome}.url deve começar por https://`);
  if (!RE_DATA.test(f.obtidoEm || "")) erros.push(`atc.json: ${nome}.obtidoEm deve ser AAAA-MM-DD`);
}

/** @param {any} atc conteúdo de atc.json  @param {Set<string>} ids ids de todas as fichas */
export function validarAtc(atc, ids) {
  const erros = [], avisos = {};
  const aviso = (a) => { avisos[a] = (avisos[a] || 0) + 1; };
  if (!atc || typeof atc !== "object" || !atc.fichas) return { erros: ["atc.json: estrutura inválida"], avisos };
  validarFonte(atc.fonte, "fonte", erros);
  validarFonte(atc.cruzamento, "cruzamento", erros);
  if (atc.estado !== "nao-validada") erros.push('atc.json: estado deve ser "nao-validada" (só um revisor humano valida)');
  for (const [id, e] of Object.entries(atc.fichas)) {
    if (!ids.has(id)) { erros.push(`atc.json: ${id} não corresponde a nenhuma ficha`); continue; }
    if (!Array.isArray(e.codigos) || !Array.isArray(e.nomes) || e.codigos.length !== e.nomes.length) { erros.push(`atc.json: ${id}: codigos/nomes inválidos`); continue; }
    for (const c of e.codigos) if (!RE_ATC.test(c)) erros.push(`atc.json: ${id}: código "${c}" com formato inválido`);
    if (new Set(e.codigos).size !== e.codigos.length) erros.push(`atc.json: ${id}: códigos repetidos`);
    if (!Array.isArray(e.ema)) erros.push(`atc.json: ${id}: ema deve ser uma lista`);
    else for (const p of e.ema) if (!/^https:\/\/www\.ema\.europa\.eu\//.test(p.url || "")) erros.push(`atc.json: ${id}: ligação EMA inválida`);
    if (!e.codigos.length) { if (!e.nota) erros.push(`atc.json: ${id}: sem códigos tem de explicar porquê (nota)`); aviso("ATC por confirmar (sem código)"); }
    if (e.concordaEma === false) aviso("ATC diverge da EMA (ver nota)");
  }
  for (const id of ids) if (!atc.fichas[id]) aviso("ficha sem entrada em atc.json");
  return { erros, avisos };
}
