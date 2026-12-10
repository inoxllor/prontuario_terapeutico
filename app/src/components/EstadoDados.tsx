import type { ResultadoCarga } from "../services/dados";

const dataPT = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("pt-PT", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "data desconhecida";

/** Origem e data dos dados. Nunca apresentar dados antigos como atuais. */
export function EstadoDados({ carga }: { carga: ResultadoCarga }) {
  const { estado, falhas, copiaDe, obtidoEm, fichas, classificacao } = carga;
  const aviso = estado !== "rede";
  const msg =
    estado === "incompleto" ? `${falhas.length} ficheiro(s) de fichas não foram carregados: a lista de fármacos está incompleta.`
    : estado === "cache" ? `Sem ligação: a mostrar a cópia local das fichas obtida em ${dataPT(copiaDe)}. Pode não incluir as atualizações mais recentes.`
    : `Fichas atualizadas a partir do servidor em ${dataPT(obtidoEm)}.`;
  return (
    <div role="status" data-estado={estado} className={`text-sm px-4 py-2 ${aviso ? "bg-aviso text-aviso-ink font-medium" : "text-mut"}`}>
      {aviso && <span aria-hidden="true">⚠ </span>}
      {msg} <span className="text-mut">· {fichas.length} fármacos · edição base revista em {classificacao.revisaoBase ?? "—"}</span>
    </div>
  );
}
