import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { dbUnavailable, isDbError } from "@/lib/api-errors";
import { CATEGORIES } from "@/lib/format";

const UNITS = ["per_page", "per_piece", "fixed", "starting"];

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const name = String(body.name || "").trim().slice(0, 100);
  const category = String(body.category || "").trim();
  const price = parseInt(String(body.price), 10);
  const unit = UNITS.includes(body.unit) ? body.unit : "fixed";
  if (!name || !CATEGORIES.includes(category) || Number.isNaN(price) || price < 0 || price > 1000000)
    return NextResponse.json({ error: "নাম, category আর দাম ঠিক করে দিন" }, { status: 400 });
  try {
    const max = await prisma.service.aggregate({ _max: { sortOrder: true } });
    const service = await prisma.service.create({
      data: { name, category, price, unit, sortOrder: (max._max.sortOrder ?? 0) + 1 },
    });
    return NextResponse.json({ service });
  } catch (e) {
    if (isDbError(e)) return dbUnavailable();
    throw e;
  }
}
