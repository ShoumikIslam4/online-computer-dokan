"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./AppProvider";
import ShareButton from "./ShareButton";
import LogoMark from "./Logo";

/** Light centred footer. */
export default function SiteFooter() {
  const pathname = usePathname();
  const { t } = useApp();
  if (pathname.startsWith("/admin")) return null;

  const links = [
    { href: "/#services", label: t("allServices") },
    { href: "/order", label: t("orderNow") },
    { href: "/tools", label: t("freeTools") },
    { href: "/track", label: t("tracking") },
    { href: "/settings", label: t("settings") },
  ];

  return (
    <footer className="no-print mt-24 border-t border-line bg-surface">
      <div className="mx-auto w-full max-w-6xl px-5 pb-36 pt-14 text-center md:px-10 md:pb-14">
        <Link href="/" aria-label="Print" className="inline-flex items-center gap-3">
          <LogoMark className="h-14 w-14" />
          <span className="font-serif text-[44px] font-bold leading-none text-ink">
            Print<span className="text-primary">.</span>
          </span>
        </Link>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-body">{t("footerText")}</p>

        <nav aria-label="Footer" className="mt-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-[44px] items-center rounded-full px-4 font-semibold text-body transition hover:bg-white hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {["bKash", "Nagad", "Rocket", "Bank", "Cash"].map((p) => (
            <span key={p} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-bold text-ink">
              {p}
            </span>
          ))}
        </p>

        <p className="mt-6 text-[15px] font-medium text-muted">
          Rangpur · {t("hours")} · {t("openEveryDay")}
        </p>

        <div className="mt-7 flex justify-center">
          <ShareButton className="btn-primary min-h-[50px] px-7" />
        </div>

        <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
          Print, Rangpur · {t("pickupOrDelivery")}
        </p>
      </div>
    </footer>
  );
}
