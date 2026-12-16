// Acessibilidade da v2: axe-core (regras WCAG 2.0/2.1 A e AA) nas páginas principais, em tema claro e escuro.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGINAS = [
  ["lista", ""], ["grupo", "#/grupo/3"], ["ficha", "#/ficha/metformina"], ["indices", "#/indices/gravidez"],
  ["interacoes", "#/interacoes"], ["formulario", "#/novo"], ["dados", "#/dados"], ["favoritos", "#/favoritos"], ["calculadoras", "#/calculadoras"], ["comparar", "#/comparar?ids=ibuprofeno,naproxeno,paracetamol"],
];

for (const tema of ["light", "dark", "contraste-claro", "oceano"]) {
  for (const [nome, rota] of PAGINAS) {
    test(`acessibilidade v2: ${nome} (tema ${tema})`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("prontuario-tema", t), tema);
      await page.goto("./" + rota);
      await expect(page.locator("[data-estado]")).toContainText("fármacos");
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const resumo = r.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}× — ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
      expect(resumo).toEqual([]);
    });
  }
  test(`acessibilidade v2: posologia em tabela com escalão destacado (tema ${tema})`, async ({ page }) => {
    await page.addInitScript((t) => {
      localStorage.setItem("prontuario-tema", t);
      localStorage.setItem("prontuario-renal", JSON.stringify({ age: "80", sex: "M", wt: "60", scr: "2.0", u: "mg" }));
    }, tema);
    await page.goto("./#/ficha/gentamicina");
    await expect(page.locator("[data-estado]")).toContainText("fármacos");
    await page.getByTestId("posologia-completa").locator("summary").click();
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

const TEMAS_COMPLETOS = ["auto", "light", "dark", "papel", "menta", "ceu", "contraste-claro", "grafite", "meia-noite", "oceano", "ambar", "contraste-escuro"];
const ROTAS_CRITICAS = [["lista", ""], ["monografia", "#/ficha/metformina"], ["interacoes", "#/interacoes"], ["formulario", "#/novo"], ["importacao", "#/dados"]];
for (const tema of TEMAS_COMPLETOS) {
  for (const [nome, rota] of ROTAS_CRITICAS) {
    test(`WCAG 2.2 AA: ${nome} no tema ${tema}`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("prontuario-tema", t), tema);
      await page.goto("./" + rota);
      await expect(page.locator("[data-estado]")).toContainText("fármacos");
      const resultado = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(resultado.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}×`)).toEqual([]);
    });
  }
}

test("contraste dos tokens de texto, botões e limites nos doze temas", async ({ page }) => {
  const temas = ["auto", "light", "dark", "papel", "menta", "ceu", "contraste-claro", "grafite", "meia-noite", "oceano", "ambar", "contraste-escuro"];
  for (const tema of temas) {
    await page.goto("./");
    await page.evaluate((t) => localStorage.setItem("prontuario-tema", t), tema);
    await page.reload();
    const resultado = await page.evaluate(() => {
      const css = getComputedStyle(document.documentElement);
      const cor = (nome) => css.getPropertyValue(nome).trim();
      const rgb = (s) => s.startsWith("#")
        ? [0, 2, 4].map((i) => parseInt(s.slice(i + 1, i + 3), 16))
        : s.match(/[\\d.]+/g).slice(0, 3).map(Number);
      const lum = (s) => rgb(s).map((v) => { const x = v / 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
      const cr = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + .05) / (lo + .05); };
      const bg = cor("--bg"), ink = cor("--ink"), mut = cor("--mut"), acc = cor("--acc"), onacc = cor("--onacc"), line = cor("--line"), soft = cor("--soft");
      const pares = [
        ["texto", cr(ink, bg), 4.5], ["texto secundário", cr(mut, bg), 4.5],
        ["acento em fundo", cr(acc, bg), 4.5], ["texto em botão", cr(onacc, acc), 4.5],
        ["limite de controlo", cr(line, bg), 3], ["texto em superfície", cr(ink, soft), 4.5],
        ["foco no cabeçalho", cr("rgb(255,255,255)", cor("--nav")), 4.5]
      ];
      return { tema: document.documentElement.dataset.tema, falhas: pares.filter(([, valor, minimo]) => valor < minimo).map(([nome, valor, minimo]) => ({ nome, valor, minimo })) };
    });
    expect(resultado.falhas, `contraste no tema ${tema}: ${JSON.stringify(resultado.falhas)}`).toEqual([]);
  }
});
