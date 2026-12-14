import { prisma } from "./prisma";
import type { ShopSettings } from "./format";
import { DEFAULT_SERVICES, defaultServiceId, keywordsForServiceName, localizedForServiceName } from "./default-services";

export type { ShopSettings };
export { CATEGORIES, STATUS_LABELS, quantityLabel, taka, unitLabel } from "./format";

export const DEFAULT_SETTINGS: ShopSettings = {
  shopName: "Easy Store",
  phone: null,
  whatsapp: null,
  address: "Rangpur",
  openingHours: "সকাল ৯টা থেকে রাত ১০টা",
  bkashNumber: null,
  nagadNumber: null,
  rocketNumber: null,
  bankName: null,
  bankAccountName: null,
  bankAccountNumber: null,
  bankBranch: null,
  deliveryCharge: 50,
};

export type CatalogService = {
  id: string;
  name: string;
  nameBn: string;
  nameEn: string;
  descriptionEn: string | null;
  category: string;
  description: string | null;
  price: number;
  unit: string;
  active: boolean;
  sortOrder: number;
  isDefault: boolean;
  /** Search keywords (Bangla/English/Banglish), database-e thake na. */
  keywords: string;
};

export type Catalog = {
  services: CatalogService[];
  /** Database-e pouchano geche kina. Na gele order neya jabe na. */
  dbReady: boolean;
  /** Database khali/na thakay default catalogue dekhano hocche kina. */
  usingDefaults: boolean;
};

function defaultCatalog(dbReady: boolean): Catalog {
  return {
    dbReady,
    usingDefaults: true,
    services: DEFAULT_SERVICES.map((s, i) => ({
      id: defaultServiceId(i),
      name: s.name,
      nameBn: s.nameBn,
      nameEn: s.nameEn,
      descriptionEn: s.descriptionEn,
      category: s.category,
      description: s.description ?? null,
      price: s.price,
      unit: s.unit,
      active: true,
      sortOrder: i,
      isDefault: true,
      keywords: s.keywords,
    })),
  };
}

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

/**
 * Service catalogue. Database connect na holeo ba seed na holeo
 * dokan khali dekhabe na, default 25 service dam shoho dekhabe.
 * Database-e service thakle admin-er dam/active-i asol.
 */
export async function getCatalog(): Promise<Catalog> {
  try {
    const rows = await prisma.service.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0) return defaultCatalog(true);
    return {
      dbReady: true,
      usingDefaults: false,
      services: rows.map((s) => ({
        ...s,
        ...localizedForServiceName(s.name),
        isDefault: false,
        keywords: keywordsForServiceName(s.name),
      })),
    };
  } catch {
    return defaultCatalog(false);
  }
}

export async function getActiveServices(): Promise<CatalogService[]> {
  return (await getCatalog()).services;
}
