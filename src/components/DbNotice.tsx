import { DatabaseZap } from "lucide-react";

/** Admin-e database connect na hole friendly notice (crash na kore). */
export default function DbNotice() {
  return (
    <div className="mb-4 flex gap-3 rounded-3xl border border-gold/50 bg-goldsoft/40 p-4 text-deep shadow-soft">
      <DatabaseZap className="mt-0.5 shrink-0 text-emerald2" size={24} />
      <div>
        <p className="font-extrabold">Database এখনো connect করা হয়নি</p>
        <p className="mt-0.5 text-sm leading-relaxed text-ink/80">
          Vercel থেকে Neon database connect করে redeploy দিলেই order, service ও settings
          এখানে live হয়ে যাবে। ততক্ষণ customer home page-এ সব service ও দাম দেখতে পাবেন।
        </p>
      </div>
    </div>
  );
}
