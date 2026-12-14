import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { STATUS_LABELS, taka } from "@/lib/format";
import StatusPill from "@/components/StatusPill";
import DbNotice from "@/components/DbNotice";

export const dynamic = "force-dynamic";

const FILTERS = ["ALL", "PENDING", "PROCESSING", "READY", "DELIVERED", "CANCELLED"];

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const active = FILTERS.includes(status || "") ? status! : "ALL";
  let dbReady = true;
  let orders: Awaited<ReturnType<typeof prisma.order.findMany>> = [];
  try {
    orders = await prisma.order.findMany({
      where: active === "ALL" ? {} : { status: active },
      orderBy: { createdAt: "desc" },
      take: 200,
    });
  } catch {
    dbReady = false;
  }

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-deep">Orders</h1>
      <p className="mb-4 mt-1 text-gray-600">Order-এ চাপ দিলে details, file আর payment দেখতে পাবেন।</p>
      {!dbReady && <DbNotice />}
      <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {FILTERS.map((f) => (
          <Link key={f} href={f === "ALL" ? "/admin/orders" : `/admin/orders?status=${f}`}
            className={`chip ${active === f ? "chip-active" : ""}`}>
            {f === "ALL" ? "সব order" : STATUS_LABELS[f]}
          </Link>
        ))}
      </div>
      {orders.length === 0 ? (
        <div className="card py-8 text-center">
          <p className="text-4xl">🛎️</p>
          <p className="mt-2 font-extrabold text-deep">এই অবস্থায় কোনো order নেই</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {orders.map((o) => (
            <Link key={o.id} href={`/admin/orders/${o.id}`}
              className="card block !p-4 transition hover:shadow-lift active:scale-[0.99]">
              <span className="flex items-start justify-between gap-3">
                <span className="min-w-0">
                  <span className="block truncate font-extrabold text-deep">{o.code} · {o.customerName}</span>
                  <span className="mt-0.5 block truncate text-sm text-gray-500">
                    {o.serviceName} × {o.quantity} · {o.mobile}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-lg font-extrabold text-emerald2">{taka(o.total)}</span>
                  <span className={`text-xs font-extrabold ${o.paymentConfirmed ? "text-emerald2" : "text-amber-600"}`}>
                    {o.paymentConfirmed ? "Paid ✓" : "Payment বাকি"}
                  </span>
                </span>
              </span>
              <span className="mt-2.5 block"><StatusPill status={o.status} /></span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
