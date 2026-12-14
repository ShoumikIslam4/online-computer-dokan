"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Settings } from "lucide-react";
import { useApp } from "./AppProvider";

export function LogoMark({ size = "h-10 w-10 text-lg" }: { size?: string }) {
  return (
    <span
      className={`relative flex ${size} shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 font-bold text-white shadow-glow`}
      aria-hidden
    >
      E
      <span className="absolute bottom-1 left-1/2 h-[3px] w-4 -translate-x-1/2 rounded-full bg-white/90" />
    </span>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang, t } = useApp();
  if (pathname.startsWith("/admin")) return null;
  const link = (active: boolean) =>
    `rounded-full px-4 py-2 text-[15px] font-semibold transition ${
      active ? "bg-white/20 text-white" : "text-indigo-100 hover:bg-white/10 hover:text-white"
    }`;
  return (
    <header className="no-print sticky top-0 z-40 bg-gradient-to-r from-[#1E1B4B]/95 via-[#4338CA]/95 to-[#7C3AED]/95 shadow-card backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-4 py-3 sm:gap-3 md:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Easy Store">
          <LogoMark />
          <span className="leading-tight">
            <span className="block whitespace-nowrap text-[16px] font-bold tracking-tight text-white sm:text-[17px]">Easy Store</span>
            <span className="block text-xs font-medium text-indigo-200">Rangpur</span>
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Main">
          <Link className={link(false)} href="/#services">{t("services")}</Link>
          <Link className={link(pathname.startsWith("/tools"))} href="/tools">{t("tools")}</Link>
          <Link className={link(pathname.startsWith("/track"))} href="/track">{t("tracking")}</Link>
          <Link className={link(pathname.startsWith("/settings"))} href="/settings">{t("settings")}</Link>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-3">
          <button
            type="button"
            onClick={() => setLang(lang === "bn" ? "en" : "bn")}
            aria-label={lang === "bn" ? "Switch to English" : "বাংলায় দেখুন"}
            className="glass flex min-h-[42px] items-center gap-1.5 rounded-full px-3.5 text-sm font-bold text-white transition hover:bg-white/25 active:scale-95"
          >
            <Languages size={17} />
            {lang === "bn" ? "EN" : "বাংলা"}
          </button>
          <Link
            href="/settings"
            aria-label={t("settings")}
            className="glass flex h-[42px] w-[42px] items-center justify-center rounded-full text-white transition hover:bg-white/25 active:scale-95 lg:hidden"
          >
            <Settings size={19} />
          </Link>
          <Link
            href="/order"
            className="inline-flex min-h-[42px] items-center whitespace-nowrap rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 text-[15px] font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.97] sm:px-5 sm:text-base"
          >
            {t("orderNow")}
          </Link>
        </div>
      </div>
    </header>
  );
}
