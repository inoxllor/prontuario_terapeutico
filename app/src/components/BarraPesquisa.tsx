import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { FichaApp } from "../types/medicamento";
import type { Sugestao } from "../services/pesquisa";
import { marcasLimpas } from "../domain/nomes";

interface Props { valor: string; mudar: (v: string) => void; sugerir: (q: string) => Sugestao<FichaApp>[]; abrir: (id: string) => void; nomes: Map<string, string>; grande?: boolean }

/** Campo de pesquisa com sugestões automáticas (combobox acessível: setas, Enter, Escape). */
export function BarraPesquisa({ valor, mudar, sugerir, abrir, nomes, grande = false }: Props) {
  const id = useId();
  const campo = useRef<HTMLInputElement>(null);
  // Página inicial: no computador o cursor já fica no campo; no telemóvel não, para não abrir o teclado sem pedido.
  useEffect(() => { if (grande && matchMedia("(pointer: fine)").matches) campo.current?.focus({ preventScroll: true }); }, [grande]);
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(-1);
  const sugestoes = aberto ? sugerir(valor) : [];
  const escolher = (f: FichaApp) => { setAberto(false); setAtivo(-1); abrir(f.id); };
  const teclas = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && sugestoes.length) { e.preventDefault(); setAberto(true); setAtivo((a) => (a + 1) % sugestoes.length); }
    else if (e.key === "ArrowUp" && sugestoes.length) { e.preventDefault(); setAtivo((a) => (a - 1 + sugestoes.length) % sugestoes.length); }
    else if (e.key === "Enter" && ativo >= 0 && sugestoes[ativo]) { e.preventDefault(); escolher(sugestoes[ativo].ficha); }
    // Uma única sugestão: Enter abre-a, sem ser preciso escolher com a seta.
    else if (e.key === "Enter" && sugestoes.length === 1) { e.preventDefault(); escolher(sugestoes[0]!.ficha); }
    // Enter sem sugestão escolhida: fecha a lista e o teclado do telemóvel para mostrar os resultados filtrados.
    else if (e.key === "Enter") { setAberto(false); setAtivo(-1); if (matchMedia("(pointer: coarse)").matches) e.currentTarget.blur(); }
    // Escape com sugestões abertas só as fecha; o campo type="search" apagaria o texto (e os resultados) por omissão.
    else if (e.key === "Escape") { if (sugestoes.length) e.preventDefault(); setAberto(false); setAtivo(-1); }
  };
  return (
    <div className={`relative w-full ${grande ? "text-left" : ""}`}>
      <label htmlFor="pesquisa" className="sr-only">Pesquisar</label>
      {grande && <svg aria-hidden="true" className="absolute left-5 top-1/2 -translate-y-1/2 text-mut pointer-events-none" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>}
      <input ref={campo} id="pesquisa" type="search" role="combobox" aria-expanded={sugestoes.length > 0} aria-controls={`${id}-lista`} aria-autocomplete="list"
        aria-activedescendant={ativo >= 0 ? `${id}-op-${ativo}` : undefined} value={valor} autoComplete="off"
        onChange={(e) => { mudar(e.target.value); setAberto(true); setAtivo(-1); }} onKeyDown={teclas} onFocus={() => setAberto(true)} onBlur={() => setTimeout(() => setAberto(false), 150)}
        placeholder={grande ? "Pesquisar…" : "DCI, marca, grupo, ATC ou indicação…"}
        // raio em style: a regra global dos campos (fora de camada) sobrepõe-se à classe rounded-full
        style={grande ? { borderRadius: 9999 } : undefined}
        className={grande ? "w-full rounded-full border border-line bg-bg text-ink pl-13 pr-5 h-14 text-[17px] shadow-[0_6px_24px_rgba(17,24,39,.08)]" : "w-full rounded-lg bg-white text-[#141b2b] px-4 py-2.5 text-base"} />
      {sugestoes.length > 0 && (
        <ul id={`${id}-lista`} role="listbox" aria-label="Sugestões" className="absolute z-20 left-0 right-0 mt-1 rounded-xl border border-line bg-bg text-ink shadow-lg overflow-hidden">
          {sugestoes.map(({ ficha: f, trecho, motivo }, i) => (
            <li key={f.id} id={`${id}-op-${i}`} role="option" aria-selected={i === ativo} onMouseDown={(e) => { e.preventDefault(); escolher(f); }}
              className={`px-4 py-2 cursor-pointer ${i === ativo ? "bg-soft" : ""}`}>
              <b>{nomes.get(f.id) ?? f.dci}</b>{motivo ? <span className="block text-sm text-mut">{motivo}</span> : trecho ? <span className="text-sm text-mut line-clamp-2">Indicação: {trecho}</span> : marcasLimpas(f.marcas) && <span className="text-sm text-mut"> · {marcasLimpas(f.marcas)}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
