/**
 * Validação estrutural das fichas do Prontuário.
 *
 * Verifica apenas a FORMA dos dados (campos, tipos, códigos, ids).
 * Não verifica, nem pode verificar, a correção clínica do conteúdo:
 * isso exige revisão humana contra o RCM em vigor.
 */
import vm from "node:vm";
import { formaTrocada } from "./forma.mjs";

/** Campos de texto que todas as fichas da edição base devem ter (podem estar vazios). */
export const CAMPOS_TEXTO = ["dci", "marcas", "apres", "ind", "ea", "ci", "prec", "pos", "ir", "ih", "ped", "gr", "tags"];
/** Campos de texto opcionais. */
export const CAMPOS_OPCIONAIS = ["cod", "sub", "intx", "vias", "al", "fonte", "rcm", "notas", "atualizado", "validada", "revisor"];
/** Vocabulário das vias de administração (igual a app/src/domain/vias.ts). */
export const VIAS = ["PO", "SL", "IV", "IM", "SC", "inalatória", "nasal", "tópica", "oftálmica", "auricular", "retal", "vaginal", "transdérmica"];
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Extrai do index.html a tabela PT (subgrupos e DCI da 11.ª edição). */
export function extrairPT(html) {
  const m = html.match(/^const PT=(\{.*\});\s*$/m);
  if (!m) throw new Error("const PT não encontrado em index.html");
  return JSON.parse(m[1]);
}

/** Extrai do index.html a lista B (fichas base embutidas), avaliada num contexto isolado. */
export function extrairBase(html) {
  const i = html.indexOf("const B=[");
  const j = html.indexOf("\n];", i);
  if (i < 0 || j < 0) throw new Error("const B não encontrado em index.html");
  return vm.runInNewContext("(" + html.slice(i + 8, j + 2) + ")", Object.create(null), { timeout: 2000 });
}

/**
 * Valida uma ficha. Devolve { erros, avisos } (listas de strings).
 * @param {object} f ficha
 * @param {{subs: Record<string,string>}} PT tabela de subgrupos
 */
export function validarFicha(f, PT) {
  const erros = [], avisos = [];
  if (!f || typeof f !== "object" || Array.isArray(f)) return { erros: ["não é um objeto"], avisos };
  if (typeof f.id !== "string" || !ID_RE.test(f.id)) erros.push(`id inválido: ${JSON.stringify(f.id)}`);
  if (typeof f.dci !== "string" || !f.dci.trim()) erros.push("dci em falta");
  if (!Number.isInteger(f.grupo) || f.grupo < 1 || f.grupo > 22) erros.push(`grupo inválido: ${JSON.stringify(f.grupo)}`);
  for (const k of CAMPOS_TEXTO) {
    if (!(k in f)) erros.push(`campo em falta: ${k}`);
    else if (typeof f[k] !== "string") erros.push(`campo ${k} não é texto`);
  }
  for (const k of CAMPOS_OPCIONAIS) if (k in f && typeof f[k] !== "string") erros.push(`campo ${k} não é texto`);
  if ("validada" in f || "revisor" in f) {
    const v = String(f.validada ?? ""); const d = new Date(`${v}T00:00:00Z`);
    if (!/^\d{4}-\d\d-\d\d$/.test(v) || Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v) erros.push("validada tem de ser uma data AAAA-MM-DD que exista");
    if (!String(f.revisor ?? "").trim()) erros.push("validada sem revisor");
  }
  if (f.cod) {
    if (!PT.subs[f.cod]) erros.push(`subgrupo inexistente na classificação PT: ${f.cod}`);
    else if (String(f.cod).split(".")[0] !== String(f.grupo)) erros.push(`subgrupo ${f.cod} não pertence ao grupo ${f.grupo}`);
  } else if (f.grupo !== 17 && !f.sub) avisos.push("sem cod nem sub");
  if (!Array.isArray(f.int)) erros.push("int não é uma lista");
  else f.int.forEach((x, n) => {
    if (!Array.isArray(x) || x.length !== 3 || typeof x[0] !== "string" || !x[0].trim() || typeof x[1] !== "string" || ![1, 2, 3].includes(x[2]))
      erros.push(`int[${n}] deve ser ["alvo","efeito",1|2|3]: ${JSON.stringify(x)}`);
  });
  if (f.vias) for (const v of String(f.vias).split(",").map((s) => s.trim()).filter(Boolean))
    if (!VIAS.includes(v)) erros.push(`via desconhecida: ${v} (usar: ${VIAS.join(", ")})`);
  if (f.rcm && !/^https:\/\//.test(f.rcm)) erros.push("rcm deve começar por https://");
  if (f.ir && /\d/.test(f.ir) && !/(ClCr|TFG|eGFR)/i.test(f.ir)) avisos.push("ir com números mas sem ClCr/TFG (a calculadora não destaca o escalão)");
  // D43: sem o alerta na própria ficha, dois fármacos com a etiqueta qt podem ser associados sem aviso.
  const alvos = Array.isArray(f.int) ? f.int.flatMap((x) => String(x?.[0] ?? "").split(",").map((a) => a.trim())) : [];
  if (String(f.tags ?? "").split(",").some((x) => x.trim() === "qt") && !alvos.includes("qt")) erros.push("etiqueta qt sem alerta qt em int");
  if (JSON.stringify(f).includes("(confirmar)")) avisos.push("contém \"(confirmar)\"");
  if (formaTrocada(f)) avisos.push("a forma das marcas não é a do documento da fonte (pode ser o texto de outro medicamento)");
  if (!f.rcm) avisos.push("sem ligação ao RCM");
  if (!f.al) avisos.push("sem aleitamento (al)");
  if (!f.vias) avisos.push("sem vias (deduzidas do texto)");
  return { erros, avisos };
}

/**
 * Valida um conjunto de fichas de várias origens; deteta ids repetidos.
 * @param {{origem: string, fichas: object[]}[]} pacotes
 */
export function validarConjunto(pacotes, PT) {
  const erros = [], avisos = {}, vistos = new Map();
  let total = 0;
  for (const { origem, fichas } of pacotes) {
    if (!Array.isArray(fichas)) { erros.push(`${origem}: não é uma lista`); continue; }
    fichas.forEach((f, n) => {
      total++;
      const r = validarFicha(f, PT);
      const nome = `${origem}#${n} (${f && f.id})`;
      for (const e of r.erros) erros.push(`${nome}: ${e}`);
      for (const a of r.avisos) avisos[a] = (avisos[a] || 0) + 1;
      if (f && f.id) {
        if (vistos.has(f.id)) erros.push(`${nome}: id repetido (já em ${vistos.get(f.id)})`);
        else vistos.set(f.id, origem);
      }
    });
  }
  return { total, erros, avisos };
}
