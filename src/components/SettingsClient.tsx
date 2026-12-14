"use client";

import Link from "next/link";
import { Clock, Download, Heart, Languages, MapPin, Wallet } from "lucide-react";
import type { CatalogService } from "@/lib/shop";
import { useApp } from "./AppProvider";
import ServiceCard from "./ServiceCard";
import ShareButton from "./ShareButton";

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Languages;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-5 rounded-3xl border border-line bg-white p-6 md:p-7">
      <h2 className="flex items-center gap-3 text-[22px] font-bold text-ink">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Icon size={20} />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function SettingsClient({ services }: { services: CatalogService[] }) {
  const { lang, setLang, t, favourites, ready, canInstall, installApp } = useApp();
  const favServices = services.filter((s) => favourites.includes(s.id));

  const langBtn = (active: boolean) =>
    `min-h-[56px] flex-1 rounded-full border text-lg font-bold transition active:scale-[0.98] ${
      active
        ? "border-primary bg-primary text-white"
        : "border-line bg-white text-body hover:border-primary hover:text-primary"
    }`;

  return (
    <div className="animate-rise mx-auto w-full max-w-6xl px-5 pt-10 md:px-10 md:pt-14">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <p><span className="kicker">Print · Rangpur</span></p>
          <h1 className="mt-5 text-[38px] font-bold leading-tight text-ink md:text-[48px]">
            {t("settingsTitle")}
          </h1>
          <p className="mt-2 text-[17px] text-body">{t("settingsSubtitle")}</p>
        </div>

        <Section icon={Languages} title={t("language")}>
          <p className="mt-3 text-muted">{t("languageText")}</p>
          <div className="mt-4 flex gap-3">
            <button type="button" aria-pressed={lang === "bn"} onClick={() => setLang("bn")} className={langBtn(lang === "bn")}>
              বাংলা
            </button>
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={langBtn(lang === "en")}>
              English
            </button>
          </div>
        </Section>

        <Section icon={Heart} title={t("favTitle")}>
          {ready && favServices.length > 0 ? (
            <div className="mt-2">
              {favServices.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          ) : (
            <div className="mt-3">
              <p className="text-muted">{t("favSettingsEmpty")}</p>
              <Link href="/#services" className="btn-primary mt-4 min-h-[50px] px-6">
                {t("seeAllServices")}
              </Link>
            </div>
          )}
        </Section>

        <Section icon={Download} title={t("installTitle")}>
          <p className="mt-3 text-muted">{t("installText")}</p>
          {canInstall ? (
            <button type="button" onClick={installApp} className="btn-primary mt-4 min-h-[52px] px-6">
              <Download size={19} /> {t("installBtn")}
            </button>
          ) : (
            <p className="mt-3 rounded-2xl bg-surface px-4 py-3 font-medium text-body">
              {t("installHint")}
            </p>
          )}
        </Section>

        <Section icon={MapPin} title={t("aboutTitle")}>
          <dl className="mt-2">
            {[
              { icon: MapPin, k: t("area"), v: "Rangpur" },
              { icon: Clock, k: t("openHours"), v: t("hours") },
              { icon: Wallet, k: t("paymentMethods"), v: "bKash · Nagad · Rocket · Bank · Cash" },
            ].map((row) => (
              <div key={row.k} className="flex items-center gap-3 border-b border-line py-4 last:border-b-0">
                <row.icon size={19} className="shrink-0 text-primary" />
                <dt className="text-muted">{row.k}</dt>
                <dd className="ml-auto text-right font-bold text-ink">{row.v}</dd>
              </div>
            ))}
          </dl>
          <ShareButton label={t("shareShop")} className="btn-primary mt-5 min-h-[52px] w-full px-6 sm:w-auto" />
        </Section>
      </div>
    </div>
  );
}
