// Urgência no telemóvel: toques e segundos até ver a dose, com rede normal, fraca e sem rede (simulação 5, D58).
//   npm run build && node scripts/montar-site.mjs && node scripts/servir.mjs 4173 _site &
//   node scripts/seguranca/urgencia_telemovel.mjs [http://localhost:4173/]
import { chromium, devices } from "playwright";
const URL0 = process.argv[2] || "http://localhost:4173/";
const FARMACOS = [["adrenalina", "Adrenalina"], ["amiodarona", "Amiodarona"], ["naloxona", "Naloxona"]];
// velocidades dos perfis do Chrome DevTools (bytes/s e ms)
const REDES = { "4G": { d: 1.6e6, l: 60 }, "3G rápida": { d: 180e3, l: 562 }, "3G lenta": { d: 50e3, l: 2000 }, "2G": { d: 6e3, l: 2000 } };
const nav = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const LIMITE = 60000;
const sec = (t) => Math.round((Date.now() - t) / 100) / 10;
async function rede(ctx, page, r) {
  const c = await ctx.newCDPSession(page);
  await c.send("Network.enable");
  await c.send("Network.emulateNetworkConditions", r ? { offline: false, latency: r.l, downloadThroughput: r.d, uploadThroughput: r.d / 2 } : { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
}
/** Do endereço à dose: abrir, tocar na pesquisa, escrever, tocar na sugestão. */
async function caminho(page, [termo, nome], t0) {
  const o = { farmaco: nome, toques: 0 };
  const campo = page.locator("#pesquisa").first();
  await campo.waitFor({ timeout: LIMITE }); o.pagina = sec(t0);
  await campo.tap(); o.toques++;
  await campo.pressSequentially(termo.slice(0, 6), { delay: 60 }); o.letras = 6;
  const s = page.getByRole("option", { name: new RegExp(nome, "i") }).first();
  await s.waitFor({ timeout: LIMITE }); await s.tap(); o.toques++;
  const dose = page.locator("[data-testid=cartao-adultos]").first();
  await page.waitForFunction(() => /\d\s?(mg|µg)/.test(document.querySelector("[data-testid=cartao-adultos]")?.textContent || ""), null, { timeout: LIMITE });
  o.dose = sec(t0);
  o.sem_descer = await dose.evaluate((e) => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (/\d\s?(mg|µg)/.test(n.data)) { const r = document.createRange(); r.selectNode(n); const b = r.getBoundingClientRect(); return Math.round(b.top) + "/" + innerHeight; } return "?"; });
  return o;
}
const out = [];
for (const [nr, r] of Object.entries(REDES)) for (const visita of ["1.ª visita", "já visitado"]) for (const f of visita === "1.ª visita" ? FARMACOS.slice(0, 1) : FARMACOS) {
  const ctx = await nav.newContext({ ...devices["Pixel 7"] });
  let page = await ctx.newPage();
  if (visita === "já visitado") { await preparar(page); await page.close(); page = await ctx.newPage(); }
  await rede(ctx, page, r);
  for (const w of ctx.serviceWorkers()) await limitarSW(ctx, w, r);
  const t0 = Date.now();
  try { await page.goto(URL0, { waitUntil: "commit", timeout: LIMITE }); out.push({ rede: nr, visita, ...(await caminho(page, f, t0)) }); }
  catch (e) { out.push({ rede: nr, visita, farmaco: f[1], erro: String(e.message).split("\n")[0], aos: sec(t0) }); }
  console.log(JSON.stringify(out.at(-1)));
  await ctx.close();
}
async function preparar(page) {
  await page.goto(URL0); await page.waitForFunction(async () => (await navigator.serviceWorker.ready) && (await caches.keys()).length > 1, null, { timeout: 60000 }); await page.waitForTimeout(1500);
}
/** O service worker faz os seus pedidos à parte: sem isto a rede fraca não se aplicava a eles. */
async function limitarSW(ctx, w, r) {
  await w.evaluate(({ d, l }) => {
    const f = self.fetch.bind(self);
    self.fetch = async (req, op) => {
      const sinal = op?.signal, espera = (ms) => new Promise((ok, mau) => { const t = setTimeout(ok, ms); sinal?.addEventListener("abort", () => { clearTimeout(t); mau(new DOMException("abort", "AbortError")); }); });
      await espera(l); const x = await f(req, op); const b = await x.clone().arrayBuffer(); await espera((b.byteLength / 4 / d) * 1000); return x; // ÷4: os ficheiros vão comprimidos
    };
  }, r);
}
// Sem rede
for (const f of FARMACOS) {
  const ctx = await nav.newContext({ ...devices["Pixel 7"] });
  let page = await ctx.newPage(); await preparar(page); await page.close(); await ctx.setOffline(true); page = await ctx.newPage();
  const t0 = Date.now();
  try { await page.goto(URL0, { waitUntil: "commit" }); out.push({ rede: "sem rede", visita: "já visitado", ...(await caminho(page, f, t0)) }); } catch (e) { out.push({ rede: "sem rede", farmaco: f[1], erro: String(e.message).split("\n")[0], aos: sec(t0) }); }
  console.log(JSON.stringify(out.at(-1)));
  await ctx.close();
}
await nav.close();
