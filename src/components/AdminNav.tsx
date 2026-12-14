"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, ListOrdered, LogOut, Settings, ShoppingBag, Store, Users } from "lucide-react";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ListOrdered },
  { href: "/admin/services", label: "Services", icon: ShoppingBag },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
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
    <nav className="sticky top-0 z-40 bg-deep shadow-lift">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-1.5 overflow-x-auto px-3 py-2.5">
        <Link href="/admin" className="mr-1 flex shrink-0 items-center gap-2 pr-1">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold font-serif text-xl font-bold text-white">E</span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-extrabold text-cream">Easy Store</span>
            <span className="block text-xs font-bold text-goldsoft">Admin Panel</span>
          </span>
        </Link>
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link key={href} href={href}
              className={`flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-2.5 font-bold transition active:scale-95 ${active ? "bg-gold text-white shadow-gold" : "text-cream/85 hover:bg-white/10"}`}>
              <Icon size={18} /> {label}
            </Link>
          );
        })}
        <Link href="/" className="ml-auto flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-2.5 font-bold text-cream/85 hover:bg-white/10">
          <Store size={18} /> <span className="hidden sm:inline">দোকান দেখুন</span>
        </Link>
        <button onClick={logout} className="flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-2.5 font-bold text-cream/85 hover:bg-white/10">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </nav>
  );
}
