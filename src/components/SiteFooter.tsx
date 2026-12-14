"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Heart, MapPin } from "lucide-react";

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <footer className="mb-20 mt-4 bg-deep text-cream md:mb-0">
      <div className="pattern-dots mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold font-serif text-2xl font-bold text-deep">E</span>
            <span className="text-xl font-extrabold">Easy Store</span>
          </p>
          <p className="mt-3 max-w-sm leading-relaxed text-cream/80">
            আপনার পাড়ার computer dokan, এখন online-এও। যত্ন করে কাজ, আগেই জানা দাম।
          </p>
        </div>
        <div className="space-y-2.5 text-cream/90">
          <p className="font-extrabold text-goldsoft">দোকানের তথ্য</p>
          <p className="flex items-center gap-2"><MapPin size={18} className="text-gold" /> Rangpur</p>
          <p className="flex items-center gap-2"><Clock size={18} className="text-gold" /> সকাল ৯টা – রাত ১০টা</p>
          <p>Payment: bKash • Nagad • Rocket • Bank • Cash</p>
        </div>
        <div className="space-y-2.5">
          <p className="font-extrabold text-goldsoft">সহজ link</p>
          <p><Link className="font-semibold text-cream/90 underline-offset-4 hover:underline" href="/#services">সব service ও দাম</Link></p>
          <p><Link className="font-semibold text-cream/90 underline-offset-4 hover:underline" href="/order">Order করুন</Link></p>
          <p><Link className="font-semibold text-cream/90 underline-offset-4 hover:underline" href="/track">Order tracking</Link></p>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-sm text-cream/70">
        <span className="inline-flex items-center gap-1.5">যত্নে বানানো <Heart size={15} className="fill-gold text-gold" /> Easy Store, Rangpur</span>
      </div>
    </footer>
  );
}
