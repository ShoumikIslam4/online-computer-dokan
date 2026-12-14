import { prisma } from "@/lib/prisma";
import ServicesManager from "@/components/ServicesManager";
import DbNotice from "@/components/DbNotice";
import { DEFAULT_SERVICES, defaultServiceId } from "@/lib/default-services";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  let dbReady = true;
  let services: { id: string; name: string; category: string; price: number; unit: string; active: boolean }[] = [];
  try {
    const rows = await prisma.service.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    services = rows.map((s) => ({
      id: s.id, name: s.name, category: s.category, price: s.price, unit: s.unit, active: s.active,
    }));
    if (services.length === 0) {
      services = DEFAULT_SERVICES.map((s, i) => ({ id: defaultServiceId(i), ...s, active: true }));
    }
  } catch {
    dbReady = false;
    services = DEFAULT_SERVICES.map((s, i) => ({ id: defaultServiceId(i), ...s, active: true }));
  }
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-deep">Services ও দাম</h1>
      <p className="mb-4 mt-1 text-gray-600">দাম বদলে Save চাপুন। বন্ধ করলে customer আর দেখবে না।</p>
      {!dbReady && <DbNotice />}
      <ServicesManager initial={services} readOnly={!dbReady} />
    </div>
  );
}
