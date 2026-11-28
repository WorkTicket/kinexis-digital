/** Hostnames allowed to load production GA4 (Prompt 4 item 1). */
const PRODUCTION_ANALYTICS_HOSTS = new Set([
  "kinexisdigital.com",
  "www.kinexisdigital.com",
]);

export function isProductionAnalyticsHost(host: string | null | undefined): boolean {
  const hostname = (host ?? "").split(":")[0]?.trim().toLowerCase() ?? "";
  return PRODUCTION_ANALYTICS_HOSTS.has(hostname);
}

export function productionAnalyticsHosts(): string[] {
  return [...PRODUCTION_ANALYTICS_HOSTS];
}
