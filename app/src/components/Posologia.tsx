import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { NAO_DISPONIVEL, type FichaV1 } from "../types/medicamento";
import { viasDe } from "../domain/vias";
import { escaloes, escaloesAplicaveis } from "../domain/renal";
import { dividirRotulo, extrairNotas, linhasPosologia, marcarDoses, MARCA_NOTA, numeroNota, textoNota, partirFrases, separarNota, type LinhaPosologia } from "../domain/posologia";
import { CalculadoraRenal, DoenteEmUso, f0, type FuncaoRenal } from "./CalculadoraRenal";

/**
 * Separador Posologia em tabelas (proposta B). O texto mostrado é o da ficha, apenas dividido em colunas
 * (ver domain/posologia.ts); o escalão renal do doente é destacado a partir da calculadora.
 */

/** Texto da ficha com doses, intervalos e durações a negrito (opção A, 20-12-2026). O texto não muda. */
export function Doses({ t }: { t: string }) {
  // Os sinais das notas de rodapé separam-se primeiro, para não interferirem com a marcação das doses.
  const partes = t.split(new RegExp(`(${MARCA_NOTA.source})`));
  if (partes.length > 1) return <>{partes.map((p, i) => (p && MARCA_NOTA.test(p) ? <SinalNota key={i} n={numeroNota(p)} /> : <Doses key={i} t={p} />))}</>;
  return <>{marcarDoses(t).map((s, i) => (s.dose ? <b key={i} className={`font-semibold text-ink ${s.t.length <= 16 ? "whitespace-nowrap" : ""}`}>{s.t}</b> : s.t))}</>;
}

/** Sinal na linha da dose: há uma nota por baixo da tabela. */
function SinalNota({ n }: { n: number }) {
  return <sup className="whitespace-nowrap font-semibold text-acc" data-testid="sinal-nota"><span className="sr-only"> ver nota </span><span aria-hidden="true">⚠</span>{n}</sup>;
}
function Rodape({ notas }: { notas: string[] }) {
  return notas.length === 0 ? null : (
    <ul className="mt-2 px-2 text-[13px] text-ink space-y-0.5" aria-label="Notas da posologia" data-testid="notas-rodape">
      {notas.map((n, i) => <li key={i}><b className="text-acc"><span aria-hidden="true">⚠</span>{i + 1}</b> {textoNota(n)}</li>)}
    </ul>
  );
}
/** Linhas da posologia com as notas entre parênteses passadas a sinais, e o texto dessas notas. */
function comNotas(v?: string): { linhas: LinhaPosologia[]; notas: string[] } {
  const { textos, notas } = extrairNotas(linhasPosologia(v).map(junta));
  return { linhas: linhasPosologia(textos.join("\n")).map((l) => dividirCartao(l)!), notas };
}

/** Rótulo com quebra de linha permitida depois de «/» («amigdalite/faringite»), para não partir palavras ao meio no telemóvel. */
function Rotulo({ t }: { t: string }) {
  return <>{t.split("/").map((p, i) => <Fragment key={i}>{i > 0 && <>/<wbr /></>}<Doses t={p} /></Fragment>)}</>;
}

/** Nota editorial «[… a confirmar]» em destaque, para não se confundir com a dose. */
function Nota({ t }: { t: string }) {
  return <p className="mt-2 rounded border-l-4 border-[#D69E00] bg-[color-mix(in_srgb,#D69E00_14%,var(--bg))] px-3 py-1.5 text-[13px] text-ink" data-testid="nota-posologia"><span aria-hidden="true">⚠ </span>{t}</p>;
}

/** Parágrafo partido nas frases com rótulo («Recém-nascidos: …», «Hemodiálise: …»), em linhas rótulo/dose. */
function Frases({ t, minusculas = false }: { t: string; minusculas?: boolean }) {
  const { texto, nota } = separarNota(t);
  const partes = partirFrases(texto, minusculas).map(dividirRotulo);
  return (
    <>
      {partes.length === 1 && !partes[0]!.rotulo
        ? <p><Doses t={partes[0]!.texto} /></p>
        : <dl className="divide-y divide-line">
            {partes.map((l, i) => (
              <div key={i} className="py-1 first:pt-0 last:pb-0">
                {l.rotulo && <dt className="inline text-mut">{l.rotulo}: </dt>}
                <dd className="inline"><Doses t={l.texto} /></dd>
              </div>
            ))}
          </dl>}
      {nota && <Nota t={nota} />}
    </>
  );
}

