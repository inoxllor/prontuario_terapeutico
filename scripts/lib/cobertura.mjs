/**
 * Estado das DCI do PT que a aplicação não consegue deduzir das fichas (lido de docs/cobertura/):
 *  - semComercializacao: DCI excluídas da cobertura (sem medicamento comercializado em Portugal que lhes
 *    corresponda, segundo o Infomed), por código de subgrupo; `dataInfomed` é a data do catálogo consultado;
 *  - correspondencias: DCI cobertas por uma ficha com outro nome (confirmadas pelo RG) → id da ficha.
 * A reconciliação semanal atualiza cobertura.json, e o site acompanha na publicação seguinte.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export function estadoDci(raiz) {
  const ler = (n) => JSON.parse(readFileSync(join(raiz, "docs", "cobertura", n), "utf8")).dci;
  const semComercializacao = {}, correspondencias = {};
  let dataInfomed = null;
  for (const l of ler("cobertura.json")) {
    if (l.situacao !== "excluida") continue;
    (semComercializacao[l.codigo] ??= []).push(l.dci);
    if (l.automatica) dataInfomed ??= l.motivo.match(/Infomed, (\d{4}-\d\d-\d\d)/)?.[1] ?? null;
  }
  for (const e of ler("correspondencias.json")) (correspondencias[e.codigo] ??= {})[e.dci] = e.id;
  return { dataInfomed, semComercializacao, correspondencias };
}
