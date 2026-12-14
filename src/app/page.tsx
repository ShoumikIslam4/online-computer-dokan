import HomeClient from "@/components/HomeClient";
import { getCatalog, getSettings } from "@/lib/shop";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, catalog] = await Promise.all([getSettings(), getCatalog()]);
  return <HomeClient services={catalog.services} settings={settings} />;
}
