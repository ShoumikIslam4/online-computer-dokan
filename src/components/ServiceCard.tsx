"use client";

import Link from "next/link";
import {
  Camera, ClipboardList, Heart, Keyboard, MonitorSmartphone, Printer, Share2, Ticket,
} from "lucide-react";
import { useState } from "react";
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

/**
 * One clean service row inside a category accordion or a favourites
 * card: name and short line on the left, price and a green Order
 * pill on the right. Favourite heart and share stay quiet.
 */
export default function ServiceCard({ service }: { service: CatalogService }) {
  const { lang, t, isFavourite, toggleFav, markRecent } = useApp();
  const [shared, setShared] = useState(false);
  const fav = isFavourite(service.id);
  const name = serviceDisplayName(service, lang);
  const desc = serviceDisplayDesc(service, lang);
  const unit = unitLabel(service.unit, lang);
  const orderHref = `/order?service=${encodeURIComponent(service.id)}`;

  async function shareService(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}${orderHref}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `Print, ${name}`, text: `${name}, ${taka(service.price)}`, url });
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
    <div className="group flex items-center gap-2 border-b border-line py-4 last:border-b-0 sm:gap-3">
      <Link href={orderHref} onClick={() => markRecent(service.id)} className="min-w-0 flex-1">
        <span className="block text-[16px] font-semibold leading-snug text-ink group-hover:text-primary">
          {name}
        </span>
        {desc && <span className="mt-0.5 block text-sm leading-snug text-muted">{desc}</span>}
      </Link>
      <span className="shrink-0 text-right">
        <span className="block whitespace-nowrap text-[17px] font-bold leading-tight text-primary">
          {taka(service.price)}
        </span>
        {unit && <span className="block whitespace-nowrap text-xs text-muted">{unit}</span>}
      </span>
      <button
        type="button"
        onClick={() => toggleFav(service.id)}
        aria-label={fav ? t("removeFav") : t("addFav")}
        aria-pressed={fav}
        className={`flex h-10 w-8 shrink-0 items-center justify-center rounded-full transition active:scale-90 ${
          fav ? "text-primary" : "text-faint hover:text-primary"
        }`}
      >
        <Heart size={18} fill={fav ? "currentColor" : "none"} />
      </button>
      <button
        type="button"
        onClick={shareService}
        aria-label={t("share")}
        className={`hidden h-10 w-8 shrink-0 items-center justify-center rounded-full transition active:scale-90 sm:flex ${
          shared ? "text-primary" : "text-faint hover:text-primary"
        }`}
      >
        <Share2 size={16} />
      </button>
      <Link
        href={orderHref}
        onClick={() => markRecent(service.id)}
        className="shrink-0 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark active:scale-95"
      >
        {t("orderShort")}
      </Link>
    </div>
  );
}
