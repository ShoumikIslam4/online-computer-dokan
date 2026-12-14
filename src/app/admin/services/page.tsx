import { prisma } from "@/lib/prisma";
import ServicesManager from "@/components/ServicesManager";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return (
    <div>
      <h1 className="mb-1 text-xl font-extrabold text-navy">Services ও দাম</h1>
      <p className="mb-4 text-sm text-gray-500">দাম বদলে Save চাপুন। বন্ধ করলে customer আর দেখবে না।</p>
      <ServicesManager
        initial={services.map((s) => ({
          id: s.id, name: s.name, category: s.category, price: s.price, unit: s.unit, active: s.active,
        }))}
      />
    </div>
  );
}
