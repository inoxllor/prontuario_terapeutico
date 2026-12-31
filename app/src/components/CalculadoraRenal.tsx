import { useEffect, useMemo, useState } from "react";
import { AJUDA_NUMERO, lerNumero } from "../domain/numero";
import { calcularRenal, valorImplausivel, type DadosRenais, type FuncaoDoDoente } from "../domain/renal";

/**
 * Valores no mesmo formato e na mesma chave da v1. Ficam só na sessão do separador (sessionStorage): os dados de um
 * doente não podem aplicar-se ao seguinte sem se dar por isso. O que versões anteriores guardavam é apagado.
 */
interface ValoresV1 { age?: string; sex?: string; wt?: string; ht?: string; scr?: string; u?: string; wm?: string; r1?: boolean; cl?: string; tf?: string }
const CHAVE = "prontuario-renal";
const inteiroOuDecimal = (x: number) => (Math.round(x) % 5 === 0 && Math.round(x) > x ? Math.floor(x * 10) / 10 : Math.round(x));
/** Inteiro arredondado, exceto quando isso passava um limite de escalão (múltiplos de 5): 29,6 não pode aparecer como «30» ao lado da regra «15–29» (D58). */
export const f0 = (x?: number) => (x !== undefined && Number.isFinite(x) ? inteiroOuDecimal(x).toLocaleString("pt-PT") : "—");
const f1 = (x?: number) => (x !== undefined && Number.isFinite(x) ? x.toLocaleString("pt-PT", { maximumFractionDigits: 1 }) : "—");

function ler(): ValoresV1 { try { localStorage.removeItem(CHAVE); return JSON.parse(sessionStorage.getItem(CHAVE) || "{}") || {}; } catch { return {}; } }

export function paraDados(v: ValoresV1): DadosRenais {
  return {
    idade: lerNumero(v.age), sexo: v.sex === "F" ? "F" : "M", peso: lerNumero(v.wt), altura: lerNumero(v.ht) || undefined,
    creatinina: lerNumero(v.scr), unidade: v.u === "umol" ? "umol" : "mg",
    modoPeso: v.wm === "tbw" || v.wm === "ibw" || v.wm === "adj" ? v.wm : "auto", arredondar: !!v.r1,
  };
}

const campo = "mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2 text-base";

export type ValoresRenais = ValoresV1;

/** Um campo escrito que não se consegue ler não pode ser tratado como vazio (a altura, por exemplo, muda o peso usado). */
const naoLido = (v: ValoresV1) => [v.age, v.wt, v.ht, v.scr].some((x) => x?.trim() && Number.isNaN(lerNumero(x)));

/** ClCr ou TFGe escrita diretamente (1–250 mL/min); fora disso não se usa. */
export const AVISO_DIRETO = "Escreva um valor entre 1 e 250 mL/min.";
const direto = (x?: string): number => { const n = lerNumero(x); return n >= 1 && n <= 250 ? n : NaN; };
const haDireto = (v: ValoresV1) => !!(v.cl?.trim() || v.tf?.trim());

/** Estado da calculadora, partilhado entre a tabela de escalões da posologia e a própria calculadora. */
export function useFuncaoRenal() {
  const [v, setV] = useState<ValoresV1>(ler);
  useEffect(() => { try { sessionStorage.setItem(CHAVE, JSON.stringify(v)); } catch { /* indisponível */ } }, [v]);
  const r = useMemo(() => (naoLido(v) ? null : calcularRenal(paraDados(v))), [v]);
  const limpar = () => setV({});
  // Função renal em uso: a escrita diretamente ou a calculada, nunca as duas (cada uma apaga a outra).
  const f = useMemo<FuncaoDoDoente | null>(() => {
    if (!haDireto(v)) return r;
    const x = { cg: direto(v.cl), tfge: direto(v.tf) };
    return Number.isNaN(x.cg) && Number.isNaN(x.tfge) ? null : x;
  }, [v, r]);
  const avisoDireto = [v.cl, v.tf].some((x) => x?.trim() && Number.isNaN(direto(x))) ? AVISO_DIRETO : null;
  const escrever = (campo: "cl" | "tf", x: string) => setV((o) => ({ cl: o.cl, tf: o.tf, [campo]: x }));
  return { v, setV, r, f, escrever, avisoDireto, limpar };
}

/** Dados do doente em uso, para se confirmar que são os do doente atual. */
export function DoenteEmUso({ estado: { v, limpar } }: { estado: FuncaoRenal }) {
  if (haDireto(v)) return (
    <span data-testid="doente-em-uso">Valor escrito: {[v.cl?.trim() && `ClCr ${v.cl.trim()} mL/min`, v.tf?.trim() && `TFGe ${v.tf.trim()} mL/min/1,73 m²`].filter(Boolean).join(" · ")}.{" "}
      <button type="button" onClick={limpar} className="text-acc underline min-h-8 font-medium">Novo doente</button></span>
  );
  return (
    <span data-testid="doente-em-uso">Doente: {v.age} anos, {v.sex === "F" ? "feminino" : "masculino"}, {v.wt} kg{v.ht ? `, ${v.ht} cm` : ""}, creatinina {v.scr} {v.u === "umol" ? "µmol/L" : "mg/dL"}.{" "}
      <button type="button" onClick={limpar} className="text-acc underline min-h-8 font-medium">Novo doente</button></span>
  );
}
export type FuncaoRenal = ReturnType<typeof useFuncaoRenal>;

