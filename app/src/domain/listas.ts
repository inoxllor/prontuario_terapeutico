/**
 * Divide texto clínico em itens só para apresentação (proposta B das secções, escolhida pelo RG em 17-12-2026).
 * Nenhuma palavra é acrescentada, removida ou reescrita: corta-se em quebras de linha, em «;» fora de parênteses
 * ou, sem «;», entre frases. Juntar os itens com os separadores originais devolve o texto.
 */

/** Divide em «;» que não estejam dentro de parênteses. */
function porPontoVirgula(t: string): string[] {
  const out: string[] = [];
  let nivel = 0, ini = 0;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (ch === "(" || ch === "[") nivel++;
    else if ((ch === ")" || ch === "]") && nivel > 0) nivel--;
    else if (ch === ";" && nivel === 0) { out.push(t.slice(ini, i)); ini = i + 1; }
  }
  out.push(t.slice(ini));
  return out.map((s) => s.trim()).filter(Boolean);
}

/**
 * Divide entre frases: «. » seguido de maiúscula, fora de parênteses, e quando a palavra antes do ponto
 * tem mais de 2 letras (não parte «ex. », «H. pylori», «p. ex.», «máx. 4 g»).
 */
function porFrases(t: string): string[] {
  const out: string[] = [];
  let nivel = 0, ini = 0;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (ch === "(") nivel++;
    else if (ch === ")" && nivel > 0) nivel--;
    else if (ch === "." && nivel === 0 && /\s/.test(t[i + 1] ?? "") ) {
      const resto = t.slice(i + 1).trimStart();
      const palavra = /([\p{L}\p{N}]+)$/u.exec(t.slice(ini, i))?.[1] ?? "";
      if (/^[\p{Lu}]/u.test(resto) && palavra.length > 2 && !/^(ex|máx|mín|aprox|etc)$/i.test(palavra)) {
        out.push(t.slice(ini, i + 1)); ini = i + 1;
      }
    }
  }
  out.push(t.slice(ini));
  return out.map((s) => s.trim()).filter(Boolean);
}

/** Itens a mostrar em lista; devolve um só item quando o texto não se divide. */
export function itensTexto(texto: string | undefined): string[] {
  const linhas = String(texto ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
  return linhas.flatMap((l) => (porPontoVirgula(l).length > 1 ? porPontoVirgula(l) : porFrases(l)));
}
