import { prisma } from "@/lib/prisma";
import { taka } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const grouped = await prisma.order.groupBy({
    by: ["mobile"],
    _count: { _all: true },
    _sum: { total: true },
    _max: { createdAt: true },
    orderBy: { _max: { createdAt: "desc" } },
  });

  // Prottek mobile er sobcheye recent nam
  const customers = await Promise.all(
    grouped.map(async (g) => {
      const latest = await prisma.order.findFirst({
        where: { mobile: g.mobile },
        orderBy: { createdAt: "desc" },
        select: { customerName: true },
      });
      return {
        mobile: g.mobile,
        name: latest?.customerName || "",
        orderCount: g._count._all,
        totalSpent: g._sum.total ?? 0,
      };
    })
  );

  return (
    <div>
      <h1 className="mb-4 text-xl font-extrabold text-navy">Customers</h1>
      {customers.length === 0 ? (
        <div className="card text-center text-gray-500">এখনো কোনো customer নেই। Order আসলে এখানে দেখা যাবে।</div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {customers.map((c, i) => (
            <div key={c.mobile} className={`flex items-center justify-between px-4 py-3.5 ${i > 0 ? "border-t border-gray-100" : ""}`}>
              <span>
                <span className="block font-bold">{c.name}</span>
                <a href={`tel:${c.mobile}`} className="block text-sm text-gray-500">{c.mobile}</a>
              </span>
              <span className="text-right">
                <span className="block font-bold text-brand">{taka(c.totalSpent)}</span>
                <span className="block text-xs text-gray-500">{c.orderCount} order</span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
