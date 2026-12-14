"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { taka } from "@/lib/format";
import { num } from "@/lib/i18n";
import { printCost, printPriceFor, type PrintKind } from "@/lib/prefs";
import type { CatalogService } from "@/lib/shop";
import { useApp } from "./AppProvider";

const KINDS: { kind: PrintKind; labelKey: "calcBw" | "calcColor" | "calcCopy" }[] = [
  { kind: "bw", labelKey: "calcBw" },
  { kind: "color", labelKey: "calcColor" },
  { kind: "copy", labelKey: "calcCopy" },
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
          className="flex h-12 w-10 shrink-0 sm:w-12 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-primary hover:text-primary active:scale-95"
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
          className="flex h-12 w-10 shrink-0 sm:w-12 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-dark active:scale-95"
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
    <div className="rounded-3xl border border-line bg-white p-5 md:p-7">
      <h3 className="font-serif text-xl font-bold text-ink">{t("calcTitle")}</h3>
      <p className="mt-0.5 text-sm text-muted">{t("calcText")}</p>

      <span className="label mt-6">{t("calcType")}</span>
      <div className="grid grid-cols-3 gap-2">
        {KINDS.map(({ kind: k, labelKey }) => {
          const p = printPriceFor(services, k);
          const active = kind === k;
          return (
            <button
              key={k} type="button" aria-pressed={active}
              onClick={() => setKind(k)}
              className={`min-h-[58px] rounded-2xl border px-2 py-2 text-sm font-bold leading-tight transition active:scale-95 ${
                active
                  ? "border-primary bg-primary text-white"
                  : "border-line bg-white text-body hover:border-primary hover:text-primary"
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

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-muted">
            {t("calcTotal")} · {num(lang, pages)} × {num(lang, copies)}
          </p>
          <p className="font-serif text-[30px] font-bold leading-tight text-primary">{taka(total)}</p>
        </div>
        {found && (
          <Link
            href={`/order?service=${encodeURIComponent(found.id)}&qty=${qty}`}
            onClick={() => markRecent(found.id)}
            className="btn-primary min-h-[52px] shrink-0 px-6"
          >
            {t("calcOrder")}
          </Link>
        )}
      </div>
    </div>
  );
}
