"use client";

import { useMemo, useState } from "react";
import { Heart, History, Search, Sparkles, X } from "lucide-react";
import { categoryLabel, categoryStyle } from "@/lib/category-meta";
import { CATEGORIES } from "@/lib/format";
import { num } from "@/lib/i18n";
import { matchesService } from "@/lib/search";
import type { CatalogService } from "@/lib/shop";
import { useApp } from "./AppProvider";
import PrintCalculator from "./PrintCalculator";
import ServiceCard, { CATEGORY_ICONS } from "./ServiceCard";

const POPULAR_BN = ["Passport ছবি", "CV", "Print", "Photocopy", "Online form", "Ticket"];
const POPULAR_EN = ["Passport photo", "CV", "Print", "Photocopy", "Online form", "Ticket"];

export default function ServiceCatalog({
  services,
  shopName,
  address,
  openingHours,
}: {
  services: CatalogService[];
  shopName: string;
  address: string;
  openingHours: string;
}) {
  const { lang, t, favourites, recent, ready } = useApp();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("ALL");

  const filtered = useMemo(
    () =>
      services.filter(
        (s) =>
          (cat === "ALL" || s.category === cat || (cat === "FAV" && favourites.includes(s.id))) &&
          matchesService(s, query, categoryLabel(s.category, "bn")),
      ),
    [services, query, cat, favourites],
  );
  const searching = query.trim() !== "" || cat !== "ALL";
  const favServices = services.filter((s) => favourites.includes(s.id));
  const recentServices = recent
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is CatalogService => Boolean(s));

  function jumpToServices() {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function pickCategory(c: string) {
    setCat(c);
    jumpToServices();
  }

  const hours = lang === "en" ? t("hours") : openingHours;

  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section className="animate-rise relative mt-4 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1E1B4B] via-[#4338CA] to-[#9333EA] shadow-lift md:mt-6">
        <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-amber-400/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="relative grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[1.15fr_1fr] md:p-10">
          <div>
            <p className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-white">
              <Sparkles size={15} className="text-amber-300" />
              {shopName} · {address}
            </p>
            <h1 className="mt-4 text-[34px] font-bold leading-[1.14] tracking-tight text-white sm:text-[38px] md:text-[56px] md:leading-[1.08]">
              {t("heroTitle1")}
              <span className="block bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200 bg-clip-text text-transparent">
                {t("heroTitle2")}
              </span>
            </h1>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-indigo-100 md:text-lg">
              {t("heroText")}
            </p>

            <div className="relative mt-6 max-w-xl">
              <Search className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={21} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") jumpToServices(); }}
                placeholder={t("searchPlaceholder")}
                className="w-full rounded-full border border-white/60 bg-white/95 py-4 pl-[52px] pr-12 text-[16px] text-ink shadow-lift outline-none transition placeholder:text-faint focus:ring-4 focus:ring-amber-300/60"
                aria-label={t("searchLabel")}
                type="search"
              />
              {query && (
                <button
                  type="button" aria-label={t("clearSearch")}
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-ink active:scale-95"
                >
                  <X size={18} />
                </button>
              )}
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-indigo-200">{t("popular")}</span>
              {(lang === "en" ? POPULAR_EN : POPULAR_BN).map((term) => (
                <button
                  key={term} type="button"
                  onClick={() => { setQuery(term); setCat("ALL"); jumpToServices(); }}
                  className="glass rounded-full px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-white/25 active:scale-[0.97]"
                >
                  {term}
                </button>
              ))}
            </div>

            <dl className="mt-7 grid max-w-xl grid-cols-3 gap-3">
              {[
                { v: `${num(lang, services.length)}${lang === "bn" ? "টি" : ""}`, l: t("servicesCount") },
                { v: hours, l: t("openEveryDay") },
                { v: address, l: t("pickupOrDelivery") },
              ].map((s) => (
                <div key={s.l} className="glass rounded-2xl px-3 py-3 sm:px-3.5">
                  <dd className="text-[14px] font-bold leading-snug tracking-tight text-white sm:text-lg">{s.v}</dd>
                  <dd className="mt-0.5 text-[11px] font-medium leading-snug text-indigo-200 sm:text-xs">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative hidden md:block">
            <div className="absolute -inset-3 rotate-2 rounded-[32px] bg-gradient-to-br from-amber-400/70 to-orange-500/40" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/hero.jpg"
              alt="Easy Store"
              className="animate-floaty relative aspect-[4/3.4] w-full rounded-[28px] object-cover object-[70%_center] shadow-lift"
            />
            <p className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-sm font-bold text-white">
              {t("hours")} · {address}
            </p>
          </div>
        </div>
        {/* Mobile photo strip */}
        <div className="relative px-6 pb-6 md:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/hero.jpg"
            alt="Easy Store"
            className="aspect-[16/8] w-full rounded-3xl object-cover object-[70%_center] shadow-lift"
          />
        </div>
      </section>

      {/* ---------- Categories ---------- */}
      <section className="pt-10 md:pt-14">
        <h2 className="text-[26px] font-bold tracking-tight text-ink md:text-4xl">{t("categoriesTitle")}</h2>
        <p className="mt-1.5 text-muted">{t("categoriesText")}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
          {CATEGORIES.map((category) => {
            const style = categoryStyle(category);
            const Icon = CATEGORY_ICONS[category];
            const count = services.filter((s) => s.category === category).length;
            return (
              <button
                key={category} type="button"
                onClick={() => pickCategory(category)}
                className={`group rounded-3xl border border-white/80 ${style.tint} p-4 text-left shadow-card backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-lift active:scale-[0.98] md:p-5`}
              >
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${style.gradient} text-white shadow-card transition group-hover:scale-110`}>
                  {Icon && <Icon size={22} />}
                </span>
                <span className="mt-3 block text-[16px] font-bold leading-snug text-ink">
                  {categoryLabel(category, lang)}
                </span>
                <span className={`mt-0.5 block text-sm font-semibold ${style.text}`}>
                  {num(lang, count)}{t("serviceCountSuffix")}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ---------- Favourites + Recent ---------- */}
      {ready && favServices.length > 0 && (
        <section className="pt-10">
          <h2 className="flex items-center gap-2 text-[22px] font-bold tracking-tight text-ink">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-500 text-white shadow-card">
              <Heart size={18} fill="currentColor" />
            </span>
            {t("favTitle")}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {favServices.map((s) => <ServiceCard key={s.id} service={s} />)}
          </div>
        </section>
      )}
      {ready && recentServices.length > 0 && (
        <section className="pt-10">
          <h2 className="flex items-center gap-2 text-[22px] font-bold tracking-tight text-ink">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-card">
              <History size={18} />
            </span>
            {t("recentTitle")}
          </h2>
          <p className="mt-1 text-sm text-muted">{t("recentText")}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {recentServices.map((s) => <ServiceCard key={s.id} service={s} />)}
          </div>
        </section>
      )}

      {/* ---------- Calculator ---------- */}
      <section className="pt-10 md:pt-12">
        <PrintCalculator services={services} />
      </section>

      {/* ---------- Services ---------- */}
      <section id="services" className="scroll-mt-24 pt-12 md:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-[26px] font-bold tracking-tight text-ink md:text-4xl">{t("allServices")}</h2>
          <p className="pb-1 text-[15px] font-semibold text-primary">
            {searching
              ? `${num(lang, filtered.length)}${t("foundCount")}`
              : `${num(lang, services.length)}${t("serviceCountSuffix")}`}
          </p>
        </div>

        <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1.5 md:mx-0 md:flex-wrap md:px-0">
          <button type="button" onClick={() => setCat("ALL")} aria-pressed={cat === "ALL"}
            className={`chip ${cat === "ALL" ? "chip-active" : ""}`}>
            {t("all")}
          </button>
          {ready && favServices.length > 0 && (
            <button type="button" onClick={() => setCat("FAV")} aria-pressed={cat === "FAV"}
              className={`chip inline-flex items-center gap-1.5 ${cat === "FAV" ? "chip-active" : ""}`}>
              <Heart size={15} fill="currentColor" /> {t("favourites")}
            </button>
          )}
          {CATEGORIES.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`chip ${cat === c ? "chip-active" : ""}`}>
              {categoryLabel(c, lang)}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-[28px] border border-white/80 bg-white/70 px-5 py-14 text-center shadow-card backdrop-blur">
            <p className="text-lg font-bold text-ink">{t("notFoundTitle")}</p>
            <p className="mt-1 text-muted">{t("notFoundText")}</p>
            <button type="button" className="btn-primary mt-5" onClick={() => { setQuery(""); setCat("ALL"); }}>
              {t("seeAllServices")}
            </button>
          </div>
        ) : (
          CATEGORIES.map((category) => {
            const list = filtered.filter((s) => s.category === category);
            if (list.length === 0) return null;
            const style = categoryStyle(category);
            const Icon = CATEGORY_ICONS[category];
            return (
              <section key={category} id={`cat-${category}`} className="mt-9 scroll-mt-24">
                <h3 className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${style.gradient} text-white shadow-soft`}>
                    {Icon && <Icon size={16} />}
                  </span>
                  {categoryLabel(category, lang)}
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {list.map((s) => <ServiceCard key={s.id} service={s} />)}
                </div>
              </section>
            );
          })
        )}
      </section>
    </div>
  );
}
