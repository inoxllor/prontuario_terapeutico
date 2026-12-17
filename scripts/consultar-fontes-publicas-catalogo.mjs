#!/usr/bin/env node
/**
 * Consulta automática e faseada das fontes públicas para todas as DCI no catálogo.
 * Apenas recolhe metadados de identidade/proveniência; não importa posologias.
 * Node >=22, sem dependências externas.
 */
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";

const ROOT = process.cwd();
const CATALOG_DIR = resolve(ROOT, "edicao");
const OUTPUT = resolve(ROOT, process.env.OUTPUT_FILE || "resultados/fontes/catalogo-publico.json");
const BATCH_SIZE = Math.max(1, Math.min(100, Number(process.env.BATCH_SIZE || 30)));
const RUN_NUMBER = Math.max(1, Number(process.env.GITHUB_RUN_NUMBER || 1));

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
function slug(s) {
  return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
async function json(url, source) {
  try {
    const response = await fetch(url, {
      headers: { accept: "application/json", "user-agent": "prontuario-terapeutico-fontes-publicas/1.0" },
      signal: AbortSignal.timeout(20000),
    });
    const body = await response.text();
    let data = null;
    try { data = body ? JSON.parse(body) : null; } catch { data = { responseText: body.slice(0, 500) }; }
    return { source, status: response.ok ? "ok" : "http_error", httpStatus: response.status, url, data };
  } catch (error) {
    return { source, status: "unavailable", url, error: String(error?.message ?? error) };
  }
}
function query(base, params) {
  const url = new URL(base);
  for (const [key, value] of Object.entries(params)) if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, String(value));
  return url.toString();
}
function collectDcis(value, found) {
  if (Array.isArray(value)) {
    for (const item of value) collectDcis(item, found);
  } else if (value && typeof value === "object") {
    if (typeof value.dci === "string" && value.dci.trim()) {
      const dci = value.dci.trim();
      const id = typeof value.id === "string" ? value.id : slug(dci);
      if (!found.has(dci.toLocaleLowerCase("pt-PT"))) found.set(dci.toLocaleLowerCase("pt-PT"), { id, dci });
    }
  }
}
function simplifyCima(data) {
  const rows = Array.isArray(data) ? data : (data?.resultados ?? []);
  return rows.slice(0, 20).map(x => ({
    nregistro: x.nregistro ?? null,
    nombre: x.nombre ?? null,
    labtitular: x.labtitular ?? null,
    estado: x.estado ?? null,
    comerc: x.comerc ?? null,
    formaFarmaceutica: x.formaFarmaceutica ?? null,
    dosis: x.dosis ?? null,
    docs: (x.docs ?? []).map(d => ({ tipo: d.tipo ?? null, url: d.url ?? null, urlHtml: d.urlHtml ?? null })),
  }));
}
function simplifyRxNav(data) {
  return (data?.drugGroup?.conceptGroup ?? []).flatMap(g => g.conceptProperties ?? [])
    .slice(0, 20).map(x => ({ rxcui: x.rxcui ?? null, name: x.name ?? null, synonym: x.synonym ?? null }));
}
function simplifyOpenFda(data) {
  return (data?.results ?? []).slice(0, 5).map(x => ({
    effective_time: x.effective_time ?? null,
    brand_name: x.openfda?.brand_name ?? [],
    generic_name: x.openfda?.generic_name ?? [],
    manufacturer_name: x.openfda?.manufacturer_name ?? [],
    route: x.openfda?.route ?? [],
    substance_name: x.openfda?.substance_name ?? [],
  }));
}

async function main() {
  const files = (await readdir(CATALOG_DIR)).filter(x => /^g\d+\.json$/i.test(x)).sort();
  const found = new Map();
  for (const file of files) {
    const parsed = JSON.parse(await readFile(resolve(CATALOG_DIR, file), "utf8"));
    collectDcis(parsed, found);
  }
  const all = [...found.values()].sort((a, b) => a.dci.localeCompare(b.dci, "pt"));
  if (!all.length) throw new Error("Não foram encontradas DCI nos ficheiros edicao/g*.json.");
  const pageCount = Math.ceil(all.length / BATCH_SIZE);
  const page = (RUN_NUMBER - 1) % pageCount;
  const offset = page * BATCH_SIZE;
  const batch = all.slice(offset, offset + BATCH_SIZE);
  const results = [];
  for (const item of batch) {
    const [cima, rxnav, openfda] = await Promise.all([
      json(query("https://cima.aemps.es/cima/rest/medicamentos", { nombre: item.dci, pagina: 1 }), "CIMA/AEMPS"),
      json(query("https://rxnav.nlm.nih.gov/REST/drugs.json", { name: item.dci }), "RxNav/RxNorm"),
      json(query("https://api.fda.gov/drug/label.json", {
        search: "openfda.generic_name:" + JSON.stringify(item.dci.replace(/["\\]/g, "")),
        limit: 5,
        ...(process.env.OPENFDA_API_KEY ? { api_key: process.env.OPENFDA_API_KEY } : {}),
      }), "openFDA"),
    ]);
    results.push({
      id: item.id, dci: item.dci,
      queriedAt: new Date().toISOString(),
      cima: { ...cima, matches: cima.status === "ok" ? simplifyCima(cima.data) : [] },
      rxnav: { ...rxnav, matches: rxnav.status === "ok" ? simplifyRxNav(rxnav.data) : [] },
      openfda: { ...openfda, matches: openfda.status === "ok" ? simplifyOpenFda(openfda.data) : [] },
      interpretation: "Metadados de pesquisa; não confirmam equivalência clínica, AIM em Portugal nem posologia.",
    });
    await pause(250);
  }
  const output = {
    generatedAt: new Date().toISOString(),
    batch: { runNumber: RUN_NUMBER, batchSize: BATCH_SIZE, offset, totalDistinctDci: all.length, processed: batch.length },
    policy: {
      primaryRegulatorySource: "CIMA/AEMPS",
      publicSourcesQueriedAutomatically: ["CIMA/AEMPS", "RxNav/RxNorm", "openFDA"],
      clinicalTextAutoImported: false,
      posologyAutoGenerated: false,
      clinicalApproval: false,
      note: "EMA PMS requer credenciais provisionadas pela EMA; Infomed não tem endpoint público oficial autorizado configurado. Nenhuma destas limitações é contornada.",
    },
    results,
  };
  await mkdir(dirname(OUTPUT), { recursive: true });
  await writeFile(OUTPUT, JSON.stringify(output, null, 2) + "\n");
  console.log("DCI distintas no catálogo: " + all.length);
  console.log("Lote processado: " + batch.length + " (offset " + offset + ")");
  console.log("Relatório: " + OUTPUT);
  console.log("Não foram alteradas fichas clínicas nem posologias.");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
