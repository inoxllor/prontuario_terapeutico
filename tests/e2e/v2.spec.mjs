// Testes de interface da v2 (pré-visualização em /v2/). Mesmos cenários de referência da v1.
import { test, expect } from "@playwright/test";

const TOTAL_FICHAS = 459;

async function abrir(page, { renal, rota = "" } = {}) {
  const erros = [];
  page.on("pageerror", (e) => erros.push(e.message));
  page.on("console", (m) => m.type() === "error" && erros.push(m.text()));
  if (renal) await page.addInitScript((v) => localStorage.setItem("prontuario-renal", JSON.stringify(v)), renal);
  await page.goto("v2/" + rota);
  await expect(page.getByRole("status")).toContainText(`${TOTAL_FICHAS} fármacos`);
  return erros;
}
const abrirPosologia = async (page, id) => {
  await page.goto(`v2/#/ficha/${id}`);
  await page.getByRole("tab", { name: "Posologia" }).click();
};

test("v2: carrega as 459 fichas sem erros e indica a origem dos dados", async ({ page }) => {
  const erros = await abrir(page);
  await expect(page.getByRole("status")).toHaveAttribute("data-estado", "rede");
  await expect(page.locator("a[data-id]")).toHaveCount(TOTAL_FICHAS);
  expect(erros).toEqual([]);
});

test("v2: pesquisa e abre monografia com separadores e estado de validação", async ({ page }) => {
  await abrir(page);
  await page.fill("#pesquisa", "Risidon");
  await page.locator('a[data-id="metformina"]').click();
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("Metformina");
  await expect(page.getByTestId("estado-validacao")).toContainText("não validada");
  const tabs = await page.getByRole("tab").allTextContents();
  expect(tabs.slice(0, 5)).toEqual(["Indicações", "Reações adversas", "Contraindicações e precauções", "Interações", "Posologia"]);
  // navegação por teclado entre separadores
  await page.getByRole("tab", { name: "Indicações", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Reações adversas" })).toHaveAttribute("aria-selected", "true");
});

test("v2: campos vazios mostram o aviso obrigatório", async ({ page }) => {
  await abrir(page, { rota: "#/ficha/metformina" });
  await page.getByRole("tab", { name: "Gravidez e aleitamento" }).click();
  await expect(page.getByRole("tabpanel").locator('[data-vazio="true"]').first()).toHaveText("Informação não disponível ou não validada.");
});

test("v2: posologia indica as vias de administração", async ({ page }) => {
  await abrir(page);
  await abrirPosologia(page, "metformina");
  await expect(page.getByTestId("vias")).toContainText("PO");
  await expect(page.getByTestId("vias")).toContainText("não validadas");
});

test("v2: calculadora renal com os valores de referência e partilha dos valores com a v1", async ({ page }) => {
  await abrir(page, { renal: { age: "80", sex: "M", wt: "60", scr: "2.0", u: "mg" } });
  await abrirPosologia(page, "metformina");
  await expect(page.getByTestId("tfge")).toHaveText("33");
  await expect(page.locator("[data-ativo]")).toContainText("30–44");
  await page.getByLabel("Idade (anos)").fill("60");
  await page.getByLabel("Peso (kg)").fill("70");
  await page.getByLabel("Creatinina sérica").fill("1,0");
  await expect(page.getByTestId("cg")).toHaveText("78");
  await expect(page.getByTestId("tfge")).toHaveText("86");
});

test("v2: sem escalão correspondente não afirma que não há ajuste", async ({ page }) => {
  await abrir(page, { renal: { age: "30", sex: "M", wt: "80", scr: "0.8", u: "mg" } });
  await abrirPosologia(page, "metformina");
  await expect(page.getByTestId("nota-ir")).toContainText("Isto não significa que o ajuste seja desnecessário");
});

test("v2: verificador de interações", async ({ page }) => {
  await abrir(page, { rota: "#/interacoes" });
  for (const n of ["Sinvastatina", "Gemfibrozil"]) { await page.fill("#int-in", n); await page.press("#int-in", "Enter"); }
  await expect(page.getByTestId("resultado-int")).toContainText("Sinvastatina + Gemfibrozil");
  await expect(page.getByTestId("resultado-int")).toContainText("Ausência de alerta não garante ausência de interação");
});

test("v2: tema escuro persiste", async ({ page }) => {
  await abrir(page);
  await page.getByLabel("Tema").selectOption("escuro");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-tema", "escuro");
});

test("v2: ficheiro de fichas em falta avisa lista incompleta", async ({ page }) => {
  await page.route("**/v2/data/edicao/g05.json", (r) => r.abort());
  await page.goto("v2/");
  await expect(page.getByRole("status")).toHaveAttribute("data-estado", "incompleto");
  await expect(page.getByRole("status")).toContainText("lista de fármacos está incompleta");
});
