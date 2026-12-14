// Favourite + recently-viewed service — localStorage-e thake, database lage na.
// Pure helper ekhane (test hoy), React hook AppProvider-e.

export const FAV_KEY = "easy-store-favourites";
export const RECENT_KEY = "easy-store-recent";
export const LANG_KEY = "easy-store-lang";
export const RECENT_MAX = 6;

export function parseIdList(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const v = JSON.parse(raw);
    if (!Array.isArray(v)) return [];
    return v.filter((x): x is string => typeof x === "string" && x.length > 0);
  } catch {
    return [];
  }
}

export function toggleFavourite(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [id, ...list];
}

export function pushRecent(list: string[], id: string, max = RECENT_MAX): string[] {
  return [id, ...list.filter((x) => x !== id)].slice(0, max);
}

/* ---------- Print cost calculator ---------- */
export type PrintKind = "bw" | "color" | "copy";

/** Catalogue theke print service khuje dam neya — nam diye match. */
export function printPriceFor(
  services: { id: string; name: string; price: number }[],
  kind: PrintKind,
): { id: string; price: number } | null {
  const match =
    kind === "bw"
      ? services.find((s) => /black/i.test(s.name))
      : kind === "color"
        ? services.find((s) => /colou?r print/i.test(s.name))
        : services.find((s) => /photocopy/i.test(s.name));
  return match ? { id: match.id, price: match.price } : null;
}

export function printCost(unitPrice: number, pages: number, copies: number): number {
  const p = Math.max(0, Math.min(10000, Math.floor(pages) || 0));
  const c = Math.max(0, Math.min(1000, Math.floor(copies) || 0));
  return Math.max(0, unitPrice) * p * c;
}
