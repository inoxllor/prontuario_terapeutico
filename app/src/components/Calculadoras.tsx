import { useEffect, useState, type ReactNode } from "react";
import {
  CHA2DS2, CURB65, HASBLED, IMC, NEWS2, calcularCha2ds2, calcularCurb65, calcularHasBled, calcularImc, calcularNews2,
  type Escala,
} from "../domain/escalas";
import { calcularDosePeso } from "../domain/dosePeso";
import type { FichaApp } from "../types/medicamento";
import { DoseFicha } from "./DoseFicha";
import { AJUDA_NUMERO, lerNumero } from "../domain/numero";
import { CalculadoraRenal, useFuncaoRenal } from "./CalculadoraRenal";

/** Fase 4: calculadoras clínicas. Os valores ficam só na memória da página (não se guardam dados do doente). */

const campo = "mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2 text-base";
const num = (s: string) => lerNumero(s);
const numDose = (s: string) => lerNumero(s, true);
const fmt = (x: number, casas = 1) => x.toLocaleString("pt-PT", { maximumFractionDigits: casas, minimumFractionDigits: casas });

const LISTA = [
  { id: "renal", nome: "Função renal (Cockcroft-Gault, CKD-EPI)" },
  { id: "dose-peso", nome: "Dose por peso (mg/kg)" },
  { id: IMC.id, nome: IMC.nome },
  { id: CHA2DS2.id, nome: CHA2DS2.nome },
  { id: HASBLED.id, nome: HASBLED.nome },
  { id: CURB65.id, nome: CURB65.nome },
  { id: NEWS2.id, nome: NEWS2.nome },
] as const;

function Cartao({ escala, titulo, children }: { escala?: Escala; titulo: string; children: ReactNode }) {
  const id = escala?.id ?? "renal";
  return (
    <section id={`calc-${id}`} aria-labelledby={`t-${id}`} className="pt-card p-4 md:p-5 scroll-mt-4" data-testid={`calc-${id}`}>
      <h3 id={`t-${id}`} className="text-lg font-semibold tracking-tight mb-4">{titulo}</h3>
      {children}
      {escala && (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer text-acc py-2">Fórmula, limitações e referências</summary>
          <p className="mt-2"><b>Versão:</b> {escala.versao}</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">{escala.limitacoes.map((l) => <li key={l}>{l}</li>)}</ul>
          <ul className="mt-2 space-y-1 text-mut">{escala.referencias.map((r) => <li key={r.texto}>{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.texto} ↗</a> : r.texto}</li>)}</ul>
        </details>
      )}
    </section>
  );
}

function Caixa({ label, valor, mudar, nome }: { label: string; valor: boolean; mudar: (v: boolean) => void; nome: string }) {
  return <label className="flex items-start gap-2 min-h-11 py-1"><input type="checkbox" name={nome} checked={valor} onChange={(e) => mudar(e.target.checked)} className="mt-1 size-5 shrink-0" /> <span>{label}</span></label>;
}
function Numero({ label, valor, mudar, nome, ler = num }: { label: string; valor: string; mudar: (v: string) => void; nome: string; ler?: (s: string) => number }) {
  const mau = valor.trim() !== "" && Number.isNaN(ler(valor));
  return <label className="text-sm">{label}<input className={campo} inputMode="decimal" name={nome} value={valor} aria-invalid={mau || undefined} onChange={(e) => mudar(e.target.value)} />{mau && <span className="block mt-1 text-xs font-medium" data-testid="numero-mau">{AJUDA_NUMERO}</span>}</label>;
}
function Resultado({ children, vazio }: { children: ReactNode; vazio?: boolean }) {
  return <div className="pt-card-muted mt-4 p-3 md:p-4" aria-live="polite" data-testid="resultado">{vazio ? <p className="text-mut text-sm">Preencha os campos obrigatórios. Se já estão preenchidos, confirme os valores e as unidades.</p> : children}</div>;
}
const Criterios = ({ itens }: { itens: string[] }) => itens.length ? <ul className="text-sm mt-1 list-disc pl-5">{itens.map((c) => <li key={c}>{c}</li>)}</ul> : null;

