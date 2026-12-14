import { getSettings } from "@/lib/shop";
import SettingsForm from "@/components/SettingsForm";
import DbNotice from "@/components/DbNotice";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  let dbReady = true;
  try {
    await prisma.setting.findUnique({ where: { id: 1 }, select: { id: true } });
  } catch {
    dbReady = false;
  }
  return (
    <div>
      <h1 className="text-[26px] font-bold tracking-tight text-ink">Settings</h1>
      <p className="mb-5 mt-1 text-muted">
        দোকানের তথ্য আর payment নম্বর এখান থেকে বসান। Customer order-এর সময় এগুলোই দেখবে।
      </p>
      {!dbReady && <DbNotice />}
      <SettingsForm initial={settings} />
    </div>
  );
}
