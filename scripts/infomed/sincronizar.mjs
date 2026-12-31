#!/usr/bin/env node
/**
 * Sincroniza marcas e apresentações das fichas com o catálogo do Infomed
 * (saída de scripts/infomed/catalogo.py: medicamentos AUTORIZADOS e COMERCIALIZADOS em Portugal).
 *
 * Correspondência (corrige o piloto, que usava o 1.º resultado da pesquisa):
 *  - substância: o conjunto de substâncias da linha do Infomed tem de ser IGUAL ao da ficha
 *    (sem sais nem formas hidratadas; uma pesquisa por «paracetamol» não traz associações);
 *  - via: a forma farmacêutica do Infomed tem de corresponder a uma via da ficha (`vias`, ou o
 *    grupo/subgrupo quando a ficha não tem `vias`: 13 tópica, 15 oftálmica, 14.1 nasal…);
 *  - dose: as apresentações ficam listadas por forma e dosagem exatamente como no Infomed.
 *
 * Escreve só em fichas NÃO validadas, e só nos campos `marcas`/`apres` que ainda dizem
 * «confirmar» ou que vieram de uma sincronização anterior. Nas fichas validadas não muda nada:
 * as diferenças ficam no relatório para o RG. O texto escrito leva sempre
 * «Infomed, <data>; não validado».
 *
 * Também lista as DCI comercializadas em Portugal sem ficha (por subgrupo do Infomed) e as DCI
 * do PT sem medicamento comercializado (proposta de exclusão em docs/cobertura/excluidas.json,
 * que só o RG confirma).
 *
 * Com --inventario (saída de scripts/reconciliar.mjs --inventario), lista também as DCI do PT sem
 * ficha que têm medicamento comercializado com a mesma substância e uma via do subgrupo
 * (`novasPossiveis`), para scripts/infomed/rcm.py --novas criar fichas-rascunho a partir do RCM.
 *
 * Uso: node scripts/infomed/sincronizar.mjs --catalogo docs/infomed/catalogo.json.gz \
 *        --md docs/infomed/sincronizacao.md --json docs/infomed/sincronizacao.json [--inventario inv.json] [--aplicar]
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { extrairPT, extrairBase } from "../lib/dados.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const fInv = arg("--inventario");
const fCat = arg("--catalogo"), fMd = arg("--md"), fJson = arg("--json"), aplicar = process.argv.includes("--aplicar");
if (!fCat || !fMd || !fJson) { console.error("Uso: --catalogo cat.json.gz --md saida.md --json saida.json [--aplicar]"); process.exit(2); }

const cat = JSON.parse(gunzipSync(readFileSync(fCat)).toString("utf8"));
const data = cat.gerado.split("-").reverse().join("-");
const MARCA = `Infomed, ${data}; não validado`;

// ---------- normalização de substâncias ----------
const sem = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const SAIS = new RegExp("\\b(" + [
  "cloridrato", "dicloridrato", "bromidrato", "hidrobrometo", "sulfato", "hidrogenossulfato", "fosfato", "acetato",
  "maleato", "hidrogenomaleato", "mesilato", "mesilado", "tartarato", "hemitartarato", "bitartarato", "besilato", "citrato", "succinato",
  "fumarato", "hemifumarato", "lactato", "gluconato", "tosilato", "nitrato", "oxalato", "embonato", "pamoato", "estearato",
  "sodico", "sodica", "dissodico", "dissodica", "potassico", "potassica", "calcico", "calcica", "magnesico", "magnesica",
  "di-hidratado", "di-hidratada", "trihidratado", "tri-hidratado", "tri-hidratada", "mono-hidratado", "mono-hidratada",
  "monohidratado", "hemi-hidratado", "sesqui-hidratado", "hidratado", "hidratada", "anidro", "anidra", "base", "de", "do", "da",
].join("|") + ")\\b", "g");
const subst = (s) => sem(s).replace(/\(.*?\)/g, " ").replace(SAIS, " ").replace(/[^a-z0-9+/ -]/g, " ").replace(/\s+/g, " ").trim();
const exata = (dci) => sem(dci).replace(/\(.*?\)/g, " ").replace(/\b(de|da|do)\b/g, " ").replace(/[^a-z0-9+/ -]/g, " ").split(/\s*[+/]\s*/)
  .map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean).sort().join(" + ");
