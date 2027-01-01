import { useMemo, useState } from "react";
import { NAO_DISPONIVEL, type FichaApp } from "../types/medicamento";
import { dosesDaFicha, pesoValido, PESO_MAX, PESO_MIN, type Conta, type LinhaDose, type SeccaoDose } from "../domain/doseFicha";
import { dividirRotulo } from "../domain/posologia";
import { validadaEm } from "../domain/esquema";
import { AJUDA_NUMERO, lerNumero } from "../domain/numero";
import { nomesDistintos } from "../domain/nomes";
import { JuntarFarmaco } from "./JuntarFarmaco";

/** Princípio ativo + peso → doses da ficha já calculadas, dentro do texto da própria ficha (D67). */

function Valor({ c }: { c: Conta }) {
  if (c.estado === "outro-peso") return <span className="mx-1 text-sm text-mut" data-testid="df-sem-conta" data-estado={c.estado}>[outro peso]</span>;
  if (c.valor === null) {
    const porque = c.estado === "maximo-duvidoso" ? `passaria ${c.maximo}, máximo escrito na ficha`
      : c.estado === "peso-duvidoso" ? "confirmar o escalão de peso na frase" : "valor que a calculadora não lê";
    return <span className="mx-1 rounded bg-soft px-1.5 py-0.5 text-sm text-mut" data-testid="df-sem-conta" data-estado={c.estado}>sem conta: {porque}</span>;
  }
  return (
    <strong className="mx-1 rounded border border-line bg-soft px-1.5 py-0.5 text-acc" data-testid="df-dose" data-estado={c.estado}>
      <span className="sr-only">igual a </span><span className="whitespace-nowrap"><span aria-hidden="true">→ </span>{c.valor}</span>{c.porToma && ` · ${c.porToma}`}
      {c.estado === "limitada" && <span className="font-medium"> (máximo da ficha; a conta dava {c.semLimite})</span>}
    </strong>
  );
}

function Linha({ l }: { l: LinhaDose }) {
  return (
    <li className="py-3" data-testid="df-linha">
      {l.frases.map((f, i) => (
        <p key={i} className={`leading-loose ${i ? "pl-3 border-l-2 border-line" : ""}`}>
          {f.pedacos.map((x, j) => {
            // Só realça o rótulo («Otite: »); o «x» serve para reconhecer um rótulo logo antes da dose.
            const n = j === 0 ? dividirRotulo(`${x.t}x`).rotulo?.length : undefined;
            return <span key={j}>{n ? <><b>{x.t.slice(0, n + 1)}</b>{x.t.slice(n + 1)}</> : x.t}{x.conta && <Valor c={x.conta} />}</span>;
          })}
        </p>
      ))}
      {l.semMaximo && <p className="text-sm font-medium mt-1" data-testid="df-sem-maximo">Esta linha não indica dose máxima: confirmar que o resultado não passa a dose do adulto.</p>}
      {l.maximoNaoLido && <p className="text-sm font-medium mt-1" data-testid="df-maximo-por-ler">Esta linha refere um máximo que a calculadora não aplicou: ler o texto.</p>}
      {l.outroPeso && <p className="text-sm font-medium mt-1" data-testid="df-outro-peso">A ficha refere {l.outroPeso.toLowerCase()}: confirmar que peso usar na conta.</p>}
    </li>
  );
}

const TITULO = { pos: "Posologia", ped: "Crianças" } as const;

