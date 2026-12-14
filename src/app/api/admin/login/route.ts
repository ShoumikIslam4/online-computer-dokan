import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createAdminSession } from "@/lib/auth";

function samePassword(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) {
    timingSafeEqual(bb, bb); // timing miliye rakha
    return false;
  }
  return timingSafeEqual(ba, bb);
}

export async function POST(req: NextRequest) {
  const { password } = await req.json().catch(() => ({ password: "" }));
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected)
    return NextResponse.json(
      { error: "Admin password এখনো set করা হয়নি। Vercel-এ ADMIN_PASSWORD set করে redeploy দিন।" },
      { status: 503 },
    );
  if (!process.env.SESSION_SECRET)
    return NextResponse.json({ error: "SESSION_SECRET set করা নেই" }, { status: 503 });
  if (typeof password !== "string" || !samePassword(password, expected))
    return NextResponse.json({ error: "Password ভুল হয়েছে, আবার চেষ্টা করুন" }, { status: 401 });
  await createAdminSession();
  return NextResponse.json({ ok: true });
}
