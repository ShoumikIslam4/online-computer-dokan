import Link from "next/link";
import {
  BadgeCheck, Clock, HandHeart, MapPin, MessageCircle, MousePointerClick,
  PackageCheck, Phone, ShieldCheck, Wallet,
} from "lucide-react";
import ServiceCatalog from "@/components/ServiceCatalog";
import { CATEGORY_META } from "@/lib/category-meta";
import { CATEGORIES, taka, unitLabel } from "@/lib/format";
import { getCatalog, getSettings } from "@/lib/shop";

export const dynamic = "force-dynamic";

const PAYMENTS = ["bKash", "Nagad", "Rocket", "Bank", "Cash"];

const POPULAR: { match: string; photo: string }[] = [
  { match: "Passport Size", photo: "/photos/passport.jpg" },
  { match: "Color Print", photo: "/photos/print.jpg" },
  { match: "CV Banano", photo: "/photos/typing.jpg" },
  { match: "Banner Design", photo: "/photos/design.jpg" },
  { match: "Computer Servicing", photo: "/photos/repair.jpg" },
  { match: "Chakrir Abedon", photo: "/photos/typing.jpg" },
];

export default async function HomePage() {
  const [settings, catalog] = await Promise.all([getSettings(), getCatalog()]);
  const whatsappDigits = settings.whatsapp?.replace(/\D/g, "");
  const popular = POPULAR.map((p) => ({
    ...p,
    service: catalog.services.find((s) => s.name.includes(p.match)),
  })).filter((p) => p.service);

  return (
    <div className="animate-rise">
      {/* Hero — real photo, short headline */}
      <section className="px-4 pt-4 md:pt-6">
        <div className="relative overflow-hidden rounded-3xl shadow-lift">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/hero.jpg"
            alt="Easy Store-এ যত্ন করে print-এর কাজ হচ্ছে"
            className="h-[340px] w-full object-cover object-[70%_center] md:h-[420px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/55 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white md:justify-center md:p-12">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-bold backdrop-blur">
              <HandHeart size={16} className="text-gold" />
              আসসালামু আলাইকুম, {settings.shopName}-এ স্বাগতম
            </p>
            <h1 className="mt-4 max-w-xl text-[34px] font-extrabold leading-[1.15] tracking-tight md:text-6xl">
              বাসা থেকেই order করুন,
              <span className="block text-cyan-300">যত্নে কাজ পৌঁছে যাবে।</span>
            </h1>
            <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-white/90">
              Print, ছবি, design, CV, online form — দাম আগেই দেখুন, file পাঠান,
              order কোথায় আছে নিজেই দেখুন।
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="#services" className="btn-gold inline-flex min-h-[54px] items-center px-7 text-[17px]">
                Service ও দাম দেখুন
              </Link>
              {settings.phone && (
                <a href={`tel:${settings.phone}`} className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-white px-6 text-[17px] font-extrabold text-deep">
                  <Phone size={20} className="text-emerald2" /> Call করুন
                </a>
              )}
              {whatsappDigits && (
                <a
                  href={`https://wa.me/${whatsappDigits.startsWith("880") ? whatsappDigits : "880" + whatsappDigits.replace(/^0/, "")}`}
                  target="_blank" rel="noreferrer"
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-[#128C4B] px-6 text-[17px] font-extrabold text-white"
                >
                  <MessageCircle size={20} /> WhatsApp
                </a>
              )}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 font-semibold text-white/90">
              <span className="inline-flex items-center gap-1.5"><Clock size={17} className="text-gold" /> {settings.openingHours}</span>
              {settings.address && (
                <span className="inline-flex items-center gap-1.5"><MapPin size={17} className="text-gold" /> {settings.address}</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category grid — big colourful tiles */}
      <section className="px-4 pt-7">
        <h2 className="text-[22px] font-extrabold text-deep">কী লাগবে আপনার?</h2>
        <p className="mt-0.5 text-slate-500">একটা বেছে নিলেই সেই service গুলো দেখতে পাবেন।</p>
        <div className="mt-4 grid grid-cols-3 gap-3 md:grid-cols-6">
          {CATEGORIES.map((c) => {
            const meta = CATEGORY_META[c];
            const Icon = meta.icon;
            const count = catalog.services.filter((s) => s.category === c).length;
            return (
              <Link
                key={c}
                href={`#cat-${c}`}
                className="group rounded-3xl border border-slate-100 bg-white p-4 text-center shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.97]"
              >
                <span className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${meta.tile} ${meta.iconColor}`}>
                  <Icon size={28} strokeWidth={2.2} />
                </span>
                <span className="mt-2.5 block text-[14px] font-extrabold leading-tight text-deep">{meta.bn}</span>
                <span className="mt-0.5 block text-xs font-semibold text-slate-400">{count}টি service</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular services — photo cards, horizontal scroll */}
      {popular.length > 0 && (
        <section className="pt-9">
          <div className="flex items-end justify-between px-4">
            <div>
              <h2 className="text-[22px] font-extrabold text-deep">সবচেয়ে বেশি নেওয়া হয়</h2>
              <p className="mt-0.5 text-slate-500">পাশে সরিয়ে আরও দেখুন।</p>
            </div>
            <Link href="#services" className="shrink-0 font-extrabold text-emerald2">সব দেখুন →</Link>
          </div>
          <div className="no-scrollbar mt-4 flex snap-x gap-3.5 overflow-x-auto px-4 pb-2">
            {popular.map(({ photo, service }) => (
              <article
                key={service!.id}
                className="w-[228px] shrink-0 snap-start overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt={service!.name} loading="lazy" className="h-[132px] w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-extrabold leading-snug text-deep">{service!.name}</h3>
                  {service!.description && (
                    <p className="mt-0.5 truncate text-sm text-slate-500">{service!.description}</p>
                  )}
                  <div className="mt-3 flex items-center justify-between">
                    <p className="leading-tight">
                      <span className="text-lg font-extrabold text-emerald2">{taka(service!.price)}</span>
                      {unitLabel(service!.unit) && (
                        <span className="block text-[11px] font-semibold text-slate-400">{unitLabel(service!.unit)}</span>
                      )}
                    </p>
                    <Link
                      href={`/order?service=${encodeURIComponent(service!.id)}`}
                      className="inline-flex min-h-[44px] items-center rounded-full bg-gold px-5 font-extrabold text-white shadow-gold transition active:scale-95"
                    >
                      Order
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Trust points — honest, no fake numbers */}
      <section className="grid gap-3 px-4 pt-8 sm:grid-cols-3">
        {[
          { icon: HandHeart, title: "যত্ন করে কাজ", text: "প্রতিটা order মন দিয়ে, পরিষ্কারভাবে করে দেওয়া হয়।", tile: "bg-rose-50 text-rose-500" },
          { icon: BadgeCheck, title: "দাম আগেই জানা", text: "Order-এর আগেই মোট দাম দেখতে পাবেন, লুকানো খরচ নেই।", tile: "bg-cyan-50 text-cyan-600" },
          { icon: PackageCheck, title: "Order tracking", text: "Code দিয়ে যেকোনো সময় দেখুন কাজ কতদূর এগোলো।", tile: "bg-emerald-50 text-emerald-600" },
        ].map(({ icon: Icon, title, text, tile }) => (
          <div key={title} className="card flex gap-4 !p-5">
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tile}`}>
              <Icon size={24} />
            </span>
            <span>
              <span className="block text-lg font-extrabold text-deep">{title}</span>
              <span className="mt-0.5 block leading-relaxed text-slate-500">{text}</span>
            </span>
          </div>
        ))}
      </section>

      {/* All services */}
      <section id="services" className="scroll-mt-24 px-4 pt-11">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-[22px] font-extrabold text-deep md:text-3xl">সব service ও দাম</h2>
            <p className="mt-0.5 text-slate-500">পছন্দের service-এ Order চাপলেই হবে।</p>
          </div>
          <span className="rounded-full bg-cyan-50 px-4 py-2 font-extrabold text-emerald2">
            {catalog.services.length}টি service
          </span>
        </div>
        <div className="mt-5">
          <ServiceCatalog services={catalog.services} />
        </div>
      </section>

      {/* How it works + payment */}
      <section className="px-4 pt-12">
        <h2 className="text-center text-[22px] font-extrabold text-deep md:text-3xl">কীভাবে order করবেন?</h2>
        <p className="mt-1 text-center text-slate-500">মাত্র ৩টা সহজ ধাপ</p>
        <div className="mx-auto mt-6 grid max-w-4xl gap-3 md:grid-cols-3">
          {[
            { icon: MousePointerClick, step: "১", title: "Service বেছে নিন", text: "দাম দেখে পছন্দের service-এ Order চাপুন।", tile: "bg-cyan-50 text-cyan-600" },
            { icon: Wallet, step: "২", title: "তথ্য ও payment দিন", text: "নাম, মোবাইল আর file দিন। bKash/Nagad/Rocket/Bank/Cash — যেটা সুবিধা।", tile: "bg-rose-50 text-rose-500" },
            { icon: PackageCheck, step: "৩", title: "Ready হলে নিন", text: "Tracking-এ Ready দেখলে দোকান থেকে নিন, বা delivery নিন।", tile: "bg-emerald-50 text-emerald-600" },
          ].map(({ icon: Icon, step, title, text, tile }) => (
            <div key={step} className="card relative overflow-hidden text-center !p-6">
              <span className="absolute right-4 top-1 text-6xl font-extrabold text-slate-100">{step}</span>
              <span className={`relative mx-auto flex h-14 w-14 items-center justify-center rounded-full ${tile}`}>
                <Icon size={27} />
              </span>
              <h3 className="relative mt-3 text-lg font-extrabold text-deep">{title}</h3>
              <p className="relative mt-1 leading-relaxed text-slate-500">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-bold text-slate-500">
            <ShieldCheck size={18} className="text-emerald2" /> Payment নেওয়া হয়:
          </span>
          {PAYMENTS.map((p) => (
            <span key={p} className="rounded-full border border-slate-200 bg-white px-4 py-2 font-extrabold text-deep shadow-sm">{p}</span>
          ))}
        </div>
      </section>

      {/* Friendly closing */}
      <section id="help" className="scroll-mt-24 px-4 pt-12">
        <div className="overflow-hidden rounded-3xl bg-white shadow-soft md:grid md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/design.jpg"
            alt="Easy Store-এ design-এর কাজ হচ্ছে"
            loading="lazy"
            className="h-52 w-full object-cover md:h-full"
          />
          <div className="p-7 md:p-10">
            <p className="text-3xl">🤝</p>
            <h2 className="mt-2 text-2xl font-extrabold text-deep">কিছু বুঝতে অসুবিধা হলে চিন্তা নেই</h2>
            <p className="mt-2 text-[17px] leading-relaxed text-slate-500">
              দোকানে এসে বা call করে বললেই আমরা বুঝিয়ে দেব।
              আপনার কাজটা সহজ করাই আমাদের কাজ।
            </p>
            <Link href="/order" className="btn-gold mt-6 inline-flex min-h-[54px] items-center px-8 text-[17px]">
              এখনই order করুন
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
