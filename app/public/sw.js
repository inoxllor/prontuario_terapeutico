/* Service worker da v2 (âmbito /v2/). Mesmas regras da v1:
 *  - página e dados: primeiro a rede (limite de 6 s, ou de 2 s se houver cópia guardada); sem rede, a cópia local, marcada com os cabeçalhos
 *    x-origem: cache e x-obtido: <data>, que a página mostra (nunca apresentar dados antigos como atuais);
 *  - ficheiros compilados (assets/, com hash no nome): cópia local primeiro.
 * Na instalação guarda a página, os ficheiros que ela referencia e todos os ficheiros de dados.
 */
const VERSAO = "v2-2026-12-29.2";
const NUCLEO = "prontuario-v2-nucleo-" + VERSAO;
const DADOS = "prontuario-v2-dados";
const ESPERA_REDE_MS = 6000;
/** Com cópia local guardada espera-se menos: com rede fraca, numa urgência, a dose aparece logo e marcada como cópia de <data> (D58). */
const ESPERA_COM_COPIA_MS = 2000;
const url = (p) => new URL(p, self.registration.scope).href;

async function comCabecalhos(resp, extra) {
  const h = new Headers(resp.headers);
  for (const [k, v] of Object.entries(extra)) h.set(k, v);
  return new Response(await resp.clone().arrayBuffer(), { status: resp.status, statusText: resp.statusText, headers: h });
}
function daRede(req, limite) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), limite);
  return fetch(req, { cache: "no-store", signal: ctl.signal }).finally(() => clearTimeout(t));
}
async function redePrimeiro(ev, chave) {
  const cache = await caches.open(DADOS);
  const rede = pelaRede(ev, chave, cache);
  // a atualização continua mesmo depois de a página já ter recebido a cópia
  ev.waitUntil(rede.catch(() => {}));
  const copia = await cache.match(chave);
  if (!copia) return rede;
  let t;
  const cedo = new Promise((ok) => { t = setTimeout(() => ok(comCabecalhos(copia, { "x-origem": "cache" })), ESPERA_COM_COPIA_MS); });
  return Promise.race([rede, cedo]).finally(() => clearTimeout(t));
}
async function pelaRede(ev, chave, cache) {
  try {
    const r = await daRede(ev.request, (await cache.match(chave)) ? 30000 : ESPERA_REDE_MS);
    if (r.ok) {
      const agora = new Date().toISOString();
      const copia = await comCabecalhos(r, { "x-obtido": agora });
      // a página nova só substitui a guardada depois de os seus ficheiros também estarem guardados: senão, sem rede, abria em branco
      if (chave === url("./")) ev.waitUntil(guardarFicheiros(await copia.clone().text()).then(() => cache.put(chave, copia)).catch(() => {}));
      else await cache.put(chave, copia);
      return comCabecalhos(r, { "x-origem": "rede", "x-obtido": agora });
    }
    const c = await cache.match(chave);
    return c ? comCabecalhos(c, { "x-origem": "cache" }) : r;
  } catch (e) {
    const c = await cache.match(chave);
    if (c) return comCabecalhos(c, { "x-origem": "cache" });
    throw e;
  }
}
const ficheirosDe = (html) => [...html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)].map((m) => url(m[1]));
async function guardarFicheiros(html) {
  const nucleo = await caches.open(NUCLEO);
  for (const f of ficheirosDe(html)) if (!(await caches.match(f))) await nucleo.add(f);
}
async function guardar(cacheNome, caminho) {
  const r = await fetch(url(caminho), { cache: "no-store" });
  if (r.ok) await (await caches.open(cacheNome)).put(url(caminho), await comCabecalhos(r, { "x-obtido": new Date().toISOString() }));
  return r;
}

self.addEventListener("install", (ev) => {
  ev.waitUntil((async () => {
    const pagina = await guardar(DADOS, "./");
    const html = await pagina.clone().text();
    const nucleo = await caches.open(NUCLEO);
    await nucleo.addAll([...ficheirosDe(html), url("manifest.webmanifest")]);
    const pacotes = await (await fetch(url("data/pacotes.json"), { cache: "no-store" })).json();
    await Promise.all(["data/pacotes.json", "data/indice.json", "data/classificacao.json", "data/atc.json", ...pacotes.map((p) => "data/" + p)].map((p) => guardar(DADOS, p)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("prontuario-v2-nucleo-") && k !== NUCLEO) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (ev) => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  const escopo = new URL(self.registration.scope);
  if (u.origin !== escopo.origin || !u.pathname.startsWith(escopo.pathname)) return;
  const rel = u.pathname.slice(escopo.pathname.length);
  if (rel === "" || rel === "index.html") ev.respondWith(redePrimeiro(ev, url("./")));
  else if (rel.startsWith("data/")) ev.respondWith(redePrimeiro(ev, url(rel)));
  else if (rel.startsWith("assets/") || rel === "manifest.webmanifest")
    ev.respondWith(caches.match(url(rel)).then((c) => c || fetch(req).then(async (r) => { if (r.ok) await (await caches.open(NUCLEO)).put(url(rel), r.clone()); return r; })));
});
