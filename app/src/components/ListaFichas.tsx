import type { Classificacao, FichaV1 } from "../types/medicamento";

export function ListaFichas({ fichas, classificacao, titulo }: { fichas: FichaV1[]; classificacao: Classificacao; titulo: string }) {
  return (
    <section aria-label={titulo}>
      <h2 className="text-2xl font-semibold mb-1">{titulo}</h2>
      <p className="text-sm text-mut mb-3">{fichas.length} fármaco(s)</p>
      {fichas.length === 0 && <p className="text-mut py-6">Nenhum fármaco encontrado.</p>}
      <ul className="divide-y divide-line">
        {fichas.map((d) => (
          <li key={d.id}>
            <a href={`#/ficha/${encodeURIComponent(d.id)}`} data-id={d.id} className="block py-3 px-2 -mx-2 rounded-lg hover:bg-soft no-underline text-ink">
              <b className="block text-base">{d.dci}</b>
              <span className="text-sm text-mut">
                {d.cod && <span className="font-bold text-acc mr-1">{d.cod}</span>}
                {(d.cod && classificacao.subs[d.cod]) || d.sub || classificacao.grupos[String(d.grupo)]}
                {d.marcas ? ` · ${d.marcas}` : ""}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
