import { useEffect, useState } from "react";

/** Temas da v1 (mesma chave de armazenamento: a escolha passa de uma versão para a outra). */
export const TEMAS = {
  claros: [["light", "Claro"], ["papel", "Papel"], ["menta", "Menta"], ["ceu", "Céu"], ["contraste-claro", "Alto contraste claro"]],
  escuros: [["dark", "Escuro"], ["grafite", "Grafite"], ["meia-noite", "Meia-noite (preto)"], ["oceano", "Oceano"], ["ambar", "Âmbar (noturno)"], ["contraste-escuro", "Alto contraste escuro"]],
} as const;
const ESCUROS = new Set<string>(TEMAS.escuros.map(([v]) => v));
const VALIDOS = new Set<string>(["auto", ...TEMAS.claros.map(([v]) => v), ...ESCUROS]);
export const CHAVE_TEMA = "prontuario-tema";

export function aplicarTema(t: string): void {
  const r = document.documentElement;
  const efetivo = t === "auto" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : t;
  r.dataset.tema = efetivo;
  r.dataset.esquema = ESCUROS.has(efetivo) ? "dark" : "light";
}

export function useTema(): [string, (t: string) => void] {
  const [tema, setTema] = useState<string>(() => {
    try { const t = localStorage.getItem(CHAVE_TEMA) ?? "auto"; return VALIDOS.has(t) ? t : "auto"; } catch { return "auto"; }
  });
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const f = () => aplicarTema(tema);
    f();
    try { localStorage.setItem(CHAVE_TEMA, tema); } catch { /* armazenamento indisponível */ }
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [tema]);
  return [tema, (t) => setTema(VALIDOS.has(t) ? t : "auto")];
}
