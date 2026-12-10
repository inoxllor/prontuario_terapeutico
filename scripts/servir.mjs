#!/usr/bin/env node
/** Servidor estático mínimo para testes locais (equivalente ao GitHub Pages). Uso: node scripts/servir.mjs [porta] [pasta, por omissão a raiz] */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, normalize, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..", process.argv[3] ?? "");
const porta = +process.argv[2] || 4173;
const TIPOS = { ".html": "text/html; charset=utf-8", ".json": "application/json; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".css": "text/css; charset=utf-8" };

createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const f = normalize(join(raiz, p));
  if (!f.startsWith(raiz) || /[\\/]\.(git|github)[\\/]|node_modules/.test(f)) { res.writeHead(403).end(); return; }
  try {
    const corpo = await readFile(f);
    res.writeHead(200, { "content-type": TIPOS[extname(f)] || "application/octet-stream", "cache-control": "no-cache" }).end(corpo);
  } catch { res.writeHead(404).end("não encontrado"); }
}).listen(porta, () => console.log(`http://localhost:${porta}/`));
