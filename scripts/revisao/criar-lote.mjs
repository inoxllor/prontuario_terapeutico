#!/usr/bin/env node
/**
 * Gera o corpo do issue de um lote de revisão clínica (D34).
 *
 *   node scripts/revisao/criar-lote.mjs --ids a,b,c [--titulo "…"] > corpo.md
 *   node scripts/revisao/criar-lote.mjs --grupo 1 [--limite 25] > corpo.md
 *   node scripts/revisao/criar-lote.mjs --resumo        # quantas fichas podem ser revistas, por grupo
 *
 * Só entram fichas não validadas, com fonte e com texto em todos os campos clínicos.
 * Prioridade dentro do grupo: RCM PT > EMA > HMPC > CIMA, depois subgrupo.
 */
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { lerFichas, revisavel, motivoNaoRevisavel, corpoLote } from "./lib.mjs";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const todas = lerFichas(raiz);

if (args.includes("--resumo")) {
  const g = {};
  for (const { ficha: f } of todas) {
    if (f.validada) continue;
    const k = String(f.grupo); g[k] ??= { revisaveis: 0, porEscrever: 0 };
    revisavel(f) ? g[k].revisaveis++ : g[k].porEscrever++;
  }
  console.log(JSON.stringify(g, null, 1));
  process.exit(0);
}

const peso = (f) => { const s = String(f.fonte ?? ""); return /RCM português de|Infomed, MED ID/i.test(s) ? 0 : /EMA|EPAR/.test(s) ? 1 : /HMPC/.test(s) ? 2 : 3; };
let escolha;
if (opt("--ids")) {
  const ids = opt("--ids").split(/[\s,]+/).filter(Boolean);
  escolha = ids.map((id) => {
    const r = todas.find((x) => x.ficha.id === id);
    if (!r) { console.error(`id inexistente: ${id}`); process.exit(1); }
    const m = motivoNaoRevisavel(r.ficha);
    if (m) { console.error(`${id}: ${m}`); process.exit(1); }
    return r;
  });
} else if (opt("--grupo")) {
  const g = Number(opt("--grupo")); const lim = Number(opt("--limite") ?? 25);
  escolha = todas.filter((x) => x.ficha.grupo === g && revisavel(x.ficha))
    .sort((a, b) => peso(a.ficha) - peso(b.ficha) || String(a.ficha.cod).localeCompare(String(b.ficha.cod), "pt", { numeric: true }))
    .slice(0, lim);
} else { console.error("Usar --ids, --grupo ou --resumo."); process.exit(1); }
if (!escolha.length) { console.error("Nenhuma ficha pronta para revisão."); process.exit(1); }

const titulo = opt("--titulo") ?? `Revisão clínica: ${escolha.length} fichas${opt("--grupo") ? ` do grupo ${opt("--grupo")}` : ""}`;
process.stdout.write(corpoLote(escolha, titulo));
