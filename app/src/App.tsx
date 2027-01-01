import { useCallback, useEffect, useMemo, useState } from "react";
import { carregarDados, carregarIndice, type ResultadoCarga } from "./services/dados";
import { fundir, lerLocais, removerFicha } from "./services/locais";
import { Pesquisa } from "./services/pesquisa";
import { alternarFavorito, lerFavoritos, lerHistorico, limparHistorico, registarHistorico } from "./services/preferencias";
import { codigoDe, listaPT } from "./domain/classificacao";
import { nomesDistintos } from "./domain/nomes";
import { useRota } from "./hooks/useRota";
import { useTema } from "./hooks/useTema";
import { SeletorTema } from "./components/SeletorTema";
import type { FichaApp } from "./types/medicamento";
import { EstadoDados } from "./components/EstadoDados";
import { BarraPesquisa } from "./components/BarraPesquisa";
import { Consultar } from "./components/Consultar";
import { PainelLista } from "./components/PainelLista";
import { Monografia } from "./components/Monografia";
import { VerificadorInteracoes } from "./components/VerificadorInteracoes";
import { Indices } from "./components/Indices";
import { Formulario } from "./components/Formulario";
import { Dados } from "./components/Dados";
import { Favoritos } from "./components/Favoritos";
import { Calculadoras } from "./components/Calculadoras";
import { Comparador } from "./components/Comparador";
import { NavegacaoInferior, NavegacaoTopo } from "./components/Navegacao";
import { AvisoClinico } from "./components/AvisoClinico";
import { Inicio } from "./components/Inicio";
import { version as versao } from "../../package.json";

const CHAVE_MISTURA = "prontuario-v2-interacoes";
const lerMistura = (): string[] => { try { const v: unknown = JSON.parse(sessionStorage.getItem(CHAVE_MISTURA) || "[]"); return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []; } catch { return []; } };

