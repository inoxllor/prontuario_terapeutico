/* Service worker do Prontuário.
 *
 * Estratégias:
 *  - Página (index.html) e fichas (edicao/*.json, farmacos.json): primeiro a rede; sem rede (ou rede lenta),
 *    a cópia local. Nunca se serve a cópia local como se fosse atual: as respostas levam os cabeçalhos
 *    x-origem ("rede" | "cache") e x-obtido (data ISO em que a cópia foi obtida da rede), que a página mostra.
 *  - Ícones e manifest: primeiro a cópia local.
 *  - Tipos de letra do Google: cópia local, atualizada em segundo plano.
 * Não guarda nem envia dados do utilizador (fichas próprias e calculadora ficam no localStorage da página).
 */
const VERSAO = "2026-12-12.3";
const NUCLEO = "prontuario-nucleo-" + VERSAO;
const DADOS = "prontuario-dados";
const FONTES = "prontuario-fontes";
const ESTATICOS = ["manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
const PACOTES = [
  "edicao/g01.json", "edicao/g02.json", "edicao/g03.json", "edicao/g04.json", "edicao/g05.json",
  "edicao/g06.json", "edicao/g07.json", "edicao/g08.json", "edicao/g09.json", "edicao/g10.json",
  "edicao/g11.json", "edicao/g12.json", "edicao/g13.json", "edicao/g14.json", "edicao/g15.json",
  "edicao/g16.json", "edicao/g17.json", "edicao/g18.json", "edicao/g19.json", "edicao/g20.json", "edicao/g21.json", "edicao/g22.json",
  "farmacos.json",
];
const ESPERA_REDE_MS = 6000;

const url = (p) => new URL(p, self.registration.scope).href;

/** Copia uma resposta acrescentando cabeçalhos. */
async function comCabecalhos(resp, extra) {
  const h = new Headers(resp.headers);
  for (const [k, v] of Object.entries(extra)) h.set(k, v);
  return new Response(await resp.clone().arrayBuffer(), { status: resp.status, statusText: resp.statusText, headers: h });
}

/** fetch com limite de tempo (rede lenta é tratada como ausência de rede). */
function daRede(req) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ESPERA_REDE_MS);
  return fetch(req, { cache: "no-store", signal: ctl.signal }).finally(() => clearTimeout(t));
}

/** Primeiro a rede; guarda a cópia com a data de obtenção; sem rede devolve a cópia marcada como "cache". */
async function redePrimeiro(req, nomeCache, chave) {
  const cache = await caches.open(nomeCache);
  try {
    const r = await daRede(req);
    if (r.ok) {
      const agora = new Date().toISOString();
      await cache.put(chave, await comCabecalhos(r, { "x-obtido": agora }));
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

self.addEventListener("install", (ev) => {
  ev.waitUntil((async () => {
    const nucleo = await caches.open(NUCLEO);
    await nucleo.addAll(ESTATICOS.map(url));
    const pag = await fetch(url("./"), { cache: "no-store" });
    if (pag.ok) await (await caches.open(DADOS)).put(url("./"), await comCabecalhos(pag, { "x-obtido": new Date().toISOString() }));
    const dados = await caches.open(DADOS);
    await Promise.all(PACOTES.map(async (p) => {
      const r = await fetch(url(p), { cache: "no-store" });
      if (r.ok) await dados.put(url(p), await comCabecalhos(r, { "x-obtido": new Date().toISOString() }));
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("prontuario-nucleo-") && k !== NUCLEO) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (ev) => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  const escopo = new URL(self.registration.scope);

  if (u.origin === "https://fonts.googleapis.com" || u.origin === "https://fonts.gstatic.com") {
    ev.respondWith((async () => {
      const cache = await caches.open(FONTES);
      const c = await cache.match(req);
      const rede = fetch(req).then((r) => { if (r.ok || r.type === "opaque") cache.put(req, r.clone()); return r; }).catch(() => c);
      return c || rede;
    })());
    return;
  }
  if (u.origin !== escopo.origin || !u.pathname.startsWith(escopo.pathname)) return;

  const rel = u.pathname.slice(escopo.pathname.length);
  // Só a página da v1 (raiz). Outras páginas no mesmo âmbito (ex.: /v2/) seguem para a rede sem intervenção.
  if (rel === "" || rel === "index.html") {
    ev.respondWith(redePrimeiro(req, DADOS, url("./")));
  } else if (PACOTES.includes(rel)) {
    ev.respondWith(redePrimeiro(req, DADOS, url(rel)));
  } else if (ESTATICOS.includes(rel)) {
    ev.respondWith(caches.match(url(rel)).then((c) => c || fetch(req)));
  }
});
