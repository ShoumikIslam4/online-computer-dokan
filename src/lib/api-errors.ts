import { NextResponse } from "next/server";

/** Database connect na hole customer/admin ke friendly Bangla message. */
export function dbUnavailable() {
  return NextResponse.json(
    {
      error:
        "Online order শীঘ্রই চালু হচ্ছে। একটু পরে আবার চেষ্টা করুন, অথবা দোকানে এসে কাজ করিয়ে নিন।",
      code: "DB_UNAVAILABLE",
    },
    { status: 503 },
  );
}

export function isDbError(e: unknown): boolean {
  const err = e as { code?: string; name?: string; message?: string };
  if (!err) return false;
  if (typeof err.code === "string" && err.code.startsWith("P")) return true;
  const msg = `${err.name || ""} ${err.message || ""}`.toLowerCase();
  return (
    msg.includes("prisma") ||
    msg.includes("database") ||
    msg.includes("connect") ||
    msg.includes("econnrefused") ||
    msg.includes("environment variable not found")
  );
}