export function DoseFicha({ fichas, parcial }: { fichas: FichaApp[]; parcial: boolean }) {
  const [id, setId] = useState("");
  const [peso, setPeso] = useState("");
  const nomes = useMemo(() => nomesDistintos(fichas), [fichas]);
  const f = useMemo(() => fichas.find((x) => x.id === id), [fichas, id]);
  const p = lerNumero(peso);
  const mau = peso.trim() !== "" && !pesoValido(p);
  // Num doente com menos de 40 kg a posologia pediátrica vem primeiro.
  const seccoes = useMemo(() => {
    if (!f || parcial || !pesoValido(p)) return null;
    const S = dosesDaFicha(f, p);
    return p < 40 ? [...S].reverse() : S;
  }, [f, parcial, p]);
  // A secção que corresponde ao peso mostra-se inteira: um adulto nunca vê só as doses por quilo das crianças.
  const inteira = (s: SeccaoDose) => !tem || s === seccoes?.[0];
  const tem = seccoes?.some((s) => s.comDose.length) ?? false;
  const ligacao = f && `#/ficha/${encodeURIComponent(f.id)}`;

  return (
    <div data-testid="dose-ficha">
      <p className="text-sm text-mut mb-3">Escolha o princípio ativo e escreva o peso: cada dose por quilo da ficha aparece com a conta feita. A indicação e a idade são escolhidas por si.</p>
      {parcial || !fichas.length ? <p className="text-mut">A carregar as doses das fichas…</p> : (
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_10rem] md:items-start">
          {f ? (
            <div><p className="text-sm">Princípio ativo</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => setId("")} className="min-h-11 rounded-full border border-line bg-soft px-3" aria-label={`Mudar de fármaco: ${nomes.get(f.id)}`}>{nomes.get(f.id)} ✕</button>
                <span className={`sev ${f.origem === "base" && validadaEm(f) ? "ok" : "s1"}`} data-testid="df-estado">{f.origem !== "base" ? "ficha alterada neste navegador" : validadaEm(f) ? "revisão interna" : "ficha sem revisão"}</span>
              </div>
            </div>
          ) : <JuntarFarmaco id="df-farmaco" rotulo="Princípio ativo" botao="Escolher" aoEscolherDaLista fichas={fichas} nomes={nomes} jaEsta={() => false} juntar={(x) => setId(x.id)} />}
          <label className="text-sm">Peso (kg)
            <input className="mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2 text-base" inputMode="decimal" name="df-peso" value={peso} aria-invalid={mau || undefined} onChange={(e) => setPeso(e.target.value)} />
            {mau && <span className="block mt-1 text-xs font-medium" data-testid="df-peso-mau">{Number.isNaN(p) ? AJUDA_NUMERO : `Peso fora dos limites (${String(PESO_MIN).replace(".", ",")} a ${PESO_MAX} kg).`}</span>}
          </label>
        </div>
      )}
      <div className="pt-card-muted mt-4 p-3 md:p-4" aria-live="polite" data-testid="df-resultado">
        {!seccoes || !f ? <p className="text-mut text-sm">Escolha o princípio ativo e escreva o peso.</p> : <>
          {!tem && <p className="font-medium" data-testid="df-sem-dose">A ficha de {f.dci} não tem dose por quilo de peso.{seccoes.length ? " A posologia da ficha é esta:" : ` Posologia: ${NAO_DISPONIVEL}`}</p>}
          {seccoes.filter((s) => s.comDose.length || inteira(s)).map((s) => (
            <section key={s.campo} className="mt-2" aria-label={TITULO[s.campo]} data-testid={`df-${s.campo}`}>
              <h4 className="font-semibold text-base">{TITULO[s.campo]}{s.comDose.length > 0 && <span className="font-normal text-mut"> · {peso.trim()} kg</span>}</h4>
              <ul className="divide-y divide-line">{s.comDose.map((l, i) => <Linha key={i} l={l} />)}</ul>
              {inteira(s) && s.outras.length > 0 && <ul className="list-disc pl-5 mt-1 space-y-1">{s.outras.map((t, i) => <li key={i}>{t}</li>)}</ul>}
            </section>
          ))}
          {seccoes.some((s) => !inteira(s) && s.outras.length) && (
            <details className="mt-3 text-sm" data-testid="df-outras"><summary className="cursor-pointer text-acc py-2">Resto da posologia da ficha, sem dose por quilo</summary>
              {seccoes.filter((s) => !inteira(s) && s.outras.length).map((s) => <div key={s.campo} className="mt-1"><p className="font-semibold">{TITULO[s.campo]}</p><ul className="list-disc pl-5 space-y-1">{s.outras.map((t, i) => <li key={i}>{t}</li>)}</ul></div>)}
            </details>
          )}
          <p className="text-sm mt-3">A conta não tem em conta a função renal nem a hepática. <a href={ligacao} className="text-acc underline">Abrir a ficha de {f.dci}</a> para os ajustes e as contraindicações.</p>
        </>}
      </div>
      <p className="text-xs text-mut mt-3">Texto da ficha sem alterações; resultados com 3 algarismos significativos, a arredondar à apresentação disponível. Confirmar no RCM. O peso não fica guardado.</p>
    </div>
  );
}
