/** Ícones de traço da navegação, no mesmo desenho da lupa da pesquisa (os símbolos de texto variavam com o tipo de letra do aparelho). */
const TRACOS = {
  pesquisa: "M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM20 20l-4-4",
  lista: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  trocas: "M4 8h15l-4-4M20 16H5l4 4",
  colunas: "M4 4h16v16H4ZM12 4v16",
  calculadora: "M6 3h12v18H6ZM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01",
  estrela: "m12 4 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8Z",
  mais: "M12 5v14M5 12h14",
  descarregar: "M12 4v11M7 11l5 5 5-5M5 20h14",
  reticencias: "M5 12h.01M12 12h.01M19 12h.01",
} as const;

export type NomeIcone = keyof typeof TRACOS;

export function Icone({ nome }: { nome: NomeIcone }) {
  return (
    <svg aria-hidden="true" className="shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={nome === "reticencias" ? 3 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={TRACOS[nome]} />
    </svg>
  );
}
