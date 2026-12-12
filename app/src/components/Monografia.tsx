import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { NAO_DISPONIVEL, type Classificacao, type DadosAtc, type FichaApp } from "../types/medicamento";
import { Posologia, ResumoPrescricao } from "./Posologia";
import { useFuncaoRenal } from "./CalculadoraRenal";
import { validadaEm } from "../domain/esquema";
import { dataPT } from "../domain/datas";
import { HistoricoAlteracoes } from "./HistoricoAlteracoes";

/** Gravidade 3/2/1 → grave/moderada/ligeira (mapeamento validado pelo RG, D15). */
const GRAV = { 3: "Grave", 2: "Moderada", 1: "Ligeira" } as const;

/** Texto clínico ou o aviso obrigatório quando não há informação. */
function Texto({ v }: { v?: string }) {
  return v && v.trim()
    ? <p className="whitespace-pre-line">{v}</p>
    : <p className="text-mut italic" data-vazio="true">{NAO_DISPONIVEL}</p>;
}
function Bloco({ titulo, v }: { titulo: string; v?: string }) {
  return <div className="mb-4"><h4 className="font-semibold mb-1">{titulo}</h4><Texto v={v} /></div>;
}

/** Códigos ATC com fonte e data (tarefa 2.3). Sem código confirmado → aviso obrigatório; nunca se deduz. */
function Atc({ id, dados }: { id: string; dados: DadosAtc | null }) {
  const e = dados?.fichas[id];
  return (
    <div className="mt-2 text-sm" data-testid="atc">
      <span className="font-semibold">ATC: </span>
      {e && e.codigos.length && dados
        ? <>
            {e.codigos.map((c, i) => (
              <span key={c}>{i > 0 && ", "}<a className="text-acc underline font-mono" href={`https://atcddd.fhi.no/atc_ddd_index/?code=${c}`} target="_blank" rel="noopener noreferrer" title={e.nomes[i]}>{c}</a></span>
            ))}
            <span className="text-mut"> — {dados.fonte.titulo}{dados.fonte.atualizadoEm ? ` (atualizado em ${dataPT(dados.fonte.atualizadoEm)})` : ""}, consultado em {dataPT(dados.fonte.obtidoEm)}
              {e.concordaEma === true && "; confere com a EMA"}{e.concordaEma === false && "; a EMA indica outro código, ver nota"}. Não validado.</span>
            {e.nota && <span className="block text-mut">{e.nota}</span>}
          </>
        : <span className="text-mut italic" data-vazio="true">{NAO_DISPONIVEL}{e?.nota ? ` ${e.nota}` : ""}</span>}
    </div>
  );
}

interface Separador { id: string; titulo: string; conteudo: ReactNode }

interface Props {
  ficha: FichaApp;
  classificacao: Classificacao;
  atc: DadosAtc | null;
  codigo: string;
  favorito: boolean;
  alternarFavorito: () => void;
  juntarInteracoes: () => void;
  remover: () => void;
}

