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
const FICHA_SEM_VIAS = { "metoclopramida": { dci: "Metoclopramida", grupo: 6, apres: "Comprimidos 10 mg", pos: "Adultos: 10 mg PO até 3 vezes/dia.", intx: "Sem interações clinicamente relevantes descritas.", int: [] } };
const semVias = (page) => page.addInitScript((v) => localStorage.setItem("prontuario-local", JSON.stringify(v)), FICHA_SEM_VIAS);
const abrirPosologia = async (page, id) => {
  await page.goto(`./#/ficha/${id}`);
  await page.getByRole("tab", { name: "Posologia" }).click();
};

test("v2: carrega todas as fichas sem erros e indica a origem dos dados", async ({ page }) => {
  const erros = await abrir(page);
  await expect(page.getByRole("status")).toHaveAttribute("data-estado", "rede");
  await expect(page.locator("a[data-id]")).toHaveCount(TOTAL_FICHAS);
  expect(erros).toEqual([]);
});

test("v2: pesquisa e abre monografia com separadores e estado de validação", async ({ page }) => {
  await abrir(page);
  await page.fill("#pesquisa", "Risidon");
  await page.press("#pesquisa", "Escape"); // fecha as sugestões
  await page.locator('main a[data-id="metformina"]').click();
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("Metformina");
  await expect(page.getByTestId("estado-validacao")).toContainText("validada pelo RG");
  const tabs = await page.getByRole("tab").allTextContents();
  expect(tabs.slice(0, 5)).toEqual(["Posologia", "Indicações", "Reações adversas", "Contraindicações e precauções", "Interações"]);
  // navegação por teclado entre separadores
  await page.getByRole("tab", { name: "Posologia" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Indicações", exact: true })).toHaveAttribute("aria-selected", "true");
});

test("v2: campos vazios mostram o aviso obrigatório", async ({ page }) => {
  await abrir(page, { rota: "#/ficha/clemastina" });
  await page.getByRole("tab", { name: "Gravidez e aleitamento" }).click();
  await expect(page.getByRole("tabpanel").locator('[data-vazio="true"]').first()).toHaveText("Informação não disponível ou não validada.");
});

test("v2: ficha mostra o código ATC com fonte, data e estado não validado", async ({ page }) => {
  await abrir(page);
  await page.goto("./#/ficha/paracetamol");
  const atc = page.getByTestId("atc");
  await expect(atc).toContainText("N02BE01");
  await expect(atc).toContainText("OMS");
  await expect(atc).toContainText(/consultado em \d\d-\d\d-\d{4}/);
  await expect(atc).toContainText("Não validado");
  await expect(atc).toContainText("atualizado em 20-01-2026");
  // Datas mostradas como DD-MM-AAAA (pedido do RG)
  await expect(page.getByRole("status")).toContainText(/em \d\d-\d\d-\d{4}, \d\d:\d\d/);
  await expect(page.getByRole("status")).toContainText("revista em 09-12-2026");
  await expect(atc.getByRole("link", { name: "N02BE01" })).toHaveAttribute("href", /atcddd\.fhi\.no/);
});

test("v2: ficha validada mostra quem validou e quando", async ({ page }) => {
  await abrir(page);
  await page.goto("./#/ficha/oxigenio");
  await expect(page.getByTestId("estado-validacao")).toContainText("validada pelo RG em 12-12-2026");
});

test("v2: ficha do grupo 21 (plantas medicinais) não aparece como validada", async ({ page }) => {
  await abrir(page);
  await page.goto("./#/ficha/hipericao");
  await expect(page.getByRole("heading", { level: 2 })).toContainText("Hipericão");
  await expect(page.getByText("Plantas medicinais").first()).toBeVisible();
  await expect(page.getByTestId("estado-validacao")).not.toContainText("validada pelo");
});

test("v2: ficha do grupo 22 (psicadélicos) mostra o aviso sem AIM e não aparece como validada", async ({ page }) => {
  await abrir(page);
  await page.goto("./#/ficha/mdma");
  await expect(page.getByRole("heading", { level: 2 })).toContainText("MDMA");
  await expect(page.getByTestId("aviso-sem-aim")).toContainText("Sem AIM em Portugal/UE");
  await expect(page.getByTestId("estado-validacao")).not.toContainText("validada pelo");
});

test("v2: posologia indica as vias de administração", async ({ page }) => {
  await semVias(page);
  await abrir(page);
  await abrirPosologia(page, "metoclopramida");
  await expect(page.getByTestId("vias")).toContainText("PO");
  await expect(page.getByTestId("vias")).toContainText("não validadas");
  await abrirPosologia(page, "metformina");
  await expect(page.getByTestId("vias")).toContainText("PO");
  await expect(page.getByTestId("vias")).not.toContainText("não validadas");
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

test("v2: posologia em tabelas, com o texto da ficha e o escalão renal do doente destacado", async ({ page }) => {
  await abrir(page, { renal: { age: "80", sex: "M", wt: "60", scr: "2.0", u: "mg" } });
  await abrirPosologia(page, "amoxicilina");
  const adultos = page.getByRole("region", { name: "Adultos" });
  await expect(adultos.getByRole("row", { name: /Pneumonia da comunidade/ })).toContainText("500 mg–1 g 8/8 h.");
  await expect(page.getByTestId("ir").getByRole("row")).toHaveCount(6);
  await abrirPosologia(page, "gentamicina");
  await expect(page.locator("[data-ativo]")).toContainText("20–39");
  await expect(page.locator("[data-ativo]")).toContainText("48/48 h");
  await expect(page.getByTestId("nota-ir")).toHaveCount(0);
});

test("v2: a ficha abre na posologia, com faixa de resumo para prescrição", async ({ page }) => {
  await abrir(page, { renal: { age: "80", sex: "M", wt: "60", scr: "2.0", u: "mg" } });
  await page.goto("./#/ficha/gentamicina");
  await expect(page.getByRole("tab").first()).toHaveText("Posologia");
  await expect(page.getByRole("tab", { name: "Posologia" })).toHaveAttribute("aria-selected", "true");
  const resumo = page.getByTestId("resumo-prescricao");
  await expect(resumo).toContainText("IV");
  await expect(resumo).toContainText("3–6 mg/kg/dia IV ou IM");
  await expect(resumo).toContainText("+1 indicação");
  await expect(resumo.getByRole("button")).toContainText("Ajuste renal");
  await expect(resumo.getByRole("button")).toContainText("48/48 h");
  await page.goto("./#/ficha/amoxicilina");
  await page.getByRole("tab", { name: "Indicações", exact: true }).click();
  await page.getByTestId("resumo-prescricao").getByRole("button").click();
  await expect(page.getByRole("tab", { name: "Posologia" })).toHaveAttribute("aria-selected", "true");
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
  // 3.1: modelo com gravidade, consequência, mecanismo, recomendação e fonte
  const r = page.getByTestId("resultado-int");
  await expect(r.locator('[data-gravidade="grave"]').first()).toContainText("Grave");
  await expect(r.locator('[data-gravidade="grave"]').first()).toContainText("Mecanismo");
  await expect(r).toContainText("Informação não disponível ou não validada.");
  await expect(r).toContainText("Ficha de Sinvastatina (não validada contra o RCM)");
  await expect(page.getByTestId("duplicacoes")).toContainText("Sem duplicações");
});

test("v2: duplicação terapêutica (3.2)", async ({ page }) => {
  await abrir(page, { rota: "#/interacoes" });
  for (const n of ["Ibuprofeno", "Naproxeno"]) { await page.fill("#int-in", n); await page.press("#int-in", "Enter"); }
  await expect(page.getByTestId("duplicacoes")).toContainText("Ibuprofeno + Naproxeno: mesmo subgrupo químico ATC (M01AE); mesma classe (aine)");
});

test("v2: os 12 temas e a escolha partilhada com a v1", async ({ page }) => {
  await abrir(page);
  await expect(page.getByLabel("Tema de cores").locator("option")).toHaveCount(12);
  await page.getByLabel("Tema de cores").selectOption("oceano");
  await expect(page.locator("html")).toHaveAttribute("data-tema", "oceano");
  await page.goto("v1/");
  await expect(page.locator("#thm")).toHaveValue("oceano");
});

test("v2: ficheiro de fichas em falta avisa lista incompleta", async ({ page }) => {
  await page.route("**/data/edicao/g05.json", (r) => r.abort());
  await page.goto("./");
  await expect(page.getByRole("status")).toHaveAttribute("data-estado", "incompleto");
  await expect(page.getByRole("status")).toContainText("lista de fármacos está incompleta");
});

test("v2: navegação por grupo e subgrupo, com DCI do Prontuário ainda sem ficha", async ({ page }) => {
  await abrir(page);
  await page.locator('a[data-grupo="3"]').click();
  await expect(page.getByRole("heading", { level: 2 })).toContainText("3. Aparelho cardiovascular");
  const resumo = page.getByText(/^Subgrupos \(\d+\)$/);
  if (!(await page.locator("a[data-sg]").first().isVisible())) await resumo.click(); // no telemóvel começam fechados
  const sg = page.locator("a[data-sg]").first();
  const cod = await sg.getAttribute("data-sg");
  await sg.click();
  await expect(page).toHaveURL(new RegExp(`#/grupo/3/${cod.replace(/\./g, "\\.")}$`));
  await page.goto("./#/grupo/1");
  const pend = page.getByTestId("pendentes");
  await expect(pend).toBeVisible();
  const primeira = pend.locator("a").first();
  const dci = (await primeira.textContent()).split(" ")[0];
  await primeira.click();
  await expect(page.locator('input[name="dci"]')).toHaveValue(new RegExp("^" + dci));
});

test("v2: índices por gravidez com categorias e filtro", async ({ page }) => {
  await abrir(page, { rota: "#/indices/gravidez" });
  const ix = page.getByTestId("indice-gravidez");
  await expect(ix).toContainText("Categorias deduzidas automaticamente");
  await ix.getByRole("button", { name: /Contraindicado/ }).click();
  await expect(ix.locator("section").first()).toContainText("Contraindicado");
  await page.goto("./#/indices/grupo");
  await expect(page.getByTestId("indice-grupos")).toContainText(`${TOTAL_FICHAS} fármacos`);
});

test("v2: pesquisa tolerante a erros e sugestões", async ({ page }) => {
  await abrir(page);
  await page.fill("#pesquisa", "amoxicilna");
  await expect(page.getByTestId("aproximada")).toBeVisible();
  await expect(page.locator('main a[data-id="amoxicilina"]')).toBeVisible();
  await page.fill("#pesquisa", "metfor");
  await expect(page.getByRole("option", { name: /Metformina/ })).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("Metformina");
});

test("v2: pesquisa por código ATC completo e parcial", async ({ page }) => {
  await abrir(page);
  await page.fill("#pesquisa", "J01CA04");
  await page.press("#pesquisa", "Escape");
  await expect(page.locator('main a[data-id="amoxicilina"]')).toBeVisible();
  await expect(page.getByTestId("aproximada")).toHaveCount(0);
  await page.fill("#pesquisa", "C09AA");
  await page.press("#pesquisa", "Escape");
  await expect(page.locator('main a[data-id="ramipril"]')).toBeVisible();
});

test("v2: filtro por via de administração", async ({ page }) => {
  await abrir(page);
  await page.selectOption('select[name="filtro-via"]', "oftálmica");
  const n = parseInt(await page.getByTestId("contagem").textContent());
  expect(n).toBeGreaterThan(0);
  expect(n).toBeLessThan(TOTAL_FICHAS);
});

test("v2: favoritos e histórico", async ({ page }) => {
  await abrir(page, { rota: "#/ficha/metformina" });
  await page.getByTestId("favorito").click();
  await expect(page.getByTestId("favorito")).toHaveAttribute("aria-pressed", "true");
  await page.goto("./#/ficha/sinvastatina");
  await page.goto("./#/favoritos");
  await expect(page.getByTestId("favoritos")).toContainText("Metformina");
  await expect(page.getByTestId("historico")).toContainText("Sinvastatina");
  await page.reload();
  await expect(page.getByTestId("favoritos")).toContainText("Metformina");
});

test("v2: acrescentar, editar e remover uma ficha; aparece também na v1", async ({ page }) => {
  await abrir(page, { rota: "#/novo" });
  await page.fill('input[name="dci"]', "Fármaco de teste v2");
  await page.fill('textarea[name="intx"]', "Sem interações clinicamente relevantes descritas.");
  await page.getByRole("button", { name: "Guardar fármaco" }).click();
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("Fármaco de teste v2");
  await expect(page.getByTestId("estado-validacao")).toContainText("introduzida pelo utilizador");
  await page.getByRole("link", { name: "Editar" }).click();
  await page.fill('textarea[name="ind"]', "Indicação de teste.");
  await page.getByRole("button", { name: "Guardar fármaco" }).click();
  await page.getByRole("tab", { name: "Indicações", exact: true }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Indicação de teste.");
  await page.getByRole("tab", { name: "Fonte" }).click();
  await expect(page.getByTestId("historico-alteracoes")).toContainText("Editada");
  await expect(page.getByTestId("historico-alteracoes")).toContainText("indicações");
  await expect(page.getByTestId("historico-alteracoes")).toContainText("Criada");
  await page.goto("v1/");
  await page.fill("#q", "Fármaco de teste v2");
  await expect(page.locator('button.card[data-id="farmaco-de-teste-v2"]')).toBeVisible();
  await page.goto("./#/ficha/farmaco-de-teste-v2");
  await page.getByRole("button", { name: "Remover" }).click();
  await expect(page.locator('main a[data-id="farmaco-de-teste-v2"]')).toHaveCount(0);
});

test("v2: importação valida os dados e não executa HTML", async ({ page }) => {
  let dialogo = false;
  page.on("dialog", (d) => { dialogo = true; d.dismiss(); });
  await abrir(page, { rota: "#/dados" });
  await page.fill("#imp", JSON.stringify([{ id: "teste-xss", dci: "<img src=x onerror=alert(1)>Teste XSS", grupo: 1, rcm: "javascript:alert(3)", int: [["a", "b", 9]] }]));
  await page.getByRole("button", { name: "Importar" }).click();
  await expect(page.getByTestId("msg-dados")).toContainText("1 fármaco(s) importado(s)");
  await page.goto("./#/ficha/teste-xss");
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("<img src=x onerror=alert(1)>Teste XSS");
  await expect(page.locator("main img")).toHaveCount(0);
  await expect(page.locator('a[href^="javascript:"]')).toHaveCount(0);
  expect(dialogo).toBe(false);
});

test("v2: funciona sem rede e avisa que mostra a cópia local", async ({ page, context }) => {
  await page.goto("./");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller?.scriptURL ?? "")).toMatch(/:\d+\/sw\.js$/);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole("status")).toHaveAttribute("data-estado", "cache");
  await expect(page.getByRole("status")).toContainText("Sem ligação: a mostrar a cópia local");
  await page.goto("./#/ficha/metformina");
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("Metformina");
  await context.setOffline(false);
});

test("v2: favoritos antigos do localStorage passam para IndexedDB", async ({ page }) => {
  await page.addInitScript(() => { if (!sessionStorage.getItem("x")) { localStorage.setItem("prontuario-favoritos", JSON.stringify(["sinvastatina"])); sessionStorage.setItem("x", "1"); } });
  await abrir(page, { rota: "#/favoritos" });
  await expect(page.getByTestId("favoritos")).toContainText("Sinvastatina");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("prontuario-favoritos"))).toBeNull();
  const emIdb = await page.evaluate(() => new Promise((ok) => { const r = indexedDB.open("prontuario"); r.onsuccess = () => { const g = r.result.transaction("preferencias").objectStore("preferencias").get("favoritos"); g.onsuccess = () => ok(g.result); }; }));
  expect(emIdb).toEqual(["sinvastatina"]);
  await page.reload();
  await expect(page.getByTestId("favoritos")).toContainText("Sinvastatina");
});

