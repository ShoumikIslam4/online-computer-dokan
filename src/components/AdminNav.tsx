"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Store } from "lucide-react";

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
    <nav className="no-print sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="no-scrollbar flex w-full items-center gap-1 overflow-x-auto px-3 py-2.5 md:px-5">
        <Link href="/admin" className="mr-2 flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink text-[17px] font-bold text-white">
            E
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-[15px] font-bold tracking-tight text-ink">Easy Store</span>
            <span className="block text-xs font-medium text-muted">Admin</span>
          </span>
        </Link>
        {items.map(({ href, label }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[42px] shrink-0 items-center rounded-full px-4 py-2 text-[15px] font-semibold transition active:scale-95 ${
                active ? "bg-ink text-white" : "text-body hover:text-ink"
              }`}
            >
              {label}
            </Link>
          );
        })}
        <Link
          href="/"
          className="ml-auto flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-semibold text-body transition hover:text-ink"
        >
          <Store size={17} /> <span className="hidden sm:inline">দোকান দেখুন</span>
        </Link>
        <button
          onClick={logout}
          className="flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-semibold text-body transition hover:text-ink active:scale-95"
        >
          <LogOut size={17} /> Logout
        </button>
      </div>
    </nav>
  );
}
