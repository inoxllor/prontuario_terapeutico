// Testes de interface da v2 (na raiz do site desde a tarefa 1.8). Mesmos cenários de referência da v1.
import { test, expect } from "@playwright/test";

import { TOTAL_FICHAS } from "../total-fichas.mjs";

async function abrir(page, { renal, rota = "" } = {}) {
  const erros = [];
  page.on("pageerror", (e) => erros.push(e.message));
  page.on("console", (m) => m.type() === "error" && erros.push(m.text()));
  if (renal) await page.addInitScript((v) => localStorage.setItem("prontuario-renal", JSON.stringify(v)), renal);
  await page.goto("./" + rota);
  await expect(page.getByRole("status")).toContainText(`${TOTAL_FICHAS} fármacos`);
  return erros;
}
// Todas as fichas da base já têm vias validadas: o caso deduzido usa uma ficha editada pelo utilizador sem o campo vias.
async function semVias(page) {
  await page.addInitScript(() => {
    const f = {
      id: "teste-sem-vias",
      dci: "Teste Sem Vias",
      grupo: 1,
      ind: "Teste",
      pos: "1 comprimido",
      int: [],
    };
    localStorage.setItem("prontuario-fichas", JSON.stringify({ [f.id]: { ...f, origem: "novo" } }));
  });
}

