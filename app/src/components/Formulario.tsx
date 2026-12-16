import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Classificacao, FichaApp } from "../types/medicamento";
import { CAMPOS, escreverInteracoes, guardarFicha, type Valores } from "../services/locais";
import { VIAS } from "../domain/vias";

interface Props {
  classificacao: Classificacao;
  ficha?: FichaApp;
  inicial?: { dci: string; grupo: number; cod: string };
  existentes: Set<string>;
  aoGuardar: (id: string) => void;
}

const campo = "w-full rounded-lg border border-line bg-bg px-3 py-2 text-base";

/** Formulário para acrescentar ou editar uma ficha, pela ordem obrigatória (igual à v1). Grava neste navegador. */
export function Formulario({ classificacao: c, ficha, inicial, existentes, aoGuardar }: Props) {
  const [v, setV] = useState<Valores>(() => {
    const o: Valores = {};
    for (const k of CAMPOS) { const x = ficha?.[k as keyof FichaApp]; o[k] = typeof x === "string" ? x : typeof x === "number" ? String(x) : ""; }
    if (!ficha && inicial) { o.dci = inicial.dci; o.grupo = String(inicial.grupo || 1); o.cod = inicial.cod; }
    if (!o.grupo) o.grupo = "1";
    return o;
  });
  const [int, setInt] = useState(ficha ? escreverInteracoes(ficha.int) : "");
  const [erro, setErro] = useState("");
  const [campoErro, setCampoErro] = useState<"dci" | "rcm" | "int" | "geral">("geral");
  const [confirmarEdicao, setConfirmarEdicao] = useState(false);
  const dciRef = useRef<HTMLInputElement>(null);
  const rcmRef = useRef<HTMLInputElement>(null);
  const intRef = useRef<HTMLTextAreaElement>(null);
  const erroRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (!erro) return;
    (campoErro === "dci" ? dciRef : campoErro === "rcm" ? rcmRef : campoErro === "int" ? intRef : erroRef).current?.focus();
  }, [erro, campoErro]);
  const set = (k: keyof Valores) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV((o) => ({ ...o, [k]: e.target.value }));
  const guardar = () => {
    const r = guardarFicha(v, int, ficha?.id ?? null, existentes);
    if ("erro" in r) {
      setErro(r.erro);
      setCampoErro(r.erro.startsWith("Falta a DCI") ? "dci" : r.erro.startsWith("A ligação") ? "rcm" : r.erro.startsWith("Falta preencher as Interações") ? "int" : "geral");
      setConfirmarEdicao(false);
    } else aoGuardar(r.id);
  };
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (ficha && !confirmarEdicao) { setConfirmarEdicao(true); return; }
    guardar();
  };
  const subs = Object.keys(c.subs).filter((k) => k.split(".")[0] === v.grupo);
  const txt = (k: keyof Valores, rotulo: string, ajuda = "") => (
    <label className="block sm:col-span-2">{rotulo}{ajuda && <small className="text-mut"> {ajuda}</small>}<textarea id={k} name={k} value={v[k] ?? ""} onChange={set(k)} className={`${campo} min-h-20`} /></label>
  );

  return (
    <form onSubmit={enviar} className="max-w-4xl space-y-4" aria-labelledby="titulo-form">
      <div className="pt-page-heading"><div><p className="pt-eyebrow">{ficha ? "Edição de medicamento" : "Biblioteca terapêutica"}</p><h2 id="titulo-form" className="text-2xl font-semibold mb-1">{ficha ? `Editar: ${ficha.dci}` : "Adicionar fármaco"}</h2></div></div>
      <p className="text-sm text-mut mb-4">Preencher a partir do RCM em vigor (Infomed). Fica guardado só neste navegador; para partilhar, use Dados → Exportar.</p>
      <div className="pt-card p-4 md:p-6 space-y-5">
        <fieldset className="grid sm:grid-cols-2 gap-4">
          <legend className="sm:col-span-2 font-semibold text-base">Identificação do medicamento</legend>
        <label className="block">DCI <span className="text-sm text-mut">(obrigatório)</span><input ref={dciRef} id="dci" name="dci" required aria-required="true" aria-describedby={campoErro === "dci" && erro ? "dci-ajuda form-erro" : "dci-ajuda"} aria-invalid={campoErro === "dci" && !!erro} value={v.dci ?? ""} onChange={(e) => { set("dci")(e); if (campoErro === "dci") setErro(""); }} className={campo} /><small id="dci-ajuda" className="text-mut">Denominação comum internacional; campo obrigatório.</small></label>
        <label className="block">Grupo<select name="grupo" value={v.grupo} onChange={set("grupo")} className={campo}>{Object.entries(c.grupos).map(([g, n]) => <option key={g} value={g}>{g}. {n}</option>)}</select></label>
        <label className="block">Subgrupo (código PT)<select name="cod" value={v.cod ?? ""} onChange={set("cod")} className={campo}><option value="">—</option>{subs.map((s) => <option key={s} value={s}>{s} {c.subs[s]}</option>)}</select></label>
        <label className="block">Subgrupo (texto livre)<input name="sub" value={v.sub ?? ""} onChange={set("sub")} className={campo} /></label>
        <label className="block">Nomes comerciais<input name="marcas" value={v.marcas ?? ""} onChange={set("marcas")} className={campo} /></label>
        <label className="block">Apresentações<input name="apres" value={v.apres ?? ""} onChange={set("apres")} className={campo} placeholder="ex.: comp. 500 mg; sol. inj. 1 g/10 mL" /></label>
        <label className="block sm:col-span-2">Vias de administração <small className="text-mut">(separadas por vírgula: {VIAS.join(", ")})</small><input id="vias" name="vias" value={v.vias ?? ""} onChange={set("vias")} className={campo} placeholder="ex.: PO, IV" /></label>
        </fieldset>
        <fieldset className="grid sm:grid-cols-2 gap-4">
          <legend className="sm:col-span-2 font-semibold text-base">Informação clínica e farmacoterapêutica</legend>
        {txt("ind", "1. Indicações")}
        {txt("ea", "2. Reações adversas")}
        {txt("ci", "3. Contraindicações")}
        {txt("prec", "3. Precauções")}
        {txt("intx", "4. Interações (texto livre)")}
        <label className="block sm:col-span-2">4. Interações estruturadas <small id="int-ajuda" className="text-mut">(uma por linha: alvo | efeito | gravidade 1–3; preencher este campo ou o texto livre acima)</small><textarea ref={intRef} id="int" name="int" aria-describedby={campoErro === "int" && erro ? "int-ajuda form-erro" : "int-ajuda"} aria-invalid={campoErro === "int" && !!erro} value={int} onChange={(e) => { setInt(e.target.value); if (campoErro === "int") setErro(""); }} className={`${campo} min-h-20 font-mono text-sm`} placeholder="varfarina | ↑ risco hemorrágico | 3" /></label>
        {txt("pos", "5. Posologia no adulto")}
        {txt("ir", "5. Posologia na insuficiência renal", "(ex.: ClCr 30–49: …; <30: …)")}
        {txt("ih", "5. Posologia na insuficiência hepática")}
        {txt("ped", "5. Posologia em crianças")}
        {txt("gr", "Gravidez")}
        {txt("al", "Aleitamento", "(RCM, secção 4.6)")}
        <label className="block">Classes do fármaco <small className="text-mut">(para cruzar interações)</small><input name="tags" value={v.tags ?? ""} onChange={set("tags")} className={campo} placeholder="ex.: aine, qt" /></label>
        <label className="block">Fonte e data de revisão<input name="fonte" value={v.fonte ?? ""} onChange={set("fonte")} className={campo} placeholder="ex.: RCM Infomed, rev. 03/2026" /></label>
        <label className="block sm:col-span-2">Ligação ao RCM <small className="text-mut">(https://…)</small><input ref={rcmRef} id="rcm" name="rcm" type="url" aria-describedby={campoErro === "rcm" && erro ? "form-erro" : undefined} aria-invalid={campoErro === "rcm" && !!erro} value={v.rcm ?? ""} onChange={(e) => { set("rcm")(e); if (campoErro === "rcm") setErro(""); }} className={campo} /></label>
        {txt("notas", "Notas")}
        </fieldset>
      </div>
      {erro && <p ref={erroRef} id="form-erro" tabIndex={-1} role="alert" className="mt-3 rounded-lg border-l-4 border-current bg-g2 text-acc px-3 py-2">{erro}</p>}
      {confirmarEdicao && <div role="status" aria-live="polite" className="rounded-lg border-l-4 border-current bg-aviso text-aviso-ink p-3" data-testid="confirmar-edicao">
        <p className="font-semibold">Está prestes a substituir a informação desta ficha.</p>
        <p className="text-sm mt-1">As alterações serão guardadas neste navegador e a versão anterior deixará de ser a versão ativa. Confirme apenas depois de rever os campos.</p>
        <div className="flex flex-wrap gap-2 mt-3">
          <button type="button" onClick={guardar} className="min-h-11 rounded-lg bg-acc text-onacc px-4 font-medium">Confirmar gravação</button>
          <button type="button" onClick={() => setConfirmarEdicao(false)} className="min-h-11 rounded-lg border border-line px-4">Continuar a editar</button>
        </div>
      </div>}
      <div className="pt-toolbar mt-4">
        <button type="submit" className="min-h-11 rounded-lg bg-acc text-onacc px-5 font-medium">Guardar fármaco</button>
        <a href={ficha ? `#/ficha/${encodeURIComponent(ficha.id)}` : "#/"} className="min-h-11 flex items-center rounded-lg border border-line px-5 no-underline text-ink">Cancelar</a>
      </div>
    </form>
  );
}
