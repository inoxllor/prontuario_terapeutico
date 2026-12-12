import { useMemo, type ReactNode } from "react";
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

function Cartao({ titulo, valor, nota, tom = "bg-bg", teste, extra = "" }: { titulo: string; valor?: ReactNode; nota?: ReactNode; tom?: string; teste?: string; extra?: string }) {
  return (
    <div className={`rounded-xl border border-line ${tom} px-4 py-3 ${extra}`} data-testid={teste}>
      <p className="text-xs font-bold uppercase tracking-wide text-mut">{titulo}</p>
      {valor ? <p className={`leading-snug mt-1 ${typeof valor === "string" && valor.length > 90 ? "text-base font-semibold" : "text-lg md:text-xl font-bold"}`}>{valor}</p> : <p className="italic text-mut mt-1" data-vazio="true">{NAO_DISPONIVEL}</p>}
      {nota && <p className="text-sm text-mut mt-1">{nota}</p>}
    </div>
  );
}
const mais = (n: number, o: string, os: string) => (n > 0 ? `+${n} ${n === 1 ? o : os} nas tabelas completas` : undefined);

/**
 * Cartões de consulta rápida da posologia (maquete aprovada pelo RG, 12-12-2026). Cada valor é texto da ficha,
 * sem alterações: a 1.ª linha de cada campo. Sem texto na ficha, mostra o aviso obrigatório; nada é deduzido.
 */
export function CartoesPosologia({ ficha: d, estado }: { ficha: FichaV1; estado: FuncaoRenal }) {
  const adultos = linhasPosologia(d.pos);
  const ped = linhasPosologia(d.ped);
  const ih = linhasPosologia(d.ih);
  const vias = viasDe(d);
  const lista = escaloes(d.ir);
  const hit = estado.r ? escalaoAplicavel(lista, estado.r) : null;
  const ir = d.ir?.trim();
  // Só se destaca um escalão quando corresponde ao doente; caso contrário mostra-se o texto completo da ficha.
  const irLinha = hit ? dividirRotulo(hit.escalao.texto) : null;
  const gr = d.gr?.trim();
  const titulo = (base: string, l?: LinhaPosologia) => (l?.rotulo ? `${base} · ${l.rotulo}` : base);
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-testid="cartoes-posologia">
      {/* Posologia habitual do adulto em destaque (pedido do RG, 12-12-2026). */}
      <div className="rounded-xl border-2 border-acc bg-bg px-4 py-3 lg:col-span-2" data-testid="cartao-adultos">
        <p className="text-xs font-bold uppercase tracking-wide text-acc">{titulo("Adultos", adultos[0])}</p>
        {adultos[0] ? <p className={`leading-snug mt-1 font-bold ${adultos[0].texto.length > 90 ? "text-lg" : "text-xl md:text-2xl"}`}>{adultos[0].texto}</p>
          : <p className="italic text-mut mt-1" data-vazio="true">{NAO_DISPONIVEL}</p>}
        {adultos[1] && <p className="mt-2"><span className="text-mut text-sm">{adultos[1].rotulo ? `${adultos[1].rotulo}: ` : ""}</span><b>{adultos[1].texto}</b></p>}
        <p className="text-sm text-mut mt-1">{vias.vias.length > 0 && <span className="mr-2">{vias.vias.join(" · ")}{vias.deduzidas ? " (vias não validadas)" : ""}</span>}{mais(adultos.length - 2, "indicação", "indicações")}</p>
      </div>
      <Cartao titulo={titulo("Pediatria", ped[0])} valor={ped[0]?.texto} nota={mais(ped.length - 1, "linha", "linhas")} />
      <Cartao teste="cartao-ir" tom="bg-line/60" titulo={hit ? `Insuficiência renal · ${hit.escalao.usaTfg ? "TFGe" : "ClCr"} ${f0(hit.valor)}` : "Insuficiência renal"}
        valor={ir ? (irLinha ? irLinha.texto : ir) : undefined}
        nota={ir && (hit ? <>Escalão do doente{irLinha?.rotulo ? `: ${irLinha.rotulo}` : ""} (da calculadora)</>
          : estado.r && lista.some((e) => e.min !== null)
            ? <span data-testid="cartao-ir-sem-escalao">Para {f0(estado.r.cg)} mL/min (ClCr), nenhum escalão desta ficha corresponde. Isto não significa que o ajuste seja desnecessário: confirmar no RCM.</span>
            : lista.length > 1 ? "Preencha a calculadora para destacar o escalão do doente." : null)} />
      <Cartao tom="bg-g3" titulo={titulo("Insuficiência hepática", ih[0])} valor={ih[0]?.texto} nota={mais(ih.length - 1, "linha", "linhas")} />
      <Cartao titulo="Gravidez" valor={gr || undefined} />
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
      <CalculadoraRenal ir={d.ir} estado={estado} id={ID_CALC} />
    </>
  );
}
