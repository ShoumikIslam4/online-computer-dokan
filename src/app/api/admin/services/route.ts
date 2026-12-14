import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const UNITS = ["per_page", "per_piece", "fixed", "starting"];

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const name = String(body.name || "").trim();
  const category = String(body.category || "").trim();
  const price = parseInt(String(body.price), 10);
  const unit = UNITS.includes(body.unit) ? body.unit : "fixed";
  if (!name || !category || Number.isNaN(price) || price < 0)
    return NextResponse.json({ error: "Nam, category ar dam thik kore dao" }, { status: 400 });
  const max = await prisma.service.aggregate({ _max: { sortOrder: true } });
  const service = await prisma.service.create({
    data: { name, category, price, unit, sortOrder: (max._max.sortOrder ?? 0) + 1 },
  });
  return NextResponse.json({ service });
}
