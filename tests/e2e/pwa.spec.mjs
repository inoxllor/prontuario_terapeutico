// PWA: manifest, service worker, funcionamento offline e indicação da origem/data dos dados.
import { test, expect } from "@playwright/test";

import { TOTAL_PUBLICADAS } from "../total-fichas.mjs";

test("manifest válido e ícones acessíveis", async ({ page, request }) => {
  await page.goto("v1/");
  const href = await page.locator('link[rel="manifest"]').getAttribute("href");
  const murl = new URL(href, page.url());
  const m = await (await request.get(murl.href)).json();
  expect(m.lang).toBe("pt-PT");
  expect(m.display).toBe("standalone");
  expect(m.start_url).toBeTruthy();
  const tamanhos = m.icons.map((i) => i.sizes);
  expect(tamanhos).toEqual(expect.arrayContaining(["192x192", "512x512"]));
  for (const i of m.icons) expect((await request.get(new URL(i.src, murl).href)).status()).toBe(200);
});

test("com rede: indica que as fichas vêm do servidor e a data", async ({ page }) => {
  await page.goto("v1/");
  await expect(page.locator("#stat")).toContainText(`${TOTAL_PUBLICADAS} fármacos`);
  await expect(page.locator("#sync")).toHaveAttribute("data-estado", "rede");
  await expect(page.locator("#synct")).toContainText("Fichas atualizadas a partir do servidor em");
});

test("sem rede: abre, pesquisa e avisa que mostra a cópia local", async ({ page, context }) => {
  await page.goto("v1/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload(); // a página passa a ser controlada pelo service worker
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  await expect(page.locator("#stat")).toContainText(`${TOTAL_PUBLICADAS} fármacos`);

  await context.setOffline(true);
  await page.reload();
  await expect(page.locator("#stat")).toContainText(`${TOTAL_PUBLICADAS} fármacos`);
  await expect(page.locator("#sync")).toHaveAttribute("data-estado", "cache");
  await expect(page.locator("#synct")).toContainText("Sem ligação: a mostrar a cópia local das fichas obtida em");
  await page.fill("#q", "metformina");
  await page.locator('button.card[data-id="metformina"]').click();
  await expect(page.locator("article.mono h2")).toHaveText("Metformina");
  await context.setOffline(false);
});

test.describe("sem service worker", () => {
  test.use({ serviceWorkers: "block" });
  test("ficheiro de fichas em falta: avisa que a lista está incompleta", async ({ page }) => {
    await page.route("**/edicao/g05.json", (r) => r.abort());
    await page.goto("v1/");
    await expect(page.locator("#sync")).toHaveAttribute("data-estado", "incompleto");
    await expect(page.locator("#synct")).toContainText("1 de 23 ficheiros de fichas não foram carregados");
    await expect(page.locator("#sync")).toHaveClass(/av/);
  });
});
