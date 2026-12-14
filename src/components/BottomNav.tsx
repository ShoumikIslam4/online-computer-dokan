"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, PlusCircle, Search } from "lucide-react";

const items = [
  { href: "/", label: "হোম", icon: Home },
  { href: "/#services", label: "Service", icon: LayoutGrid },
  { href: "/order", label: "Order", icon: PlusCircle },
  { href: "/track", label: "Tracking", icon: Search },
];

export default function BottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto grid max-w-lg grid-cols-4">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]) && href !== "/#services";
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold ${active ? "text-brand" : "text-gray-500"}`}
            >
              <Icon size={22} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
