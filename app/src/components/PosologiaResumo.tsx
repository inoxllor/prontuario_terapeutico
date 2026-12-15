import type { ReactNode } from "react";
import { NAO_DISPONIVEL, type FichaV1 } from "../types/medicamento";
import { viasDe } from "../domain/vias";
import { linhasPosologia } from "../domain/posologia";

type Linha = ReturnType<typeof linhasPosologia>[number];

function linhasDe(texto?: string) {
  return linhasPosologia(texto);
}

function CartaoPopulacao({
  titulo,
  linhas,
  teste,
  tom,
}: {
  titulo: string;
  linhas: Linha[];
  teste: string;
  tom: "adultos" | "criancas";
}) {
  return (
    <section
      aria-label={titulo}
      data-testid={teste}
      className="overflow-hidden rounded-xl border border-line bg-bg shadow-sm"
    >
      <header className={`flex items-center gap-3 border-b border-line px-4 py-3 ${tom === "adultos" ? "bg-g3" : "bg-soft"}`}>
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg bg-bg text-acc">
          {tom === "adultos" ? "♙" : "♧"}
        </span>
        <h4 className="font-semibold text-lg">{titulo}</h4>
      </header>
      {linhas.length ? (
        <ul className="divide-y divide-line">
          {linhas.map((linha, i) => {
            const texto = linha.rotulo ? `${linha.rotulo}: ${linha.texto}` : linha.texto;
            const maximo = /máxim[oa]|máx\.?\b/i.test(texto);
            const intervalo = /intervalo|a cada|de \d.*(?:h|minutos|horas)|\b\d+\s*[-–]\s*\d+\s*h\b/i.test(texto);
            return (
              <li key={i} className={`grid gap-1 px-4 py-3 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-start ${maximo ? "bg-g1/60" : ""}`}>
                {linha.rotulo ? (
                  <span className="text-sm font-medium text-mut">{linha.rotulo}</span>
                ) : (
                  <span className="text-sm font-medium text-mut md:sr-only">Informação da ficha</span>
                )}
                <span className={`font-medium leading-relaxed ${maximo ? "font-bold text-ink" : "text-ink"}`}>
                  {linha.texto}
                  {maximo && <span className="ml-2 inline-flex rounded-full bg-g1 px-2 py-0.5 text-xs font-semibold text-ink">Limite indicado na ficha</span>}
                  {intervalo && <span className="ml-2 inline-flex rounded-full bg-g3 px-2 py-0.5 text-xs font-semibold text-ink">Intervalo</span>}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="px-4 py-4 text-sm italic text-mut" data-vazio="true">{NAO_DISPONIVEL}</p>
      )}
    </section>
  );
}

function Painel({
  titulo,
  children,
  tom = "normal",
  teste,
}: {
  titulo: string;
  children: ReactNode;
  tom?: "normal" | "alerta" | "via" | "resumo";
  teste?: string;
}) {
  const estilos = {
    normal: "border-line bg-bg",
    alerta: "border-amber-300 bg-g1/70",
    via: "border-violet-200 bg-g3/70",
    resumo: "border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30",
  };
  return (
    <section className={`rounded-xl border p-4 ${estilos[tom]}`} data-testid={teste}>
      <h4 className="mb-2 flex items-center gap-2 font-semibold text-base">
        {tom === "alerta" ? <span aria-hidden="true">⚠</span> : null}
        {tom === "via" ? <span aria-hidden="true">↗</span> : null}
        {tom === "resumo" ? <span aria-hidden="true">✓</span> : null}
        {titulo}
      </h4>
      <div className="text-sm leading-relaxed">{children}</div>
    </section>
  );
}

function Primeiro({ linhas }: { linhas: Linha[] }) {
  if (!linhas.length) return <span className="italic text-mut">{NAO_DISPONIVEL}</span>;
  const l = linhas[0]!;
  return <span>{l.rotulo ? `${l.rotulo}: ` : ""}{l.texto}</span>;
}

/**
 * Apresentação visual da posologia. Não altera nem completa o texto clínico:
 * adultos, pediatria, precauções e vias são apresentados a partir dos campos da ficha.
 */
export function PosologiaResumo({ ficha }: { ficha: FichaV1 }) {
  const adultos = linhasDe(ficha.pos);
  const criancas = linhasDe(ficha.ped);
  const precaucoes = ficha.prec?.trim();
  const vias = viasDe(ficha);

  return (
    <div className="space-y-4" data-testid="posologia-resumo-profissional">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-mut">Regimes posológicos apresentados conforme o texto registado na ficha.</p>
        <a href="#posologia-completa" className="inline-flex min-h-10 items-center rounded-lg border border-line bg-bg px-3 text-sm font-medium text-acc underline-offset-2 hover:underline">
          Consultar tabelas completas ↓
        </a>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(260px,0.8fr)]">
        <div className="grid min-w-0 gap-4">
          <CartaoPopulacao titulo="Adultos" linhas={adultos} teste="posologia-adultos" tom="adultos" />
          <CartaoPopulacao titulo="Crianças" linhas={criancas} teste="posologia-criancas" tom="criancas" />
        </div>

        <aside className="grid content-start gap-4" aria-label="Informação complementar da posologia">
          <Painel titulo="Alertas e precauções" tom="alerta" teste="posologia-alertas">
            {precaucoes ? <p className="whitespace-pre-line">{precaucoes}</p> : <p className="italic text-mut" data-vazio="true">{NAO_DISPONIVEL}</p>}
          </Painel>

          <Painel titulo="Via de administração" tom="via" teste="posologia-vias">
            {vias.vias.length ? (
              <div className="flex flex-wrap gap-2">
                {vias.vias.map((via) => <span key={via} className="sev ok">{via}</span>)}
              </div>
            ) : <p className="italic text-mut" data-vazio="true">{NAO_DISPONIVEL}</p>}
            {vias.deduzidas && <p className="mt-2 text-xs text-mut">Vias deduzidas da apresentação e posologia desta ficha; não validadas.</p>}
          </Painel>
        </aside>
      </div>

      <Painel titulo="Resumo rápido" tom="resumo" teste="posologia-resumo-rapido">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="min-w-0">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-mut">Adultos</p>
            <p><Primeiro linhas={adultos} /></p>
          </div>
          <div className="min-w-0">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-mut">Crianças</p>
            <p><Primeiro linhas={criancas} /></p>
          </div>
          <div className="min-w-0">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-mut">Precauções</p>
            <p>{precaucoes ? precaucoes.split("\n")[0] : NAO_DISPONIVEL}</p>
          </div>
          <div className="min-w-0">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-mut">Via</p>
            <p>{vias.vias.length ? vias.vias.join(", ") : NAO_DISPONIVEL}</p>
          </div>
        </div>
      </Painel>

      <p className="text-xs text-mut">Conteúdo clínico transcrito da ficha; confirmar sempre no RCM em vigor. A apresentação visual não constitui validação clínica.</p>
    </div>
  );
}
