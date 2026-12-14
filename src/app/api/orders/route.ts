import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/shop";
import { DEFAULT_SERVICES, parseDefaultServiceId } from "@/lib/default-services";
import { isValidMobile, normalizeMobile, calcTotal } from "@/lib/validate";
import { dbUnavailable, isDbError } from "@/lib/api-errors";

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8MB
const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
];

function makeCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `ORD-${s}`;
}

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const customerName = String(form.get("customerName") || "").trim();
    const mobile = normalizeMobile(String(form.get("mobile") || ""));
    const serviceId = String(form.get("serviceId") || "");
    const quantity = Math.max(1, Math.min(10000, parseInt(String(form.get("quantity") || "1"), 10) || 1));
    const deliveryType = form.get("deliveryType") === "delivery" ? "delivery" : "pickup";
    const address = String(form.get("address") || "").trim().slice(0, 300) || null;
    const note = String(form.get("note") || "").trim().slice(0, 1000) || null;
    const paymentMethod = ["bkash", "nagad", "rocket", "bank", "cash"].includes(String(form.get("paymentMethod")))
      ? String(form.get("paymentMethod"))
      : "cash";
    const trxId = String(form.get("trxId") || "").trim().slice(0, 60) || null;
    const file = form.get("file");

    if (customerName.length > 80) return NextResponse.json({ error: "নামটা ছোট করে লিখুন" }, { status: 400 });
    if (!customerName) return NextResponse.json({ error: "আপনার নাম দিন" }, { status: 400 });
    if (!isValidMobile(mobile))
      return NextResponse.json({ error: "সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)" }, { status: 400 });
    if (deliveryType === "delivery" && !address)
      return NextResponse.json({ error: "Delivery-র ঠিকানা দিন" }, { status: 400 });
    if (paymentMethod !== "cash" && !trxId)
      return NextResponse.json({ error: "Payment-এর Transaction ID দিন" }, { status: 400 });

    let service;
    try {
      service = await prisma.service.findUnique({ where: { id: serviceId } });
      if (!service) {
        // Database connect hoyeche kintu seed hoyni — default catalogue theke
        // service ta baniye niye order chaliye dao (self-heal).
        const idx = parseDefaultServiceId(serviceId);
        if (idx !== null) {
          const d = DEFAULT_SERVICES[idx];
          service =
            (await prisma.service.findFirst({ where: { name: d.name, category: d.category } })) ??
            (await prisma.service.create({
              data: { name: d.name, category: d.category, description: d.description, price: d.price, unit: d.unit, sortOrder: idx },
            }));
        }
      }
    } catch (e) {
      if (isDbError(e)) return dbUnavailable();
      throw e;
    }
    if (!service || !service.active)
      return NextResponse.json({ error: "এই service টা এখন পাওয়া যাচ্ছে না, অন্য service বেছে নিন" }, { status: 400 });

    const settings = await getSettings();
    if (paymentMethod === "bkash" && !settings.bkashNumber)
      return NextResponse.json({ error: "bKash নম্বর এখনো set করা হয়নি, Cash select করুন" }, { status: 400 });
    if (paymentMethod === "nagad" && !settings.nagadNumber)
      return NextResponse.json({ error: "Nagad নম্বর এখনো set করা হয়নি, Cash select করুন" }, { status: 400 });
    if (paymentMethod === "rocket" && !settings.rocketNumber)
      return NextResponse.json({ error: "Rocket নম্বর এখনো set করা হয়নি, Cash select করুন" }, { status: 400 });
    if (paymentMethod === "bank" && !settings.bankAccountNumber)
      return NextResponse.json({ error: "Bank account এখনো set করা হয়নি, Cash select করুন" }, { status: 400 });

    let fileData: { fileName: string; mimeType: string; size: number; data: Uint8Array<ArrayBuffer> } | null = null;
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_FILE_BYTES)
        return NextResponse.json({ error: "File 8MB-এর বেশি হবে না" }, { status: 400 });
      const extOk = /\.(pdf|jpe?g|png|webp|docx?|xlsx?|pptx?)$/i.test(file.name);
      if (!ALLOWED_TYPES.includes(file.type) && !(extOk && (!file.type || file.type === "application/octet-stream")))
        return NextResponse.json({ error: "শুধু PDF, ছবি, Word, Excel, PowerPoint file দেওয়া যাবে" }, { status: 400 });
      fileData = {
        fileName: file.name.slice(0, 200),
        mimeType: file.type || "application/octet-stream",
        size: file.size,
        data: new Uint8Array(await file.arrayBuffer()),
      };
    }

    const total = calcTotal(service.price, quantity, settings.deliveryCharge, deliveryType === "delivery");

    let order = null;
    for (let attempt = 0; attempt < 5 && !order; attempt++) {
      try {
        order = await prisma.order.create({
          data: {
            code: makeCode(),
            customerName,
            mobile,
            serviceId: service.id,
            serviceName: service.name,
            unitPrice: service.price,
            quantity,
            total,
            deliveryType,
            address,
            note,
            paymentMethod,
            trxId,
            ...(fileData ? { file: { create: fileData } } : {}),
          },
        });
      } catch (e: unknown) {
        const err = e as { code?: string };
        if (err.code !== "P2002") throw e; // code collision hole abar try
      }
    }
    if (!order) return NextResponse.json({ error: "Order হয়নি, আবার চেষ্টা করুন" }, { status: 500 });

    return NextResponse.json({ code: order.code, total: order.total });
  } catch (e) {
    console.error(e);
    if (isDbError(e)) return dbUnavailable();
    return NextResponse.json({ error: "কিছু ভুল হয়েছে, আবার চেষ্টা করুন" }, { status: 500 });
  }
}
