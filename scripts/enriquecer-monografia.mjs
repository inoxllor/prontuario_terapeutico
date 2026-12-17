#!/usr/bin/env node
/**
 * Gera um rascunho estrutural de monografia e um sidecar de proveniência.
 *
 * Importante: os dados das APIs são evidência auxiliar, NÃO conteúdo clínico
 * aprovado. Não traduz nem copia automaticamente texto clínico para a ficha.
 * Node >=20; sem dependências externas.
 */
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { consultarEma, consultarInfarmed } from "./fontes-regulatorias.mjs";

const USAGE = `Uso:
  node scripts/enriquecer-monografia.mjs --dci "substância PT" --atc "N02BE01" --grupo 2 [--nome-internacional "international name"] [--sinonimo-api "synonym"] [--sub "Subgrupo"] [--cod "2.3.1"] [--out "rascunho.json"]

Opções:
  --dci       DCI portuguesa; identificador da ficha (obrigatória)
  --nome-internacional  Nome internacional para pesquisa em APIs (opcional)
  --sinonimo-api        Sinónimo adicional para pesquisa; pode repetir-se
  --atc       Código ATC a investigar (obrigatório; não é assumido como validado)
  --grupo     Grupo português 1..22 (obrigatório; não inferido do ATC)
  --sub       Designação do subgrupo português (opcional)
  --cod       Código de subgrupo da classificação PT (opcional)
  --out       Caminho do JSON de saída (predefinição: ./<slug>.rascunho.json)
  --help      Mostra esta ajuda

Produz também <ficheiro>.sources.json com resultados brutos/normalizados e estado
das consultas. Não escreve em farmacos.json nem em edicao/*.json.`;

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    if (key === "--help") return { help: true };
    if (!key.startsWith("--") || !argv[i + 1] || argv[i + 1].startsWith("--"))
      throw new Error(`Argumento inválido ou sem valor: ${key}`);
    const name = key.slice(2);
    const value = argv[++i];
    if (name === "sinonimo-api") (out[name] ??= []).push(value);
    else out[name] = value;
  }
  return out;
}
function slugify(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function text(value) { return typeof value === "string" ? value : ""; }

async function getJson(url, label) {
  try {
    const response = await fetch(url, {
      headers: { accept: "application/json", "user-agent": "prontuario-terapeutico-monograph-draft/1.0" },
      signal: AbortSignal.timeout(15000),
    });
    const body = await response.text();
    let data;
    try { data = JSON.parse(body); } catch { data = { resposta: body.slice(0, 2000) }; }
    if (!response.ok) return { status: "http_error", httpStatus: response.status, url, data };
    return { status: "ok", url, data };
  } catch (error) {
    return { status: "unavailable", url, error: String(error?.message ?? error) };
  }
}
function query(base, params) {
  const url = new URL(base);
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== "") url.searchParams.set(k, v);
  return url.toString();
}
function pickRxCuis(data) {
  const groups = data?.drugGroup?.conceptGroup ?? [];
  return groups.flatMap(g => g.conceptProperties ?? [])
    .map(x => ({ rxcui: x.rxcui, name: x.name, synonym: x.synonym ?? "" }))
    .filter(x => x.rxcui);
}
function pickCima(data) {
  const items = Array.isArray(data) ? data : (data?.resultados ?? data?.medicamentos ?? []);
  return items.slice(0, 30).map(x => ({
    nregistro: x.nregistro ?? x.numeroRegistro ?? null,
    nombre: x.nombre ?? x.nombreComercial ?? null,
    laboratorio: x.labtitular ?? x.laboratorio ?? null,
    atc: x.atc ?? null,
    urlFicha: x.url ?? x.urlFicha ?? null,
  }));
}
function pickOpenFda(data) {
  return (data?.results ?? []).slice(0, 5).map(x => ({
    effective_time: x.effective_time ?? null,
    brand_name: x.openfda?.brand_name ?? [],
    generic_name: x.openfda?.generic_name ?? [],
    manufacturer_name: x.openfda?.manufacturer_name ?? [],
    route: x.openfda?.route ?? [],
    substance_name: x.openfda?.substance_name ?? [],
    // Guardar secções para revisão, nunca as converter automaticamente na ficha.
    sections: Object.fromEntries([
      "indications_and_usage", "dosage_and_administration", "dosage_forms_and_strengths",
      "contraindications", "warnings", "drug_interactions", "pregnancy",
      "pediatric_use", "geriatric_use", "adverse_reactions",
    ].filter(k => x[k]).map(k => [k, x[k]])),
  }));
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) { console.log(USAGE); return; }
  const dci = text(args.dci).trim();
  const atc = text(args.atc).trim().toUpperCase();
  const grupo = Number(args.grupo);
  if (!dci || !/^[A-Z0-9]{5,7}$/.test(atc) || !Number.isInteger(grupo) || grupo < 1 || grupo > 22)
    throw new Error("Indica --dci, um --atc válido (5–7 caracteres alfanuméricos) e --grupo inteiro entre 1 e 22.\n\n" + USAGE);
  if (args.cod && !/^\d+(?:\.\d+){1,5}$/.test(args.cod))
    throw new Error("--cod deve ter formato numérico hierárquico, por exemplo 3.4.2.1.");

  // A DCI portuguesa é sempre a identidade local da ficha. Os nomes abaixo
  // são exclusivamente chaves de pesquisa nas bases externas.
  const apiNames = [...new Set([
    dci,
    text(args["nome-internacional"]).trim(),
    ...(args["sinonimo-api"] ?? []).flatMap(value => value.split(";").map(x => x.trim())),
  ].filter(Boolean))];
  const cimaUrl = query("https://cima.aemps.es/cima/rest/medicamentos", { atc });

  const [cima, rxnavAttempts, openfdaAttempts, regulatoryAttempts] = await Promise.all([
    getJson(cimaUrl, "CIMA"),
    Promise.all(apiNames.map(async name => {
      const url = query("https://rxnav.nlm.nih.gov/REST/drugs.json", { name });
      const result = await getJson(url, "RxNav");
      return { searchName: name, ...result, candidates: result.status === "ok" ? pickRxCuis(result.data) : [] };
    })),
    Promise.all(apiNames.map(async name => {
      const safeName = name.replace(/["\\\\]/g, "");
      const url = query("https://api.fda.gov/drug/label.json", {
        search: "openfda.generic_name:" + JSON.stringify(safeName), limit: "5",
        ...(process.env.OPENFDA_API_KEY ? { api_key: process.env.OPENFDA_API_KEY } : {}),
      });
      const result = await getJson(url, "openFDA");
      return { searchName: name, ...result, labels: result.status === "ok" ? pickOpenFda(result.data) : [] };
    })),
    Promise.all(apiNames.map(async name => ({
      searchName: name,
      ema: await consultarEma(name),
      infarmed: await consultarInfarmed(name),
    }))),
  ]);

  const rxcuis = [...new Map(rxnavAttempts.flatMap(x => x.candidates).map(x => [x.rxcui, x])).values()];
  const rxnav = {
    status: rxcuis.length ? "matches_found" : "no_matches_or_unavailable",
    searchNames: apiNames, attempts: rxnavAttempts, candidates: rxcuis,
  };
  const openfda = {
    status: openfdaAttempts.some(x => x.labels.length) ? "matches_found" : "no_matches_or_unavailable",
    searchNames: apiNames, attempts: openfdaAttempts,
    labels: openfdaAttempts.flatMap(x => x.labels.map(label => ({ searchName: x.searchName, ...label }))),
  };

  const rxclass = [];
  for (const item of rxcuis.slice(0, 5)) {
    const result = await getJson(
      `https://rxnav.nlm.nih.gov/REST/rxclass/class/byRxcui.json?rxcui=${encodeURIComponent(item.rxcui)}&relaSource=ATC`,
      "RxClass",
    );
    rxclass.push({ rxcui: item.rxcui, name: item.name, result });
  }

  const slug = slugify(dci);
  const output = resolve(args.out || `./${slug}.rascunho.json`);
  const now = new Date().toISOString();
  const warning = "Confirmar no RCM em vigor.";
  // Os campos clínicos ficam deliberadamente por rever. A consulta a APIs
  // estrangeiras não autoriza preencher recomendações para Portugal.
  const ficha = {
    id: slug,
    dci,
    grupo,
    sub: text(args.sub).trim(),
    ...(args.cod ? { cod: args.cod } : {}),
    marcas: "",
    apres: "",
    ind: warning,
    pos: warning,
    ir: warning,
    ih: warning,
    ped: warning,
    gr: warning,
    al: warning,
    ci: warning,
    prec: warning,
    ea: warning,
    rcm: "",
    int: [],
    tags: "",
    fonte: "CIMA/AEMPS; RxNav/NIH; openFDA (fontes auxiliares; confirmar no Infomed/EMA).",
    notas: `RASCUNHO NÃO VALIDADO. Gerado em ${now}. DCI e ATC são entradas do operador; confirmar correspondência, classificação PT, RCM, AIM e disponibilidade em Portugal. Rever todas as secções clínicas por profissional qualificado.`,
  };

  const sources = {
    generatedAt: now,
    input: {
      dci, atc, grupo, sub: ficha.sub, cod: ficha.cod ?? null,
      nomeInternacional: text(args["nome-internacional"]).trim() || null,
      sinonimosApi: args["sinonimo-api"] ?? [],
      termosPesquisaApi: apiNames,
      identityRule: "dci é a DCI portuguesa e mantém-se como identificador da ficha; nomes alternativos servem apenas para pesquisa externa.",
    },
    safety: {
      clinicalTextAutoImported: false,
      translationPerformed: false,
      clinicalApproval: false,
      note: "Resultados auxiliares para revisão. Não usar como prescrição nem como prova de comercialização/AIM em Portugal.",
    },
    cima: { ...cima, matches: cima.status === "ok" ? pickCima(cima.data) : [] },
    rxnav: { ...rxnav, candidates: rxcuis, atcClasses: rxclass },
    openfda,
    ema: {
      status: regulatoryAttempts.some(x => x.ema.status === "ok") ? "matches_or_queries_available" : "not_configured_or_unavailable",
      attempts: regulatoryAttempts.map(x => ({ searchName: x.searchName, ...x.ema })),
    },
    infarmed: {
      status: regulatoryAttempts.some(x => x.infarmed.status === "ok") ? "configured" : "manual_source_or_not_configured",
      attempts: regulatoryAttempts.map(x => ({ searchName: x.searchName, ...x.infarmed })),
    },
    reviewChecklist: [
      "Confirmar DCI e código ATC no índice ATC/DDD da OMS e classificação portuguesa.",
      "Confirmar AIM, marcas, apresentações e RCM em vigor no Infomed/EMA.",
      "Comparar cada secção clínica com o RCM português aplicável; não assumir equivalência com Espanha/EUA.",
      "Rever dose, via, população, ajustes renal/hepático e unidades.",
      "Rever interações, gravidade, contexto e duplicações; não importar alertas automaticamente.",
      "Rever termos PT-PT e os gatilhos de segurança ped/gr/al/al.",
      "Obter revisão humana qualificada antes de integrar a ficha na aplicação.",
    ],
  };

  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify(ficha, null, 2) + "\n", "utf8");
  const sidecar = output.replace(/\.json$/i, "") + ".sources.json";
  await writeFile(sidecar, JSON.stringify(sources, null, 2) + "\n", "utf8");
  console.log(`Rascunho estrutural: ${output}`);
  console.log(`Proveniência:       ${sidecar}`);
  console.log("Estado: não validado clinicamente; não importar sem revisão.");
  console.log("APIs: CIMA=" + cima.status + "; RxNav=" + rxnav.status + "; openFDA=" + openfda.status + "; EMA=" + sources.ema.status + "; INFARMED=" + sources.infarmed.status);
  console.log(`Termos de pesquisa externos: ${apiNames.join(" | ")}`);
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
