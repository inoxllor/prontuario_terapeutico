#!/usr/bin/env node
/**
 * Aplica actualizações de marcas a partir do mapa Infomed (15/12/2026).
 * Uso: node scripts/aplicar-marcas-infomed.mjs
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const mapa = JSON.parse(readFileSync(join(raiz, "scripts/marcas-infomed-2026-12-15.json"), "utf8"));
let n = 0;
for (const f of readdirSync(join(raiz, "edicao")).filter((x) => /^g\d+\.json$/.test(x))) {
  const path = join(raiz, "edicao", f);
  const data = JSON.parse(readFileSync(path, "utf8"));
  let dirty = false;
  for (const x of data) {
    if (mapa[x.id] && x.marcas !== mapa[x.id]) {
      x.marcas = mapa[x.id];
      dirty = true;
      n++;
      console.log(`${f}: ${x.id}`);
    }
  }
  if (dirty) writeFileSync(path, JSON.stringify(data, null, 2) + "\n");
}
console.log(`Actualizadas ${n} fichas.`);