test("troca de versões: /v2/ redireciona para a raiz mantendo o endereço da ficha; v1 em /v1/", async ({ page }) => {
  await page.goto("v2/#/ficha/metformina");
  await expect(page).toHaveURL(/:\d+\/#\/ficha\/metformina$/);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("Metformina");
  await page.getByRole("link", { name: "Versão anterior (v1)" }).click();
  await expect(page.locator("#stat")).toContainText(`${TOTAL_FICHAS} fármacos`);
});

test("v2: calculadoras (Fase 4) com resultados das tabelas publicadas", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/calculadoras" });
  await expect(page.getByTestId("aviso-calculadoras")).toContainText("revistos pelo RG em 11-12-2026");

  const imc = page.getByTestId("calc-imc");
  await imc.locator('[name="imc-peso"]').fill("70");
  await imc.locator('[name="imc-altura"]').fill("175");
  await expect(imc.getByTestId("valor")).toHaveText("22,9");
  await expect(imc.getByTestId("resultado")).toContainText("Peso normal");

  const cha = page.getByTestId("calc-cha2ds2");
  await cha.locator('[name="cha-idade"]').fill("78");
  await cha.locator('[name="cha-sexo"]').selectOption("F");
  await cha.getByLabel("Hipertensão").check();
  await expect(cha.getByTestId("valor")).toHaveText("3");
  await expect(cha.getByTestId("vasc")).toHaveText("4");

  const curb = page.getByTestId("calc-curb65");
  for (const [n, v] of [["curb-idade", "70"], ["curb-ureia", "50"], ["curb-fr", "20"], ["curb-pas", "120"], ["curb-pad", "70"]]) await curb.locator(`[name="${n}"]`).fill(v);
  await curb.locator('[name="curb-unidade"]').selectOption("mg");
  await expect(curb.getByTestId("valor")).toHaveText("2"); // idade ≥ 65 + ureia 50 mg/dL (> 7 mmol/L)

  const news = page.getByTestId("calc-news2");
  for (const [n, v] of [["news-fr", "26"], ["news-spo2", "95"], ["news-pas", "105"], ["news-pulso", "115"], ["news-temp", "38,5"]]) await news.locator(`[name="${n}"]`).fill(v);
  await news.getByLabel("Com oxigénio suplementar").check();
  await expect(news.getByTestId("valor")).toHaveText("10"); // 3 + 1 + 2 + 1 + 2 + 0 + 1
  await expect(news.getByTestId("resultado")).toContainText("alto");
  expect(erros).toEqual([]);
});

