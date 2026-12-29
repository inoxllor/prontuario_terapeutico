import { useState } from "react";
import type { FichaApp } from "../types/medicamento";
import { contarFarmacos } from "../domain/texto";
import { contarProvisorias, importar, lerLocais, paraExportar } from "../services/locais";

/** Exportação e importação das fichas do utilizador (JSON, mesmo formato da v1 e do farmacos.json). */
export function Dados({ fichas, aoImportar }: { fichas: FichaApp[]; aoImportar: () => void }) {
  const [texto, setTexto] = useState("");
  const [msg, setMsg] = useState("");
  const minhas = paraExportar(fichas);
  const provisorias = contarProvisorias(lerLocais());
  const json = JSON.stringify(minhas, null, 1);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(json); setMsg(`${contarFarmacos(minhas.length)} ${minhas.length === 1 ? "copiado" : "copiados"}.`); }
    catch { setTexto(json); setMsg("Não foi possível copiar automaticamente: o JSON está na caixa abaixo."); }
  };
  const descarregar = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    a.download = `prontuario-farmacos-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const fazerImportacao = () => {
    try { const n = importar(texto); setMsg(`${contarFarmacos(n)} ${n === 1 ? "importado" : "importados"}.`); aoImportar(); }
    catch (e) { setMsg(`JSON inválido: ${e instanceof Error ? e.message : String(e)}`); }
  };
  const botao = "min-h-11 rounded-lg border border-line px-4";
  return (
    <section className="max-w-4xl space-y-4" aria-labelledby="titulo-dados">
      <div className="pt-page-heading"><div><p className="pt-eyebrow">Gestão local</p><h2 id="titulo-dados" className="text-2xl font-semibold mb-2">Dados e exportação</h2></div></div>
      <p className="text-mut mb-4">{fichas.length} fármacos · {minhas.length} acrescentados ou editados neste navegador.</p>
      {provisorias > 0 && <p className="pt-card p-4 text-sm" data-testid="provisorias">{contarFarmacos(provisorias)} da lista provisória importada em dezembro de 2026, sem posologia própria, não {provisorias === 1 ? "é mostrado" : "são mostrados"}. O site usa as fichas publicadas.</p>}
      <section className="pt-card p-4 md:p-5"><h3 className="font-semibold mb-1">Exportar</h3>
      <p className="text-sm text-mut mb-2">Os fármacos que acrescentou ou editou, em JSON, para guardar ou partilhar. Para os tornar permanentes para todos: colar em <code>farmacos.json</code> no repositório.</p>
      <div className="flex flex-wrap gap-2"><button type="button" onClick={copiar} className={botao}>Copiar JSON</button><button type="button" onClick={descarregar} className={botao}>Descarregar ficheiro</button></div>
      </section><section className="pt-card p-4 md:p-5"><h3 className="font-semibold mb-1">Importar</h3>
      <p className="text-sm text-mut mb-2">Cole um JSON exportado (lista de fármacos). Fármacos com o mesmo identificador são substituídos. Os dados são validados: ligações que não sejam https:// e interações mal formadas são descartadas.</p>
      <label className="sr-only" htmlFor="imp">JSON a importar</label>
      <textarea id="imp" value={texto} onChange={(e) => setTexto(e.target.value)} className="w-full min-h-36 rounded-lg border border-line bg-bg p-3 font-mono text-sm" />
      <button type="button" onClick={fazerImportacao} className="mt-2 min-h-11 rounded-lg bg-acc text-onacc px-5 font-medium">Importar</button>
      {msg && <p role="status" className="mt-2 text-sm" data-testid="msg-dados">{msg}</p>}
      </section><section className="pt-card p-4 md:p-5"><h3 className="font-semibold mb-1">Sobre esta edição</h3>
      <p className="text-sm">O Prontuário Terapêutico online do Infarmed foi descontinuado. Esta aplicação segue a classificação farmacoterapêutica (Despacho n.º 4742/2014) e não é uma publicação oficial. A referência para preencher e confirmar cada ficha é o RCM em vigor.</p>
      <p className="text-sm mt-2 flex flex-wrap gap-3">
        <a className="inline-flex items-center min-h-11 text-acc underline" href="https://extranet.infarmed.pt/INFOMED-fo/" target="_blank" rel="noopener noreferrer">Infomed (RCM e folhetos) ↗</a>
        <a className="inline-flex items-center min-h-11 text-acc underline" href="https://extranet.infarmed.pt/fnm-fo/" target="_blank" rel="noopener noreferrer">Formulário Nacional de Medicamentos ↗</a>
        <a className="inline-flex items-center min-h-11 text-acc underline" href="https://www.infarmed.pt/web/infarmed/gestao-da-disponibilidade-do-medicamento" target="_blank" rel="noopener noreferrer">Disponibilidade do medicamento ↗</a>
      </p>
    </section></section>
  );
}
