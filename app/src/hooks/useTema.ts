import { useEffect, useState } from "react";

export type Tema = "auto" | "claro" | "escuro";
const CHAVE = "prontuario-v2-tema";

export function useTema(): [Tema, (t: Tema) => void] {
  const [tema, setTema] = useState<Tema>(() => {
    try { const t = localStorage.getItem(CHAVE); return t === "claro" || t === "escuro" ? t : "auto"; } catch { return "auto"; }
  });
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const aplicar = () => { document.documentElement.dataset.tema = tema === "auto" ? (mq.matches ? "escuro" : "claro") : tema; };
    aplicar();
    try { localStorage.setItem(CHAVE, tema); } catch { /* armazenamento indisponível */ }
    mq.addEventListener("change", aplicar);
    return () => mq.removeEventListener("change", aplicar);
  }, [tema]);
  return [tema, setTema];
}
