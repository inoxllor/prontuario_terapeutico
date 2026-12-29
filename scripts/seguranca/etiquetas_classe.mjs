// Etiquetas de classe em falta (`tags`), de que dependem os alertas por classe do verificador (D57).
// O mapa é fechado: código ATC da OMS (atc.json) → etiqueta já usada nas fichas. Nas associações, que em geral não têm
// código, usam-se os códigos das fichas dos componentes. Só acrescenta etiquetas; não retira nem muda texto clínico.
//   node scripts/seguranca/etiquetas_classe.mjs            lista o que falta (sai com 1 se faltar alguma)
//   node scripts/seguranca/etiquetas_classe.mjs --aplicar  acrescenta-as
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { extrairBase } from "../lib/dados.mjs";

const raiz = new URL("../../", import.meta.url);
const norm = (s) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

/** etiqueta → prefixos ATC; «!» exclui. */
export const MAPA = {
  aine: ["M01AA", "M01AB", "M01AC", "M01AE", "M01AG", "M01AH", "M01AX01", "M01AX17"],
  ieca: ["C09A", "C09B"], ara: ["C09C", "C09D"],
  "k-poupador": ["C03D", "C03E"], potassio: ["A12BA"],
  "diuretico-tiazida": ["C03A", "C03BA", "C03EA"], "diuretico-ansa": ["C03C"], diuretico: ["C03"],
  betabloqueante: ["C07"], nitrato: ["C01DA"], "inibidor-pde5": ["G04BE03", "G04BE08", "G04BE09", "G04BE10"],
  anticoagulante: ["B01AA", "B01AB", "B01AE", "B01AF", "B01AX05"], antiagregante: ["B01AC04", "B01AC05", "B01AC06", "B01AC07", "B01AC22", "B01AC24", "B01AC30", "B01AC16", "B01AC17", "B01AC18"],
  imao: ["N06AF", "N06AG", "N04BD"], isrs: ["N06AB"], "antidepressivo-triciclico": ["N06AA"],
  serotoninergico: ["N06AB", "N06AF", "N06AG", "N04BD", "N06AA04", "N06AX16", "N06AX21", "N06AX23", "N02CC", "N02AX02", "N02AB02"],
  opioide: ["N02A", "N07BC01", "N07BC02", "R05DA04"], benzodiazepina: ["N05BA", "N05CD", "N03AE"],
  sedativo: ["N05BA", "N05CD", "N05CF", "N03AE", "N02A", "N07BC01", "N07BC02"], antipsicotico: ["N05A", "!N05AN"],
  triptano: ["N02CC"], ergotamina: ["N02CA", "G02AB"], levodopa: ["N04BA"],
  estatina: ["C10AA", "C10BA", "C10BX"], macrolido: ["J01FA"], quinolona: ["J01M"], aminoglicosideo: ["J01G"], tetraciclina: ["J01A"],
  ibp: ["A02BC"], corticoide: ["H02AB"], sulfonilureia: ["A10BB"], insulina: ["A10A"], "antidiabetico-hipo": ["A10A", "A10BB", "A10BX02"],
  "bloqueador-alfa": ["C02CA", "G04CA"], "contracetivo-hormonal": ["G03A", "!G03AD"], imunossupressor: ["L04A"],
  "anti-hipertensor": ["C02", "C07", "C08", "C09"], anticolinergico: ["N04A", "G04BD", "!G04BD12", "!G04BD15", "A03BB", "A03BA"],
  metotrexato: ["L01BA01", "L04AX03"],
  // Inibidores potentes nomeados na secção 4.3 do RCM da sinvastatina; indutores nomeados na 4.5 dos anticoagulantes diretos.
  "cyp3a4-forte": ["J02AC02", "J02AC03", "J02AC04", "J02AB02", "H02CA03", "J01FA09", "J01FA15", "J05AE", "!J05AE07", "V03AX03"],
  "indutor-forte": ["J04AB02", "N03AF01", "N03AB02", "N03AA02", "N03AA03", "N06AX25"],
};
export const etiquetasDe = (codigos) => Object.entries(MAPA).filter(([, p]) => codigos.some((c) =>
  p.some((x) => x[0] !== "!" && c.startsWith(x)) && !p.some((x) => x[0] === "!" && c.startsWith(x.slice(1))))).map(([t]) => t);

