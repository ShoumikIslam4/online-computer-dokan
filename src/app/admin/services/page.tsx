import { prisma } from "@/lib/prisma";
import ServicesManager from "@/components/ServicesManager";
import DbNotice from "@/components/DbNotice";
import { DEFAULT_SERVICES, defaultServiceId } from "@/lib/default-services";

export const dynamic = "force-dynamic";

type AdminServiceRow = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  active: boolean;
};

function defaultRows(): AdminServiceRow[] {
  return DEFAULT_SERVICES.map((s, i) => ({
    id: defaultServiceId(i),
    name: s.name,
    category: s.category,
    price: s.price,
    unit: s.unit,
    active: true,
  }));
}

export default async function AdminServicesPage() {
  let dbReady = true;
  let services: AdminServiceRow[] = [];
  try {
    const rows = await prisma.service.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    services = rows.map((s) => ({
      id: s.id, name: s.name, category: s.category, price: s.price, unit: s.unit, active: s.active,
    }));
    if (services.length === 0) services = defaultRows();
  } catch {
    dbReady = false;
    services = defaultRows();
  }
  return (
    <div>
      <h1 className="text-[26px] font-bold tracking-tight text-ink">Services ও দাম</h1>
      <p className="mb-5 mt-1 text-muted">
        দাম বদলে Save চাপুন। বন্ধ করলে customer আর দেখবে না।
      </p>
      {!dbReady && <DbNotice />}
      <ServicesManager initial={services} readOnly={!dbReady} />
    </div>
  );
}