export function App() {
  const [carga, setCarga] = useState<ResultadoCarga | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const parcial = !!carga?.parcial;
  const [versaoLocais, setVersaoLocais] = useState(0);
  const [consulta, setConsulta] = useState("");
  const [via, setVia] = useState("");
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [historico, setHistorico] = useState<string[]>([]);
  const [prefsProntas, setPrefsProntas] = useState(false);
  const [mistura, setMisturaEstado] = useState(lerMistura);
  const [tema, setTema] = useTema();
  const rota = useRota();

  const setMistura = (ids: string[]) => { setMisturaEstado(ids); try { sessionStorage.setItem(CHAVE_MISTURA, JSON.stringify(ids)); } catch { /* indisponível */ } };

  useEffect(() => {
    const ler = () => carregarDados().then((c) => { setCarga(c); setErro(null); dispatchEvent(new Event("prontuario-dados")); }, (e: unknown) => setErro(e instanceof Error ? e.message : String(e)));
    // Primeiro o índice de pesquisa (pequeno) e só depois as fichas completas, para poder pesquisar mais cedo.
    void carregarIndice().then((i) => { if (i) setCarga((c) => c ?? i); return ler(); });
    void Promise.all([lerFavoritos(), lerHistorico()]).then(([f, h]) => { setFavoritos(f); setHistorico(h); setPrefsProntas(true); });
    addEventListener("online", ler);
    // Fichas editadas noutro separador (v1 ou v2) aparecem aqui sem recarregar.
    const outroSeparador = (e: StorageEvent) => { if (e.key === "prontuario-local") setVersaoLocais((n) => n + 1); };
    addEventListener("storage", outroSeparador);
    return () => { removeEventListener("online", ler); removeEventListener("storage", outroSeparador); };
  }, []);

  // Ligações para secções da mesma página (#sec-ind, #sec-posologia, #conteudo): o endereço usa o # para as rotas,
  // por isso o comportamento normal do navegador trocava a rota e voltava à lista. Desloca-se até à secção sem mudar a rota.
  useEffect(() => {
    const clique = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      const href = a?.getAttribute("href") ?? "";
      if (!a || href.startsWith("#/") || href.length < 2) return;
      const destino = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!destino) return;
      e.preventDefault();
      if (destino instanceof HTMLDetailsElement) destino.open = true;
      const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
      destino.scrollIntoView({ behavior: reduzir ? "auto" : "smooth", block: "start" });
      if (!destino.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(destino.tagName)) destino.setAttribute("tabindex", "-1");
      destino.focus({ preventScroll: true });
    };
    document.addEventListener("click", clique);
    return () => document.removeEventListener("click", clique);
  }, []);

  const fichas = useMemo<FichaApp[]>(() => (carga ? fundir(carga.fichas, lerLocais()) : []), [carga, versaoLocais]);
  const porId = useMemo(() => new Map(fichas.map((f) => [f.id, f])), [fichas]);
  const pt = useMemo(() => (carga ? listaPT(carga.classificacao) : []), [carga]);
  const codigos = useMemo(() => new Map(carga ? fichas.map((f) => [f.id, codigoDe(f, carga.classificacao, pt)]) : []), [fichas, carga, pt]);
  const codigo = useCallback((f: FichaApp) => codigos.get(f.id) ?? "", [codigos]);
  const nomes = useMemo(() => nomesDistintos(fichas, (f) => carga?.classificacao.subs[codigos.get(f.id) ?? ""] ?? f.sub ?? ""), [fichas, codigos, carga]);
  const pesquisa = useMemo(() => (carga ? new Pesquisa(fichas, carga.classificacao, carga.atc) : null), [fichas, carga]);
  const resultado = useMemo(() => pesquisa?.procurar(consulta) ?? { fichas: [], aproximada: false }, [pesquisa, consulta]);

  const ficha = rota.pagina === "ficha" ? porId.get(rota.id) : undefined;
  useEffect(() => { if (ficha && prefsProntas && !parcial) setHistorico((h) => registarHistorico(h, ficha.id)); }, [ficha, prefsProntas, parcial]);

  const p = rota.pagina;
  const inicio = rota.pagina === "consultar" && rota.inicio;
  const recarregarLocais = () => setVersaoLocais((n) => n + 1);

  // O título do documento acompanha a rota para orientar utilizadores de leitores de ecrã e separadores.
  useEffect(() => {
    const titulos: Record<string, string> = {
      consultar: "Consultar medicamentos",
      ficha: ficha ? `${ficha.dci} — Monografia` : "Ficha não encontrada",
      indices: "Índices terapêuticos",
      interacoes: "Verificador de interações",
      favoritos: "Favoritos e histórico",
      novo: "Adicionar medicamento",
      editar: ficha ? `Editar ${ficha.dci}` : "Editar ficha",
      comparar: "Comparar medicamentos",
      calculadoras: "Calculadoras clínicas",
      dados: "Dados e cópias de segurança",
    };
    document.title = `${titulos[p] ?? "Consultar medicamentos"} | Prontuário Clínico`;
  }, [p, ficha?.id, ficha?.dci]);

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-bg focus:p-2">Saltar para o conteúdo</a>
      <header className="bg-nav text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 pt-2 pb-2.5 md:pb-0 md:pt-4 flex flex-wrap md:flex-nowrap items-center gap-x-4 gap-y-2">
          <h1 className="text-[19px] leading-tight md:text-2xl font-bold tracking-tight whitespace-nowrap"><a href="#/" className="inline-block py-0.5 no-underline text-white">Prontuário <span className="text-[#ff6b7d]">Clínico</span></a> <small className="text-xs font-normal text-white/70 align-middle">{versao.split(".").slice(0, 2).join(".")}</small></h1>
          {pesquisa && !inicio && <BarraPesquisa valor={consulta} mudar={(v) => { setConsulta(v); if (p !== "consultar") location.hash = "#/grupo"; }} nomes={nomes} sugerir={(q) => pesquisa.sugerir(q)} abrir={(id) => { location.hash = `#/ficha/${encodeURIComponent(id)}`; }} />}
          <label className="hidden md:flex md:ml-auto text-sm items-center gap-2 shrink-0"><span className="sr-only lg:not-sr-only text-white/80">Tema</span>
            <SeletorTema tema={tema} setTema={setTema} className="rounded-lg bg-nav border border-white/30 px-2 py-1 text-white" />
          </label>
        </div>
        <div className="max-w-6xl mx-auto px-4"><NavegacaoTopo pagina={p} interacoes={mistura.length} /></div>
      </header>
      {!inicio && <AvisoClinico fichas={fichas} />}
      {carga && !parcial && <div className={`max-w-6xl mx-auto ${(p !== "consultar" || inicio) && carga.estado === "rede" ? "sr-only" : ""}`}><EstadoDados carga={{ ...carga, fichas }} editadas={fichas.filter((f) => f.origem !== "base").length} /></div>}
      <main id="conteudo" className={`${p === "ficha" && ficha && !parcial ? "max-w-[1400px] lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-6 lg:items-start" : "max-w-6xl"} mx-auto px-4 py-6`}>
        {erro && <p role="alert" className="rounded-lg bg-aviso p-3">Não foi possível carregar os dados: {erro}</p>}
        {(!carga || (parcial && !["consultar", "calculadoras"].includes(p))) && !erro && <p className="text-mut" role="status">A carregar as fichas…</p>}
        {inicio && (
          <Inicio favoritos={favoritos} historico={historico} porId={porId} totalGrupos={carga ? Object.keys(carga.classificacao.grupos).length : 0}
            aviso={<AvisoClinico fichas={fichas} compacto />}
            pesquisa={pesquisa ? <BarraPesquisa grande valor={consulta} mudar={setConsulta} nomes={nomes} sugerir={(q) => pesquisa.sugerir(q)} abrir={(id) => { location.hash = `#/ficha/${encodeURIComponent(id)}`; }} /> : null}
            resultados={carga && consulta.trim() ? <Consultar todas={fichas} resultado={resultado} consulta={consulta} classificacao={carga.classificacao} pt={pt} codigo={codigo} grupo={0} subgrupo="" via={via} setVia={setVia} /> : null} />
        )}
        {carga && p === "consultar" && !inicio && <Consultar todas={fichas} resultado={resultado} consulta={consulta} classificacao={carga.classificacao} pt={pt} codigo={codigo} grupo={rota.grupo} subgrupo={rota.subgrupo} via={via} setVia={setVia} />}
        {carga && !parcial && p === "ficha" && ficha && <PainelLista atual={ficha} todas={fichas} resultados={resultado.fichas} consulta={consulta} via={via} classificacao={carga.classificacao} codigo={codigo} />}
        {carga && !parcial && p === "ficha" && (ficha
          ? <Monografia key={ficha.id} ficha={ficha} classificacao={carga.classificacao} atc={ficha.origem === "novo" ? null : carga.atc} codigo={codigo(ficha)} favorito={favoritos.includes(ficha.id)}
              alternarFavorito={() => setFavoritos((f) => alternarFavorito(f, ficha.id))}
              juntarInteracoes={() => { if (!mistura.includes(ficha.id)) setMistura([...mistura, ficha.id]); location.hash = "#/interacoes"; }}
              remover={() => { removerFicha(ficha.id, ficha.origem === "editado"); recarregarLocais(); if (ficha.origem === "novo") location.hash = "#/"; }} />
          : <p>Ficha não encontrada. <a href="#/" className="text-acc underline">Voltar à lista</a></p>)}
        {carga && !parcial && p === "indices" && <Indices tipo={rota.tipo} fichas={fichas} classificacao={carga.classificacao} codigo={codigo} />}
        {carga && !parcial && p === "interacoes" && <VerificadorInteracoes fichas={fichas} ids={mistura} setIds={setMistura} atc={carga.atc} />}
        {carga && !parcial && p === "favoritos" && <Favoritos favoritos={favoritos} historico={historico} porId={porId} classificacao={carga.classificacao} codigo={codigo} limpar={() => setHistorico(limparHistorico())} />}
        {carga && !parcial && p === "novo" && <Formulario key={location.hash} classificacao={carga.classificacao} inicial={rota} existentes={new Set(porId.keys())} aoGuardar={(id) => { recarregarLocais(); location.hash = `#/ficha/${encodeURIComponent(id)}`; }} />}
        {carga && !parcial && p === "editar" && (porId.get(rota.id)
          ? <Formulario key={rota.id} classificacao={carga.classificacao} ficha={porId.get(rota.id)!} existentes={new Set(porId.keys())} aoGuardar={(id) => { recarregarLocais(); location.hash = `#/ficha/${encodeURIComponent(id)}`; }} />
          : <p>Ficha não encontrada.</p>)}
        {carga && !parcial && p === "comparar" && <Comparador fichas={fichas} ids={rota.ids} classificacao={carga.classificacao} codigo={codigo} atc={carga.atc} />}
        {p === "calculadoras" && <Calculadoras ativa={rota.id} fichas={fichas} parcial={!carga || parcial} />}
        {carga && !parcial && p === "dados" && <Dados fichas={fichas} aoImportar={recarregarLocais} />}
      </main>
      <footer className={`max-w-6xl mx-auto px-4 pb-24 md:pb-10 text-xs text-mut ${inicio ? "text-center" : ""}`}>
        Não é uma publicação oficial do Infarmed. <a href="v1/" className="inline-block py-1 underline">Versão anterior (v1)</a>
      </footer>
      <NavegacaoInferior pagina={p} interacoes={mistura.length} tema={<SeletorTema tema={tema} setTema={setTema} className="w-full rounded-lg border border-line bg-bg px-2 py-2 text-ink" />} />
    </>
  );
}
