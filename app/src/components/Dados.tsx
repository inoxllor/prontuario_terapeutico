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
      <textarea id="imp" value={texto} onChange={(e) => setTexto(e.target.value)} className="w-full min-h-36 rounded-lg border border-line bg-bg p-3 font-mono text-sm" />
      <button type="button" onClick={fazerImportacao} className="mt-2 min-h-11 rounded-lg bg-acc text-onacc px-5 font-medium">Importar</button>
      {msg && <p role="status" className="mt-2 text-sm" data-testid="msg-dados">{msg}</p>}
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
