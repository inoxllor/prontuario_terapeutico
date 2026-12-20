#!/usr/bin/env node
/**
 * Aplica a validação do RG às fichas marcadas no issue de um lote (D34).
 *
 *   node scripts/revisao/aplicar.mjs --corpo corpo.md --revisor RG [--data AAAA-MM-DD] [--relatorio r.json]
 *
 * Só toca em `validada`, `revisor`, `fonte` (estado de validação), etiquetas de rascunho e traducao-automatica
 * e na marca «; não validado» de marcas/apres. Nunca altera texto clínico.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { idsMarcados, aplicar } from "./lib.mjs";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const corpo = readFileSync(opt("--corpo") ?? "/dev/stdin", "utf8");
const revisor = opt("--revisor");
if (!revisor) { console.error("Falta --revisor."); process.exit(1); }
const data = opt("--data") ?? new Date().toISOString().slice(0, 10);
const ids = idsMarcados(corpo);
const r = aplicar(raiz, ids, data, revisor);
const rel = { data, revisor, marcadas: ids, ...r };
if (opt("--relatorio")) writeFileSync(opt("--relatorio"), JSON.stringify(rel, null, 1) + "\n");
console.log(`Validadas: ${r.validadas.length}. Já validadas antes: ${r.jaValidadas.length}. Recusadas: ${r.recusadas.length}.`);
for (const x of r.recusadas) console.log(`  ${x.id}: ${x.motivo}`);
