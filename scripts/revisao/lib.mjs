/**
 * Revisão clínica por lotes (D34): funções partilhadas por criar-lote.mjs e aplicar.mjs.
 *
 * Um lote é um issue do GitHub com uma checklist de fichas. O RG marca as que reviu
 * e comenta «/validar»; o workflow revisao-validar.yml aplica `validada` + `revisor`
 * só às fichas marcadas e abre um PR. Nada aqui escreve texto clínico.
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const SITE = "https://inoxllor.github.io/prontuario_terapeutico/";
export const MARCA_LOTE = "<!-- revisao-clinica -->";

/** Campos que têm de ter texto escrito para a ficha poder ser revista. */
export const CAMPOS_CLINICOS = ["ind", "ea", "ci", "prec", "intx", "pos", "ir", "ih", "ped", "gr", "al"];

const MARCADOR_VAZIO = /^\s*$|Informação não disponível|por redigir|consultar a FT/i;

/** «A FT não indica.» em indicações ou posologia quer dizer que a fonte guardada estava vazia (dapsona, saquinavir). */
const FONTE_VAZIA = /^\W*[ao]\s+(ft|rcm|fonte|monografia)\s+não\s+(indica|refere|menciona)[^.]*\.?\s*$/i;

/** Lista de campos clínicos ainda sem texto (rascunho por escrever). */
export function camposPorEscrever(f) {
  return CAMPOS_CLINICOS.filter((c) => MARCADOR_VAZIO.test(String(f[c] ?? ""))
    || ((c === "ind" || c === "pos") && FONTE_VAZIA.test(String(f[c] ?? ""))));
}

/** Pode ir para revisão: não validada, com fonte e com texto em todos os campos clínicos. */
export function revisavel(f) {
  return !f.validada && String(f.fonte ?? "").trim() !== "" && camposPorEscrever(f).length === 0;
}

export function motivoNaoRevisavel(f) {
  if (f.validada) return `já validada em ${f.validada}`;
  if (!String(f.fonte ?? "").trim()) return "sem fonte";
  const c = camposPorEscrever(f);
  return c.length ? `campos por escrever: ${c.join(", ")}` : null;
}

export function lerFichas(raiz) {
  const out = [];
  for (const n of readdirSync(join(raiz, "edicao")).filter((x) => /^g\d\d\.json$/.test(x)).sort()) {
    for (const f of JSON.parse(readFileSync(join(raiz, "edicao", n), "utf8"))) out.push({ ficha: f, ficheiro: n });
  }
  return out;
}

