import OrderForm from "@/components/OrderForm";
import { getCatalog, getSettings } from "@/lib/shop";

export const dynamic = "force-dynamic";

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [{ service }, catalog, settings] = await Promise.all([
    searchParams,
    getCatalog(),
    getSettings(),
  ]);
  return (
    <OrderForm
      services={catalog.services.map((s) => ({
        id: s.id, name: s.name, category: s.category, description: s.description,
        price: s.price, unit: s.unit,
      }))}
      settings={settings}
      initialServiceId={service}
      dbReady={catalog.dbReady}
    />
  );
}
