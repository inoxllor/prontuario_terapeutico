import { useEffect, useMemo, useRef } from "react";
import type { Classificacao, FichaApp } from "../types/medicamento";
import { cmpc, dciSemFicha, separarDci, type EntradaPT } from "../domain/classificacao";
import { dataPT } from "../domain/datas";
import { viasDe } from "../domain/vias";
import { contarFarmacos } from "../domain/texto";
import { ListaFichas } from "./ListaFichas";
import type { ResultadoPesquisa } from "../services/pesquisa";

interface Props {
  todas: FichaApp[];
  resultado: ResultadoPesquisa<FichaApp>;
  consulta: string;
  classificacao: Classificacao;
  pt: EntradaPT[];
  codigo: (f: FichaApp) => string;
  grupo: number;
  subgrupo: string;
  via: string;
  setVia: (v: string) => void;
}

const botao = (ativo: boolean) => `text-left min-h-11 rounded-lg px-3 py-2 text-sm ${ativo ? "bg-soft font-semibold" : "hover:bg-soft"}`;

export function Consultar({ todas, resultado, consulta, classificacao: c, pt, codigo, grupo, subgrupo, via, setVia }: Props) {
  const contagem = useMemo(() => { const m: Record<number, number> = {}; for (const d of todas) m[d.grupo] = (m[d.grupo] ?? 0) + 1; return m; }, [todas]);
  const temConsulta = !!consulta.trim();
  let lista = resultado.fichas;
  if (grupo) lista = lista.filter((d) => d.grupo === grupo);
  if (grupo && subgrupo) lista = lista.filter((d) => { const k = codigo(d); return k === subgrupo || k.startsWith(subgrupo + "."); });
  if (via) lista = lista.filter((d) => (viasDe(d).vias as string[]).includes(via));
  const subs = grupo ? Object.keys(c.subs).filter((k) => k.split(".")[0] === String(grupo)).sort(cmpc) : [];
  const dci = useMemo(
    () => separarDci(grupo && !temConsulta ? dciSemFicha(todas, pt, grupo, subgrupo) : [], todas, c.estadoDci),
    [todas, pt, grupo, subgrupo, temConsulta, c],
  );
  const titulo = temConsulta ? `Resultados para “${consulta.trim()}”` : grupo ? `${grupo}. ${c.grupos[String(grupo)]}` : "Todos os fármacos";
  const chaveLista = [grupo, subgrupo, via, consulta.trim()].join("|");
  const nav = useRef<HTMLElement>(null);
  // No telemóvel, o índice de grupos desliza na horizontal: mostrar o grupo escolhido.
  useEffect(() => { nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView?.({ block: "nearest", inline: "center" }); }, [grupo]);
  const ligGrupo = (g: number, s = "") => (g ? `#/grupo/${g}${s ? "/" + s : ""}` : "#/grupo");

  return (
    <div className="grid md:grid-cols-[280px_1fr] gap-6">
      <nav ref={nav} aria-label="Grupos farmacoterapêuticos" className="pt-card flex md:flex-col gap-1 overflow-x-auto md:overflow-visible p-2 pb-2 md:pb-2 -mx-4 px-4 md:mx-0 md:px-2 max-md:rounded-none max-md:border-x-0 max-md:shadow-none">
        <a href="#/grupo" className={`${botao(!grupo)} shrink-0 no-underline text-ink`} aria-current={!grupo ? "page" : undefined}>Todos <small className="text-mut">{todas.length}</small></a>
        {Object.entries(c.grupos).map(([g, nome]) => (
          <a key={g} href={ligGrupo(+g)} data-grupo={g} className={`${botao(grupo === +g)} shrink-0 md:shrink no-underline text-ink flex gap-2`} aria-current={grupo === +g ? "page" : undefined}>
            <span className="font-bold text-acc w-6 text-right">{g}</span><span className="whitespace-nowrap md:whitespace-normal">{nome}</span><small className="text-mut ml-auto">{contagem[+g] ?? 0}</small>
          </a>
        ))}
      </nav>
      <section aria-labelledby="titulo-lista" className="min-w-0">
        <h2 id="titulo-lista" className="text-2xl font-semibold tracking-tight">{titulo}</h2>
        <div className="pt-toolbar mt-2 text-sm text-mut">
          <span data-testid="contagem">{contarFarmacos(lista.length)}</span>
          <label className="flex items-center gap-2">Via
            <select value={via} onChange={(e) => setVia(e.target.value)} className="rounded-lg border border-line bg-bg px-2 py-1 text-ink" name="filtro-via">
              <option value="">Todas</option>
              {["PO", "SL", "IV", "IM", "SC", "inalatória", "nasal", "tópica", "oftálmica", "auricular", "retal", "vaginal", "transdérmica"].map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
        </div>
        {resultado.tambem && temConsulta && <p role="note" className="mt-3 text-sm text-mut" data-testid="tambem">Inclui também: {resultado.tambem}.</p>}
        {resultado.aproximada && temConsulta && (
          <p role="note" className="mt-3 rounded-lg bg-aviso px-3 py-2 text-sm" data-testid="aproximada">Sem resultados exatos. A mostrar resultados aproximados (possível erro de escrita): confirme o nome do fármaco.</p>
        )}
        {subs.length > 0 && !temConsulta && (
          <details key={grupo} className="mt-4" open={!!subgrupo || matchMedia("(min-width: 768px)").matches}>
          <summary className="cursor-pointer min-h-11 flex items-center text-sm font-medium">Subgrupos ({subs.length})</summary>
          <div className="flex flex-wrap gap-2 mt-2" aria-label="Subgrupos">
            <a href={ligGrupo(grupo)} className={`rounded-lg border border-line px-3 py-1.5 text-sm no-underline text-ink ${!subgrupo ? "bg-soft font-semibold" : ""}`}>Todos os subgrupos</a>
            {subs.map((s) => (
              <a key={s} href={ligGrupo(grupo, s)} data-sg={s} className={`rounded-lg border border-line px-3 py-1.5 text-sm no-underline text-ink ${subgrupo === s ? "bg-soft font-semibold" : ""}`}>
                <b className="text-acc">{s}</b> {c.subs[s]}
              </a>
            ))}
          </div>
          </details>
        )}
        {subgrupo && !temConsulta && <h3 className="text-lg font-semibold mt-4"><span className="text-acc">{subgrupo}</span> {c.subs[subgrupo]}</h3>}
        <div className="mt-2">
          {lista.length === 0 ? <p className="text-mut py-6">Nenhum fármaco encontrado. <a href="#/novo" className="text-acc underline">Adicionar um fármaco novo</a>.</p>
            : <ListaFichas key={chaveLista} chave={chaveLista} fichas={lista} classificacao={c} codigo={codigo} agruparPorGrupo={!grupo && !temConsulta} />}
        </div>
        {dci.comFicha.length > 0 && (
          <section className="mt-8" aria-labelledby="titulo-outra" data-testid="com-ficha-noutro">
            <h3 id="titulo-outra" className="font-semibold">DCI deste grupo com ficha noutro local <small className="text-mut">{dci.comFicha.length}</small></h3>
            <p className="text-sm text-mut mb-2">A ficha está noutro grupo ou tem outro nome. Pode ser de outra forma ou via: confirme na ficha.</p>
            <ul className="grid gap-1">
              {dci.comFicha.map(({ p, fichas }) => (
                <li key={p.c + p.n} className="text-sm">
                  {p.n} <small className="text-mut">{p.c}</small>:{" "}
                  {fichas.map((f, i) => (
                    <span key={f.id}>{i > 0 && "; "}<a href={`#/ficha/${f.id}`} className="inline-block py-1 text-acc underline">{f.dci} (grupo {f.grupo})</a></span>
                  ))}
                </li>
              ))}
            </ul>
          </section>
        )}
        {dci.emFalta.length > 0 && (
          <section className="mt-8" aria-labelledby="titulo-pend" data-testid="pendentes">
            <h3 id="titulo-pend" className="font-semibold">DCI da classificação farmacoterapêutica (Despacho 4742/2014) ainda sem ficha <small className="text-mut">{dci.emFalta.length}</small></h3>
            <p className="text-sm text-mut mb-2">Toque numa DCI para abrir o formulário já preenchido com a DCI e o subgrupo. Preencher a partir do RCM em vigor.</p>
            <div className="flex flex-wrap gap-2">
              {dci.emFalta.map((p) => (
                <a key={p.c + p.n} href={`#/novo?dci=${encodeURIComponent(p.n)}&grupo=${grupo}&cod=${encodeURIComponent(p.c)}`} className="rounded-full border border-dashed border-line px-3 py-1 text-sm no-underline text-ink hover:bg-soft">
                  {p.n} <small className="text-mut">{p.c}</small>
                </a>
              ))}
            </div>
          </section>
        )}
        {dci.semComercializacao.length > 0 && (
          <section className="mt-8" aria-labelledby="titulo-semcom" data-testid="sem-comercializacao">
            <h3 id="titulo-semcom" className="font-semibold">Sem medicamento comercializado em Portugal <small className="text-mut">{dci.semComercializacao.length}</small></h3>
            <p className="text-sm text-mut mb-2">DCI da classificação sem medicamento correspondente no Infomed{c.estadoDci?.dataInfomed ? ` (catálogo de ${dataPT(c.estadoDci.dataInfomed)})` : ""}. Só levam ficha se forem comercializadas noutro país da União Europeia.</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-mut">
              {dci.semComercializacao.map((p) => <li key={p.c + p.n}>{p.n} <small>{p.c}</small></li>)}
            </ul>
          </section>
        )}
      </section>
    </div>
  );
}
