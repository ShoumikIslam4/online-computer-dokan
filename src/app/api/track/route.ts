import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const code = (req.nextUrl.searchParams.get("code") || "").trim().toUpperCase();
  const mobile = (req.nextUrl.searchParams.get("mobile") || "").replace(/[\s-]/g, "");
  if (!code || !mobile)
    return NextResponse.json({ error: "Order code আর মোবাইল নম্বর দিন" }, { status: 400 });

  let order;
  try {
    order = await prisma.order.findFirst({
    where: { code, mobile },
    select: {
      code: true,
      serviceName: true,
      quantity: true,
      total: true,
      status: true,
      paymentMethod: true,
      paymentConfirmed: true,
      deliveryType: true,
      createdAt: true,
    },
    });
  } catch {
    return NextResponse.json({ error: "Server-e somossa, pore abar chesta korun" }, { status: 500 });
  }
  if (!order)
    return NextResponse.json({ error: "এই code আর নম্বরে কোনো order পাওয়া যায়নি" }, { status: 404 });
  return NextResponse.json({ order });
}
