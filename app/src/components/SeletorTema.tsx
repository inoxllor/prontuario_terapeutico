import { TEMAS } from "../hooks/useTema";

/** Seletor dos 12 temas (iguais aos da v1). No PC fica no cabeçalho; no telemóvel no menu «Mais» (proposta A, 13-12-2026). */
export function SeletorTema({ tema, setTema, className }: { tema: string; setTema: (t: string) => void; className: string }) {
  return (
    <select value={tema} onChange={(e) => setTema(e.target.value)} aria-label="Tema de cores" className={className}>
      <option value="auto">◐ Automático</option>
      <optgroup label="Claros">{TEMAS.claros.map(([v, n]) => <option key={v} value={v}>☀ {n}</option>)}</optgroup>
      <optgroup label="Escuros">{TEMAS.escuros.map(([v, n]) => <option key={v} value={v}>☾ {n}</option>)}</optgroup>
    </select>
  );
}
