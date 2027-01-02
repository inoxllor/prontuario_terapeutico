// Número de fichas base (index.html + edicao/*.json). Atualizar aqui quando se acrescentam fichas novas.
export const TOTAL_FICHAS = 1951;
/** Fichas que o site mostra: as de docs/cobertura/ocultas.json não são publicadas. */
import { idsOcultos } from "../scripts/lib/ocultas.mjs";
export const TOTAL_PUBLICADAS = TOTAL_FICHAS - idsOcultos(process.cwd()).size;
