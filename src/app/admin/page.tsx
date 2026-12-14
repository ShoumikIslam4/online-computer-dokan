import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { STATUS_LABELS, taka } from "@/lib/format";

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

  const [todayIncome, monthIncome, pendingCount, totalOrders, recent] = await Promise.all([
    prisma.order.aggregate({ _sum: { total: true }, where: { ...incomeWhere, createdAt: { gte: startToday } } }),
    prisma.order.aggregate({ _sum: { total: true }, where: { ...incomeWhere, createdAt: { gte: startMonth } } }),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.order.count(),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
  ]);

  const cards = [
    { label: "আজকের income", value: taka(todayIncome._sum.total ?? 0) },
    { label: "এই মাসের income", value: taka(monthIncome._sum.total ?? 0) },
    { label: "Pending order", value: String(pendingCount) },
    { label: "মোট order", value: String(totalOrders) },
  ];

  return (
    <div>
      <h1 className="mb-4 text-xl font-extrabold text-navy">Dashboard</h1>
      <div className="grid grid-cols-2 gap-3">
        {cards.map((c) => (
          <div key={c.label} className="card">
            <p className="text-sm text-gray-500">{c.label}</p>
            <p className="mt-1 text-2xl font-extrabold text-navy">{c.value}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-gray-500">Income শুধু payment confirm করা order থেকে হিসাব হয়।</p>

      <h2 className="mb-2 mt-6 text-lg font-bold text-navy">সাম্প্রতিক order</h2>
      {recent.length === 0 ? (
        <div className="card text-center text-gray-500">এখনো কোনো order আসেনি।</div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {recent.map((o, i) => (
            <Link key={o.id} href={`/admin/orders/${o.id}`}
              className={`flex items-center justify-between px-4 py-3.5 active:bg-gray-50 ${i > 0 ? "border-t border-gray-100" : ""}`}>
              <span>
                <span className="block font-bold">{o.code} · {o.customerName}</span>
                <span className="block text-sm text-gray-500">{o.serviceName}</span>
              </span>
              <span className="text-right">
                <span className="block font-bold text-brand">{taka(o.total)}</span>
                <span className="block text-xs text-gray-500">{STATUS_LABELS[o.status]}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
