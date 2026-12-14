import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { taka } from "@/lib/format";
import StatusPill from "@/components/StatusPill";
import DbNotice from "@/components/DbNotice";

export const dynamic = "force-dynamic";

// Dhaka (UTC+6) onujayi ajker ar ei masher shuru
function dhakaBoundaries() {
  const offset = 6 * 60 * 60 * 1000;
  const nowDhaka = new Date(Date.now() + offset);
  const y = nowDhaka.getUTCFullYear();
  const m = nowDhaka.getUTCMonth();
  const d = nowDhaka.getUTCDate();
  return {
    startToday: new Date(Date.UTC(y, m, d) - offset),
    startMonth: new Date(Date.UTC(y, m, 1) - offset),
  };
}

export default async function AdminDashboard() {
  const { startToday, startMonth } = dhakaBoundaries();
  const incomeWhere = { paymentConfirmed: true, status: { not: "CANCELLED" } };

  let dbReady = true;
  let today = 0, month = 0, pending = 0, total = 0;
  let recent: Awaited<ReturnType<typeof prisma.order.findMany>> = [];
  try {
    const [todayIncome, monthIncome, pendingCount, totalOrders, recentRows] = await Promise.all([
      prisma.order.aggregate({ _sum: { total: true }, where: { ...incomeWhere, createdAt: { gte: startToday } } }),
      prisma.order.aggregate({ _sum: { total: true }, where: { ...incomeWhere, createdAt: { gte: startMonth } } }),
      prisma.order.count({ where: { status: "PENDING" } }),
      prisma.order.count(),
      prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    ]);
    today = todayIncome._sum.total ?? 0;
    month = monthIncome._sum.total ?? 0;
    pending = pendingCount;
    total = totalOrders;
    recent = recentRows;
  } catch {
    dbReady = false;
  }

  const cards = [
    { label: "আজকের income", value: taka(today), hint: "Payment confirm করা order" },
    { label: "এই মাসের income", value: taka(month), hint: "Payment confirm করা order" },
    { label: "Pending order", value: String(pending), hint: "কাজ শুরু বাকি" },
    { label: "মোট order", value: String(total), hint: "সব সময়ের" },
  ];

  return (
    <div>
      <h1 className="text-[26px] font-bold tracking-tight text-ink">আসসালামু আলাইকুম</h1>
      <p className="mb-6 mt-1 text-muted">আজ দোকানের অবস্থা এক নজরে দেখুন।</p>
      {!dbReady && <DbNotice />}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {cards.map(({ label, value, hint }) => (
          <div key={label} className="rounded-3xl border border-line bg-white p-5">
            <p className="text-sm font-medium text-muted">{label}</p>
            <p className="mt-1 text-[26px] font-bold leading-tight tracking-tight text-ink">
              {value}
            </p>
            <p className="mt-0.5 text-[13px] text-faint">{hint}</p>
          </div>
        ))}
      </div>

      <div className="mb-2 mt-10 flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-ink">সাম্প্রতিক order</h2>
        <Link
          href="/admin/orders"
          className="flex items-center gap-1 font-semibold text-primary transition hover:text-primary-dark"
        >
          সব order <ArrowRight size={16} />
        </Link>
      </div>
      {recent.length === 0 ? (
        <div className="border-t border-line py-12 text-center">
          <p className="font-semibold text-ink">এখনো কোনো order আসেনি</p>
          <p className="mt-1 text-muted">Order আসলে এখানেই প্রথমে দেখতে পাবেন।</p>
        </div>
      ) : (
        <div>
          {recent.map((o) => (
            <Link
              key={o.id}
              href={`/admin/orders/${o.id}`}
              className="flex items-center justify-between gap-3 border-t border-line py-4 transition hover:bg-surface active:bg-surface md:px-2"
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold text-ink">
                  {o.code} · {o.customerName}
                </span>
                <span className="block truncate text-sm text-muted">{o.serviceName}</span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <span className="text-[16px] font-bold text-ink">{taka(o.total)}</span>
                <StatusPill status={o.status} />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
