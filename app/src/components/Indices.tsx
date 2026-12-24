import { useMemo, useState } from "react";
import type { Classificacao, FichaApp } from "../types/medicamento";
import { CATEGORIAS, NOTAS, linhasIndice, type TipoIndice } from "../domain/indices";
import { cmpc } from "../domain/classificacao";
import { norm } from "../domain/texto";

type Tipo = "grupo" | TipoIndice;
const TIPOS: [Tipo, string][] = [["grupo", "Por grupo"], ["gravidez", "Gravidez"], ["aleitamento", "Aleitamento"], ["pediatria", "Pediatria"]];

interface Props { tipo: Tipo; fichas: FichaApp[]; classificacao: Classificacao; codigo: (f: FichaApp) => string }

export function Indices({ tipo, fichas, classificacao: c, codigo }: Props) {
  const [consulta, setConsulta] = useState("");
  const [grupo, setGrupo] = useState(0);
  const [cat, setCat] = useState("");
  const q = norm(consulta).trim();
  const corresponde = (d: FichaApp, extra = "") => {
    if (grupo && d.grupo !== grupo) return false;
    if (!q) return true;
    const k = codigo(d);
    const h = norm([d.dci, d.marcas, d.sub, d.tags, k, c.subs[k], c.grupos[String(d.grupo)], extra].join(" "));
    return q.split(/\s+/).every((x) => h.includes(x));
  };

  return (
    <section aria-labelledby="titulo-ix" className="min-w-0">
      <div className="pt-page-heading"><div><p className="pt-eyebrow">Explorar informação</p><h2 id="titulo-ix" className="text-2xl font-semibold">Índices</h2></div></div>
      <nav aria-label="Tipo de índice" className="pt-toolbar border-b border-line pb-3 mb-4">
        {TIPOS.map(([t, nome]) => (
          <a key={t} href={`#/indices/${t}`} onClick={() => setCat("")} aria-current={t === tipo ? "page" : undefined}
            className={`min-h-11 flex items-center rounded-lg border border-line px-4 no-underline text-ink ${t === tipo ? "bg-soft font-semibold" : ""}`}>{nome}</a>
        ))}
      </nav>
      <div className="pt-card p-3 grid sm:grid-cols-[minmax(0,1fr)_auto] gap-3 mb-4">
        <label className="sr-only" htmlFor="ix-q">Filtrar</label>
        <input id="ix-q" type="search" value={consulta} onChange={(e) => setConsulta(e.target.value)} placeholder="Filtrar por fármaco, subgrupo ou texto…" className="w-full min-w-0 rounded-lg border border-line bg-bg px-3 py-2" />
        <label className="sr-only" htmlFor="ix-g">Grupo</label>
        <select id="ix-g" value={grupo} onChange={(e) => setGrupo(+e.target.value)} className="w-full min-w-0 rounded-lg border border-line bg-bg px-3 py-2">
          <option value={0}>Todos os grupos</option>
          {Object.entries(c.grupos).map(([g, n]) => <option key={g} value={g}>{g}. {n}</option>)}
        </select>
      </div>
      {tipo === "grupo"
        ? <IndiceGrupos fichas={fichas.filter((d) => corresponde(d))} classificacao={c} codigo={codigo} aberto={!!(q || grupo)} />
        : <IndiceCategoria tipo={tipo} fichas={fichas} corresponde={corresponde} cat={cat} setCat={setCat} classificacao={c} codigo={codigo} />}
    </section>
  );
}

function IndiceGrupos({ fichas, classificacao: c, codigo, aberto }: { fichas: FichaApp[]; classificacao: Classificacao; codigo: (f: FichaApp) => string; aberto: boolean }) {
  const porGrupo = useMemo(() => {
    const m = new Map<number, Map<string, FichaApp[]>>();
    for (const d of fichas) { const k = codigo(d); const g = m.get(d.grupo) ?? new Map(); g.set(k, [...(g.get(k) ?? []), d]); m.set(d.grupo, g); }
    return m;
  }, [fichas, codigo]);
  return (
    <div data-testid="indice-grupos">
      <p className="text-sm text-mut mb-3">{fichas.length} fármacos. Toque num grupo para abrir os subgrupos e num fármaco para abrir a ficha.</p>
      {fichas.length === 0 && <p className="text-mut">Sem fármacos com estes filtros.</p>}
      {Object.entries(c.grupos).map(([g, nome]) => {
        const S = porGrupo.get(+g);
        if (!S) return null;
        const n = [...S.values()].reduce((a, x) => a + x.length, 0);
        return (
          <details key={g} open={aberto} className="border-b border-line py-2">
            <summary className="cursor-pointer min-h-11 flex items-center gap-2"><b className="text-acc w-6 text-right">{g}</b>{nome} <small className="text-mut">{n}</small></summary>
            {[...S.keys()].sort(cmpc).map((k) => {
              const D = [...S.get(k)!].sort((a, b) => a.dci.localeCompare(b.dci, "pt"));
              const nm = (k && c.subs[k]) || [...new Set(D.map((d) => d.sub).filter(Boolean))].join(" / ") || "Sem subgrupo";
              return (
                <div key={k} className="pl-8 py-2">
                  <h4 className="text-sm font-semibold">{k && <span className="text-acc mr-1">{k}</span>}{nm}</h4>
                  <p className="flex flex-wrap gap-x-3 gap-y-1">{D.map((d) => <a key={d.id} href={`#/ficha/${encodeURIComponent(d.id)}`} className="text-acc underline">{d.dci}</a>)}</p>
                </div>
              );
            })}
          </details>
        );
      })}
    </div>
  );
}

