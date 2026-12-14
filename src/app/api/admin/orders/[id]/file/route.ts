import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { dbUnavailable, isDbError } from "@/lib/api-errors";

// Middleware admin login chara ekhane aste dey na — file public na.
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let file;
  try {
    file = await prisma.orderFile.findUnique({ where: { orderId: id } });
  } catch (e) {
    if (isDbError(e)) return dbUnavailable();
    throw e;
  }
  if (!file) return NextResponse.json({ error: "এই order-এ কোনো file নেই" }, { status: 404 });
  return new NextResponse(new Uint8Array(file.data), {
    headers: {
      "Content-Type": file.mimeType,
      "Content-Disposition": `attachment; filename="${encodeURIComponent(file.fileName.replace(/[\"\r\n]/g, "_"))}"`,
      "Content-Length": String(file.size),
      "Cache-Control": "no-store",
    },
  });
}
