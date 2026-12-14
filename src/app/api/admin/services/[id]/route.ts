import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const UNITS = ["per_page", "per_piece", "fixed", "starting"];

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const data: Record<string, unknown> = {};
  if (body.name !== undefined) data.name = String(body.name).trim();
  if (body.category !== undefined) data.category = String(body.category).trim();
  if (body.price !== undefined) {
    const price = parseInt(String(body.price), 10);
    if (Number.isNaN(price) || price < 0)
      return NextResponse.json({ error: "Dam vul" }, { status: 400 });
    data.price = price;
  }
  if (body.unit !== undefined && UNITS.includes(body.unit)) data.unit = body.unit;
  if (body.active !== undefined) data.active = Boolean(body.active);
  const service = await prisma.service.update({ where: { id }, data });
  return NextResponse.json({ service });
}