const vazio = <p className="text-mut italic" data-vazio="true">{NAO_DISPONIVEL}</p>;
const th = "text-left text-xs font-semibold text-mut px-2 py-1.5 border-b border-line";
const td = "px-2 py-2 border-b border-line align-top";

function Vias({ ficha }: { ficha: FichaV1 }) {
  const r = viasDe(ficha);
  return (
    <div className="mb-5 flex flex-wrap items-center gap-1.5" data-testid="vias">
      <h4 className="font-semibold mr-1">Vias</h4>
      {r.vias.length
        ? <>
            {r.vias.map((v) => <span key={v} className="sev ok">{v}</span>)}
            {r.deduzidas && <span className="text-xs text-mut">deduzidas da apresentação e posologia desta ficha; não validadas</span>}
          </>
        : vazio}
    </div>
  );
}

function Linha({ l }: { l: LinhaPosologia }) {
  return l.rotulo
    ? <tr><th scope="row" className={`${td} font-normal text-left text-mut w-2/5`}><Rotulo t={l.rotulo} /></th><td className={td}><Frases t={l.texto} minusculas /></td></tr>
    : <tr><td colSpan={2} className={td}><Frases t={l.texto} minusculas /></td></tr>;
}

function Tabela({ titulo, v, cabecalho }: { titulo: string; v?: string; cabecalho?: [string, string] }) {
  // Mesma divisão rótulo/dose da consulta rápida, para as duas vistas não apresentarem a mesma linha de forma diferente.
  const { linhas, notas } = comNotas(v);
  return (
    <section className="mb-5" aria-label={titulo}>
      <h4 className="font-semibold mb-1">{titulo}</h4>
      {linhas.length
        ? <table className="w-full border-collapse">
            {cabecalho && <thead><tr><th scope="col" className={`${th} w-2/5`}>{cabecalho[0]}</th><th scope="col" className={th}>{cabecalho[1]}</th></tr></thead>}
            <tbody>{linhas.map((l, i) => <Linha key={i} l={l} />)}</tbody>
          </table>
        : vazio}
      <Rodape notas={notas} />
    </section>
  );
}

const ID_CALC = "calculadora-renal";
function irCalc() {
  const el = document.getElementById(ID_CALC);
  el?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  el?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
}

