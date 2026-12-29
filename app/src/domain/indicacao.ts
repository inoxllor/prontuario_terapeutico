/**
 * Pesquisa por indicação (D50): palavras inteiras do campo «Indicações», e não pedaços de palavras
 * («asma» não é «plasma»). Só ordena e filtra fichas: não interpreta nem altera o texto clínico.
 * A v1 tem a mesma lógica (index.html, `indDoc`/`indHit`/`procura`); a paridade é testada.
 */
import { norm } from "./texto";

interface Segmento { palavras: string[]; pos: number; texto: string }
export interface DocIndicacao { segmentos: Segmento[]; revista: boolean }
/** `ordem`: menor primeiro (frase seguida; início do texto; ficha com revisão interna; posição). */
export interface AcertoIndicacao { ordem: [number, number, number, number]; trecho: string }

const VAZIAS = new Set("a ao as o os e em de da do das dos com por para no na nos nas".split(" "));
/** Frases que dizem que o fármaco não serve ou que a indicação não consta do RCM: nunca contam como indicação. */
const NEGADA = /\bnao (?:se )?(?:usar|deve|recomendad|constam?\b|substitui|iniciar|(?:esta )?indicad[oa]s? (?:em|para|no|na|nos|nas)\b)|contraindicad|ineficaz/;

/** Junta singular e plural e as duas grafias («infeção», «infecções»; «epilético», «epiléptico»). */
export const raizPalavra = (p: string): string => {
  const s = p.replace(/[cp](?=[ct])/g, "").replace(/oes$/, "ao").replace(/ais$/, "al");
  return s.length > 3 ? s.replace(/s$/, "") : s;
};
export const palavrasDe = (s: string): string[] =>
  norm(s).split(/[^a-z0-9]+/).filter((p) => p && !VAZIAS.has(p)).map(raizPalavra);

export function docIndicacao(f: { ind?: string; validada?: string }): DocIndicacao {
  const partes: { texto: string; pos: number }[] = [];
  let pos = 0;
  for (const t of String(f.ind ?? "").split(/[.;\n]/)) { partes.push({ texto: t, pos }); pos += t.length + 1; }
  const negada = (i: number) => NEGADA.test(norm(partes[i]?.texto));
  const segmentos = partes
    // «hipercaliemia (nebulizado; não consta do RCM)»: a negação no segmento seguinte também conta
    .filter((_, i) => !negada(i) && !/^\s*nao constam?\b/.test(norm(partes[i + 1]?.texto)))
    .map((p) => ({ ...p, palavras: palavrasDe(p.texto) }));
  return { segmentos, revista: !!f.validada };
}

/** Procura todas as palavras no mesmo segmento. Com `prefixo`, a última pode estar incompleta (enquanto se escreve). */
export function acertoIndicacao(d: DocIndicacao, q: string[], prefixo = false): AcertoIndicacao | null {
  if (!q.length) return null;
  const igual = (p: string | undefined, i: number) => p !== undefined && (p === q[i] || (prefixo && i === q.length - 1 && p.startsWith(q[i]!)));
  let melhor: AcertoIndicacao | null = null;
  for (const s of d.segmentos) {
    if (!q.every((_, i) => s.palavras.some((p) => igual(p, i)))) continue;
    const seguida = s.palavras.some((_, k) => q.every((_, i) => igual(s.palavras[k + i], i)));
    // posição da 1.ª palavra procurada, no texto da ficha
    const n = norm(s.texto).split(/([^a-z0-9]+)/);
    let pos = s.pos;
    for (const x of n) { if (igual(raizPalavra(x), 0)) break; pos += x.length; }
    const a: AcertoIndicacao = { ordem: [seguida ? 0 : 1, pos < 60 ? 0 : pos < 200 ? 1 : 2, d.revista ? 0 : 1, pos], trecho: s.texto.trim() };
    if (!melhor || compararAcertos(a, melhor) < 0) melhor = a;
  }
  return melhor;
}

export const compararAcertos = (a: AcertoIndicacao, b: AcertoIndicacao): number => {
  for (let i = 0; i < 4; i++) { const d = a.ordem[i]! - b.ordem[i]!; if (d) return d; }
  return 0;
};

/** Todas as palavras da consulta começam alguma palavra do texto (exclui «asma» em «plasma»). */
export const inicioDePalavra = (texto: string, palavras: string[]): boolean =>
  palavras.every((p) => { for (let i = texto.indexOf(p); i >= 0; i = texto.indexOf(p, i + 1)) if (i === 0 || !/[a-z0-9]/.test(texto.charAt(i - 1))) return true; return false; });
