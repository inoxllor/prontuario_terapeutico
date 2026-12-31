import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { NAO_DISPONIVEL, type Classificacao, type DadosAtc, type FichaApp } from "../types/medicamento";
import { PosologiaResumo } from "./PosologiaResumo";
import { useFuncaoRenal } from "./CalculadoraRenal";
import { validadaEm } from "../domain/esquema";
import { dataPT } from "../domain/datas";
import { HistoricoAlteracoes } from "./HistoricoAlteracoes";
import { itensTexto } from "../domain/listas";
import { nomeAlvo } from "../domain/alvos";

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
              <span key={c}>{i > 0 && ", "}<a className="inline-block py-1 text-acc underline font-mono" href={`https://atcddd.fhi.no/atc_ddd_index/?code=${c}`} target="_blank" rel="noopener noreferrer" title={e.nomes[i]}>{c}</a></span>
            ))}
            <span className="text-mut"> — {dados.fonte.titulo}{dados.fonte.atualizadoEm ? ` (atualizado em ${dataPT(dados.fonte.atualizadoEm)})` : ""}, consultado em {dataPT(dados.fonte.obtidoEm)}
              {e.concordaEma === true && "; confere com a EMA"}{e.concordaEma === false && "; a EMA indica outro código, ver nota"}. Não validado.</span>
            {e.nota && <span className="block text-mut">{e.nota}</span>}
          </>
        : <span className="text-mut italic" data-vazio="true">{NAO_DISPONIVEL}{e?.nota ? ` ${e.nota}` : ""}</span>}
    </div>
  );
}

const SEV = { 3: "s3", 2: "s2", 1: "s1" } as const;
const th = "text-left text-xs font-semibold uppercase tracking-wide text-mut px-2 py-1.5 border-b border-line";
const td = "px-2 py-2 border-b border-line align-top";

/**
 * Secção da monografia como linha de uma folha de referência (proposta B das secções, escolhida pelo RG em
 * 17-12-2026): título à esquerda, conteúdo à direita no PC; sempre visível, sem caixas recolhíveis.
 */
function Secao({ id, titulo, sub, tom, children }: { id: string; titulo: string; sub?: string; tom?: string; children: ReactNode }) {
  return (
    <section id={`sec-${id}`} aria-labelledby={`tit-${id}`} data-secao={id} className="scroll-mt-16 py-4 border-b border-line md:grid md:grid-cols-[13rem_minmax(0,1fr)] md:gap-6">
      <div className="mb-2 md:mb-0">
        <h3 id={`tit-${id}`} className={`font-bold text-base ${tom ?? "text-acc"}`}>{titulo}</h3>
        {sub && <p className="text-[13px] text-mut leading-snug">{sub}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** Texto em lista quando se divide em vários itens (só apresentação; ver domain/listas). */
function Lista({ v }: { v?: string }) {
  const itens = itensTexto(v);
  if (itens.length < 2) return <Texto v={v} />;
  return <ul className="list-disc pl-5 space-y-1 marker:text-mut">{itens.map((t, i) => <li key={i}>{t}</li>)}</ul>;
}

/** Indicações como etiquetas (só apresentação). */
function Etiquetas({ v }: { v?: string }) {
  const itens = itensTexto(v);
  if (itens.length < 2) return <Texto v={v} />;
  return <ul className="flex flex-wrap gap-1.5" aria-label="Indicações">{itens.map((t, i) => <li key={i} className="rounded-lg border border-line bg-bg px-2.5 py-1 text-[15px] leading-snug">{t}</li>)}</ul>;
}

/** Marcas e apresentações: no telemóvel, listas longas ficam em duas linhas com «Ver todas», para a dose aparecer mais cedo. */
function Marcas({ children }: { children: ReactNode }) {
  const [aberto, setAberto] = useState(false);
  const [longo, setLongo] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => { const el = ref.current; if (el && !aberto) setLongo(el.scrollHeight > el.clientHeight + 1); }, [aberto, children]);
  return <><p ref={ref} className={`text-mut mt-1 ${aberto ? "" : "max-md:line-clamp-2 print:line-clamp-none"}`}>{children}</p>
    {(longo || aberto) && <button type="button" className="md:hidden text-acc underline text-sm min-h-8 print:hidden" aria-expanded={aberto} onClick={() => setAberto((v) => !v)}>{aberto ? "Ver menos marcas" : "Ver todas as marcas e apresentações"}</button>}</>;
}

/** Contraindicações por cima da dose. Se não couberem em três linhas (duas no telemóvel), «Ver todas» mostra o resto; o texto completo está sempre na secção própria. */
function Contraindicado({ v }: { v: string }) {
  const [aberto, setAberto] = useState(false);
  const [longo, setLongo] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || aberto) return;
    const medir = () => setLongo(el.scrollHeight > el.clientHeight + 1);
    medir();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(medir);
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [v, aberto]);
  return (
    <div role="note" aria-label="Contraindicações, em resumo" className="mt-3 rounded border-l-4 border-[#b42318] bg-g2 text-ink px-3 py-2 text-[15px] leading-snug print:hidden" data-testid="faixa-ci">
      <p ref={ref} className={aberto ? "whitespace-pre-line" : "line-clamp-2 md:line-clamp-3"}><b>Contraindicações: </b>{v}</p>
      {(longo || aberto) && <button type="button" className="underline font-semibold text-sm min-h-8" aria-expanded={aberto} onClick={() => setAberto((a) => !a)}>{aberto ? "Ver menos" : "Ver todas"}</button>}
    </div>
  );
}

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

