import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Middleware admin login chara ekhane aste dey na — file public na.
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const file = await prisma.orderFile.findUnique({ where: { orderId: id } });
  if (!file) return NextResponse.json({ error: "File nei" }, { status: 404 });
  return new NextResponse(new Uint8Array(file.data), {
    headers: {
      "Content-Type": file.mimeType,
      "Content-Disposition": `attachment; filename="${encodeURIComponent(file.fileName)}"`,
      "Content-Length": String(file.size),
      "Cache-Control": "no-store",
    },
  });
}
