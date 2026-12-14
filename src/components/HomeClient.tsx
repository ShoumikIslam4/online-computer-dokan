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
  const pad2 = (n: number) =>
    lang === "bn" ? num(lang, n).padStart(2, "০") : String(n).padStart(2, "0");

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
        {/* ---------- Free tools, simple list rows ---------- */}
        <Reveal>
          <section className="pt-20 md:pt-24">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-[28px] font-bold text-ink md:text-4xl">{t("freeTools")}</h2>
                <p className="mt-1.5 text-muted">{t("freeToolsText")}</p>
              </div>
              <Link href="/tools" className="inline-flex items-center gap-1 pb-1 font-bold text-primary transition hover:text-primary-dark">
                {t("allTools")} <ArrowRight size={16} />
              </Link>
            </div>
            <ul className="mt-6 border-t border-line">
              {tools.map((tool, i) => (
                <li key={tool.href} className="border-b border-line">
                  <Link href={tool.href} className="group flex items-center gap-4 py-5">
                    <span className="font-serif text-[15px] font-bold text-faint">{pad2(i + 1)}</span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line bg-white text-ink transition group-hover:border-primary group-hover:text-primary">
                      <tool.icon size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-semibold text-ink group-hover:text-primary">
                        {tool.title}
                      </span>
                      <span className="block text-[15px] leading-relaxed text-muted">{tool.text}</span>
                    </span>
                    <ArrowRight size={19} className="shrink-0 text-faint transition group-hover:translate-x-1 group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PrintCalculator services={services} />
            </div>
          </section>
        </Reveal>

        {/* ---------- How it works, numbered timeline ---------- */}
        <Reveal>
          <section className="pt-20 md:pt-24">
            <h2 className="text-[28px] font-bold text-ink md:text-4xl">{t("howTitle")}</h2>
            <ol className="relative mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              <span className="absolute left-0 right-0 top-[22px] hidden h-px bg-line md:block" aria-hidden />
              {steps.map((s, i) => (
                <li key={s.title} className="relative">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper font-serif text-[17px] font-bold text-primary">
                    {num(lang, i + 1)}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 max-w-sm leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* ---------- Payment + shop info split ---------- */}
        <Reveal>
          <section id="help" className="scroll-mt-24 pt-20 md:pt-24">
            <h2 className="max-w-2xl text-[28px] font-bold leading-snug text-ink md:text-4xl">
              {t("helpTitle")}
            </h2>
            <p className="mt-2 max-w-2xl text-[17px] leading-relaxed text-body">{t("helpText")}</p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="border border-line bg-white p-6 md:p-8">
                <p className="kicker">{t("paymentAccepted")}</p>
                <ul className="mt-3">
                  {PAYMENTS.map((p) => (
                    <li key={p} className="flex items-baseline gap-2 border-b border-line/70 py-3 last:border-b-0">
                      <span className="font-serif text-[19px] font-bold text-ink">{p}</span>
                      <span className="leader" aria-hidden />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-line bg-white p-6 md:p-8">
                <p className="kicker">{t("shop")}</p>
                <dl className="mt-3">
                  {[
                    [t("area"), settings.address || "Rangpur"],
                    [t("openHours"), lang === "en" ? t("hours") : settings.openingHours],
                    [t("openEveryDay"), t("pickupOrDelivery")],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line/70 py-3">
                      <dt className="text-muted">{k}</dt>
                      <dd className="text-right font-semibold text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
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
