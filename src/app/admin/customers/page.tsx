import { Phone } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { taka } from "@/lib/format";
import DbNotice from "@/components/DbNotice";

export const dynamic = "force-dynamic";

type Customer = { mobile: string; name: string; orderCount: number; paidTotal: number; lastAt: Date };

export default async function AdminCustomersPage() {
  let dbReady = true;
  let customers: Customer[] = [];
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        mobile: true, customerName: true, total: true,
        paymentConfirmed: true, status: true, createdAt: true,
      },
      take: 2000,
    });
    const map = new Map<string, Customer>();
    for (const o of orders) {
      const c = map.get(o.mobile) ?? {
        mobile: o.mobile, name: o.customerName, orderCount: 0, paidTotal: 0, lastAt: o.createdAt,
      };
      c.orderCount += 1;
      if (o.paymentConfirmed && o.status !== "CANCELLED") c.paidTotal += o.total;
      map.set(o.mobile, c);
    }
    customers = [...map.values()].sort((a, b) => b.lastAt.getTime() - a.lastAt.getTime());
  } catch {
    dbReady = false;
  }

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-deep">Customers</h1>
      <p className="mb-4 mt-1 text-gray-600">যারা order করেছেন, তাদের তালিকা।</p>
      {!dbReady && <DbNotice />}
      {customers.length === 0 ? (
        <div className="card py-8 text-center">
          <p className="text-4xl">🤝</p>
          <p className="mt-2 font-extrabold text-deep">এখনো কোনো customer নেই</p>
          <p className="mt-1 text-gray-600">Order আসলে এখানে দেখা যাবে।</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {customers.map((c) => (
            <div key={c.mobile} className="card flex items-center justify-between gap-3 !p-4">
              <span className="min-w-0">
                <span className="block truncate font-extrabold text-deep">{c.name}</span>
                <a href={`tel:${c.mobile}`} className="mt-0.5 flex items-center gap-1.5 font-semibold text-emerald2">
                  <Phone size={15} /> {c.mobile}
                </a>
              </span>
              <span className="shrink-0 text-right">
                <span className="block text-lg font-extrabold text-emerald2">{taka(c.paidTotal)}</span>
                <span className="block text-xs font-bold text-gray-500">{c.orderCount}টি order • paid মোট</span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
