/** Fichas por publicar até o texto ser corrigido (docs/cobertura/ocultas.json). Não altera as fichas nem as versões. */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function idsOcultos(raiz) {
  const f = join(raiz, "docs", "cobertura", "ocultas.json");
  return new Set(existsSync(f) ? JSON.parse(readFileSync(f, "utf8")).fichas.map((x) => x.id) : []);
}

/** Lista sem as fichas ocultas; o que não é uma lista fica como está. */
export const semOcultas = (fichas, ocultas) => (Array.isArray(fichas) ? fichas.filter((f) => !ocultas.has(f?.id)) : fichas);
