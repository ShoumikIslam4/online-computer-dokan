import OrderForm from "@/components/OrderForm";
import { getActiveServices, getSettings } from "@/lib/shop";

export const dynamic = "force-dynamic";

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [{ service }, services, settings] = await Promise.all([
    searchParams,
    getActiveServices(),
    getSettings(),
  ]);
  return (
    <OrderForm
      services={services.map((s) => ({ id: s.id, name: s.name, category: s.category, price: s.price, unit: s.unit }))}
      settings={settings}
      initialServiceId={service}
    />
  );
}
