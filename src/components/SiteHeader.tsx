"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const link = (href: string, active: boolean) =>
    `rounded-full px-4 py-2 text-[15px] font-semibold transition ${
      active ? "text-primary" : "text-body hover:text-ink"
    }`;
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-5 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Easy Store — হোম">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink text-[17px] font-bold text-white">
            E
          </span>
          <span className="leading-tight">
            <span className="block text-[17px] font-bold tracking-tight text-ink">Easy Store</span>
            <span className="block text-xs font-medium text-muted">Rangpur</span>
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="প্রধান">
          <Link className={link("/#services", false)} href="/#services">Service</Link>
          <Link className={link("/tools", pathname.startsWith("/tools"))} href="/tools">Tools</Link>
          <Link className={link("/track", pathname.startsWith("/track"))} href="/track">Tracking</Link>
          <Link
            href="/order"
            className="ml-3 inline-flex min-h-[42px] items-center rounded-full bg-primary px-5 font-bold text-white transition hover:bg-primary-dark active:scale-[0.97]"
          >
            Order করুন
          </Link>
        </nav>
        <Link
          href="/order"
          className="ml-auto inline-flex min-h-[42px] items-center rounded-full bg-primary px-5 font-bold text-white transition hover:bg-primary-dark active:scale-[0.97] md:hidden"
        >
          Order
        </Link>
      </div>
    </header>
  );
}
