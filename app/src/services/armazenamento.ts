/**
 * Armazenamento local em IndexedDB (base "prontuario").
 *  - preferencias: favoritos e histórico de fichas vistas (migrados do localStorage na primeira utilização);
 *  - alteracoes: registo de cada alteração feita pelo utilizador às fichas (data, ação, versão anterior e nova),
 *    para que as alterações sejam rastreáveis;
 *  - copia-fichas: cópia de segurança das fichas do utilizador.
 * Enquanto a v1 existir, as fichas do utilizador continuam a ter como fonte o localStorage "prontuario-local"
 * (partilhado com a v1); o IndexedDB guarda uma cópia. Sem IndexedDB (ex.: modo privado restrito) a aplicação
 * continua a funcionar com o localStorage.
 */
import { openDB, type DBSchema, type IDBPDatabase } from "idb";

export interface Alteracao {
  n?: number;
  id: string;
  data: string;
  acao: "criada" | "editada" | "removida" | "reposta" | "importada";
  antes: Record<string, unknown> | null;
  depois: Record<string, unknown> | null;
}

interface Esquema extends DBSchema {
  preferencias: { key: string; value: unknown };
  alteracoes: { key: number; value: Alteracao; indexes: { porFicha: string } };
  "copia-fichas": { key: string; value: Record<string, unknown> };
}

let ligacao: Promise<IDBPDatabase<Esquema> | null> | null = null;

export function abrir(): Promise<IDBPDatabase<Esquema> | null> {
  ligacao ??= (typeof indexedDB === "undefined" ? Promise.resolve(null) : openDB<Esquema>("prontuario", 1, {
    upgrade(db) {
      db.createObjectStore("preferencias");
      db.createObjectStore("alteracoes", { keyPath: "n", autoIncrement: true }).createIndex("porFicha", "id");
      db.createObjectStore("copia-fichas");
    },
  }).catch(() => null));
  return ligacao;
}

/** Lê uma preferência; na primeira vez migra o valor do localStorage (e apaga-o de lá). */
export async function lerPreferencia<T>(chave: string, chaveAntiga: string, valida: (v: unknown) => T): Promise<T> {
  const db = await abrir();
  let antigo: unknown = undefined;
  try { const s = localStorage.getItem(chaveAntiga); if (s !== null) antigo = JSON.parse(s); } catch { /* ignorar */ }
  if (!db) return valida(antigo);
  const atual = await db.get("preferencias", chave);
  if (atual === undefined && antigo !== undefined) {
    await db.put("preferencias", antigo, chave);
    try { localStorage.removeItem(chaveAntiga); } catch { /* ignorar */ }
    return valida(antigo);
  }
  return valida(atual);
}

export async function gravarPreferencia(chave: string, chaveAntiga: string, v: unknown): Promise<void> {
  const db = await abrir();
  if (db) await db.put("preferencias", v, chave);
  else try { localStorage.setItem(chaveAntiga, JSON.stringify(v)); } catch { /* indisponível */ }
}

export async function registarAlteracao(a: Omit<Alteracao, "n" | "data">): Promise<void> {
  const db = await abrir();
  if (db) await db.add("alteracoes", { ...a, data: new Date().toISOString() });
}

export async function alteracoesDe(id: string): Promise<Alteracao[]> {
  const db = await abrir();
  return db ? (await db.getAllFromIndex("alteracoes", "porFicha", id)).reverse() : [];
}

/** Atualiza a cópia de segurança das fichas do utilizador. */
export async function copiarFichas(locais: Record<string, Record<string, unknown>>): Promise<void> {
  const db = await abrir();
  if (!db) return;
  const tx = db.transaction("copia-fichas", "readwrite");
  await tx.store.clear();
  for (const [id, f] of Object.entries(locais)) await tx.store.put(f, id);
  await tx.done;
}
