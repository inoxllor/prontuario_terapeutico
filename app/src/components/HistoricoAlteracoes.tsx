import { useEffect, useState } from "react";
import { alteracoesDe, type Alteracao } from "../services/armazenamento";
import { dataHoraPT } from "../domain/datas";

const ROTULOS: Record<string, string> = {
  dci: "DCI", grupo: "grupo", cod: "subgrupo", sub: "subgrupo (texto)", marcas: "nomes comerciais", apres: "apresentações", vias: "vias",
  ind: "indicações", ea: "reações adversas", ci: "contraindicações", prec: "precauções", intx: "interações (texto)", int: "interações",
  pos: "posologia", ir: "insuficiência renal", ih: "insuficiência hepática", ped: "crianças", gr: "gravidez", al: "aleitamento",
  tags: "classes", fonte: "fonte", rcm: "RCM", notas: "notas",
};
const ACOES: Record<Alteracao["acao"], string> = { criada: "Criada", editada: "Editada", removida: "Removida", reposta: "Reposta a versão base", importada: "Importada" };

function camposAlterados(a: Alteracao): string[] {
  const k = new Set([...Object.keys(a.antes ?? {}), ...Object.keys(a.depois ?? {})]);
  return [...k].filter((x) => x !== "atualizado" && JSON.stringify(a.antes?.[x] ?? "") !== JSON.stringify(a.depois?.[x] ?? "")).map((x) => ROTULOS[x] ?? x);
}

/** Alterações que o utilizador fez a esta ficha neste navegador (rastreabilidade). */
export function HistoricoAlteracoes({ id }: { id: string }) {
  const [lista, setLista] = useState<Alteracao[] | null>(null);
  useEffect(() => { let vivo = true; void alteracoesDe(id).then((l) => { if (vivo) setLista(l); }); return () => { vivo = false; }; }, [id]);
  if (!lista) return null;
  return (
    <div className="mb-4" data-testid="historico-alteracoes">
      <h4 className="font-semibold mb-1">Alterações feitas neste navegador</h4>
      {lista.length === 0 ? <p className="text-sm text-mut">Nenhuma.</p> : (
        <ul className="text-sm divide-y divide-line">
          {lista.map((a) => {
            const c = a.acao === "editada" ? camposAlterados(a) : [];
            return <li key={a.n} className="py-1.5"><b>{ACOES[a.acao]}</b> em {dataHoraPT(a.data)}{c.length > 0 && <> — {c.join(", ")}</>}</li>;
          })}
        </ul>
      )}
    </div>
  );
}
