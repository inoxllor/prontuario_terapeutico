import { validadaEm } from "../domain/esquema";
import type { FichaApp } from "../types/medicamento";

/**
 * Aviso clínico permanente logo abaixo do cabeçalho (também sai na impressão).
 * Separa revisão interna de validação contra o RCM português em vigor
 * para evitar falsa impressão de validação clínica.
 */
export function AvisoClinico({ fichas }: { fichas: FichaApp[] }) {
  const revisaoInterna = fichas.filter((f) => f.origem === "base" && validadaEm(f)).length;
  return (
    <div role="note" aria-label="Aviso clínico" className="bg-aviso text-aviso-ink border-b border-line print:border print:mb-4" data-testid="aviso-clinico">
      <p className="max-w-6xl mx-auto px-4 py-2 text-sm leading-snug">
        <b><span aria-hidden="true">⚠ </span>Apoio à prescrição: não substitui o RCM.</b>{" "}
        <span data-testid="aviso-rcm">Nenhuma ficha está validada contra o RCM português em vigor.</span>{" "}
        {fichas.length > 0 && (
          <span data-testid="aviso-revisao">
            {revisaoInterna} de {fichas.length} fichas têm revisão interna (não equivale a validação no RCM).{" "}
          </span>
        )}
        <span className="hidden sm:inline print:inline">Confirmar sempre no RCM em vigor antes de prescrever.</span>
      </p>
    </div>
  );
}
