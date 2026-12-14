"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Home, PackageSearch, Wrench } from "lucide-react";
import { useApp } from "./AppProvider";

/** Floating rounded pill dock on mobile, four items. */
export default function BottomNav() {
  const pathname = usePathname();
  const { t } = useApp();
  if (pathname.startsWith("/admin")) return null;

  const items = [
    { href: "/", label: t("home"), Icon: Home, active: pathname === "/" },
    { href: "/order", label: t("orderShort"), Icon: ClipboardList, active: pathname.startsWith("/order") },
    { href: "/tools", label: t("tools"), Icon: Wrench, active: pathname.startsWith("/tools") },
    { href: "/track", label: t("tracking"), Icon: PackageSearch, active: pathname.startsWith("/track") },
  ];

  return (
    <nav
      className="no-print fixed inset-x-4 z-40 md:hidden"
      style={{ bottom: "calc(14px + env(safe-area-inset-bottom))" }}
      aria-label="Main"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 rounded-full bg-ink p-1.5 shadow-[0_14px_36px_rgba(38,34,29,0.35)]">
        {items.map(({ href, label, Icon, active }) => (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 rounded-full text-[12px] transition active:scale-95 ${
              active ? "bg-primary font-bold text-white" : "font-medium text-[#CFC8BC]"
            }`}
          >
            <Icon size={20} strokeWidth={active ? 2.4 : 1.9} />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
