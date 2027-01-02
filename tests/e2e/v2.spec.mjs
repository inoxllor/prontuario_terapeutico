// Testes de interface da v2 (na raiz do site desde a tarefa 1.8). Mesmos cenários de referência da v1.
import { test, expect } from "@playwright/test";

import { TOTAL_PUBLICADAS } from "../total-fichas.mjs";

async function abrir(page, { renal, rota = "" } = {}) {
  const erros = [];
  page.on("pageerror", (e) => erros.push(e.message));
  page.on("console", (m) => m.type() === "error" && erros.push(m.text()));
  if (renal) await page.addInitScript((v) => sessionStorage.setItem("prontuario-renal", JSON.stringify(v)), renal);
  await page.goto("./" + rota);
  await expect(page.getByRole("status")).toContainText(`${TOTAL_PUBLICADAS} fármacos`);
  return erros;
}
// Substitui localmente a ficha de metoclopramida para testar vias deduzidas
// sem alterar os dados publicados. A chave partilhada pela v1/v2 é prontuario-local.
async function semVias(page, pos = "") {
  await page.addInitScript((textoPos) => {
    const f = {
      id: "metoclopramida",
      dci: "Metoclopramida",
      grupo: 6,
      int: [],
      ...(textoPos ? { pos: textoPos } : {}),
    };
    const locais = JSON.parse(localStorage.getItem("prontuario-local") || "{}");
    locais[f.id] = f;
    localStorage.setItem("prontuario-local", JSON.stringify(locais));
  }, pos);
}
/** A calculadora renal da ficha só abre a pedido (D63). */
async function abrirCalculadora(page) {
  const b = page.getByTestId("abrir-calculadora");
  if ((await b.getAttribute("aria-expanded")) === "false") await b.click();
}
/** As ações menos usadas da ficha estão em «Mais ações». */
async function maisAcoes(page) {
  await expect(page.getByTestId("favorito")).toBeVisible();
  const b = page.getByRole("button", { name: "Mais ações" });
  if (await b.isVisible()) await b.click();
}
/** A lista mostra 100 fichas de cada vez: abre todas as partes. */
async function mostrarTudo(page) {
  const mais = page.getByTestId("mostrar-mais");
  await expect(page.locator("a[data-id]").first()).toBeVisible();
  while (await mais.count()) await mais.click();
}
const abrirPosologia = async (page, id) => {
  await page.goto(`./#/ficha/${id}`);
  await expect(page.locator(`article h2`)).toBeVisible();
  await expect(page.getByTestId("cartao-ir")).toBeVisible();
};

test("v2: carrega todas as fichas sem erros e indica a origem dos dados", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/grupo" });
  await expect(page.getByRole("status")).toHaveAttribute("data-estado", "rede");
  await mostrarTudo(page);
  await expect(page.locator("a[data-id]")).toHaveCount(TOTAL_PUBLICADAS);
  expect(erros).toEqual([]);
});

test("v2: pesquisa e abre monografia com secções e estado de validação", async ({ page }) => {
  await abrir(page);
  await page.fill("#pesquisa", "Risidon");
  await page.press("#pesquisa", "Escape"); // fecha as sugestões
  await page.locator('main a[data-id="metformina"]').click();
  // a página inicial com resultados tem dois h2 (título e resultados) até a ficha abrir: procurar o h2 pelo nome
  await expect(page.getByRole("heading", { level: 2, name: "Metformina", exact: true })).toBeVisible();
  await expect(page.getByTestId("estado-validacao")).toContainText("validada pelo RG");
  // Ordem de consulta (folha de referência, proposta B, 17-12-2026): igual à barra de secções.
  const titulos = await page.locator("article h3").allTextContents();
  expect(titulos.slice(0, 6).map((t) => t.replace(/^\W+\s/u, ""))).toEqual(["Posologia", "Indicações", "Contraindicações", "Interações", "Reações adversas", "Precauções"]);
  // sem caixas recolhíveis: todas as secções estão sempre visíveis
  await expect(page.locator("article details[data-secao]")).toHaveCount(0);
  for (const id of ["ind", "ci", "int", "ea", "prec", "pop", "fonte"]) await expect(page.locator(`section[data-secao="${id}"]`)).toBeVisible();
  await expect(page.locator('section[data-secao="ci"] li').first()).toBeVisible();
});

