#!/usr/bin/env node
/**
 * Prepara os dados da v2 a partir da v1, sem a alterar:
 *  - fichas base (const B) e classificação PT (const PT) extraídas do index.html;
 *  - cópia de edicao/gNN.json e farmacos.json.
 * Saída: app/public/data/ (gerado; não vai para o git). Corre antes de `vite` e `vite build`.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { extrairPT, extrairBase } from "./lib/dados.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const saida = join(raiz, "app", "public", "data");
mkdirSync(saida, { recursive: true });
const html = readFileSync(join(raiz, "index.html"), "utf8");
const G = JSON.parse(html.match(/const G=(\{.*?\});/)[1].replace(/(\d+):/g, '"$1":'));
const rev = (html.match(/const BASE_REV="([^"]+)"/) || [])[1] || null;
writeFileSync(join(saida, "base.json"), JSON.stringify(extrairBase(html)));
writeFileSync(join(saida, "classificacao.json"), JSON.stringify({ grupos: G, ...extrairPT(html), revisaoBase: rev }));
const pacotes = readdirSync(join(raiz, "edicao")).filter((n) => /^g\d\d\.json$/.test(n)).sort();
mkdirSync(join(saida, "edicao"), { recursive: true });
for (const p of pacotes) copyFileSync(join(raiz, "edicao", p), join(saida, "edicao", p));
copyFileSync(join(raiz, "farmacos.json"), join(saida, "farmacos.json"));
// Códigos ATC (tarefa 2.3): ficheiro à parte, não altera as fichas.
copyFileSync(join(raiz, "atc.json"), join(saida, "atc.json"));
// Ícones da aplicação (os mesmos da v1), servidos pela v2 em icons/.
mkdirSync(join(raiz, "app", "public", "icons"), { recursive: true });
for (const f of readdirSync(join(raiz, "icons"))) copyFileSync(join(raiz, "icons", f), join(raiz, "app", "public", "icons", f));
writeFileSync(join(saida, "pacotes.json"), JSON.stringify(["base.json", ...pacotes.map((p) => "edicao/" + p), "farmacos.json"]));
console.log(`Dados da v2 preparados em app/public/data/ (${pacotes.length + 2} ficheiros de fichas).`);
