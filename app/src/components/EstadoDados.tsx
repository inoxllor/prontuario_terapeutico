import type { ResultadoCarga } from "../services/dados";
import { dataHoraPT, dataPT } from "../domain/datas";
import type { FichaV1 } from "../types/medicamento";


/** Origem e data dos dados. Nunca apresentar dados antigos como atuais. */
export function EstadoDados({ carga, editadas = 0 }: { carga: Omit<ResultadoCarga, "fichas"> & { fichas: FichaV1[] }; editadas?: number }) {
  const { estado, falhas, copiaDe, obtidoEm, fichas, classificacao } = carga;
  const aviso = estado !== "rede";
  const msg =
    estado === "incompleto" ? `${falhas.length} ficheiro(s) de fichas não foram carregados: a lista de fármacos está incompleta.`
    : estado === "cache" ? `Sem ligação: a mostrar a cópia local das fichas obtida em ${dataHoraPT(copiaDe)}. Pode não incluir as atualizações mais recentes.`
    : `Fichas atualizadas a partir do servidor em ${dataHoraPT(obtidoEm)}.`;
  return (
    <div role="status" data-estado={estado} className={`text-sm px-4 py-2 ${aviso ? "bg-aviso text-aviso-ink font-medium" : "text-mut"}`}>
      {aviso && <span aria-hidden="true">⚠ </span>}
      {msg} <span className="text-mut hidden sm:inline">· {fichas.length} fármacos · {editadas} acrescentados ou editados neste navegador · edição base revista em {dataPT(classificacao.revisaoBase)}</span>
    </div>
  );
}
