"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Menu, X } from "lucide-react";
import { useApp } from "./AppProvider";
import LogoMark from "./Logo";

export { default as LogoMark } from "./Logo";

function LangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useApp();
  const btn = (active: boolean) =>
    `rounded-full font-bold transition active:scale-95 ${
      compact ? "min-h-[34px] px-2.5 text-[13px]" : "min-h-[36px] px-3.5 text-sm"
    } ${active ? "bg-primary text-white" : "text-body hover:text-primary"}`;
  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-line bg-white p-1"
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

function useNavItems() {
  const pathname = usePathname();
  const { t } = useApp();
  return [
    { href: "/", label: t("home"), active: pathname === "/" },
    { href: "/#services", label: t("allServices"), active: false },
    { href: "/order", label: t("orderNow"), active: pathname.startsWith("/order") },
    { href: "/tools", label: t("freeTools"), active: pathname.startsWith("/tools") },
    { href: "/track", label: t("tracking"), active: pathname.startsWith("/track") },
    { href: "/settings", label: t("settings"), active: pathname.startsWith("/settings") },
  ];
}

/**
 * Newspaper masthead: thin info strip on top, big centred Print
 * wordmark, menu links in a row under it. Mobile keeps the centred
 * wordmark with a menu button and a drop-down panel.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const { t } = useApp();
  const items = useNavItems();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="no-print">
      {/* Thin top strip */}
      <div className="border-b border-line bg-surface">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-1.5 text-[13px] font-medium text-muted md:px-10">
          <p className="flex min-w-0 items-center gap-1.5">
            <MapPin size={14} className="shrink-0 text-primary" />
            <span className="truncate">Rangpur</span>
            <span aria-hidden className="text-faint">·</span>
            <Clock size={14} className="shrink-0 text-primary" />
            <span className="truncate">{t("hours")}</span>
          </p>
          <div className="hidden shrink-0 sm:block">
            <LangToggle compact />
          </div>
        </div>
      </div>

      {/* Masthead wordmark row */}
      <div className="relative bg-paper">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-5 py-4 md:flex md:justify-center md:px-10 md:py-7">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={t("menu")}
            aria-expanded={open}
            className="flex h-11 w-11 shrink-0 items-center justify-center justify-self-start rounded-full border border-line bg-white text-ink transition hover:border-primary hover:text-primary active:scale-95 md:hidden"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>

          <Link href="/" aria-label="Print" className="mx-auto flex items-center gap-3 md:mx-0 md:gap-4">
            <LogoMark className="h-12 w-12 md:h-[72px] md:w-[72px]" />
            <span className="text-center leading-none">
              <span className="block font-serif text-[40px] font-bold tracking-tight text-ink md:text-[64px]">
                Print<span className="text-primary">.</span>
              </span>
              <span className="mt-1 hidden text-[12px] font-bold uppercase tracking-[0.28em] text-muted md:block">
                Online Computer Dokan · Rangpur
              </span>
            </span>
          </Link>

          <div className="shrink-0 justify-self-end sm:hidden">
            <LangToggle compact />
          </div>
          <span className="hidden justify-self-end sm:block md:hidden" aria-hidden />
        </div>
      </div>

      {/* Menu row, desktop */}
      <nav aria-label="Main" className="sticky top-0 z-40 hidden border-y border-line bg-paper md:block">
        <ul className="mx-auto flex w-full max-w-6xl items-center justify-center gap-1 px-10">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={`relative flex min-h-[52px] items-center px-4 text-[16px] transition ${
                  item.active
                    ? "font-bold text-primary"
                    : "font-medium text-body hover:text-primary"
                }`}
              >
                {item.label}
                {item.active && (
                  <span className="absolute inset-x-4 bottom-0 h-[3px] rounded-full bg-primary" aria-hidden />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile drop-down menu panel */}
      {open && (
        <nav aria-label="Main" className="animate-drop border-b border-line bg-white md:hidden">
          <ul className="px-5 py-3">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={item.active ? "page" : undefined}
                  className={`flex min-h-[52px] items-center justify-between rounded-2xl px-4 text-[17px] transition active:bg-surface ${
                    item.active ? "bg-primary-soft font-bold text-primary-dark" : "font-medium text-ink"
                  }`}
                >
                  {item.label}
                  {item.active && <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />}
                </Link>
              </li>
            ))}
          </ul>
          <p className="border-t border-line px-5 py-3.5 text-sm text-muted">
            Rangpur · {t("hours")} · bKash · Nagad · Rocket · Bank · Cash
          </p>
        </nav>
      )}
    </header>
  );
}
