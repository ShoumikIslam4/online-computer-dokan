/** Admin-e database connect na hole friendly notice (crash na kore). */
export default function DbNotice() {
  return (
    <div className="mb-5 flex gap-3 rounded-[28px] border border-amber-200/80 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-soft">
      <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 shadow-glow" aria-hidden />
      <div>
        <p className="font-bold text-ink">Database এখনো connect করা হয়নি</p>
        <p className="mt-0.5 text-sm leading-relaxed text-body">
          Vercel থেকে Neon database connect করে redeploy দিলেই order, service ও settings
          এখানে live হয়ে যাবে। ততক্ষণ customer home page-এ সব service ও দাম দেখতে পাবেন।
        </p>
      </div>
    </div>
  );
}
