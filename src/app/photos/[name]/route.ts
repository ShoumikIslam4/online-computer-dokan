import { PHOTOS } from "@/lib/photos-data";

// Real shop photos, embedded as base64 (GitHub snapshot push is UTF-8 only).
// Originals + credits: public/images/CREDITS.md
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const key = name.replace(/\.jpg$/, "");
  const b64 = PHOTOS[key];
  if (!b64) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(b64, "base64"), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
