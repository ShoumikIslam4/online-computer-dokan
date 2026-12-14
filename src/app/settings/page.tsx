import type { Metadata } from "next";
import SettingsClient from "@/components/SettingsClient";
import { getCatalog } from "@/lib/shop";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Settings — Easy Store, Rangpur",
  description: "ভাষা বদলান, পছন্দের service দেখুন, app install করুন।",
};

export default async function SettingsPage() {
  const catalog = await getCatalog();
  return <SettingsClient services={catalog.services} />;
}