/** Até 3 algarismos significativos: suficiente para uma dose e sem casas decimais a fingir exatidão. */
const dose = (x: number) => x.toLocaleString("pt-PT", { maximumSignificantDigits: 3 });

/** Conta à mão: para uma dose que não está na ficha ou para o volume a administrar. */
function ContaManual() {
  const [d, setD] = useState({ peso: "", dosePorKg: "", unidade: "mg", base: "", tomas: "", maxToma: "", maxDia: "", conc: "" });
  const set = (k: keyof typeof d) => (v: string) => setD((o) => ({ ...o, [k]: v }));
  const u = d.unidade;
  // Um máximo escrito que não se lê não pode passar por «sem máximo».
  const mau = [d.maxToma, d.maxDia, d.conc].some((x) => x.trim() && !(numDose(x) > 0));
  const r = !mau && (d.base === "toma" || d.base === "dia")
    ? calcularDosePeso({ peso: num(d.peso), dosePorKg: numDose(d.dosePorKg), base: d.base, tomasPorDia: num(d.tomas), maxToma: numDose(d.maxToma), maxDia: numDose(d.maxDia), concentracao: numDose(d.conc) })
    : null;
  return (
    <details className="mt-4 border-t border-line pt-2" data-testid="conta-manual">
      <summary className="cursor-pointer text-acc py-2 font-medium">Fazer a conta à mão (outra dose ou volume em mL)</summary>
      <div className="flex flex-wrap items-center justify-between gap-2 my-2">
        <p className="text-sm text-mut flex-1 min-w-60">Escreva a dose e o máximo que leu no RCM ou no protocolo. Aqui a calculadora só faz a conta.</p>
        <button type="button" onClick={() => setD({ peso: "", dosePorKg: "", unidade: "mg", base: "", tomas: "", maxToma: "", maxDia: "", conc: "" })} className="min-h-11 rounded-lg border border-line px-3 text-sm font-medium">Limpar</button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Numero label="Peso (kg)" nome="dp-peso" valor={d.peso} mudar={set("peso")} />
        <Numero label={`Dose (${u}/kg)`} nome="dp-dose" valor={d.dosePorKg} mudar={set("dosePorKg")} ler={numDose} />
        <label className="text-sm">Unidade<select className={campo} name="dp-unidade" value={u} onChange={(e) => set("unidade")(e.target.value)}><option>mg</option><option>µg</option><option>UI</option></select></label>
        <label className="text-sm">Esta dose é<select className={campo} name="dp-base" value={d.base} onChange={(e) => set("base")(e.target.value)}><option value="">Escolher…</option><option value="toma">por toma</option><option value="dia">por dia (total)</option></select></label>
        <Numero label="Tomas por dia" nome="dp-tomas" valor={d.tomas} mudar={set("tomas")} />
        <Numero label={`Máximo por toma (${u})`} nome="dp-max-toma" valor={d.maxToma} mudar={set("maxToma")} ler={numDose} />
        <Numero label={`Máximo por dia (${u})`} nome="dp-max-dia" valor={d.maxDia} mudar={set("maxDia")} ler={numDose} />
        <Numero label={`Concentração (${u}/mL, opcional)`} nome="dp-conc" valor={d.conc} mudar={set("conc")} ler={numDose} />
      </div>
      <Resultado vazio={!r}>{r && <>
        <p><span className="text-2xl font-bold" data-testid="valor">{dose(r.toma)}</span> {u} por toma, {num(d.tomas)}×/dia · <b>{dose(r.dia)}</b> {u} por dia{r.volume !== null && <> · <b data-testid="volume">{dose(r.volume)}</b> mL por toma</>}</p>
        {r.limitada && <p className="mt-1 font-medium" data-testid="dp-limite">Limitada ao máximo por {r.limitada} indicado.</p>}
        {r.semMaximo && <p className="mt-1 rounded-lg bg-aviso text-aviso-ink px-3 py-2 text-sm" data-testid="dp-sem-maximo">Sem dose máxima indicada: a conta pode ultrapassar a dose do adulto. Confirmar o máximo na ficha e no RCM.</p>}
      </>}</Resultado>
      <p className="text-xs text-mut mt-3">Valor apresentado com 3 algarismos significativos; arredondar à apresentação disponível. Os valores não ficam guardados.</p>
    </details>
  );
}

