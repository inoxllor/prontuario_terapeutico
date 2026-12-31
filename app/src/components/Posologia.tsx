import { Fragment, useId, useMemo, useState, type ReactNode } from "react";
import { NAO_DISPONIVEL, type FichaV1 } from "../types/medicamento";
import { viasDe } from "../domain/vias";
import { agruparEscaloes, escaloes, escaloesAplicaveis } from "../domain/renal";
import { dividirRotulo, extrairNotas, linhasPosologia, marcarDoses, MARCA_NOTA, numeroNota, textoNota, partirFrases, separarNota, type LinhaPosologia } from "../domain/posologia";
import { CalculadoraRenal, DoenteEmUso, f0, type FuncaoRenal } from "./CalculadoraRenal";

/**
 * Posologia da ficha em tabelas. O texto mostrado é o da ficha, apenas dividido em colunas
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
const td = "px-2 py-1.5 border-b border-line align-top";
const rotuloLinha = `${td} font-normal text-left md:w-[42%]`;
/** No telemóvel, uma dose curta fica ao lado da indicação; um texto longo passa para baixo, para usar a largura toda. */
const linhaTel = (t: string) => (t.length <= 48 ? "max-md:grid max-md:grid-cols-2" : "max-md:block max-md:[&>th]:border-b-0 max-md:[&>th]:pb-0 max-md:[&>th]:text-mut max-md:[&>td]:pt-0 max-md:[&>*]:block");
/** Tira o «;» que só separava esta situação da seguinte. */
const semSep = (t: string) => t.replace(/\s*;$/, "");

/** Como dividirRotulo, mas aceita indicações mais longas (só muda a apresentação: o texto fica igual). */
function dividirCartao(l?: LinhaPosologia): LinhaPosologia | undefined {
  if (!l || l.rotulo) return l;
  const m = l.texto.match(/^([^:\n]{2,140}?):\s+(\S[\s\S]*)$/);
  if (!m || m[1]!.split("(").length !== m[1]!.split(")").length) return l;
  return { rotulo: m[1]!.trim(), texto: m[2]!.trim() };
}
const junta = (l: LinhaPosologia) => (l.rotulo ? `${l.rotulo}: ${l.texto}` : l.texto);

/** Título de grupo (via, indicação ou população) dentro de uma tabela. */
function Grupo({ children }: { children: ReactNode }) {
  return <tr data-grupo="" className="max-md:block"><th scope="colgroup" colSpan={2} className="max-md:block px-2 py-1 border-b border-line bg-soft text-left text-[13px] font-bold text-acc">{children}</th></tr>;
}

/** Dose de uma indicação: sub-situações depois de «; » («…; graves: 1 g 8/8 h») passam a sub-linha. */
function Dose({ t }: { t: string }) {
  const { texto, nota } = separarNota(t);
  const [p, ...resto] = partirFrases(texto, true);
  return (
    <>
      <Doses t={resto.length ? semSep(p ?? "") : p ?? ""} />
      {resto.map((r, i) => <span key={i} className="block mt-1 pl-2.5 border-l-2 border-line text-[15px]"><Doses t={i < resto.length - 1 ? semSep(r) : r} /></span>)}
      {nota && <Nota t={nota} />}
    </>
  );
}

/**
 * Linha da posologia. Quando todo o texto de um rótulo se divide em situações com rótulo próprio («IV/IM: pneumonia: …;
 * ITU: …»), o rótulo passa a título e cada situação fica na sua linha, recuada: a linha seguinte sem recuo já não é do grupo. As palavras são sempre as da ficha.
 */
function Linhas({ l }: { l: LinhaPosologia }) {
  const { texto, nota } = separarNota(l.texto);
  const partes = l.rotulo ? partirFrases(texto, true).map(dividirRotulo) : [];
  if (partes.length > 1 && partes.every((p) => p.rotulo)) return (
    <>
      <Grupo><Rotulo t={l.rotulo!} /></Grupo>
      {partes.map((p, i) => <tr key={i} className={linhaTel(p.texto)}><th scope="row" className={`${rotuloLinha} pl-6 shadow-[inset_4px_0_var(--line)]`}><Rotulo t={p.rotulo!} /></th><td className={`${td} ${p.texto.length > 48 ? "max-md:pl-6 max-md:shadow-[inset_4px_0_var(--line)]" : ""}`}><Doses t={semSep(p.texto)} />{nota && i === partes.length - 1 && <Nota t={nota} />}</td></tr>)}
    </>
  );
  return l.rotulo
    ? <tr className={linhaTel(l.texto)}><th scope="row" className={rotuloLinha}><Rotulo t={l.rotulo} /></th><td className={td}><Dose t={l.texto} /></td></tr>
    : <tr className="max-md:block"><td colSpan={2} className={`${td} max-md:block`}><Dose t={l.texto} /></td></tr>;
}

