import Link from "next/link";
import { ArrowLeft, Download, Phone } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { taka } from "@/lib/format";
import { PAYMENT_LABELS } from "@/lib/validate";
import OrderActions from "@/components/OrderActions";
import StatusPill from "@/components/StatusPill";
import DbNotice from "@/components/DbNotice";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let order = null;
  let dbReady = true;
  try {
    order = await prisma.order.findUnique({
      where: { id },
      include: { file: { select: { fileName: true, size: true } } },
    });
  } catch {
    dbReady = false;
  }

  if (!dbReady) {
    return (
      <div>
        <Link href="/admin/orders" className="mb-3 flex items-center gap-1 font-extrabold text-emerald2">
          <ArrowLeft size={18} /> Orders
        </Link>
        <DbNotice />
      </div>
    );
  }
  if (!order) {
    return (
      <div className="card py-8 text-center">
        <p className="text-4xl">🔍</p>
        <p className="mt-2 font-extrabold text-deep">এই order টা পাওয়া যায়নি</p>
        <Link href="/admin/orders" className="btn-primary mt-5 block text-center">Orders-এ ফিরুন</Link>
      </div>
    );
  }

  const rows: [string, string][] = [
    ["Customer", order.customerName],
    ["Mobile", order.mobile],
    ["Service", `${order.serviceName} × ${order.quantity}`],
    ["একক দাম", taka(order.unitPrice)],
    ["মোট", taka(order.total)],
    ["নেওয়ার ধরন", order.deliveryType === "delivery" ? "Delivery" : "দোকান থেকে pickup"],
    ...(order.address ? [["ঠিকানা", order.address] as [string, string]] : []),
    ["Payment", PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod],
    ...(order.trxId ? [["Transaction ID", order.trxId] as [string, string]] : []),
    ["Payment confirm", order.paymentConfirmed ? "হ্যাঁ ✓" : "না, বাকি"],
    ...(order.note ? [["Customer-এর note", order.note] as [string, string]] : []),
    ["Order সময়", order.createdAt.toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })],
  ];

  return (
    <div>
      <Link href="/admin/orders" className="mb-3 flex items-center gap-1 font-extrabold text-emerald2">
        <ArrowLeft size={18} /> Orders
      </Link>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold tracking-wide text-deep">{order.code}</h1>
        <StatusPill status={order.status} />
      </div>

      <div className="card mb-4 !p-5">
        {rows.map(([k, v], i) => (
          <div key={k} className={`flex justify-between gap-4 py-2.5 ${i > 0 ? "border-t border-sand" : ""}`}>
            <span className="shrink-0 font-semibold text-gray-500">{k}</span>
            <span className="break-all text-right font-bold text-deep">{v}</span>
          </div>
        ))}
        <a href={`tel:${order.mobile}`}
          className="mt-4 flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-deep px-4 py-3.5 font-extrabold text-cream active:scale-[0.99]">
          <Phone size={19} /> Customer-কে call করুন
        </a>
        {order.file && (
          <a href={`/api/admin/orders/${order.id}/file`}
            className="btn-gold mt-2.5 flex min-h-[54px] items-center justify-center gap-2 text-center">
            <Download size={19} /> File download ({order.file.fileName}, {(order.file.size / 1024).toFixed(0)} KB)
          </a>
        )}
      </div>

      <OrderActions orderId={order.id} initialStatus={order.status} initialPaymentConfirmed={order.paymentConfirmed} />
    </div>
  );
}
