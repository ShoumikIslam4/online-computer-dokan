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
    <div className="no-print sticky top-3 z-40 px-4 md:px-8">
      <nav className="no-scrollbar mx-auto flex w-full max-w-5xl items-center gap-1 overflow-x-auto rounded-full border border-line bg-white p-1.5 shadow-[0_10px_30px_rgba(38,34,29,0.10)]">
        <Link href="/admin" className="mr-1 flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-2 pr-3">
          <LogoMark className="h-9 w-9" />
          <span className="hidden leading-tight sm:block">
            <span className="block font-serif text-[17px] font-bold text-ink">
              Print<span className="text-primary">.</span>
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Admin</span>
          </span>
        </Link>
        {items.map(({ href, label }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[42px] shrink-0 items-center rounded-full px-4 py-2 text-[15px] transition ${
                active ? "bg-primary font-bold text-white" : "font-medium text-body hover:text-primary"
              }`}
            >
              {label}
            </Link>
          );
        })}
        <Link
          href="/"
          className="ml-auto flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-medium text-body transition hover:text-primary"
        >
          <Store size={17} /> <span className="hidden sm:inline">দোকান দেখুন</span>
        </Link>
        <button
          onClick={logout}
          className="flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-medium text-body transition hover:text-primary active:scale-95"
        >
          <LogOut size={17} /> Logout
        </button>
      </nav>
    </div>
  );
}
