import { useMemo } from "react";
import { NAO_DISPONIVEL, type FichaV1 } from "../types/medicamento";
import { viasDe } from "../domain/vias";
import { escalaoAplicavel, escaloes } from "../domain/renal";
import { dividirRotulo, linhasPosologia, type LinhaPosologia } from "../domain/posologia";
import { CalculadoraRenal, f0, type FuncaoRenal } from "./CalculadoraRenal";

/**
 * Separador Posologia em tabelas (proposta B). O texto mostrado é o da ficha, apenas dividido em colunas
 * (ver domain/posologia.ts); o escalão renal do doente é destacado a partir da calculadora.
 */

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
    ? <tr><th scope="row" className={`${td} font-normal text-left text-mut w-2/5`}>{l.rotulo}</th><td className={td}>{l.texto}</td></tr>
    : <tr><td colSpan={2} className={td}>{l.texto}</td></tr>;
}

function Tabela({ titulo, v, cabecalho }: { titulo: string; v?: string; cabecalho?: [string, string] }) {
  const linhas = linhasPosologia(v);
  return (
    <section className="mb-5" aria-label={titulo}>
      <h4 className="font-semibold mb-1">{titulo}</h4>
      {linhas.length
        ? <table className="w-full border-collapse">
            {cabecalho && <thead><tr><th scope="col" className={`${th} w-2/5`}>{cabecalho[0]}</th><th scope="col" className={th}>{cabecalho[1]}</th></tr></thead>}
            <tbody>{linhas.map((l, i) => <Linha key={i} l={l} />)}</tbody>
          </table>
        : vazio}
    </section>
  );
}

const ID_CALC = "calculadora-renal";

function Renal({ ir, estado }: { ir?: string; estado: FuncaoRenal }) {
  const { r } = estado;
  const lista = useMemo(() => escaloes(ir), [ir]);
  const hit = r ? escalaoAplicavel(lista, r) : null;
  const comIntervalo = lista.filter((e) => e.min !== null).sort((a, b) => a.min! - b.min!);
  const irCalc = () => document.getElementById(ID_CALC)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const ligacao = "text-acc underline min-h-11 inline-flex items-center";

  return (
    <section className="mb-5" aria-label="Insuficiência renal">
      <h4 className="font-semibold mb-1">Insuficiência renal</h4>
      {!ir?.trim() ? vazio : (
        <>
          {comIntervalo.length > 0 && (
            <p className="rounded-lg bg-soft px-3 text-sm flex flex-wrap items-center gap-x-2">
              {r
                ? <span>Doente: <b>ClCr {f0(r.cg)} mL/min</b> · <b>TFGe {f0(r.tfge)}</b> <span className="text-mut">(da calculadora)</span></span>
                : <span className="text-mut">Preencha a calculadora para destacar o escalão do doente.</span>}
              <button type="button" onClick={irCalc} className={ligacao}>{r ? "Alterar valores" : "Abrir calculadora"}</button>
            </p>
          )}
          {comIntervalo.length > 1 && (
            <div className="flex mt-2 rounded-md overflow-hidden text-xs" aria-hidden="true">
              {comIntervalo.map((e, i) => (
                <div key={i} className={`flex-1 text-center py-1 border-r border-bg last:border-r-0 ${hit?.escalao === e ? "bg-acc text-onacc font-bold" : "bg-soft text-mut"}`}>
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
                const ativo = hit?.escalao === e;
                const cls = ativo ? "bg-g2 font-semibold" : "";
                const marca = ativo && <span className="sr-only"> (escalão do doente)</span>;
                return l.rotulo
                  ? <tr key={i} className={cls} data-ativo={ativo || undefined}>
                      <th scope="row" className={`${td} font-normal text-left ${ativo ? "shadow-[inset_3px_0_var(--acc)] text-ink font-semibold" : "text-mut"}`}>{l.rotulo}{marca}</th>
                      <td className={td}>{l.texto}</td>
                    </tr>
                  : <tr key={i} className={cls} data-ativo={ativo || undefined}><td colSpan={2} className={td}>{l.texto}{marca}</td></tr>;
              })}
            </tbody>
          </table>
          {r && !hit && comIntervalo.length > 0 && <p className="mt-2 text-sm" data-testid="nota-ir">Para {f0(r.cg)} mL/min (ClCr) / {f0(r.tfge)} (TFGe), nenhum escalão de ajuste desta ficha corresponde a este valor. Isto não significa que o ajuste seja desnecessário: confirmar no RCM.</p>}
        </>
      )}
    </section>
  );
}

/**
 * Faixa de apoio à prescrição, fixa no topo da ficha: vias, 1.ª linha da posologia do adulto (texto da ficha, sem alterações)
 * e alerta de ajuste renal. Nada é deduzido: sem texto na ficha, mostra o aviso obrigatório.
 */
export function ResumoPrescricao({ ficha: d, estado, verPosologia }: { ficha: FichaV1; estado: FuncaoRenal; verPosologia: () => void }) {
  const vias = viasDe(d);
  const linhas = linhasPosologia(d.pos);
  const primeira = linhas[0];
  const n = linhas.length;
  const lista = escaloes(d.ir);
  const hit = estado.r ? escalaoAplicavel(lista, estado.r) : null;
  const ir = d.ir?.trim();
  const semAjuste = !!ir && /^sem ajuste\.?$/i.test(ir);
  return (
    <section aria-label="Resumo para prescrição" data-testid="resumo-prescricao"
      className="sticky top-0 z-10 -mx-4 px-4 py-2 mt-3 bg-bg/95 backdrop-blur border-b border-line text-sm">
      <div className="flex flex-wrap items-center gap-1.5">
        {vias.vias.map((v) => <span key={v} className="sev ok">{v}</span>)}
        <span className="font-semibold">{d.dci}</span>
      </div>
      <p className="mt-1">
        <span className="text-mut">Adulto: </span>
        {primeira ? <b>{primeira.rotulo ? `${primeira.rotulo}: ` : ""}{primeira.texto}</b> : <span className="italic text-mut">{NAO_DISPONIVEL}</span>}
        {n > 1 && <span className="text-mut"> (+{n - 1} {n === 2 ? "indicação" : "indicações"})</span>}
      </p>
      {ir && !semAjuste && (
        <button type="button" onClick={verPosologia} className="mt-1 w-full text-left rounded-md bg-g2 px-2 py-1.5 min-h-11">
          <b className="text-acc">⚠ Ajuste renal</b>{" "}
          {hit ? <>para {hit.escalao.usaTfg ? "TFGe" : "ClCr"} {f0(hit.valor)}: <b>{hit.escalao.texto}</b></> : <span>— ver escalões na posologia</span>}
        </button>
      )}
      {semAjuste && <p className="mt-1 text-mut">Insuficiência renal: {ir}</p>}
    </section>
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
      <CalculadoraRenal ir={d.ir} estado={estado} id={ID_CALC} />
    </>
  );
}
