"use client";

import Link from "next/link";
import {
  Clock, Download, Heart, Languages, MapPin, Settings as SettingsIcon, Sparkles, Wallet,
} from "lucide-react";
import type { CatalogService } from "@/lib/shop";
import { useApp } from "./AppProvider";
import ServiceCard from "./ServiceCard";
import ShareButton from "./ShareButton";

export default function SettingsClient({ services }: { services: CatalogService[] }) {
  const { lang, setLang, t, favourites, ready, canInstall, installApp } = useApp();
  const favServices = services.filter((s) => favourites.includes(s.id));

  return (
    <div className="animate-rise px-4 pt-6 sm:px-5 md:px-8 md:pt-10">
      <div className="mx-auto max-w-3xl">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1E1B4B] via-[#4338CA] to-[#9333EA] p-6 shadow-lift md:p-9">
          <div className="pointer-events-none absolute -right-16 -top-20 h-60 w-60 rounded-full bg-amber-400/30 blur-3xl" />
          <div className="relative flex items-center gap-4">
            <span className="glass flex h-14 w-14 shrink-0 items-center justify-center rounded-3xl text-white">
              <SettingsIcon size={27} />
            </span>
            <div>
              <h1 className="text-[30px] font-bold tracking-tight text-white md:text-4xl">{t("settingsTitle")}</h1>
              <p className="mt-1 text-indigo-100">{t("settingsSubtitle")}</p>
            </div>
          </div>
        </div>

        {/* Language */}
        <section className="mt-6 rounded-[28px] border border-white/80 bg-white/85 p-5 shadow-card backdrop-blur md:p-7">
          <h2 className="flex items-center gap-2.5 text-lg font-bold text-ink">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-card">
              <Languages size={19} />
            </span>
            {t("language")}
          </h2>
          <p className="mt-2 text-muted">{t("languageText")}</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button" aria-pressed={lang === "bn"} onClick={() => setLang("bn")}
              className={`min-h-[60px] rounded-3xl text-lg font-bold transition active:scale-[0.97] ${
                lang === "bn"
                  ? "bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-card"
                  : "bg-indigo-50 text-body hover:text-primary"
              }`}
            >
              বাংলা
            </button>
            <button
              type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}
              className={`min-h-[60px] rounded-3xl text-lg font-bold transition active:scale-[0.97] ${
                lang === "en"
                  ? "bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-glow"
                  : "bg-amber-50 text-body hover:text-amber-600"
              }`}
            >
              English
            </button>
          </div>
        </section>

        {/* Favourites */}
        <section className="mt-6 rounded-[28px] border border-white/80 bg-gradient-to-br from-rose-50/90 to-white/85 p-5 shadow-card backdrop-blur md:p-7">
          <h2 className="flex items-center gap-2.5 text-lg font-bold text-ink">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-red-500 text-white shadow-card">
              <Heart size={19} fill="currentColor" />
            </span>
            {t("favTitle")}
          </h2>
          {ready && favServices.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {favServices.map((s) => <ServiceCard key={s.id} service={s} />)}
            </div>
          ) : (
            <div className="mt-3">
              <p className="text-muted">{t("favSettingsEmpty")}</p>
              <Link href="/#services" className="btn-primary mt-4 min-h-[50px] px-6">{t("seeAllServices")}</Link>
            </div>
          )}
        </section>

        {/* Install */}
        <section className="mt-6 rounded-[28px] border border-white/80 bg-gradient-to-br from-emerald-50/90 to-white/85 p-5 shadow-card backdrop-blur md:p-7">
          <h2 className="flex items-center gap-2.5 text-lg font-bold text-ink">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-card">
              <Download size={19} />
            </span>
            {t("installTitle")}
          </h2>
          <p className="mt-2 text-muted">{t("installText")}</p>
          {canInstall ? (
            <button type="button" onClick={installApp} className="btn-amber mt-4 min-h-[52px] px-6">
              <Download size={19} /> {t("installBtn")}
            </button>
          ) : (
            <p className="mt-3 rounded-2xl bg-white/80 px-4 py-3 font-medium text-body shadow-soft">{t("installHint")}</p>
          )}
        </section>

        {/* About */}
        <section className="mt-6 rounded-[28px] border border-white/80 bg-white/85 p-5 shadow-card backdrop-blur md:p-7">
          <h2 className="flex items-center gap-2.5 text-lg font-bold text-ink">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-glow">
              <Sparkles size={19} />
            </span>
            {t("aboutTitle")}
          </h2>
          <dl className="mt-4 space-y-3">
            <div className="flex items-center gap-3 rounded-2xl bg-indigo-50/80 px-4 py-3.5">
              <MapPin size={19} className="shrink-0 text-primary" />
              <dt className="font-medium text-muted">{t("area")}</dt>
              <dd className="ml-auto font-bold text-ink">Rangpur</dd>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-amber-50 px-4 py-3.5">
              <Clock size={19} className="shrink-0 text-amber-600" />
              <dt className="font-medium text-muted">{t("openHours")}</dt>
              <dd className="ml-auto font-bold text-ink">{t("hours")}</dd>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 px-4 py-3.5">
              <Wallet size={19} className="shrink-0 text-emerald-600" />
              <dt className="font-medium text-muted">{t("paymentMethods")}</dt>
              <dd className="ml-auto text-right font-bold text-ink">bKash · Nagad · Rocket · Bank · Cash</dd>
            </div>
          </dl>
          <ShareButton label={t("shareShop")} className="btn-primary mt-5 min-h-[52px] w-full px-6 sm:w-auto" />
        </section>
      </div>
    </div>
  );
}
