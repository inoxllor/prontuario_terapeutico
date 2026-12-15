/** Hostname validation and RCM jurisdiction rules shared by the app and metrics. */
export function hostnameHttps(url) {
  if (typeof url !== "string" || !url.trim()) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    return parsed.hostname.toLowerCase().replace(/\.$/, "");
  } catch {
    return null;
  }
}

function isDomainOrSubdomain(host, domain) {
  return host === domain || host.endsWith("." + domain);
}

export function classificarHostRcm(host) {
  if (!host) return "ausente";
  if (isDomainOrSubdomain(host, "infarmed.pt")) return "PT";
  if (isDomainOrSubdomain(host, "ema.europa.eu")) return "EMA";
  if (isDomainOrSubdomain(host, "aemps.es")) return "ES";
  return "outra";
}
