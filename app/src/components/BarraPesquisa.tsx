import { useId, useState, type KeyboardEvent } from "react";
import type { FichaApp } from "../types/medicamento";

interface Props { valor: string; mudar: (v: string) => void; sugerir: (q: string) => FichaApp[]; abrir: (id: string) => void }

/** Campo de pesquisa com sugestões automáticas (combobox acessível: setas, Enter, Escape). */
export function BarraPesquisa({ valor, mudar, sugerir, abrir }: Props) {
  const id = useId();
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(-1);
  const sugestoes = aberto ? sugerir(valor) : [];
  const escolher = (f: FichaApp) => { setAberto(false); setAtivo(-1); abrir(f.id); };
  const teclas = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && sugestoes.length) { e.preventDefault(); setAberto(true); setAtivo((a) => (a + 1) % sugestoes.length); }
    else if (e.key === "ArrowUp" && sugestoes.length) { e.preventDefault(); setAtivo((a) => (a - 1 + sugestoes.length) % sugestoes.length); }
    else if (e.key === "Enter" && ativo >= 0 && sugestoes[ativo]) { e.preventDefault(); escolher(sugestoes[ativo]); }
    // Enter sem sugestão escolhida: fecha a lista e o teclado do telemóvel para mostrar os resultados filtrados.
    else if (e.key === "Enter") { setAberto(false); setAtivo(-1); if (matchMedia("(pointer: coarse)").matches) e.currentTarget.blur(); }
    else if (e.key === "Escape") { setAberto(false); setAtivo(-1); }
  };
  return (
    <div className="relative w-full">
      <label htmlFor="pesquisa" className="sr-only">Pesquisar</label>
      <input id="pesquisa" type="search" role="combobox" aria-expanded={sugestoes.length > 0} aria-controls={`${id}-lista`} aria-autocomplete="list"
        aria-activedescendant={ativo >= 0 ? `${id}-op-${ativo}` : undefined} value={valor} autoComplete="off"
        onChange={(e) => { mudar(e.target.value); setAberto(true); setAtivo(-1); }} onKeyDown={teclas} onFocus={() => setAberto(true)} onBlur={() => setTimeout(() => setAberto(false), 150)}
        placeholder="DCI, marca, grupo, ATC ou indicação…" className="w-full rounded-lg bg-white text-[#141b2b] px-4 py-2.5 text-base" />
      {sugestoes.length > 0 && (
        <ul id={`${id}-lista`} role="listbox" aria-label="Sugestões" className="absolute z-20 left-0 right-0 mt-1 rounded-xl border border-line bg-bg text-ink shadow-lg overflow-hidden">
          {sugestoes.map((f, i) => (
            <li key={f.id} id={`${id}-op-${i}`} role="option" aria-selected={i === ativo} onMouseDown={(e) => { e.preventDefault(); escolher(f); }}
              className={`px-4 py-2 cursor-pointer ${i === ativo ? "bg-soft" : ""}`}>
              <b>{f.dci}</b>{f.marcas && <span className="text-sm text-mut"> · {f.marcas}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
