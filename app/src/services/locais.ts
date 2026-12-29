/**
 * Fichas acrescentadas ou editadas pelo utilizador, guardadas neste navegador.
 * Mesma chave e mesmo formato da v1 ("prontuario-local"), para que as duas versões vejam as mesmas fichas.
 * A migração para IndexedDB é a tarefa 1.7.
 */
import type { FichaApp, FichaV1, InteracaoV1 } from "../types/medicamento";
import { normalizarFicha } from "./dados";
import { slug } from "../domain/texto";
import { eProvisoria } from "../domain/provisorias";
import { copiarFichas, registarAlteracao } from "./armazenamento";

const CHAVE = "prontuario-local";
export type Locais = Record<string, Record<string, unknown>>;

/** Campos do formulário (iguais aos da v1). */
export const CAMPOS = ["dci", "grupo", "cod", "sub", "marcas", "apres", "vias", "ind", "pos", "ir", "ih", "ped", "gr", "al", "ci", "prec", "ea", "tags", "fonte", "rcm", "notas", "intx"] as const;

export function lerLocais(): Locais {
  try { const o: unknown = JSON.parse(localStorage.getItem(CHAVE) || "{}"); return o && typeof o === "object" && !Array.isArray(o) ? (o as Locais) : {}; } catch { return {}; }
}
export function gravarLocais(l: Locais): void {
  localStorage.setItem(CHAVE, JSON.stringify(l));
  void copiarFichas(l);
}

/** Fichas guardadas que não são mostradas por terem só o texto provisório da lista de 14-12-2026. */
export const contarProvisorias = (l: Locais): number => Object.values(l).filter((d) => d && typeof d === "object" && !d.removido && eProvisoria(d)).length;

/** Funde a edição base com as fichas do utilizador (a versão do utilizador prevalece), como `all()` da v1. */
export function fundir(base: FichaV1[], locais: Locais): FichaApp[] {
  const m = new Map<string, FichaApp>(base.map((f) => [f.id, { ...f, origem: "base" }]));
  for (const [id, d] of Object.entries(locais)) {
    if (!d || typeof d !== "object") continue;
    if (d.removido) { m.delete(id); continue; }
    if (eProvisoria(d)) continue;
    const f = normalizarFicha({ ...d, id });
    if (f) m.set(id, { ...f, origem: m.has(id) ? "editado" : "novo" });
  }
  return [...m.values()];
}

const hoje = () => new Date().toISOString().slice(0, 10);

/** Converte o texto "alvo | efeito | gravidade" (uma por linha) em interações; gravidade em falta = 2. */
export function lerInteracoes(texto: string): InteracaoV1[] {
  return texto.split("\n").map((l) => l.split("|").map((s) => s.trim())).filter((p) => p[0] && p[1])
    .map((p) => [p[0]!, p[1]!, Math.min(3, Math.max(1, parseInt(p[2] ?? "") || 2)) as 1 | 2 | 3]);
}
export const escreverInteracoes = (int: InteracaoV1[]): string => int.map((i) => i.join(" | ")).join("\n");

export type Valores = Partial<Record<(typeof CAMPOS)[number], string>>;

/** Valida e grava uma ficha do formulário. Devolve o id ou uma mensagem de erro. */
export function guardarFicha(valores: Valores, intTexto: string, idEdicao: string | null, existentes: Set<string>): { id: string } | { erro: string } {
  const o: Record<string, unknown> = {};
  for (const k of CAMPOS) o[k] = (valores[k] ?? "").trim();
  if (!o.dci) return { erro: "Falta a DCI." };
  o.grupo = Number(o.grupo) || 1;
  if (o.rcm && !/^https:\/\//.test(String(o.rcm))) return { erro: "A ligação ao RCM tem de começar por https://" };
  o.int = lerInteracoes(intTexto);
  if (!(o.int as unknown[]).length && !o.intx) return { erro: "Falta preencher as Interações (texto livre ou estruturadas). Se não houver, escreva: Sem interações clinicamente relevantes descritas." };
  o.atualizado = hoje();
  const id = idEdicao || slug(String(o.dci)) || "f" + Date.now();
  if (!idEdicao && existentes.has(id)) return { erro: `Já existe uma ficha com o identificador «${id}». Abra-a e use Editar.` };
  const l = lerLocais();
  const antes = l[id] ?? null;
  l[id] = o;
  gravarLocais(l);
  void registarAlteracao({ id, acao: idEdicao ? "editada" : "criada", antes, depois: o });
  return { id };
}

/** Remove a versão do utilizador (repõe a base) ou a ficha nova. */
export function removerFicha(id: string, eraBase: boolean): void {
  const l = lerLocais();
  const antes = l[id] ?? null;
  delete l[id];
  gravarLocais(l);
  void registarAlteracao({ id, acao: eraBase ? "reposta" : "removida", antes, depois: null });
}

/** Fichas do utilizador, prontas para exportar (sem campos internos). */
export function paraExportar(fichas: FichaApp[]): FichaV1[] {
  return fichas.filter((f) => f.origem !== "base").map(({ origem: _o, ...r }) => r);
}

/** Importa uma lista JSON de fichas (dados externos: validados e normalizados). Devolve quantas foram importadas. */
export function importar(texto: string): number {
  const lista: unknown = JSON.parse(texto);
  if (!Array.isArray(lista)) throw new Error("esperava uma lista de fármacos");
  const l = lerLocais();
  let n = 0;
  for (const x of lista) {
    const f = normalizarFicha(x);
    if (!f || eProvisoria(f)) continue;
    const id = slug(f.id) || slug(f.dci);
    const { id: _id, ...resto } = f;
    const antes = l[id] ?? null;
    l[id] = { ...resto, atualizado: f.atualizado || hoje() };
    void registarAlteracao({ id, acao: "importada", antes, depois: l[id]! });
    n++;
  }
  gravarLocais(l);
  return n;
}
