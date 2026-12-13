import { validadaEm } from "../domain/esquema";
import type { FichaApp } from "../types/medicamento";

/** Aviso clínico permanente logo abaixo do cabeçalho (também sai na impressão). */
export function AvisoClinico({ fichas }: { fichas: FichaApp[] }) {
  const validadas = fichas.filter((f) => f.origem === "base" && validadaEm(f)).length;
  return (
    <div role="note" aria-label="Aviso clínico" className="bg-aviso text-aviso-ink border-b border-line print:border print:mb-4" data-testid="aviso-clinico">
      <p className="max-w-6xl mx-auto px-4 py-2 text-sm leading-snug">
        <b><span aria-hidden="true">⚠ </span>Apoio à prescrição: não substitui o RCM.</b>{" "}
        {fichas.length > 0 && <>{validadas} de {fichas.length} fichas validadas pelo revisor. </>}
        <span className="hidden sm:inline print:inline">Confirmar sempre no RCM em vigor antes de prescrever.</span>
      </p>
    </div>
  );
}
