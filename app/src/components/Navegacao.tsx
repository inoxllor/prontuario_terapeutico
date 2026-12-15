import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Rota } from "../hooks/useRota";

interface Seccao { href: string; nome: string; icone: string; ativa: (p: Rota["pagina"]) => boolean; principal: boolean }

const SECCOES: Seccao[] = [
  { href: "#/", nome: "Consultar", icone: "⌕", ativa: (p) => p === "consultar" || p === "ficha", principal: true },
  { href: "#/indices/grupo", nome: "Índices", icone: "☰", ativa: (p) => p === "indices", principal: false },
  { href: "#/interacoes", nome: "Interações", icone: "⇄", ativa: (p) => p === "interacoes", principal: true },
  { href: "#/comparar", nome: "Comparar", icone: "▥", ativa: (p) => p === "comparar", principal: false },
  { href: "#/calculadoras", nome: "Calculadoras", icone: "∑", ativa: (p) => p === "calculadoras", principal: true },
  { href: "#/favoritos", nome: "Favoritos", icone: "★", ativa: (p) => p === "favoritos", principal: true },
  { href: "#/novo", nome: "Adicionar", icone: "+", ativa: (p) => p === "novo" || p === "editar", principal: false },
  { href: "#/dados", nome: "Dados", icone: "⇩", ativa: (p) => p === "dados", principal: false },
];

const rotulo = (s: Seccao, interacoes: number) => (s.href === "#/interacoes" && interacoes ? `${s.nome} (${interacoes})` : s.nome);

/** Separadores no PC (≥ 768 px). No telemóvel ficam escondidos e a navegação passa para a barra inferior. */
export function NavegacaoTopo({ pagina, interacoes }: { pagina: Rota["pagina"]; interacoes: number }) {
  const estilo = (ativo: boolean) => `min-h-11 shrink-0 flex items-center px-3 rounded-t-lg border-b-2 text-sm font-medium no-underline transition-colors ${ativo ? "bg-bg text-ink border-white" : "border-transparent text-white/75 hover:text-white hover:bg-white/10"}`;
  return (
    <nav aria-label="Secções" className="hidden md:flex w-full gap-1 mt-1 overflow-x-auto">
      {SECCOES.map((s) => (
        <a key={s.href} href={s.href} className={estilo(s.ativa(pagina))} aria-current={s.ativa(pagina) ? "page" : undefined}>{rotulo(s, interacoes)}</a>
      ))}
    </nav>
  );
}

/** Barra fixa em baixo no telemóvel: quatro secções principais e "Mais" para as restantes. */
export function NavegacaoInferior({ pagina, interacoes, tema }: { pagina: Rota["pagina"]; interacoes: number; tema?: ReactNode }) {
  const [aberto, setAberto] = useState(false);
  const raiz = useRef<HTMLElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  useEffect(() => setAberto(false), [pagina]);
  useEffect(() => {
    if (!aberto) return;
    const fora = (e: PointerEvent) => { if (!raiz.current?.contains(e.target as Node)) setAberto(false); };
    const esc = (e: KeyboardEvent) => { if (e.key !== "Escape") return; if (raiz.current?.contains(document.activeElement)) botao.current?.focus(); setAberto(false); };
    addEventListener("pointerdown", fora);
    addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", fora); removeEventListener("keydown", esc); };
  }, [aberto]);
  const outras = SECCOES.filter((s) => !s.principal);
  const maisAtivo = outras.some((s) => s.ativa(pagina));
  const item = (ativo: boolean) => `flex-1 min-h-14 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium no-underline ${ativo ? "text-acc" : "text-mut"}`;
  return (
    <nav ref={raiz} aria-label="Secções" className="md:hidden fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg/95 backdrop-blur-md shadow-[0_-8px_24px_rgb(15_23_42_/_0.08)] pb-[env(safe-area-inset-bottom)] print:hidden" data-testid="nav-inferior">
      <div className="flex">
        {SECCOES.filter((s) => s.principal).map((s) => (
          <a key={s.href} href={s.href} className={item(s.ativa(pagina))} aria-current={s.ativa(pagina) ? "page" : undefined}>
            <span aria-hidden="true" className="text-lg leading-none">{s.icone}</span>{rotulo(s, interacoes)}
          </a>
        ))}
        <button ref={botao} type="button" className={item(maisAtivo || aberto)} aria-expanded={aberto} aria-controls="menu-mais" onClick={() => setAberto((a) => !a)}>
          <span aria-hidden="true" className="text-lg leading-none">⋯</span>Mais
        </button>
      </div>
      {/* Depois do botão no DOM: Tab a partir de «Mais» entra no menu (fica visualmente por cima da barra). */}
      {aberto && (
        <ul id="menu-mais" className="absolute bottom-full right-2 mb-2 w-64 rounded-xl border border-line bg-bg shadow-xl py-1">
          {outras.map((s) => (
            <li key={s.href}>
              <a href={s.href} className={`min-h-12 flex items-center gap-3 px-4 no-underline ${s.ativa(pagina) ? "text-acc font-semibold" : "text-ink"}`} aria-current={s.ativa(pagina) ? "page" : undefined}>
                <span aria-hidden="true" className="w-5 text-center">{s.icone}</span>{s.nome}
              </a>
            </li>
          ))}
          {tema && <li className="border-t border-line mt-1 px-4 pt-2 pb-2"><label className="block text-sm text-mut mb-1">Tema{tema}</label></li>}
        </ul>
      )}
    </nav>
  );
}
