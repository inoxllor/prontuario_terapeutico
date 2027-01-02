// Testes de interface da versão atual (index.html). Verificam o comportamento da aplicação,
// não a correção clínica das fichas, que depende de revisão humana contra o RCM.
import { test, expect } from "@playwright/test";

import { TOTAL_PUBLICADAS } from "../total-fichas.mjs";

/** Abre a página, recolhe erros de consola e espera pelo carregamento dos pacotes edicao/gNN.json. */
async function abrir(page, { renal } = {}) {
  const erros = [];
  page.on("pageerror", (e) => erros.push(e.message));
  page.on("console", (m) => m.type() === "error" && erros.push(m.text()));
  if (renal) await page.addInitScript((v) => sessionStorage.setItem("prontuario-renal", JSON.stringify(v)), renal);
  await page.goto("v1/");
  await expect(page.locator("#stat")).toContainText(`${TOTAL_PUBLICADAS} fármacos`);
  return erros;
}

// Todas as fichas da base já têm vias validadas: o caso deduzido usa uma ficha editada pelo utilizador sem o campo vias.
const FICHA_SEM_VIAS = { "metoclopramida": { dci: "Metoclopramida", grupo: 6, apres: "Comprimidos 10 mg", pos: "Adultos: 10 mg PO até 3 vezes/dia.", intx: "Sem interações clinicamente relevantes descritas.", int: [] } };
const semVias = (page) => page.addInitScript((v) => localStorage.setItem("prontuario-local", JSON.stringify(v)), FICHA_SEM_VIAS);
async function abrirFicha(page, id) {
  await page.goto("v1/#consultar");
  await page.locator(`button.card[data-id="${id}"]`).click();
  await expect(page.locator("article.mono")).toBeVisible();
}

test("carrega todas as fichas sem erros de JavaScript", async ({ page }) => {
  const erros = await abrir(page);
  expect(erros).toEqual([]);
  await expect(page.locator("button.card")).toHaveCount(TOTAL_PUBLICADAS);
});

test("pesquisa por DCI, nome comercial e sem acentos", async ({ page }) => {
  await abrir(page);
  await page.fill("#q", "metformina");
  await expect(page.locator('button.card[data-id="metformina"]')).toBeVisible();
  await page.fill("#q", "Risidon");
  await expect(page.locator('button.card[data-id="metformina"]')).toBeVisible();
  await page.fill("#q", "acido valproico");
  await expect(page.locator('button.card[data-id="acido-valproico"]')).toBeVisible();
  await page.fill("#q", "xyzxyzxyz");
  await expect(page.locator("button.card")).toHaveCount(0);
});

test("monografia mostra as secções na ordem obrigatória e o aviso de confirmação", async ({ page }) => {
  await abrir(page);
  await abrirFicha(page, "metformina");
  const titulos = await page.locator("article.mono .sec h3").allTextContents();
  const ordem = ["Indicações", "Reações adversas", "Contraindicações e precauções", "Interações", "Posologia"];
  expect(titulos.slice(0, ordem.length)).toEqual(ordem);
  await expect(page.locator("article.mono .meta")).toContainText("confirmar no RCM");
});

test("campos sem dados mostram 'Informação não disponível ou não validada.'", async ({ page }) => {
  await abrir(page);
  await abrirFicha(page, "naloxona");
  const pos = page.locator("article.mono .sec", { has: page.getByRole("heading", { name: "Posologia", exact: true }) });
  await expect(pos.locator("p.psub", { hasText: "Insuficiência renal:" })).toContainText("Informação não disponível ou não validada.");
  await expect(pos.locator("p.psub", { hasText: "Insuficiência hepática:" })).toContainText("Informação não disponível ou não validada.");
});

// Valores de referência calculados à mão a partir das fórmulas publicadas:
// Cockcroft-Gault (1976): ClCr = (140 − idade) × peso / (72 × Cr) [× 0,85 se mulher]
// CKD-EPI 2021 sem raça (Inker et al., NEJM 2021;385:1737-49).
test("calculadora renal: Cockcroft-Gault e CKD-EPI 2021 com valores de referência", async ({ page }) => {
  // Homem, 60 anos, 70 kg, Cr 1,0 mg/dL, sem altura → CG = 80×70/72 = 77,8; CKD-EPI 2021 = 86
  await abrir(page, { renal: { age: "60", sex: "M", wt: "70", scr: "1.0", u: "mg" } });
  await abrirFicha(page, "metformina");
  const out = page.locator("#cout");
  await expect(out).toContainText("ClCr (Cockcroft-Gault)78");
  await expect(out).toContainText("TFGe (CKD-EPI 2021)86");
});