function Renal({ ir, estado }: { ir?: string; estado: FuncaoRenal }) {
  const { r } = estado;
  const lista = useMemo(() => escaloes(ir), [ir]);
  const hits = r ? escaloesAplicaveis(lista, r) : [];
  const doDoente = new Set(hits.map((h) => h.escalao));
  const comIntervalo = lista.filter((e) => e.min !== null).sort((a, b) => a.min! - b.min!);
  const ligacao = "text-acc underline min-h-11 inline-flex items-center";

  return (
    <section className="mb-5" aria-label="Insuficiência renal">
      <h4 className="font-semibold mb-1">Insuficiência renal</h4>
      {!ir?.trim() ? vazio : (
        <>
          {comIntervalo.length > 0 && (
            <p data-so-ecra={r ? undefined : ""} className="pt-card-muted px-3 py-2 text-sm flex flex-wrap items-center gap-x-2">
              {r
                ? <span>Doente: <b>ClCr {f0(r.cg)} mL/min</b> · <b>TFGe {f0(r.tfge)}</b> <span className="text-mut">(da calculadora)</span></span>
                : <span className="text-mut">Preencha a calculadora para destacar o escalão do doente.</span>}
              <button type="button" onClick={irCalc} className={ligacao}>{r ? "Alterar valores" : "Abrir calculadora"}</button>
            </p>
          )}
          {comIntervalo.length > 1 && !lista.some((e) => e.contexto) && (
            <div data-so-ecra="" className="flex mt-2 rounded-md overflow-hidden text-xs" aria-hidden="true">
              {comIntervalo.map((e, i) => (
                <div key={i} className={`flex-1 text-center py-1 border-r border-bg last:border-r-0 ${doDoente.has(e) ? "bg-acc text-onacc font-bold" : "bg-soft text-mut"}`}>
                  {dividirRotulo(e.texto).rotulo ?? e.texto}
                </div>
              ))}
            </div>
          )}
          <table className="w-full border-collapse mt-2" data-testid="ir">
            <thead><tr><th scope="col" className={`${th} w-2/5`}>Função renal (mL/min)</th><th scope="col" className={th}>Ajuste</th></tr></thead>
            <tbody>
              {lista.map((e, i) => {
                const l = dividirRotulo(e.texto);
                const ativo = doDoente.has(e);
                const cls = ativo ? "bg-g2 font-semibold" : "";
                const marca = ativo && <span className="sr-only"> (escalão do doente)</span>;
                return l.rotulo
                  ? <tr key={i} className={cls} data-ativo={ativo || undefined}>
                      <th scope="row" className={`${td} font-normal text-left ${ativo ? "shadow-[inset_3px_0_var(--acc)] text-ink font-semibold" : "text-mut"}`}>{e.contexto && <span className="font-semibold text-ink">{e.contexto} · </span>}{l.rotulo}{marca}</th>
                      <td className={td}><Doses t={l.texto} /></td>
                    </tr>
                  : <tr key={i} className={cls} data-ativo={ativo || undefined}><td colSpan={2} className={td}>{e.contexto && <span className="font-semibold text-ink">{e.contexto} · </span>}<Frases t={l.texto} />{marca}</td></tr>;
              })}
            </tbody>
          </table>
          {r && !hits.length && comIntervalo.length > 0 && <p className="mt-2 text-sm" data-testid="nota-ir">Para {f0(r.cg)} mL/min (ClCr) / {f0(r.tfge)} (TFGe), nenhum escalão de ajuste desta ficha corresponde a este valor. Isto não significa que o ajuste seja desnecessário: confirmar no RCM.</p>}
        </>
      )}
    </section>
  );
}

/** Como dividirRotulo, mas aceita indicações mais longas (só muda a apresentação: o texto fica igual). */
function dividirCartao(l?: LinhaPosologia): LinhaPosologia | undefined {
  if (!l || l.rotulo) return l;
  const m = l.texto.match(/^([^:\n]{2,140}?):\s+(\S[\s\S]*)$/);
  if (!m || m[1]!.split("(").length !== m[1]!.split(")").length) return l;
  return { rotulo: m[1]!.trim(), texto: m[2]!.trim() };
}
function Mini({ titulo, children, tom = "bg-bg", teste, nota }: { titulo: string; children: ReactNode; tom?: string; teste?: string; nota?: ReactNode }) {
  return (
    <div className={`pt-card-muted px-4 py-3 text-[15px] leading-normal ${tom}`} data-testid={teste}>
      <p className="text-xs font-bold uppercase tracking-wide text-mut mb-0.5">{titulo}</p>
      {children}
      {nota && <p className="text-[13px] text-mut mt-1">{nota}</p>}
    </div>
  );
}
const valor = (v?: string) => (v ? <p><Doses t={v} /></p> : <p className="italic text-mut" data-vazio="true">{NAO_DISPONIVEL}</p>);
const junta = (l: LinhaPosologia) => (l.rotulo ? `${l.rotulo}: ${l.texto}` : l.texto);
const mais = (n: number, o: string, os: string) => (n > 0 ? `+${n} ${n === 1 ? o : os} nas tabelas completas` : undefined);
const VISIVEIS = 4;

/** Dose de uma indicação: sub-situações depois de «; » («…; graves: 1 g 8/8 h») passam a sub-linha. */
function Dose({ t }: { t: string }) {
  const { texto, nota } = separarNota(t);
  const [p, ...resto] = partirFrases(texto, true);
  return (
    <>
      <Doses t={p ?? ""} />
      {resto.map((r, i) => <span key={i} className="block mt-1 pl-2.5 border-l-2 border-line text-[14.5px]"><Doses t={r} /></span>)}
      {nota && <Nota t={nota} />}
    </>
  );
}

