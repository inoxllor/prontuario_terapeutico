import { useMemo, useState, type FormEvent } from "react";
import { NAO_DISPONIVEL, type Classificacao, type DadosAtc, type FichaApp } from "../types/medicamento";
import { MAX_COMPARAR, lerSelecao, linhasComparacao } from "../domain/comparador";
import { alertasInteracao, paresPorVerificar, duplicacoes, textoMotivo } from "../domain/verificador";
import { norm } from "../domain/texto";

interface Props { fichas: FichaApp[]; ids: string; classificacao: Classificacao; codigo: (f: FichaApp) => string; atc: DadosAtc | null }

const ir = (ids: string[]) => { location.hash = ids.length ? `#/comparar?ids=${ids.map(encodeURIComponent).join(",")}` : "#/comparar"; };
const GRAV = { grave: "Grave", moderada: "Moderada", ligeira: "Ligeira", "nao-determinada": "Não determinada" } as const;

/** Tarefa 4.3: 2–3 fichas lado a lado. A seleção fica no endereço, para se poder partilhar ou guardar. */
export function Comparador({ fichas, ids, classificacao: c, codigo, atc }: Props) {
  const porId = useMemo(() => new Map(fichas.map((f) => [f.id, f])), [fichas]);
  const sel = lerSelecao(ids, (i) => porId.has(i)).map((i) => porId.get(i)!);
  const [texto, setTexto] = useState("");
  const [so, setSo] = useState(false);
  const linhas = linhasComparacao(sel);
  const alertas = sel.length > 1 ? alertasInteracao(sel) : [];
  const porVerificar = paresPorVerificar(sel, alertas);
  const dup = sel.length > 1 ? duplicacoes(sel, atc) : [];

  const juntar = (e: FormEvent) => {
    e.preventDefault();
    // Lê o valor do próprio campo: com Enter logo a seguir a escrever, o estado pode ainda não ter sido atualizado.
    const campo = (e.currentTarget as HTMLFormElement).elements.namedItem("cmp-in") as HTMLInputElement | null;
    const n = norm(campo?.value ?? texto).trim();
    if (!n) return;
    const f = fichas.find((d) => norm(d.dci) === n) ?? fichas.find((d) => norm(d.dci).startsWith(n));
    // O hash é atualizado sincronamente, antes do próximo render do React. Ler a seleção
    // diretamente do endereço evita perder um item quando se submetem várias adições seguidas.
    const query = location.hash.includes("?") ? location.hash.slice(location.hash.indexOf("?") + 1) : "";
    const idsAtuais = new URLSearchParams(query).get("ids") ?? ids;
    const selecionados = lerSelecao(idsAtuais, (id) => porId.has(id));
    if (f && !selecionados.includes(f.id)) ir([...selecionados, f.id]);
    setTexto("");
  };
  const atcDe = (f: FichaApp) => (f.origem === "novo" ? [] : atc?.fichas[f.id]?.codigos ?? []);
  const celula = (v: string | null) => v ? <span className="whitespace-pre-line">{v}</span> : <span className="text-mut italic" data-vazio="true">{NAO_DISPONIVEL}</span>;

  return (
    <section aria-labelledby="t-comparar" className="min-w-0">
      <div className="pt-page-heading"><div><p className="pt-eyebrow">Análise lado a lado</p><h2 id="t-comparar" className="text-2xl font-semibold">Comparar medicamentos</h2></div></div>
      <form onSubmit={juntar} className="pt-card p-4 flex gap-2 flex-wrap">
        <label className="sr-only" htmlFor="cmp-in">Fármaco a comparar</label>
        <input id="cmp-in" list="cmp-dl" value={texto} onChange={(e) => setTexto(e.target.value)} disabled={sel.length >= MAX_COMPARAR}
          placeholder={sel.length >= MAX_COMPARAR ? `Máximo de ${MAX_COMPARAR} fármacos` : "Nome do fármaco"}
          className="flex-1 min-w-60 rounded-lg border border-line bg-bg px-3 py-2" />
        <datalist id="cmp-dl">{fichas.map((f) => <option key={f.id} value={f.dci} />)}</datalist>
        <button className="min-h-11 rounded-lg bg-acc text-onacc px-4 font-medium disabled:opacity-60" disabled={sel.length >= MAX_COMPARAR}>Juntar</button>
      </form>
      <ul className="flex flex-wrap gap-2 mt-3 empty:hidden" aria-label="Fármacos a comparar">
        {sel.map((f) => (
          <li key={f.id}><button type="button" onClick={() => ir(sel.filter((s) => s.id !== f.id).map((s) => s.id))} className="min-h-11 rounded-full border border-line bg-soft px-3" aria-label={`Retirar ${f.dci}`}>{f.dci} ✕</button></li>
        ))}
      </ul>

      {sel.length < 2 ? <p className="pt-card text-mut mt-4 p-4">Junte 2 ou 3 fármacos. Também pode usar o botão «Comparar» numa ficha.</p> : (
        <>
          <div className="pt-card mt-4 p-4 text-sm" data-testid="cmp-alertas">
            <p className="font-semibold">Entre estes fármacos</p>
            {porVerificar.length > 0 && <p className="font-medium">Não foi possível verificar: {porVerificar.map(([a, b]) => `${a.dci} + ${b.dci}`).join("; ")}. Falta a lista de interações em pelo menos uma das fichas; ler o texto em baixo.</p>}
            {alertas.length === 0 && dup.length === 0 && porVerificar.length === 0 && <p>Sem interações registadas nem duplicações pelas regras usadas.</p>}
            {alertas.length > 0 && <ul className="mt-1">{alertas.map((a, n) => <li key={n}><b>{GRAV[a.gravidade]}</b>: {a.a.dci} + {a.b.dci}: {a.consequencia.valor ?? NAO_DISPONIVEL}</li>)}</ul>}
            {dup.length > 0 && <ul className="mt-1">{dup.map((d) => <li key={d.a.id + d.b.id}>Possível duplicação: {d.a.dci} + {d.b.dci} ({d.motivos.map(textoMotivo).join("; ")})</li>)}</ul>}
            <p className="text-mut mt-1">Detalhes em <a href="#/interacoes" className="underline" onClick={() => { try { sessionStorage.setItem("prontuario-v2-interacoes", JSON.stringify(sel.map((s) => s.id))); } catch { /* indisponível */ } }}>Interações</a>. Ausência de alerta não garante ausência de interação.</p>
          </div>
          <label className="flex items-center gap-2 mt-3 min-h-11 text-sm"><input type="checkbox" checked={so} onChange={(e) => setSo(e.target.checked)} className="size-5" /> Mostrar só os campos diferentes</label>
          <div className="overflow-x-auto mt-2" data-testid="comparacao">
            <table className="w-full border-collapse text-sm table-fixed" style={{ minWidth: `${sel.length * 11}rem` }}>
              <caption className="sr-only">Comparação de {sel.map((f) => f.dci).join(", ")}</caption>
              <thead>
                <tr>{sel.map((f) => (
                  <th key={f.id} scope="col" className="text-left align-top p-2 border-b-2 border-line">
                    <a href={`#/ficha/${encodeURIComponent(f.id)}`} className="text-lg text-acc underline">{f.dci}</a>
                    <span className="block font-normal text-mut">{f.grupo} {c.grupos[String(f.grupo)]}{codigo(f) && <> › {codigo(f)} {c.subs[codigo(f)] ?? f.sub}</>}</span>
                    <span className="block font-normal text-mut">ATC: {atcDe(f).length ? atcDe(f).join(", ") : NAO_DISPONIVEL}</span>
                    {f.marcas && <span className="block font-normal text-mut">{f.marcas}</span>}
                  </th>
                ))}</tr>
              </thead>
              {linhas.filter((l) => !so || !l.iguais).map((l) => (
                <tbody key={l.campo} data-campo={l.campo}>
                  <tr><th scope="colgroup" colSpan={sel.length} className="text-left bg-soft p-2 font-semibold">{l.titulo}{l.iguais && sel.length > 1 && <span className="font-normal text-mut"> (igual)</span>}</th></tr>
                  <tr>{l.valores.map((v, i) => <td key={sel[i]!.id} className="align-top p-2 border-b border-line">{celula(v)}</td>)}</tr>
                </tbody>
              ))}
            </table>
          </div>
          <p className="text-xs text-mut mt-3">Texto copiado das fichas, sem alterações. Nenhuma ficha está validada contra o RCM em vigor.</p>
        </>
      )}
    </section>
  );
}
