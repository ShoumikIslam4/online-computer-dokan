"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const linkCls = "font-medium text-body transition hover:text-primary";
  return (
    <footer className="no-print mb-[76px] mt-20 border-t border-line md:mb-0">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:grid-cols-3 md:px-8">
        <div>
          <p className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink text-[17px] font-bold text-white">
              E
            </span>
            <span className="text-[17px] font-bold tracking-tight text-ink">Easy Store</span>
          </p>
          <p className="mt-3 max-w-xs leading-relaxed text-muted">
            আপনার পাড়ার computer dokan, এখন online-এও। দাম আগেই জানা, যত্ন করে কাজ।
          </p>
        </div>
        <div className="space-y-2 text-body">
          <p className="font-semibold text-ink">দোকান</p>
          <p>Rangpur</p>
          <p>সকাল ৯টা – রাত ১০টা</p>
          <p className="text-muted">Payment: bKash · Nagad · Rocket · Bank · Cash</p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-ink">Link</p>
          <p><Link className={linkCls} href="/#services">সব service ও দাম</Link></p>
          <p><Link className={linkCls} href="/order">Order করুন</Link></p>
          <p><Link className={linkCls} href="/tools">Free tools</Link></p>
          <p><Link className={linkCls} href="/track">Order tracking</Link></p>
        </div>
      </div>
      <div className="border-t border-line px-5 py-5 text-center text-sm text-faint">
        Easy Store, Rangpur
      </div>
    </footer>
  );
}
