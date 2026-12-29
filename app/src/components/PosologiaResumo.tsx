import type { FichaV1 } from "../types/medicamento";
import type { FuncaoRenal } from "./CalculadoraRenal";
import { viasDe } from "../domain/vias";
import { ResumoPosologia } from "./Posologia";

/**
 * Mantém a lógica clínica e os cartões de consulta rápida já testados no projeto.
 * Esta camada apenas organiza visualmente a secção; não altera os dados da ficha.
 */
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

  return (
    <section
      className="mt-1"
      aria-label="Resumo profissional da posologia"
      data-testid="posologia-resumo-profissional"
    >
      <div className="mb-2 md:mb-4 max-md:-mt-12 max-md:relative flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-lg font-semibold max-md:sr-only">Consulta rápida</h4>
          <p className="text-sm text-mut max-md:hidden">Informação apresentada a partir da ficha do medicamento.</p>
        </div>
        <a
          href="#posologia-completa"
          className="inline-flex min-h-10 items-center rounded-lg border border-line bg-bg px-3 text-sm font-medium text-acc underline-offset-2 hover:underline max-md:border-0 max-md:bg-transparent max-md:shadow-none max-md:px-0 max-md:py-0 max-md:underline"
        >
          Consultar tabelas completas ↓
        </a>
      </div>
      <ResumoPosologia ficha={ficha} estado={estado} />
      <p className="mt-4 border-t border-line pt-3 text-xs text-mut">
        Conteúdo clínico transcrito da ficha. Confirmar sempre no RCM em vigor; a apresentação visual não constitui validação clínica.
      </p>
    </section>
  );
}
