"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PackageSearch, ShoppingBag } from "lucide-react";

export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const link = (href: string) =>
    `rounded-full px-4 py-2.5 text-[15px] font-bold transition ${
      pathname === href ? "bg-gold text-deep" : "text-cream/90 hover:bg-white/10"
    }`;
  return (
    <header className="sticky top-0 z-40 bg-deep/95 shadow-soft backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold font-serif text-2xl font-bold text-deep shadow-gold">E</span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-cream">Easy Store</span>
            <span className="block text-xs font-semibold text-goldsoft">Rangpur • Computer Dokan</span>
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 md:flex">
          <Link className={link("/")} href="/">হোম</Link>
          <Link className={link("/order")} href="/order">Order করুন</Link>
          <Link className={link("/track")} href="/track">Tracking</Link>
        </nav>
        <div className="ml-auto flex gap-2 md:hidden">
          <Link href="/track" aria-label="Order tracking" className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-cream">
            <PackageSearch size={21} />
          </Link>
          <Link href="/order" aria-label="Order করুন" className="flex h-11 items-center gap-1.5 rounded-2xl bg-gold px-3.5 font-extrabold text-deep shadow-gold">
            <ShoppingBag size={19} /> Order
          </Link>
        </div>
      </div>
    </header>
  );
}
