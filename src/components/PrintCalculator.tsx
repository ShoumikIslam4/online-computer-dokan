"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, Minus, Plus } from "lucide-react";
import { taka } from "@/lib/format";
import { num } from "@/lib/i18n";
import { printCost, printPriceFor, type PrintKind } from "@/lib/prefs";
import type { CatalogService } from "@/lib/shop";
import { useApp } from "./AppProvider";

const KINDS: { kind: PrintKind; labelKey: "calcBw" | "calcColor" | "calcCopy"; cls: string }[] = [
  { kind: "bw", labelKey: "calcBw", cls: "from-indigo-500 to-violet-600" },
  { kind: "color", labelKey: "calcColor", cls: "from-amber-500 to-orange-600" },
  { kind: "copy", labelKey: "calcCopy", cls: "from-emerald-500 to-teal-600" },
];

function Stepper({
  label, value, setValue, min, max,
}: {
  label: string; value: number; setValue: (n: number) => void; min: number; max: number;
}) {
  const { lang, t } = useApp();
  const clamp = (n: number) => Math.max(min, Math.min(max, Math.floor(n) || min));
  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button" aria-label={t("decrease")}
          onClick={() => setValue(clamp(value - 1))}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-ink shadow-soft transition hover:text-primary active:scale-90"
        >
          <Minus size={19} />
        </button>
        <input
          type="number" inputMode="numeric" min={min} max={max}
          aria-label={label}
          className="input !py-3 text-center text-lg font-bold"
          value={value}
          onChange={(e) => setValue(clamp(parseInt(e.target.value, 10)))}
        />
        <button
          type="button" aria-label={t("increase")}
          onClick={() => setValue(clamp(value + 1))}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-violet2 text-white shadow-card transition active:scale-90"
        >
          <Plus size={19} />
        </button>
      </div>
      <span className="sr-only">{num(lang, value)}</span>
    </div>
  );
}

export default function PrintCalculator({ services }: { services: CatalogService[] }) {
  const { lang, t, markRecent } = useApp();
  const [kind, setKind] = useState<PrintKind>("bw");
  const [pages, setPages] = useState(10);
  const [copies, setCopies] = useState(1);

  const found = useMemo(() => printPriceFor(services, kind), [services, kind]);
  const total = found ? printCost(found.price, pages, copies) : 0;
  const qty = Math.max(1, pages * copies);

  return (
    <div className="rounded-[28px] border border-white/70 bg-gradient-to-br from-amber-50/95 via-white/85 to-indigo-50/95 p-5 shadow-card backdrop-blur md:p-7">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-glow">
          <Calculator size={21} />
        </span>
        <div>
          <h3 className="text-lg font-bold tracking-tight text-ink">{t("calcTitle")}</h3>
          <p className="text-sm text-muted">{t("calcText")}</p>
        </div>
      </div>

      <span className="label mt-5">{t("calcType")}</span>
      <div className="grid grid-cols-3 gap-2">
        {KINDS.map(({ kind: k, labelKey, cls }) => {
          const p = printPriceFor(services, k);
          const active = kind === k;
          return (
            <button
              key={k} type="button" aria-pressed={active}
              onClick={() => setKind(k)}
              className={`min-h-[58px] rounded-2xl px-2 py-2 text-sm font-bold leading-tight transition active:scale-95 ${
                active
                  ? `bg-gradient-to-br ${cls} text-white shadow-card`
                  : "bg-white/85 text-body shadow-soft hover:text-primary"
              }`}
            >
              {t(labelKey)}
              {p && (
                <span className={`mt-0.5 block text-xs font-semibold ${active ? "text-white/85" : "text-faint"}`}>
                  {taka(p.price)} / {t("perPage")}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <Stepper label={t("calcPages")} value={pages} setValue={setPages} min={1} max={10000} />
        <Stepper label={t("calcCopies")} value={copies} setValue={setCopies} min={1} max={1000} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-3xl bg-gradient-to-r from-[#1E1B4B] to-[#6D28D9] p-4 pl-5 text-white shadow-card">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-indigo-200">
            {t("calcTotal")} · {num(lang, pages)} × {num(lang, copies)}
          </p>
          <p className="text-[28px] font-bold leading-tight tracking-tight">{taka(total)}</p>
        </div>
        {found && (
          <Link
            href={`/order?service=${encodeURIComponent(found.id)}&qty=${qty}`}
            onClick={() => markRecent(found.id)}
            className="btn-amber min-h-[52px] shrink-0 px-6"
          >
            {t("calcOrder")}
          </Link>
        )}
      </div>
    </div>
  );
}
