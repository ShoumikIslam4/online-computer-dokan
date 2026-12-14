export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-10 md:px-10" aria-label="Loading">
      <div className="space-y-5">
        <div className="skeleton h-10 w-2/3 max-w-md !rounded-3xl" />
        <div className="skeleton h-10 w-1/2 max-w-sm !rounded-3xl" />
        <div className="skeleton h-14 w-full max-w-xl !rounded-3xl" />
        <div className="skeleton aspect-[16/9] w-full !rounded-3xl md:aspect-[21/9]" />
        <div className="grid gap-4 pt-2 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-24 !rounded-3xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
