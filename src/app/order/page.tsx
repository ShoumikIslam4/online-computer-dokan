import OrderForm from "@/components/OrderForm";
import { getCatalog, getSettings } from "@/lib/shop";

export const dynamic = "force-dynamic";

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; qty?: string }>;
}) {
  const [{ service, qty }, catalog, settings] = await Promise.all([
    searchParams,
    getCatalog(),
    getSettings(),
  ]);
  return (
    <OrderForm
      services={catalog.services.map((s) => ({
        id: s.id, name: s.name, nameBn: s.nameBn, nameEn: s.nameEn,
        category: s.category, description: s.description, descriptionEn: s.descriptionEn,
        price: s.price, unit: s.unit,
      }))}
      settings={settings}
      initialServiceId={service}
      initialQuantity={qty ? parseInt(qty, 10) : undefined}
      dbReady={catalog.dbReady}
    />
  );
}
