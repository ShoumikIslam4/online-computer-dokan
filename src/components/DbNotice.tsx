/** Admin-e database connect na hole friendly notice (crash na kore). */
export default function DbNotice() {
  return (
    <div className="mb-5 flex gap-3 rounded-3xl border border-line bg-surface p-5">
      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#D97706]" aria-hidden />
      <div>
        <p className="font-semibold text-ink">Database এখনো connect করা হয়নি</p>
        <p className="mt-0.5 text-sm leading-relaxed text-muted">
          Vercel থেকে Neon database connect করে redeploy দিলেই order, service ও settings
          এখানে live হয়ে যাবে। ততক্ষণ customer home page-এ সব service ও দাম দেখতে পাবেন।
        </p>
      </div>
    </div>
  );
}
