"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Heart, History, Search, X } from "lucide-react";
import { categoryLabel, categoryPhoto } from "@/lib/category-meta";
import { CATEGORIES, taka } from "@/lib/format";
import { num } from "@/lib/i18n";
import { matchesService } from "@/lib/search";
import type { CatalogService } from "@/lib/shop";
import { useApp } from "./AppProvider";
import ServiceCard, { CATEGORY_ICONS, serviceDisplayName } from "./ServiceCard";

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
  const [openCats, setOpenCats] = useState<string[]>([CATEGORIES[0]]);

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

  function jumpToServices() {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function toggleCat(category: string) {
    setOpenCats((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    );
  }

  const hours = lang === "en" ? t("hours") : openingHours;
  const pad2 = (n: number) =>
    lang === "bn" ? num(lang, n).padStart(2, "০") : String(n).padStart(2, "0");

  return (
    <div>
      {/* ---------- Hero, full width photo with centred search ---------- */}
      <section className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/hero.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(24,21,17,0.62) 0%, rgba(24,21,17,0.55) 55%, rgba(24,21,17,0.78) 100%)" }}
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-4xl px-5 py-16 text-center md:py-24">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm font-bold text-white">
            {shopName} · {address}
          </p>
          <h1 className="animate-rise mt-5 text-[38px] font-bold leading-[1.22] text-white sm:text-[48px] lg:text-[60px]">
            {t("heroTitle1")}
            <span className="block underline decoration-primary decoration-4 underline-offset-8">
              {t("heroTitle2")}
            </span>
          </h1>
          <p className="animate-rise mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-[#EDE8DF] md:text-lg">
            {t("heroText")}
          </p>

          <form
            className="animate-rise mx-auto mt-8 flex max-w-xl items-center rounded-full bg-white p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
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
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-[16px] text-ink outline-none placeholder:text-faint"
              aria-label={t("searchLabel")}
              type="search"
            />
            {query && (
              <button
                type="button"
                aria-label={t("clearSearch")}
                onClick={() => setQuery("")}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
              >
                <X size={18} />
              </button>
            )}
            <button
              type="submit"
              className="shrink-0 rounded-full bg-primary px-6 py-3 font-bold text-white transition hover:bg-primary-dark active:scale-[0.98]"
            >
              {t("searchBtn")}
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm font-semibold text-[#EDE8DF]">{t("popular")}</span>
            {(lang === "en" ? POPULAR_EN : POPULAR_BN).map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  setCat("ALL");
                  jumpToServices();
                }}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-primary-soft hover:text-primary-dark active:scale-95"
              >
                {term}
              </button>
            ))}
          </div>

          <dl className="mx-auto mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/25 pt-6 text-white">
            <div>
              <dd className="font-serif text-[24px] font-bold leading-tight">
                {num(lang, services.length)}
                {lang === "bn" ? "টি" : ""}
              </dd>
              <dt className="mt-0.5 text-[13px] text-[#EDE8DF]">{t("servicesCount")}</dt>
            </div>
            <div>
              <dd className="text-[15px] font-bold leading-snug">{hours}</dd>
              <dt className="mt-0.5 text-[13px] text-[#EDE8DF]">{t("openEveryDay")}</dt>
            </div>
            <div>
              <dd className="text-[15px] font-bold leading-snug">{address}</dd>
              <dt className="mt-0.5 text-[13px] text-[#EDE8DF]">{t("pickupOrDelivery")}</dt>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
        {/* ---------- Popular, numbered ranking cards ---------- */}
        <section className="pt-14 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-[28px] font-bold text-ink md:text-4xl">{t("popularTitle")}</h2>
            <a href="#services" className="inline-flex items-center gap-1 pb-1 font-bold text-primary transition hover:text-primary-dark">
              {t("allServices")} <ArrowRight size={16} />
            </a>
          </div>
          <div className="no-scrollbar -mx-5 mt-6 flex gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
            {popularList.map((s, i) => (
              <article
                key={s.id}
                className="flex w-[252px] shrink-0 flex-col rounded-3xl border border-line bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-serif text-[44px] font-bold leading-none text-primary">
                    {pad2(i + 1)}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={categoryPhoto(s.category)}
                    alt=""
                    aria-hidden
                    className="h-16 w-16 rounded-2xl object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.12em] text-muted">
                  {categoryLabel(s.category, lang)}
                </p>
                <h3 className="mt-1 font-serif text-[19px] font-bold leading-snug text-ink">
                  {serviceDisplayName(s, lang)}
                </h3>
                <p className="mt-auto flex items-center justify-between pt-5">
                  <span className="text-[18px] font-bold text-primary">{taka(s.price)}</span>
                  <Link
                    href={`/order?service=${encodeURIComponent(s.id)}`}
                    onClick={() => markRecent(s.id)}
                    className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark active:scale-95"
                  >
                    {t("orderShort")} <ArrowRight size={15} />
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Favourites + recent ---------- */}
        {ready && favServices.length > 0 && (
          <section className="mx-auto max-w-4xl pt-14">
            <h2 className="flex items-center justify-center gap-2.5 text-center text-[26px] font-bold text-ink">
              <Heart size={21} className="text-primary" fill="currentColor" />
              {t("favTitle")}
            </h2>
            <div className="mt-5 rounded-3xl border border-line bg-white px-5 py-1 md:px-7">
              {favServices.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </section>
        )}
        {ready && recentServices.length > 0 && (
          <section className="mx-auto max-w-4xl pt-14">
            <h2 className="flex items-center justify-center gap-2.5 text-center text-[26px] font-bold text-ink">
              <History size={21} className="text-primary" />
              {t("recentTitle")}
            </h2>
            <p className="mt-1 text-center text-sm text-muted">{t("recentText")}</p>
            <div className="mt-5 rounded-3xl border border-line bg-white px-5 py-1 md:px-7">
              {recentServices.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </section>
        )}

        {/* ---------- All services, category accordions ---------- */}
        <section id="services" className="mx-auto max-w-4xl scroll-mt-20 pt-16 md:pt-20">
          <h2 className="text-center text-[28px] font-bold text-ink md:text-4xl">{t("allServices")}</h2>
          <p className="mt-2 text-center text-[15px] font-semibold text-primary">
            {searching
              ? `${num(lang, filtered.length)}${t("foundCount")}`
              : `${num(lang, services.length)}${t("serviceCountSuffix")}`}
          </p>

          <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:justify-center md:px-0">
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
                className={`chip ${cat === tab.key ? "chip-active" : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-line bg-white px-5 py-14 text-center">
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
            <div className="mt-6 space-y-3">
              {CATEGORIES.map((category) => {
                const list = filtered.filter((s) => s.category === category);
                if (list.length === 0) return null;
                const Icon = CATEGORY_ICONS[category] || Search;
                const open = searching || openCats.includes(category);
                return (
                  <section
                    key={category}
                    id={`cat-${category}`}
                    className="scroll-mt-24 overflow-hidden rounded-3xl border border-line bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => toggleCat(category)}
                      aria-expanded={open}
                      className="flex w-full items-center gap-3.5 px-5 py-5 text-left transition hover:bg-surface/60 md:px-7"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                        <Icon size={22} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-serif text-[20px] font-bold leading-snug text-ink md:text-[22px]">
                          {categoryLabel(category, lang)}
                        </span>
                        <span className="block text-sm text-muted">
                          {num(lang, list.length)}
                          {t("serviceCountSuffix")}
                        </span>
                      </span>
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-body transition-transform duration-300 ${
                          open ? "rotate-180 border-primary text-primary" : ""
                        }`}
                      >
                        <ChevronDown size={19} />
                      </span>
                    </button>
                    <div className={`acc-body ${open ? "open" : ""}`}>
                      <div className="acc-inner">
                        <div className="border-t border-line px-5 py-1 md:px-7">
                          {list.map((s) => (
                            <ServiceCard key={s.id} service={s} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