test("calculadora renal: mulher e creatinina em µmol/L", async ({ page }) => {
  // Mulher, 50 anos, 60 kg, Cr 53,04 µmol/L (= 0,6 mg/dL) → CG = 90×60/(72×0,6)×0,85 = 106,3; CKD-EPI 2021 = 109
  await abrir(page, { renal: { age: "50", sex: "F", wt: "60", scr: "53.04", u: "umol" } });
  await abrirFicha(page, "metformina");
  await expect(page.locator("#cout")).toContainText("ClCr (Cockcroft-Gault)106");
  await expect(page.locator("#cout")).toContainText("TFGe (CKD-EPI 2021)109");
});

test("calculadora renal: destaca o escalão de ajuste da ficha", async ({ page }) => {
  // Homem, 80 anos, 60 kg, Cr 2,0 mg/dL → CKD-EPI 2021 = 33: deve destacar o escalão "30–44" da ficha da metformina
  await abrir(page, { renal: { age: "80", sex: "M", wt: "60", scr: "2.0", u: "mg" } });
  await abrirFicha(page, "metformina");
  await expect(page.locator("#cout")).toContainText("TFGe (CKD-EPI 2021)33");
  await expect(page.locator("#irbox .hl")).toContainText("30–44");
});

test("calculadora renal: introdução manual dos dados", async ({ page }) => {
  await abrir(page);
  await abrirFicha(page, "metformina");
  await expect(page.locator("#cout")).toContainText("Preencha idade, peso e creatinina");
  await page.fill('input[data-r="age"]', "60");
  await page.fill('input[data-r="wt"]', "70");
  await page.fill('input[data-r="scr"]', "1,0");
  await expect(page.locator("#cout")).toContainText("ClCr (Cockcroft-Gault)78");
});

test("verificador de interações deteta interação registada e mantém o aviso", async ({ page }) => {
  await abrir(page);
  await page.goto("v1/#interacoes");
  for (const n of ["Sinvastatina", "Gemfibrozil"]) {
    await page.fill("#ixin", n);
    await page.press("#ixin", "Enter");
  }
  await expect(page.locator("#ixres")).toContainText("Sinvastatina + Gemfibrozil");
  await expect(page.locator("#ixres")).toContainText("Ausência de alerta não garante ausência de interação");
});

test("verificador sem interações registadas não afirma segurança", async ({ page }) => {
  await abrir(page);
  await page.goto("v1/#interacoes");
  for (const n of ["Cetirizina", "Paracetamol"]) {
    await page.fill("#ixin", n);
    await page.press("#ixin", "Enter");
  }
  await expect(page.locator("#ixres")).toContainText("Ausência de alerta não garante ausência de interação");
});

test("importação de JSON não executa HTML nem ligações javascript:", async ({ page }) => {
  await abrir(page);
  let dialogo = false;
  page.on("dialog", (d) => { dialogo = true; d.dismiss(); });
  const malicioso = [{ id: "teste-xss", dci: "<img src=x onerror=alert(1)>Teste XSS", grupo: 1, ind: "<script>alert(2)</script>", rcm: "javascript:alert(3)", int: [] }];
  await page.goto("v1/#dados");
  await page.fill("#imp", JSON.stringify(malicioso));
  await page.click("#impb");
  await page.goto("v1/#consultar");
  await page.fill("#q", "Teste XSS");
  await page.locator('button.card[data-id="teste-xss"]').click();
  await expect(page.locator("article.mono h2")).toHaveText("<img src=x onerror=alert(1)>Teste XSS");
  await expect(page.locator("article.mono img")).toHaveCount(0);
  await expect(page.locator('article.mono a[href^="javascript:"]')).toHaveCount(0);
  expect(dialogo).toBe(false);
});

