/** Normaliza para comparação: minúsculas, sem acentos. Igual a `norm` da v1. */
export const norm = (s: unknown): string =>
  String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Identificador a partir de um nome. Igual a `slug` da v1. */
export const slug = (s: string): string =>
  norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

/** Lista de classes (tags) normalizadas de uma ficha. */
export const tagsOf = (d: { tags?: string }): string[] =>
  String(d.tags ?? "").split(",").map((t) => norm(t).trim()).filter(Boolean);

/** «1 fármaco», «12 fármacos». */
export const contarFarmacos = (n: number): string => `${n} ${n === 1 ? "fármaco" : "fármacos"}`;