/** Texto longo recolhido a 3 linhas com botão para ver tudo: o texto completo está sempre no DOM, nada é cortado. */
function Recolhivel({ texto, children }: { texto: string; children?: ReactNode }) {
  const [aberto, setAberto] = useState(false);
  const [longo, setLongo] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || aberto) return;
    const medir = () => setLongo(el.scrollHeight > el.clientHeight + 1);
    medir();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(medir);
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [texto, aberto]);
  return (
    <>
      <div ref={ref} className={aberto ? undefined : "max-h-[7em] overflow-hidden"}>{children ?? <p>{texto}</p>}</div>
      {longo && <button type="button" className="text-acc underline text-sm min-h-8" aria-expanded={aberto} onClick={() => setAberto((a) => !a)}>{aberto ? "Ver menos" : "Ver tudo"}</button>}
    </>
  );
}

/**
 * Resumo da posologia (proposta A, escolhida pelo RG a 13-12-2026): tabela indicação/dose dos adultos com a 1.ª linha
 * em destaque e cartões para função renal, função hepática, gravidez e pediatria. Todo o texto é o da ficha, sem
 * alterações; só se divide em «indicação: dose». Sem texto na ficha mostra o aviso obrigatório; nada é deduzido.
 */
export function ResumoPosologia({ ficha: d, estado }: { ficha: FichaV1; estado: FuncaoRenal }) {
  const [todas, setTodas] = useState(false);
  const { linhas: adultos, notas } = comNotas(d.pos);
  const visiveis = todas ? adultos : adultos.slice(0, VISIVEIS);
  const ped = linhasPosologia(d.ped);
  const ih = linhasPosologia(d.ih);
  const vias = viasDe(d);
  const lista = escaloes(d.ir);
  const hits = estado.r ? escaloesAplicaveis(lista, estado.r) : [];
  const ir = d.ir?.trim();
  const temEscaloes = lista.some((e) => e.min !== null);
  const funcoes = [...new Set(hits.map((h) => `${h.usaTfg ? "TFGe" : "ClCr"} ${f0(h.valor)}`))].join(" · ");
  const gr = d.gr?.trim();
  const celula = "px-3 py-2 md:py-2.5 align-top max-md:block max-md:py-0";
  return (
    <div data-testid="cartoes-posologia" className="xl:grid xl:grid-cols-[1.4fr_1fr] xl:gap-4 xl:items-start">
      <div data-testid="cartao-adultos">
        <p className="text-sm text-mut mb-3 flex flex-wrap items-center gap-1.5">
          <span>Via:</span>{vias.vias.length ? vias.vias.map((v) => <span key={v} className="sev ok">{v}</span>) : <span className="italic">{NAO_DISPONIVEL}</span>}
          {vias.deduzidas && <span>(vias não validadas)</span>}
          {ir && <button type="button" onClick={irCalc} className="ml-auto text-acc underline font-medium min-h-8 print:hidden" data-testid="clcr-topo">{estado.r ? `ClCr ${f0(estado.r.cg)} mL/min · alterar` : "Calcular ClCr"}</button>}
          <span className="basis-full max-md:hidden">Texto da ficha, sem alterações; confirmar sempre no RCM em vigor.</span>
        </p>
        <h4 className="sr-only">Adultos</h4>
        {adultos.length
          ? <table className="w-full border-collapse max-md:block">
              <tbody className="max-md:block">
                {visiveis.map((l, i) => (
                  <tr key={i} className={`border-b border-line max-md:block max-md:py-2 ${i === 0 ? "bg-soft" : ""}`}>
                    {l.rotulo
                      ? <><th scope="row" className={`${celula} text-left font-normal text-mut max-md:text-[13px] md:text-[14px] md:w-[36%] ${i === 0 ? "shadow-[inset_4px_0_var(--acc)]" : ""}`}>{l.rotulo}</th>
                          <td className={`${celula} ${i === 0 ? "max-md:shadow-[inset_4px_0_var(--acc)]" : ""}`}><Dose t={l.texto} /></td></>
                      : <td colSpan={2} className={`${celula} ${i === 0 ? "shadow-[inset_4px_0_var(--acc)]" : ""}`}><Dose t={l.texto} /></td>}
                  </tr>
                ))}
              </tbody>
            </table>
          : valor()}
        {adultos.length > VISIVEIS && (
          <button type="button" className="text-acc underline text-sm min-h-10 px-3" aria-expanded={todas} onClick={() => setTodas((t) => !t)}>
            {todas ? "Mostrar menos" : `Mostrar todas (+${adultos.length - VISIVEIS} indicações)`}
          </button>
        )}
        <Rodape notas={notas} />
      </div>
      {/* Proposta B (17-12-2026): no PC largo, renal, hepática, gravidez e pediatria ficam ao lado da tabela de adultos. */}
      <div className="xl:mt-0">
      <div className="grid gap-3 mt-4 md:grid-cols-3 xl:grid-cols-1 xl:mt-0">
        <Mini teste="cartao-ir" tom={hits.length ? "bg-g2" : "bg-bg"} titulo={hits.length ? `Insuficiência renal · ${funcoes}` : "Insuficiência renal"}
          nota={ir && (hits.length ? <DoenteEmUso estado={estado} />
            : estado.r && temEscaloes
              ? <><DoenteEmUso estado={estado} /> <span data-testid="cartao-ir-sem-escalao">Para {f0(estado.r.cg)} mL/min (ClCr), nenhum escalão desta ficha corresponde. Isto não significa que o ajuste seja desnecessário: confirmar no RCM.</span></>
              : lista.length > 1 ? <button type="button" onClick={irCalc} className="text-acc underline min-h-8 text-left">Preencha a calculadora para destacar o escalão do doente.</button> : null)}>
          {/* Todas as regras do escalão do doente, por indicação, e a seguir o texto completo da ficha: nada fica por mostrar. */}
          {hits.length > 0 && (
            <div className="mb-2 pb-2 border-b border-line" data-testid="regras-doente">
              <p className="text-[13px] text-mut">Escalão do doente (da calculadora)</p>
              <ul className="space-y-1">{hits.map((h, i) => <li key={i} className="font-medium">{h.escalao.contexto && <span className="block text-[13px] font-bold text-acc" data-testid="contexto-regra">{h.escalao.contexto}</span>}<Frases t={h.escalao.texto} /></li>)}</ul>
            </div>
          )}
          {ir ? <>{hits.length > 0 && <p className="text-[13px] text-mut">Texto completo da ficha</p>}<Recolhivel texto={ir}><Frases t={ir} /></Recolhivel></> : valor()}
        </Mini>
        <Mini titulo="Insuficiência hepática" nota={mais(ih.length - 1, "linha", "linhas")}>{ih[0] ? <Recolhivel texto={junta(ih[0])}><Frases t={junta(ih[0])} /></Recolhivel> : valor()}</Mini>
        <Mini titulo="Gravidez">{gr ? <Recolhivel texto={gr} /> : valor()}</Mini>
      </div>
      <div className="mt-3">
        <Mini titulo="Pediatria" nota={<>{mais(ped.length - 1, "linha", "linhas")}{ped[0] && /\/kg/.test(d.ped ?? "") && <> <a href="#/calculadoras/dose-peso" className="text-acc underline inline-block py-1 print:hidden">Calcular dose por peso</a></>}</>}>{ped[0] ? <Recolhivel texto={junta(ped[0])}><Frases t={junta(ped[0])} /></Recolhivel> : valor()}</Mini>
      </div>
      </div>
      {/* A calculadora fica logo a seguir às doses, e não no fim das tabelas completas (D53). */}
      <div className="xl:col-span-2 print:hidden"><CalculadoraRenal ir={d.ir} estado={estado} id={ID_CALC} /></div>
    </div>
  );
}

export function Posologia({ ficha: d, estado }: { ficha: FichaV1; estado: FuncaoRenal }) {
  return (
    <>
      <Vias ficha={d} />
      <Tabela titulo="Adultos" v={d.pos} cabecalho={["Situação", "Dose"]} />
      <Renal ir={d.ir} estado={estado} />
      <Tabela titulo="Insuficiência hepática" v={d.ih} />
      <Tabela titulo="Crianças" v={d.ped} />
    </>
  );
}
