"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { categoryLabel } from "@/lib/category-meta";
import { CATEGORIES, taka, unitLabel } from "@/lib/format";
import { matchesService } from "@/lib/search";
import type { CatalogService } from "@/lib/shop";

const POPULAR_SEARCHES = ["Passport ছবি", "CV", "Print", "Photocopy", "Online form", "Ticket"];

/**
 * Hero search + instant filter + editorial service list.
 * `children` (stats + hero photo) search-er niche, list-er upore boshe —
 * jate ekta state diyei hero search theke list filter hoy.
 */
export default function ServiceCatalog({
  services,
  children,
}: {
  services: CatalogService[];
  children?: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("সব");

  const filtered = useMemo(
    () =>
      services.filter(
        (s) =>
          (cat === "সব" || s.category === cat) &&
          matchesService(s, query, categoryLabel(s.category)),
      ),
    [services, query, cat],
  );
  const searching = query.trim() !== "" || cat !== "সব";

  function jumpToServices() {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      {/* Large pill search */}
      <div className="relative max-w-xl">
        <Search
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-faint"
          size={21}
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") jumpToServices();
          }}
          placeholder="কী লাগবে? যেমন: CV, ছবি, print"
          className="w-full rounded-full border border-line bg-white py-4 pl-[52px] pr-12 text-[16px] text-ink shadow-soft outline-none transition placeholder:text-faint focus:border-primary focus:ring-4 focus:ring-primary-soft"
          aria-label="Service খুঁজুন"
          type="search"
        />
        {query && (
          <button
            type="button"
            aria-label="Search মুছুন"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-ink active:scale-95"
          >
            <X size={18} />
          </button>
        )}
      </div>
      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-faint">জনপ্রিয়:</span>
        {POPULAR_SEARCHES.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => {
              setQuery(term);
              setCat("সব");
              jumpToServices();
            }}
            className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-body transition hover:border-faint hover:text-ink active:scale-[0.97]"
          >
            {term}
          </button>
        ))}
      </div>

      {children}

      {/* Services */}
      <section id="services" className="scroll-mt-24 pt-14 md:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-[26px] font-bold tracking-tight text-ink md:text-4xl">
            সব service ও দাম
          </h2>
          <p className="pb-1 text-[15px] font-medium text-muted">
            {searching ? `${filtered.length}টি পাওয়া গেছে` : `${services.length}টি service`}
          </p>
        </div>

        <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {["সব", ...CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`chip ${cat === c ? "chip-active" : ""}`}
            >
              {c === "সব" ? "সব" : categoryLabel(c)}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 border-t border-line py-14 text-center">
            <p className="text-lg font-semibold text-ink">এই নামে service পাওয়া যায়নি</p>
            <p className="mt-1 text-muted">অন্য শব্দে খুঁজুন, অথবা সব service দেখুন।</p>
            <button
              type="button"
              className="btn-ghost mt-5"
              onClick={() => {
                setQuery("");
                setCat("সব");
              }}
            >
              সব service দেখুন
            </button>
          </div>
        ) : (
          CATEGORIES.map((category) => {
            const list = filtered.filter((s) => s.category === category);
            if (list.length === 0) return null;
            return (
              <section key={category} id={`cat-${category}`} className="mt-10 scroll-mt-24">
                <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-faint">
                  {categoryLabel(category)}
                </h3>
                <div className="mt-2 grid md:grid-cols-2 md:gap-x-14">
                  {list.map((s) => (
                    <Link
                      key={s.id}
                      href={`/order?service=${encodeURIComponent(s.id)}`}
                      className="group flex items-center gap-4 border-t border-line py-4 transition hover:bg-surface active:bg-surface md:px-2"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[16px] font-semibold leading-snug text-ink">
                          {s.name}
                        </span>
                        {s.description && (
                          <span className="mt-0.5 block truncate text-sm text-muted">
                            {s.description}
                          </span>
                        )}
                      </span>
                      <span className="shrink-0 text-right leading-tight">
                        <span className="block text-[16px] font-bold text-ink">{taka(s.price)}</span>
                        {unitLabel(s.unit) && (
                          <span className="block text-xs font-medium text-faint">
                            {unitLabel(s.unit)}
                          </span>
                        )}
                      </span>
                      <span className="flex shrink-0 items-center gap-1 text-[15px] font-semibold text-primary">
                        Order
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </span>
                    </Link>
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