function CalcDosePeso({ fichas, parcial }: { fichas: FichaApp[]; parcial: boolean }) {
  return (
    <section id="calc-dose-peso" aria-labelledby="t-dose-peso" className="pt-card p-4 md:p-5 scroll-mt-4" data-testid="calc-dose-peso">
      <h3 id="t-dose-peso" className="text-lg font-semibold tracking-tight mb-3">Dose por peso (mg/kg)</h3>
      <DoseFicha fichas={fichas} parcial={parcial} />
      <ContaManual />
    </section>
  );
}

function CalcImc() {
  const [peso, setPeso] = useState(""), [altura, setAltura] = useState("");
  const r = calcularImc(num(peso), num(altura));
  return (
    <Cartao escala={IMC} titulo={IMC.nome}>
      <div className="grid grid-cols-2 gap-3"><Numero label="Peso (kg)" nome="imc-peso" valor={peso} mudar={setPeso} /><Numero label="Altura (cm)" nome="imc-altura" valor={altura} mudar={setAltura} /></div>
      <Resultado vazio={!r}>{r && <p><span className="text-2xl font-bold" data-testid="valor">{fmt(r.imc)}</span> kg/m² · <b>{r.classe}</b></p>}</Resultado>
    </Cartao>
  );
}

function CalcCha2ds2() {
  const [d, setD] = useState({ insuficienciaCardiaca: false, hipertensao: false, idade: "", diabetes: false, avcAitTromboembolismo: false, doencaVascular: false, sexoFeminino: false });
  const set = <K extends keyof typeof d>(k: K) => (v: (typeof d)[K]) => setD((o) => ({ ...o, [k]: v }));
  const r = calcularCha2ds2({ ...d, idade: num(d.idade) });
  return (
    <Cartao escala={CHA2DS2} titulo={CHA2DS2.nome}>
      <div className="grid sm:grid-cols-2 gap-x-4">
        <Numero label="Idade (anos)" nome="cha-idade" valor={d.idade} mudar={set("idade")} />
        <label className="text-sm">Sexo<select className={campo} name="cha-sexo" value={d.sexoFeminino ? "F" : "M"} onChange={(e) => set("sexoFeminino")(e.target.value === "F")}><option value="M">Masculino</option><option value="F">Feminino</option></select></label>
        <Caixa nome="cha-ic" label="Insuficiência cardíaca ou disfunção ventricular esquerda" valor={d.insuficienciaCardiaca} mudar={set("insuficienciaCardiaca")} />
        <Caixa nome="cha-hta" label="Hipertensão" valor={d.hipertensao} mudar={set("hipertensao")} />
        <Caixa nome="cha-dm" label="Diabetes" valor={d.diabetes} mudar={set("diabetes")} />
        <Caixa nome="cha-avc" label="AVC, AIT ou tromboembolismo prévio" valor={d.avcAitTromboembolismo} mudar={set("avcAitTromboembolismo")} />
        <Caixa nome="cha-vasc" label="Doença vascular (EAM prévio, doença arterial periférica, placa aórtica)" valor={d.doencaVascular} mudar={set("doencaVascular")} />
      </div>
      <Resultado vazio={!r}>{r && <>
        <p>CHA₂DS₂-VA: <span className="text-2xl font-bold" data-testid="valor">{r.va}</span> · CHA₂DS₂-VASc: <b data-testid="vasc">{r.vasc}</b></p>
        <p className="mt-1">{r.recomendacaoVa}</p>
        <Criterios itens={r.criterios} />
      </>}</Resultado>
    </Cartao>
  );
}

