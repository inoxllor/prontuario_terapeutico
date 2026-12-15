import { validadaEm } from "../domain/esquema";
import type { Classificacao, FichaApp } from "../types/medicamento";

export interface PropsLista {
  fichas: FichaApp[];
  classificacao: Classificacao;
  codigo: (f: FichaApp) => string;
  agruparPorGrupo?: boolean;
}

/** Lista de fichas (cartões com ligação para a monografia). */
export function ListaFichas({ fichas, classificacao: c, codigo, agruparPorGrupo }: PropsLista) {
  let ultimo = -1;
  return (
    <ul className="divide-y divide-line" aria-label="Fármacos">
      {fichas.map((d) => {
        const cab = agruparPorGrupo && d.grupo !== ultimo;
        ultimo = d.grupo;
        const cod = codigo(d);
        return (
          <li key={d.id}>
            {cab && <p className="font-bold text-acc mt-6 mb-1">{d.grupo}. {c.grupos[String(d.grupo)]}</p>}
            <a href={`#/ficha/${encodeURIComponent(d.id)}`} data-id={d.id} className="block py-3 px-2 -mx-2 rounded-lg hover:bg-soft no-underline text-ink">
              <b className="text-base">{d.dci}</b>
              {d.origem !== "base" ? <span className="ml-2 sev s2">{d.origem === "novo" ? "novo" : "editado"}</span>
                : validadaEm(d) ? <span className="ml-2 sev ok" data-estado="revisao-interna" title="Revisão interna — não equivale a validação no RCM português">revisão interna</span>
                : <span className="ml-2 sev s1" data-estado="nao-validada" title="Sem revisão interna e não validada contra o RCM">sem revisão</span>}
              <span className="block text-sm text-mut">
                {cod && <span className="font-bold text-acc mr-1">{cod}</span>}
                {(cod && c.subs[cod]) || d.sub || c.grupos[String(d.grupo)]}
                {d.marcas ? ` · ${d.marcas}` : ""}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
