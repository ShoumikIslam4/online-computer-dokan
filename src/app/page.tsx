import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import ServiceCatalog from "@/components/ServiceCatalog";
import { getCatalog, getSettings } from "@/lib/shop";

export const dynamic = "force-dynamic";

const PAYMENTS = ["bKash", "Nagad", "Rocket", "Bank", "Cash"];

const TOOLS = [
  {
    href: "/tools#passport",
    title: "Passport ছবি বানান",
    text: "নিজের ছবি থেকে print-ready ৪ copy-র sheet, ফ্রি।",
  },
  {
    href: "/tools#resize",
    title: "ছবি ছোট করুন",
    text: "Form upload-এর জন্য ছবির size কমান।",
  },
  {
    href: "/tools#cv",
    title: "CV বানান",
    text: "তথ্য লিখলেই সাজানো CV, print বা PDF।",
  },
];

export default async function HomePage() {
  const [settings, catalog] = await Promise.all([getSettings(), getCatalog()]);
  const whatsappDigits = settings.whatsapp?.replace(/\D/g, "");

  return (
    <div className="px-5 md:px-8">
      {/* Hero */}
      <section className="pt-10 md:pt-16">
        <p className="flex items-center gap-2 text-sm font-semibold text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
          {settings.shopName} · {settings.address || "Rangpur"}
        </p>
        <h1 className="mt-4 max-w-3xl text-[40px] font-bold leading-[1.12] tracking-tight text-ink md:text-[64px] md:leading-[1.08]">
          প্রিন্ট, ছবি, ফর্ম —
          <span className="block">সব কাজ এক জায়গায়।</span>
        </h1>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted md:text-lg">
          বাসা থেকেই order করুন। দাম আগেই দেখুন, file পাঠান,
          কাজ কতদূর এগোলো নিজেই দেখুন।
        </p>

        <div className="mt-7">
          <ServiceCatalog services={catalog.services}>
            {/* Honest stats + one photo */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6 md:max-w-2xl">
              <div>
                <dt className="sr-only">Service</dt>
                <dd className="text-base font-bold tracking-tight text-ink sm:text-xl md:text-2xl">
                  {String(catalog.services.length).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)])}টি
                </dd>
                <dd className="mt-0.5 text-sm text-muted">service ও দাম</dd>
              </div>
              <div>
                <dt className="sr-only">খোলার সময়</dt>
                <dd className="text-base font-bold tracking-tight text-ink sm:text-xl md:text-2xl">
                  {settings.openingHours}
                </dd>
                <dd className="mt-0.5 text-sm text-muted">প্রতিদিন খোলা</dd>
              </div>
              <div>
                <dt className="sr-only">এলাকা</dt>
                <dd className="text-base font-bold tracking-tight text-ink sm:text-xl md:text-2xl">
                  {settings.address || "Rangpur"}
                </dd>
                <dd className="mt-0.5 text-sm text-muted">দোকান থেকে নিন বা delivery</dd>
              </div>
            </dl>
            <Reveal className="mt-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/hero.jpg"
                alt="Easy Store-এ যত্ন করে print-এর কাজ হচ্ছে"
                className="aspect-[16/10] w-full rounded-[28px] object-cover object-[70%_center] md:aspect-[21/9]"
              />
            </Reveal>
          </ServiceCatalog>
        </div>
      </section>

      {/* How it works */}
      <Reveal>
        <section className="pt-16 md:pt-24">
          <h2 className="text-[26px] font-bold tracking-tight text-ink md:text-4xl">
            কীভাবে order করবেন
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
            {[
              { step: "১", title: "Service বেছে নিন", text: "দাম দেখে পছন্দের service-এ Order চাপুন।" },
              { step: "২", title: "তথ্য ও payment দিন", text: "নাম, মোবাইল আর file দিন। bKash, Nagad, Rocket, Bank বা Cash।" },
              { step: "৩", title: "Ready হলে নিন", text: "Tracking-এ Ready দেখলে দোকান থেকে নিন, বা delivery নিন।" },
            ].map(({ step, title, text }) => (
              <div key={step} className="border-t border-line pt-5">
                <p className="text-[15px] font-bold text-primary">{step}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[15px] font-medium text-muted">Payment নেওয়া হয়</span>
            {PAYMENTS.map((p) => (
              <span
                key={p}
                className="rounded-full border border-line px-4 py-1.5 text-[15px] font-semibold text-ink"
              >
                {p}
              </span>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Free tools */}
      <Reveal>
        <section className="pt-16 md:pt-24">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-[26px] font-bold tracking-tight text-ink md:text-4xl">
                ফ্রি tools
              </h2>
              <p className="mt-1.5 text-muted">
                ফোনেই কাজ হয়ে যাবে — file কোথাও upload হয় না।
              </p>
            </div>
            <Link
              href="/tools"
              className="flex items-center gap-1 pb-1 font-semibold text-primary transition hover:text-primary-dark"
            >
              সব tools <ArrowRight size={17} />
            </Link>
          </div>
          <div className="mt-6">
            {TOOLS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex items-center gap-4 border-t border-line py-5 transition hover:bg-surface active:bg-surface md:px-2"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-semibold text-ink">{tool.title}</span>
                  <span className="mt-0.5 block text-[15px] text-muted">{tool.text}</span>
                </span>
                <ArrowRight
                  size={19}
                  className="shrink-0 text-faint transition group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Help */}
      <Reveal>
        <section id="help" className="scroll-mt-24 pt-16 md:pt-24">
          <div className="border-t border-line pt-10 md:flex md:items-end md:justify-between md:gap-10">
            <div className="max-w-xl">
              <h2 className="text-[26px] font-bold tracking-tight text-ink md:text-4xl">
                কিছু বুঝতে অসুবিধা হলে চিন্তা নেই
              </h2>
              <p className="mt-2.5 text-[17px] leading-relaxed text-muted">
                দোকানে এসে বা call করে বললেই আমরা বুঝিয়ে দেব।
                আপনার কাজটা সহজ করাই আমাদের কাজ।
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
              <Link href="/order" className="btn-primary min-h-[52px] px-7 text-[16px]">
                এখনই order করুন
              </Link>
              {settings.phone && (
                <a href={`tel:${settings.phone}`} className="btn-ghost min-h-[52px] px-6 text-[16px]">
                  <Phone size={18} /> Call করুন
                </a>
              )}
              {whatsappDigits && (
                <a
                  href={`https://wa.me/${whatsappDigits.startsWith("880") ? whatsappDigits : "880" + whatsappDigits.replace(/^0/, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost min-h-[52px] px-6 text-[16px]"
                >
                  <MessageCircle size={18} /> WhatsApp
                </a>
              )}
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
