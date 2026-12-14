import { getSettings } from "@/lib/shop";
import SettingsForm from "@/components/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <div>
      <h1 className="mb-4 text-xl font-extrabold text-navy">Settings</h1>
      <SettingsForm initial={settings} />
    </div>
  );
}
