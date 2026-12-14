import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const STATUSES = ["PENDING", "PROCESSING", "READY", "DELIVERED", "CANCELLED"];

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const data: { status?: string; paymentConfirmed?: boolean } = {};
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status))
      return NextResponse.json({ error: "Vul status" }, { status: 400 });
    data.status = body.status;
  }
  if (body.paymentConfirmed !== undefined) data.paymentConfirmed = Boolean(body.paymentConfirmed);
  if (Object.keys(data).length === 0)
    return NextResponse.json({ error: "Kichu change nei" }, { status: 400 });

  const order = await prisma.order.update({ where: { id }, data });
  return NextResponse.json({ ok: true, status: order.status, paymentConfirmed: order.paymentConfirmed });
}
