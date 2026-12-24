import type { Classificacao, FichaApp } from "../types/medicamento";
import { ListaFichas } from "./ListaFichas";

interface Props { favoritos: string[]; historico: string[]; porId: Map<string, FichaApp>; classificacao: Classificacao; codigo: (f: FichaApp) => string; limpar: () => void }

export function Favoritos({ favoritos, historico, porId, classificacao, codigo, limpar }: Props) {
  const fav = favoritos.map((i) => porId.get(i)).filter((f): f is FichaApp => !!f);
  const hist = historico.map((i) => porId.get(i)).filter((f): f is FichaApp => !!f);
  return (
    <div className="grid md:grid-cols-2 gap-5 md:gap-6">
      <section aria-labelledby="t-fav" data-testid="favoritos" className="pt-card p-4 md:p-5 min-w-0">
        <div className="flex items-center min-h-11 mb-2"><h2 id="t-fav" className="text-2xl font-semibold tracking-tight">Favoritos <small className="text-mut text-base">{fav.length}</small></h2></div>
        {fav.length ? <ListaFichas fichas={fav} classificacao={classificacao} codigo={codigo} /> : <p className="text-mut">Ainda sem favoritos. Abra uma ficha e toque em ☆ Favorito.</p>}
      </section>
      <section aria-labelledby="t-hist" data-testid="historico" className="pt-card p-4 md:p-5 min-w-0">
        <div className="flex items-center justify-between gap-3 min-h-11 mb-2"><h2 id="t-hist" className="text-2xl font-semibold tracking-tight">Vistos recentemente</h2>
          {hist.length > 0 && <button type="button" onClick={limpar} className="min-h-11 rounded-lg border border-line px-3 text-sm">Limpar</button>}</div>
        {hist.length ? <ListaFichas fichas={hist} classificacao={classificacao} codigo={codigo} /> : <p className="text-mut">Sem fichas abertas recentemente.</p>}
        <p className="text-xs text-mut mt-3">Favoritos e histórico ficam apenas neste navegador.</p>
      </section>
    </div>
  );
}
