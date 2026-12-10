import { useEffect, useMemo, useState } from "react";
import { carregarDados, type ResultadoCarga } from "./services/dados";
import { pesquisar } from "./services/pesquisa";
import { useRota } from "./hooks/useRota";
import { useTema, type Tema } from "./hooks/useTema";
import { EstadoDados } from "./components/EstadoDados";
import { ListaFichas } from "./components/ListaFichas";
import { Monografia } from "./components/Monografia";
import { VerificadorInteracoes } from "./components/VerificadorInteracoes";

export function App() {
  const [carga, setCarga] = useState<ResultadoCarga | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [consulta, setConsulta] = useState("");
  const [tema, setTema] = useTema();
  const rota = useRota();

  useEffect(() => {
    const ler = () => carregarDados().then(setCarga, (e: unknown) => setErro(e instanceof Error ? e.message : String(e)));
    ler();
    addEventListener("online", ler);
    return () => removeEventListener("online", ler);
  }, []);

  const resultados = useMemo(() => (carga ? pesquisar(carga.fichas, carga.classificacao, consulta) : []), [carga, consulta]);
  const ficha = carga && rota.pagina === "ficha" ? carga.fichas.find((f) => f.id === rota.id) : undefined;
  const separador = (ativo: boolean) => `min-h-11 flex items-center px-4 rounded-t-lg font-medium no-underline ${ativo ? "bg-bg text-ink" : "text-white/80 hover:text-white"}`;

  return (
    <>
      <header className="bg-nav text-white">
        <div className="max-w-6xl mx-auto px-4 pt-4 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold mr-auto">Prontuário <span className="text-[#ff6b7d]">Clínico</span> <small className="text-xs font-normal text-white/70 align-middle">2.0 pré-visualização</small></h1>
          <label className="text-sm flex items-center gap-2">Tema
            <select value={tema} onChange={(e) => setTema(e.target.value as Tema)} className="rounded-lg bg-nav border border-white/30 px-2 py-1 text-white">
              <option value="auto">Automático</option><option value="claro">Claro</option><option value="escuro">Escuro</option>
            </select>
          </label>
          <div className="w-full">
            <label htmlFor="pesquisa" className="sr-only">Pesquisar</label>
            <input id="pesquisa" type="search" value={consulta} autoComplete="off"
              onChange={(e) => { setConsulta(e.target.value); if (rota.pagina !== "consultar") location.hash = "#/"; }}
              placeholder="DCI, nome comercial, grupo ou indicação…" className="w-full rounded-xl bg-white text-[#141b2b] px-4 py-3 text-base" />
          </div>
          <nav aria-label="Secções" className="w-full flex gap-1 mt-1">
            <a href="#/" className={separador(rota.pagina !== "interacoes")} aria-current={rota.pagina !== "interacoes" ? "page" : undefined}>Consultar</a>
            <a href="#/interacoes" className={separador(rota.pagina === "interacoes")} aria-current={rota.pagina === "interacoes" ? "page" : undefined}>Verificar interações</a>
            <a href="../" className={separador(false)}>Versão atual ↗</a>
          </nav>
        </div>
      </header>
      {carga && <div className="max-w-6xl mx-auto"><EstadoDados carga={carga} /></div>}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {erro && <p role="alert" className="rounded-lg bg-aviso text-aviso-ink p-3">Não foi possível carregar os dados: {erro}</p>}
        {!carga && !erro && <p className="text-mut">A carregar as fichas…</p>}
        {carga && rota.pagina === "consultar" && <ListaFichas fichas={resultados} classificacao={carga.classificacao} titulo={consulta.trim() ? `Resultados para “${consulta.trim()}”` : "Todos os fármacos"} />}
        {carga && rota.pagina === "ficha" && (ficha ? <Monografia key={ficha.id} ficha={ficha} classificacao={carga.classificacao} /> : <p>Ficha não encontrada. <a href="#/" className="text-acc underline">Voltar à lista</a></p>)}
        {carga && rota.pagina === "interacoes" && <VerificadorInteracoes fichas={carga.fichas} />}
      </main>
      <footer className="max-w-6xl mx-auto px-4 pb-10 text-xs text-mut">
        Não é uma publicação oficial do Infarmed. Nenhuma ficha está validada contra o RCM em vigor: confirmar sempre no RCM antes de prescrever.
      </footer>
    </>
  );
}
