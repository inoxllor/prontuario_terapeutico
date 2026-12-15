export type JurisdicaoRcmHost = "PT" | "EMA" | "ES" | "outra" | "ausente";
export function hostnameHttps(url?: string | null): string | null;
export function classificarHostRcm(host: string | null): JurisdicaoRcmHost;
