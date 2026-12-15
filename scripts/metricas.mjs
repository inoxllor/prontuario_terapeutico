#!/usr/bin/env node
/**
 * Métricas de conteúdo clínico — evita deriva entre UI, docs e dados.
 * Uso: node scripts/metricas.mjs
 * Não altera dados. A classificação de jurisdição é partilhada com a aplicação.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { classificarHostRcm, hostnameHttps } from "../app/src/domain/rcm-host.mjs";

const edicao = "edicao";
const files = readdirSync(edicao).filter((f) => /^g\d+\.json$/.test(f)).sort();
let total = 0, revisaoInterna = 0, semRcm = 0, rcmPt = 0, rcmEma = 0, rcmEs = 0, rcmOutra = 0;
const hosts = new Map();

for (const f of files) {
  const arr = JSON.parse(readFileSync(join(edicao, f), "utf8"));
  for (const x of arr) {
    total++;
    if (x.validada && x.revisor) revisaoInterna++;
    const host = hostnameHttps(typeof x.rcm === "string" ? x.rcm : "");
    const jurisdicao = classificarHostRcm(host);
    if (jurisdicao === "ausente") semRcm++;
    else if (jurisdicao === "PT") rcmPt++;
    else if (jurisdicao === "EMA") rcmEma++;
    else if (jurisdicao === "ES") rcmEs++;
    else rcmOutra++;
    if (host) hosts.set(host, (hosts.get(host) || 0) + 1);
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
    "Só hosts HTTPS do domínio infarmed.pt contam como ligação ao RCM português.",
    "A classificação de hosts é partilhada com app/src/domain/rcm.ts.",
    "O total publicado na app pode incluir grupos suplementares além de edicao/ (ver tests/total-fichas.mjs).",
  ],
};

console.log(JSON.stringify(out, null, 2));
