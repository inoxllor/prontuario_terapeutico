/** Favoritos e histórico de fichas abertas, guardados neste navegador (migração para IndexedDB na tarefa 1.7). */
const FAV = "prontuario-favoritos", HIST = "prontuario-historico", MAX_HIST = 30;

function ler(chave: string): string[] {
  try { const v: unknown = JSON.parse(localStorage.getItem(chave) || "[]"); return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []; } catch { return []; }
}
function gravar(chave: string, v: string[]): void { try { localStorage.setItem(chave, JSON.stringify(v)); } catch { /* indisponível */ } }

export const lerFavoritos = (): string[] => ler(FAV);
export function alternarFavorito(id: string): string[] {
  const f = ler(FAV);
  const novo = f.includes(id) ? f.filter((x) => x !== id) : [id, ...f];
  gravar(FAV, novo);
  return novo;
}
export const lerHistorico = (): string[] => ler(HIST);
export function registarHistorico(id: string): string[] {
  const novo = [id, ...ler(HIST).filter((x) => x !== id)].slice(0, MAX_HIST);
  gravar(HIST, novo);
  return novo;
}
export function limparHistorico(): string[] { gravar(HIST, []); return []; }
