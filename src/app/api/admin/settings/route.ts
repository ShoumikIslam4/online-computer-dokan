import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { dbUnavailable, isDbError } from "@/lib/api-errors";
import { isValidMobile, normalizeMobile } from "@/lib/validate";

function clean(v: unknown, max = 200): string | null {
  const s = String(v ?? "").trim().slice(0, max);
  return s ? s : null;
}
function cleanMobile(v: unknown): string | null {
  const s = clean(v, 20);
  return s ? normalizeMobile(s) : null;
}

export async function PUT(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const deliveryCharge = parseInt(String(body.deliveryCharge), 10);

  for (const [key, label] of [
    ["phone", "Call নম্বর"], ["whatsapp", "WhatsApp নম্বর"],
    ["bkashNumber", "bKash নম্বর"], ["nagadNumber", "Nagad নম্বর"], ["rocketNumber", "Rocket নম্বর"],
  ] as const) {
    const v = clean(body[key], 20);
    if (v && !isValidMobile(v))
      return NextResponse.json({ error: `${label} ঠিক করে দিন (01XXXXXXXXX)` }, { status: 400 });
  }

  const data = {
    shopName: clean(body.shopName, 80) || "Easy Store",
    phone: cleanMobile(body.phone),
    whatsapp: cleanMobile(body.whatsapp),
    address: clean(body.address, 200),
    openingHours: clean(body.openingHours, 80) || "সকাল ৯টা থেকে রাত ১০টা",
    bkashNumber: cleanMobile(body.bkashNumber),
    nagadNumber: cleanMobile(body.nagadNumber),
    rocketNumber: cleanMobile(body.rocketNumber),
    bankName: clean(body.bankName, 100),
    bankAccountName: clean(body.bankAccountName, 100),
    bankAccountNumber: clean(body.bankAccountNumber, 40),
    bankBranch: clean(body.bankBranch, 100),
    deliveryCharge:
      Number.isNaN(deliveryCharge) || deliveryCharge < 0 || deliveryCharge > 10000 ? 50 : deliveryCharge,
  };
  try {
    const setting = await prisma.setting.upsert({
      where: { id: 1 },
      update: data,
      create: { id: 1, ...data },
    });
    return NextResponse.json({ setting });
  } catch (e) {
    if (isDbError(e)) return dbUnavailable();
    throw e;
  }
}