const NAV_FICHA = [["posologia", "Posologia"], ["ind", "Indicações"], ["ci", "Contraindicações"], ["int", "Interações"], ["ea", "Reações adversas"], ["prec", "Precauções"], ["pop", "Gravidez e aleitamento"], ["fonte", "Fontes"]] as const;
const SECOES_NAV = NAV_FICHA.map(([id]) => id);

export function Monografia({ ficha: d, classificacao: c, atc, codigo, favorito, alternarFavorito, juntarInteracoes, remover }: Props) {
  const [copiado, setCopiado] = useState(false);
  const [maisAcoes, setMaisAcoes] = useState(false);
  const [secaoAtiva, setSecaoAtiva] = useState("posologia");
  // Depois de um toque na barra, a secção escolhida fica assinalada enquanto a página desliza até ela.
  const escolhidaAte = useRef(0);
  // Assinala na barra de navegação a secção que está à vista (antes ficava sempre «Posologia»).
  useEffect(() => {
    setSecaoAtiva("posologia");
    if (typeof IntersectionObserver === "undefined") return;
    const visiveis = new Map<string, number>();
    const obs = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        const id = e.target.id === "sec-posologia" ? "posologia" : e.target.id.replace(/^sec-/, "");
        if (e.isIntersecting) visiveis.set(id, e.boundingClientRect.top); else visiveis.delete(id);
      }
      const primeira = [...visiveis.entries()].sort((a, b) => a[1] - b[1])[0];
      if (primeira && Date.now() > escolhidaAte.current) setSecaoAtiva(primeira[0]);
    }, { rootMargin: "-15% 0px -55% 0px" });
    for (const id of SECOES_NAV) { const el = document.getElementById(id === "posologia" ? "sec-posologia" : `sec-${id}`); if (el) obs.observe(el); }
    return () => obs.disconnect();
  }, [d.id]);
  // No telemóvel a barra desliza na horizontal: manter visível o separador assinalado.
  const barra = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = barra.current; const a = nav?.querySelector<HTMLElement>('a[aria-current="location"]');
    if (!nav || !a || nav.scrollWidth <= nav.clientWidth) return;
    const alvo = nav.scrollLeft + a.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - a.offsetWidth) / 2;
    nav.scrollTo({ left: Math.max(0, alvo), behavior: "smooth" });
  }, [secaoAtiva]);
  const base = useId();
  const renal = useFuncaoRenal();

  const interacoes = (
    <>
      {d.int.length > 0 && (
        <table className="w-full border-collapse text-sm mb-3" data-testid="tabela-interacoes">
          <thead><tr><th scope="col" className={th}>Fármaco ou classe</th><th scope="col" className={th}>Efeito</th><th scope="col" className={th}>Gravidade</th></tr></thead>
          <tbody>{[...d.int].sort((x, y) => y[2] - x[2]).map((i, n) => (
            <tr key={n}><th scope="row" className={`${td} font-semibold text-left`}>{nomeAlvo(i[0])}</th><td className={td}>{i[1]}</td><td className={td}><span className={`sev ${SEV[i[2]]}`}>{GRAV[i[2]]}</span></td></tr>
          ))}</tbody>
        </table>
      )}
      {d.intx && <Lista v={d.intx} />}
      {!d.intx && d.int.length === 0 && <Texto />}
      <p className="text-sm text-mut mt-3 print:hidden">Só estão listadas as interações registadas nesta ficha. A ausência de uma interação não garante que não exista.</p>
    </>
  );
  const fonte = (
    <>
      <Bloco titulo="Fonte documental" v={d.fonte} />
      <div className="mb-4"><h4 className="font-semibold mb-1">RCM</h4>{d.rcm ? <a href={d.rcm} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 text-acc underline">RCM deste medicamento ↗</a> : <Texto />}</div>
      {d.notas && <Bloco titulo="Notas" v={d.notas} />}
      <div className="mb-4" data-testid="versao-ficha">
        <h4 className="font-semibold mb-1">Versão da ficha</h4>
        {d.origem !== "base" ? <p className="text-sm">Cópia local deste navegador (as versões só se registam na edição publicada).</p>
          : !d.versao ? <Texto />
          : d.versao.pendente ? <p className="text-sm">Versão {d.versao.numero}: <b>alteração ainda não registada</b> (data e autor por registar).</p>
          : <p className="text-sm">Versão {d.versao.numero}{d.versao.em ? ` · ${dataPT(d.versao.em)}` : ""}{d.versao.autor ? ` · autor: ${d.versao.autor}` : ""}. Alterações anteriores no histórico do repositório (git).</p>}
      </div>
      <HistoricoAlteracoes id={d.id} />
      <p className="flex flex-wrap gap-3 text-sm">
        <a className="inline-flex items-center min-h-11 text-acc underline" href="https://extranet.infarmed.pt/INFOMED-fo/" target="_blank" rel="noopener noreferrer">Pesquisar no Infomed ↗</a>
        <a className="inline-flex items-center min-h-11 text-acc underline" href={`https://extranet.infarmed.pt/fnm-fo/#/FichaMedicamento/${encodeURIComponent(d.dci.split(/[ (+]/)[0] ?? d.dci)}`} target="_blank" rel="noopener noreferrer">Formulário Nacional ↗</a>
      </p>
    </>
  );
  const sub = (codigo && c.subs[codigo]) || d.sub;
  const acao = "min-h-11 rounded-lg border border-line px-3 text-sm flex items-center no-underline text-ink";

  return (
    <article aria-labelledby={`${base}-titulo`} className="space-y-4">
      {/* Topo compacto (proposta A, escolhida pelo RG a 13-12-2026): caminho, nome, marcas e apresentações, ações. */}
      <p className="pt-eyebrow"><a href="#/grupo" className="text-acc underline">← Lista</a>
        <span aria-hidden="true"> · </span><span title={c.grupos[String(d.grupo)]}><b className="text-acc">{d.grupo}</b><span className={codigo ? "hidden md:inline" : undefined}> {c.grupos[String(d.grupo)]}</span></span>{sub && <> › {codigo && <b className="text-acc">{codigo}</b>} {sub}</>}</p>
      {d.grupo === 22 && (
        <p role="note" className="mt-3 rounded-lg border-l-4 border-current bg-aviso text-aviso-ink px-3 py-2 text-sm font-semibold" data-testid="aviso-sem-aim">
          Sem AIM em Portugal/UE: não é um medicamento autorizado. Informação de investigação e toxicologia; doses só de protocolos de ensaio.
        </p>
      )}
      <div className="flex flex-wrap items-start gap-2" data-testid="cabecalho-ficha">
        <h2 id={`${base}-titulo`} className="flex-1 font-bold" style={{ overflowWrap: "break-word" }}>{d.dci}</h2>
        <div className="ml-auto flex shrink-0 gap-2 print:hidden">
          <button type="button" onClick={alternarFavorito} aria-pressed={favorito} aria-label="Favorito" title="Favorito" className={`${acao} justify-center text-lg`} data-testid="favorito">{favorito ? "★" : "☆"}</button>
          {d.rcm && <a href={d.rcm} target="_blank" rel="noopener noreferrer" className={`${acao} font-semibold`}>RCM ↗</a>}
          <button type="button" className={`${acao} justify-center text-lg`} aria-label={maisAcoes ? "Menos ações" : "Mais ações"} title="Mais ações" aria-expanded={maisAcoes} aria-controls={`${base}-acoes`} onClick={() => setMaisAcoes((v) => !v)}>⋯</button>
        </div>
      </div>
      <div id={`${base}-acoes`} className={`${maisAcoes ? "flex" : "hidden"} flex-wrap gap-2 print:hidden`} data-testid="mais-acoes">
        <button type="button" onClick={juntarInteracoes} className={acao}>Juntar às interações</button>
        <a href={`#/comparar?ids=${encodeURIComponent(d.id)}`} className={acao}>Comparar</a>
        <button type="button" className={acao} onClick={() => navigator.clipboard?.writeText(d.dci).then(() => setCopiado(true), () => {})}>{copiado ? "DCI copiada" : "Copiar DCI"}</button>
        <button type="button" className={acao} onClick={() => window.print()}>Imprimir</button>
        <a href={`#/editar/${encodeURIComponent(d.id)}`} className={acao}>Editar</a>
        {d.origem !== "base" && <button type="button" onClick={remover} className={acao}>{d.origem === "editado" ? "Repor versão base" : "Remover"}</button>}
      </div>
      {(d.marcas || d.apres) && <Marcas>{d.marcas}{d.marcas && d.apres && <span aria-hidden="true"> · </span>}{d.apres && <span className="text-[15px]">{d.apres}</span>}</Marcas>}
      <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span role="note" className={`rounded-full px-3 py-0.5 ${d.origem === "base" && validadaEm(d) ? "bg-g3" : "bg-aviso text-aviso-ink"}`} data-testid="estado-validacao">
          {d.origem === "base" && validadaEm(d) ? <>✓ <b>validada pelo {d.revisor}</b> em {dataPT(d.validada!)}<span className="hidden md:inline"> · confirmar no RCM em vigor</span></>
            : d.origem === "base" ? <>Estado: <b>não validada</b> contra o RCM em vigor · confirmar no RCM</>
            : <>Estado: <b>introduzida pelo utilizador</b> neste navegador{d.atualizado ? ` em ${dataPT(d.atualizado)}` : ""}; não validada</>}
        </span>
        {atc?.fichas[d.id]?.codigos.length ? <span className="rounded-full bg-soft px-3 py-0.5 max-md:hidden" title="Não validado; fonte em «Fonte e histórico»">ATC <span className="font-mono">{atc.fichas[d.id]!.codigos.join(", ")}</span></span> : null}
      </p>
      {d.ci?.trim() && <Contraindicado key={d.id} v={d.ci} />}
      {/* Posologia primeiro e sempre visível, numa só vista (D63). */}
      <nav ref={barra} aria-label="Navegar na ficha" className="mt-4 -mx-4 px-4 md:mx-0 md:px-0 overflow-x-auto">
        <ul className="flex w-max gap-2 text-sm">
          {NAV_FICHA.map(([id, label]) => (
            <li key={id}><a href={id === "posologia" ? "#sec-posologia" : `#sec-${id}`} aria-current={secaoAtiva === id ? "location" : undefined}
              onClick={() => { escolhidaAte.current = Date.now() + 1000; setSecaoAtiva(id); }}
              className={secaoAtiva === id
                ? "inline-flex min-h-11 items-center px-3 no-underline focus-visible:outline-2 border-b-2 border-acc text-acc font-semibold"
                : "inline-flex min-h-11 items-center px-3 no-underline focus-visible:outline-2 border-b-2 border-transparent text-mut font-semibold hover:text-ink hover:border-line"}>{label}</a></li>
          ))}
        </ul>
      </nav>
      <section id="sec-posologia" aria-labelledby={`${base}-pos`} data-testid="posologia" className="scroll-mt-24 mt-4 pt-card p-3 md:px-6 md:py-5">
        <h3 id={`${base}-pos`} className="text-2xl font-bold max-md:sr-only">Posologia</h3>
        <PosologiaResumo ficha={d} estado={renal} />
      </section>
      <div className="mt-6 border-t border-line" data-testid="folha-referencia">
        <Secao id="ind" titulo="Indicações"><Etiquetas v={d.ind} /></Secao>
        <Secao id="ci" titulo="⚠ Contraindicações"><Lista v={d.ci} /></Secao>
        <Secao id="int" titulo="Interações" sub="clinicamente relevantes, registadas nesta ficha">{interacoes}</Secao>
        <Secao id="ea" titulo="Reações adversas"><Lista v={d.ea} /></Secao>
        <Secao id="prec" titulo="Precauções"><Lista v={d.prec} /></Secao>
        <Secao id="pop" titulo="Gravidez e aleitamento"><div className="grid gap-4 sm:grid-cols-2"><Bloco titulo="Gravidez" v={d.gr} /><Bloco titulo="Aleitamento" v={d.al} /></div></Secao>
        <Secao id="fonte" titulo="Fonte e histórico"><Atc id={d.id} dados={atc} /><div className="mt-3">{fonte}</div></Secao>
      </div>
    </article>
  );
}