test("v2: campos vazios mostram o aviso obrigatório", async ({ page }) => {
  // ficha local sem texto (semVias): o teste não depende de haver fichas publicadas com campos vazios
  await semVias(page);
  await abrir(page, { rota: "#/ficha/metoclopramida" });
  const sec = page.locator('section[data-secao="pop"]');
  await expect(sec.locator('[data-vazio="true"]').first()).toHaveText("Informação não disponível ou não validada.");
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

test("v2: ficha do grupo 21 (plantas medicinais) mostra o estado de validação", async ({ page }) => {
  await abrir(page);
  await page.goto("./#/ficha/hipericao");
  await expect(page.getByRole("heading", { level: 2 })).toContainText("Hipericão");
  await expect(page.getByText("Plantas medicinais").first()).toBeVisible();
  await expect(page.getByTestId("estado-validacao")).toContainText("validada pelo RG");
});

test("v2: ficha do grupo 22 (psicadélicos) mantém o aviso sem AIM depois de validada", async ({ page }) => {
  await abrir(page);
  await page.goto("./#/ficha/mdma");
  await expect(page.getByRole("heading", { level: 2 })).toContainText("MDMA");
  await expect(page.getByTestId("aviso-sem-aim")).toContainText("Sem AIM em Portugal/UE");
  await expect(page.getByTestId("estado-validacao")).toContainText("validada pelo RG");
});

test("v2: posologia indica as vias de administração", async ({ page }) => {
  await semVias(page, "10 mg PO; IV; IM");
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
  await abrirCalculadora(page);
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
  await expect(adultos.getByRole("row", { name: /Pneumonia da comunidade/ })).toContainText("500 mg–1 g cada 8 h.");
  // 4 linhas: «máx. 500 mg/dia» fica na linha da diálise peritoneal, não numa linha solta.
  await expect(page.getByTestId("ir").getByRole("row")).toHaveCount(4);
  await expect(page.getByTestId("ir").getByRole("row", { name: /Diálise peritoneal/ })).toContainText("máx. 500 mg/dia");
  await abrirPosologia(page, "gentamicina");
  await expect(page.locator("[data-ativo]")).toContainText("20–39");
  await expect(page.locator("[data-ativo]")).toContainText("cada 48 h");
  await expect(page.getByTestId("nota-ir")).toHaveCount(0);
});

test("v2: a posologia é o primeiro bloco da ficha, numa só vista", async ({ page }) => {
  await abrir(page, { renal: { age: "80", sex: "M", wt: "60", scr: "2.0", u: "mg" } });
  await page.goto("./#/ficha/gentamicina");
  await expect(page.locator("article h3").first()).toContainText("Posologia");
  const cartoes = page.getByTestId("cartoes-posologia");
  await expect(cartoes).toBeInViewport();
  await expect(page.getByTestId("cartao-adultos")).toContainText("IV");
  await expect(page.getByTestId("cartao-adultos")).toContainText("3–6 mg/kg/dia IV ou IM");
  await expect(page.getByTestId("cartao-ir")).toContainText("cada 48 h");
  await expect(page.getByTestId("cartao-ir")).toContainText("escalão do doente");
  await expect(page.locator("[data-ativo]")).toBeVisible();
  // ficha sem texto num campo mostra o aviso obrigatório no cartão, sem inventar valores
});

test("v2: cartão renal sem escalão correspondente não mostra a dose de outro escalão", async ({ page }) => {
  await abrir(page, { renal: { age: "80", sex: "M", wt: "60", scr: "4.0", u: "mg" } });
  await page.goto("./#/ficha/gentamicina");
  await expect(page.getByTestId("nota-ir")).toContainText("nenhum escalão de ajuste desta ficha corresponde");
  await expect(page.locator("[data-ativo]")).toHaveCount(0);
});

test("v2: ficha sem dados de posologia mostra aviso em vez das tabelas", async ({ page }) => {
  await semVias(page);
  await abrir(page, { rota: "#/ficha/metoclopramida" });
  await expect(page.getByTestId("posologia-indisponivel")).toBeVisible();
  await expect(page.getByTestId("posologia-indisponivel")).toContainText("Não é possível indicar uma dose");
  await expect(page.getByTestId("cartao-adultos")).toHaveCount(0);
});

test("v2: cartões da posologia com campo vazio mostram o aviso obrigatório", async ({ page }) => {
  // Ficha real com posologia parcial: clemastina tem secções vazias noutros campos;
  // metformina tem pos e IR — usar ficha local só com pos para cartões parciais.
  await semVias(page, "10 mg PO até 3 vezes/dia.");
  await abrir(page, { rota: "#/ficha/metoclopramida" });
  await expect(page.getByTestId("cartao-adultos")).toContainText("10 mg PO");
  await expect(page.getByTestId("cartao-ir").locator('[data-vazio="true"]')).toHaveText("Informação não disponível ou não validada.");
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

test("v2: os 12 temas e a escolha partilhada com a v1", async ({ page, isMobile }) => {
  await abrir(page);
  // No telemóvel o seletor de tema está no menu «Mais» (proposta A).
  if (isMobile) await page.getByTestId("nav-inferior").getByRole("button", { name: "Mais" }).click();
  const tema = page.getByLabel("Tema de cores").filter({ visible: true });
  await expect(tema.locator("option")).toHaveCount(12);
  await tema.selectOption("oceano");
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

test("v2: navegação por grupo e subgrupo, com DCI da classificação ainda sem ficha", async ({ page }) => {
  await abrir(page, { rota: "#/grupo" });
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

test("v2: DCI com ficha noutro grupo ligam à ficha e as não comercializadas ficam numa nota sem convite", async ({ page }) => {
  await abrir(page, { rota: "#/grupo/6" });
  const nota = page.getByTestId("sem-comercializacao");
  await expect(nota).toContainText("Cisaprida");
  await expect(nota.locator("a")).toHaveCount(0);
  await expect(page.getByTestId("pendentes")).toHaveCount(0);
  await page.getByTestId("com-ficha-noutro").locator('a[href="#/ficha/sene-folha"]').click();
  await expect(page).toHaveURL(/#\/ficha\/sene-folha$/);
});

test("v2: índices por gravidez com categorias e filtro", async ({ page }) => {
  await abrir(page, { rota: "#/indices/gravidez" });
  const ix = page.getByTestId("indice-gravidez");
  await expect(ix).toContainText("Categorias deduzidas automaticamente");
  await ix.getByRole("button", { name: /Contraindicado/ }).click();
  await expect(ix.locator("section").first()).toContainText("Contraindicado");
  await page.goto("./#/indices/grupo");
  await expect(page.getByTestId("indice-grupos")).toContainText(`${TOTAL_PUBLICADAS} fármacos`);
});

test("v2: pesquisa tolerante a erros e sugestões", async ({ page }) => {
  await abrir(page);
  await page.fill("#pesquisa", "amoxicilna");
  await expect(page.getByTestId("aproximada")).toBeVisible();
  await expect(page.locator('main a[data-id="amoxicilina"]')).toBeVisible();
  await page.fill("#pesquisa", "metfor");
  // Há associações com metformina: a seta escolhe a 1.ª sugestão, seja ela qual for.
  await expect(page.getByRole("option", { name: /Metformina/ }).first()).toBeVisible();
  await page.keyboard.press("ArrowDown");
  const ativa = page.locator('[role="option"][aria-selected="true"]');
  await expect(ativa).toHaveCount(1);
  const nome = (await ativa.textContent()) ?? "";
  await page.keyboard.press("Enter");
  // A sugestão mostra "DCI · marcas": a ficha aberta tem de ser a dessa DCI.
  await expect(page.getByRole("heading", { level: 2, name: nome.split(" · ")[0].trim(), exact: true })).toBeVisible();
});

test("v2: pesquisa por indicação sugere fármacos com essa indicação e mostra a frase da ficha (D50)", async ({ page }) => {
  await abrir(page);
  await page.fill("#pesquisa", "asma");
  const opcoes = page.getByRole("listbox", { name: "Sugestões" }).getByRole("option");
  await expect(opcoes).toHaveCount(6);
  for (const t of await opcoes.allTextContents()) expect(t).toMatch(/Indicação:.*asma/i);
  // «asma» faz parte de «plasma», mas o Ringer lactato não é para a asma
  await expect(page.locator("main a[data-id]", { hasText: "Ringer" })).toHaveCount(0);
  await expect(page.getByTestId("aproximada")).toHaveCount(0);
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
  await abrir(page, { rota: "#/grupo" });
  await page.selectOption('select[name="filtro-via"]', "oftálmica");
  const n = parseInt(await page.getByTestId("contagem").textContent());
  expect(n).toBeGreaterThan(0);
  expect(n).toBeLessThan(TOTAL_PUBLICADAS);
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
  await maisAcoes(page);
  await page.getByRole("link", { name: "Editar" }).click();
  await page.fill('textarea[name="ind"]', "Indicação de teste.");
  await page.getByRole("button", { name: "Guardar fármaco" }).click();
  await expect(page.locator('section[data-secao="ind"]')).toContainText("Indicação de teste.");
  await expect(page.getByTestId("historico-alteracoes")).toContainText("Editada");
  await expect(page.getByTestId("historico-alteracoes")).toContainText("indicações");
  await expect(page.getByTestId("historico-alteracoes")).toContainText("Criada");
  await expect(page.getByTestId("versao-ficha")).toContainText("Cópia local");
  await page.goto("v1/");
  await page.fill("#q", "Fármaco de teste v2");
  await expect(page.locator('button.card[data-id="farmaco-de-teste-v2"]')).toBeVisible();
  await page.goto("./#/ficha/farmaco-de-teste-v2");
  await maisAcoes(page);
  await page.getByRole("button", { name: "Remover" }).click();
  await expect(page.locator('main a[data-id="farmaco-de-teste-v2"]')).toHaveCount(0);
});

test("v2: importação valida os dados e não executa HTML", async ({ page }) => {
  let dialogo = false;
  page.on("dialog", (d) => { dialogo = true; d.dismiss(); });
  await abrir(page, { rota: "#/dados" });
  await page.fill("#imp", JSON.stringify([{ id: "teste-xss", dci: "<img src=x onerror=alert(1)>Teste XSS", grupo: 1, rcm: "javascript:alert(3)", int: [["a", "b", 9]] }]));
  await page.getByRole("button", { name: "Importar" }).click();
  await expect(page.getByTestId("msg-dados")).toContainText("1 fármaco importado");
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
  await expect(page.getByRole("status")).toContainText("Sem ligação ou rede lenta: a mostrar a cópia local");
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
  await expect(page.locator("#stat")).toContainText(`${TOTAL_PUBLICADAS} fármacos`);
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
  await maisAcoes(page);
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
  const erros = await abrir(page, { rota: "#/grupo" });
  const aviso = page.getByTestId("aviso-clinico");
  await expect(aviso).toBeVisible();
  await expect(page.getByTestId("aviso-rcm")).toContainText("Nenhuma ficha está validada contra o RCM português em vigor.");
  await expect(page.getByTestId("aviso-revisao")).toContainText(new RegExp(`\\d+ de ${TOTAL_PUBLICADAS} fichas têm revisão interna`));
  await expect(page.locator('a[data-id] [data-estado="revisao-interna"]').first()).toBeVisible();
  await expect(page.locator('a[data-id] [data-estado="nao-validada"]').first()).toBeVisible();
  await mostrarTudo(page);
  await expect(page.locator('a[data-id] [data-estado]')).toHaveCount(TOTAL_PUBLICADAS);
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

test("v2: barra de secções da ficha desloca até à secção sem sair da ficha", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/ficha/amoxicilina" });
  const barra = page.getByRole("navigation", { name: "Navegar na ficha" });
  await expect(barra.getByRole("link", { name: "Posologia" })).toHaveAttribute("aria-current", "location");
  for (const [nome, id] of [["Indicações", "sec-ind"], ["Interações", "sec-int"], ["Fontes", "sec-fonte"]]) {
    await barra.getByRole("link", { name: nome, exact: true }).click();
    await expect(page).toHaveURL(/#\/ficha\/amoxicilina$/);
    await expect(page.getByRole("heading", { name: "Amoxicilina", level: 2, exact: true })).toHaveCount(1);
    await expect(page.locator(`#${id}`)).toBeInViewport();
    await expect(barra.getByRole("link", { name: nome, exact: true })).toHaveAttribute("aria-current", "location");
  }
  // versão da ficha publicada (versoes.json, convertida para o esquema v2 no build)
  await expect(page.getByTestId("versao-ficha")).toContainText(/Versão \d+ · \d\d-\d\d-\d{4} · autor: /);
  expect(erros).toEqual([]);
});

test("v2: no PC, a ficha abre ao lado da lista (proposta B); no telemóvel a lista não aparece", async ({ page, isMobile }) => {
  const erros = await abrir(page, { rota: "#/ficha/amoxicilina" });
  const painel = page.getByTestId("painel-lista");
  if (isMobile) { await expect(painel).toBeHidden(); expect(erros).toEqual([]); return; }
  await expect(painel).toBeVisible();
  await expect(painel.locator('[aria-current="page"]')).toContainText("Amoxicilina");
  await painel.locator('a[href="#/ficha/ampicilina"]').click();
  await expect(page).toHaveURL(/#\/ficha\/ampicilina$/);
  await expect(page.getByRole("heading", { name: "Ampicilina", level: 2, exact: true })).toBeVisible();
  await expect(painel.locator('[aria-current="page"]')).toContainText("Ampicilina");
  expect(erros).toEqual([]);
});

test("v2: no telemóvel, os alvos de toque têm pelo menos 24×24 px (WCAG 2.5.8)", async ({ page, isMobile }) => {
  test.skip(!isMobile, "só no perfil telemóvel");
  for (const rota of ["#/ficha/gentamicina", "#/calculadoras", "#/dados", "#/interacoes"]) {
    const erros = await abrir(page, { rota });
    const pequenos = await page.evaluate(() => [...document.querySelectorAll("a[href], button, input, select, textarea, summary")].filter((el) => {
      const s = getComputedStyle(el), q = el.getBoundingClientRect();
      if (!q.width || !q.height || s.visibility === "hidden" || el.closest(".sr-only")) return false;
      // exceções WCAG: ligação dentro de texto corrido; caixa de verificação dentro de etiqueta grande (o alvo é a etiqueta)
      if (el.tagName === "A" && s.display === "inline" && el.parentElement && el.parentElement.textContent.trim().length > el.textContent.trim().length + 5) return false;
      const etiqueta = el.closest("label");
      if (etiqueta && etiqueta.getBoundingClientRect().height >= 24) return false;
      return q.height < 24 || q.width < 24;
    }).map((el) => `${el.tagName} ${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30)}`));
    expect(pequenos, rota).toEqual([]);
    expect(erros).toEqual([]);
  }
});

test("v2: página inicial limpa (opção B): pesquisa ao centro, aviso, recentes e favoritos, sem a lista completa", async ({ page }) => {
  const erros = await abrir(page);
  const inicio = page.getByTestId("inicio");
  await expect(inicio.getByRole("heading", { name: "Que medicamento procura?" })).toBeVisible();
  await expect(page.locator("#pesquisa")).toHaveCount(1); // só o campo grande, sem o do cabeçalho
  await expect(inicio.getByTestId("aviso-clinico")).toBeVisible();
  await expect(page.getByTestId("aviso-rcm")).toContainText("Nenhuma ficha está validada contra o RCM português em vigor.");
  await expect(page.getByTestId("aviso-revisao")).toContainText(new RegExp(`\\d+ de ${TOTAL_PUBLICADAS} fichas têm revisão interna`));
  await expect(page.locator("a[data-id]")).toHaveCount(0);
  await expect(page.getByTestId("inicio-recentes")).toHaveCount(0);
  // vistos recentemente e favoritos
  await page.goto("./#/ficha/metformina");
  await page.getByTestId("favorito").click();
  await page.goto("./#/ficha/sinvastatina");
  await page.goto("./#/");
  await expect(page.getByTestId("inicio-recentes").getByRole("link", { name: "Sinvastatina" })).toBeVisible();
  await expect(page.getByTestId("inicio-favoritos").getByRole("link", { name: /Metformina/ })).toBeVisible();
  // a pesquisa mostra os resultados por baixo, sem trocar o campo
  await page.fill("#pesquisa", "J01CA04");
  await page.press("#pesquisa", "Escape");
  await expect(page.locator('main a[data-id="amoxicilina"]')).toBeVisible();
  await expect(page.locator("#pesquisa")).toHaveValue("J01CA04");
  await page.fill("#pesquisa", "");
  await page.getByRole("link", { name: /Navegar pelos \d+ grupos farmacoterapêuticos/ }).click();
  await expect(page).toHaveURL(/#\/grupo$/);
  await mostrarTudo(page);
  await expect(page.locator("a[data-id]")).toHaveCount(TOTAL_PUBLICADAS);
  expect(erros).toEqual([]);
});

test("v2: abrir uma ficha no PC mantém o cabeçalho à vista e o fármaco visível na lista", async ({ page, isMobile }) => {
  test.skip(isMobile, "o painel da lista só existe no PC");
  await page.setViewportSize({ width: 1366, height: 900 });
  await abrir(page, { rota: "#/ficha/amoxicilina" });
  await expect(page.getByTestId("painel-lista").locator('[aria-current="page"]')).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test("v2: o filtro dos Índices cabe no cartão", async ({ page }) => {
  await abrir(page, { rota: "#/indices/grupo" });
  const fora = await page.locator("#ix-q, #ix-g").evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().right > e.closest(".pt-card").getBoundingClientRect().right).length);
  expect(fora).toBe(0);
});

test("v2: enoxaparina mostra todas as regras do escalão e nunca lê a idade como ClCr", async ({ page }) => {
  await abrir(page, { renal: { age: "82", sex: "F", wt: "55", scr: "1.6", u: "mg" }, rota: "#/ficha/enoxaparina" });
  await expect(page.locator('[name="clcr"]')).toHaveValue("24");
  const regras = page.locator("[data-ativo]");
  await expect(regras).toHaveCount(4);
  await expect(regras.nth(0)).toContainText("profilaxia 20 mg");
  await expect(regras.nth(1)).toContainText("1 mg/kg 1×/dia");
  await abrirCalculadora(page);
  await page.getByLabel("Idade (anos)").fill("45");
  await page.getByLabel("Peso (kg)").fill("80");
  await page.getByLabel("Creatinina sérica").fill("0,9");
  await expect(regras).toHaveCount(0);
  await expect(page.getByTestId("nota-ir")).toBeVisible();
});

test("v2: os dados do doente estão à vista, «Novo doente» apaga-os e não passam para outra sessão", async ({ page, context }) => {
  // valores deixados por uma versão anterior no localStorage: são apagados e não se aplicam
  await page.goto("./");
  await page.evaluate(() => localStorage.setItem("prontuario-renal", JSON.stringify({ age: "75", sex: "F", wt: "60", scr: "5", u: "mg" })));
  await page.goto("./#/ficha/gabapentina");
  await expect(page.getByTestId("cartao-ir")).toBeVisible();
  await expect(page.getByTestId("doente-em-uso")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("prontuario-renal"))).toBeNull();
  await abrirCalculadora(page);
  await page.getByLabel("Idade (anos)").fill("82");
  await page.getByLabel("Peso (kg)").fill("55");
  await page.getByLabel("Creatinina sérica").fill("1,6");
  await expect(page.getByTestId("doente-em-uso")).toContainText("82 anos, masculino, 55 kg, creatinina 1,6 mg/dL");
  const outra = await context.newPage();
  await outra.goto("./#/ficha/gabapentina");
  await expect(outra.getByTestId("cartao-ir")).toBeVisible();
  await expect(outra.getByTestId("doente-em-uso")).toHaveCount(0);
  await page.getByTestId("doente-em-uso").getByRole("button", { name: "Novo doente" }).click();
  await expect(page.getByTestId("doente-em-uso")).toHaveCount(0);
  await expect(page.getByLabel("Idade (anos)")).toHaveValue("");
});

test("v2: verificador não diz «sem interações» quando falta a lista de uma ficha", async ({ page }) => {
  await abrir(page, { rota: "#/interacoes" });
  for (const n of ["Moclobemida", "Lactulose"]) { await page.fill("#int-in", n); await page.press("#int-in", "Enter"); }
  const r = page.getByTestId("resultado-int");
  await expect(r).toContainText("Não foi possível verificar: Moclobemida + Lactulose");
  await expect(r).not.toContainText("Sem interações registadas");
  await expect(r.getByRole("region", { name: "Texto da ficha de Moclobemida" })).toContainText("Tramadol: contraindicada");
  // com a etiqueta de classe (D57), o par contraindicado já dá alerta grave
  await page.fill("#int-in", "Tramadol"); await page.press("#int-in", "Enter");
  await expect(r).toContainText("síndrome serotoninérgica");
});

// Melhorias da simulação de consulta (D53) e sinónimos (D54).
test("v2: verificador aceita marcas, pergunta quando há várias fichas e avisa quando não encontra", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/interacoes" });
  await page.fill("#int-in", "Eliquis");
  await page.press("#int-in", "Enter");
  await expect(page.getByRole("list", { name: "Fármacos selecionados" })).toContainText("Apixabano");
  await page.fill("#int-in", "xptozol");
  await page.press("#int-in", "Enter");
  await expect(page.getByTestId("int-in-aviso")).toContainText("não foi encontrado: nada foi juntado");
  await expect(page.locator("#int-in")).toHaveValue("xptozol");
  await page.fill("#int-in", "fluticasona");
  await page.press("#int-in", "Enter");
  await expect(page.getByTestId("int-in-aviso")).toContainText("Escolha uma");
  await page.getByRole("list", { name: "Fichas correspondentes" }).getByRole("button").first().click();
  await expect(page.getByRole("list", { name: "Fármacos selecionados" }).getByRole("listitem")).toHaveCount(2);
  expect(erros).toEqual([]);
});

test("v2: siglas na pesquisa e Enter abre a sugestão única", async ({ page }) => {
  const erros = await abrir(page);
  await page.fill("#pesquisa", "IBP");
  await expect(page.getByRole("listbox", { name: "Sugestões" })).toContainText("inibidores da bomba de protões");
  await page.fill("#pesquisa", "Eliquis");
  await expect(page.getByRole("listbox", { name: "Sugestões" }).getByRole("option")).toHaveCount(1);
  await page.press("#pesquisa", "Enter");
  await expect(page).toHaveURL(/#\/ficha\/apixabano$/);
  expect(erros).toEqual([]);
});

test("v2: ao voltar da ficha, a lista fica nas mesmas partes e na mesma posição", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/grupo" });
  await page.getByTestId("mostrar-mais").click();
  const alvo = page.locator("main a[data-id]").nth(150);
  await alvo.scrollIntoViewIfNeeded();
  const antes = await page.evaluate(() => scrollY);
  expect(antes).toBeGreaterThan(1000);
  await alvo.click();
  await expect(page.getByTestId("cartao-adultos")).toBeVisible();
  await page.goBack();
  await expect(alvo).toBeInViewport();
  expect(erros).toEqual([]);
});

test("v2: pesquisa disponível antes das fichas completas, sem abrir fichas incompletas", async ({ page }) => {
  let soltar;
  const espera = new Promise((r) => { soltar = r; });
  await page.route("**/data/pacotes.json", async (r) => { await espera; await r.continue(); });
  await page.goto("./");
  await page.fill("#pesquisa", "apixabano");
  await page.getByRole("listbox", { name: "Sugestões" }).getByRole("option").first().click();
  await expect(page.getByText("A carregar as fichas…")).toBeVisible();
  await expect(page.locator('section[data-secao="ind"]')).toHaveCount(0);
  soltar();
  await expect(page.locator('section[data-secao="ind"]')).toBeVisible();
  await expect(page.getByText("A carregar as fichas…")).toHaveCount(0);
});

test("v2: dose por peso com máximo, volume e aviso quando falta o máximo", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/calculadoras/dose-peso" });
  const calc = page.getByTestId("conta-manual");
  await calc.locator("summary").click();
  for (const [n, v] of [["dp-peso", "20"], ["dp-dose", "15"], ["dp-tomas", "4"], ["dp-conc", "40"]]) await calc.locator(`input[name="${n}"]`).fill(v);
  await calc.locator('select[name="dp-base"]').selectOption("toma");
  await expect(calc.getByTestId("valor")).toHaveText("300");
  await expect(calc.getByTestId("volume")).toHaveText("7,5");
  await expect(calc.getByTestId("dp-sem-maximo")).toBeVisible();
  await calc.locator('input[name="dp-max-toma"]').fill("250");
  await expect(calc.getByTestId("valor")).toHaveText("250");
  await expect(calc.getByTestId("dp-limite")).toBeVisible();
  await expect(calc.getByTestId("dp-sem-maximo")).toHaveCount(0);
  expect(erros).toEqual([]);
});

test("v2: dose por peso a partir da ficha: princípio ativo + peso (D67)", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/calculadoras/dose-peso" });
  const c = page.getByTestId("dose-ficha");
  await c.locator("#df-farmaco").fill("Ibuprofeno");
  await c.locator("#df-farmaco").press("Enter");
  await c.locator('[name="df-peso"]').fill("20");
  await expect(c.getByTestId("df-ped").getByTestId("df-dose").first()).toContainText("100–200 mg");
  await expect(c.getByTestId("df-estado")).toBeVisible();
  // Um peso mal escrito apaga as doses em vez de mostrar as anteriores.
  await c.locator('[name="df-peso"]').fill("2O");
  await expect(c.getByTestId("df-peso-mau")).toBeVisible();
  await expect(c.getByTestId("df-dose")).toHaveCount(0);
  await c.getByRole("button", { name: /Mudar de fármaco/ }).click();
  await c.locator("#df-farmaco").fill("Apixabano");
  await c.locator("#df-farmaco").press("Enter");
  await c.locator('[name="df-peso"]').fill("70");
  await expect(c.getByTestId("df-sem-dose")).toBeVisible();
  expect(erros).toEqual([]);
});

test("v2: aviso clínico encurta depois de lido e volta a abrir", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/ficha/apixabano" });
  const aviso = page.getByTestId("aviso-clinico");
  await aviso.getByRole("button", { name: "Li o aviso" }).click();
  await expect(aviso).toContainText("não substitui o RCM");
  await expect(page.getByTestId("aviso-rcm")).toBeHidden();
  await page.reload();
  await expect(page.getByTestId("aviso-rcm")).toBeHidden();
  await aviso.getByRole("button", { name: "Ver aviso completo" }).click();
  await expect(page.getByTestId("aviso-rcm")).toBeVisible();
  expect(erros).toEqual([]);
});

test("v2: verificador nunca diz «sem interações» num par contraindicado no texto da ficha (D57)", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/interacoes" });
  for (const n of ["Clomipramina", "Rasagilina"]) { await page.fill("#int-in", n); await page.press("#int-in", "Enter"); }
  const r = page.getByTestId("resultado-int");
  await expect(r.getByTestId("referidos")).toContainText("Contraindicações");
  await expect(r).not.toContainText("Sem interações registadas");
  expect(erros).toEqual([]);
});

test("v2: calculadoras não aceitam números mal escritos nem unidades trocadas (D58)", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/calculadoras" });
  const c = page.getByTestId("conta-manual");
  await c.locator("summary").click();
  for (const [n, v] of [["dp-peso", "70"], ["dp-dose", "15"], ["dp-tomas", "4"], ["dp-max-toma", "1.000"]]) await c.locator(`[name="${n}"]`).fill(v);
  await c.locator('[name="dp-base"]').selectOption("toma");
  await expect(c.getByTestId("numero-mau")).toBeVisible();
  await expect(c.getByTestId("valor")).toHaveCount(0);
  await c.locator('[name="dp-max-toma"]').fill("1 000");
  await expect(c.getByTestId("valor")).toHaveText("1000");
  const r = page.getByTestId("calc-renal");
  for (const [n, v] of [["idade", "80"], ["peso", "70"], ["creatinina", "90"]]) await r.locator(`[name="${n}"]`).fill(v);
  await expect(r.getByTestId("renal-aviso")).toContainText("confirme o valor e a unidade");
  await r.locator('[name="unidade"]').selectOption("umol");
  await expect(r.getByTestId("cg")).toHaveText("57");
  expect(erros).toEqual([]);
});

test("v2: ClCr escrita diretamente destaca o escalão de cada via, sem o confundir com a TFGe (D63)", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/ficha/cefuroxima" });
  const ativos = page.locator("[data-ativo]");
  await expect(ativos).toHaveCount(0);
  await page.locator('[name="clcr"]').fill("9");
  await expect(ativos).toHaveCount(2);
  await expect(ativos.nth(0)).toContainText("cada 48 h");
  await expect(ativos.nth(1)).toContainText("750 mg cada 24 h");
  // cada dose está por baixo do nome da sua via
  const linhas = await page.getByTestId("ir").getByRole("row").allInnerTexts();
  const onde = (t) => linhas.findIndex((l) => l.includes(t));
  expect(onde("Oral")).toBeLessThan(onde("cada 48 h"));
  expect(linhas.findIndex((l) => l.trim() === "IV")).toBeGreaterThan(onde("cada 48 h"));
  expect(linhas.findIndex((l) => l.trim() === "IV")).toBeLessThan(onde("750 mg cada 24 h"));
  await page.locator('[name="clcr"]').fill("900");
  await expect(page.getByTestId("aviso-direto")).toBeVisible();
  await expect(ativos).toHaveCount(0);
  // a metformina tem escalões por TFGe: a ClCr escrita não se usa neles
  await page.locator('[name="clcr"]').fill("40");
  await page.goto("./#/ficha/metformina");
  await expect(page.getByTestId("falta-medida")).toContainText("TFGe");
  await expect(ativos).toHaveCount(0);
  await expect(page.getByTestId("nota-ir")).toHaveCount(0);
  await page.locator('[name="tfge"]').fill("40");
  await expect(ativos).toContainText("30–44");
  expect(erros).toEqual([]);
});

test("v2: a faixa das contraindicações mostra o texto completo a pedido e as interações têm nomes por extenso (D63)", async ({ page }) => {
  const erros = await abrir(page, { rota: "#/ficha/enoxaparina" });
  const faixa = page.getByTestId("faixa-ci");
  await faixa.getByRole("button", { name: "Ver todas" }).click();
  await expect(faixa.getByRole("button", { name: "Ver menos" })).toBeVisible();
  await page.goto("./#/ficha/cefuroxima");
  await expect(faixa).toContainText("anafilaxia a penicilinas");
  await expect(page.getByTestId("tabela-interacoes")).toContainText("Inibidores da bomba de protões");
  expect(erros).toEqual([]);
});

test('v2: linhas de um grupo ficam recuadas e a indicação seguinte não', async ({ page }) => {
  await page.goto('/#/ficha/desmopressina');
  const linhas = page.getByTestId('cartao-adultos').getByRole('row');
  const x = (nome) => linhas.filter({ has: page.getByRole('rowheader', { name: nome, exact: true }) })
    .getByRole('rowheader').evaluate((e) => parseFloat(getComputedStyle(e).paddingLeft));
  expect(await x('nasal')).toBeGreaterThan(await x('Enurese'));
});