function IndiceCategoria({ tipo, fichas, corresponde, cat, setCat, classificacao: c, codigo }: {
  tipo: TipoIndice; fichas: FichaApp[]; corresponde: (d: FichaApp, extra?: string) => boolean; cat: string; setCat: (c: string) => void;
  classificacao: Classificacao; codigo: (f: FichaApp) => string;
}) {
  const todas = useMemo(() => linhasIndice(tipo, fichas), [tipo, fichas]);
  const filtradas = todas.filter((r) => corresponde(r.ficha, r.texto));
  const contagem: Record<string, number> = {};
  for (const r of filtradas) contagem[r.categoria] = (contagem[r.categoria] ?? 0) + 1;
  const cats = CATEGORIAS[tipo];
  const ativa = cats.some((x) => x.id === cat) ? cat : "";
  const visiveis = ativa ? filtradas.filter((r) => r.categoria === ativa) : filtradas;
  const semInfo = todas.filter((r) => r.categoria === "nd").length;
  return (
    <div data-testid={`indice-${tipo}`}>
      <p className="text-sm text-mut mb-2">{NOTAS[tipo]}</p>
      {tipo === "aleitamento" && <p className="text-sm mb-2"><b>{todas.length - semInfo} de {todas.length} fichas</b> têm informação sobre aleitamento; faltam {semInfo}.</p>}
      <div className="flex flex-wrap gap-2 my-3" role="group" aria-label="Categoria">
        <button type="button" aria-pressed={!ativa} onClick={() => setCat("")} className={`min-h-11 rounded-lg border border-line px-3 ${!ativa ? "bg-soft font-semibold" : ""}`}>Todas <small className="text-mut">{filtradas.length}</small></button>
        {cats.filter((x) => contagem[x.id] || ativa === x.id).map((x) => (
          <button key={x.id} type="button" aria-pressed={ativa === x.id} onClick={() => setCat(x.id)} className={`min-h-11 rounded-lg border border-line px-3 flex items-center gap-2 ${ativa === x.id ? "bg-soft" : ""}`}>
            <span className={`sev ${x.nivel}`}>{x.nome}</span><small className="text-mut">{contagem[x.id] ?? 0}</small>
          </button>
        ))}
      </div>
      {visiveis.length === 0 && <p className="text-mut">Sem fármacos com estes filtros.</p>}
      {cats.map((x) => {
        const S = visiveis.filter((r) => r.categoria === x.id).sort((a, b) => a.ficha.dci.localeCompare(b.ficha.dci, "pt"));
        if (!S.length) return null;
        return (
          <section key={x.id} className="mt-5">
            <h3 className="mb-2"><span className={`sev ${x.nivel}`}>{x.nome}</span> <small className="text-mut">{S.length}</small></h3>
            <ul className="divide-y divide-line">
              {S.map((r) => { const k = codigo(r.ficha); return (
                <li key={r.ficha.id} className="py-2 grid sm:grid-cols-[220px_1fr] gap-x-4">
                  <div><a href={`#/ficha/${encodeURIComponent(r.ficha.id)}`} className="text-acc underline font-medium">{r.ficha.dci}</a><span className="block text-xs text-mut">{k || r.ficha.grupo} {(k && c.subs[k]) || c.grupos[String(r.ficha.grupo)]}</span></div>
                  <div className="text-sm">{r.texto || <span className="text-mut italic">Informação não disponível ou não validada.</span>}{r.origem && <span className="text-xs text-mut"> ({r.origem})</span>}</div>
                </li>
              ); })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
