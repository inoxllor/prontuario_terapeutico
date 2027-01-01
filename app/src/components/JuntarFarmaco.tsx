import { useState, type ChangeEvent, type FormEvent } from "react";
import type { FichaV1 } from "../types/medicamento";
import { encontrarPorNome } from "../domain/nomes";

interface Props<T> { id: string; rotulo: string; fichas: T[]; nomes: Map<string, string>; jaEsta: (id: string) => boolean; juntar: (f: T) => void; cheio?: string; botao?: string; /** aceita logo a sugestão escolhida na lista, sem carregar no botão */ aoEscolherDaLista?: boolean }
const MAX_ESCOLHAS = 8;

/** Campo «Nome ou marca» do verificador e do comparador: pergunta quando há várias fichas e avisa quando não encontra. */
export function JuntarFarmaco<T extends FichaV1>({ id, rotulo, fichas, nomes, jaEsta, juntar, cheio, botao = "Juntar", aoEscolherDaLista }: Props<T>) {
  const [texto, setTexto] = useState("");
  const [aviso, setAviso] = useState("");
  const [escolhas, setEscolhas] = useState<T[]>([]);
  const nome = (f: T) => nomes.get(f.id) ?? f.dci;
  const aceitar = (f: T) => {
    setEscolhas([]);
    setTexto("");
    if (jaEsta(f.id)) { setAviso(`${nome(f)} já está na lista.`); return; }
    setAviso("");
    juntar(f);
  };
  const submeter = (e: FormEvent) => {
    e.preventDefault();
    // Lê o valor do próprio campo: com Enter logo a seguir a escrever, o estado pode ainda não ter sido atualizado.
    const escrito = ((e.currentTarget as HTMLFormElement).elements.namedItem(id) as HTMLInputElement | null)?.value.trim() ?? texto.trim();
    if (!escrito) return;
    const L = encontrarPorNome(fichas, escrito, nomes);
    if (L.length === 1) { aceitar(L[0]!); return; }
    setEscolhas(L.slice(0, MAX_ESCOLHAS));
    setAviso(L.length === 0 ? `«${escrito}» não foi encontrado: nada foi juntado. Confirme o nome ou procure em Consultar.`
      : `${L.length} fichas correspondem a «${escrito}». Escolha uma${L.length > MAX_ESCOLHAS ? ` das primeiras ${MAX_ESCOLHAS} ou escreva mais letras` : ""}:`);
  };
  const mudar = (e: ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value, tipo = (e.nativeEvent as InputEvent).inputType;
    // Escolher na lista não é «escrever»: o navegador não indica o tipo ou diz que substituiu o texto. Enquanto se escreve
    // nada é aceite sozinho («Amoxicilina» também é o início de «Amoxicilina + ácido clavulânico»).
    if (aoEscolherDaLista && (!tipo || tipo === "insertReplacementText")) {
      const L = fichas.filter((f) => nome(f) === v);
      if (L.length === 1) { aceitar(L[0]!); return; }
    }
    setTexto(v); setAviso(""); setEscolhas([]);
  };
  return (
    <form onSubmit={submeter} className="pt-card p-4 flex gap-2 flex-wrap items-end">
      <label className="sr-only" htmlFor={id}>{rotulo}</label>
      <input id={id} name={id} list={`${id}-dl`} value={texto} onChange={mudar} disabled={!!cheio}
        placeholder={cheio ?? "Nome ou marca do fármaco"} className="flex-1 min-w-60 rounded-lg border border-line bg-bg px-3 py-2" />
      <datalist id={`${id}-dl`}>{fichas.map((f) => <option key={f.id} value={nome(f)} />)}</datalist>
      <button className="min-h-11 rounded-lg bg-acc text-onacc px-4 font-medium disabled:opacity-60" disabled={!!cheio}>{botao}</button>
      <div className="basis-full empty:hidden" aria-live="polite" data-testid={`${id}-aviso`}>{aviso && <p className="rounded-lg bg-aviso text-aviso-ink px-3 py-2 text-sm">{aviso}</p>}</div>
      {escolhas.length > 0 && (
        <ul className="basis-full flex flex-wrap gap-2" aria-label="Fichas correspondentes">
          {escolhas.map((f) => <li key={f.id}><button type="button" onClick={() => aceitar(f)} className="min-h-11 rounded-lg border border-line bg-bg px-3 text-left">{nome(f)}</button></li>)}
        </ul>
      )}
    </form>
  );
}
