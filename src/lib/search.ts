// Instant search helper — Bangla / English / Banglish, browser-safe.

export type SearchableService = {
  name: string;
  category: string;
  description?: string | null;
  keywords?: string;
};

export function normalizeSearch(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

export function serviceHaystack(service: SearchableService, categoryBn = ""): string {
  return normalizeSearch(
    [service.name, service.description ?? "", service.category, categoryBn, service.keywords ?? ""].join(" "),
  );
}

/** Query-r prottek shobdo haystack-e thakle match (multi-word search). */
export function matchesService(service: SearchableService, query: string, categoryBn = ""): boolean {
  const q = normalizeSearch(query);
  if (!q) return true;
  const haystack = serviceHaystack(service, categoryBn);
  return q.split(" ").every((token) => haystack.includes(token));
}
