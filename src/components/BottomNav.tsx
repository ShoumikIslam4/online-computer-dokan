"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp, Home, LayoutGrid, PackageSearch, ShoppingBag } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const item = (href: string, label: string, Icon: typeof Home) => {
    const active = href === "/" ? pathname === "/" : href.startsWith("/#") ? false : pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 text-xs font-extrabold transition active:scale-95 ${
          active ? "text-emerald2" : "text-slate-400"
        }`}
      >
        <Icon size={23} strokeWidth={active ? 2.7 : 2.1} />
        {label}
      </Link>
    );
  };
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-100 bg-white/97 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
      <div className="relative grid grid-cols-5 px-1">
        {item("/", "হোম", Home)}
        {item("/#services", "Service", LayoutGrid)}
        <span aria-hidden />
        {item("/track", "Tracking", PackageSearch)}
        {item("/#help", "সাহায্য", CircleHelp)}
        <Link
          href="/order"
          aria-label="Order করুন"
          className="absolute left-1/2 top-0 flex h-[58px] w-[58px] -translate-x-1/2 -translate-y-4 flex-col items-center justify-center rounded-full bg-gold text-[11px] font-extrabold text-white shadow-gold ring-4 ring-white transition active:scale-95"
        >
          <ShoppingBag size={23} strokeWidth={2.5} />
          Order
        </Link>
      </div>
    </nav>
  );
}
