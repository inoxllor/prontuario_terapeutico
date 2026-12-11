import { useCallback, useEffect, useMemo, useState } from "react";
import { carregarDados, type ResultadoCarga } from "./services/dados";
import { fundir, lerLocais, removerFicha } from "./services/locais";
import { Pesquisa } from "./services/pesquisa";
import { alternarFavorito, lerFavoritos, lerHistorico, limparHistorico, registarHistorico } from "./services/preferencias";
import { codigoDe, listaPT } from "./domain/classificacao";
import { useRota } from "./hooks/useRota";
import { TEMAS, useTema } from "./hooks/useTema";
import type { FichaApp } from "./types/medicamento";
import { EstadoDados } from "./components/EstadoDados";
import { BarraPesquisa } from "./components/BarraPesquisa";
import { Consultar } from "./components/Consultar";
import { Monografia } from "./components/Monografia";
import { VerificadorInteracoes } from "./components/VerificadorInteracoes";
import { Indices } from "./components/Indices";
import { Formulario } from "./components/Formulario";
import { Dados } from "./components/Dados";
import { Favoritos } from "./components/Favoritos";
import { Calculadoras } from "./components/Calculadoras";
import { Comparador } from "./components/Comparador";

const CHAVE_MISTURA = "prontuario-v2-interacoes";
const lerMistura = (): string[] => { try { const v: unknown = JSON.parse(sessionStorage.getItem(CHAVE_MISTURA) || "[]"); return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []; } catch { return []; } };

