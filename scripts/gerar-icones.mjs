#!/usr/bin/env node
/** Gera os ícones PNG da PWA a partir de icons/icon.svg (ferramenta de desenvolvimento; usa o Chromium do Playwright). */
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "icons");
const svg = readFileSync(join(dir, "icon.svg"), "utf8");
const browser = await chromium.launch();
for (const [nome, lado] of [["icon-192.png", 192], ["icon-512.png", 512], ["apple-touch-icon.png", 180]]) {
  const page = await browser.newPage({ viewport: { width: lado, height: lado } });
  await page.setContent(`<style>*{margin:0}svg{display:block;width:${lado}px;height:${lado}px}</style>${svg}`);
  await page.screenshot({ path: join(dir, nome), omitBackground: false });
  await page.close();
}
await browser.close();
console.log("Ícones gerados em icons/");
