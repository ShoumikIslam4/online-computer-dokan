import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, Phone } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { taka } from "@/lib/format";
import OrderActions from "@/components/OrderActions";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { file: { select: { fileName: true, size: true } } },
  });
  if (!order) notFound();

  const rows: [string, string][] = [
    ["Customer", order.customerName],
    ["Mobile", order.mobile],
    ["Service", `${order.serviceName} × ${order.quantity}`],
    ["একক দাম", taka(order.unitPrice)],
    ["মোট", taka(order.total)],
    ["নেওয়ার ধরন", order.deliveryType === "delivery" ? "Delivery" : "দোকান থেকে pickup"],
    ...(order.address ? [["ঠিকানা", order.address] as [string, string]] : []),
    ["Payment", ({ cash: "Cash", bkash: "bKash", nagad: "Nagad", rocket: "Rocket", bank: "Bank" } as Record<string, string>)[order.paymentMethod] || order.paymentMethod],
    ...(order.trxId ? [["Transaction ID", order.trxId] as [string, string]] : []),
    ["Payment confirm", order.paymentConfirmed ? "হ্যাঁ ✓" : "না"],
    ...(order.note ? [["Note", order.note] as [string, string]] : []),
    ["Order সময়", order.createdAt.toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })],
  ];

  return (
    <div>
      <Link href="/admin/orders" className="mb-3 flex items-center gap-1 font-semibold text-navy">
        <ArrowLeft size={18} /> Orders
      </Link>
      <h1 className="mb-4 text-xl font-extrabold text-navy">{order.code}</h1>

      <div className="card mb-4">
        {rows.map(([k, v], i) => (
          <div key={k} className={`flex justify-between gap-4 py-2 ${i > 0 ? "border-t border-gray-100" : ""}`}>
            <span className="shrink-0 text-gray-500">{k}</span>
            <span className="break-all text-right font-semibold">{v}</span>
          </div>
        ))}
        <a href={`tel:${order.mobile}`} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 font-bold text-white">
          <Phone size={18} /> Customer-কে call করুন
        </a>
        {order.file && (
          <a href={`/api/admin/orders/${order.id}/file`}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 font-bold text-white">
            <Download size={18} /> File download ({order.file.fileName}, {(order.file.size / 1024).toFixed(0)} KB)
          </a>
        )}
      </div>

      <OrderActions orderId={order.id} initialStatus={order.status} initialPaymentConfirmed={order.paymentConfirmed} />
    </div>
  );
}
