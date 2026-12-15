#!/usr/bin/env node
/**
 * Métricas de conteúdo clínico — evita deriva entre UI, docs e dados.
 * Uso: node scripts/metricas.mjs
 * Não altera dados. Ligação a RCM estrangeiro (CIMA/EMA/DOI) não conta como RCM português.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const edicao = "edicao";
const files = readdirSync(edicao).filter((f) => /^g\d+\.json$/.test(f)).sort();
let total = 0, revisaoInterna = 0, semRcm = 0, rcmPt = 0, rcmEma = 0, rcmEs = 0, rcmOutra = 0;
const hosts = new Map();

for (const f of files) {
  const arr = JSON.parse(readFileSync(join(edicao, f), "utf8"));
  for (const x of arr) {
    total++;
    if (x.validada && x.revisor) revisaoInterna++;
    const r = typeof x.rcm === "string" ? x.rcm : "";
    if (!/^https:\/\//i.test(r)) {
      semRcm++;
      continue;
    }
    if (/infarmed\.pt|infomed/i.test(r)) rcmPt++;
    else if (/ema\.europa\.eu/i.test(r)) rcmEma++;
    else if (/cima\.aemps\.es|aemps\.es/i.test(r)) rcmEs++;
    else rcmOutra++;
    try {
      const h = new URL(r).host;
      hosts.set(h, (hosts.get(h) || 0) + 1);
    } catch { /* ignore */ }
  }
}

const out = {
  geradoEm: new Date().toISOString(),
  edicao: {
    total,
    revisaoInterna,
    semRevisaoInterna: total - revisaoInterna,
    rcm: { portuguesInfomed: rcmPt, ema: rcmEma, cimaEs: rcmEs, outra: rcmOutra, semLigacao: semRcm },
    hosts: Object.fromEntries([...hosts.entries()].sort((a, b) => b[1] - a[1])),
  },
  notas: [
    "«revisaoInterna» = campos validada+revisor; NÃO é validação contra o RCM português.",
    "Só portuguesInfomed conta como ligação ao RCM português.",
    "O total publicado na app pode incluir grupos suplementares além de edicao/ (ver tests/total-fichas.mjs).",
  ],
};

console.log(JSON.stringify(out, null, 2));
