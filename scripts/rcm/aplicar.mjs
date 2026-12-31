#!/usr/bin/env node
/**
 * Aplica às fichas as propostas que o RG marcou no issue «RCM alterados» (D60).
 *
 *   node scripts/rcm/aplicar.mjs --corpo corpo.md --propostas propostas/AAAA-MM-DD.json --revisor RG [--data AAAA-MM-DD] [--relatorio r.json]
 *
 * Só muda os campos propostos e acrescenta uma frase à `fonte`. Não toca em `validada` nem em `revisor`.
 * Recusa uma proposta se o campo tiver mudado depois de ela ser escrita. O texto novo do documento fica em
 * docs/revisoes/vigilancia/, para a conferência automática comparar a ficha com a versão certa.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";
import { editarFicha, idsMarcados, lerFichas } from "../revisao/lib.mjs";

const CAMPOS = new Set(["ind", "pos", "ir", "ih", "ped", "ci", "prec", "intx", "gr", "al"]);
const pt = (iso) => iso.split("-").reverse().join("-");

export function atualizar(f, p, dataIso, revisor) {
  const n = { ...f };
  for (const [c, x] of Object.entries(p.campos)) {
    if (!CAMPOS.has(c)) return { erro: `campo ${c} não permitido` };
    if (f[c] !== x.antes) return { erro: `o campo ${c} mudou depois da proposta` };
    n[c] = x.depois;
  }
  const quais = Object.keys(p.campos).join(", ");
  n.fonte = `${String(f.fonte ?? "").trim()} Atualizada (${quais}) segundo a versão do documento${p.versao ? ` de ${p.versao}` : ""} consultada em ${pt(p.consultado)}; alteração aceite pelo ${revisor} em ${pt(dataIso)}.`.trim();
  return { ficha: n };
}

export function aplicar(raiz, ids, propostas, dataIso, revisor) {
  const res = { aplicadas: [], recusadas: [] };
  const todas = lerFichas(raiz);
  const secoes = {};
  for (const id of ids) {
    const r = todas.find((x) => x.ficha.id === id), p = Object.hasOwn(propostas, id) ? propostas[id] : null;
    if (!r || !p) { res.recusadas.push({ id, motivo: r ? "sem proposta" : "id inexistente" }); continue; }
    const caminho = join(raiz, "edicao", r.ficheiro);
    const novo = atualizar(r.ficha, p, dataIso, revisor);
    const e = novo.erro ? novo : editarFicha(readFileSync(caminho, "utf8"), r.ficha, novo.ficha);
    if (e.erro) { res.recusadas.push({ id, motivo: e.erro }); continue; }
    writeFileSync(caminho, e.txt);
    secoes[id] = { origem: p.documento.split("/")[0], nome: p.nome, url: p.url, versao: p.versao, consultado: pt(p.consultado), secoes: p.secoes };
    res.aplicadas.push(id);
  }
  if (res.aplicadas.length) {
    const s = join(raiz, "docs", "revisoes", "vigilancia", "secoes-atualizadas.json.gz");
    const antes = existsSync(s) ? JSON.parse(gunzipSync(readFileSync(s)).toString("utf8")) : {};
    mkdirSync(dirname(s), { recursive: true });
    writeFileSync(s, gzipSync(JSON.stringify({ ...antes, ...secoes })));
  }
  return res;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
  const revisor = opt("--revisor");
  if (!revisor || !opt("--corpo") || !opt("--propostas")) { console.error("Faltam --corpo, --propostas ou --revisor."); process.exit(1); }
  const raiz = resolve(opt("--raiz") ?? join(dirname(fileURLToPath(import.meta.url)), "..", ".."));
  const r = aplicar(raiz, idsMarcados(readFileSync(opt("--corpo"), "utf8")), JSON.parse(readFileSync(opt("--propostas"), "utf8")),
    opt("--data") ?? new Date().toISOString().slice(0, 10), revisor);
  if (opt("--relatorio")) writeFileSync(opt("--relatorio"), JSON.stringify(r, null, 1) + "\n");
  console.log(`Aplicadas: ${r.aplicadas.length}. Recusadas: ${r.recusadas.length}.`);
  for (const x of r.recusadas) console.log(`  ${x.id}: ${x.motivo}`);
}
