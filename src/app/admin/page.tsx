import Link from "next/link";
import { CalendarDays, Clock3, ListOrdered, Wallet } from "lucide-react";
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
    { label: "আজকের income", value: taka(today), icon: Wallet, hint: "Payment confirm করা order" },
    { label: "এই মাসের income", value: taka(month), icon: CalendarDays, hint: "Payment confirm করা order" },
    { label: "Pending order", value: String(pending), icon: Clock3, hint: "কাজ শুরু বাকি" },
    { label: "মোট order", value: String(total), icon: ListOrdered, hint: "সব সময়ের" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-deep">আসসালামু আলাইকুম 👋</h1>
      <p className="mb-5 mt-1 text-gray-600">আজ দোকানের অবস্থা এক নজরে দেখুন।</p>
      {!dbReady && <DbNotice />}
      <div className="grid grid-cols-2 gap-3">
        {cards.map(({ label, value, icon: Icon, hint }) => (
          <div key={label} className="card !p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-goldsoft/60 text-emerald2">
              <Icon size={22} />
            </span>
            <p className="mt-3 text-sm font-bold text-gray-500">{label}</p>
            <p className="mt-0.5 text-[26px] font-extrabold leading-tight text-deep">{value}</p>
            <p className="text-xs font-semibold text-gray-400">{hint}</p>
          </div>
        ))}
      </div>

      <div className="mb-3 mt-8 flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-deep">সাম্প্রতিক order</h2>
        <Link href="/admin/orders" className="font-extrabold text-emerald2">সব order →</Link>
      </div>
      {recent.length === 0 ? (
        <div className="card py-8 text-center">
          <p className="text-4xl">🛎️</p>
          <p className="mt-2 font-extrabold text-deep">এখনো কোনো order আসেনি</p>
          <p className="mt-1 text-gray-600">Order আসলে এখানেই প্রথমে দেখতে পাবেন।</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {recent.map((o) => (
            <Link key={o.id} href={`/admin/orders/${o.id}`}
              className="card flex items-center justify-between gap-3 !p-4 transition hover:shadow-lift active:scale-[0.99]">
              <span className="min-w-0">
                <span className="block truncate font-extrabold text-deep">{o.code} · {o.customerName}</span>
                <span className="block truncate text-sm text-gray-500">{o.serviceName}</span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block text-lg font-extrabold text-emerald2">{taka(o.total)}</span>
                <StatusPill status={o.status} />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