export function App() {
  const [carga, setCarga] = useState<ResultadoCarga | null>(null);
  const [erro, setErro] = useState<string | null>(null);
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
    const ler = () => carregarDados().then(setCarga, (e: unknown) => setErro(e instanceof Error ? e.message : String(e)));
    ler();
    void Promise.all([lerFavoritos(), lerHistorico()]).then(([f, h]) => { setFavoritos(f); setHistorico(h); setPrefsProntas(true); });
    addEventListener("online", ler);
    // Fichas editadas noutro separador (v1 ou v2) aparecem aqui sem recarregar.
    const outroSeparador = (e: StorageEvent) => { if (e.key === "prontuario-local") setVersaoLocais((n) => n + 1); };
    addEventListener("storage", outroSeparador);
    return () => { removeEventListener("online", ler); removeEventListener("storage", outroSeparador); };
  }, []);

  const fichas = useMemo<FichaApp[]>(() => (carga ? fundir(carga.fichas, lerLocais()) : []), [carga, versaoLocais]);
  const porId = useMemo(() => new Map(fichas.map((f) => [f.id, f])), [fichas]);
  const pt = useMemo(() => (carga ? listaPT(carga.classificacao) : []), [carga]);
  const codigos = useMemo(() => new Map(carga ? fichas.map((f) => [f.id, codigoDe(f, carga.classificacao, pt)]) : []), [fichas, carga, pt]);
  const codigo = useCallback((f: FichaApp) => codigos.get(f.id) ?? "", [codigos]);
  const pesquisa = useMemo(() => (carga ? new Pesquisa(fichas, carga.classificacao, carga.atc) : null), [fichas, carga]);
  const resultado = useMemo(() => pesquisa?.procurar(consulta) ?? { fichas: [], aproximada: false }, [pesquisa, consulta]);

  const ficha = rota.pagina === "ficha" ? porId.get(rota.id) : undefined;
  useEffect(() => { if (ficha && prefsProntas) setHistorico((h) => registarHistorico(h, ficha.id)); }, [ficha, prefsProntas]);

  const separador = (ativo: boolean) => `min-h-11 shrink-0 flex items-center px-3 sm:px-4 rounded-t-lg font-medium no-underline text-sm sm:text-base ${ativo ? "bg-bg text-ink" : "text-white/80 hover:text-white"}`;
  const p = rota.pagina;
  const recarregarLocais = () => setVersaoLocais((n) => n + 1);

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-bg focus:p-2">Saltar para o conteúdo</a>
      <header className="bg-nav text-white">
        <div className="max-w-6xl mx-auto px-4 pt-4 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold mr-auto"><a href="#/" className="no-underline text-white">Prontuário <span className="text-[#ff6b7d]">Clínico</span></a> <small className="text-xs font-normal text-white/70 align-middle">2.0</small></h1>
          <label className="text-sm flex items-center gap-2"><span className="sr-only sm:not-sr-only">Tema</span>
            <select value={tema} onChange={(e) => setTema(e.target.value)} aria-label="Tema de cores" className="rounded-lg bg-nav border border-white/30 px-2 py-1 text-white">
              <option value="auto">◐ Automático</option>
              <optgroup label="Claros">{TEMAS.claros.map(([v, n]) => <option key={v} value={v}>☀ {n}</option>)}</optgroup>
              <optgroup label="Escuros">{TEMAS.escuros.map(([v, n]) => <option key={v} value={v}>☾ {n}</option>)}</optgroup>
            </select>
          </label>
          {pesquisa && <BarraPesquisa valor={consulta} mudar={(v) => { setConsulta(v); if (p !== "consultar") location.hash = "#/"; }} sugerir={(q) => pesquisa.sugerir(q)} abrir={(id) => { location.hash = `#/ficha/${encodeURIComponent(id)}`; }} />}
          <nav aria-label="Secções" className="w-full flex gap-1 mt-1 overflow-x-auto">
            <a href="#/" className={separador(p === "consultar" || p === "ficha")} aria-current={p === "consultar" ? "page" : undefined}>Consultar</a>
            <a href="#/indices/grupo" className={separador(p === "indices")} aria-current={p === "indices" ? "page" : undefined}>Índices</a>
            <a href="#/interacoes" className={separador(p === "interacoes")} aria-current={p === "interacoes" ? "page" : undefined}>Interações{mistura.length ? ` (${mistura.length})` : ""}</a>
            <a href="#/comparar" className={separador(p === "comparar")} aria-current={p === "comparar" ? "page" : undefined}>Comparar</a>
            <a href="#/calculadoras" className={separador(p === "calculadoras")} aria-current={p === "calculadoras" ? "page" : undefined}>Calculadoras</a>
            <a href="#/favoritos" className={separador(p === "favoritos")} aria-current={p === "favoritos" ? "page" : undefined}>Favoritos</a>
            <a href="#/novo" className={separador(p === "novo" || p === "editar")} aria-current={p === "novo" ? "page" : undefined}>Adicionar</a>
            <a href="#/dados" className={separador(p === "dados")} aria-current={p === "dados" ? "page" : undefined}>Dados</a>
          </nav>
        </div>
      </header>
      {carga && <div className="max-w-6xl mx-auto"><EstadoDados carga={{ ...carga, fichas }} editadas={fichas.filter((f) => f.origem !== "base").length} /></div>}
      <main id="conteudo" className="max-w-6xl mx-auto px-4 py-6">
        {erro && <p role="alert" className="rounded-lg bg-aviso p-3">Não foi possível carregar os dados: {erro}</p>}
        {!carga && !erro && <p className="text-mut">A carregar as fichas…</p>}
        {carga && p === "consultar" && <Consultar todas={fichas} resultado={resultado} consulta={consulta} classificacao={carga.classificacao} pt={pt} codigo={codigo} grupo={rota.grupo} subgrupo={rota.subgrupo} via={via} setVia={setVia} />}
        {carga && p === "ficha" && (ficha
          ? <Monografia key={ficha.id} ficha={ficha} classificacao={carga.classificacao} atc={ficha.origem === "novo" ? null : carga.atc} codigo={codigo(ficha)} favorito={favoritos.includes(ficha.id)}
              alternarFavorito={() => setFavoritos((f) => alternarFavorito(f, ficha.id))}
              juntarInteracoes={() => { if (!mistura.includes(ficha.id)) setMistura([...mistura, ficha.id]); location.hash = "#/interacoes"; }}
              remover={() => { removerFicha(ficha.id, ficha.origem === "editado"); recarregarLocais(); if (ficha.origem === "novo") location.hash = "#/"; }} />
          : <p>Ficha não encontrada. <a href="#/" className="text-acc underline">Voltar à lista</a></p>)}
        {carga && p === "indices" && <Indices tipo={rota.tipo} fichas={fichas} classificacao={carga.classificacao} codigo={codigo} />}
        {carga && p === "interacoes" && <VerificadorInteracoes fichas={fichas} ids={mistura} setIds={setMistura} atc={carga.atc} />}
        {carga && p === "favoritos" && <Favoritos favoritos={favoritos} historico={historico} porId={porId} classificacao={carga.classificacao} codigo={codigo} limpar={() => setHistorico(limparHistorico())} />}
        {carga && p === "novo" && <Formulario key={location.hash} classificacao={carga.classificacao} inicial={rota} existentes={new Set(porId.keys())} aoGuardar={(id) => { recarregarLocais(); location.hash = `#/ficha/${encodeURIComponent(id)}`; }} />}
        {carga && p === "editar" && (porId.get(rota.id)
          ? <Formulario key={rota.id} classificacao={carga.classificacao} ficha={porId.get(rota.id)!} existentes={new Set(porId.keys())} aoGuardar={(id) => { recarregarLocais(); location.hash = `#/ficha/${encodeURIComponent(id)}`; }} />
          : <p>Ficha não encontrada.</p>)}
        {carga && p === "comparar" && <Comparador fichas={fichas} ids={rota.ids} classificacao={carga.classificacao} codigo={codigo} atc={carga.atc} />}
        {p === "calculadoras" && <Calculadoras ativa={rota.id} />}
        {carga && p === "dados" && <Dados fichas={fichas} aoImportar={recarregarLocais} />}
      </main>
      <footer className="max-w-6xl mx-auto px-4 pb-10 text-xs text-mut">
        Não é uma publicação oficial do Infarmed. Nenhuma ficha está validada contra o RCM em vigor: confirmar sempre no RCM antes de prescrever. <a href="v1/" className="underline">Versão anterior (v1)</a>
      </footer>
    </>
  );
}
