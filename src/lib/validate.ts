// Browser + server duijaygay cholbe emon chhoto validation helper.

export function normalizeMobile(raw: string): string {
  let s = String(raw || "").replace(/[\s\-()]/g, "");
  if (s.startsWith("+880")) s = "0" + s.slice(4);
  else if (s.startsWith("880") && s.length === 13) s = "0" + s.slice(3);
  return s;
}

export function isValidMobile(raw: string): boolean {
  return /^01[3-9]\d{8}$/.test(normalizeMobile(raw));
}

export function calcTotal(unitPrice: number, quantity: number, deliveryCharge: number, delivery: boolean): number {
  const q = Math.max(1, Math.min(10000, Math.floor(quantity) || 1));
  return unitPrice * q + (delivery ? Math.max(0, deliveryCharge) : 0);
}

export const PAYMENT_LABELS: Record<string, string> = {
  bkash: "bKash",
  nagad: "Nagad",
  rocket: "Rocket",
  bank: "Bank",
  cash: "Cash",
};
