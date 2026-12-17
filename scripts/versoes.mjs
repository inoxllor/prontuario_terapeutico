#!/usr/bin/env node
/**
 * Registo de versões por ficha (versoes.json).
 *   node scripts/versoes.mjs               → lista as fichas alteradas desde o último registo (não escreve)
 *   node scripts/versoes.mjs --atualizar   → sobe a versão das fichas alteradas/novas e regista data e autor
 * Autor: variável VERSOES_AUTOR, ou o nome do git (git config user.name).
 */
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { fichasPublicadas, hashFicha, lerRegisto } from "./lib/versoes.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const registo = lerRegisto(raiz);
const fichas = fichasPublicadas(raiz);
const alteradas = [...fichas].filter(([id, f]) => registo.fichas[id]?.hash !== hashFicha(f)).map(([id]) => id);
const removidas = Object.keys(registo.fichas).filter((id) => !fichas.has(id));
if (!process.argv.includes("--atualizar")) {
  console.log(`${alteradas.length} ficha(s) alteradas ou novas desde o último registo; ${removidas.length} removida(s).`);
  if (alteradas.length) console.log("  " + alteradas.slice(0, 30).join(", ") + (alteradas.length > 30 ? ", …" : ""));
  process.exit(0);
}
let autor = process.env.VERSOES_AUTOR?.trim();
if (!autor) { try { autor = execFileSync("git", ["config", "user.name"], { encoding: "utf8" }).trim(); } catch { autor = ""; } }
if (!autor) { console.error("Indique o autor: VERSOES_AUTOR=\"Nome\" node scripts/versoes.mjs --atualizar"); process.exit(1); }
const hoje = new Date().toISOString().slice(0, 10);
for (const id of alteradas) {
  const r = registo.fichas[id];
  registo.fichas[id] = { versao: (r?.versao ?? 0) + 1, em: hoje, autor, hash: hashFicha(fichas.get(id)) };
}
for (const id of removidas) delete registo.fichas[id];
registo.fichas = Object.fromEntries(Object.keys(registo.fichas).sort().map((k) => [k, registo.fichas[k]]));
registo.descricao = "Versão por ficha publicada (número, data AAAA-MM-DD, autor, hash do conteúdo). Gerado por scripts/versoes.mjs; não editar à mão.";
writeFileSync(join(raiz, "versoes.json"), JSON.stringify({ descricao: registo.descricao, fichas: registo.fichas }, null, 1) + "\n");
console.log(`Registadas ${alteradas.length} alteração(ões) por ${autor} em ${hoje}; ${removidas.length} removida(s).`);
