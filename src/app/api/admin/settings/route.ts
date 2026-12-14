import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function clean(v: unknown): string | null {
  const s = String(v ?? "").trim();
  return s ? s : null;
}

export async function PUT(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const deliveryCharge = parseInt(String(body.deliveryCharge), 10);
  const data = {
    shopName: clean(body.shopName) || "Easy Store",
    phone: clean(body.phone),
    whatsapp: clean(body.whatsapp),
    address: clean(body.address),
    openingHours: clean(body.openingHours) || "সকাল ৯টা – রাত ১০টা",
    bkashNumber: clean(body.bkashNumber),
    nagadNumber: clean(body.nagadNumber),
    rocketNumber: clean(body.rocketNumber),
    bankName: clean(body.bankName),
    bankAccountName: clean(body.bankAccountName),
    bankAccountNumber: clean(body.bankAccountNumber),
    bankBranch: clean(body.bankBranch),
    deliveryCharge: Number.isNaN(deliveryCharge) || deliveryCharge < 0 ? 50 : deliveryCharge,
  };
  const setting = await prisma.setting.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...data },
  });
  return NextResponse.json({ setting });
}
