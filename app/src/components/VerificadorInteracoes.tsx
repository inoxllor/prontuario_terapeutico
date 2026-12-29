import { useMemo, useState, type FormEvent } from "react";
import { NAO_DISPONIVEL, type DadosAtc, type FichaV1 } from "../types/medicamento";
import { alertasInteracao, duplicacoes, paresPorVerificar, textoInteracoes, textoMotivo, type AlertaInteracaoV2 } from "../domain/verificador";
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

/** Uma ficha sem lista de interações não permite concluir nada: diz-se isso e mostra-se o texto das fichas, sem alterações. */
function NaoVerificado({ pares }: { pares: [FichaV1, FichaV1][] }) {
  const fichas = [...new Set(pares.flat())];
  return (
    <div className="mt-2" data-testid="nao-verificado">
      <div role="note" className="rounded-lg bg-aviso text-aviso-ink px-3 py-2">
        <p className="font-semibold">Não foi possível verificar: {pares.map(([a, b]) => `${a.dci} + ${b.dci}`).join("; ")}</p>
        <p className="text-sm">Falta a lista de interações em pelo menos uma das fichas. Ler o texto de cada ficha e confirmar no RCM.</p>
      </div>
      {fichas.map((f) => (
        <section key={f.id} className="mt-3 text-sm" aria-label={`Texto da ficha de ${f.dci}`}>
          <h4 className="font-semibold text-base"><a href={`#/ficha/${encodeURIComponent(f.id)}`} className="text-acc underline">{f.dci}</a></h4>
          <p className="font-semibold mt-1">Interações</p>
          <p className="whitespace-pre-line">{textoInteracoes(f) || <span className="text-mut">{NAO_DISPONIVEL}</span>}</p>
          <p className="font-semibold mt-1">Contraindicações</p>
          <p className="whitespace-pre-line">{f.ci?.trim() || <span className="text-mut">{NAO_DISPONIVEL}</span>}</p>
        </section>
      ))}
    </div>
  );
}

export function VerificadorInteracoes({ fichas, ids, setIds, atc }: { fichas: FichaV1[]; ids: string[]; setIds: (ids: string[]) => void; atc?: DadosAtc | null }) {
  const [texto, setTexto] = useState("");
  const porId = useMemo(() => new Map(fichas.map((f) => [f.id, f])), [fichas]);
  const selecionadas = ids.map((i) => porId.get(i)).filter((f): f is FichaV1 => !!f);
  const alertas = useMemo(() => alertasInteracao(selecionadas), [selecionadas]);
  const dup = useMemo(() => duplicacoes(selecionadas, atc), [selecionadas, atc]);

  const porVerificar = useMemo(() => paresPorVerificar(selecionadas, alertas), [selecionadas, alertas]);

  const juntar = (e: FormEvent) => {
    e.preventDefault();
    const n = norm(texto).trim();
    if (!n) return;
    const f = fichas.find((d) => norm(d.dci) === n) ?? fichas.find((d) => norm(d.dci).startsWith(n));
    if (f && !ids.includes(f.id)) setIds([...ids, f.id]);
    setTexto("");
  };

  return (
    <section aria-labelledby="titulo-int" className="space-y-4">
      <div className="pt-page-heading"><div><p className="pt-eyebrow">Segurança terapêutica</p><h2 id="titulo-int" className="text-2xl font-semibold">Verificar interações</h2></div></div>
      <form onSubmit={juntar} className="pt-card p-4 flex gap-2 flex-wrap items-end">
        <label className="sr-only" htmlFor="int-in">Fármaco</label>
        <input id="int-in" list="int-dl" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Nome do fármaco"
          className="flex-1 min-w-60 rounded-lg border border-line bg-bg px-3 py-2" />
        <datalist id="int-dl">{fichas.map((f) => <option key={f.id} value={f.dci} />)}</datalist>
        <button className="min-h-11 rounded-lg bg-acc text-onacc px-4 font-medium">Juntar</button>
      </form>
      <ul className="flex flex-wrap gap-2 mt-3 empty:hidden" aria-label="Fármacos selecionados">
        {selecionadas.map((f) => (
          <li key={f.id}><button type="button" onClick={() => setIds(ids.filter((i) => i !== f.id))} className="min-h-11 rounded-full border border-line bg-soft px-3" aria-label={`Retirar ${f.dci}`}>{f.dci} ✕</button></li>
        ))}
      </ul>
      <div className="pt-card p-4 mt-4" data-testid="resultado-int" aria-live="polite">
        {selecionadas.length < 2 ? <p className="text-mut">Junte pelo menos dois fármacos.</p> : (
          <>
            <h3 className="pt-section-heading font-semibold">Interações registadas</h3>
            {alertas.length === 0
              ? porVerificar.length === 0 && <p className="font-medium">Sem interações registadas entre estes fármacos.</p>
              : <ul className="divide-y divide-line">{alertas.map((a, n) => <Alerta key={n} a={a} />)}</ul>}
            {porVerificar.length > 0 && <NaoVerificado pares={porVerificar} />}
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
