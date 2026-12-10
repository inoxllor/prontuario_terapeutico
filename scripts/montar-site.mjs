#!/usr/bin/env node
/** Monta em _site/ o que é publicado no GitHub Pages: a v1 na raiz e a v2 compilada em /v2/. Só ficheiros públicos. */
import { cpSync, rmSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(raiz, "_site");
if (!existsSync(join(raiz, "v2", "index.html"))) { console.error("Falta a v2 compilada: correr npm run build primeiro."); process.exit(1); }
rmSync(site, { recursive: true, force: true });
mkdirSync(site);
for (const f of ["index.html", "sw.js", "manifest.webmanifest", "farmacos.json", ".nojekyll", "icons", "edicao", "v2"])
  cpSync(join(raiz, f), join(site, f), { recursive: true });
console.log("Site montado em _site/");
