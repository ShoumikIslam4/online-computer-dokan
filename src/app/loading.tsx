export default function Loading() {
  return (
    <div className="pattern-cream px-4 pt-14">
      <div className="mx-auto max-w-lg animate-pulse space-y-4">
        <div className="h-36 rounded-4xl bg-sand" />
        <div className="h-6 w-2/3 rounded-full bg-sand" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-32 rounded-3xl bg-white shadow-soft" />
          <div className="h-32 rounded-3xl bg-white shadow-soft" />
          <div className="h-32 rounded-3xl bg-white shadow-soft" />
          <div className="h-32 rounded-3xl bg-white shadow-soft" />
        </div>
        <p className="pt-2 text-center font-bold text-emerald2">একটু অপেক্ষা করুন…</p>
      </div>
    </div>
  );
}
