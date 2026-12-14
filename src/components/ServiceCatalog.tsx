"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Printer, Search } from "lucide-react";
import { CATEGORY_META } from "@/lib/category-meta";
import { CATEGORIES, taka, unitLabel } from "@/lib/format";
import type { CatalogService } from "@/lib/shop";


export default function ServiceCatalog({ services }: { services: CatalogService[] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("সব");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter(
      (s) =>
        (cat === "সব" || s.category === cat) &&
        (!q || s.name.toLowerCase().includes(q) || (s.description || "").toLowerCase().includes(q)),
    );
  }, [services, query, cat]);

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald2" size={22} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="কী লাগবে লিখুন — যেমন: CV, print, passport"
          className="input !rounded-full !py-4 !pl-12 !pr-4 text-[16px] shadow-soft"
          aria-label="Service খুঁজুন"
        />
      </div>

      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {["সব", ...CATEGORIES].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`chip ${cat === c ? "chip-active" : ""}`}
          >
            {c === "সব" ? "সব service" : CATEGORY_META[c]?.bn || c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card mt-5 text-center">
          <p className="text-4xl">🙂</p>
          <p className="mt-2 font-extrabold text-deep">এই নামে service পাওয়া যায়নি</p>
          <p className="mt-1 text-slate-500">অন্য শব্দে খুঁজুন, অথবা “সব service” চাপুন।</p>
          <button type="button" className="btn-gold mt-4" onClick={() => { setQuery(""); setCat("সব"); }}>
            সব service দেখুন
          </button>
        </div>
      ) : (
        CATEGORIES.map((category) => {
          const list = filtered.filter((s) => s.category === category);
          if (list.length === 0) return null;
          const meta = CATEGORY_META[category];
          const Icon = meta?.icon || Printer;
          return (
            <section key={category} id={`cat-${category}`} className="mt-8 scroll-mt-24">
              <h3 className="flex items-center gap-2.5 text-xl font-extrabold text-deep">
                <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${meta?.tile || "bg-cyan-50"} ${meta?.iconColor || "text-cyan-600"}`}>
                  <Icon size={21} />
                </span>
                {meta?.bn || category}
                <span className="text-sm font-bold text-slate-400">({list.length}টি)</span>
              </h3>
              <div className="mt-3 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft">
                {list.map((s, i) => (
                  <article
                    key={s.id}
                    className={`flex items-center gap-3.5 px-4 py-4 transition hover:bg-cyan-50/40 sm:gap-4 sm:px-5 ${
                      i > 0 ? "border-t border-slate-100" : ""
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={meta?.photo || "/photos/hero.jpg"}
                      alt=""
                      loading="lazy"
                      className="hidden h-16 w-16 shrink-0 rounded-2xl object-cover min-[420px]:block"
                    />
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl min-[420px]:hidden ${meta?.tile || "bg-cyan-50"} ${meta?.iconColor || "text-cyan-600"}`}>
                      <Icon size={23} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[16px] font-extrabold leading-snug text-deep">{s.name}</h4>
                      {s.description && (
                        <p className="mt-0.5 truncate text-sm text-slate-500">{s.description}</p>
                      )}
                      <p className="mt-1 leading-tight">
                        <span className="text-lg font-extrabold text-emerald2">{taka(s.price)}</span>
                        {unitLabel(s.unit) && (
                          <span className="ml-1.5 text-xs font-semibold text-slate-400">{unitLabel(s.unit)}</span>
                        )}
                      </p>
                    </div>
                    <Link
                      href={`/order?service=${encodeURIComponent(s.id)}`}
                      className="inline-flex min-h-[48px] shrink-0 items-center rounded-full bg-gold px-5 font-extrabold text-white shadow-gold transition hover:brightness-105 active:scale-95"
                    >
                      Order
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
