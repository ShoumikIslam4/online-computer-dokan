"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Heart, History, Search, X } from "lucide-react";
import { categoryLabel, categoryPhoto } from "@/lib/category-meta";
import { CATEGORIES, taka } from "@/lib/format";
import { num } from "@/lib/i18n";
import { matchesService } from "@/lib/search";
import type { CatalogService } from "@/lib/shop";
import { useApp } from "./AppProvider";
import ServiceCard, { serviceDisplayName } from "./ServiceCard";

const POPULAR_BN = ["Passport ছবি", "CV", "Print", "Photocopy", "Online form", "Ticket"];
const POPULAR_EN = ["Passport photo", "CV", "Print", "Photocopy", "Online form", "Ticket"];
const POPULAR_NAMES = [
  "Passport Size Chobi (4 copy)",
  "CV Banano",
  "Color Print",
  "Photocopy",
  "Chakrir Abedon (Job Apply)",
  "Train/Bus Ticket Kata",
  "Banner Design",
  "Windows Setup",
];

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
  const { lang, t, favourites, recent, ready, markRecent } = useApp();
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
  const popular = POPULAR_NAMES.map((n) => services.find((s) => s.name === n)).filter(
    (s): s is CatalogService => Boolean(s),
  );
  const popularList = popular.length >= 4 ? popular : services.slice(0, 8);
  const priceCard = popularList.slice(0, 4);

  function jumpToServices() {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const hours = lang === "en" ? t("hours") : openingHours;
  const pad2 = (n: number) =>
    lang === "bn" ? num(lang, n).padStart(2, "০") : String(n).padStart(2, "0");

  return (
    <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
      {/* ---------- Hero, editorial split ---------- */}
      <section className="grid items-center gap-12 pt-8 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div className="animate-rise">
          <p className="flex items-center gap-3">
            <span className="h-[2px] w-10 bg-primary" aria-hidden />
            <span className="kicker">
              {shopName} · {address}
            </span>
          </p>
          <h1 className="mt-5 text-[40px] font-bold leading-[1.18] text-ink sm:text-[48px] lg:text-[58px]">
            {t("heroTitle1")}
            <span className="block text-primary">{t("heroTitle2")}</span>
          </h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-body md:text-lg">
            {t("heroText")}
          </p>

          <form
            className="mt-7 flex max-w-xl overflow-hidden rounded-md border border-line bg-white transition focus-within:border-primary"
            onSubmit={(e) => {
              e.preventDefault();
              jumpToServices();
            }}
          >
            <span className="flex items-center pl-4 text-muted">
              <Search size={20} />
            </span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="min-w-0 flex-1 bg-transparent px-3 py-4 text-[16px] text-ink outline-none placeholder:text-faint"
              aria-label={t("searchLabel")}
              type="search"
            />
            {query && (
              <button
                type="button"
                aria-label={t("clearSearch")}
                onClick={() => setQuery("")}
                className="flex w-11 items-center justify-center text-muted transition hover:text-ink"
              >
                <X size={18} />
              </button>
            )}
            <button
              type="submit"
              className="shrink-0 bg-primary px-5 font-bold text-white transition hover:bg-primary-dark active:scale-[0.98]"
            >
              {t("searchBtn")}
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-sm font-semibold text-muted">{t("popular")}</span>
            {(lang === "en" ? POPULAR_EN : POPULAR_BN).map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  setCat("ALL");
                  jumpToServices();
                }}
                className="inline-flex items-center gap-0.5 font-medium text-body underline decoration-line underline-offset-4 transition hover:text-primary hover:decoration-primary"
              >
                {term}
                <ArrowUpRight size={14} className="text-faint" />
              </button>
            ))}
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6">
            <div>
              <dd className="font-serif text-[26px] font-bold leading-tight text-ink">
                {num(lang, services.length)}
                {lang === "bn" ? "টি" : ""}
              </dd>
              <dt className="mt-0.5 text-[13px] text-muted">{t("servicesCount")}</dt>
            </div>
            <div>
              <dd className="text-[16px] font-bold leading-snug text-ink">{hours}</dd>
              <dt className="mt-0.5 text-[13px] text-muted">{t("openEveryDay")}</dt>
            </div>
            <div>
              <dd className="text-[16px] font-bold leading-snug text-ink">{address}</dd>
              <dt className="mt-0.5 text-[13px] text-muted">{t("pickupOrDelivery")}</dt>
            </div>
          </dl>
        </div>

        <div className="relative animate-rise pb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/hero.jpg"
            alt="Easy Store"
            className="aspect-[4/3.1] w-full border border-line object-cover object-[70%_center]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/print.jpg"
            alt=""
            aria-hidden
            className="absolute -left-3 top-10 hidden aspect-square w-36 border-4 border-paper object-cover sm:block lg:-left-8 lg:w-44"
          />
          <div className="relative z-10 -mt-16 ml-auto mr-2 w-[86%] max-w-[350px] border border-line bg-white p-5">
            <p className="kicker">{t("allServices")}</p>
            <ul className="mt-2">
              {priceCard.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/order?service=${encodeURIComponent(s.id)}`}
                    onClick={() => markRecent(s.id)}
                    className="flex items-baseline gap-2 border-b border-line/70 py-2.5 last:border-b-0"
                  >
                    <span className="font-medium text-ink">{serviceDisplayName(s, lang)}</span>
                    <span className="leader" aria-hidden />
                    <span className="font-bold text-primary">{taka(s.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="#services"
              className="mt-3 inline-flex items-center gap-1 font-bold text-primary transition hover:text-primary-dark"
            >
              {t("seeAllServices")} <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Popular strip ---------- */}
      <section className="pt-16 md:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-[28px] font-bold text-ink md:text-4xl">{t("popularTitle")}</h2>
          <a href="#services" className="inline-flex items-center gap-1 pb-1 font-bold text-primary transition hover:text-primary-dark">
            {t("allServices")} <ArrowRight size={16} />
          </a>
        </div>
        <div className="no-scrollbar -mx-5 mt-6 flex gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
          {popularList.map((s) => (
            <article key={s.id} className="w-[218px] shrink-0 border border-line bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={categoryPhoto(s.category)}
                alt=""
                aria-hidden
                className="h-[126px] w-full object-cover"
                loading="lazy"
              />
              <div className="p-4">
                <p className="kicker !text-[11px]">{categoryLabel(s.category, lang)}</p>
                <h3 className="mt-1.5 font-serif text-[17px] font-bold leading-snug text-ink">
                  {serviceDisplayName(s, lang)}
                </h3>
                <p className="mt-3 flex items-baseline justify-between">
                  <span className="text-[17px] font-bold text-primary">{taka(s.price)}</span>
                  <Link
                    href={`/order?service=${encodeURIComponent(s.id)}`}
                    onClick={() => markRecent(s.id)}
                    className="inline-flex items-center gap-1 text-sm font-bold text-primary transition hover:text-primary-dark"
                  >
                    {t("orderShort")} <ArrowRight size={15} />
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Favourites + recent ---------- */}
      {ready && favServices.length > 0 && (
        <section className="pt-14">
          <h2 className="flex items-center gap-2.5 text-[24px] font-bold text-ink">
            <Heart size={20} className="text-primary" fill="currentColor" />
            {t("favTitle")}
          </h2>
          <div className="mt-3 border-t border-line">
            {favServices.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </section>
      )}
      {ready && recentServices.length > 0 && (
        <section className="pt-14">
          <h2 className="flex items-center gap-2.5 text-[24px] font-bold text-ink">
            <History size={20} className="text-primary" />
            {t("recentTitle")}
          </h2>
          <p className="mt-1 text-sm text-muted">{t("recentText")}</p>
          <div className="mt-3 border-t border-line">
            {recentServices.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </section>
      )}

      {/* ---------- Full price list ---------- */}
      <section id="services" className="scroll-mt-24 pt-16 md:pt-20 lg:scroll-mt-10">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-[28px] font-bold text-ink md:text-4xl">{t("allServices")}</h2>
          <p className="pb-1 text-[15px] font-semibold text-primary">
            {searching
              ? `${num(lang, filtered.length)}${t("foundCount")}`
              : `${num(lang, services.length)}${t("serviceCountSuffix")}`}
          </p>
        </div>

        <div className="no-scrollbar -mx-5 mt-5 flex overflow-x-auto border-b border-line px-5 md:mx-0 md:px-0">
          {[
            { key: "ALL", label: t("all") },
            ...(ready && favServices.length > 0
              ? [{ key: "FAV", label: t("favourites") }]
              : []),
            ...CATEGORIES.map((c) => ({ key: c, label: categoryLabel(c, lang) })),
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setCat(tab.key)}
              aria-pressed={cat === tab.key}
              className={`-mb-px mr-6 shrink-0 whitespace-nowrap border-b-2 py-3 text-[15px] transition ${
                cat === tab.key
                  ? "border-primary font-bold text-primary"
                  : "border-transparent font-medium text-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 border border-line bg-white px-5 py-14 text-center">
            <p className="font-serif text-xl font-bold text-ink">{t("notFoundTitle")}</p>
            <p className="mt-1 text-muted">{t("notFoundText")}</p>
            <button
              type="button"
              className="btn-primary mt-5"
              onClick={() => {
                setQuery("");
                setCat("ALL");
              }}
            >
              {t("seeAllServices")}
            </button>
          </div>
        ) : (
          CATEGORIES.map((category, ci) => {
            const list = filtered.filter((s) => s.category === category);
            if (list.length === 0) return null;
            return (
              <section key={category} id={`cat-${category}`} className="mt-12 scroll-mt-24">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-[20px] font-bold text-faint">{pad2(ci + 1)}</span>
                  <h3 className="font-serif text-[22px] font-bold text-ink sm:text-[24px]">
                    {categoryLabel(category, lang)}
                  </h3>
                  <span className="whitespace-nowrap text-sm text-muted">
                    {num(lang, list.length)}
                    {t("serviceCountSuffix")}
                  </span>
                  <span className="h-px flex-1 self-center bg-line" aria-hidden />
                </div>
                <div className="mt-2 border-t border-line">
                  {list.map((s) => (
                    <ServiceCard key={s.id} service={s} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </section>
    </div>
  );
}
