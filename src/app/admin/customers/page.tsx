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
      <h1 className="text-[26px] font-bold tracking-tight text-ink">Customers</h1>
      <p className="mb-5 mt-1 text-muted">যারা order করেছেন, তাদের তালিকা।</p>
      {!dbReady && <DbNotice />}
      {customers.length === 0 ? (
        <div className="border-t border-line py-12 text-center">
          <p className="font-semibold text-ink">এখনো কোনো customer নেই</p>
          <p className="mt-1 text-muted">Order আসলে এখানে দেখা যাবে।</p>
        </div>
      ) : (
        <div>
          {customers.map((c) => (
            <div
              key={c.mobile}
              className="flex items-center justify-between gap-3 border-t border-line py-4 md:px-2"
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold text-ink">{c.name}</span>
                <a
                  href={`tel:${c.mobile}`}
                  className="mt-0.5 flex items-center gap-1.5 font-medium text-primary"
                >
                  <Phone size={15} /> {c.mobile}
                </a>
              </span>
              <span className="shrink-0 text-right">
                <span className="block text-[16px] font-bold text-ink">{taka(c.paidTotal)}</span>
                <span className="block text-[13px] text-muted">
                  {c.orderCount}টি order · paid মোট
                </span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