function Tabela({ v }: { v?: string }) {
  const { linhas, notas } = comNotas(v);
  return linhas.length
    ? <><table className="w-full border-collapse max-md:block"><tbody className="max-md:block">{linhas.map((l, i) => <Linhas key={i} l={l} />)}</tbody></table><Rodape notas={notas} /></>
    : vazio;
}

const ID_CALC = "calculadora-renal";
const DIALISE = /^(?:em\s+)?(?:hemodiálise|diálise|DPCA|doença renal terminal)/i;
const titulo = "text-lg font-semibold mb-1";

/** Ajuste renal numa só tabela, agrupada por via ou indicação, com o valor do doente escrito à mão ou calculado. */
function Renal({ ir, estado }: { ir?: string; estado: FuncaoRenal }) {
  const { f, r, v, escrever, avisoDireto } = estado;
  const id = useId();
  // Com valores que não se conseguem usar, a calculadora abre para o aviso ficar à vista.
  const [aberta, setAberta] = useState(() => !r && !f && !!(v.age || v.wt || v.scr));
  const lista = useMemo(() => escaloes(ir), [ir]);
  const grupos = useMemo(() => agruparEscaloes(lista), [lista]);
  const hits = f ? escaloesAplicaveis(lista, f) : [];
  // A linha da diálise vem a seguir ao último escalão, mas não se sabe se o doente faz diálise: fica à vista sem ser assinalada.
  const doDoente = new Set(hits.map((h) => h.escalao).filter((e) => !(e.continua && DIALISE.test(e.texto))));
  const comLimite = lista.filter((e) => e.min !== null);
  const usaCl = comLimite.some((e) => !e.usaTfg) || !comLimite.length, usaTf = comLimite.some((e) => e.usaTfg);
  const temTitulos = grupos.some((g) => g.nome);
  const falta = f ? [usaCl && Number.isNaN(f.cg) && "ClCr", usaTf && Number.isNaN(f.tfge) && "TFGe"].filter(Boolean).join(" e ") : "";
  const valores = f ? [!Number.isNaN(f.cg) && `${f0(f.cg)} mL/min (ClCr)`, !Number.isNaN(f.tfge) && `${f0(f.tfge)} (TFGe)`].filter(Boolean).join(" / ") : "";
  const campo = (c: "cl" | "tf", nome: string, x?: number) => campoDireto(id, c, nome, v[c] ?? (r && f === r ? f0(x) : ""), escrever);

  return (
    <section aria-label="Insuficiência renal" data-testid="cartao-ir" className="mt-6 xl:mt-0">
      <h4 className={titulo}>Insuficiência renal</h4>
      {!ir?.trim() ? vazio : (
        <>
          {comLimite.length > 0 && (
            <div className="mb-2 text-sm">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 print:hidden">
                {usaCl && campo("cl", "ClCr", r?.cg)}
                {usaTf && campo("tf", "TFGe", r?.tfge)}
                <button type="button" className="text-acc underline font-medium min-h-11 px-1" aria-expanded={aberta} aria-controls={ID_CALC} onClick={() => setAberta((a) => !a)} data-testid="abrir-calculadora">{aberta ? "Fechar calculadora" : "Calcular"}</button>
              </div>
              <div aria-live="polite">
                {avisoDireto && <p className="mt-1 rounded-lg bg-aviso text-aviso-ink px-3 py-1.5" data-testid="aviso-direto">{avisoDireto}</p>}
                {f && <p className="mt-1 text-mut"><DoenteEmUso estado={estado} /></p>}
                {falta && <p className="mt-1" data-testid="falta-medida">Esta ficha tem escalões por {falta}, que não foi indicada: esses escalões não se destacam.</p>}
                {f && valores && !hits.length && (!falta || comLimite.some((e) => !Number.isNaN(e.usaTfg ? f.tfge : f.cg))) && <p className="mt-1" data-testid="nota-ir">Para {valores}, nenhum escalão de ajuste desta ficha corresponde a este valor. Isto não significa que o ajuste seja desnecessário: confirmar no RCM.</p>}
              </div>
            </div>
          )}
          {aberta && <div id={ID_CALC} className="mb-3 print:hidden"><CalculadoraRenal ir={ir} estado={estado} /></div>}
          <table className="w-full border-collapse max-md:block" data-testid="ir">
            <tbody className="max-md:block">
              {grupos.map((g, n) => (
                <Fragment key={n}>
                  {g.nome ? <Grupo>{g.nome}</Grupo> : temTitulos && n > 0 && <Grupo>Restante texto da ficha</Grupo>}
                  {g.linhas.map(({ escalao, texto }, i) => {
                    const ativo = doDoente.has(escalao) || undefined;
                    const l = dividirRotulo(texto);
                    const marca = ativo && <span className="float-right ml-2 text-xs font-semibold"><span aria-hidden="true">◂ doente</span><span className="sr-only"> (escalão do doente)</span></span>;
                    return l.rotulo
                      ? <tr key={i} data-ativo={ativo} className="max-md:grid max-md:grid-cols-[2fr_3fr]"><th scope="row" className={`${td} font-normal text-left md:w-2/5`}>{l.rotulo}</th><td className={td}>{marca}<Doses t={l.texto} /></td></tr>
                      : <tr key={i} data-ativo={ativo} className="max-md:block"><td colSpan={2} className={`${td} max-md:block`}>{marca}<Frases t={l.texto} /></td></tr>;
                  })}
                </Fragment>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  );
}
function campoDireto(id: string, c: "cl" | "tf", nome: string, valor: string, escrever: FuncaoRenal["escrever"]) {
  return (
    <span key={c} className="inline-flex items-center gap-2">
      <label htmlFor={`${id}-${c}`}>{nome} do doente</label>
      <input id={`${id}-${c}`} name={c === "cl" ? "clcr" : "tfge"} inputMode="decimal" autoComplete="off" value={valor} onChange={(e) => escrever(c, e.target.value)} className="w-20 rounded-lg border border-line px-2 text-base font-semibold text-center" />
      <span className="text-mut">mL/min{c === "tf" ? "/1,73 m²" : ""}</span>
    </span>
  );
}

/** Linha rótulo/conteúdo por baixo das tabelas (fígado, crianças, gravidez). */
function Faixa({ titulo: t, teste, children }: { titulo: string; teste?: string; children: ReactNode }) {
  return (
    <section aria-label={t} data-testid={teste} className="border-t border-line py-2.5 md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:gap-4">
      <h4 className="font-semibold" style={{ fontSize: "1rem" }}>{t}</h4>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/**
 * Posologia numa só vista (proposta v6, escolhida pelo RG a 31-12-2026): adultos e ajuste renal lado a lado e, por baixo,
 * fígado, crianças e gravidez. Substitui a «Consulta rápida» com as «Tabelas completas» repetidas. Nada fica recolhido.
 */
export function Posologia({ ficha: d, estado }: { ficha: FichaV1; estado: FuncaoRenal }) {
  const vias = viasDe(d);
  const gr = d.gr?.trim();
  return (
    <div data-testid="cartoes-posologia">
      <div className="xl:grid xl:grid-cols-[1.25fr_1fr] xl:gap-7 xl:items-start">
        <section aria-label="Adultos" data-testid="cartao-adultos">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h4 className={titulo}>Adultos</h4>
            <p className="text-sm text-mut flex flex-wrap items-center gap-1.5" data-testid="vias">
              <span>Via:</span>{vias.vias.length ? vias.vias.map((v) => <span key={v} className="sev ok">{v}</span>) : <span className="italic" data-vazio="true">{NAO_DISPONIVEL}</span>}
              {vias.deduzidas && <span>(vias não validadas)</span>}
            </p>
          </div>
          <Tabela v={d.pos} />
        </section>
        <Renal ir={d.ir} estado={estado} />
      </div>
      <div className="mt-5">
        <Faixa titulo="Insuficiência hepática" teste="cartao-ih"><Tabela v={d.ih} /></Faixa>
        <Faixa titulo="Crianças" teste="cartao-ped">
          <Tabela v={d.ped} />
          {/\/kg/.test(d.ped ?? "") && <a href="#/calculadoras/dose-peso" className="text-acc underline text-sm inline-block py-1 print:hidden">Calcular dose por peso</a>}
        </Faixa>
        <div className="print:hidden"><Faixa titulo="Gravidez" teste="cartao-gravidez">{gr ? <p className="whitespace-pre-line">{gr}</p> : vazio}</Faixa></div>
      </div>
      <p className="border-t border-line pt-2 text-xs text-mut print:hidden">Texto da ficha, sem alterações; confirmar sempre no RCM em vigor.</p>
    </div>
  );
}
