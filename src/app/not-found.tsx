import Link from "next/link";
export default function NotFound() {
  return (
    <div className="px-4 pt-16">
      <div className="card mx-auto max-w-lg text-center">
        <p className="text-5xl">🔍</p>
        <h1 className="mt-3 text-xl font-extrabold text-deep">এই page টা পাওয়া যায়নি</h1>
        <p className="mt-2 text-gray-600">হোমে গিয়ে service বেছে order করুন।</p>
        <Link href="/" className="btn-primary mt-5 block text-center">হোমে যান</Link>
      </div>
    </div>
  );
}
