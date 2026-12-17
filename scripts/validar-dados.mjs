#!/usr/bin/env node
/** Valida a estrutura de todas as fichas (index.html, edicao/*.json, farmacos.json). Sai com código 1 se houver erros. */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { extrairPT, extrairBase, validarConjunto } from "./lib/dados.mjs";
import { validarAtc } from "./lib/atc.mjs";
import { fichasPublicadas, lerRegisto, versaoDe } from "./lib/versoes.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(raiz, "index.html"), "utf8");
const PT = extrairPT(html);
const ler = (p) => { try { return JSON.parse(readFileSync(join(raiz, p), "utf8")); } catch (e) { return { erro: `${p}: JSON inválido (${e.message})` }; } };

const pacotes = [{ origem: "index.html (B)", fichas: extrairBase(html) }];
const erros = [];
for (const f of readdirSync(join(raiz, "edicao")).filter((n) => /^g\d\d\.json$/.test(n)).sort()) {
  const d = ler(join("edicao", f));
  if (d && d.erro) erros.push(d.erro); else pacotes.push({ origem: `edicao/${f}`, fichas: d });
}
const partilhados = ler("farmacos.json");
if (partilhados && partilhados.erro) erros.push(partilhados.erro); else pacotes.push({ origem: "farmacos.json", fichas: partilhados });

const r = validarConjunto(pacotes, PT);
erros.push(...r.erros);
// Códigos ATC (tarefa 2.3): só as fichas da edição (B, edicao/, farmacos.json).
const atc = ler("atc.json");
if (atc && atc.erro) erros.push(atc.erro);
else {
  const ids = new Set(pacotes.flatMap((p) => (Array.isArray(p.fichas) ? p.fichas.map((f) => f && f.id) : [])).filter(Boolean));
  const ra = validarAtc(atc, ids);
  erros.push(...ra.erros);
  for (const [a, n] of Object.entries(ra.avisos)) r.avisos[a] = (r.avisos[a] || 0) + n;
}
// Versão por ficha (versoes.json): fora de dia só avisa — a app mostra «alteração ainda não registada».
const versoes = ler("versoes.json");
if (versoes && versoes.erro) erros.push(versoes.erro);
else if (!versoes || typeof versoes.fichas !== "object") erros.push("versoes.json: falta o objeto fichas");
else {
  const registo = lerRegisto(raiz);
  const pend = [...fichasPublicadas(raiz)].filter(([id, f]) => versaoDe(registo, id, f).pendente).length;
  if (pend) r.avisos["ficha alterada sem versão registada (node scripts/versoes.mjs --atualizar)"] = pend;
}
console.log(`Fichas verificadas: ${r.total} (${pacotes.length} origens)`);
console.log("Avisos (não bloqueiam):");
for (const [a, n] of Object.entries(r.avisos).sort((x, y) => y[1] - x[1])) console.log(`  ${String(n).padStart(4)} × ${a}`);
if (erros.length) {
  console.error(`\n${erros.length} erro(s):`);
  for (const e of erros) console.error("  - " + e);
  process.exit(1);
}
console.log("\nSem erros estruturais. (A correção clínica não é verificada por este script.)");
