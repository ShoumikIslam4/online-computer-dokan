"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, PackageSearch, Plus, Wrench } from "lucide-react";
import { useApp } from "./AppProvider";

export default function BottomNav() {
  const pathname = usePathname();
  const { t } = useApp();
  if (pathname.startsWith("/admin")) return null;
  const item = (href: string, label: string, Icon: typeof Home, activeColor: string) => {
    const active =
      href === "/" ? pathname === "/" : href.startsWith("/#") ? false : pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-semibold transition active:scale-90 ${
          active ? `${activeColor} text-white shadow-card` : "text-muted hover:text-primary"
        }`}
      >
        <Icon size={21} strokeWidth={active ? 2.5 : 2} />
        {label}
      </Link>
    );
  };
  return (
    <nav className="no-print fixed inset-x-3 bottom-3 z-40 md:hidden" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
      <div className="glass-light relative grid grid-cols-5 gap-1 rounded-[26px] p-1.5 shadow-bar">
        {item("/", t("home"), Home, "bg-gradient-to-br from-indigo-500 to-violet-600")}
        {item("/#services", t("services"), LayoutGrid, "bg-gradient-to-br from-amber-500 to-orange-600")}
        <span aria-hidden />
        {item("/tools", t("tools"), Wrench, "bg-gradient-to-br from-emerald-500 to-teal-600")}
        {item("/track", t("tracking"), PackageSearch, "bg-gradient-to-br from-sky-500 to-blue-600")}
        <Link
          href="/order"
          aria-label={t("orderNow")}
          className="absolute left-1/2 top-0 flex h-[58px] w-[58px] -translate-x-1/2 -translate-y-4 flex-col items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-600 text-[10px] font-bold leading-none text-white shadow-glow ring-4 ring-white/80 transition hover:brightness-110 active:scale-95"
        >
          <Plus size={23} strokeWidth={2.8} />
          {t("orderShort")}
        </Link>
      </div>
    </nav>
  );
}
