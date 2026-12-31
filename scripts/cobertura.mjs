#!/usr/bin/env node
/**
 * Relatório de cobertura das DCI do Prontuário Terapêutico (11.ª ed., const PT) pelas fichas,
 * por grupo farmacoterapêutico, e dos campos ainda não confirmados em cada ficha.
 *
 * COBERTURA NÃO É VALIDAÇÃO: uma DCI está «coberta» se tem ficha (mesmo rascunho); o estado
 * da ficha (validada, redigida, tradução automática, rascunho) é contado à parte.
 *
 * DCI relevante (D29): todas as DCI da lista do PT contam, exceto as que estão em
 * docs/cobertura/excluidas.json com motivo (ex.: «sem AIM em Portugal», confirmado pelo RG ou
 * pelo Infomed). As DCI sem ficha e sem fonte automática (nem CIMA nem EMA) ficam como
 * «relevância a confirmar no Infomed»: continuam a contar até alguém as excluir com motivo.
 *
 * Sem medicamento comercializado em Portugal (decisão do RG, 17-12-2026): com --infomed, as DCI
 * sem ficha que o catálogo do Infomed não tem como autorizadas e comercializadas (nem sozinhas
 * nem dentro de uma associação) saem da contagem, mas continuam listadas no relatório.
 * Se ganharem ficha ou voltarem a ser comercializadas, voltam a contar na execução seguinte.
 *
 * Medicamentos comercializados (D52): com --catalogo, conta também cada substância ou associação com
 * medicamento comercializado em Portugal (Infomed). É a medida principal: a lista do PT é do Despacho
 * 4742/2014 e não tem os fármacos posteriores nem muitos hospitalares (ex.: cefazolina, remifentanilo).
 *
 * Uso: node scripts/cobertura.mjs [--triagem triagem.json] [--infomed sincronizacao.json] [--catalogo catalogo.json.gz] --md saida.md --json saida.json
 *   --triagem: saída de scripts/triagem_sem_cima.py (motivo de cada DCI sem ficha).
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import { extrairPT, extrairBase } from "./lib/dados.mjs";
import { comercializados } from "./lib/comercializados.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const fMd = arg("--md"), fJson = arg("--json"), fTri = arg("--triagem"), fInf = arg("--infomed"), fCat = arg("--catalogo");
if (!fMd || !fJson) { console.error("Uso: --md saida.md --json saida.json [--triagem triagem.json]"); process.exit(2); }

const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const nd = (s) => norm(String(s).replace(/\(.*?\)/g, "")).replace(/\s+/g, " ").trim();
function near(a, b) {  // mesma regra do site e de reconciliar.mjs
  if (a === b) return true;
  const [l, s] = a.length > b.length ? [a, b] : [b, a];
  return l.startsWith(s + " ") && !l.slice(s.length).includes("+");
}

const html = readFileSync(join(raiz, "index.html"), "utf8");
const PT = extrairPT(html);
const porId = new Map();
for (const f of extrairBase(html)) porId.set(f.id, f);
for (const n of readdirSync(join(raiz, "edicao")).filter((n) => /^g\d\d\.json$/.test(n)).sort())
  for (const f of JSON.parse(readFileSync(join(raiz, "edicao", n), "utf8"))) porId.set(f.id, f);
for (const f of JSON.parse(readFileSync(join(raiz, "farmacos.json"), "utf8"))) porId.set(f.id, f);
const fichas = [...porId.values()];

const fExc = join(raiz, "docs", "cobertura", "excluidas.json");
const excluidas = existsSync(fExc) ? JSON.parse(readFileSync(fExc, "utf8")).dci || [] : [];
const excl = (g, n) => excluidas.find((e) => String(e.grupo) === g && nd(e.dci) === nd(n));
// DCI do PT cobertas por uma ficha com outro nome (associação confirmada pelo RG).
const fCor = join(raiz, "docs", "cobertura", "correspondencias.json");
const correspondencias = existsSync(fCor) ? JSON.parse(readFileSync(fCor, "utf8")).dci || [] : [];
const corresp = (c, n) => correspondencias.find((e) => e.codigo === c && nd(e.dci) === nd(n));
const infomed = fInf && existsSync(resolve(fInf)) ? JSON.parse(readFileSync(resolve(fInf), "utf8")) : null;
const dataInfomed = infomed?.resumo?.catalogo?.data || "";
// Verificação direta no Infomed: estas foram encontradas (ou ficam a confirmar) e continuam a contar.
const fVer = join(raiz, "docs", "cobertura", "comercializadas-verificadas.json");
const verificadas = existsSync(fVer) ? JSON.parse(readFileSync(fVer, "utf8")).dci || [] : [];
const semComerc = (c, n) => !verificadas.some((v) => v.codigo === c && nd(v.dci) === nd(n))
  && infomed?.ptSemComercializacao?.find((x) => x.cod === c && nd(x.dci) === nd(n) && !x.emAssociacao);
const MOTIVO_COMERC = `sem medicamento autorizado e comercializado em Portugal (Infomed, ${dataInfomed}); excluída por decisão do RG de 17-12-2026`;
const triagem = fTri ? JSON.parse(readFileSync(resolve(fTri), "utf8")) : [];
const motivoTri = (c, n) => triagem.find((t) => t.codigo === c && nd(t.dci) === nd(n))?.categoria;

// Estado da ficha (do mais ao menos revisto) e campos por confirmar.
const PH = /Informação não disponível|Rascunho: consultar/;
const CLINICOS = ["ind", "pos", "ir", "ih", "ped", "ci", "prec", "intx", "ea", "gr", "al"];
function estado(f) {
  const t = f.tags || "";
  if (f.validada) return "validada";
  if (/traducao-automatica/.test(t)) return "traducao-automatica";
  if (/rascunho-componentes/.test(t)) return "rascunho-componentes";
  if (/rascunho-(cima|ema|infomed|ue|indice)/.test(t)) return "rascunho";
  return "redigida";
}
function porConfirmar(f) {
  const p = [];
  if (!f.marcas || /confirmar/i.test(f.marcas)) p.push("marcas");
  if (!f.apres || /confirmar/i.test(f.apres)) p.push("apres");
  const INF = /Infomed, \d\d-\d\d-\d{4}; não validado/;
  if (INF.test(f.marcas || "") || INF.test(f.apres || "")) p.push("marcas/apresentações do Infomed por rever");
  const vazios = CLINICOS.filter((c) => !f[c] || PH.test(f[c]));
  if (vazios.length) p.push("texto clínico: " + vazios.join(", "));
  if (/traducao-automatica/.test(f.tags || "")) p.push("tradução automática por rever");
  if (/interacoes-automaticas/.test(f.tags || "")) p.push("interações automáticas por rever");
  if (/interacoes-por-redigir/.test(f.tags || "")) p.push("interações por redigir");
  if (!f.fonte) p.push("fonte");
  if (!f.validada) p.push("validação clínica");
  return p;
}

const ESTADOS = ["validada", "redigida", "traducao-automatica", "rascunho", "rascunho-componentes"];
const grupos = {};
const linhas = [];
for (const c of Object.keys(PT.dci)) for (const n of PT.dci[c]) {
  const g = c.split(".")[0];
  const G = (grupos[g] ||= { total: 0, excluidas: 0, cobertas: 0, outroGrupo: 0, semFicha: 0, aConfirmarInfomed: 0, estados: Object.fromEntries(ESTADOS.map((e) => [e, 0])) });
  G.total++;
  const e = excl(g, n);
  if (e) { G.excluidas++; linhas.push({ grupo: +g, codigo: c, dci: n, situacao: "excluida", motivo: e.motivo }); continue; }
  const cr = corresp(c, n);
  const f = (cr && fichas.find((d) => d.id === cr.id)) || fichas.find((d) => String(d.grupo) === g && near(nd(n), nd(d.dci)));
  if (f) {
    G.cobertas++; G.estados[estado(f)]++;
    linhas.push({ grupo: +g, codigo: c, dci: n, situacao: "coberta", id: f.id, estado: estado(f), porConfirmar: porConfirmar(f) });
    continue;
  }
  const o = fichas.find((d) => near(nd(n), nd(d.dci)));
  if (o) { G.outroGrupo++; linhas.push({ grupo: +g, codigo: c, dci: n, situacao: "noutro-grupo", id: o.id }); continue; }
  if (semComerc(c, n)) { G.excluidas++; linhas.push({ grupo: +g, codigo: c, dci: n, situacao: "excluida", motivo: MOTIVO_COMERC, automatica: true }); continue; }
  G.semFicha++;
  const m = motivoTri(c, n) || (n.includes("+") ? "associacao" : "sem-triagem");
  const soInfomed = ["sem-fonte", "sem-componentes", "componentes-parcial"].includes(m);
  if (soInfomed) G.aConfirmarInfomed++;
  linhas.push({ grupo: +g, codigo: c, dci: n, situacao: "sem-ficha", motivo: m, soInfomed });
}

const soma = (k) => Object.values(grupos).reduce((s, G) => s + G[k], 0);
const T = { total: soma("total"), excluidas: soma("excluidas"), cobertas: soma("cobertas"), outroGrupo: soma("outroGrupo"), semFicha: soma("semFicha"), aConfirmarInfomed: soma("aConfirmarInfomed") };
const relevantes = T.total - T.excluidas;
const pct = (a, b) => (b ? ((100 * a) / b).toFixed(1).replace(".", ",") + " %" : "–");
const hoje = new Date().toISOString().slice(0, 10);
const cobertas = linhas.filter((l) => l.situacao === "coberta");
const conta = (re) => cobertas.filter((l) => l.porConfirmar.some((p) => re.test(p))).length;

// ---------- universo comercializado em Portugal (Infomed, D52) ----------
const cat = fCat ? JSON.parse(gunzipSync(readFileSync(resolve(fCat))).toString("utf8")) : null;
const nomesInfomed = cat ? JSON.parse(readFileSync(join(raiz, "docs", "cobertura", "nomes-infomed.json"), "utf8")).nomes : {};
const comTexto = (f) => f && ["ind", "pos"].every((c) => f[c] && !PH.test(f[c]));  // «sem ficha», para o RG = sem indicações e posologia
const mercado = cat ? comercializados(cat.linhas, fichas, nomesInfomed) : [];
const M = { total: 0, comFicha: 0, comTexto: 0, semFicha: 0, semFichaSimples: 0, semFichaAssociacao: 0 };
const mercadoGrupos = {};
for (const u of mercado) {
  const G = (mercadoGrupos[u.grupo] ??= { total: 0, comFicha: 0, comTexto: 0, semFicha: 0 });
  const n = { total: 1, comFicha: +!!u.ids.length, comTexto: +u.ids.some((i) => comTexto(porId.get(i))), semFicha: +!u.ids.length };
  for (const k of Object.keys(n)) { G[k] += n[k]; M[k] += n[k]; }
  if (!u.ids.length) M[u.dci.includes("+") ? "semFichaAssociacao" : "semFichaSimples"]++;
}

const MOTIVOS = {
  "sem-fonte": "nem CIMA nem EMA: precisa do RCM português (Infomed) ou de outro regulador",
  "cima-filtrado": "existe na CIMA mas só noutra via/forma/sal que não serve para o subgrupo",
  "cima-grafia": "nome parecido na CIMA: confirmar se é a mesma substância",
  ema: "medicamento na EMA mas não aproveitável automaticamente (outra forma, indicação ou retirado)",
  "componentes-parcial": "associação: falta ficha de algum componente com a mesma via",
  "sem-componentes": "associação: nenhum componente tem ficha",
  componentes: "associação: componentes com ficha mas de outra via",
  associacao: "associação sem FT na CIMA",
  "sem-triagem": "ainda não triada",
};

const out = [];
out.push(`# Cobertura das DCI do Prontuário — ${hoje}`, "");
out.push("Gerado por `scripts/cobertura.mjs` (workflow `reconciliacao-integral.yml`). **Cobertura não é validação clínica**: uma DCI está coberta quando tem ficha, mesmo que seja um rascunho; o estado de cada ficha conta-se à parte.", "");
if (cat) {
  out.push("## Medicamentos comercializados em Portugal", "");
  out.push(`- Substâncias e associações com medicamento comercializado (Infomed, ${cat.gerado}): **${M.total}**.`);
  out.push(`- Com ficha: **${M.comFicha} (${pct(M.comFicha, M.total)})**; com indicações e posologia preenchidas: ${M.comTexto} (${pct(M.comTexto, M.total)}).`);
  out.push(`- Sem ficha: **${M.semFicha}** (${M.semFichaSimples} substâncias e ${M.semFichaAssociacao} associações), listadas no fim.`, "");
  out.push("Esta é a medida principal (D52). A correspondência é por nome e conservadora: uma ficha com um nome muito diferente do Infomed pode aparecer como em falta (corrige-se em `docs/cobertura/nomes-infomed.json`). Inclui meios de diagnóstico, gases medicinais e soluções.", "");
  out.push("| Grupo do Infomed | Substâncias | Com ficha | % | Com indicações e posologia | Sem ficha |", "|---|---|---|---|---|---|");
  for (const g of Object.keys(mercadoGrupos).sort((a, b) => a - b)) {
    const G = mercadoGrupos[g];
    out.push(`| ${g}. ${cat.subgrupos[g] || "Outros produtos"} | ${G.total} | ${G.comFicha} | ${pct(G.comFicha, G.total)} | ${G.comTexto} | ${G.semFicha} |`);
  }
  out.push("", "## Lista do Prontuário Terapêutico (Despacho 4742/2014)", "", "Mede só a lista de 2014. Uma percentagem alta aqui não quer dizer que todos os medicamentos usados em Portugal têm ficha.", "");
}
out.push(`- DCI na classificação do PT (11.ª ed.): **${T.total}**; excluídas com motivo: ${T.excluidas}; **relevantes: ${relevantes}**.`);
out.push(`- Com ficha no grupo: **${T.cobertas} (${pct(T.cobertas, relevantes)})**; com ficha só noutro grupo: ${T.outroGrupo}; sem ficha: ${T.semFicha} (${T.aConfirmarInfomed} só resolúveis com o Infomed/RCM português).`);
out.push(`- Fichas que cobrem DCI do PT: ${cobertas.length}; validadas: ${cobertas.filter((l) => l.estado === "validada").length} (${pct(cobertas.filter((l) => l.estado === "validada").length, relevantes)} das relevantes).`, "");
out.push("**Critério de DCI relevante:** todas as DCI da lista do PT, exceto as registadas em `docs/cobertura/excluidas.json` com motivo e, por decisão do RG de 17-12-2026, as que não têm ficha nem medicamento autorizado e comercializado em Portugal segundo o catálogo do Infomed (nem sozinhas nem em associação). Estas continuam listadas abaixo e voltam a contar se forem comercializadas. As DCI em vigor só noutras formas ou em associações levam ficha.", "");

out.push("## Cobertura por grupo", "");
out.push("| Grupo | DCI | Excluídas | Com ficha | % | Validadas | Redigidas | Tradução autom. | Rascunho | Assoc. por componentes | Só noutro grupo | Sem ficha | dos quais só Infomed |", "|---|---|---|---|---|---|---|---|---|---|---|---|---|");
for (const g of Object.keys(grupos).sort((a, b) => a - b)) {
  const G = grupos[g], E = G.estados;
  out.push(`| ${g} | ${G.total} | ${G.excluidas} | ${G.cobertas} | ${pct(G.cobertas, G.total - G.excluidas)} | ${E.validada} | ${E.redigida} | ${E["traducao-automatica"]} | ${E.rascunho} | ${E["rascunho-componentes"]} | ${G.outroGrupo} | ${G.semFicha} | ${G.aConfirmarInfomed} |`);
}
out.push(`| **Total** | ${T.total} | ${T.excluidas} | ${T.cobertas} | ${pct(T.cobertas, relevantes)} | | | | | | ${T.outroGrupo} | ${T.semFicha} | ${T.aConfirmarInfomed} |`, "");

out.push("## Campos não confirmados nas fichas que cobrem DCI do PT", "");
out.push("| Campo | Fichas | Quem resolve |", "|---|---|---|");
out.push(`| Marcas por confirmar | ${conta(/^marcas$/)} | sincronização semanal com o Infomed (\`scripts/infomed/\`, acesso autorizado pelo Infarmed); sem medicamento comercializado fica por confirmar |`);
out.push(`| Apresentações por confirmar | ${conta(/^apres$/)} | sincronização semanal com o Infomed |`);
out.push(`| Marcas/apresentações do Infomed por rever | ${conta(/do Infomed por rever/)} | RG (relatório \`docs/infomed/sincronizacao.md\`) |`);
out.push(`| Texto clínico em falta | ${conta(/^texto clínico/)} | tradutor Gemini (diário) a partir da FT/RCM guardada; revisão do RG |`);
out.push(`| Tradução automática por rever | ${conta(/tradução automática/)} | RG |`);
out.push(`| Interações automáticas por rever | ${conta(/interações automáticas/)} | RG |`);
out.push(`| Sem fonte registada | ${conta(/^fonte$/)} | Claude/RG |`);
out.push(`| Sem validação clínica | ${conta(/validação clínica/)} | RG |`, "");

out.push("## DCI sem ficha, por motivo", "");
out.push("| Motivo | N.º |", "|---|---|");
const semF = linhas.filter((l) => l.situacao === "sem-ficha");
for (const [k, t] of Object.entries(MOTIVOS)) { const n = semF.filter((l) => l.motivo === k).length; if (n) out.push(`| ${t} | ${n} |`); }
out.push("");
for (const g of Object.keys(grupos).sort((a, b) => a - b)) {
  const L = semF.filter((l) => String(l.grupo) === g);
  if (!L.length) continue;
  out.push(`<details><summary>Grupo ${g} — ${L.length} sem ficha</summary>`, "");
  for (const l of L) out.push(`- ${l.codigo} ${l.dci} — ${MOTIVOS[l.motivo] || l.motivo}${l.soInfomed ? " **(Infomed)**" : ""}`);
  out.push("", "</details>", "");
}
const exc = linhas.filter((l) => l.situacao === "excluida");
if (exc.length) {
  out.push(`## Excluídas da contagem (${exc.length})`, "");
  for (const g of Object.keys(grupos).sort((a, b) => a - b)) {
    const L = exc.filter((l) => String(l.grupo) === g);
    if (!L.length) continue;
    out.push(`<details><summary>Grupo ${g} — ${L.length} excluídas</summary>`, "");
    for (const l of L) out.push(`- ${l.codigo} ${l.dci} — ${l.automatica ? "sem medicamento comercializado em Portugal (Infomed)" : l.motivo}`);
    out.push("", "</details>", "");
  }
}
const falta = mercado.filter((u) => !u.ids.length);
if (falta.length) {
  out.push(`## Comercializados em Portugal sem ficha (${falta.length})`, "", "Por subgrupo do Infomed; entre parênteses, o número de medicamentos.", "");
  for (const g of Object.keys(mercadoGrupos).sort((a, b) => a - b)) {
    const L = falta.filter((u) => u.grupo === g);
    if (!L.length) continue;
    out.push(`<details><summary>${g}. ${cat.subgrupos[g] || "Outros produtos"} — ${L.length}</summary>`, "");
    for (const u of L) out.push(`- ${u.cft[0]} ${u.dci} (${u.produtos})`);
    out.push("", "</details>", "");
  }
}
const og = linhas.filter((l) => l.situacao === "noutro-grupo");
if (og.length) {
  out.push(`## Com ficha só noutro grupo (${og.length})`, "", "Pode ser arrumação ou formulação diferente (por exemplo, a forma tópica de um fármaco sistémico): não conta como coberta.", "");
  out.push(`<details><summary>Lista</summary>`, "");
  for (const l of og) out.push(`- ${l.codigo} ${l.dci} → \`${l.id}\``);
  out.push("", "</details>", "");
}
writeFileSync(resolve(fMd), out.join("\n") + "\n");
writeFileSync(resolve(fJson), JSON.stringify({ data: hoje, criterio: "PT 11.ª ed. menos docs/cobertura/excluidas.json e menos as DCI sem ficha nem medicamento comercializado em Portugal (Infomed)", totais: { ...T, relevantes }, ...(cat ? { comercializados: { catalogo: cat.gerado, ...M, grupos: mercadoGrupos, semFichaLista: falta.map(({ dci, cft, produtos }) => ({ dci, cft, produtos })) } } : {}), grupos, dci: linhas }, null, 1) + "\n");
console.log(JSON.stringify({ ...T, relevantes, cobertura: pct(T.cobertas, relevantes), ...(cat ? { mercado: { ...M, cobertura: pct(M.comFicha, M.total) } } : {}) }));
