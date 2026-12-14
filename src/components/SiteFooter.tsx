"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./AppProvider";
import ShareButton from "./ShareButton";
import LogoMark from "./Logo";

/** Large charcoal footer with a big serif wordmark. */
export default function SiteFooter() {
  const pathname = usePathname();
  const { t } = useApp();
  if (pathname.startsWith("/admin")) return null;
  const linkCls = "text-[#CFC8BC] transition hover:text-white";
  const headCls = "text-[13px] font-bold uppercase tracking-[0.16em] text-[#8F887C]";

  return (
    <footer className="no-print mt-24 bg-[#211E1A] text-[#EDE8DF]">
      <div className="mx-auto w-full max-w-6xl px-5 pb-32 pt-14 md:px-10 lg:pb-12">
        <p className="flex items-center gap-4 md:gap-6">
          <LogoMark className="h-16 w-16 md:h-24 md:w-24" />
          <span className="font-serif text-[46px] font-bold leading-none md:text-[84px]">
            Easy Store
          </span>
        </p>
        <p className="mt-4 max-w-md leading-relaxed text-[#CFC8BC]">{t("footerText")}</p>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-3">
          <div>
            <p className={headCls}>{t("links")}</p>
            <ul className="mt-4 space-y-2.5">
              <li><Link className={linkCls} href="/#services">{t("allServices")}</Link></li>
              <li><Link className={linkCls} href="/order">{t("orderNow")}</Link></li>
              <li><Link className={linkCls} href="/tools">{t("freeTools")}</Link></li>
              <li><Link className={linkCls} href="/track">{t("tracking")}</Link></li>
              <li><Link className={linkCls} href="/settings">{t("settings")}</Link></li>
            </ul>
          </div>
          <div>
            <p className={headCls}>{t("shop")}</p>
            <ul className="mt-4 space-y-2.5 text-[#CFC8BC]">
              <li>Rangpur</li>
              <li>{t("hours")}</li>
              <li>{t("openEveryDay")}</li>
              <li>{t("pickupOrDelivery")}</li>
            </ul>
          </div>
          <div>
            <p className={headCls}>{t("paymentMethods")}</p>
            <ul className="mt-4 space-y-2.5 text-[#CFC8BC]">
              <li>bKash</li>
              <li>Nagad</li>
              <li>Rocket</li>
              <li>Bank</li>
              <li>Cash</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-sm text-[#8F887C]">Easy Store, Rangpur</p>
          <ShareButton className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/25 px-5 font-semibold text-white transition hover:border-white/60 active:scale-95" />
        </div>
      </div>
    </footer>
  );
}
