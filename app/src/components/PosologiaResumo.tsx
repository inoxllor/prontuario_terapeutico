import type { FichaV1 } from "../types/medicamento";
import type { FuncaoRenal } from "./CalculadoraRenal";
import { viasDe } from "../domain/vias";
import { Posologia } from "./Posologia";

/** Posologia da ficha ou, sem nenhum texto de posologia, o aviso de que não é possível indicar uma dose. */
export function PosologiaResumo({
  ficha,
  estado,
}: {
  ficha: FichaV1;
  estado: FuncaoRenal;
}) {
  const temDadosPosologia = [ficha.pos, ficha.ir, ficha.ih, ficha.ped].some((valor) => Boolean(valor?.trim()));

  if (!temDadosPosologia) {
    const vias = viasDe(ficha);
    return (
      <section
        className="mt-4 rounded-xl border border-line bg-g1 p-4 md:p-5 text-ink"
        aria-label="Posologia não disponível"
        data-testid="posologia-indisponivel"
        role="note"
      >
        {vias.vias.length > 0 && (
          <div className="mb-3 flex flex-wrap items-center gap-1.5" data-testid="vias">
            <h4 className="font-semibold mr-1">Vias</h4>
            {vias.vias.map((v) => <span key={v} className="sev ok">{v}</span>)}
            {vias.deduzidas && <span className="text-xs text-mut">não validadas</span>}
          </div>
        )}
        <h4 className="font-bold text-base">Posologia não disponível nesta ficha</h4>
        <p className="mt-1 text-sm leading-relaxed">
          Não existem dados de posologia registados para adultos, insuficiência renal, insuficiência hepática ou pediatria.
          Não é possível indicar uma dose com base nesta ficha.
        </p>
        <p className="mt-2 text-sm font-medium">
          Consulte o RCM em vigor e os protocolos locais antes de prescrever.
          {ficha.rcm && <> <a href={ficha.rcm} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Abrir RCM ↗</a></>}
        </p>
      </section>
    );
  }

  return <Posologia ficha={ficha} estado={estado} />;
}