test("v2: comparador de medicamentos (4.3)", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/ficha/ibuprofeno" });
  await page.getByRole("link", { name: "Comparar", exact: true }).last().click();
  await expect(page).toHaveURL(/#\/comparar\?ids=ibuprofeno$/);
  for (const n of ["Naproxeno", "Paracetamol"]) {
    await page.fill("#cmp-in", n);
    await page.press("#cmp-in", "Enter");
    await expect(page).toHaveURL(new RegExp("ids=.*" + n.toLowerCase() + "$"));
  }
  await expect(page).toHaveURL(/ids=ibuprofeno,naproxeno,paracetamol$/);
  await expect(page.locator("#cmp-in")).toBeDisabled();
  const t = page.getByTestId("comparacao");
  await expect(t.locator("thead th")).toHaveCount(3);
  await expect(t.locator('tbody[data-campo="pos"] th')).toHaveText(/Posologia \(adultos\)/);
  await expect(page.getByTestId("cmp-alertas")).toContainText("Possível duplicação: Ibuprofeno + Naproxeno");
  const antes = await t.locator("tbody").count();
  await page.getByLabel("Mostrar só os campos diferentes").check();
  expect(await t.locator("tbody").count()).toBeLessThanOrEqual(antes);
  await page.getByRole("button", { name: "Retirar Paracetamol" }).click();
  await expect(page).toHaveURL(/ids=ibuprofeno,naproxeno$/);
  expect(erros).toEqual([]);
});

