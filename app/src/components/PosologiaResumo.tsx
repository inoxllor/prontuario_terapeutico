import type { FichaV1 } from "../types/medicamento";
import type { FuncaoRenal } from "./CalculadoraRenal";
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
    return (
      <section
        className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 md:p-5 text-slate-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100"
        aria-label="Posologia não disponível"
        data-testid="posologia-indisponivel"
        role="note"
      >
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
      className="mt-4 rounded-xl border border-line bg-bg p-3 md:p-5 shadow-sm"
      aria-label="Resumo profissional da posologia"
      data-testid="posologia-resumo-profissional"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-lg font-semibold">Consulta rápida</h4>
          <p className="text-sm text-mut">Informação apresentada a partir da ficha do medicamento.</p>
        </div>
        <a
          href="#posologia-completa"
          className="inline-flex min-h-10 items-center rounded-lg border border-line bg-bg px-3 text-sm font-medium text-acc underline-offset-2 hover:underline"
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