const curto = (s, n = 90) => { const t = String(s ?? "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t; };

function origem(f) {
  const s = String(f.fonte ?? "");
  if (/RCM português de|Infomed, MED ID/i.test(s)) return "RCM PT (Infomed)";
  if (/EMA|EPAR|europa\.eu/i.test(s)) return "RCM EMA";
  if (/HMPC/i.test(s)) return "Monografia HMPC";
  if (/CIMA|AEMPS/i.test(s)) return "FT CIMA (Espanha)";
  return "outra fonte";
}

/** Corpo do issue de um lote. `fichas` = [{ficha, ficheiro}]. */
export function corpoLote(fichas, titulo) {
  const L = [MARCA_LOTE, `# ${titulo}`, "",
    "Para cada ficha: abrir no site, comparar com a fonte e confirmar **indicações, posologia (adulto, IR, IH, crianças), contraindicações, precauções, interações, reações adversas, gravidez/aleitamento, marcas e apresentações**.",
    "", "- Marcar a caixa só das fichas revistas e corretas.",
    "- Para corrigir uma ficha, deixá-la por marcar e escrever um comentário com o `id` e a correção.",
    "- No fim, comentar **`/validar`**. O bot aplica a validação às fichas marcadas e abre um PR. Pode repetir-se várias vezes no mesmo lote.",
    "- Texto com a etiqueta `traducao-automatica` foi traduzido pelo Gemini e merece mais atenção.", "",
    "## Fichas", ""];
  for (const { ficha: f } of fichas) {
    const trad = /traducao-automatica/.test(String(f.tags ?? "")) ? " · ⚠️ tradução automática" : "";
    L.push(`- [ ] \`${f.id}\` — **${f.dci}** (${f.cod || "g" + f.grupo}) · [ficha](${SITE}#/ficha/${encodeURIComponent(f.id)})` +
      (f.rcm ? ` · [fonte](${f.rcm})` : "") + ` · ${origem(f)}${trad}`);
    L.push(`  - Posologia: ${curto(f.pos)}`);
  }
  L.push("", `_Lote gerado por \`scripts/revisao/criar-lote.mjs\`. Só o RG valida (CLINICAL_SAFETY.md)._`);
  return L.join("\n") + "\n";
}

/** ids marcados ("- [x] `id`") no corpo do issue. */
export function idsMarcados(corpo) {
  const ids = [];
  for (const m of String(corpo).matchAll(/^\s*[-*] \[[xX]\] `([a-z0-9-]+)`/gm)) ids.push(m[1]);
  return [...new Set(ids)];
}

export function idsNoLote(corpo) {
  return [...new Set([...String(corpo).matchAll(/^\s*[-*] \[[ xX]\] `([a-z0-9-]+)`/gm)].map((m) => m[1]))];
}

const dataPt = (iso) => iso.split("-").reverse().join("-");

/** Devolve a ficha validada (sem alterar texto clínico; só estado, fonte e etiquetas). */
export function validar(f, dataIso, revisor) {
  const n = { ...f, validada: dataIso, revisor };
  let fonte = String(f.fonte ?? "")
    .replace(/\s*Rascunho gerado automaticamente[^.]*\./g, "")
    .replace(/\s*Texto clínico por redigir[^.]*\./g, "")
    .replace(/\s*Revisão clínica pendente\./g, "")
    .replace(/\s*Não validad[ao][^.]*\./g, "")
    .replace(/(Texto (?:traduzido e )?resumido automaticamente[^;]*); não revisto por humano\./g, "$1.")
    .trim();
  n.fonte = `${fonte}${fonte ? " " : ""}Validada pelo ${revisor} em ${dataPt(dataIso)}.`;
  for (const c of ["marcas", "apres"]) if (typeof n[c] === "string") n[c] = n[c].replace(/; não validado\]/g, "]");
  if (!("tags" in f)) return n;
  const tags = String(f.tags ?? "").split(",").map((t) => t.trim()).filter((t) => t && !/^rascunho-|^traducao-automatica$/.test(t));
  n.tags = tags.join(", ");
  return n;
}

/** Aplica a validação aos ids dados, preservando o formato de cada ficheiro. */
export function aplicar(raiz, ids, dataIso, revisor) {
  const pedidos = new Set(ids);
  // jaValidadas: repetir /validar num lote parcialmente validado é o uso normal, não é erro
  const res = { validadas: [], jaValidadas: [], recusadas: [] };
  const todos = lerFichas(raiz);
  for (const id of pedidos) {
    const r = todos.find((x) => x.ficha.id === id);
    if (!r) res.recusadas.push({ id, motivo: "id inexistente" });
    else if (r.ficha.validada) res.jaValidadas.push(id);
    else if (motivoNaoRevisavel(r.ficha)) res.recusadas.push({ id, motivo: motivoNaoRevisavel(r.ficha) });
  }
  const ok = new Set([...pedidos].filter((id) => !res.jaValidadas.includes(id) && !res.recusadas.some((x) => x.id === id)));
  for (const n of [...new Set(todos.filter((x) => ok.has(x.ficha.id)).map((x) => x.ficheiro))]) {
    const p = join(raiz, "edicao", n);
    let txt = readFileSync(p, "utf8");
    for (const f of JSON.parse(txt)) {
      if (!ok.has(f.id)) continue;
      const r = editarFicha(txt, f, validar(f, dataIso, revisor));
      if (r.erro) { res.recusadas.push({ id: f.id, motivo: r.erro }); continue; }
      txt = r.txt;
      res.validadas.push(f.id);
    }
    JSON.parse(txt);
    writeFileSync(p, txt);
  }
  return res;
}

/** Fim do objeto JSON que começa em `i` (posição do «{»), respeitando cadeias. */
function fimObjeto(txt, i) {
  let prof = 0, cadeia = false;
  for (let j = i; j < txt.length; j++) {
    const c = txt[j];
    if (cadeia) { if (c === "\\") j++; else if (c === '"') cadeia = false; continue; }
    if (c === '"') cadeia = true;
    else if (c === "{" || c === "[") prof++;
    else if (c === "}" || c === "]") { prof--; if (prof === 0) return j + 1; }
  }
  return -1;
}

const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Edita só os campos que mudam, no próprio texto do ficheiro: os ficheiros de edicao/ misturam formatos
 * (recuo 0/1/2, fichas escritas à mão), e reescrevê-los inteiros criaria diffs enormes.
 */
export function editarFicha(txt, antigo, novo) {
  const m = new RegExp(`\\{\\s*"id"\\s*:\\s*${escRe(JSON.stringify(antigo.id))}`).exec(txt);
  if (!m) return { erro: "ficha não encontrada no ficheiro" };
  const fim = fimObjeto(txt, m.index);
  let bloco = txt.slice(m.index, fim);
  try { if (JSON.stringify(JSON.parse(bloco)) !== JSON.stringify(antigo)) return { erro: "bloco da ficha não corresponde" }; }
  catch { return { erro: "bloco da ficha ilegível" }; }
  for (const [c, v] of Object.entries(novo)) {
    if (c in antigo) {
      if (JSON.stringify(antigo[c]) === JSON.stringify(v)) continue;
      const re = new RegExp(`("${escRe(c)}"\\s*:\\s*)${escRe(JSON.stringify(antigo[c]))}`, "g");
      const n = (bloco.match(re) || []).length;
      if (n !== 1) return { erro: `campo ${c} não localizado` };
      bloco = bloco.replace(re, (_, pre) => pre + JSON.stringify(v));
    } else {
      const chaves = [...bloco.matchAll(/\n([ \t]*)"[^"\n]+"(\s*):(\s*)/g)];
      const u = chaves[chaves.length - 1];
      const [rec, a1, a2] = u ? [u[1], u[2], u[3]] : ["", "", ""];
      bloco = bloco.replace(/\s*\}$/, (fecho) => `,\n${rec}${JSON.stringify(c)}${a1}:${a2}${JSON.stringify(v)}${fecho}`);
    }
  }
  for (const c of Object.keys(antigo)) {
    if (c in novo) continue;
    // Campo retirado (validação que caduca, D61): sai com a vírgula que o separa do vizinho.
    const v = `"${escRe(c)}"\\s*:\\s*${escRe(JSON.stringify(antigo[c]))}`;
    const antes = bloco;
    bloco = bloco.replace(new RegExp(`,\\s*${v}`), "");
    if (bloco === antes) bloco = bloco.replace(new RegExp(`${v}\\s*,\\s*`), "");
    if (bloco === antes) return { erro: `campo ${c} não localizado` };
  }
  const verif = JSON.parse(bloco);
  if (JSON.stringify(verif) !== JSON.stringify(novo)) return { erro: "edição da ficha não confere" };
  return { txt: txt.slice(0, m.index) + bloco + txt.slice(fim) };
}
