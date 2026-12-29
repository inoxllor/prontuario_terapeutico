#!/usr/bin/env node
/**
 * Recalcula o número de fichas base (index.html + edicao/*.json + farmacos.json) e escreve-o em
 * tests/total-fichas.mjs. Para os bots que acrescentam fichas (associações, EMA); à mão, prefira
 * conferir o número esperado. Acrescenta também às fichas novas as etiquetas de classe de que o verificador precisa (D57).
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { extrairBase, extrairPT, validarConjunto } from "./lib/dados.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
execFileSync(process.execPath, [join(raiz, "scripts/seguranca/etiquetas_classe.mjs"), "--aplicar"], { stdio: "inherit" });
const html = readFileSync(join(raiz, "index.html"), "utf8");
const pacotes = [{ origem: "B", fichas: extrairBase(html) }];
for (const f of readdirSync(join(raiz, "edicao")).filter((n) => n.endsWith(".json")))
  pacotes.push({ origem: f, fichas: JSON.parse(readFileSync(join(raiz, "edicao", f), "utf8")) });
pacotes.push({ origem: "farmacos.json", fichas: JSON.parse(readFileSync(join(raiz, "farmacos.json"), "utf8")) });
const { total } = validarConjunto(pacotes, extrairPT(html));
const p = join(raiz, "tests", "total-fichas.mjs");
writeFileSync(p, readFileSync(p, "utf8").replace(/TOTAL_FICHAS = \d+/, `TOTAL_FICHAS = ${total}`));
console.log(`TOTAL_FICHAS = ${total}`);
