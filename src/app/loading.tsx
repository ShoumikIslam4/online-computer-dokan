export default function Loading() {
  return (
    <div className="px-5 pt-14 md:px-8" aria-label="Loading">
      <div className="animate-pulse space-y-5">
        <div className="h-10 w-2/3 max-w-md rounded-full bg-surface" />
        <div className="h-10 w-1/2 max-w-sm rounded-full bg-surface" />
        <div className="h-14 w-full max-w-xl rounded-full bg-surface" />
        <div className="aspect-[16/9] w-full rounded-[28px] bg-surface md:aspect-[21/9]" />
        <div className="space-y-0 pt-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between border-t border-line py-5">
              <div className="h-5 w-48 rounded-full bg-surface" />
              <div className="h-5 w-16 rounded-full bg-surface" />
            </div>
          ))}
        </div>
      </div>
      <p className="pt-4 text-sm font-medium text-muted">একটু অপেক্ষা করুন…</p>
    </div>
  );
}