export function Monografia({ ficha: d, classificacao: c, atc, codigo, favorito, alternarFavorito, juntarInteracoes, remover }: Props) {
  const [copiado, setCopiado] = useState(false);
  const base = useId();
  const renal = useFuncaoRenal();
  // Posologia primeiro: o site serve sobretudo de apoio à prescrição (pedido do RG, 11-12-2026).
  const separadores: Separador[] = [
    { id: "pos", titulo: "Posologia", conteudo: <Posologia ficha={d} estado={renal} /> },
    { id: "ind", titulo: "Indicações", conteudo: <Texto v={d.ind} /> },
    { id: "ea", titulo: "Reações adversas", conteudo: <Texto v={d.ea} /> },
    { id: "ci", titulo: "Contraindicações e precauções", conteudo: <><Bloco titulo="Contraindicações" v={d.ci} /><Bloco titulo="Precauções" v={d.prec} /></> },
    { id: "int", titulo: "Interações", conteudo: (
      <>
        {d.intx && <p className="whitespace-pre-line mb-3">{d.intx}</p>}
        {d.int.length > 0 && <ul className="divide-y divide-line">{d.int.map((i, n) => (
          <li key={n} className="py-2 flex gap-3"><span className={`shrink-0 text-xs font-bold rounded px-2 py-1 ${i[2] === 3 ? "bg-acc text-onacc" : "bg-soft"}`}>{GRAV[i[2]]}</span><span><b>{i[0]}</b> — {i[1]}</span></li>
        ))}</ul>}
        {!d.intx && d.int.length === 0 && <Texto />}
        <p className="text-sm text-mut mt-3">Só estão listadas as interações registadas nesta ficha. A ausência de uma interação não garante que não exista.</p>
      </>
    ) },
    { id: "pop", titulo: "Gravidez e aleitamento", conteudo: <><Bloco titulo="Gravidez" v={d.gr} /><Bloco titulo="Aleitamento" v={d.al} /></> },
    { id: "fonte", titulo: "Fonte", conteudo: (
      <>
        <Bloco titulo="Fonte documental" v={d.fonte} />
        <div className="mb-4"><h4 className="font-semibold mb-1">RCM</h4>{d.rcm ? <a href={d.rcm} target="_blank" rel="noopener noreferrer" className="text-acc underline">RCM deste medicamento ↗</a> : <Texto />}</div>
        {d.notas && <Bloco titulo="Notas" v={d.notas} />}
        <HistoricoAlteracoes id={d.id} />
        <p className="flex flex-wrap gap-3 text-sm">
          <a className="text-acc underline" href="https://extranet.infarmed.pt/INFOMED-fo/" target="_blank" rel="noopener noreferrer">Pesquisar no Infomed ↗</a>
          <a className="text-acc underline" href={`https://extranet.infarmed.pt/fnm-fo/#/FichaMedicamento/${encodeURIComponent(d.dci.split(/[ (+]/)[0] ?? d.dci)}`} target="_blank" rel="noopener noreferrer">Formulário Nacional ↗</a>
        </p>
      </>
    ) },
  ];
  const [ativo, setAtivo] = useState(0);
  const teclas = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = separadores.length;
    const novo = e.key === "ArrowRight" ? (ativo + 1) % n : e.key === "ArrowLeft" ? (ativo - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (novo < 0) return;
    e.preventDefault();
    setAtivo(novo);
    document.getElementById(`${base}-tab-${novo}`)?.focus();
  };
  const sub = (codigo && c.subs[codigo]) || d.sub;
  const acao = "min-h-11 rounded-lg border border-line px-3 text-sm flex items-center no-underline text-ink";

  return (
    <article aria-labelledby={`${base}-titulo`}>
      <a href="#/" className="text-sm text-acc underline">← Voltar à lista</a>
      <p className="mt-3 text-sm text-mut"><b className="text-acc">{d.grupo}</b> {c.grupos[String(d.grupo)]}{sub && <> › {codigo && <b className="text-acc">{codigo}</b>} {sub}</>}</p>
      {d.grupo === 22 && (
        <p role="note" className="mt-3 rounded-lg border-l-4 border-current bg-aviso text-aviso-ink px-3 py-2 text-sm font-semibold" data-testid="aviso-sem-aim">
          Sem AIM em Portugal/UE: não é um medicamento autorizado. Informação de investigação e toxicologia; doses só de protocolos de ensaio.
        </p>
      )}
      <h2 id={`${base}-titulo`} className="text-3xl font-semibold mt-1">{d.dci}</h2>
      {d.marcas && <p className="text-mut mt-1">{d.marcas}</p>}
      {d.apres && <p className="text-mut text-sm">{d.apres}</p>}
      <ResumoPrescricao ficha={d} estado={renal} verPosologia={() => { setAtivo(0); document.getElementById(`${base}-tab-0`)?.focus(); }} />
      <Atc id={d.id} dados={atc} />
      <div className="flex flex-wrap gap-2 mt-3">
        <button type="button" onClick={alternarFavorito} aria-pressed={favorito} className={acao} data-testid="favorito">{favorito ? "★ Favorito" : "☆ Favorito"}</button>
        {d.rcm && <a href={d.rcm} target="_blank" rel="noopener noreferrer" className={acao}>RCM ↗</a>}
        <button type="button" onClick={juntarInteracoes} className={acao}>Juntar às interações</button>
        <a href={`#/comparar?ids=${encodeURIComponent(d.id)}`} className={acao}>Comparar</a>
        <button type="button" className={acao} onClick={() => navigator.clipboard?.writeText(d.dci).then(() => setCopiado(true), () => {})}>{copiado ? "DCI copiada" : "Copiar DCI"}</button>
        <a href={`#/editar/${encodeURIComponent(d.id)}`} className={acao}>Editar</a>
        {d.origem !== "base" && <button type="button" onClick={remover} className={acao}>{d.origem === "editado" ? "Repor versão base" : "Remover"}</button>}
      </div>
      <p role="note" className="mt-3 rounded-lg bg-aviso text-aviso-ink px-3 py-2 text-sm" data-testid="estado-validacao">
        {d.origem === "base" && validadaEm(d) ? <>Estado: <b>validada pelo {d.revisor}</b> em {dataPT(d.validada!)} contra o RCM indicado na fonte. Confirmar no RCM em vigor antes de prescrever.</>
          : d.origem === "base" ? <>Estado: <b>não validada</b> contra o RCM em vigor. Confirmar no RCM antes de prescrever.</>
          : <>Estado: <b>introduzida pelo utilizador</b> neste navegador{d.atualizado ? ` em ${dataPT(d.atualizado)}` : ""}; não validada. Confirmar no RCM antes de prescrever.</>}
      </p>
      <div role="tablist" aria-label="Secções da monografia" className="mt-4 flex gap-1 overflow-x-auto border-b border-line">
        {separadores.map((s, i) => (
          <button key={s.id} id={`${base}-tab-${i}`} role="tab" type="button" aria-selected={i === ativo} aria-controls={`${base}-painel-${i}`} tabIndex={i === ativo ? 0 : -1}
            onClick={() => setAtivo(i)} onKeyDown={teclas}
            className={`shrink-0 min-h-11 px-3 text-sm font-medium rounded-t-lg border-b-2 ${i === ativo ? "border-acc text-ink" : "border-transparent text-mut hover:text-ink"}`}>
            {s.titulo}
          </button>
        ))}
      </div>
      {separadores.map((s, i) => (
        <div key={s.id} id={`${base}-painel-${i}`} role="tabpanel" aria-labelledby={`${base}-tab-${i}`} hidden={i !== ativo} className="py-4" tabIndex={0}>
          {s.conteudo}
        </div>
      ))}
    </article>
  );
}