export function CalculadoraRenal({ ir, estado, id, nivel: Titulo = "h4" }: { ir?: string; estado: FuncaoRenal; id?: string; nivel?: "h3" | "h4" }) {
  const { v, setV, r } = estado;
  const aviso = naoLido(v) ? AJUDA_NUMERO : valorImplausivel(paraDados(v));
  const set = (k: keyof ValoresV1) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setV((o) => ({ ...o, cl: undefined, tf: undefined, [k]: e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  return (
    <div id={id} className="mt-4 rounded-xl border border-line p-4 scroll-mt-4" data-testid="calc-renal">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <Titulo className="font-semibold">Calculadora da função renal</Titulo>
        <button type="button" onClick={estado.limpar} className="min-h-11 rounded-lg border border-line px-3 text-sm font-medium">Novo doente</button>
      </div>
      {ir && <p className="text-sm text-mut mb-3">O escalão correspondente fica destacado na tabela «Insuficiência renal».</p>}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
        <label>Idade (anos)<input className={campo} inputMode="decimal" value={v.age ?? ""} onChange={set("age")} name="idade" /></label>
        <label>Sexo<select className={campo} value={v.sex === "F" ? "F" : "M"} onChange={set("sex")} name="sexo"><option value="M">Masculino</option><option value="F">Feminino</option></select></label>
        <label>Peso (kg)<input className={campo} inputMode="decimal" value={v.wt ?? ""} onChange={set("wt")} name="peso" /></label>
        <label>Altura (cm, opcional)<input className={campo} inputMode="decimal" value={v.ht ?? ""} onChange={set("ht")} name="altura" /></label>
        <label>Creatinina sérica<input className={campo} inputMode="decimal" value={v.scr ?? ""} onChange={set("scr")} name="creatinina" /></label>
        <label>Unidade<select className={campo} value={v.u === "umol" ? "umol" : "mg"} onChange={set("u")} name="unidade"><option value="mg">mg/dL</option><option value="umol">µmol/L</option></select></label>
        <label>Peso no Cockcroft-Gault<select className={campo} value={v.wm ?? "auto"} onChange={set("wm")} name="modo-peso"><option value="auto">Automático</option><option value="tbw">Peso real</option><option value="ibw">Peso ideal</option><option value="adj">Peso ajustado</option></select></label>
        <label className="flex items-center gap-2 min-h-11 col-span-2 sm:col-span-1"><input type="checkbox" checked={!!v.r1} onChange={set("r1")} className="size-5 shrink-0" /> Arredondar Cr &lt;1,0 para 1,0 mg/dL</label>
      </div>
      <div className="mt-4" data-testid="resultado-renal" aria-live="polite">
        {!r && aviso ? <p className="rounded-lg bg-aviso text-aviso-ink px-3 py-2 text-sm" data-testid="renal-aviso">{aviso}</p> : !r ? <p className="text-mut text-sm">Introduza valores válidos. Esta calculadora utiliza equações para adultos (18–120 anos); não se destina a crianças, gravidez ou lesão renal aguda.</p> : (
          <>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-lg bg-soft p-3"><dt className="text-sm text-mut">ClCr (Cockcroft-Gault)</dt><dd className="text-2xl font-bold" data-testid="cg">{f0(r.cg)}</dd><dd className="text-xs text-mut">mL/min · {r.motivoPeso}, {f1(r.pesoUsado)} kg</dd></div>
              <div className="rounded-lg bg-soft p-3"><dt className="text-sm text-mut">TFGe (CKD-EPI 2021)</dt><dd className="text-2xl font-bold" data-testid="tfge">{f0(r.tfge)}</dd><dd className="text-xs text-mut">mL/min/1,73 m² · estádio {r.estadio}</dd></div>
              {r.tfgeAbsoluta !== undefined && <div className="rounded-lg bg-soft p-3"><dt className="text-sm text-mut">TFGe absoluta</dt><dd className="text-2xl font-bold">{f0(r.tfgeAbsoluta)}</dd><dd className="text-xs text-mut">mL/min · SC {f1(r.superficie)} m²</dd></div>}
            </dl>
          </>
        )}
        <p className="text-xs text-mut mt-3">Fórmulas: Cockcroft-Gault (1976); CKD-EPI 2021 sem coeficiente racial (Inker et al., NEJM 2021). Não usar em lesão renal aguda ou creatinina instável. Os valores ficam só neste separador e apagam-se quando o fechar ou com «Novo doente».</p>
      </div>
    </div>
  );
}
