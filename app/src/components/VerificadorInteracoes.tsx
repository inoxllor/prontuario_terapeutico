import { useMemo, useState, type FormEvent } from "react";
import type { FichaV1 } from "../types/medicamento";
import { verificarInteracoes } from "../domain/interacoes";
import { norm } from "../domain/texto";

const GRAV = { 3: "Evitar", 2: "Ajustar / vigiar", 1: "Menor" } as const;

export function VerificadorInteracoes({ fichas, ids, setIds }: { fichas: FichaV1[]; ids: string[]; setIds: (ids: string[]) => void }) {
  const [texto, setTexto] = useState("");
  const porId = useMemo(() => new Map(fichas.map((f) => [f.id, f])), [fichas]);
  const selecionadas = ids.map((i) => porId.get(i)).filter((f): f is FichaV1 => !!f);
  const alertas = useMemo(() => verificarInteracoes(selecionadas), [selecionadas]);

  const juntar = (e: FormEvent) => {
    e.preventDefault();
    const n = norm(texto).trim();
    if (!n) return;
    const f = fichas.find((d) => norm(d.dci) === n) ?? fichas.find((d) => norm(d.dci).startsWith(n));
    if (f && !ids.includes(f.id)) setIds([...ids, f.id]);
    setTexto("");
  };

  return (
    <section aria-labelledby="titulo-int">
      <h2 id="titulo-int" className="text-2xl font-semibold mb-3">Verificar interações</h2>
      <form onSubmit={juntar} className="flex gap-2 flex-wrap">
        <label className="sr-only" htmlFor="int-in">Fármaco</label>
        <input id="int-in" list="int-dl" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escreva um fármaco e prima Enter"
          className="flex-1 min-w-60 rounded-lg border border-line bg-bg px-3 py-2" />
        <datalist id="int-dl">{fichas.map((f) => <option key={f.id} value={f.dci} />)}</datalist>
        <button className="min-h-11 rounded-lg bg-acc text-onacc px-4 font-medium">Juntar</button>
      </form>
      <ul className="flex flex-wrap gap-2 mt-3" aria-label="Fármacos selecionados">
        {selecionadas.map((f) => (
          <li key={f.id}><button type="button" onClick={() => setIds(ids.filter((i) => i !== f.id))} className="min-h-11 rounded-full border border-line bg-soft px-3" aria-label={`Retirar ${f.dci}`}>{f.dci} ✕</button></li>
        ))}
      </ul>
      <div className="mt-4" data-testid="resultado-int" aria-live="polite">
        {selecionadas.length < 2 ? <p className="text-mut">Junte pelo menos dois fármacos.</p> : (
          <>
            {alertas.length === 0
              ? <p className="font-medium">Sem interações registadas entre estes fármacos.</p>
              : <ul className="divide-y divide-line">{alertas.map((a, n) => (
                  <li key={n} className="py-3 flex gap-3"><span className={`shrink-0 text-xs font-bold rounded px-2 py-1 h-fit ${a.interacao[2] === 3 ? "bg-acc text-onacc" : "bg-soft"}`}>{GRAV[a.interacao[2]]}</span>
                    <span><b>{a.a.dci} + {a.b.dci}</b><br />{a.interacao[1]}</span></li>
                ))}</ul>}
            <p className="text-sm text-mut mt-3">Só são detetadas as interações registadas nas fichas, que não estão validadas contra o RCM. Ausência de alerta não garante ausência de interação.</p>
          </>
        )}
      </div>
    </section>
  );
}
