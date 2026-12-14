import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizeMobile } from "@/lib/validate";

export async function GET(req: NextRequest) {
  const code = (req.nextUrl.searchParams.get("code") || "").trim().toUpperCase();
  const mobile = normalizeMobile(req.nextUrl.searchParams.get("mobile") || "");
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
    return NextResponse.json({ error: "Tracking এখনো চালু হয়নি। Order code টা রেখে দিন, শীঘ্রই এখানে status দেখতে পারবেন।" }, { status: 503 });
  }
  if (!order)
    return NextResponse.json({ error: "এই code আর নম্বরে কোনো order পাওয়া যায়নি" }, { status: 404 });
  return NextResponse.json({ order });
}
