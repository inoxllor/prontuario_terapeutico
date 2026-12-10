/** Favoritos e histórico de fichas abertas, guardados em IndexedDB neste navegador. */
import { gravarPreferencia, lerPreferencia } from "./armazenamento";

const MAX_HIST = 30;
const lista = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

export const lerFavoritos = () => lerPreferencia("favoritos", "prontuario-favoritos", lista);
export const lerHistorico = () => lerPreferencia("historico", "prontuario-historico", lista);

export function alternarFavorito(atuais: string[], id: string): string[] {
  const novo = atuais.includes(id) ? atuais.filter((x) => x !== id) : [id, ...atuais];
  void gravarPreferencia("favoritos", "prontuario-favoritos", novo);
  return novo;
}
export function registarHistorico(atuais: string[], id: string): string[] {
  const novo = [id, ...atuais.filter((x) => x !== id)].slice(0, MAX_HIST);
  void gravarPreferencia("historico", "prontuario-historico", novo);
  return novo;
}
export function limparHistorico(): string[] {
  void gravarPreferencia("historico", "prontuario-historico", []);
  return [];
}
