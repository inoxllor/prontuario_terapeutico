/**
 * Índices por segurança na gravidez, no aleitamento e em pediatria.
 * As categorias são DEDUZIDAS por palavras-chave do texto de cada ficha (portado da v1 sem alterações):
 * servem para orientar a pesquisa, não substituem a leitura do texto nem do RCM.
 */
import type { FichaV1 } from "../types/medicamento";
import { norm } from "./texto";

export type TipoIndice = "gravidez" | "aleitamento" | "pediatria";
export type Nivel = "s3" | "s2" | "s1" | "ok";
export interface Categoria { id: string; nome: string; nivel: Nivel }

export const CATEGORIAS: Record<TipoIndice, Categoria[]> = {
  gravidez: [
    { id: "ci", nome: "Contraindicado (total ou num trimestre)", nivel: "s3" }, { id: "ev", nome: "Evitar / não recomendado", nivel: "s2" },
    { id: "nec", nome: "Só se necessário", nivel: "s1" }, { id: "ok", nome: "Utilizável", nivel: "ok" }, { id: "out", nome: "Ler o texto", nivel: "s1" },
    { id: "na", nome: "Não aplicável", nivel: "s1" }, { id: "nd", nome: "Sem informação", nivel: "s1" },
  ],
  aleitamento: [
    { id: "ev", nome: "Evitar / suspender amamentação", nivel: "s3" }, { id: "prec", nome: "Precaução", nivel: "s2" }, { id: "ok", nome: "Compatível", nivel: "ok" },
    { id: "out", nome: "Ler o texto", nivel: "s1" }, { id: "na", nome: "Não aplicável", nivel: "s1" }, { id: "nd", nome: "Sem informação na ficha", nivel: "s1" },
  ],
  pediatria: [
    { id: "no", nome: "Não recomendado / não estabelecido", nivel: "s3" }, { id: "esp", nome: "Uso especializado ou restrito", nivel: "s2" },
    { id: "dose", nome: "Com posologia ou idade indicada", nivel: "ok" }, { id: "adu", nome: "Igual ao adulto", nivel: "ok" },
    { id: "out", nome: "Ler o texto", nivel: "s1" }, { id: "na", nome: "Não aplicável", nivel: "s1" }, { id: "nd", nome: "Sem informação", nivel: "s1" },
  ],
};

export const NOTAS: Record<TipoIndice, string> = {
  gravidez: "Categorias deduzidas automaticamente do campo «Gravidez» de cada ficha, para orientar a pesquisa. Leia sempre o texto e confirme no RCM em vigor (secção 4.6).",
  aleitamento: "O aleitamento vem do campo «Aleitamento» ou, se este estiver vazio, das frases do campo «Gravidez» que o mencionam. Nas fichas «Sem informação na ficha» o dado está em falta: abra a ficha e preencha-o a partir do RCM (secção 4.6). Categorias deduzidas automaticamente do texto; confirmar sempre no RCM.",
  pediatria: "Categorias deduzidas automaticamente do campo «Crianças» da posologia. Leia sempre o texto e confirme no RCM em vigor (secções 4.2 e 4.3).",
};

const ALR = /aleita|amament|leite|lacta/;

/** Separa o campo `gr` em frases sobre gravidez (g) e sobre aleitamento (a). */
export function separarGravidez(gr?: string): { g: string; a: string } {
  const frases = String(gr ?? "").split(/;\s*|\.\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/).map((x) => x.trim().replace(/\.$/, "")).filter(Boolean);
  const g: string[] = [], a: string[] = [];
  for (const c of frases) {
    const n = norm(c);
    if (!ALR.test(n)) { g.push(c); continue; }
    a.push(c);
    const i = n.search(ALR);
    const pre = c.slice(0, i).replace(/\b(e|no|na|ao|à|durante|com)\s*$/i, "").replace(/\b(e|no|na|ao|à|durante|com)\s*$/i, "").trim();
    if (pre.split(/\s+/).length > 1 && /gravidez|trimestre|evitar|compat|contraind|usar/i.test(pre)) g.push(pre);
  }
  return { g: g.join("; "), a: a.join("; ") };
}

export function aleitamentoDe(d: FichaV1): { texto: string; origem: string } {
  return d.al ? { texto: d.al, origem: "" } : { texto: separarGravidez(d.gr).a, origem: "do campo Gravidez" };
}

function catGr1(n: string): string {
  if (/evitar|nao recomendad|nao usar|teratogenic/.test(n)) return "ev";
  if (/so se|se necessari|se indicad|se indicac|se o beneficio|se beneficio|risco vital|apenas se|salvo|dados limitados|sem dados|nao houver alternativa|ponderar|se risco|se defice|ocasionalmente/.test(n)) return "nec";
  if (/utilizavel|pode ser (usad|mantid)|compativel|escolha|mais segur|recomendad|indicad|eleicao|preferencia|1\.(a|º|ª) linha|primeira linha|preferid|favorav|sem sinal|usad[oa] (na|no|em|como)|opcao possivel/.test(n)) return "ok";
  return "out";
}
export function categoriaGravidez(t: string): string {
  const n = norm(t);
  if (!n.trim()) return "nd";
  if (/nao aplicavel/.test(n)) return "na";
  if (/contraindicad/.test(n)) return "ci";
  const f = catGr1(n.split(/;|\.\s/)[0] ?? "");
  return f === "out" ? catGr1(n) : f;
}
export function categoriaAleitamento(t: string): string {
  const n = norm(t);
  if (!n.trim()) return "nd";
  if (/nao aplicavel/.test(n)) return "na";
  if (/nao amamentar|suspender|evitar|contraindicad|nao recomendad/.test(n)) return "ev";
  if (/passa para o leite|inibe a lactacao|reduz|precauc|vigiar|dados limitados|so se|se necessari/.test(n)) return "prec";
  if (/compativel|utilizavel|pode ser usad|segur/.test(n)) return "ok";
  return "out";
}
export function categoriaPediatria(t: string): string {
  const n = norm(t).trim();
  if (!n) return "nd";
  if (/^nao aplicavel/.test(n)) return "na";
  const dose = /\d\s*(mg|µg|ug|g|ui|ml|mmol|%|gotas?)\b|mg\/kg|inalac|comp\b/.test(n);
  if (/^(nao recomendad|contraindicad|nao usar|evitar|nao estabelecid|sem dados|nao autorizad)/.test(n) && !dose) return "no";
  if (/uso especializad|individualizad|apenas em indicac|indicacoes restritas|uso hospitalar/.test(n)) return "esp";
  if (/igual ao adulto|como no adulto|mesma dose/.test(n) && !/\d/.test(n)) return "adu";
  if (/\d/.test(n)) return "dose";
  return "out";
}

export interface LinhaIndice<T extends FichaV1 = FichaV1> { ficha: T; texto: string; origem: string; categoria: string }

export function linhasIndice<T extends FichaV1>(tipo: TipoIndice, fichas: T[]): LinhaIndice<T>[] {
  return fichas.map((d) => {
    let texto = "", origem = "";
    if (tipo === "gravidez") texto = separarGravidez(d.gr).g || (d.al ? d.gr ?? "" : "");
    else if (tipo === "aleitamento") { const a = aleitamentoDe(d); texto = a.texto; origem = texto ? a.origem : ""; }
    else texto = d.ped ?? "";
    const categoria = tipo === "gravidez" ? categoriaGravidez(texto) : tipo === "aleitamento" ? categoriaAleitamento(texto) : categoriaPediatria(texto);
    return { ficha: d, texto, origem, categoria };
  });
}
