import type { Metadata } from "next";
import ToolsClient from "@/components/ToolsClient";
import { getCatalog } from "@/lib/shop";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Free Tools — Easy Store, Rangpur",
  description:
    "Passport ছবি, ছবি ছোট করা, CV, QR code, ছবি থেকে PDF, print খরচের হিসাব — সব ফ্রি, ফোনেই। কোনো file upload হয় না।",
};

export default async function ToolsPage() {
  const catalog = await getCatalog();
  return <ToolsClient services={catalog.services} />;
}
