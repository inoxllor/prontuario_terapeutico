import { useEffect, useState } from "react";

/** Rotas por hash (compatível com GitHub Pages, sem configuração de servidor). */
export type Rota =
  | { pagina: "consultar"; grupo: number; subgrupo: string; inicio: boolean }
  | { pagina: "ficha"; id: string }
  | { pagina: "indices"; tipo: "grupo" | "gravidez" | "aleitamento" | "pediatria" }
  | { pagina: "interacoes" }
  | { pagina: "novo"; dci: string; grupo: number; cod: string }
  | { pagina: "editar"; id: string }
  | { pagina: "dados" }
  | { pagina: "favoritos" }
  | { pagina: "calculadoras"; id: string }
  | { pagina: "comparar"; ids: string };

const TIPOS = ["grupo", "gravidez", "aleitamento", "pediatria"] as const;

export function lerRota(hash: string): Rota {
  const [caminho = "", consulta = ""] = hash.replace(/^#\/?/, "").split("?");
  const p = caminho.split("/").map((x) => decodeURIComponent(x));
  const q = new URLSearchParams(consulta);
  switch (p[0]) {
    case "ficha": if (p[1]) return { pagina: "ficha", id: p[1] }; break;
    case "grupo": return { pagina: "consultar", grupo: Number(p[1]) || 0, subgrupo: p[2] ?? "", inicio: false };
    case "indices": return { pagina: "indices", tipo: (TIPOS as readonly string[]).includes(p[1] ?? "") ? (p[1] as (typeof TIPOS)[number]) : "grupo" };
    case "interacoes": return { pagina: "interacoes" };
    case "novo": return { pagina: "novo", dci: q.get("dci") ?? "", grupo: Number(q.get("grupo")) || 0, cod: q.get("cod") ?? "" };
    case "editar": if (p[1]) return { pagina: "editar", id: p[1] }; break;
    case "dados": return { pagina: "dados" };
    case "favoritos": return { pagina: "favoritos" };
    case "calculadoras": return { pagina: "calculadoras", id: p[1] ?? "" };
    case "comparar": return { pagina: "comparar", ids: q.get("ids") ?? "" };
  }
  // Página inicial (opção B, D35): só o endereço vazio ou "#/"; a lista completa está em "#/grupo".
  return { pagina: "consultar", grupo: 0, subgrupo: "", inicio: true };
}

export function useRota(): Rota {
  const [rota, setRota] = useState(() => lerRota(location.hash));
  useEffect(() => {
    // Ao voltar de uma ficha, a lista fica onde estava; nas outras mudanças de página começa-se pelo topo.
    const posicoes = new Map<string, number>();
    let atual = location.hash;
    const guardar = () => { posicoes.set(atual, window.scrollY); };
    const f = () => {
      const deFicha = lerRota(atual).pagina === "ficha";
      atual = location.hash;
      const nova = lerRota(atual);
      const y = deFicha && nova.pagina === "consultar" ? posicoes.get(atual) ?? 0 : 0;
      setRota(nova);
      window.scrollTo({ top: 0 });
      if (y) requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo({ top: y })));
    };
    addEventListener("hashchange", f);
    addEventListener("scroll", guardar, { passive: true });
    return () => { removeEventListener("hashchange", f); removeEventListener("scroll", guardar); };
  }, []);
  return rota;
}
