import { useEffect, useMemo, useState } from "react";
import { calcularRenal, escalaoAplicavel, escaloes, type DadosRenais } from "../domain/renal";

/** Valores guardados no mesmo formato e na mesma chave da v1, para passarem de uma versão para a outra. */
interface ValoresV1 { age?: string; sex?: string; wt?: string; ht?: string; scr?: string; u?: string; wm?: string; r1?: boolean }
const CHAVE = "prontuario-renal";
const num = (s?: string) => { const n = parseFloat(String(s ?? "").replace(",", ".")); return Number.isFinite(n) ? n : NaN; };
const f0 = (x?: number) => (x !== undefined && Number.isFinite(x) ? Math.round(x).toLocaleString("pt-PT") : "—");
const f1 = (x?: number) => (x !== undefined && Number.isFinite(x) ? x.toLocaleString("pt-PT", { maximumFractionDigits: 1 }) : "—");

function ler(): ValoresV1 { try { return JSON.parse(localStorage.getItem(CHAVE) || "{}") || {}; } catch { return {}; } }

export function paraDados(v: ValoresV1): DadosRenais {
  return {
    idade: num(v.age), sexo: v.sex === "F" ? "F" : "M", peso: num(v.wt), altura: num(v.ht) || undefined,
    creatinina: num(v.scr), unidade: v.u === "umol" ? "umol" : "mg",
    modoPeso: v.wm === "tbw" || v.wm === "ibw" || v.wm === "adj" ? v.wm : "auto", arredondar: !!v.r1,
  };
}

const campo = "w-full rounded-lg border border-line bg-bg px-3 py-2 text-base";

export function CalculadoraRenal({ ir }: { ir?: string }) {
  const [v, setV] = useState<ValoresV1>(ler);
  useEffect(() => { try { localStorage.setItem(CHAVE, JSON.stringify(v)); } catch { /* indisponível */ } }, [v]);
  const r = useMemo(() => calcularRenal(paraDados(v)), [v]);
  const lista = useMemo(() => escaloes(ir), [ir]);
  const hit = r ? escalaoAplicavel(lista, r) : null;
  const temIntervalos = lista.some((e) => e.min !== null);
  const set = (k: keyof ValoresV1) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setV((o) => ({ ...o, [k]: e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  return (
    <div className="mt-4 rounded-xl border border-line p-4" data-testid="calc-renal">
      <h4 className="font-semibold mb-3">Calculadora da função renal</h4>
      {ir && (
        <p className="mb-3" data-testid="ir">
          <b>Insuficiência renal: </b>
          {lista.map((e, i) => (
            <span key={i}>{i > 0 && "; "}<span className={hit?.escalao === e ? "bg-acc text-onacc rounded px-1" : ""} data-ativo={hit?.escalao === e || undefined}>{e.texto}</span></span>
          ))}
        </p>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
        <label>Idade (anos)<input className={campo} inputMode="decimal" value={v.age ?? ""} onChange={set("age")} name="idade" /></label>
        <label>Sexo<select className={campo} value={v.sex === "F" ? "F" : "M"} onChange={set("sex")} name="sexo"><option value="M">Masculino</option><option value="F">Feminino</option></select></label>
        <label>Peso (kg)<input className={campo} inputMode="decimal" value={v.wt ?? ""} onChange={set("wt")} name="peso" /></label>
        <label>Altura (cm, opcional)<input className={campo} inputMode="decimal" value={v.ht ?? ""} onChange={set("ht")} name="altura" /></label>
        <label>Creatinina sérica<input className={campo} inputMode="decimal" value={v.scr ?? ""} onChange={set("scr")} name="creatinina" /></label>
        <label>Unidade<select className={campo} value={v.u === "umol" ? "umol" : "mg"} onChange={set("u")} name="unidade"><option value="mg">mg/dL</option><option value="umol">µmol/L</option></select></label>
        <label>Peso no Cockcroft-Gault<select className={campo} value={v.wm ?? "auto"} onChange={set("wm")} name="modo-peso"><option value="auto">Automático</option><option value="tbw">Peso real</option><option value="ibw">Peso ideal</option><option value="adj">Peso ajustado</option></select></label>
        <label className="flex items-center gap-2 col-span-2 sm:col-span-1"><input type="checkbox" checked={!!v.r1} onChange={set("r1")} /> Arredondar Cr &lt;1,0 para 1,0 mg/dL</label>
      </div>
      <div className="mt-4" data-testid="resultado-renal" aria-live="polite">
        {!r ? <p className="text-mut text-sm">Preencha idade, peso e creatinina.</p> : (
          <>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-lg bg-soft p-3"><dt className="text-sm text-mut">ClCr (Cockcroft-Gault)</dt><dd className="text-2xl font-bold" data-testid="cg">{f0(r.cg)}</dd><dd className="text-xs text-mut">mL/min · {r.motivoPeso}, {f1(r.pesoUsado)} kg</dd></div>
              <div className="rounded-lg bg-soft p-3"><dt className="text-sm text-mut">TFGe (CKD-EPI 2021)</dt><dd className="text-2xl font-bold" data-testid="tfge">{f0(r.tfge)}</dd><dd className="text-xs text-mut">mL/min/1,73 m² · estádio {r.estadio}</dd></div>
              {r.tfgeAbsoluta !== undefined && <div className="rounded-lg bg-soft p-3"><dt className="text-sm text-mut">TFGe absoluta</dt><dd className="text-2xl font-bold">{f0(r.tfgeAbsoluta)}</dd><dd className="text-xs text-mut">mL/min · SC {f1(r.superficie)} m²</dd></div>}
            </dl>
            {ir && (hit
              ? <p className="mt-3 font-medium" data-testid="nota-ir">Para {hit.escalao.usaTfg ? "TFGe" : "ClCr"} {f0(hit.valor)}: {hit.escalao.texto}</p>
              : temIntervalos && <p className="mt-3" data-testid="nota-ir">Para {f0(r.cg)} mL/min (ClCr) / {f0(r.tfge)} (TFGe), nenhum escalão de ajuste desta ficha corresponde a este valor. Isto não significa que o ajuste seja desnecessário: confirmar no RCM.</p>)}
          </>
        )}
        <p className="text-xs text-mut mt-3">Fórmulas: Cockcroft-Gault (1976); CKD-EPI 2021 sem coeficiente racial (Inker et al., NEJM 2021). Não usar em lesão renal aguda ou creatinina instável. Os valores ficam apenas neste navegador.</p>
      </div>
    </div>
  );
}
