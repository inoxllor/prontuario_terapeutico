#!/usr/bin/env node
/**
 * Monta em _site/ o que é publicado no GitHub Pages (desde a tarefa 1.8):
 *   /       → v2 compilada (app/ → v2/)
 *   /v1/    → versão anterior (index.html, sw.js, manifest, ícones e fichas da raiz do repositório)
 *   /v2/    → redireciona para / (mantém ligações e favoritos antigos, incluindo o #…)
 * Os ficheiros das fichas (edicao/, farmacos.json) continuam na raiz do repositório e são a fonte das duas versões.
 */
import { cpSync, rmSync, mkdirSync, existsSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(raiz, "_site");
if (!existsSync(join(raiz, "v2", "index.html"))) { console.error("Falta a v2 compilada: correr npm run build primeiro."); process.exit(1); }
rmSync(site, { recursive: true, force: true });
cpSync(join(raiz, "v2"), site, { recursive: true, filter: (f) => !f.endsWith(".map") });
mkdirSync(join(site, "v1"));
for (const f of ["index.html", "sw.js", "manifest.webmanifest", "farmacos.json", "icons", "edicao"])
  cpSync(join(raiz, f), join(site, "v1", f), { recursive: true });
cpSync(join(raiz, ".nojekyll"), join(site, ".nojekyll"));
mkdirSync(join(site, "v2"));
writeFileSync(join(site, "v2", "index.html"), `<!DOCTYPE html>
<html lang="pt-PT"><head><meta charset="utf-8"><title>Prontuário Clínico</title>
<meta name="robots" content="noindex">
<script>location.replace("../" + location.hash);</script>
<meta http-equiv="refresh" content="0; url=../">
</head><body><p>A versão 2.0 passou para o <a href="../">endereço principal</a>.</p></body></html>
`);
console.log("Site montado em _site/ (v2 na raiz, v1 em /v1/).");
