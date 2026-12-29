// Junta todas as fichas publicadas num JSON, para os scripts em Python: node scripts/seguranca/exportar_fichas.mjs saida.json
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { extrairBase } from "../lib/dados.mjs";
const raiz = new URL("../../", import.meta.url);
const m = new Map();
for (const f of extrairBase(readFileSync(new URL("index.html", raiz), "utf8"))) m.set(f.id, f);
for (const n of readdirSync(new URL("edicao/", raiz)).filter((x) => x.endsWith(".json")).sort())
  for (const f of JSON.parse(readFileSync(new URL("edicao/" + n, raiz), "utf8"))) m.set(f.id, f);
writeFileSync(process.argv[2], JSON.stringify([...m.values()]));
console.log(m.size, "fichas");