test("v2: aviso clínico visível, estado de validação na lista e navegação sem secções escondidas", async ({ page, isMobile }) => {
  const erros = await abrir(page);
  const aviso = page.getByTestId("aviso-clinico");
  await expect(aviso).toBeVisible();
  await expect(aviso).toContainText(new RegExp(`\\d+ de ${TOTAL_FICHAS} fichas validadas pelo revisor`));
  await expect(page.locator('a[data-id] [data-estado="validada"]').first()).toBeVisible();
  await expect(page.locator('a[data-id] [data-estado]')).toHaveCount(TOTAL_FICHAS);
  if (isMobile) {
    const barra = page.getByTestId("nav-inferior");
    await expect(barra).toBeVisible();
    for (const n of ["Consultar", "Interações", "Calculadoras", "Favoritos"]) await expect(barra.getByRole("link", { name: n })).toBeVisible();
    await barra.getByRole("button", { name: "Mais" }).click();
    await barra.getByRole("link", { name: "Dados" }).click();
    await expect(page).toHaveURL(/#\/dados$/);
    await expect(barra.getByRole("link", { name: "Dados" })).toHaveCount(0);
    const largura = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(largura).toBeLessThanOrEqual(0);
  } else {
    await expect(page.getByTestId("nav-inferior")).toBeHidden();
    for (const n of ["Índices", "Comparar", "Adicionar", "Dados"]) await expect(page.locator("header").getByRole("link", { name: n })).toBeVisible();
  }
  expect(erros).toEqual([]);
});
