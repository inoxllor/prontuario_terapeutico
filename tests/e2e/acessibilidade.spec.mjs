// Acessibilidade da v2: axe-core (regras WCAG 2.0/2.1 A e AA) nas páginas principais, em tema claro e escuro.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGINAS = [
  ["lista", ""], ["grupo", "#/grupo/3"], ["ficha", "#/ficha/metformina"], ["indices", "#/indices/gravidez"],
  ["interacoes", "#/interacoes"], ["formulario", "#/novo"], ["dados", "#/dados"], ["favoritos", "#/favoritos"],
];

for (const tema of ["light", "dark", "contraste-claro", "oceano"]) {
  for (const [nome, rota] of PAGINAS) {
    test(`acessibilidade v2: ${nome} (tema ${tema})`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("prontuario-tema", t), tema);
      await page.goto("v2/" + rota);
      await expect(page.getByRole("status")).toContainText("fármacos");
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      const resumo = r.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}× — ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
      expect(resumo).toEqual([]);
    });
  }
}
