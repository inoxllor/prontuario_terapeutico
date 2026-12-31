#!/usr/bin/env node
/**
 * Reconciliação das fichas com a lista de DCI do Prontuário Terapêutico (11.ª ed., const PT em index.html).
 * Deteta: ids repetidos, DCI repetidas (exatas e por variante de sal), DCI do PT sem ficha por grupo,
 * fichas fora da lista do PT e, opcionalmente, reconcilia uma lista externa de "fármacos em falta".
 *
 * Uso: node scripts/reconciliar.mjs [--externa lista.json] [--json saida.json] [--inventario pendentes.json [--grupo N]]
 * Escreve o relatório em Markdown no stdout. Não altera fichas.
 * --inventario grava a lista de DCI em falta [{dci, codigo, grupo, id_sugerido}] para scripts/enriquecer_cima.py,
 * com um id_sugerido único (não colide com fichas existentes nem com outra entrada da lista).
 * A regra de correspondência é a mesma do index.html (nd/near/covered).
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { extrairPT, extrairBase } from "./lib/dados.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (n) => {
  const i = args.indexOf(n);
  if (i < 0) return null;
  const v = args[i + 1];
  if (!v || v.startsWith("--")) { console.error(`${n}: falta o valor`); process.exit(2); }
  return v;
};

const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const nd = (s) => norm(String(s).replace(/\(.*?\)/g, "")).replace(/\s+/g, " ").trim();
function near(a, b) {
  if (a === b) return true;
  const [l, s] = a.length > b.length ? [a, b] : [b, a];
  return l.startsWith(s + " ") && !l.slice(s.length).includes("+");
}

const html = readFileSync(join(raiz, "index.html"), "utf8");
const PT = extrairPT(html);
const fichas = extrairBase(html).map((f) => ({ ...f, _o: "index.html" }));
for (const n of readdirSync(join(raiz, "edicao")).filter((n) => /^g\d\d\.json$/.test(n)).sort())
  for (const f of JSON.parse(readFileSync(join(raiz, "edicao", n), "utf8"))) fichas.push({ ...f, _o: "edicao/" + n });
for (const f of JSON.parse(readFileSync(join(raiz, "farmacos.json"), "utf8"))) fichas.push({ ...f, _o: "farmacos.json" });

// O site usa a última ficha com o mesmo id (as de edicao/ substituem as de B).
const porId = new Map();
const idsRep = [];
for (const f of fichas) { if (porId.has(f.id)) idsRep.push([porId.get(f.id), f]); porId.set(f.id, f); }
const ativas = [...porId.values()];

const PTL = [];
for (const c in PT.dci) for (const n of PT.dci[c]) PTL.push({ c, g: c.split(".")[0], n, k: nd(n) });

// DCI repetidas entre fichas ativas
const porDci = new Map();
for (const f of ativas) { const k = nd(f.dci); (porDci.get(k) || porDci.set(k, []).get(k)).push(f); }
const dciRep = [...porDci.entries()].filter(([, l]) => l.length > 1);
const variantes = [];
const chaves = [...porDci.keys()].sort();
for (let i = 0; i < chaves.length; i++) for (let j = i + 1; j < chaves.length; j++) {
  const a = chaves[i], b = chaves[j];
  if (a !== b && near(a, b)) variantes.push([porDci.get(a), porDci.get(b)].flat());
}

// Cobertura do PT por grupo
const grupos = {};
const coberta = (p) => ativas.some((d) => String(d.grupo) === p.g && near(p.k, nd(d.dci)));
for (const p of PTL) {
  const G = (grupos[p.g] ||= { total: 0, cob: 0, falta: [], assoc: [] });
  G.total++;
  if (coberta(p)) G.cob++;
  else (p.n.includes("+") ? G.assoc : G.falta).push(p);
}
// DCI do PT em falta num grupo mas com ficha noutro grupo (possível grupo errado)
const outroGrupo = (p) => ativas.filter((d) => String(d.grupo) !== p.g && near(p.k, nd(d.dci)));
// Fichas sem correspondência na lista do PT (grupos 1–20)
const foraPT = ativas.filter((d) => +d.grupo <= 20 && !PTL.some((p) => p.g === String(d.grupo) && near(p.k, nd(d.dci))));
const codInvalido = ativas.filter((d) => d.cod && !PT.subs[d.cod]);

// Lista externa
let ext = null;
const fExt = opt("--externa");
if (fExt) {
  const L = JSON.parse(readFileSync(resolve(raiz, fExt), "utf8"));
  const vistos = new Map();
  ext = { total: L.length, idExiste: [], idOcupado: [], dciExiste: [], outroGrupo: [], repetidaNaLista: [], foraPT: [], nova: [] };
  for (const e of L) {
    const k = nd(e.dci), g = String(e.grupo);
    const chave = g + "|" + k;
    if (vistos.has(chave)) { ext.repetidaNaLista.push(e); continue; }
    vistos.set(chave, e);
    const mesmoId = porId.get(e.id);
    if (mesmoId && String(mesmoId.grupo) === g && near(k, nd(mesmoId.dci))) ext.idExiste.push(e);
    else if (ativas.some((d) => String(d.grupo) === g && near(k, nd(d.dci)))) ext.dciExiste.push(e);
    else if (ativas.some((d) => near(k, nd(d.dci)))) ext.outroGrupo.push(e);
    else if (!PTL.some((p) => p.g === g && near(p.k, k))) ext.foraPT.push(e);
    else if (mesmoId) ext.idOcupado.push(e);
    else ext.nova.push(e);
  }
}

// Relatório
const L = (f) => `${f.dci} (\`${f.id}\`, g${f.grupo}${f.cod ? " " + f.cod : ""}, ${f._o})`;
const out = [];
const hoje = new Date().toISOString().slice(0, 10);
out.push(`# Reconciliação das fichas com o PT 11.ª ed. — ${hoje}`, "");
out.push(`Gerado por \`node scripts/reconciliar.mjs${fExt ? " --externa " + fExt : ""}\`. Correspondência de DCI igual à do site (sem acentos, sem parênteses; variante de sal conta como a mesma DCI; associações com «+» contam à parte). Não altera fichas.`, "");
out.push(`- Fichas lidas: ${fichas.length} (${ativas.length} ids únicos ativos no site)`);
out.push(`- DCI na lista do PT: ${PTL.length} (${PTL.filter((p) => p.n.includes("+")).length} associações)`, "");

out.push("## 1. Duplicações", "");
out.push(`### 1.1 Ids repetidos (${idsRep.length})`, "", "A última definição substitui a anterior no site.", "");
for (const [a, b] of idsRep) out.push(`- \`${a.id}\`: ${a._o} → ${b._o}${nd(a.dci) !== nd(b.dci) ? ` (DCI diferentes: «${a.dci}» / «${b.dci}»)` : ""}`);
out.push("", `### 1.2 Mesma DCI em fichas diferentes (${dciRep.length})`, "");
for (const [, l] of dciRep) out.push(`- ${l.map(L).join(" · ")}`);
out.push("", `### 1.3 Variantes de sal/forma da mesma DCI (${variantes.length})`, "", "Podem ser legítimas (ex.: formulações diferentes); confirmar caso a caso.", "");
for (const l of variantes) out.push(`- ${l.map(L).join(" · ")}`);

out.push("", "## 2. Cobertura do PT por grupo", "");
out.push("«Noutro grupo» = DCI simples do PT sem ficha neste grupo mas com ficha noutro (arrumação ou formulação diferente, não necessariamente uma falta).", "");
out.push("| Grupo | DCI no PT | Com ficha | Em falta (simples) | dos quais noutro grupo | Em falta (associações) |", "|---|---|---|---|---|---|");
let tf = 0, ta = 0, to = 0;
for (const g of Object.keys(grupos).sort((a, b) => a - b)) {
  const G = grupos[g]; const o = G.falta.filter((p) => outroGrupo(p).length).length;
  tf += G.falta.length; ta += G.assoc.length; to += o;
  out.push(`| ${g} | ${G.total} | ${G.cob} | ${G.falta.length} | ${o} | ${G.assoc.length} |`);
}
out.push(`| **Total** | ${PTL.length} | ${PTL.length - tf - ta} | ${tf} | ${to} | ${ta} |`, "");
out.push("### 2.1 DCI simples em falta, por grupo e subgrupo", "");
for (const g of Object.keys(grupos).sort((a, b) => a - b)) {
  const G = grupos[g];
  if (!G.falta.length) continue;
  out.push(`<details><summary>Grupo ${g} — ${G.falta.length} em falta</summary>`, "");
  for (const p of G.falta) {
    const o = outroGrupo(p);
    out.push(`- ${p.c} ${p.n}${o.length ? ` — **existe noutro grupo:** ${o.map(L).join(", ")}` : ""}`);
  }
  out.push("", "</details>", "");
}
out.push(`## 3. Fichas sem correspondência na lista do PT (grupos 1–20): ${foraPT.length}`, "", "DCI com outro nome no PT, grupo diferente ou fora da 11.ª ed.", "");
for (const f of foraPT) out.push(`- ${L(f)}`);
if (codInvalido.length) { out.push("", `### Códigos de subgrupo inexistentes no PT (${codInvalido.length})`, ""); for (const f of codInvalido) out.push(`- ${L(f)}`); }

if (ext) {
  out.push("", `## 4. Lista externa \`${fExt}\` (${ext.total} entradas)`, "");
  out.push("| Classificação | N.º |", "|---|---|");
  out.push(`| Id já existe no site (mesma DCI e grupo) | ${ext.idExiste.length} |`, `| Nova, mas o id já é usado por outra ficha | ${ext.idOcupado.length} |`, `| DCI já coberta no mesmo grupo (id diferente) | ${ext.dciExiste.length} |`);
  out.push(`| DCI existe noutro grupo | ${ext.outroGrupo.length} |`, `| Repetida dentro da lista | ${ext.repetidaNaLista.length} |`);
  out.push(`| Fora da lista do PT do grupo | ${ext.foraPT.length} |`, `| **Realmente nova** | **${ext.nova.length}** |`, "");
  const sec = (t, l) => { out.push(`<details><summary>${t} (${l.length})</summary>`, ""); for (const e of l) out.push(`- ${e.dci} (\`${e.id}\`, g${e.grupo} ${e.cod || ""})`); out.push("", "</details>", ""); };
  sec("DCI já coberta no mesmo grupo", ext.dciExiste);
  sec("DCI existe noutro grupo", ext.outroGrupo);
  sec("Repetida dentro da lista", ext.repetidaNaLista);
  sec("Nova, mas o id já é usado por outra ficha", ext.idOcupado);
  sec("Fora da lista do PT do grupo", ext.foraPT);
  sec("Realmente nova", ext.nova);
}
process.stdout.write(out.join("\n") + "\n");

const fInv = opt("--inventario");
if (fInv) {
  const gSel = opt("--grupo");
  const slug = (t) => norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const usados = new Set(porId.keys());
  const linhas = [];
  // Uma DCI excluída pelo RG não volta a ganhar ficha pelos bots.
  const excluidas = new Set(JSON.parse(readFileSync(join(raiz, "docs/cobertura/excluidas.json"), "utf8")).dci.map((x) => `${x.codigo}|${norm(x.dci)}`));
  for (const p of PTL) {
    if (excluidas.has(`${p.c}|${norm(p.n)}`)) continue;
    if (gSel && p.g !== String(gSel)) continue;
    if (coberta(p)) continue;
    let id = slug(p.n);
    if (usados.has(id)) id = `${id}-g${p.g}`;
    if (usados.has(id)) id = `${slug(p.n)}-${p.c.replace(/\./g, "-")}`;
    usados.add(id);
    linhas.push({ dci: p.n, codigo: p.c, grupo: +p.g, id_sugerido: id });
  }
  writeFileSync(resolve(raiz, fInv), JSON.stringify(linhas, null, 1) + "\n", "utf8");
  console.error(`${linhas.length} DCI em falta → ${fInv}`);
}

const fJson = opt("--json");
if (fJson) {
  const s = (p) => ({ cod: p.c, dci: p.n });
  writeFileSync(resolve(raiz, fJson), JSON.stringify({
    data: hoje,
    idsRepetidos: idsRep.map(([a, b]) => ({ id: a.id, origens: [a._o, b._o] })),
    dciRepetidas: dciRep.map(([, l]) => l.map((f) => f.id)),
    variantes: variantes.map((l) => l.map((f) => f.id)),
    emFalta: Object.fromEntries(Object.entries(grupos).map(([g, G]) => [g, { simples: G.falta.map(s), associacoes: G.assoc.map(s) }])),
    foraPT: foraPT.map((f) => f.id),
    externa: ext && { nova: ext.nova.map((e) => e.id), dciExiste: ext.dciExiste.map((e) => e.id), outroGrupo: ext.outroGrupo.map((e) => e.id), idExiste: ext.idExiste.map((e) => e.id), idOcupado: ext.idOcupado.map((e) => e.id), repetida: ext.repetidaNaLista.map((e) => e.id), foraPT: ext.foraPT.map((e) => e.id) },
  }, null, 1) + "\n");
}