const chave = (dci) => subst(dci).split(/\s*[+/]\s*/).map((x) => x.trim()).filter(Boolean).sort().join(" + ");
function nomesFicha(dci) {  // «Colquicina (colchicina)» → colquicina e colchicina
  const ns = [dci];
  const m = String(dci).match(/\(([^)]+)\)/);
  if (m && !/\+/.test(dci)) ns.push(m[1]);
  return ns;
}
const chavesFicha = (dci) => [...new Set(nomesFicha(dci).map(chave))].filter(Boolean);
/** Linhas do Infomed com a mesma substância: primeiro com o mesmo sal; só sem sal se não houver nenhuma. */
function linhasDe(dci) {
  const ex = new Set(nomesFicha(dci).map(exata));
  const todas = chavesFicha(dci).flatMap((k) => porChave.get(k) || []);
  const mesmoSal = todas.filter((l) => ex.has(exata(l.dci)));
  // Vacinas: «(vivo, atenuado)» e «(recombinante, adsorvida)» são produtos diferentes; se o Infomed tem o nome completo, só esse serve.
  const mesmoNome = /^vacina/.test(sem(dci)) && /\(/.test(dci) ? todas.filter((l) => sem(l.dci) === sem(dci)) : [];
  if (mesmoNome.length) return { todas: mesmoNome, salDiferente: false };
  // Sais de ferro: o teor de ferro é diferente; as marcas de um sal nunca servem a ficha de outro.
  if (!mesmoSal.length && /\bferros[oa]\b|\bferric[oa]\b/.test(sem(dci))) return { todas: [], salDiferente: false };
  return { todas: mesmoSal.length ? mesmoSal : todas, salDiferente: !mesmoSal.length && todas.length > 0 };
}

// ---------- forma farmacêutica → via ----------
const FORMAS = [
  [/oftalm|colirio/, "oftálmica"], [/auricular|otolog/, "auricular"], [/nasal/, "nasal"],
  [/inala|nebuliza|pressurizad/, "inalatória"], [/vagina|ovulo/, "vaginal"],
  [/supositorio|retal|rectal|enema/, "retal"], [/transderm/, "transdérmica"],
  [/sublingual/, "SL"], [/bucal|oromucos|gengiv|dentar|orofaring|pastilha|colutorio|mucosa oral/, "bucal"],
  [/injet|perfus|concentrado para solucao|pó para solucao injet|po para solucao injet/, "parenteral"],
  [/cutane|creme|pomada|\bgel\b|locao|champo|verniz|emplastro|penso|pasta|espuma|pó cutaneo|po cutaneo|solucao para aplicacao/, "tópica"],
  [/comprimido|capsula|xarope|oral|granulado|saqueta|gotas|elixir|suspensao|po para solucao|pastilha/, "PO"],
];
const viaForma = (forma) => { const f = sem(forma); for (const [re, v] of FORMAS) if (re.test(f)) return v; return "outra"; };
const SISTEMICAS = ["PO", "SL", "IV", "IM", "SC", "inalatória", "retal", "transdérmica"];
function viasFicha(f) {
  let vs = String(f.vias || "").split(/\s*,\s*/).filter(Boolean);
  if (!vs.length) {
    const c = String(f.cod || f.grupo || "");
    if (/^13\b/.test(c)) vs = ["tópica"];
    else if (/^15\b/.test(c)) vs = ["oftálmica"];
    else if (/^14\.1\b/.test(c)) vs = ["nasal"];
    else if (/^14\.2\b/.test(c)) vs = ["auricular"];
    else if (/^7\.1\b/.test(c)) vs = ["vaginal", "tópica"];
    else vs = SISTEMICAS;
  }
  return new Set(vs);
}
/** Prefere as linhas do mesmo subgrupo da ficha (a mesma substância noutro subgrupo costuma ser outra indicação/dose). */
function doSubgrupo(linhas, cod) {
  if (!cod) return linhas;
  const c = String(cod);
  const mesmo = linhas.filter((l) => l.cft === c || l.cft.startsWith(c + ".") || c.startsWith(l.cft + "."));
  return mesmo.length ? mesmo : linhas;
}
function serve(vias, forma) {
  const v = viaForma(forma);
  if (v === "parenteral") return ["IV", "IM", "SC"].some((x) => vias.has(x));
  if (v === "bucal") return vias.has("PO") || vias.has("SL") || vias.has("tópica");
  return vias.has(v);
}

// ---------- catálogo ----------
const comerc = cat.linhas.filter((l) => /^autorizado$/i.test(l.aim) && /^comercializado$/i.test(l.comerc) && l.dci);
const porChave = new Map();
for (const l of comerc) {
  const k = chave(l.dci);
  if (!porChave.has(k)) porChave.set(k, []);
  porChave.get(k).push(l);
}

// ---------- fichas ----------
const html = readFileSync(join(raiz, "index.html"), "utf8");
const fichas = [];
for (const f of extrairBase(html)) fichas.push({ f, ficheiro: null });
const ficheiros = readdirSync(join(raiz, "edicao")).filter((n) => /^g\d\d\.json$/.test(n)).sort();
for (const n of ficheiros) for (const f of JSON.parse(readFileSync(join(raiz, "edicao", n), "utf8"))) fichas.push({ f, ficheiro: n });

const numDose = (d) => parseFloat(String(d).replace(",", ".")) || 0;
function textoMarcas(linhas) {
  const marcas = [...new Set(linhas.filter((l) => !/^sim$/i.test(l.generico)).map((l) => l.nome.replace(/\s+MG$/, "").trim()))].sort((a, b) => a.localeCompare(b, "pt"));
  const titGen = new Set(linhas.filter((l) => /^sim$/i.test(l.generico)).map((l) => l.titular));
  const partes = [];
  if (marcas.length) partes.push(marcas.length > 15 ? marcas.slice(0, 15).join(", ") + ` e mais ${marcas.length - 15}` : marcas.join(", "));
  if (titGen.size) partes.push(`${marcas.length ? "genéricos" : "só genéricos"} (${titGen.size} ${titGen.size === 1 ? "titular" : "titulares"})`);
  return `${partes.join("; ")} [${MARCA}]`;
}
function textoApres(linhas) {
  const porForma = new Map();
  for (const l of linhas) {
    if (!porForma.has(l.forma)) porForma.set(l.forma, new Set());
    porForma.get(l.forma).add(l.dosagem);
  }
  const partes = [...porForma].sort((a, b) => a[0].localeCompare(b[0], "pt"))
    .map(([forma, ds]) => `${forma} ${[...ds].sort((a, b) => numDose(a) - numDose(b) || a.localeCompare(b)).join(", ")}`);
  return `${partes.join("; ")} [${MARCA}]`;
}
const PODE = /confirmar|Infomed, \d\d-\d\d-\d{4}; não validado/i;

/** Medicamento já escrito na ficha a partir do Infomed e ainda comercializado: não se tira por estar noutro subgrupo ou forma. */
function jaNaFicha(f, l) {
  if (!/Infomed, \d\d-\d\d-\d{4}; não validado/.test(f.marcas || "")) return false;
  const naApres = (f.apres || "").split(" [Infomed")[0].split("; ").some((p) => p.startsWith(l.forma + " ") && p.slice(l.forma.length + 1).split(", ").includes(l.dosagem));
  if (!naApres) return false;
  const nomes = f.marcas.split(/;| \[/)[0].split(", ").map((n) => n.trim());
  return nomes.includes(l.nome.replace(/\s+MG$/, "").trim()) || (/^sim$/i.test(l.generico) && /genérico/.test(f.marcas));
}

const res = [];
const chavesComFicha = new Set();
for (const { f, ficheiro } of fichas) {
  const ks = chavesFicha(f.dci);
  ks.forEach((k) => chavesComFicha.add(k));
  const vias = viasFicha(f);
  const { todas, salDiferente } = linhasDe(f.dci);
  const daVia = doSubgrupo(todas.filter((l) => serve(vias, l.forma)), f.cod);
  const linhas = [...daVia, ...todas.filter((l) => !daVia.includes(l) && jaNaFicha(f, l))];
  const r = { id: f.id, dci: f.dci, cod: f.cod || null, ficheiro, validada: f.validada || null, salDiferente,
    linhasInfomed: todas.length, linhasVia: linhas.length,
    dciInfomed: [...new Set(todas.map((l) => l.dci))], cftInfomed: [...new Set(linhas.map((l) => l.cft))].sort(),
    formas: [...new Set(linhas.map((l) => l.forma))].sort() };
  if (linhas.length) {
    r.marcas = textoMarcas(linhas);
    r.apres = textoApres(linhas);
    r.formasExcluidas = [...new Set(todas.filter((l) => !serve(vias, l.forma)).map((l) => l.forma))];
    if (!f.validada && ficheiro) {
      r.aplicarMarcas = PODE.test(f.marcas || "") && f.marcas !== r.marcas;
      r.aplicarApres = PODE.test(f.apres || "") && f.apres !== r.apres;
    } else {  // validada: só comparar
      const fm = sem(f.marcas);
      r.marcasEmFalta = [...new Set(linhas.filter((l) => !/^sim$/i.test(l.generico)).map((l) => l.nome.replace(/\s+MG$/, "")))]
        .filter((m) => !fm.includes(sem(m).split(" ")[0]) && !sem(m).startsWith(sem(f.dci).split(/[ +]/)[0]));
    }
  }
  res.push(r);
}

// ---------- aplicar ----------
let nM = 0, nA = 0;
if (aplicar) {
  for (const n of ficheiros) {
    const p = join(raiz, "edicao", n);
    let txt = readFileSync(p, "utf8");
    const k = (txt.match(/\{\n( *)"/) || [, ""])[1].length;
    // mesmo formato do json.dump do Python (indent=0 → uma chave por linha, sem recuo)
    const ser = (o) => (k ? JSON.stringify(o, null, k) : JSON.stringify(o, null, 1).replace(/^ +/gm, ""));
    let mudou = false;
    for (const f of JSON.parse(txt)) {
      const r = res.find((x) => x.id === f.id && x.ficheiro === n);
      if (!r || !(r.aplicarMarcas || r.aplicarApres)) continue;
      const antigo = ser(f);
      if (!txt.includes(antigo)) { r.erro = "formato da ficha no ficheiro não reconhecido"; continue; }
      const novo = { ...f };
      if (r.aplicarMarcas) { novo.marcas = r.marcas; nM++; }
      if (r.aplicarApres) { novo.apres = r.apres; nA++; }
      txt = txt.replace(antigo, () => ser(novo));
      mudou = true;
    }
    if (mudou) { JSON.parse(txt); writeFileSync(p, txt); }
  }
}

// ---------- cobertura ----------
const near = (a, b) => a === b || (a.length > b.length ? a.startsWith(b + " ") : b.startsWith(a + " "));
const temFicha = (k) => chavesComFicha.has(k) || [...chavesComFicha].some((c) => !c.includes("+") && !k.includes("+") && near(c, k));
const semFicha = new Map();  // chave → {dci, cft:Set, n}
for (const [k, ls] of porChave) {
  if (temFicha(k)) continue;
  semFicha.set(k, { dci: ls[0].dci, cft: [...new Set(ls.map((l) => l.cft))].sort(), produtos: new Set(ls.map((l) => l.nome)).size });
}
const PT = extrairPT(html);
const ptSemComerc = [];
for (const [cod, lista] of Object.entries(PT.dci || {})) {
  for (const d of lista) {
    const k = chave(d);
    if (porChave.has(k) || [...porChave.keys()].some((c) => !c.includes("+") && !k.includes("+") && near(c, k))) continue;
    // Só comercializada dentro de uma associação: leva ficha da associação (regra do RG, 17-12-2026).
    const assoc = k.includes("+") ? [] : [...porChave.keys()].filter((c) => c.includes("+") && c.split(" + ").some((x) => near(x, k)));
    ptSemComerc.push({ cod, dci: d, ...(assoc.length ? { emAssociacao: assoc.slice(0, 5) } : {}) });
  }
}

// ---------- DCI do PT sem ficha com medicamento comercializado ----------
const novasPossiveis = [];
if (fInv) {
  for (const x of JSON.parse(readFileSync(fInv, "utf8"))) {
    const vias = viasFicha({ cod: x.codigo || String(x.grupo) });
    const { todas, salDiferente } = linhasDe(x.dci);
    // mesmo grupo farmacoterapêutico do Infomed (a mesma substância noutro grupo é outra indicação)
    const linhas = doSubgrupo(todas.filter((l) => serve(vias, l.forma) && l.cft.split(".")[0] === String(x.grupo)), x.codigo);
    if (linhas.length) novasPossiveis.push({ ...x, salDiferente, dciInfomed: [...new Set(linhas.map((l) => l.dci))],
      cftInfomed: [...new Set(linhas.map((l) => l.cft))].sort(), formas: [...new Set(linhas.map((l) => l.forma))].sort(),
      linhasVia: linhas.length });
  }
}

const aplicadas = res.filter((r) => r.aplicarMarcas || r.aplicarApres);
const validDif = res.filter((r) => r.validada && r.marcasEmFalta && r.marcasEmFalta.length);
const semCorresp = res.filter((r) => !r.linhasVia);
const resumo = {
  catalogo: { data: cat.gerado, linhas: cat.linhas.length, comercializadas: comerc.length, substancias: porChave.size },
  fichas: res.length, comCorrespondencia: res.length - semCorresp.length, semCorrespondencia: semCorresp.length,
  aplicadasMarcas: res.filter((r) => r.aplicarMarcas).length, aplicadasApres: res.filter((r) => r.aplicarApres).length,
  validadasComMarcasNovas: validDif.length, novasPossiveis: novasPossiveis.length, dciComercializadasSemFicha: semFicha.size, dciPTSemComercializacao: ptSemComerc.length,
};
writeFileSync(fJson, JSON.stringify({ resumo, fichas: res, novasPossiveis,
  dciSemFicha: [...semFicha.values()].sort((a, b) => a.cft[0].localeCompare(b.cft[0], "pt", { numeric: true })),
  ptSemComercializacao: ptSemComerc }, null, 1) + "\n");

const L = [];
L.push(`# Sincronização com o Infomed — ${data}`, "",
  `Fonte: catálogo do Infomed (Infarmed) por classificação farmacoterapêutica, só medicamentos **autorizados e comercializados** (${comerc.length} de ${cat.linhas.length} linhas, ${porChave.size} substâncias ou associações). Acesso automático autorizado pelo Infarmed (confirmado pelo RG a 17-12-2026). Gerado por \`scripts/infomed/sincronizar.mjs\`.`, "",
  "**Nada disto é validação clínica.** Marcas e apresentações escritas nas fichas levam «Infomed, data; não validado». Fichas validadas não são alteradas.", "",
  "## Resumo", "",
  `| | n.º |`, `|---|---|`,
  `| Fichas | ${res.length} |`,
  `| Com medicamento comercializado (mesma substância e via) | ${resumo.comCorrespondencia} |`,
  `| Sem correspondência no Infomed | ${resumo.semCorrespondencia} |`,
  `| Marcas preenchidas nesta execução | ${resumo.aplicadasMarcas} |`,
  `| Apresentações preenchidas nesta execução | ${resumo.aplicadasApres} |`,
  `| Fichas validadas com marcas do Infomed que a ficha não refere (para o RG) | ${validDif.length} |`,
  `| Substâncias comercializadas em Portugal sem ficha | ${semFicha.size} |`,
  `| DCI do PT sem medicamento comercializado (proposta de exclusão) | ${ptSemComerc.length} |`, "",
  "## Fichas validadas com marcas por rever", "", "Não alteradas. Marcas comercializadas no Infomed que não aparecem no campo `marcas`:", "");
for (const r of validDif) L.push(`- **${r.dci}** (${r.id}): ${r.marcasEmFalta.slice(0, 10).join(", ")}${r.marcasEmFalta.length > 10 ? "…" : ""}`);
const sal = res.filter((r) => r.salDiferente && r.linhasVia);
L.push("", "## Correspondência só sem o sal", "", "O Infomed não tem o sal da ficha; as marcas vêm do mesmo princípio ativo com outro sal (confirmar).", "");
for (const r of sal) L.push(`- ${r.dci} (${r.id}) ↔ ${r.dciInfomed.join("; ")}`);
L.push("", "## Fichas sem medicamento comercializado no Infomed", "",
  "Sem linha com a mesma substância (sem sais) e uma via da ficha. Pode ser medicamento não comercializado, nome diferente no Infomed ou via diferente.", "");
for (const r of semCorresp) L.push(`- ${r.dci} (${r.id}${r.cod ? ", " + r.cod : ""})${r.linhasInfomed ? ` — há ${r.linhasInfomed} linha(s) noutra via` : ""}`);
L.push("", "## Substâncias comercializadas em Portugal sem ficha", "", "Por subgrupo do Infomed (classificação farmacoterapêutica).", "");
const porCft = new Map();
for (const s of semFicha.values()) { const c = s.cft[0]; if (!porCft.has(c)) porCft.set(c, []); porCft.get(c).push(s); }
for (const c of [...porCft.keys()].sort((a, b) => a.localeCompare(b, "pt", { numeric: true })))
  L.push(`- **${c}** ${cat.subgrupos[c] || ""}: ${porCft.get(c).map((s) => s.dci).sort((a, b) => a.localeCompare(b, "pt")).join("; ")}`);
L.push("", "## DCI do PT sem medicamento comercializado em Portugal", "",
  "Proposta para `docs/cobertura/excluidas.json` (motivo «sem medicamento autorizado e comercializado no Infomed»). Só entram na lista com confirmação do RG.", "");
for (const p of ptSemComerc) L.push(`- ${p.cod}: ${p.dci}`);
writeFileSync(fMd, L.join("\n") + "\n");
console.log(JSON.stringify({ ...resumo, aplicadas: { marcas: nM, apres: nA } }));
