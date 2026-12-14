import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { STATUS_LABELS, taka } from "@/lib/format";

export const dynamic = "force-dynamic";

const FILTERS = ["ALL", "PENDING", "PROCESSING", "READY", "DELIVERED", "CANCELLED"];

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const active = FILTERS.includes(status || "") ? status! : "ALL";
  const orders = await prisma.order.findMany({
    where: active === "ALL" ? {} : { status: active },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div>
      <h1 className="mb-3 text-xl font-extrabold text-navy">Orders</h1>
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <Link key={f} href={f === "ALL" ? "/admin/orders" : `/admin/orders?status=${f}`}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-bold ${active === f ? "bg-brand text-white" : "bg-white text-gray-600 shadow-sm"}`}>
            {f === "ALL" ? "সব" : STATUS_LABELS[f]}
          </Link>
        ))}
      </div>
      {orders.length === 0 ? (
        <div className="card text-center text-gray-500">এই অবস্থায় কোনো order নেই।</div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {orders.map((o, i) => (
            <Link key={o.id} href={`/admin/orders/${o.id}`}
              className={`block px-4 py-3.5 active:bg-gray-50 ${i > 0 ? "border-t border-gray-100" : ""}`}>
              <span className="flex items-center justify-between">
                <span className="font-bold">{o.code} · {o.customerName}</span>
                <span className="font-bold text-brand">{taka(o.total)}</span>
              </span>
              <span className="mt-0.5 flex items-center justify-between text-sm text-gray-500">
                <span>{o.serviceName} × {o.quantity} · {o.mobile}</span>
                <span>{STATUS_LABELS[o.status]}{o.paymentConfirmed ? " · Paid ✓" : ""}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
