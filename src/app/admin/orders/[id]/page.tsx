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
        <Link
          href="/admin/orders"
          className="mb-4 flex items-center gap-1 font-semibold text-primary"
        >
          <ArrowLeft size={18} /> Orders
        </Link>
        <DbNotice />
      </div>
    );
  }
  if (!order) {
    return (
      <div className="py-12 text-center">
        <p className="text-lg font-semibold text-ink">এই order টা পাওয়া যায়নি</p>
        <Link href="/admin/orders" className="btn-primary mt-6 px-7">
          Orders-এ ফিরুন
        </Link>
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
    ["Payment confirm", order.paymentConfirmed ? "হ্যাঁ" : "না, বাকি"],
    ...(order.note ? [["Customer-এর note", order.note] as [string, string]] : []),
    ["Order সময়", order.createdAt.toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })],
  ];

  return (
    <div>
      <Link href="/admin/orders" className="mb-4 flex items-center gap-1 font-semibold text-primary">
        <ArrowLeft size={18} /> Orders
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-[26px] font-bold tracking-wide text-ink">{order.code}</h1>
        <StatusPill status={order.status} />
      </div>

      <div className="mb-4 rounded-2xl border border-line bg-white p-5 md:p-6">
        {rows.map(([k, v], i) => (
          <div
            key={k}
            className={`flex justify-between gap-4 py-3 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <span className="shrink-0 text-muted">{k}</span>
            <span className="break-all text-right font-semibold text-ink">{v}</span>
          </div>
        ))}
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a href={`tel:${order.mobile}`} className="btn-dark min-h-[52px] flex-1">
            <Phone size={18} /> Customer-কে call করুন
          </a>
          {order.file && (
            <a href={`/api/admin/orders/${order.id}/file`} className="btn-primary min-h-[52px] flex-1">
              <Download size={18} /> File ({order.file.fileName},{" "}
              {(order.file.size / 1024).toFixed(0)} KB)
            </a>
          )}
        </div>
      </div>

      <OrderActions
        orderId={order.id}
        initialStatus={order.status}
        initialPaymentConfirmed={order.paymentConfirmed}
      />
    </div>
  );
}
