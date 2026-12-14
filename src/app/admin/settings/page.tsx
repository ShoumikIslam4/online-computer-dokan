import { getSettings } from "@/lib/shop";
import SettingsForm from "@/components/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-deep">Settings</h1>
      <p className="mb-4 mt-1 text-gray-600">
        দোকানের তথ্য আর payment নম্বর এখান থেকে বসান। Customer order-এর সময় এগুলোই দেখবে।
      </p>
      <SettingsForm initial={settings} />
    </div>
  );
}
