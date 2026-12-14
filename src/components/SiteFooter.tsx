"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Heart, MapPin, Store } from "lucide-react";

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <footer className="mb-[76px] mt-6 border-t border-slate-100 bg-white md:mb-0">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald2 text-white">
              <Store size={23} strokeWidth={2.4} />
            </span>
            <span className="text-xl font-extrabold text-deep">
              Easy <span className="text-emerald2">Store</span>
            </span>
          </p>
          <p className="mt-3 max-w-sm leading-relaxed text-slate-500">
            আপনার পাড়ার computer dokan, এখন online-এও। যত্ন করে কাজ, আগেই জানা দাম।
          </p>
        </div>
        <div className="space-y-2.5 text-slate-600">
          <p className="font-extrabold text-deep">দোকানের তথ্য</p>
          <p className="flex items-center gap-2"><MapPin size={18} className="text-gold" /> Rangpur</p>
          <p className="flex items-center gap-2"><Clock size={18} className="text-emerald2" /> সকাল ৯টা – রাত ১০টা</p>
          <p>Payment: bKash • Nagad • Rocket • Bank • Cash</p>
        </div>
        <div className="space-y-2.5">
          <p className="font-extrabold text-deep">সহজ link</p>
          <p><Link className="font-semibold text-slate-600 underline-offset-4 hover:text-emerald2 hover:underline" href="/#services">সব service ও দাম</Link></p>
          <p><Link className="font-semibold text-slate-600 underline-offset-4 hover:text-emerald2 hover:underline" href="/order">Order করুন</Link></p>
          <p><Link className="font-semibold text-slate-600 underline-offset-4 hover:text-emerald2 hover:underline" href="/track">Order tracking</Link></p>
        </div>
      </div>
      <div className="border-t border-slate-100 px-5 py-4 text-center text-sm text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          যত্নে বানানো <Heart size={15} className="fill-gold text-gold" /> Easy Store, Rangpur
        </span>
      </div>
    </footer>
  );
}
