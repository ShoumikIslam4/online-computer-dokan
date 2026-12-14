"use client";

import Link from "next/link";
import {
  ArrowRight, Calculator, Camera, FileImage, FileText, MessageCircle, Phone, QrCode, ScanFace,
} from "lucide-react";
import type { ShopSettings } from "@/lib/format";
import type { CatalogService } from "@/lib/shop";
import { useApp } from "./AppProvider";
import Reveal from "./Reveal";
import ServiceCatalog from "./ServiceCatalog";

const PAYMENTS = ["bKash", "Nagad", "Rocket", "Bank", "Cash"];
const PAY_CLS = [
  "bg-pink-100 text-pink-700",
  "bg-orange-100 text-orange-700",
  "bg-violet-100 text-violet-700",
  "bg-sky-100 text-sky-700",
  "bg-emerald-100 text-emerald-700",
];

export default function HomeClient({
  services,
  settings,
}: {
  services: CatalogService[];
  settings: ShopSettings;
}) {
  const { t, lang } = useApp();
  const whatsappDigits = settings.whatsapp?.replace(/\D/g, "");

  const tools = [
    { href: "/tools#passport", icon: ScanFace, cls: "from-indigo-500 to-violet-600", title: t("toolPassport"), text: t("toolPassportText") },
    { href: "/tools#resize", icon: FileImage, cls: "from-amber-500 to-orange-600", title: t("toolResize"), text: t("toolResizeText") },
    { href: "/tools#cv", icon: FileText, cls: "from-emerald-500 to-teal-600", title: t("toolCv"), text: t("toolCvText") },
    { href: "/tools#qr", icon: QrCode, cls: "from-sky-500 to-blue-600", title: t("toolQr"), text: t("toolQrText") },
    { href: "/tools#pdf", icon: Camera, cls: "from-rose-500 to-red-500", title: t("toolPdf"), text: t("toolPdfText") },
    { href: "/tools#calculator", icon: Calculator, cls: "from-violet-600 to-purple-700", title: t("toolCalc"), text: t("toolCalcText") },
  ];

  const steps = [
    { n: lang === "bn" ? "১" : "1", cls: "from-indigo-500 to-violet-600", title: t("step1Title"), text: t("step1Text") },
    { n: lang === "bn" ? "২" : "2", cls: "from-amber-500 to-orange-600", title: t("step2Title"), text: t("step2Text") },
    { n: lang === "bn" ? "৩" : "3", cls: "from-emerald-500 to-teal-600", title: t("step3Title"), text: t("step3Text") },
  ];

  return (
    <div className="px-4 sm:px-5 md:px-8">
      <ServiceCatalog
        services={services}
        shopName={settings.shopName}
        address={settings.address || "Rangpur"}
        openingHours={settings.openingHours}
      />

      {/* How it works */}
      <Reveal>
        <section className="mt-14 rounded-[32px] border border-white/70 bg-gradient-to-br from-indigo-100/80 via-white/70 to-amber-50/90 p-6 shadow-card backdrop-blur md:mt-20 md:p-9">
          <h2 className="text-[26px] font-bold tracking-tight text-ink md:text-4xl">{t("howTitle")}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-card">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${s.cls} text-lg font-bold text-white shadow-card`}>
                  {s.n}
                </span>
                <h3 className="mt-3.5 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[15px] font-semibold text-body">{t("paymentAccepted")}</span>
            {PAYMENTS.map((p, i) => (
              <span key={p} className={`rounded-full px-4 py-1.5 text-[15px] font-bold shadow-soft ${PAY_CLS[i]}`}>
                {p}
              </span>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Free tools */}
      <Reveal>
        <section className="pt-14 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-[26px] font-bold tracking-tight text-ink md:text-4xl">{t("freeTools")}</h2>
              <p className="mt-1.5 text-muted">{t("freeToolsText")}</p>
            </div>
            <Link href="/tools" className="flex items-center gap-1 pb-1 font-bold text-primary transition hover:text-violet2">
              {t("allTools")} <ArrowRight size={17} />
            </Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <Link
                key={tool.href} href={tool.href}
                className="group rounded-3xl border border-white/80 bg-white/85 p-5 shadow-card backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-lift active:scale-[0.98]"
              >
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tool.cls} text-white shadow-card transition group-hover:scale-110`}>
                  <tool.icon size={22} />
                </span>
                <span className="mt-3.5 block text-[17px] font-bold text-ink">{tool.title}</span>
                <span className="mt-0.5 block text-[15px] leading-relaxed text-muted">{tool.text}</span>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Help */}
      <Reveal>
        <section id="help" className="scroll-mt-24 pt-14 md:pt-20">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#065F46] via-[#059669] to-[#0D9488] p-6 shadow-lift md:flex md:items-end md:justify-between md:gap-10 md:p-9">
            <div className="pointer-events-none absolute -right-16 -top-20 h-60 w-60 rounded-full bg-amber-300/25 blur-3xl" />
            <div className="relative max-w-xl">
              <h2 className="text-[26px] font-bold tracking-tight text-white md:text-4xl">{t("helpTitle")}</h2>
              <p className="mt-2.5 text-[17px] leading-relaxed text-emerald-50">{t("helpText")}</p>
            </div>
            <div className="relative mt-6 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
              <Link href="/order" className="btn-amber min-h-[52px] px-7 text-[16px]">
                {t("orderNowLong")}
              </Link>
              {settings.phone && (
                <a href={`tel:${settings.phone}`} className="glass inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 text-[16px] font-bold text-white transition hover:bg-white/25 active:scale-95">
                  <Phone size={18} /> {t("callNow")}
                </a>
              )}
              {whatsappDigits && (
                <a
                  href={`https://wa.me/${whatsappDigits.startsWith("880") ? whatsappDigits : "880" + whatsappDigits.replace(/^0/, "")}`}
                  target="_blank" rel="noreferrer"
                  className="glass inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 text-[16px] font-bold text-white transition hover:bg-white/25 active:scale-95"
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
