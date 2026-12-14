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
      <h1 className="text-[26px] font-bold tracking-tight text-ink">Orders</h1>
      <p className="mb-5 mt-1 text-muted">
        Order-এ চাপ দিলে details, file আর payment দেখতে পাবেন।
      </p>
      {!dbReady && <DbNotice />}
      <div className="no-scrollbar -mx-5 mb-2 flex gap-2 overflow-x-auto px-5 pb-1">
        {FILTERS.map((f) => (
          <Link
            key={f}
            href={f === "ALL" ? "/admin/orders" : `/admin/orders?status=${f}`}
            className={`chip ${active === f ? "chip-active" : ""}`}
          >
            {f === "ALL" ? "সব order" : STATUS_LABELS[f]}
          </Link>
        ))}
      </div>
      {orders.length === 0 ? (
        <div className="border-t border-line py-12 text-center">
          <p className="font-semibold text-ink">এই অবস্থায় কোনো order নেই</p>
        </div>
      ) : (
        <div>
          {orders.map((o) => (
            <Link
              key={o.id}
              href={`/admin/orders/${o.id}`}
              className="block border-t border-line py-4 transition hover:bg-surface active:bg-surface md:px-2"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-ink">
                    {o.code} · {o.customerName}
                  </span>
                  <span className="mt-0.5 block truncate text-sm text-muted">
                    {o.serviceName} × {o.quantity} · {o.mobile}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-[16px] font-bold text-ink">{taka(o.total)}</span>
                  <span
                    className={`text-[13px] font-semibold ${
                      o.paymentConfirmed ? "text-primary" : "text-muted"
                    }`}
                  >
                    {o.paymentConfirmed ? "Paid" : "Payment বাকি"}
                  </span>
                </span>
              </span>
              <span className="mt-2.5 block">
                <StatusPill status={o.status} />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
