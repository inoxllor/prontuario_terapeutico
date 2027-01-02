#!/usr/bin/env node
/**
 * Prepara os dados da v2 a partir da v1, sem a alterar:
 *  - fichas base (const B) e classificação PT (const PT) extraídas do index.html;
 *  - edicao/gNN.json e farmacos.json convertidos para o esquema v2 (app/src/domain/esquema.ts, paraV2),
 *    com a versão de cada ficha (número, data, autor) lida de versoes.json.
 * Os ficheiros de origem continuam no formato v1 (a v1 em /v1/ e os scripts de dados leem-nos assim);
 * só a cópia publicada para a v2 fica no formato v2. Nenhum texto clínico é alterado (teste de ida e volta).
 * Saída: app/public/data/ (gerado; não vai para o git). Corre antes de `vite` e `vite build`.
 * Requer Node ≥ 22.18 (lê o módulo TypeScript do esquema sem compilar).
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { extrairPT } from "./lib/dados.mjs";
import { estadoDci } from "./lib/cobertura.mjs";
import { pacotesPublicados, fichasPublicadas, lerRegisto, versaoDe } from "./lib/versoes.mjs";
import { idsOcultos, semOcultas } from "./lib/ocultas.mjs";
import { paraV2 } from "../app/src/domain/esquema.ts";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const saida = join(raiz, "app", "public", "data");
mkdirSync(saida, { recursive: true });
const html = readFileSync(join(raiz, "index.html"), "utf8");
const G = JSON.parse(html.match(/const G=(\{.*?\});/)[1].replace(/(\d+):/g, '"$1":'));
const rev = (html.match(/const BASE_REV="([^"]+)"/) || [])[1] || null;
writeFileSync(join(saida, "classificacao.json"), JSON.stringify({ grupos: G, ...extrairPT(html), revisaoBase: rev, estadoDci: estadoDci(raiz) }));
// Fichas no esquema v2, pelos mesmos nomes de ficheiro (a última ocorrência de um id prevalece, como na v1).
const registo = lerRegisto(raiz);
const ocultas = idsOcultos(raiz);
const pacotes = pacotesPublicados(raiz).map((p) => ({ ...p, fichas: semOcultas(p.fichas, ocultas) }));
const publicadas = fichasPublicadas(raiz, pacotes);
let pendentes = 0;
mkdirSync(join(saida, "edicao"), { recursive: true });
for (const p of pacotes) {
  const v2 = (Array.isArray(p.fichas) ? p.fichas : [])
    .filter((f) => f && typeof f.id === "string" && f.id && typeof f.dci === "string" && f.dci.trim())
    .map((f) => {
      // a versão só vai na ocorrência que fica publicada (a que prevalece por id)
      const versao = publicadas.get(f.id) === f ? versaoDe(registo, f.id, f) : null;
      if (versao?.pendente) pendentes++;
      return paraV2(f, null, versao);
    });
  writeFileSync(join(saida, p.nome), JSON.stringify(v2));
}
// Índice de pesquisa: o que a lista e a pesquisa usam, para a primeira visita não esperar por todas as fichas (D53).
const CAMPOS_INDICE = ["id", "dci", "grupo", "cod", "sub", "marcas", "vias", "ind", "tags", "validada", "revisor"];
writeFileSync(join(saida, "indice.json"), JSON.stringify([...publicadas.values()].map((f) => Object.fromEntries(CAMPOS_INDICE.filter((k) => f[k]).map((k) => [k, f[k]])))));
// Códigos ATC (tarefa 2.3): ficheiro à parte, não altera as fichas.
copyFileSync(join(raiz, "atc.json"), join(saida, "atc.json"));
// Ícones da aplicação (os mesmos da v1), servidos pela v2 em icons/.
mkdirSync(join(raiz, "app", "public", "icons"), { recursive: true });
for (const f of readdirSync(join(raiz, "icons"))) copyFileSync(join(raiz, "icons", f), join(raiz, "app", "public", "icons", f));
writeFileSync(join(saida, "pacotes.json"), JSON.stringify(pacotes.map((p) => p.nome)));
console.log(`Dados da v2 preparados em app/public/data/ (${pacotes.length} ficheiros de fichas, esquema v2).`);
if (ocultas.size) console.log(`${ocultas.size} ficha(s) por publicar até serem corrigidas (docs/cobertura/ocultas.json).`);
if (pendentes) console.warn(`Aviso: ${pendentes} ficha(s) com alterações por registar em versoes.json (node scripts/versoes.mjs --atualizar).`);
