import { prisma } from "./prisma";
import type { ShopSettings } from "./format";

export type { ShopSettings };
export { CATEGORIES, STATUS_LABELS, quantityLabel, taka, unitLabel } from "./format";

export const DEFAULT_SETTINGS: ShopSettings = {
  shopName: "Easy Store",
  phone: null,
  whatsapp: null,
  address: "Rangpur",
  openingHours: "সকাল ৯টা – রাত ১০টা",
  bkashNumber: null,
  nagadNumber: null,
  rocketNumber: null,
  bankName: null,
  bankAccountName: null,
  bankAccountNumber: null,
  bankBranch: null,
  deliveryCharge: 50,
};

export async function getSettings(): Promise<ShopSettings> {
  try {
    const s = await prisma.setting.findUnique({ where: { id: 1 } });
    if (!s) return DEFAULT_SETTINGS;
    return {
      shopName: s.shopName,
      phone: s.phone,
      whatsapp: s.whatsapp,
      address: s.address,
      openingHours: s.openingHours,
      bkashNumber: s.bkashNumber,
      nagadNumber: s.nagadNumber,
      rocketNumber: s.rocketNumber,
      bankName: s.bankName,
      bankAccountName: s.bankAccountName,
      bankAccountNumber: s.bankAccountNumber,
      bankBranch: s.bankBranch,
      deliveryCharge: s.deliveryCharge,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getActiveServices() {
  try {
    return await prisma.service.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
}
