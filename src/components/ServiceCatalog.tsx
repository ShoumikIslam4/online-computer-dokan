"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, FileText, Globe, Image as ImageIcon, Printer, Search, Ticket, Wrench,
} from "lucide-react";
import { CATEGORIES, taka, unitLabel } from "@/lib/format";
import type { CatalogService } from "@/lib/shop";

const CATEGORY_ICONS: Record<string, typeof Printer> = {
  Print: Printer,
  "Photo & Design": ImageIcon,
  "Typing & Office": FileText,
  "Online Form": Globe,
  "Ticket & Bill": Ticket,
  "Computer Service": Wrench,
};
const CATEGORY_BN: Record<string, string> = {
  Print: "Print ও Photocopy",
  "Photo & Design": "ছবি ও Design",
  "Typing & Office": "Typing ও Office",
  "Online Form": "Online Form",
  "Ticket & Bill": "Ticket ও Bill",
  "Computer Service": "Computer Service",
};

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
            {c === "সব" ? "সব service" : CATEGORY_BN[c] || c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card mt-5 text-center">
          <p className="text-4xl">🙂</p>
          <p className="mt-2 font-extrabold text-deep">এই নামে service পাওয়া যায়নি</p>
          <p className="mt-1 text-gray-600">অন্য শব্দে খুঁজুন, অথবা “সব service” চাপুন।</p>
          <button type="button" className="btn-gold mt-4" onClick={() => { setQuery(""); setCat("সব"); }}>
            সব service দেখুন
          </button>
        </div>
      ) : (
        CATEGORIES.map((category) => {
          const list = filtered.filter((s) => s.category === category);
          if (list.length === 0) return null;
          const Icon = CATEGORY_ICONS[category] || Printer;
          return (
            <section key={category} className="mt-8">
              <h3 className="flex items-center gap-2.5 text-xl font-extrabold text-deep">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald2/10 text-emerald2">
                  <Icon size={21} />
                </span>
                {CATEGORY_BN[category] || category}
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((s) => (
                  <article key={s.id} className="card group flex flex-col !p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
                    <h4 className="text-[17px] font-extrabold leading-snug text-deep">{s.name}</h4>
                    {s.description && <p className="mt-1 text-sm leading-relaxed text-gray-500">{s.description}</p>}
                    <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                      <p className="leading-tight">
                        <span className="text-[22px] font-extrabold text-emerald2">{taka(s.price)}</span>
                        {unitLabel(s.unit) && <span className="block text-xs font-semibold text-gray-500">{unitLabel(s.unit)}</span>}
                      </p>
                      <Link
                        href={`/order?service=${encodeURIComponent(s.id)}`}
                        className="inline-flex min-h-[48px] items-center gap-1.5 rounded-2xl bg-deep px-4 py-3 font-extrabold text-cream shadow-soft transition group-hover:bg-emerald2 active:scale-95"
                      >
                        Order <ArrowRight size={18} />
                      </Link>
                    </div>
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
