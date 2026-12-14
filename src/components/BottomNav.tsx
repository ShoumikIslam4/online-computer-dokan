"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, PackageSearch, Plus } from "lucide-react";

const items = [
  { href: "/", label: "হোম", icon: Home },
  { href: "/#services", label: "Service", icon: LayoutGrid },
  { href: "/order", label: "Order", icon: Plus },
  { href: "/track", label: "Tracking", icon: PackageSearch },
];

export default function BottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 rounded-[1.7rem] border border-[#EFE3C8] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-lift backdrop-blur md:hidden">
      <div className="grid grid-cols-4 px-1.5 py-1.5">
        {items.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : href === "/#services" ? false : pathname.startsWith(href);
          const isOrder = href === "/order";
          return (
            <Link
              key={href}
              href={href}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-3xl text-xs font-extrabold transition active:scale-95 ${
                isOrder
                  ? "bg-gold text-deep shadow-gold"
                  : active
                    ? "bg-emerald2/10 text-emerald2"
                    : "text-gray-500"
              }`}
            >
              <Icon size={23} strokeWidth={active || isOrder ? 2.6 : 2.1} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
