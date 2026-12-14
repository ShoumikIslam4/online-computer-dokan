"use client";

import Link from "next/link";
import {
  ArrowRight, Calculator, Camera, FileImage, FileText, MessageCircle, Phone, QrCode, ScanFace,
} from "lucide-react";
import type { ShopSettings } from "@/lib/format";
import type { CatalogService } from "@/lib/shop";
import { num } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import PrintCalculator from "./PrintCalculator";
import Reveal from "./Reveal";
import ServiceCatalog from "./ServiceCatalog";

const PAYMENTS = ["bKash", "Nagad", "Rocket", "Bank", "Cash"];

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
    { href: "/tools#passport", icon: ScanFace, title: t("toolPassport"), text: t("toolPassportText") },
    { href: "/tools#resize", icon: FileImage, title: t("toolResize"), text: t("toolResizeText") },
    { href: "/tools#cv", icon: FileText, title: t("toolCv"), text: t("toolCvText") },
    { href: "/tools#qr", icon: QrCode, title: t("toolQr"), text: t("toolQrText") },
    { href: "/tools#pdf", icon: Camera, title: t("toolPdf"), text: t("toolPdfText") },
    { href: "/tools#calculator", icon: Calculator, title: t("toolCalc"), text: t("toolCalcText") },
  ];

  const steps = [
    { title: t("step1Title"), text: t("step1Text") },
    { title: t("step2Title"), text: t("step2Text") },
    { title: t("step3Title"), text: t("step3Text") },
  ];

  return (
    <div>
      <ServiceCatalog
        services={services}
        shopName={settings.shopName}
        address={settings.address || "Rangpur"}
        openingHours={settings.openingHours}
      />

      <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
        {/* ---------- Free tools, two column tile grid ---------- */}
        <Reveal>
          <section className="pt-20 md:pt-24">
            <h2 className="text-center text-[28px] font-bold text-ink md:text-4xl">{t("freeTools")}</h2>
            <p className="mt-2 text-center text-muted">{t("freeToolsText")}</p>
            <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
              {tools.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group rounded-3xl border border-line bg-white p-5 transition hover:border-primary active:scale-[0.98] md:p-6"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-white">
                    <tool.icon size={27} />
                  </span>
                  <span className="mt-4 block text-[17px] font-bold leading-snug text-ink group-hover:text-primary">
                    {tool.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{tool.text}</span>
                </Link>
              ))}
            </div>
            <p className="mt-6 text-center">
              <Link href="/tools" className="inline-flex items-center gap-1 font-bold text-primary transition hover:text-primary-dark">
                {t("allTools")} <ArrowRight size={16} />
              </Link>
            </p>
            <div className="mx-auto mt-8 max-w-4xl">
              <PrintCalculator services={services} />
            </div>
          </section>
        </Reveal>

        {/* ---------- How it works, vertical steps with connecting line ---------- */}
        <Reveal>
          <section className="pt-20 md:pt-24">
            <h2 className="text-center text-[28px] font-bold text-ink md:text-4xl">{t("howTitle")}</h2>
            <ol className="relative mx-auto mt-10 max-w-2xl">
              <span className="absolute bottom-6 left-[27px] top-6 w-[2px] bg-line" aria-hidden />
              {steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-5 pb-10 last:pb-0">
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-[22px] font-bold text-white">
                    {num(lang, i + 1)}
                  </span>
                  <span className="rounded-3xl border border-line bg-white px-6 py-5">
                    <span className="block text-lg font-bold text-ink">{s.title}</span>
                    <span className="mt-1 block leading-relaxed text-muted">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* ---------- Payment + shop info ---------- */}
        <Reveal>
          <section id="help" className="scroll-mt-24 pt-20 md:pt-24">
            <h2 className="mx-auto max-w-2xl text-center text-[28px] font-bold leading-snug text-ink md:text-4xl">
              {t("helpTitle")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-center text-[17px] leading-relaxed text-body">{t("helpText")}</p>

            <div className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-line bg-white p-6 text-center md:p-8">
                <p className="kicker">{t("paymentAccepted")}</p>
                <p className="mt-5 flex flex-wrap justify-center gap-2">
                  {PAYMENTS.map((p) => (
                    <span key={p} className="rounded-full bg-surface px-4 py-2 font-serif text-[17px] font-bold text-ink">
                      {p}
                    </span>
                  ))}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-muted">{t("trxHint")}</p>
              </div>
              <div className="rounded-3xl border border-line bg-white p-6 md:p-8">
                <p className="text-center">
                  <span className="kicker">{t("shop")}</span>
                </p>
                <dl className="mt-4">
                  {[
                    [t("area"), settings.address || "Rangpur"],
                    [t("openHours"), lang === "en" ? t("hours") : settings.openingHours],
                    [t("openEveryDay"), t("pickupOrDelivery")],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-b-0">
                      <dt className="text-muted">{k}</dt>
                      <dd className="text-right font-semibold text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link href="/order" className="btn-primary min-h-[50px] px-6">
                    {t("orderNowLong")}
                  </Link>
                  {settings.phone && (
                    <a href={`tel:${settings.phone}`} className="btn-ghost min-h-[50px] px-6">
                      <Phone size={18} /> {t("callNow")}
                    </a>
                  )}
                  {whatsappDigits && (
                    <a
                      href={`https://wa.me/${whatsappDigits.startsWith("880") ? whatsappDigits : "880" + whatsappDigits.replace(/^0/, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost min-h-[50px] px-6"
                    >
                      <MessageCircle size={18} /> WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
