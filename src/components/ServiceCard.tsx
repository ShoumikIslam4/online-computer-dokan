"use client";

import Link from "next/link";
import {
  Camera, ClipboardList, Heart, Keyboard, MonitorSmartphone, Printer, Share2, Ticket,
} from "lucide-react";
import { useState } from "react";
import { categoryStyle } from "@/lib/category-meta";
import { taka, unitLabel } from "@/lib/format";
import type { CatalogService } from "@/lib/shop";
import { useApp } from "./AppProvider";

export const CATEGORY_ICONS: Record<string, typeof Printer> = {
  Print: Printer,
  "Photo & Design": Camera,
  "Typing & Office": Keyboard,
  "Online Form": ClipboardList,
  "Ticket & Bill": Ticket,
  "Computer Service": MonitorSmartphone,
};

export function serviceDisplayName(s: CatalogService, lang: "bn" | "en"): string {
  return lang === "en" ? s.nameEn || s.name : s.nameBn || s.name;
}
export function serviceDisplayDesc(s: CatalogService, lang: "bn" | "en"): string | null {
  return lang === "en" ? s.descriptionEn || s.description : s.description;
}

export default function ServiceCard({ service }: { service: CatalogService }) {
  const { lang, t, isFavourite, toggleFav, markRecent } = useApp();
  const [shared, setShared] = useState(false);
  const style = categoryStyle(service.category);
  const Icon = CATEGORY_ICONS[service.category] ?? Printer;
  const fav = isFavourite(service.id);
  const name = serviceDisplayName(service, lang);
  const desc = serviceDisplayDesc(service, lang);

  async function shareService(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/order?service=${encodeURIComponent(service.id)}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `Easy Store — ${name}`, text: `${name} — ${taka(service.price)}`, url });
      } catch { /* cancel */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch { /* ignore */ }
  }

  return (
    <div className="group relative flex w-full min-w-0 items-stretch gap-3 overflow-hidden rounded-3xl border border-white/80 bg-white/85 p-4 shadow-card backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link
        href={`/order?service=${encodeURIComponent(service.id)}`}
        onClick={() => markRecent(service.id)}
        className="flex min-w-0 flex-1 items-center gap-3.5"
      >
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${style.gradient} text-white shadow-card transition group-hover:scale-110`}>
          <Icon size={22} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[16px] font-bold leading-snug text-ink">{name}</span>
          {desc && <span className="mt-0.5 block truncate text-sm text-muted">{desc}</span>}
          <span className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[13px] font-bold ${style.badge}`}>
            {taka(service.price)}
            {unitLabel(service.unit, lang) && (
              <span className="font-semibold opacity-80">· {unitLabel(service.unit, lang)}</span>
            )}
          </span>
        </span>
      </Link>
      <span className="flex shrink-0 flex-col items-center justify-between py-0.5">
        <button
          type="button"
          onClick={() => toggleFav(service.id)}
          aria-label={fav ? t("removeFav") : t("addFav")}
          aria-pressed={fav}
          className={`flex h-9 w-9 items-center justify-center rounded-full transition active:scale-90 ${
            fav ? "bg-rose-100 text-rose-500" : "bg-surface text-faint hover:text-rose-400"
          }`}
        >
          <Heart size={18} fill={fav ? "currentColor" : "none"} />
        </button>
        <button
          type="button"
          onClick={shareService}
          aria-label={t("share")}
          className={`flex h-9 w-9 items-center justify-center rounded-full transition active:scale-90 ${
            shared ? "bg-emerald-100 text-emerald-600" : "bg-surface text-faint hover:text-primary"
          }`}
        >
          <Share2 size={16} />
        </button>
      </span>
    </div>
  );
}
