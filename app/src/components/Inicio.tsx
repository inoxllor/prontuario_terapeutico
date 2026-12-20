import type { ReactNode } from "react";
import type { FichaApp } from "../types/medicamento";

interface Props {
  pesquisa: ReactNode;
  aviso: ReactNode;
  /** Resultados da pesquisa; quando há texto no campo substituem os recentes, sem mudar de página (o campo mantém o foco). */
  resultados: ReactNode | null;
  favoritos: string[];
  historico: string[];
  porId: Map<string, FichaApp>;
  totalGrupos: number;
}

const ficha = (id: string) => `#/ficha/${encodeURIComponent(id)}`;
const chip = "inline-flex items-center min-h-11 rounded-xl border border-line bg-bg px-4 text-[15px] no-underline text-ink hover:bg-soft";

/** Página inicial limpa (opção B, 20-12-2026): pesquisa ao centro, vistos recentemente e favoritos. */
export function Inicio({ pesquisa, aviso, resultados, favoritos, historico, porId, totalGrupos }: Props) {
  const hist = historico.map((i) => porId.get(i)).filter((f): f is FichaApp => !!f).slice(0, 8);
  const fav = favoritos.map((i) => porId.get(i)).filter((f): f is FichaApp => !!f).slice(0, 8);
  return (
    <div data-testid="inicio">
      <section aria-labelledby="titulo-inicio" className={`max-w-[680px] mx-auto text-center ${resultados ? "pt-2" : "pt-6 md:pt-[8vh]"}`}>
        <h2 id="titulo-inicio" className="text-2xl md:text-3xl font-bold tracking-tight">Que medicamento procura?</h2>
        <p className="text-mut mt-1 mb-5 text-[15px]">DCI, marca, grupo, código ATC ou indicação</p>
        {pesquisa}
        {aviso}
      </section>
      {resultados ? <div className="mt-8">{resultados}</div> : (
        <div className="max-w-[680px] mx-auto">
          {hist.length > 0 && (
            <section aria-labelledby="t-inicio-hist" className="mt-8" data-testid="inicio-recentes">
              <h3 id="t-inicio-hist" className="pt-eyebrow mb-3">Vistos recentemente</h3>
              <ul className="flex flex-wrap gap-2">{hist.map((f) => <li key={f.id}><a href={ficha(f.id)} className={chip}>{f.dci}</a></li>)}</ul>
            </section>
          )}
          {fav.length > 0 && (
            <section aria-labelledby="t-inicio-fav" className="mt-7" data-testid="inicio-favoritos">
              <h3 id="t-inicio-fav" className="pt-eyebrow mb-3">Favoritos</h3>
              <ul className="flex flex-wrap gap-2">{fav.map((f) => <li key={f.id}><a href={ficha(f.id)} className={chip}><span aria-hidden="true" className="mr-1.5">★</span>{f.dci}</a></li>)}</ul>
            </section>
          )}
          <p className="mt-8"><a href="#/grupo" className="inline-flex items-center min-h-11 text-acc underline">Navegar pelos {totalGrupos} grupos farmacoterapêuticos <span aria-hidden="true">&nbsp;→</span></a></p>
        </div>
      )}
    </div>
  );
}
