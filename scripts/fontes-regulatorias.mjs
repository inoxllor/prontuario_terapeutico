#!/usr/bin/env node
/**
 * Adaptadores complementares de fontes regulamentares/terminológicas.
 * Não transformam respostas externas em conteúdo clínico validado.
 */
const EMA_BASE = "https://api.pms.ema.europa.eu/public/v1";
const INFOMED_URL = "https://extranet.infarmed.pt/INFOMED-fo/";

async function fetchJson(url, options = {}) {
  try {
    const response = await fetch(url, { ...options, signal: AbortSignal.timeout(20000) });
    const body = await response.text();
    let data;
    try { data = body ? JSON.parse(body) : null; }
    catch { data = { respostaTexto: body.slice(0, 1500) }; }
    if (!response.ok) return { status: "http_error", httpStatus: response.status, url, data };
    return { status: "ok", url, data };
  } catch (error) {
    return { status: "unavailable", url, error: String(error?.message ?? error) };
  }
}

async function emaToken(env = process.env) {
  const { EMA_PMS_CLIENT_ID: clientId, EMA_PMS_CLIENT_SECRET: clientSecret,
    EMA_PMS_TOKEN_URL: tokenUrl, EMA_PMS_SCOPE: scope } = env;
  if (!clientId || !clientSecret || !tokenUrl || !scope)
    return { status: "not_configured", required: ["EMA_PMS_CLIENT_ID", "EMA_PMS_CLIENT_SECRET", "EMA_PMS_TOKEN_URL", "EMA_PMS_SCOPE"] };
  if (!tokenUrl.startsWith("https://"))
    return { status: "configuration_error", error: "EMA_PMS_TOKEN_URL tem de usar HTTPS." };
  const form = new URLSearchParams({ grant_type: "client_credentials", client_id: clientId, client_secret: clientSecret, scope });
  const result = await fetchJson(tokenUrl, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
    body: form.toString(),
  });
  if (result.status !== "ok") return { status: "authentication_error", details: result };
  const token = result.data?.access_token;
  if (!token) return { status: "authentication_error", error: "Resposta OAuth2 sem access_token.", details: result.data };
  return { status: "ok", token };
}

function summarizeEma(bundle) {
  const entries = bundle?.entry ?? [];
  return entries.filter(x => x?.resource?.resourceType === "MedicinalProductDefinition").map(x => {
    const p = x.resource;
    return {
      pmsId: p.id ?? null,
      identifiers: (p.identifier ?? []).map(i => ({ system: i.system ?? null, value: i.value ?? null })),
      names: (p.name ?? []).map(n => n.productName).filter(Boolean),
      status: p.status?.coding ?? [],
      indication: p.indication?.text ?? null,
      classification: p.classification ?? [],
      authorisedDoseForm: (p.extension ?? []).filter(e => String(e.url ?? "").includes("authorisedDoseForm")),
      lastUpdated: p.meta?.lastUpdated ?? bundle?.meta?.lastUpdated ?? null,
    };
  });
}

export async function consultarEma(termo, env = process.env) {
  const auth = await emaToken(env);
  if (auth.status !== "ok") return { provider: "EMA-PMS", status: auth.status, ...auth,
    documentation: "https://api.pms.ema.europa.eu/public/v1/swagger" };
  const url = new URL(EMA_BASE + "/MedicinalProductDefinition");
  url.searchParams.set("name", termo);
  url.searchParams.set("_count", "20");
  const result = await fetchJson(url.toString(), {
    headers: { accept: "application/fhir+json", authorization: `Bearer ${auth.token}` },
  });
  if (result.status !== "ok") return { provider: "EMA-PMS", ...result };
  return { provider: "EMA-PMS", status: "ok", url: result.url,
    total: result.data?.total ?? null, matches: summarizeEma(result.data),
    next: (result.data?.link ?? []).find(x => x.relation === "next")?.url ?? null,
    fhirVersion: "R5", note: "Conjunto público limitado; não substitui CIMA nem RCM nacional." };
}

/**
 * O Infomed é consultável publicamente na interface web, mas não foi identificada
 * documentação oficial pública de uma API de pesquisa estável. Não se inventa endpoint.
 * A organização pode configurar um proxy/endpoint oficial autorizado:
 * INFARMED_API_URL_TEMPLATE=https://.../search?q={query}
 */
export async function consultarInfarmed(termo, env = process.env) {
  const template = env.INFARMED_API_URL_TEMPLATE;
  if (!template) return {
    provider: "INFARMED/Infomed", status: "manual_source_only",
    url: INFOMED_URL,
    note: "Sem endpoint de API pública oficial configurado. Não foi feita captura automatizada do Infomed.",
    requiredConfiguration: ["INFARMED_API_URL_TEMPLATE"],
  };
  if (!template.startsWith("https://") || !template.includes("{query}"))
    return { provider: "INFARMED/Infomed", status: "configuration_error",
      error: "INFARMED_API_URL_TEMPLATE deve ser HTTPS e conter {query}." };
  const url = template.replaceAll("{query}", encodeURIComponent(termo));
  const headers = { accept: "application/json" };
  if (env.INFARMED_API_TOKEN) headers.authorization = `Bearer ${env.INFARMED_API_TOKEN}`;
  const result = await fetchJson(url, { headers });
  return { provider: "INFARMED/Infomed", ...result,
    note: "Endpoint fornecido/configurado pelo operador; confirmar autorização, termos de uso e proveniência." };
}