function CalcHasBled() {
  const [d, setD] = useState({ hipertensao: false, funcaoRenalAnormal: false, funcaoHepaticaAnormal: false, avc: false, hemorragia: false, inrLabil: false, idade: "", farmacos: false, alcool: false });
  const set = <K extends keyof typeof d>(k: K) => (v: (typeof d)[K]) => setD((o) => ({ ...o, [k]: v }));
  const r = calcularHasBled({ ...d, idade: num(d.idade) });
  return (
    <Cartao escala={HASBLED} titulo={HASBLED.nome}>
      <div className="grid sm:grid-cols-2 gap-x-4">
        <Numero label="Idade (anos)" nome="hb-idade" valor={d.idade} mudar={set("idade")} />
        <span />
        <Caixa nome="hb-hta" label="Hipertensão não controlada (PAS > 160 mmHg)" valor={d.hipertensao} mudar={set("hipertensao")} />
        <Caixa nome="hb-renal" label="Função renal anormal (diálise, transplante, creatinina ≥ 200 µmol/L)" valor={d.funcaoRenalAnormal} mudar={set("funcaoRenalAnormal")} />
        <Caixa nome="hb-hep" label="Função hepática anormal (cirrose ou bilirrubina > 2× e AST/ALT/FA > 3× o normal)" valor={d.funcaoHepaticaAnormal} mudar={set("funcaoHepaticaAnormal")} />
        <Caixa nome="hb-avc" label="AVC prévio" valor={d.avc} mudar={set("avc")} />
        <Caixa nome="hb-hem" label="Hemorragia prévia ou predisposição (ex.: anemia)" valor={d.hemorragia} mudar={set("hemorragia")} />
        <Caixa nome="hb-inr" label="INR lábil (só com antagonista da vitamina K)" valor={d.inrLabil} mudar={set("inrLabil")} />
        <Caixa nome="hb-farm" label="Antiagregantes ou AINE" valor={d.farmacos} mudar={set("farmacos")} />
        <Caixa nome="hb-alc" label="Álcool (≥ 8 bebidas por semana)" valor={d.alcool} mudar={set("alcool")} />
      </div>
      <Resultado vazio={!r}>{r && <><p><span className="text-2xl font-bold" data-testid="valor">{r.pontos}</span> pontos · {r.interpretacao}</p><Criterios itens={r.criterios} /></>}</Resultado>
    </Cartao>
  );
}

function CalcCurb65() {
  const [d, setD] = useState({ confusao: false, ureia: "", unidadeUreia: "mmol" as "mmol" | "mg", frequenciaRespiratoria: "", sistolica: "", diastolica: "", idade: "" });
  const set = <K extends keyof typeof d>(k: K) => (v: (typeof d)[K]) => setD((o) => ({ ...o, [k]: v }));
  const r = calcularCurb65({ ...d, ureia: num(d.ureia), frequenciaRespiratoria: num(d.frequenciaRespiratoria), sistolica: num(d.sistolica), diastolica: num(d.diastolica), idade: num(d.idade) });
  return (
    <Cartao escala={CURB65} titulo={CURB65.nome}>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Numero label="Idade (anos)" nome="curb-idade" valor={d.idade} mudar={set("idade")} />
        <Numero label="Ureia" nome="curb-ureia" valor={d.ureia} mudar={set("ureia")} />
        <label className="text-sm">Unidade da ureia<select className={campo} name="curb-unidade" value={d.unidadeUreia} onChange={(e) => set("unidadeUreia")(e.target.value === "mg" ? "mg" : "mmol")}><option value="mmol">mmol/L</option><option value="mg">mg/dL (ureia, não BUN)</option></select></label>
        <Numero label="Frequência respiratória (/min)" nome="curb-fr" valor={d.frequenciaRespiratoria} mudar={set("frequenciaRespiratoria")} />
        <Numero label="TA sistólica (mmHg)" nome="curb-pas" valor={d.sistolica} mudar={set("sistolica")} />
        <Numero label="TA diastólica (mmHg)" nome="curb-pad" valor={d.diastolica} mudar={set("diastolica")} />
      </div>
      <Caixa nome="curb-conf" label="Confusão de novo (desorientação no tempo, espaço ou pessoa)" valor={d.confusao} mudar={set("confusao")} />
      <Resultado vazio={!r}>{r && <><p><span className="text-2xl font-bold" data-testid="valor">{r.pontos}</span> pontos · mortalidade aos 30 dias na coorte original {r.mortalidade}</p><p className="mt-1">{r.interpretacao}</p><Criterios itens={r.criterios} /></>}</Resultado>
    </Cartao>
  );
}

