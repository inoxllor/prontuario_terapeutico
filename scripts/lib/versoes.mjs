/**
 * Registo de versões por ficha (critério 3.0 «alterações clínicas rastreáveis», 17-12-2026).
 * versoes.json (na raiz) guarda, para cada ficha publicada: número da versão, data, autor e o hash do conteúdo.
 * Quando o conteúdo de uma ficha muda, `node scripts/versoes.mjs --atualizar` sobe o número e regista data e autor.
 */
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { extrairBase } from "./dados.mjs";

/** Ficheiros de fichas pela ordem de publicação (a última ocorrência de um id prevalece), como na app. */
export function pacotesPublicados(raiz) {
  const edicao = readdirSync(join(raiz, "edicao")).filter((n) => /^g\d\d\.json$/.test(n)).sort();
  return [
    { nome: "base.json", fichas: extrairBase(readFileSync(join(raiz, "index.html"), "utf8")) },
    ...edicao.map((n) => ({ nome: "edicao/" + n, fichas: JSON.parse(readFileSync(join(raiz, "edicao", n), "utf8")) })),
    { nome: "farmacos.json", fichas: JSON.parse(readFileSync(join(raiz, "farmacos.json"), "utf8")) },
  ];
}

/** Fichas publicadas por id (só as que têm id e DCI). */
export function fichasPublicadas(raiz, pacotes = pacotesPublicados(raiz)) {
  const porId = new Map();
  for (const p of pacotes) for (const f of Array.isArray(p.fichas) ? p.fichas : [])
    if (f && typeof f.id === "string" && f.id && typeof f.dci === "string") porId.set(f.id, f);
  return porId;
}

const ordenar = (v) => (Array.isArray(v) ? v.map(ordenar) : v && typeof v === "object"
  ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, ordenar(v[k])])) : v);

/** Hash estável do conteúdo da ficha (independente da ordem das chaves). */
export const hashFicha = (f) => createHash("sha256").update(JSON.stringify(ordenar(f))).digest("hex").slice(0, 16);

export function lerRegisto(raiz) {
  const f = join(raiz, "versoes.json");
  return existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : { fichas: {} };
}

/** Versão a publicar para uma ficha: a registada, ou a seguinte marcada «pendente» se o conteúdo mudou. */
export function versaoDe(registo, id, ficha) {
  const r = registo.fichas[id];
  const h = hashFicha(ficha);
  if (r && r.hash === h) return { numero: r.versao, em: r.em, autor: r.autor, pendente: false };
  return { numero: (r?.versao ?? 0) + 1, em: null, autor: null, pendente: true };
}
