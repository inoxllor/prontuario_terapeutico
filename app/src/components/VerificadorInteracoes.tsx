import { useMemo, useState, type FormEvent } from "react";
import { NAO_DISPONIVEL, type DadosAtc, type FichaV1 } from "../types/medicamento";
import { alertasInteracao, duplicacoes, textoMotivo, type AlertaInteracaoV2 } from "../domain/verificador";
import type { Campo, GravidadeV2 } from "../domain/esquema";
import { norm } from "../domain/texto";

/** Gravidade 3/2/1 → grave/moderada/ligeira (mapeamento validado pelo RG, D15). */
const GRAV: Record<GravidadeV2, string> = { grave: "Grave", moderada: "Moderada", ligeira: "Ligeira", "nao-determinada": "Não determinada" };
const valor = (c: Campo) => c.valor ?? <span className="text-mut">{NAO_DISPONIVEL}</span>;

function Alerta({ a }: { a: AlertaInteracaoV2 }) {
  return (
    <li className="py-3 flex gap-3" data-gravidade={a.gravidade}>
      <span className={`shrink-0 text-xs font-bold rounded px-2 py-1 h-fit ${a.gravidade === "grave" ? "bg-acc text-onacc" : "bg-soft"}`}>{GRAV[a.gravidade]}</span>
      <div className="min-w-0">
        <b>{a.a.dci} + {a.b.dci}</b>
        <dl className="text-sm grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 mt-1">
          <dt className="text-mut">Consequência</dt><dd>{valor(a.consequencia)}</dd>
          <dt className="text-mut">Mecanismo</dt><dd>{valor(a.mecanismo)}</dd>
          <dt className="text-mut">Recomendação</dt><dd>{valor(a.recomendacao)}</dd>
          <dt className="text-mut">Fonte</dt><dd>{a.fonte.url ? <a href={a.fonte.url} target="_blank" rel="noopener noreferrer" className="underline">{a.fonte.titulo} ↗</a> : a.fonte.titulo}{a.data ? `, atualizada em ${a.data.split("-").reverse().join("-")}` : ""}</dd>
        </dl>
      </div>
    </li>
  );
}

export function VerificadorInteracoes({ fichas, ids, setIds, atc }: { fichas: FichaV1[]; ids: string[]; setIds: (ids: string[]) => void; atc?: DadosAtc | null }) {
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState("");
  const porId = useMemo(() => new Map(fichas.map((f) => [f.id, f])), [fichas]);
  const selecionadas = ids.map((i) => porId.get(i)).filter((f): f is FichaV1 => !!f);
  const alertas = useMemo(() => alertasInteracao(selecionadas), [selecionadas]);
  const dup = useMemo(() => duplicacoes(selecionadas, atc), [selecionadas, atc]);

  const juntar = (e: FormEvent) => {
    e.preventDefault();
    const n = norm(texto).trim();
    if (!n) { setEstado("Escreva o nome de um fármaco."); return; }
    const f = fichas.find((d) => norm(d.dci) === n) ?? fichas.find((d) => norm(d.dci).startsWith(n));
    if (!f) { setEstado(`Não foi encontrado um fármaco correspondente a «${texto.trim()}». Verifique a escrita ou escolha uma DCI da lista.`); return; }
    if (ids.includes(f.id)) { setEstado(`${f.dci} já está na lista.`); setTexto(""); return; }
    setIds([...ids, f.id]);
    setEstado(`${f.dci} adicionado. ${ids.length + 1} fármaco(s) selecionado(s).`);
    setTexto("");
  };

  return (
    <section aria-labelledby="titulo-int" className="space-y-4">
      <div className="pt-page-heading"><div><p className="pt-eyebrow">Segurança terapêutica</p><h2 id="titulo-int" className="text-2xl font-semibold">Verificar interações</h2></div></div>
      <form onSubmit={juntar} className="pt-card p-4 flex gap-2 flex-wrap items-end">
        <label className="sr-only" htmlFor="int-in">Fármaco</label>
        <input id="int-in" list="int-dl" required aria-required="true" aria-describedby="int-ajuda" autoComplete="off" value={texto} onChange={(e) => { setTexto(e.target.value); setEstado(""); }} placeholder="Escreva um fármaco e prima Enter"
          className="flex-1 min-w-60 rounded-lg border border-line bg-bg px-3 py-2" />
        <datalist id="int-dl">{fichas.map((f) => <option key={f.id} value={f.dci} />)}</datalist>
        <small id="int-ajuda" className="basis-full text-sm text-mut">Campo obrigatório. Pode escrever a DCI e premir Enter ou selecionar uma sugestão.</small>
        <button className="min-h-11 rounded-lg bg-acc text-onacc px-4 font-medium">Juntar</button>
      </form>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{estado}</p>
      <ul className="flex flex-wrap gap-2 mt-3" aria-label="Fármacos selecionados">
        {selecionadas.map((f) => (
          <li key={f.id}><button type="button" onClick={() => setIds(ids.filter((i) => i !== f.id))} className="min-h-11 rounded-full border border-line bg-soft px-3" aria-label={`Retirar ${f.dci}`}>{f.dci} ✕</button></li>
        ))}
      </ul>
      <p className="text-sm text-mut" role="status" aria-live="polite" aria-atomic="true">
        {selecionadas.length < 2 ? `${selecionadas.length} fármaco(s) selecionado(s). São necessários pelo menos dois para comparar interações.`
          : `${selecionadas.length} fármacos selecionados; ${alertas.length} interação(ões) registada(s) e ${dup.length} possível(is) duplicação(ões).`}
      </p>
      <div className="pt-card p-4 mt-4" data-testid="resultado-int">
        {selecionadas.length < 2 ? <p className="text-mut">Junte pelo menos dois fármacos.</p> : (
          <>
            <h3 className="pt-section-heading font-semibold">Interações registadas</h3>
            {alertas.length === 0
              ? <><p className="font-medium">Sem interações registadas entre estes fármacos.</p><p className="text-sm mt-1">Isto significa apenas que não há registos na base consultada; não demonstra ausência de risco clínico.</p></>
              : <ul className="divide-y divide-line">{alertas.map((a, n) => <Alerta key={n} a={a} />)}</ul>}
            <h3 className="pt-section-heading font-semibold mt-4">Possível duplicação terapêutica</h3>
            <div data-testid="duplicacoes">
              {dup.length === 0
                ? <p className="text-sm">Sem duplicações pelas regras usadas (mesma substância, mesmo subgrupo químico ATC ou mesma classe).</p>
                : <ul className="divide-y divide-line">{dup.map((d) => (
                    <li key={d.a.id + d.b.id} className="py-2"><b>{d.a.dci} + {d.b.dci}</b>: {d.motivos.map(textoMotivo).join("; ")}. Confirmar se a associação é intencional.</li>
                  ))}</ul>}
            </div>
            <p className="text-sm text-mut mt-3">Só são detetadas as interações registadas nas fichas, que não estão validadas contra o RCM. Ausência de alerta não garante ausência de interação. Códigos ATC da OMS, não validados.</p>
          </>
        )}
      </div>
    </section>
  );
}