function CalcNews2() {
  const [d, setD] = useState({ frequenciaRespiratoria: "", spo2: "", escala2: false, oxigenio: false, sistolica: "", pulso: "", consciencia: "A" as "A" | "CVPU", temperatura: "" });
  const set = <K extends keyof typeof d>(k: K) => (v: (typeof d)[K]) => setD((o) => ({ ...o, [k]: v }));
  const r = calcularNews2({ ...d, frequenciaRespiratoria: num(d.frequenciaRespiratoria), spo2: num(d.spo2), sistolica: num(d.sistolica), pulso: num(d.pulso), temperatura: num(d.temperatura) });
  return (
    <Cartao escala={NEWS2} titulo={NEWS2.nome}>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Numero label="Frequência respiratória (/min)" nome="news-fr" valor={d.frequenciaRespiratoria} mudar={set("frequenciaRespiratoria")} />
        <Numero label="SpO₂ (%)" nome="news-spo2" valor={d.spo2} mudar={set("spo2")} />
        <Numero label="TA sistólica (mmHg)" nome="news-pas" valor={d.sistolica} mudar={set("sistolica")} />
        <Numero label="Pulso (/min)" nome="news-pulso" valor={d.pulso} mudar={set("pulso")} />
        <Numero label="Temperatura (°C)" nome="news-temp" valor={d.temperatura} mudar={set("temperatura")} />
        <label className="text-sm">Consciência<select className={campo} name="news-consc" value={d.consciencia} onChange={(e) => set("consciencia")(e.target.value === "CVPU" ? "CVPU" : "A")}><option value="A">Alerta</option><option value="CVPU">Confusão nova, voz, dor ou sem resposta</option></select></label>
      </div>
      <Caixa nome="news-o2" label="Com oxigénio suplementar" valor={d.oxigenio} mudar={set("oxigenio")} />
      <Caixa nome="news-esc2" label="Escala 2 de SpO₂ (alvo 88–92 % prescrito, ex.: insuficiência respiratória hipercápnica)" valor={d.escala2} mudar={set("escala2")} />
      <Resultado vazio={!r}>{r && <>
        <p><span className="text-2xl font-bold" data-testid="valor">{r.pontos}</span> pontos · risco clínico <b>{r.risco}</b></p>
        <p className="mt-1">{r.resposta}</p>
        <ul className="text-sm mt-1 grid sm:grid-cols-2">{r.parciais.map((x) => <li key={x.parametro}>{x.parametro}: {x.pontos}</li>)}</ul>
      </>}</Resultado>
    </Cartao>
  );
}

export function Calculadoras({ ativa, fichas, parcial }: { ativa: string; fichas: FichaApp[]; parcial: boolean }) {
  const renal = useFuncaoRenal();
  useEffect(() => { if (ativa) document.getElementById(`calc-${ativa}`)?.scrollIntoView(); }, [ativa]);
  return (
    <div>
      <div className="pt-page-heading"><div><p className="pt-eyebrow">Apoio à decisão</p><h2 className="text-2xl font-semibold">Calculadoras</h2></div></div>
      <p role="note" className="rounded-lg bg-aviso text-aviso-ink px-3 py-2 text-sm" data-testid="aviso-calculadoras">
        Fórmulas verificadas com as tabelas publicadas; textos de interpretação revistos pelo RG em 11-12-2026. Não substituem o juízo clínico. Os valores das escalas não ficam guardados.
      </p>
      <nav aria-label="Calculadoras" className="mt-4 flex flex-wrap gap-2">
        {LISTA.map((c) => <a key={c.id} href={`#/calculadoras/${c.id}`} className="min-h-11 flex items-center rounded-lg border border-line px-3 text-sm no-underline text-ink hover:bg-soft">{c.nome}</a>)}
      </nav>
      <div className="mt-6 grid gap-6">
        <div id="calc-renal" className="scroll-mt-4" data-testid="calc-renal-pagina"><CalculadoraRenal estado={renal} nivel="h3" /></div>
        <CalcDosePeso fichas={fichas} parcial={parcial} />
        <CalcImc />
        <CalcCha2ds2 />
        <CalcHasBled />
        <CalcCurb65 />
        <CalcNews2 />
      </div>
    </div>
  );
}