/** {id: [etiquetas em falta]} */
export function emFalta(fichas, atc) {
  const cod = (f) => atc[f.id]?.codigos ?? [];
  const nome = (s) => norm(s.replace(/\(.*?\)/g, ""));
  const simples = new Map();
  for (const f of fichas) if (!f.dci.includes("+")) simples.set(nome(f.dci), [...(simples.get(nome(f.dci)) ?? []), ...cod(f)]);
  const SAIS = /\s+(?:cloridrato|sulfato|maleato|besilato|sodic[oa]|potassic[oa]|calcic[oa]|magnesic[oa]|medoxomilo)$/;
  const out = {};
  for (const f of fichas) {
    // formas só de aplicação local não fazem estas interações (a mesma substância tem outra ficha para a via sistémica)
    if (/\((?:topic|oftalm|nasal|vaginal|cutane|auricular)/.test(norm(f.dci))) continue;
    if (f.dci.includes("+") && ([13, 14, 15].includes(f.grupo) || f.id === "prednisolona-cinchocaina")) continue;
    const C = f.dci.includes("+") ? [...cod(f), ...f.dci.split("+").flatMap((p) => simples.get(nome(p)) ?? simples.get(nome(p).replace(SAIS, "")) ?? [])] : cod(f);
    // o AAS em associação analgésica também antiagrega; o tópico (D, S, R01) já não tem estes prefixos
    const tem = new Set(String(f.tags ?? "").split(",").map(norm).filter(Boolean));
    const falta = etiquetasDe(C).filter((t) => !tem.has(t));
    if (falta.length) out[f.id] = falta;
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const lidos = new Map([["index.html", readFileSync(new URL("index.html", raiz), "utf8")]]);
  for (const n of readdirSync(new URL("edicao/", raiz)).filter((x) => /^g\d\d\.json$/.test(x)).sort()) lidos.set("edicao/" + n, readFileSync(new URL("edicao/" + n, raiz), "utf8"));
  const F = new Map(), de = new Map();
  for (const [n, s] of lidos) for (const f of n === "index.html" ? extrairBase(s) : JSON.parse(s)) { F.set(f.id, f); de.set(f.id, n); }
  const falta = emFalta([...F.values()], JSON.parse(readFileSync(new URL("atc.json", raiz), "utf8")).fichas);
  const n = Object.keys(falta).length;
  if (!process.argv.includes("--aplicar")) {
    for (const [i, t] of Object.entries(falta)) console.log(`${i}: ${t.join(", ")}`);
    console.log(`${n} fichas com etiquetas de classe em falta`);
    process.exitCode = n ? 1 : 0;
  } else {
    // edição do texto no lugar, para não reformatar os ficheiros
    for (const [id, t] of Object.entries(falta)) {
      const fic = de.get(id);
      let s = lidos.get(fic);
      const js = fic === "index.html";
      const ini = s.search(new RegExp(js ? `\\{id:"${id}"` : `"id"\\s*:\\s*"${id}"`));
      const seg = s.slice(ini + 5).search(js ? /\n\{id:"|\n\];/ : /"id"\s*:\s*"/);
      const fim = seg < 0 ? s.length : ini + 5 + seg;
      let o = s.slice(ini, fim);
      const rx = js ? /([,{]tags:")([^"]*)(")/ : /("tags"\s*:\s*")([^"]*)(")/;
      if (rx.test(o)) o = o.replace(rx, (_, a, v, c) => a + [v.trim(), ...t].filter(Boolean).join(", ") + c);
      else o = o.replace(js ? /^(\{id:"[^"]*",)/ : /^("id"\s*:\s*"[^"]*")/, js ? `$1tags:"${t.join(", ")}",` : `$1, "tags": "${t.join(", ")}"`);
      lidos.set(fic, s.slice(0, ini) + o + s.slice(fim));
    }
    for (const [f, s] of lidos) writeFileSync(new URL(f, raiz), s);
    console.log(`${n} fichas atualizadas`);
  }
}
