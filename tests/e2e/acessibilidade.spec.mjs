// Acessibilidade da v2: axe-core (regras WCAG 2.0/2.1 A e AA) nas páginas principais, em tema claro e escuro.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGINAS = [
  ["inicio", ""], ["lista", "#/grupo"], ["grupo", "#/grupo/3"], ["grupo-dci", "#/grupo/6"], ["ficha", "#/ficha/metformina"], ["indices", "#/indices/gravidez"],
  ["interacoes", "#/interacoes"], ["formulario", "#/novo"], ["dados", "#/dados"], ["favoritos", "#/favoritos"], ["calculadoras", "#/calculadoras"], ["comparar", "#/comparar?ids=ibuprofeno,naproxeno,paracetamol"],
];

async function abrirCaixa(locator) {
  const aberta = await locator.evaluate((el) => el.open);
  if (!aberta) await locator.locator("summary").click();
}

for (const tema of ["light", "dark", "contraste-claro", "oceano"]) {
  for (const [nome, rota] of PAGINAS) {
    test(`acessibilidade v2: ${nome} (tema ${tema})`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("prontuario-tema", t), tema);
      await page.goto("./" + rota);
      await expect(page.getByRole("status")).toContainText("fármacos");
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const resumo = r.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}× — ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
      expect(resumo).toEqual([]);
    });
  }
  test(`acessibilidade v2: posologia em tabela com escalão destacado (tema ${tema})`, async ({ page }) => {
    await page.addInitScript((t) => {
      localStorage.setItem("prontuario-tema", t);
      sessionStorage.setItem("prontuario-renal", JSON.stringify({ age: "80", sex: "M", wt: "60", scr: "2.0", u: "mg" }));
    }, tema);
    await page.goto("./#/ficha/gentamicina");
    await expect(page.getByRole("status")).toContainText("fármacos");
    await abrirCaixa(page.getByTestId("posologia-completa"));
    await expect(page.locator("[data-ativo]")).toBeVisible();
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(r.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}× — ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
  });
}

test("título do documento acompanha a rota", async ({ page }) => {
  await page.goto("./");
  await expect(page).toHaveTitle("Consultar medicamentos | Prontuário Clínico");
  await page.goto("./#/ficha/metformina");
  await expect(page).toHaveTitle("Metformina — Monografia | Prontuário Clínico");
  await page.goto("./#/interacoes");
  await expect(page).toHaveTitle("Verificador de interações | Prontuário Clínico");
});
