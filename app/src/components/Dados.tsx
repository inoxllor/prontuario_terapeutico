import { useState } from "react";
import type { FichaApp } from "../types/medicamento";
import { importar, paraExportar } from "../services/locais";
import { normalizarFicha } from "../services/dados";
import { slug } from "../domain/texto";

/** Exportação e importação das fichas do utilizador (JSON, mesmo formato da v1 e do farmacos.json). */
export function Dados({ fichas, aoImportar }: { fichas: FichaApp[]; aoImportar: () => void }) {
  const [texto, setTexto] = useState("");
  const [msg, setMsg] = useState("");
  const [previsao, setPrevisao] = useState<{ texto: string; total: number; validos: number; invalidos: number; substituicoes: number; repetidos: number } | null>(null);
  const minhas = paraExportar(fichas);
  const json = JSON.stringify(minhas, null, 1);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(json); setMsg(`${minhas.length} fármaco(s) copiado(s).`); }
    catch { setTexto(json); setMsg("Não foi possível copiar automaticamente: o JSON está na caixa abaixo."); }
  };
  const descarregar = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    a.download = `prontuario-farmacos-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const previsualizar = () => {
    try {
      const lista: unknown = JSON.parse(texto);
      if (!Array.isArray(lista)) throw new Error("O ficheiro deve conter uma lista JSON de fármacos.");
      const existentes = new Set(fichas.filter((f) => f.origem !== "base").map((f) => f.id));
      const vistos = new Set<string>();
      let validos = 0, invalidos = 0, substituicoes = 0, repetidos = 0;
      for (const item of lista) {
        const f = normalizarFicha(item);
        if (!f) { invalidos++; continue; }
        validos++;
        const id = slug(f.id) || slug(f.dci);
        if (vistos.has(id)) repetidos++;
        else if (existentes.has(id)) substituicoes++;
        vistos.add(id);
      }
      setPrevisao({ texto, total: lista.length, validos, invalidos, substituicoes, repetidos });
      setMsg("");
    } catch (e) {
      setPrevisao(null);
      setMsg(`Não foi possível pré-visualizar a importação: ${e instanceof Error ? e.message : String(e)}`);
    }
  };
  const confirmarImportacao = () => {
    if (!previsao || previsao.texto !== texto) return;
    try {
      const n = importar(previsao.texto);
      setMsg(`Importação concluída: ${n} fármaco(s) importado(s). ${previsao.invalidos} entrada(s) inválida(s) ignorada(s); ${previsao.substituicoes + previsao.repetidos} substituição(ões) confirmada(s).`);
      setPrevisao(null);
      aoImportar();
    } catch (e) {
      setMsg(`Importação não efetuada: ${e instanceof Error ? e.message : String(e)}`);
    }
  };
  const botao = "min-h-11 rounded-lg border border-line px-4";
  return (
    <section className="max-w-4xl space-y-4" aria-labelledby="titulo-dados">
      <div className="pt-page-heading"><div><p className="pt-eyebrow">Gestão local</p><h2 id="titulo-dados" className="text-2xl font-semibold mb-2">Dados e exportação</h2></div></div>
      <p className="text-mut mb-4">{fichas.length} fármacos · {minhas.length} acrescentados ou editados neste navegador.</p>
      <section className="pt-card p-4 md:p-5"><h3 className="font-semibold mb-1">Exportar</h3>
      <p className="text-sm text-mut mb-2">Os fármacos que acrescentou ou editou, em JSON, para guardar ou partilhar. Para os tornar permanentes para todos: colar em <code>farmacos.json</code> no repositório.</p>
      <div className="flex flex-wrap gap-2"><button type="button" onClick={copiar} className={botao}>Copiar JSON</button><button type="button" onClick={descarregar} className={botao}>Descarregar ficheiro</button></div>
      </section><section className="pt-card p-4 md:p-5"><h3 className="font-semibold mb-1">Importar</h3>
      <p className="text-sm text-mut mb-2">Cole um JSON exportado (lista de fármacos). Fármacos com o mesmo identificador são substituídos. Os dados são validados: ligações que não sejam https:// e interações mal formadas são descartadas.</p>
      <label className="sr-only" htmlFor="imp">JSON a importar</label>
      <textarea id="imp" aria-describedby="imp-ajuda" value={texto} onChange={(e) => { setTexto(e.target.value); setPrevisao(null); setMsg(""); }} className="w-full min-h-36 rounded-lg border border-line bg-bg p-3 font-mono text-sm" />
      <p id="imp-ajuda" className="text-xs text-mut mt-1">A pré-visualização não altera os dados guardados. Só a confirmação aplica a importação.</p>
      <button type="button" onClick={previsualizar} disabled={!texto.trim()} className="mt-2 min-h-11 rounded-lg border border-line px-5 font-medium disabled:opacity-50">Pré-visualizar importação</button>
      {previsao && <div role="status" aria-live="polite" aria-labelledby="titulo-previsao" className="mt-3 rounded-lg border border-line bg-soft p-3" data-testid="previsao-importacao">
        <h4 id="titulo-previsao" className="font-semibold">Pré-visualização — {previsao.total} entrada(s)</h4>
        <ul className="mt-1 list-disc pl-5 text-sm">
          <li>{previsao.validos} entrada(s) reconhecida(s)</li>
          <li>{previsao.invalidos} entrada(s) inválida(s) que serão ignoradas</li>
          <li>{previsao.substituicoes} ficha(s) existente(s) que serão substituídas</li>
          <li>{previsao.repetidos} duplicado(s) dentro do próprio ficheiro</li>
        </ul>
        <p className="text-sm mt-2">A substituição só ocorre após confirmação. Faça uma exportação de segurança se precisar de preservar a versão anterior.</p>
        <div className="flex flex-wrap gap-2 mt-3">
          <button type="button" onClick={confirmarImportacao} disabled={previsao.validos === 0} className="min-h-11 rounded-lg bg-acc text-onacc px-4 font-medium disabled:opacity-50">Confirmar importação e substituições</button>
          <button type="button" onClick={() => setPrevisao(null)} className="min-h-11 rounded-lg border border-line px-4">Cancelar</button>
        </div>
      </div>}
      {msg && <p role="status" aria-live="polite" className="mt-2 text-sm" data-testid="msg-dados">{msg}</p>}
      </section><section className="pt-card p-4 md:p-5"><h3 className="font-semibold mb-1">Sobre esta edição</h3>
      <p className="text-sm">O Prontuário Terapêutico online do Infarmed foi descontinuado. Esta aplicação segue a sua organização (classificação do Despacho n.º 4742/2014) e não é uma publicação oficial. A referência para preencher e confirmar cada ficha é o RCM em vigor.</p>
      <p className="text-sm mt-2 flex flex-wrap gap-3">
        <a className="text-acc underline" href="https://extranet.infarmed.pt/INFOMED-fo/" target="_blank" rel="noopener noreferrer">Infomed (RCM e folhetos) ↗</a>
        <a className="text-acc underline" href="https://extranet.infarmed.pt/fnm-fo/" target="_blank" rel="noopener noreferrer">Formulário Nacional de Medicamentos ↗</a>
        <a className="text-acc underline" href="https://www.infarmed.pt/web/infarmed/gestao-da-disponibilidade-do-medicamento" target="_blank" rel="noopener noreferrer">Disponibilidade do medicamento ↗</a>
      </p>
    </section></section>
  );
}
