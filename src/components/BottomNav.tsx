"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Home, LayoutGrid, PackageSearch, Wrench } from "lucide-react";
import { useApp } from "./AppProvider";

/** Plain solid bottom bar on mobile. No floating, no glass, no centre circle. */
export default function BottomNav() {
  const pathname = usePathname();
  const { t } = useApp();
  if (pathname.startsWith("/admin")) return null;

  const items = [
    { href: "/", label: t("home"), Icon: Home, active: pathname === "/" },
    { href: "/#services", label: t("services"), Icon: LayoutGrid, active: false },
    { href: "/order", label: t("orderShort"), Icon: ClipboardList, active: pathname.startsWith("/order") },
    { href: "/tools", label: t("tools"), Icon: Wrench, active: pathname.startsWith("/tools") },
    { href: "/track", label: t("tracking"), Icon: PackageSearch, active: pathname.startsWith("/track") },
  ];

  return (
    <nav
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Main"
    >
      <div className="grid grid-cols-5">
        {items.map(({ href, label, Icon, active }) => (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`relative flex min-h-[58px] flex-col items-center justify-center gap-1 text-[12px] transition active:bg-surface ${
              active ? "font-bold text-primary" : "font-medium text-muted"
            }`}
          >
            {active && <span className="absolute inset-x-5 top-0 h-[3px] bg-primary" aria-hidden />}
            <Icon size={21} strokeWidth={active ? 2.4 : 1.9} />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
