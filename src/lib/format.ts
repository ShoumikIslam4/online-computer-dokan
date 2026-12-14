// Browser-safe helper — ekhane database er kichu nei.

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

export function unitLabel(unit: string): string {
  switch (unit) {
    case "per_page":
      return "প্রতি পেজ";
    case "per_piece":
      return "প্রতি পিস";
    case "starting":
      return "থেকে শুরু";
    default:
      return "";
  }
}

export function quantityLabel(unit: string): string {
  return unit === "per_page" ? "কয় পেজ / কপি?" : "কয়টা?";
}

export const STATUS_LABELS: Record<string, string> = {
  PENDING: "Pending (অপেক্ষায়)",
  PROCESSING: "কাজ চলছে",
  READY: "Ready (নিতে পারবেন)",
  DELIVERED: "Delivery Done",
  CANCELLED: "Cancelled",
};

export function taka(n: number): string {
  return `৳${n.toLocaleString("en-IN")}`;
}
