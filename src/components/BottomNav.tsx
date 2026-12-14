"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, PackageSearch, Plus, Wrench } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const item = (href: string, label: string, Icon: typeof Home) => {
    const active =
      href === "/" ? pathname === "/" : href.startsWith("/#") ? false : pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-xs font-semibold transition active:scale-95 ${
          active ? "text-primary" : "text-faint"
        }`}
      >
        <Icon size={22} strokeWidth={active ? 2.4 : 2} />
        {label}
      </Link>
    );
  };
  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <div className="relative grid grid-cols-5 px-1">
        {item("/", "হোম", Home)}
        {item("/#services", "Service", LayoutGrid)}
        <span aria-hidden />
        {item("/tools", "Tools", Wrench)}
        {item("/track", "Tracking", PackageSearch)}
        <Link
          href="/order"
          aria-label="Order করুন"
          className="absolute left-1/2 top-0 flex h-[54px] w-[54px] -translate-x-1/2 -translate-y-3.5 flex-col items-center justify-center rounded-full bg-primary text-[10px] font-bold leading-none text-white ring-4 ring-white transition hover:bg-primary-dark active:scale-95"
        >
          <Plus size={22} strokeWidth={2.6} />
          Order
        </Link>
      </div>
    </nav>
  );
}
