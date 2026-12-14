import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { dbUnavailable, isDbError } from "@/lib/api-errors";
import { CATEGORIES } from "@/lib/format";

const UNITS = ["per_page", "per_piece", "fixed", "starting"];

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const data: Record<string, unknown> = {};
  if (body.name !== undefined) {
    const name = String(body.name).trim().slice(0, 100);
    if (!name) return NextResponse.json({ error: "নাম খালি রাখা যাবে না" }, { status: 400 });
    data.name = name;
  }
  if (body.category !== undefined) {
    const category = String(body.category).trim();
    if (!CATEGORIES.includes(category))
      return NextResponse.json({ error: "ভুল category" }, { status: 400 });
    data.category = category;
  }
  if (body.price !== undefined) {
    const price = parseInt(String(body.price), 10);
    if (Number.isNaN(price) || price < 0 || price > 1000000)
      return NextResponse.json({ error: "দাম ঠিক করে দিন" }, { status: 400 });
    data.price = price;
  }
  if (body.unit !== undefined && UNITS.includes(body.unit)) data.unit = body.unit;
  if (body.active !== undefined) data.active = Boolean(body.active);
  if (Object.keys(data).length === 0)
    return NextResponse.json({ error: "কিছু change নেই" }, { status: 400 });
  try {
    const service = await prisma.service.update({ where: { id }, data });
    return NextResponse.json({ service });
  } catch (e) {
    const err = e as { code?: string };
    if (err.code === "P2025")
      return NextResponse.json({ error: "Service পাওয়া যায়নি" }, { status: 404 });
    if (isDbError(e)) return dbUnavailable();
    throw e;
  }
}
