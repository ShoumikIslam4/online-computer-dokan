"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, PackageSearch, ShoppingBag, Store } from "lucide-react";

export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const link = (href: string) =>
    `rounded-full px-4 py-2.5 text-[15px] font-bold transition ${
      pathname === href ? "bg-cyan-50 text-emerald2" : "text-slate-600 hover:bg-slate-100"
    }`;
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 shadow-[0_2px_14px_rgba(15,23,42,0.05)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-2.5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald2 text-white shadow-soft">
            <Store size={23} strokeWidth={2.4} />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-deep">
              Easy <span className="text-emerald2">Store</span>
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-slate-500">
              <MapPin size={12} className="text-gold" /> Rangpur · সকাল ৯টা–রাত ১০টা
            </span>
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 md:flex">
          <Link className={link("/")} href="/">হোম</Link>
          <Link className={link("/#services")} href="/#services">Service ও দাম</Link>
          <Link className={link("/track")} href="/track">Tracking</Link>
          <Link href="/order" className="ml-2 inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-gold px-5 font-extrabold text-white shadow-gold transition active:scale-95">
            <ShoppingBag size={18} /> Order করুন
          </Link>
        </nav>
        <div className="ml-auto flex gap-2 md:hidden">
          <Link href="/track" aria-label="Order tracking" className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <PackageSearch size={21} />
          </Link>
          <Link href="/order" className="flex h-11 items-center gap-1.5 rounded-full bg-gold px-4 font-extrabold text-white shadow-gold">
            <ShoppingBag size={18} /> Order
          </Link>
        </div>
      </div>
    </header>
  );
}
