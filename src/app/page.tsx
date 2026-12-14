import Link from "next/link";
import {
  BadgeCheck, Clock, HandHeart, MapPin, MessageCircle, MousePointerClick,
  PackageCheck, Phone, ShieldCheck, Sparkles, Wallet,
} from "lucide-react";
import ServiceCatalog from "@/components/ServiceCatalog";
import { getCatalog, getSettings } from "@/lib/shop";

export const dynamic = "force-dynamic";

const PAYMENTS = ["bKash", "Nagad", "Rocket", "Bank", "Cash"];

export default async function HomePage() {
  const [settings, catalog] = await Promise.all([getSettings(), getCatalog()]);
  const whatsappDigits = settings.whatsapp?.replace(/\D/g, "");

  return (
    <div className="animate-rise">
      {/* Hero — warm, premium, human */}
      <section className="px-4 pt-4 md:pt-8">
        <div className="pattern-dots relative overflow-hidden rounded-4xl bg-deep px-6 py-9 text-cream shadow-lift md:px-12 md:py-14">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/20" />
          <div className="absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-emerald2/50" />
          <div className="relative max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-goldsoft">
              <Sparkles size={16} className="text-gold" /> আসসালামু আলাইকুম, {settings.shopName}-এ স্বাগতম
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.15] tracking-tight md:text-6xl">
              বাসা থেকেই order করুন,
              <span className="block text-goldsoft">যত্নে কাজ পৌঁছে যাবে।</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/85">
              Print, ছবি, design, CV, online form — দাম আগেই দেখুন, file পাঠান,
              আর order কোথায় আছে নিজেই tracking-এ দেখুন।
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#services" className="btn-gold inline-flex min-h-[56px] items-center px-7 text-lg">
                Service ও দাম দেখুন
              </Link>
              <Link href="/track" className="inline-flex min-h-[56px] items-center rounded-2xl bg-white/10 px-6 text-lg font-extrabold text-cream ring-1 ring-white/25 transition hover:bg-white/15">
                Order tracking
              </Link>
              {settings.phone && (
                <a href={`tel:${settings.phone}`} className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl bg-cream px-6 text-lg font-extrabold text-deep">
                  <Phone size={20} /> Call করুন
                </a>
              )}
              {whatsappDigits && (
                <a
                  href={`https://wa.me/${whatsappDigits.startsWith("880") ? whatsappDigits : "880" + whatsappDigits.replace(/^0/, "")}`}
                  target="_blank" rel="noreferrer"
                  className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl bg-[#128C4B] px-6 text-lg font-extrabold text-white"
                >
                  <MessageCircle size={20} /> WhatsApp
                </a>
              )}
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-cream/85">
              <span className="inline-flex items-center gap-2"><Clock size={18} className="text-gold" /> {settings.openingHours}</span>
              {settings.address && (
                <span className="inline-flex items-center gap-2"><MapPin size={18} className="text-gold" /> {settings.address}</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Trust points — honest, no fake numbers */}
      <section className="grid gap-3 px-4 pt-5 sm:grid-cols-3">
        {[
          { icon: HandHeart, title: "যত্ন করে কাজ", text: "প্রতিটা order মন দিয়ে, পরিষ্কারভাবে করে দেওয়া হয়।" },
          { icon: BadgeCheck, title: "দাম আগেই জানা", text: "Order-এর আগেই মোট দাম দেখতে পাবেন, লুকানো খরচ নেই।" },
          { icon: PackageCheck, title: "Order tracking", text: "Code দিয়ে যেকোনো সময় দেখুন কাজ কতদূর এগোলো।" },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="card flex gap-4 !p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-goldsoft/60 text-emerald2">
              <Icon size={24} />
            </span>
            <span>
              <span className="block text-lg font-extrabold text-deep">{title}</span>
              <span className="mt-0.5 block leading-relaxed text-gray-600">{text}</span>
            </span>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="px-4 pt-10">
        <h2 className="text-center text-2xl font-extrabold text-deep md:text-3xl">কীভাবে order করবেন?</h2>
        <p className="mt-1 text-center text-gray-600">মাত্র ৩টা সহজ ধাপ</p>
        <div className="mx-auto mt-6 grid max-w-4xl gap-3 md:grid-cols-3">
          {[
            { icon: MousePointerClick, step: "১", title: "Service বেছে নিন", text: "দাম দেখে পছন্দের service-এ Order চাপুন।" },
            { icon: Wallet, step: "২", title: "তথ্য ও payment দিন", text: "নাম, মোবাইল আর file দিন। bKash/Nagad/Rocket/Bank/Cash — যেটা সুবিধা।" },
            { icon: PackageCheck, step: "৩", title: "Ready হলে নিন", text: "Tracking-এ Ready দেখলে দোকান থেকে নিন, বা delivery নিন।" },
          ].map(({ icon: Icon, step, title, text }) => (
            <div key={step} className="card relative overflow-hidden text-center !p-6">
              <span className="absolute right-4 top-2 text-6xl font-extrabold text-sand">{step}</span>
              <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-deep text-goldsoft shadow-soft">
                <Icon size={27} />
              </span>
              <h3 className="relative mt-3 text-lg font-extrabold text-deep">{title}</h3>
              <p className="relative mt-1 leading-relaxed text-gray-600">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-bold text-gray-600">
            <ShieldCheck size={18} className="text-emerald2" /> Payment নেওয়া হয়:
          </span>
          {PAYMENTS.map((p) => (
            <span key={p} className="rounded-full border border-[#E4D8BE] bg-white px-4 py-2 font-extrabold text-deep shadow-sm">{p}</span>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 px-4 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-deep md:text-3xl">সব service ও দাম</h2>
            <p className="mt-1 text-gray-600">পছন্দের service-এ Order চাপলেই হবে।</p>
          </div>
          <span className="rounded-full bg-emerald2/10 px-4 py-2 font-extrabold text-emerald2">
            {catalog.services.length}টি service
          </span>
        </div>
        <div className="mt-5">
          <ServiceCatalog services={catalog.services} />
        </div>
      </section>

      {/* Friendly closing */}
      <section className="px-4 pt-12">
        <div className="pattern-dots rounded-4xl bg-deep px-6 py-9 text-center text-cream shadow-lift md:py-12">
          <p className="text-4xl">🤝</p>
          <h2 className="mt-3 text-2xl font-extrabold md:text-3xl">কিছু বুঝতে অসুবিধা হলে চিন্তা নেই</h2>
          <p className="mx-auto mt-2 max-w-xl text-lg leading-relaxed text-cream/85">
            দোকানে এসে বা call করে বললেই আমরা বুঝিয়ে দেব। আপনার কাজটা সহজ করাই আমাদের কাজ।
          </p>
          <Link href="/order" className="btn-gold mt-6 inline-flex min-h-[56px] items-center px-8 text-lg">
            এখনই order করুন
          </Link>
        </div>
      </section>
    </div>
  );
}
