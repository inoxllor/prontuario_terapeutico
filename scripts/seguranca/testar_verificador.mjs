// Passa os pares graves (pares_graves.py) pelo verificador da v2 e diz quantos escapam e porquê.
//   node scripts/seguranca/testar_verificador.mjs fichas.json pares.json saida.json
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "vite";
const [, , fF, fP, fS] = process.argv;
const s = await createServer({ configFile: false, root: new URL("../../", import.meta.url).pathname, server: { middlewareMode: true }, appType: "custom", logLevel: "error", optimizeDeps: { noDiscovery: true } });
const { alertasInteracao, duplicacoes, mencoesPorPar, paresPorVerificar } = await s.ssrLoadModule("/app/src/domain/verificador.ts");
const { normalizarFicha } = await s.ssrLoadModule("/app/src/services/dados.ts");
const atc = JSON.parse(readFileSync(new URL("../../atc.json", import.meta.url), "utf8"));
const F = new Map(JSON.parse(readFileSync(fF, "utf8")).map((x) => { const f = normalizarFicha(x); return [f.id, f]; }));
const conta = {}, out = [];
for (const p of JSON.parse(readFileSync(fP, "utf8"))) {
  const a = F.get(p.a), b = F.get(p.b);
  const al = alertasInteracao([a, b]);
  const g = al.map((x) => x.gravidade);
  const m = mencoesPorPar([a, b], al);
  const r = g.includes("grave") ? "grave" : m.some((x) => x.campo === "ci") ? "cita a contraindicação" : g.length ? "alerta abaixo de grave" : m.length ? "cita a ficha" : paresPorVerificar([a, b], al).length ? "não verificado (avisa)" : "SEM AVISO";
  const listas = [a, b].filter((f) => f.int?.length).length;
  const o = { ...p, resultado: r, listas, mencoes: m.map((x) => `${x.de.id} ${x.campo}: ${x.frase}`), dup: duplicacoes([a, b], atc).length > 0, alertas: al.map((x) => `${x.gravidade}: ${x.consequencia.valor}`) };
  out.push(o);
  for (const k of ["todos", p.origem, ...(p.onc && p.origem !== "onc" ? ["onc"] : [])]) { (conta[k] ??= {})[r] = (conta[k][r] ?? 0) + 1; }
}
writeFileSync(fS, JSON.stringify(out, null, 1));
console.log(JSON.stringify(conta, null, 1));
await s.close();
