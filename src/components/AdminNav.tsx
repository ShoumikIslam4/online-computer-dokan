"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Store } from "lucide-react";
import LogoMark from "./Logo";

const items = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  if (pathname === "/admin/login") return null;

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => null);
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <nav className="no-print sticky top-0 z-40 border-b border-line bg-paper">
      <div className="no-scrollbar flex w-full items-center gap-1 overflow-x-auto px-4 py-2.5 md:px-8">
        <Link href="/admin" className="mr-3 flex shrink-0 items-center gap-2.5">
          <LogoMark className="h-9 w-9" />
          <span className="hidden leading-tight sm:block">
            <span className="block font-serif text-[16px] font-bold text-ink">Easy Store</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Admin</span>
          </span>
        </Link>
        {items.map(({ href, label }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[42px] shrink-0 items-center rounded-md px-3.5 py-2 text-[15px] transition ${
                active ? "bg-ink font-bold text-paper" : "font-medium text-body hover:text-primary"
              }`}
            >
              {label}
            </Link>
          );
        })}
        <Link
          href="/"
          className="ml-auto flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-[15px] font-medium text-body transition hover:text-primary"
        >
          <Store size={17} /> <span className="hidden sm:inline">দোকান দেখুন</span>
        </Link>
        <button
          onClick={logout}
          className="flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-[15px] font-medium text-body transition hover:text-primary active:scale-95"
        >
          <LogOut size={17} /> Logout
        </button>
      </div>
    </nav>
  );
}
