"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useApp } from "./AppProvider";
import { num } from "@/lib/i18n";
import LogoMark from "./Logo";

export { default as LogoMark } from "./Logo";


function Wordmark() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Easy Store">
      <LogoMark className="h-11 w-11" />
      <span className="leading-tight">
        <span className="block whitespace-nowrap font-serif text-[20px] font-bold text-ink">
          Easy Store
        </span>
        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
          Rangpur
        </span>
      </span>
    </Link>
  );
}

function LangToggle() {
  const { lang, setLang } = useApp();
  const btn = (active: boolean) =>
    `min-h-[38px] flex-1 px-3 text-sm font-bold transition ${
      active ? "bg-ink text-paper" : "text-body hover:text-ink"
    }`;
  return (
    <div
      className="flex overflow-hidden rounded-md border border-line bg-white"
      role="group"
      aria-label="Language"
    >
      <button type="button" aria-pressed={lang === "bn"} onClick={() => setLang("bn")} className={btn(lang === "bn")}>
        বাংলা
      </button>
      <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={btn(lang === "en")}>
        EN
      </button>
    </div>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { lang, t } = useApp();
  const items = [
    { href: "/", label: t("home"), active: pathname === "/" },
    { href: "/#services", label: t("allServices"), active: false },
    { href: "/order", label: t("orderNow"), active: pathname.startsWith("/order") },
    { href: "/tools", label: t("freeTools"), active: pathname.startsWith("/tools") },
    { href: "/track", label: t("tracking"), active: pathname.startsWith("/track") },
    { href: "/settings", label: t("settings"), active: pathname.startsWith("/settings") },
  ];
  return (
    <nav aria-label="Main">
      <ul>
        {items.map((item, i) => (
          <li key={item.href} className="border-b border-line/70">
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={item.active ? "page" : undefined}
              className={`flex min-h-[52px] items-baseline gap-3 py-3 text-[16px] transition ${
                item.active
                  ? "font-bold text-primary"
                  : "font-medium text-body hover:text-ink"
              }`}
            >
              <span className={`text-[13px] font-bold ${item.active ? "text-primary" : "text-faint"}`}>
                {lang === "bn" ? num(lang, i + 1).padStart(2, "০") : String(i + 1).padStart(2, "0")}
              </span>
              {item.label}
              {item.active && <span className="ml-auto h-2 w-2 rounded-full bg-primary" aria-hidden />}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ShopInfo() {
  const { t } = useApp();
  return (
    <div className="text-sm leading-relaxed text-muted">
      <p className="font-semibold text-ink">Rangpur</p>
      <p>{t("hours")}</p>
      <p className="mt-1">bKash · Nagad · Rocket · Bank · Cash</p>
    </div>
  );
}

/**
 * Desktop: left vertical sidebar. Mobile: slim solid top bar with a
 * slide-in drawer. Admin pages have their own nav.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const { t } = useApp();
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="no-print sticky top-0 hidden h-screen w-[264px] shrink-0 flex-col border-r border-line bg-[#FDFBF8] px-7 py-8 lg:flex">
        <Wordmark />
        <div className="mt-10 flex-1 overflow-y-auto">
          <NavList />
        </div>
        <div className="mt-8 border-t border-line pt-5">
          <ShopInfo />
          <div className="mt-4">
            <LangToggle />
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="no-print sticky top-0 z-40 border-b border-line bg-paper lg:hidden">
        <div className="flex items-center gap-2 px-4 py-2.5">
          <button
            type="button"
            onClick={() => setDrawer(true)}
            aria-label={t("menu")}
            className="flex h-11 w-11 items-center justify-center rounded-md text-ink transition hover:bg-surface active:scale-95"
          >
            <Menu size={23} />
          </button>
          <Wordmark />
          <div className="ml-auto flex items-center gap-2">
            <div className="w-[104px]">
              <LangToggle />
            </div>
            <Link
              href="/order"
              className="inline-flex min-h-[38px] items-center whitespace-nowrap rounded-md bg-primary px-3.5 text-sm font-bold text-white transition hover:bg-primary-dark active:scale-95"
            >
              {t("orderShort")}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {drawer && (
        <div className="no-print fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t("menu")}>
          <button
            type="button"
            aria-label={t("close")}
            onClick={() => setDrawer(false)}
            className="absolute inset-0 h-full w-full bg-ink/45"
          />
          <div className="animate-drawer absolute inset-y-0 left-0 flex w-[82%] max-w-[320px] flex-col bg-paper px-6 py-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <Wordmark />
              <button
                type="button"
                onClick={() => setDrawer(false)}
                aria-label={t("close")}
                className="flex h-11 w-11 items-center justify-center rounded-md text-ink transition hover:bg-surface active:scale-95"
              >
                <X size={23} />
              </button>
            </div>
            <div className="mt-8 flex-1 overflow-y-auto">
              <NavList onNavigate={() => setDrawer(false)} />
            </div>
            <div className="mt-8 border-t border-line pt-5">
              <ShopInfo />
              <div className="mt-4">
                <LangToggle />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
