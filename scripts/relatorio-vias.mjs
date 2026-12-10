#!/usr/bin/env node
/** Relatório para revisão humana: vias deduzidas do texto de cada ficha (sem campo `vias`). Uso: node scripts/relatorio-vias.mjs > docs/revisoes/AAAA-MM-DD-vias.md */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { extrairBase } from "./lib/dados.mjs";
import { viasDe } from "../app/src/domain/vias.ts";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const fichas = [...extrairBase(readFileSync(join(raiz, "index.html"), "utf8"))];
for (const f of readdirSync(join(raiz, "edicao")).filter((n) => n.endsWith(".json")).sort()) fichas.push(...JSON.parse(readFileSync(join(raiz, "edicao", f), "utf8")));
const cel = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const sem = fichas.filter((d) => !d.vias);
const vazias = sem.filter((d) => !viasDe(d).vias.length);
console.log(`# Vias de administração deduzidas — para revisão\n\nGerado por \`scripts/relatorio-vias.mjs\` em ${new Date().toISOString().slice(0, 10)}. ${sem.length} fichas sem campo \`vias\`; ${vazias.length} sem nenhuma via deduzível.\n\nAs vias abaixo foram deduzidas **apenas** do texto da própria ficha (apresentações e posologia). Não foram confirmadas no RCM. Para aprovar, copiar o valor para o campo \`vias\` da ficha (ou corrigir) num PR próprio.\n\n| id | DCI | Vias deduzidas | Apresentações |\n|---|---|---|---|`);
for (const d of sem.sort((a, b) => a.grupo - b.grupo || a.dci.localeCompare(b.dci, "pt"))) console.log(`| ${d.id} | ${cel(d.dci)} | ${viasDe(d).vias.join(", ") || "**nenhuma**"} | ${cel(d.apres)} |`);
