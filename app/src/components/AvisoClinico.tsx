import { useState } from "react";
import { validadaEm } from "../domain/esquema";
import type { FichaApp } from "../types/medicamento";

const CHAVE = "prontuario-aviso-lido";
const lido = () => { try { return localStorage.getItem(CHAVE) === "1"; } catch { return false; } };

/**
 * Aviso clínico permanente logo abaixo do cabeçalho (também sai na impressão).
 * Separa revisão interna de validação contra o RCM português em vigor
 * para evitar falsa impressão de validação clínica.
 * Depois de «Li o aviso» fica só a frase principal, com «Ver aviso completo» (D53); na impressão sai sempre completo.
 */
export function AvisoClinico({ fichas, compacto = false }: { fichas: FichaApp[]; compacto?: boolean }) {
  const revisaoInterna = fichas.filter((f) => f.origem === "base" && validadaEm(f)).length;
  const [curto, setCurto] = useState(lido);
  const mudar = (v: boolean) => { setCurto(v); try { if (v) localStorage.setItem(CHAVE, "1"); else localStorage.removeItem(CHAVE); } catch { /* indisponível */ } };
  const Caixa = compacto ? "div" : "aside";  // dentro do conteúdo principal não pode ser uma zona de topo
  const resto = curto ? "hidden print:inline" : "";
  return (
    // Na página inicial (compacto) o mesmo texto fica junto ao campo de pesquisa, sem faixa a toda a largura.
    <Caixa role={compacto ? "note" : undefined} aria-label="Aviso clínico" className={compacto ? "bg-aviso text-aviso-ink rounded-xl mt-4 print:border" : "bg-aviso text-aviso-ink border-b border-line print:border print:mb-4"} data-testid="aviso-clinico">
      <p className={compacto ? "px-4 py-2 text-[13px] leading-snug text-center" : `max-w-6xl mx-auto px-4 text-sm leading-snug ${curto ? "py-1" : "py-2"}`}>
        <b><span aria-hidden="true">⚠ </span>Apoio à prescrição: não substitui o RCM.</b>{" "}
        <span data-testid="aviso-rcm" className={resto}>Nenhuma ficha está validada contra o RCM português em vigor.</span>{" "}
        {fichas.length > 0 && (
          <span data-testid="aviso-revisao" className={resto}>
            {revisaoInterna} de {fichas.length} fichas têm revisão interna (não equivale a validação no RCM).{" "}
          </span>
        )}
        <span className={curto ? "hidden print:inline" : "hidden sm:inline print:inline"}>Confirmar sempre no RCM em vigor antes de prescrever.</span>{" "}
        <button type="button" onClick={() => mudar(!curto)} className="underline font-medium min-h-6 px-1 print:hidden">{curto ? "Ver aviso completo" : "Li o aviso"}</button>
      </p>
    </Caixa>
  );
}
