// Browser-safe helper — ekhane database er kichu nei.
import type { Lang } from "./i18n";

export type ShopSettings = {
  shopName: string;
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
  openingHours: string;
  bkashNumber: string | null;
  nagadNumber: string | null;
  rocketNumber: string | null;
  bankName: string | null;
  bankAccountName: string | null;
  bankAccountNumber: string | null;
  bankBranch: string | null;
  deliveryCharge: number;
};

export const CATEGORIES = [
  "Print",
  "Photo & Design",
  "Typing & Office",
  "Online Form",
  "Ticket & Bill",
  "Computer Service",
];

export function unitLabel(unit: string, lang: Lang = "bn"): string {
  switch (unit) {
    case "per_page":
      return lang === "en" ? "per page" : "প্রতি পেজ";
    case "per_piece":
      return lang === "en" ? "per piece" : "প্রতি পিস";
    case "starting":
      return lang === "en" ? "starting from" : "থেকে শুরু";
    default:
      return "";
  }
}

export function quantityLabel(unit: string, lang: Lang = "bn"): string {
  if (lang === "en") return unit === "per_page" ? "How many pages / copies?" : "How many?";
  return unit === "per_page" ? "কয় পেজ / কপি?" : "কয়টা?";
}

export const STATUS_LABELS: Record<string, string> = {
  PENDING: "অপেক্ষায় আছে",
  PROCESSING: "কাজ চলছে",
  READY: "Ready — নিতে পারবেন",
  DELIVERED: "Delivery হয়ে গেছে",
  CANCELLED: "বাতিল",
};

export const STATUS_LABELS_EN: Record<string, string> = {
  PENDING: "Waiting",
  PROCESSING: "Work in progress",
  READY: "Ready — come and collect",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export function statusLabel(status: string, lang: Lang = "bn"): string {
  return (lang === "en" ? STATUS_LABELS_EN : STATUS_LABELS)[status] || status;
}

export function taka(n: number): string {
  return `৳${n.toLocaleString("en-IN")}`;
}
