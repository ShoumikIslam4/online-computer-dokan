// Category-r Bangla/English label. Kono alada rong nei, sob category ek rokom.
import type { Lang } from "./i18n";

export const CATEGORY_BN: Record<string, string> = {
  Print: "Print ও Photocopy",
  "Photo & Design": "ছবি ও Design",
  "Typing & Office": "Typing ও Office",
  "Online Form": "Online Form",
  "Ticket & Bill": "Ticket ও Bill",
  "Computer Service": "Computer Service",
};

export const CATEGORY_EN: Record<string, string> = {
  Print: "Print & Photocopy",
  "Photo & Design": "Photo & Design",
  "Typing & Office": "Typing & Office",
  "Online Form": "Online Forms",
  "Ticket & Bill": "Tickets & Bills",
  "Computer Service": "Computer Service",
};

export function categoryLabel(category: string, lang: Lang = "bn"): string {
  return (lang === "en" ? CATEGORY_EN : CATEGORY_BN)[category] ?? category;
}

/** Category onujayi asol chobi (public/images theke embed kora). */
export const CATEGORY_PHOTOS: Record<string, string> = {
  Print: "/photos/print.jpg",
  "Photo & Design": "/photos/passport.jpg",
  "Typing & Office": "/photos/typing.jpg",
  "Online Form": "/photos/hero.jpg",
  "Ticket & Bill": "/photos/design.jpg",
  "Computer Service": "/photos/repair.jpg",
};

export function categoryPhoto(category: string): string {
  return CATEGORY_PHOTOS[category] ?? "/photos/hero.jpg";
}
