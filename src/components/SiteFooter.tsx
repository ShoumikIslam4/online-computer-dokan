"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./AppProvider";
import { LogoMark } from "./SiteHeader";
import ShareButton from "./ShareButton";

export default function SiteFooter() {
  const pathname = usePathname();
  const { t } = useApp();
  if (pathname.startsWith("/admin")) return null;
  const linkCls = "font-medium text-indigo-200 transition hover:text-amber-300";
  return (
    <footer className="no-print relative mt-20 overflow-hidden bg-gradient-to-br from-[#1E1B4B] via-[#3730A3] to-[#6D28D9] pb-28 md:pb-0">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:grid-cols-3 md:px-8">
        <div>
          <p className="flex items-center gap-2.5">
            <LogoMark />
            <span className="text-[17px] font-bold tracking-tight text-white">Easy Store</span>
          </p>
          <p className="mt-3 max-w-xs leading-relaxed text-indigo-200">{t("footerText")}</p>
          <ShareButton className="glass mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 font-semibold text-white transition hover:bg-white/25 active:scale-95" />
        </div>
        <div className="space-y-2 text-indigo-100">
          <p className="font-semibold text-white">{t("shop")}</p>
          <p>Rangpur</p>
          <p>{t("hours")}</p>
          <p className="text-indigo-300">{t("paymentMethods")}: bKash · Nagad · Rocket · Bank · Cash</p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-white">{t("links")}</p>
          <p><Link className={linkCls} href="/#services">{t("allServices")}</Link></p>
          <p><Link className={linkCls} href="/order">{t("orderNow")}</Link></p>
          <p><Link className={linkCls} href="/tools">{t("freeTools")}</Link></p>
          <p><Link className={linkCls} href="/track">{t("tracking")}</Link></p>
          <p><Link className={linkCls} href="/settings">{t("settings")}</Link></p>
        </div>
      </div>
      <div className="relative border-t border-white/15 px-5 py-5 text-center text-sm text-indigo-300">
        Easy Store, Rangpur
      </div>
    </footer>
  );
}