test("tema escolhido persiste após recarregar", async ({ page }) => {
  await abrir(page);
  const opcoes = await page.locator("#thm option").evaluateAll((os) => os.map((o) => o.value));
  const escolhido = opcoes.find((v) => v !== "auto");
  await page.selectOption("#thm", escolhido);
  await page.reload();
  await expect(page.locator("#thm")).toHaveValue(escolhido);
});

test("separador Índices abre e lista fichas", async ({ page }) => {
  await abrir(page);
  await page.goto("v1/#indices/gravidez");
  await expect(page.locator("#ixout")).not.toBeEmpty();
});

test("calculadora renal: sem escalão correspondente não afirma que não há ajuste", async ({ page }) => {
  // Homem, 30 anos, 80 kg, Cr 0,8 mg/dL → função renal normal; nenhum escalão da ficha da metformina corresponde
  await abrir(page, { renal: { age: "30", sex: "M", wt: "80", scr: "0.8", u: "mg" } });
  await abrirFicha(page, "metformina");
  await expect(page.locator("#irnote")).toContainText("Isto não significa que o ajuste seja desnecessário");
});

test("posologia indica as vias de administração (deduzidas e marcadas como não validadas)", async ({ page }) => {
  await semVias(page);
  await abrir(page);
  await abrirFicha(page, "metoclopramida");
  await expect(page.locator("#vias")).toContainText("PO");
  await expect(page.locator("#vias")).toContainText("não validadas");
});
test("ficha validada mostra quem validou e quando", async ({ page }) => {
  await abrir(page);
  await abrirFicha(page, "oxigenio");
  await expect(page.locator("article.mono .meta")).toContainText("Validada pelo RG em 12-12-2026");
});
test("grupo 21 Plantas medicinais: aparece no índice e as fichas abrem com o estado de validação", async ({ page }) => {
  await abrir(page);
  await expect(page.locator('#idx button[data-g="21"]')).toContainText("Plantas medicinais");
  await abrirFicha(page, "hipericao");
  await expect(page.locator("article.mono .grp")).toContainText("21 Plantas medicinais");
  // validada pelo RG no lote #127 (D34)
  await expect(page.locator("article.mono .meta")).toContainText("Validada pelo RG em 20-12-2026");
});
test("grupo 22 psicadélicos: aparece no índice e a ficha mostra o aviso sem AIM", async ({ page }) => {
  await abrir(page);
  await expect(page.locator('#idx button[data-g="22"]')).toContainText("Em investigação: psicadélicos");
  await abrirFicha(page, "psilocibina");
  await expect(page.locator("article.mono .semaim")).toContainText("Sem AIM em Portugal/UE");
  // validada pelo RG no lote #128 (D34): o aviso sem AIM continua visível
  await expect(page.locator("article.mono .meta")).toContainText("Validada pelo RG em 20-12-2026");
});
test("posologia mostra as vias validadas do campo vias sem o aviso", async ({ page }) => {
  await abrir(page);
  await abrirFicha(page, "metformina");
  await expect(page.locator("#vias")).toContainText("PO");
  await expect(page.locator("#vias")).not.toContainText("não validadas");
});

test("v1: enoxaparina sem escalão trocado, «Novo doente» e aviso de não verificado", async ({ page }) => {
  await abrir(page, { renal: { age: "75", sex: "F", wt: "60", scr: "5", u: "mg" } });
  await abrirFicha(page, "enoxaparina");
  await expect(page.locator("#irnote")).toContainText("<15: não recomendado");
  await expect(page.locator("#irnote")).not.toContainText("STEMI");
  await page.locator("[data-novo-doente]").click();
  await expect(page.locator('input[data-r="age"]')).toHaveValue("");
  await expect(page.locator("#cout")).toContainText("Preencha idade, peso e creatinina");
  await page.goto("v1/#interacoes");
  for (const n of ["Moclobemida", "Tramadol"]) { await page.fill("#ixin", n); await page.press("#ixin", "Enter"); }
  await expect(page.locator("#ixres")).toContainText("síndrome serotoninérgica");
  await page.locator("#ixclr").click();
  for (const n of ["Moclobemida", "Lactulose"]) { await page.fill("#ixin", n); await page.press("#ixin", "Enter"); }
  await expect(page.locator("#ixres")).toContainText("Não foi possível verificar: Moclobemida + Lactulose");
  await expect(page.locator("#ixres")).not.toContainText("Sem interações registadas");
});
