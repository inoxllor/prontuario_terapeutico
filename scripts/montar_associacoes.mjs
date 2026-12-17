#!/usr/bin/env node
/**
 * Monta fichas-rascunho de associações do PT cujos componentes já têm ficha.
 *
 * Sem RCM da associação: junta os textos das fichas dos componentes, cada um com o
 * nome do componente à cabeça, em contraindicações, precauções, interações, efeitos
 * adversos, gravidez e aleitamento. A posologia, a indicação e os ajustes são próprios
 * da associação e ficam por redigir («consultar o RCM da associação»). Nada fica
 * validado; etiqueta `rascunho-componentes`.
 *
 * Uso:
 *   node scripts/reconciliar.mjs --inventario /tmp/inv.json
 *   node scripts/montar_associacoes.mjs --inventario /tmp/inv.json --data 17-12-2026 \
 *        --relatorio /tmp/assoc.json [--aplicar]
 * Sem --aplicar só mostra o que faria.
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { extrairBase } from "./lib/dados.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (n, d = null) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const fInv = arg("--inventario");
const data = arg("--data");
const fRel = arg("--relatorio");
const aplicar = process.argv.includes("--aplicar");
if (!fInv || !data || !fRel) {
  console.error("Uso: --inventario lista.json --data DD-MM-AAAA --relatorio saida.json [--aplicar]");
  process.exit(2);
}

const norm = (s) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/\(.*?\)/g, " ").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

// Todas as fichas (base embutida no index.html + edicao/gNN.json); a última com o mesmo id ganha.
const html = readFileSync(join(RAIZ, "index.html"), "utf8");
const todas = new Map();
for (const f of extrairBase(html)) todas.set(f.id, f);
const pacotes = readdirSync(join(RAIZ, "edicao")).filter((n) => /^g\d\d\.json$/.test(n)).sort();
for (const n of pacotes) for (const f of JSON.parse(readFileSync(join(RAIZ, "edicao", n), "utf8"))) todas.set(f.id, f);

// Componente → ficha de um só princípio ativo e com a MESMA via: uma associação sistémica só
// usa fichas com via sistémica; uma de uso local (pele, olho, nariz, ouvido, vagina) só usa
// fichas com essa via. Um colírio não herda o texto da forma IV nem um gel o da forma oral.
const porNome = new Map();
for (const f of todas.values()) {
  if (/\s\+\s/.test(f.dci)) continue;
  for (const chave of new Set([norm(f.dci), norm(f.dci.replace(/\(.*?\)/g, ""))])) {
    const lst = porNome.get(chave) || [];
    lst.push(f);
    porNome.set(chave, lst);
  }
}
// Via de uso local de cada grupo/subgrupo; a ficha do componente tem de ter essa via.
function viaLocal(grupo, cod) {
  const c = cod || "";
  if (/^7\.1(\.|$)/.test(c)) return "vaginal";
  if (/^14\.1(\.|$)/.test(c)) return "nasal";
  if (/^14\.2(\.|$)/.test(c)) return "auricular";
  if (/^6\.7(\.|$)/.test(c)) return "mesmo-grupo";  // anti-hemorroidários: pomadas e supositórios
  return { 13: "tópica", 15: "oftálmica" }[Number(grupo)] || (Number(grupo) === 14 ? "14" : null);
}
const SISTEMICAS = ["PO", "SL", "IV", "IM", "SC", "inalatória", "retal", "transdérmica"];
function serve(f, grupo, cod) {
  const vias = (f.vias || "").split(",").map((v) => v.trim()).filter(Boolean);
  const local = viaLocal(grupo, cod);
  if (local) {
    if (!vias.length || ["14", "mesmo-grupo"].includes(local)) return f.grupo === Number(grupo) && viaLocal(f.grupo, f.cod) === local;
    return vias.includes(local);
  }
  return vias.length ? vias.some((v) => SISTEMICAS.includes(v)) : !viaLocal(f.grupo, f.cod);
}
function fichaDe(comp, grupo, cod) {
  const lst = (porNome.get(norm(comp)) || []).filter((f) => serve(f, grupo, cod));
  const pontos = (f) => (f.grupo === Number(grupo) ? 4 : 0) + (f.validada ? 2 : 0);
  return [...lst].sort((a, b) => pontos(b) - pontos(a))[0] || null;
}

const PH = "Informação não disponível ou não validada. Rascunho: consultar o RCM da associação, secção {s}.";
const vazio = (t) => !t || /Informação não disponível|Rascunho: consultar/.test(t);
function juntar(comps, campo) {
  const partes = comps.filter(([, f]) => !vazio(f[campo])).map(([c, f]) => `${c}: ${f[campo].trim()}`);
  return partes.length ? `Montado a partir das fichas dos componentes (não revisto). ${partes.join(" | ")}` : "";
}

const inv = JSON.parse(readFileSync(fInv, "utf8"));
const novas = [], parciais = [];
for (const x of inv) {
  const partes = x.dci.split(/\s\+\s/).map((p) => p.trim()).filter(Boolean);
  if (partes.length < 2 || todas.has(x.id_sugerido)) continue;
  const comps = partes.map((c) => [c, fichaDe(c, x.grupo, x.codigo)]);
  const faltam = comps.filter(([, f]) => !f).map(([c]) => c);
  if (faltam.length) { parciais.push({ dci: x.dci, codigo: x.codigo, faltam }); continue; }
  if (new Set(comps.map(([, f]) => f.id)).size < comps.length) {  // ex.: ispagula tegumento + semente
    parciais.push({ dci: x.dci, codigo: x.codigo, faltam: ["componentes caem na mesma ficha"] });
    continue;
  }
  const int = [];
  const vistos = new Set();
  for (const [, f] of comps) for (const i of f.int || []) {
    const k = norm(String(i[0]));
    if (!vistos.has(k)) { vistos.add(k); int.push(i); }
  }
  const tags = [...new Set(comps.flatMap(([, f]) => (f.tags || "").split(",").map((t) => t.trim()))
    .filter((t) => t && !/^rascunho|^traducao/.test(t))), "rascunho-componentes"].join(", ");
  const nomes = comps.map(([c, f]) => `${c} (ficha ${f.id}${f.validada ? ", validada" : ", não validada"})`).join(", ");
  const f = { id: x.id_sugerido, dci: x.dci, grupo: Number(x.grupo) };
  if (x.codigo && Number(x.grupo) !== 17) f.cod = x.codigo; else if (Number(x.grupo) === 17) f.sub = "Antídotos";
  Object.assign(f, {
    marcas: "A confirmar no Infomed.",
    apres: "A confirmar apresentações em Portugal.",
    ind: PH.replace("{s}", "4.1"),
    ea: juntar(comps, "ea") || PH.replace("{s}", "4.8"),
    ci: juntar(comps, "ci") || PH.replace("{s}", "4.3"),
    prec: juntar(comps, "prec") || PH.replace("{s}", "4.4"),
    intx: juntar(comps, "intx") || PH.replace("{s}", "4.5"),
    int,
    pos: PH.replace("{s}", "4.2"),
    ir: PH.replace("{s}", "4.2 (insuficiência renal)"),
    ih: PH.replace("{s}", "4.2 (insuficiência hepática)"),
    ped: PH.replace("{s}", "4.2 (população pediátrica)"),
    gr: juntar(comps, "gr") || PH.replace("{s}", "4.6"),
    al: juntar(comps, "al") || PH.replace("{s}", "4.6 (amamentação)"),
    tags,
    fonte: `Rascunho montado automaticamente em ${data} a partir das fichas dos componentes: ${nomes}. `
      + "Sem RCM da associação consultado: indicação, posologia e ajustes por redigir; "
      + "o texto junto dos componentes não substitui o RCM da associação. Confirmar no RCM português.",
  });
  novas.push(f);
}

writeFileSync(fRel, JSON.stringify({ novas: novas.map((f) => ({ id: f.id, dci: f.dci, cod: f.cod, fonte: f.fonte })), parciais }, null, 1));
console.log(JSON.stringify({ novas: novas.length, parciais: parciais.length }));
if (!aplicar || !novas.length) process.exit(0);

// Acrescenta por texto para não reformatar os ficheiros (cada um tem o seu estilo).
const porPacote = new Map();
for (const f of novas) {
  const n = `g${String(f.grupo).padStart(2, "0")}.json`;
  porPacote.set(n, [...(porPacote.get(n) || []), f]);
}
for (const [n, lst] of porPacote) {
  const p = join(RAIZ, "edicao", n);
  let txt = readFileSync(p, "utf8");
  const k = (txt.match(/\{\n( *)"/) || [, ""])[1].length;
  const i = txt.lastIndexOf("}");
  txt = txt.slice(0, i + 1) + lst.map((f) => ",\n" + JSON.stringify(f, null, k)).join("") + txt.slice(i + 1);
  JSON.parse(txt);
  writeFileSync(p, txt);
}
// atc.json: entrada sem código (a associação tem código próprio, por confirmar na OMS).
const pAtc = join(RAIZ, "atc.json");
let atc = readFileSync(pAtc, "utf8");
const linhas = novas.map((f) => `  ,${JSON.stringify(f.id)}: ${JSON.stringify({ codigos: [], nomes: [], ema: [], concordaEma: null,
  nota: "Associação montada a partir dos componentes; código ATC da associação por confirmar no índice da OMS." })}`);
const a = atc.trimEnd().lastIndexOf("}"), b = atc.slice(0, a).trimEnd().lastIndexOf("}"), c = atc.slice(0, b).trimEnd().lastIndexOf("}");
atc = atc.slice(0, c + 1) + "\n" + linhas.join("\n") + atc.slice(c + 1);
JSON.parse(atc);
writeFileSync(pAtc, atc);
