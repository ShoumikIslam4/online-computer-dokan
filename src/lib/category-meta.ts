// Category-r Bangla/English label + rong (prottek category-r nijer rong).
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

export type CategoryStyle = {
  /** Gradient chip / icon background */
  gradient: string;
  /** Soft tinted card background */
  tint: string;
  /** Price badge */
  badge: string;
  /** Accent text */
  text: string;
};

export const CATEGORY_STYLES: Record<string, CategoryStyle> = {
  Print: {
    gradient: "from-indigo-500 to-violet-600",
    tint: "bg-indigo-50/80",
    badge: "bg-indigo-100 text-indigo-700",
    text: "text-indigo-600",
  },
  "Photo & Design": {
    gradient: "from-amber-500 to-orange-600",
    tint: "bg-amber-50/90",
    badge: "bg-amber-100 text-amber-700",
    text: "text-amber-600",
  },
  "Typing & Office": {
    gradient: "from-emerald-500 to-teal-600",
    tint: "bg-emerald-50/80",
    badge: "bg-emerald-100 text-emerald-700",
    text: "text-emerald-600",
  },
  "Online Form": {
    gradient: "from-sky-500 to-blue-600",
    tint: "bg-sky-50/80",
    badge: "bg-sky-100 text-sky-700",
    text: "text-sky-600",
  },
  "Ticket & Bill": {
    gradient: "from-rose-500 to-red-500",
    tint: "bg-rose-50/80",
    badge: "bg-rose-100 text-rose-700",
    text: "text-rose-600",
  },
  "Computer Service": {
    gradient: "from-violet-600 to-purple-700",
    tint: "bg-violet-50/80",
    badge: "bg-violet-100 text-violet-700",
    text: "text-violet-600",
  },
};

export function categoryStyle(category: string): CategoryStyle {
  return CATEGORY_STYLES[category] ?? CATEGORY_STYLES.Print;
}
