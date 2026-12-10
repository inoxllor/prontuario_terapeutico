import { useEffect, useState } from "react";

/** Rotas por hash (compatível com GitHub Pages, sem configuração de servidor). */
export type Rota = { pagina: "consultar" } | { pagina: "ficha"; id: string } | { pagina: "interacoes" };

export function lerRota(hash: string): Rota {
  const partes = hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  if (partes[0] === "ficha" && partes[1]) return { pagina: "ficha", id: partes[1] };
  if (partes[0] === "interacoes") return { pagina: "interacoes" };
  return { pagina: "consultar" };
}

export function useRota(): Rota {
  const [rota, setRota] = useState(() => lerRota(location.hash));
  useEffect(() => {
    const f = () => setRota(lerRota(location.hash));
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  return rota;
}
