import Link from "next/link";
export default function NotFound() {
  return (
    <div className="px-5 pt-20 md:px-8">
      <div className="mx-auto max-w-lg text-center">
        <p className="text-sm font-bold tracking-[0.14em] text-faint">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">এই page টা পাওয়া যায়নি</h1>
        <p className="mt-3 text-muted">হোমে গিয়ে service বেছে order করুন।</p>
        <Link href="/" className="btn-primary mt-7 px-8">হোমে যান</Link>
      </div>
    </div>
  );
}
