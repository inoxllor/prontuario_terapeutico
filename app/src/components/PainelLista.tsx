import { useEffect, useRef, useState } from "react";

const PC = "(min-width: 1024px)";
/** Só monta o painel no PC: no telemóvel nem entra no DOM (evita centenas de ligações escondidas). */
function usePC(): boolean {
  const [pc, setPc] = useState(() => typeof matchMedia === "function" && matchMedia(PC).matches);
  useEffect(() => {
    const mq = matchMedia(PC); const f = () => setPc(mq.matches);
    mq.addEventListener("change", f); return () => mq.removeEventListener("change", f);
  }, []);
  return pc;
}
import { validadaEm } from "../domain/esquema";
import { viasDe } from "../domain/vias";
import { contarFarmacos } from "../domain/texto";
import type { Classificacao, FichaApp } from "../types/medicamento";

interface Props {
  atual: FichaApp;
  todas: FichaApp[];
  resultados: FichaApp[];
  consulta: string;
  via: string;
  classificacao: Classificacao;
  codigo: (f: FichaApp) => string;
}

const MAXIMO = 300;

/**
 * Proposta B (escolhida pelo RG em 17-12-2026): no PC, a lista fica à esquerda da ficha para consultar
 * vários fármacos seguidos. Mostra os resultados da pesquisa ou, sem pesquisa, o grupo da ficha aberta.
 * No telemóvel não aparece (a ficha continua em ecrã inteiro).
 */
export function PainelLista({ atual, todas, resultados, consulta, via, classificacao: c, codigo }: Props) {
  const q = consulta.trim();
  let lista: FichaApp[];
  let titulo: string;
  if (q) {
    lista = resultados;
    titulo = `Resultados para «${q}»`;
  } else {
    lista = todas.filter((f) => f.grupo === atual.grupo);
    titulo = `${atual.grupo}. ${c.grupos[String(atual.grupo)] ?? ""}`;
  }
  if (via) lista = lista.filter((d) => (viasDe(d).vias as string[]).includes(via));
  const ativo = useRef<HTMLAnchorElement>(null);
  const pc = usePC();
  // Desloca só a lista: scrollIntoView também descia a página e escondia o cabeçalho ao abrir uma ficha.
  useEffect(() => {
    const a = ativo.current; const ul = a?.closest("ul");
    if (!a || !ul) return;
    const item = a.getBoundingClientRect(); const caixa = ul.getBoundingClientRect();
    // Com o cabeçalho à vista, o fundo do painel pode ficar abaixo do ecrã.
    const fundo = Math.min(caixa.bottom, innerHeight);
    if (item.top < caixa.top || item.bottom > fundo) ul.scrollTop += item.top - caixa.top - (fundo - caixa.top - item.height) / 2;
  }, [atual.id, pc]);
  if (!pc) return null;
  return (
    <aside aria-label="Lista de fármacos" className="hidden lg:flex flex-col sticky top-4 self-start max-h-[calc(100vh-2rem)] pt-card overflow-hidden" data-testid="painel-lista">
      <div className="px-4 py-3 border-b border-line">
        <p className="text-xs font-bold uppercase tracking-wide text-mut">{titulo}</p>
        <p className="text-sm text-mut">{contarFarmacos(lista.length)}{via ? ` · via ${via}` : ""} · <a href={q ? "#/grupo" : `#/grupo/${atual.grupo}`} className="text-acc underline">lista completa</a></p>
      </div>
      <ul className="overflow-y-auto divide-y divide-line">
        {lista.slice(0, MAXIMO).map((d) => {
          const eAtual = d.id === atual.id;
          const k = codigo(d);
          return (
            <li key={d.id}>
              <a ref={eAtual ? ativo : undefined} href={`#/ficha/${encodeURIComponent(d.id)}`} aria-current={eAtual ? "page" : undefined}
                className={`block px-4 py-2.5 no-underline text-ink ${eAtual ? "bg-soft shadow-[inset_3px_0_var(--acc)]" : "hover:bg-soft"}`}>
                <b className="text-[15px]">{d.dci}</b>
                {d.origem === "base" && !validadaEm(d) && <span className="ml-2 sev s1">sem revisão</span>}
                <span className="block text-[13px] text-mut truncate">{k && <span className="font-semibold mr-1">{k}</span>}{d.marcas}</span>
              </a>
            </li>
          );
        })}
        {lista.length > MAXIMO && <li className="px-4 py-2 text-sm text-mut">Mostrados {MAXIMO} de {lista.length}. Refine a pesquisa.</li>}
      </ul>
    </aside>
  );
}
