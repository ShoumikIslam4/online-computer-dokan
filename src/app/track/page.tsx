"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { taka } from "@/lib/format";
import { PAYMENT_LABELS } from "@/lib/validate";
import StatusPill from "@/components/StatusPill";
import { useApp } from "@/components/AppProvider";
import { num } from "@/lib/i18n";

type Tracked = {
  code: string;
  serviceName: string;
  quantity: number;
  total: number;
  status: string;
  paymentMethod: string;
  paymentConfirmed: boolean;
  deliveryType: string;
  createdAt: string;
};

export default function TrackPage() {
  const { lang, t } = useApp();
  const STEPS = [
    { key: "PENDING", label: t("stepReceived") },
    { key: "PROCESSING", label: t("stepProcessing") },
    { key: "READY", label: t("stepReady") },
    { key: "DELIVERED", label: t("stepDelivered") },
  ];
  const [code, setCode] = useState("");
  const [mobile, setMobile] = useState("");
  const [order, setOrder] = useState<Tracked | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOrder(null);
    setLoading(true);
    try {
      const res = await fetch(
        `/api/track?code=${encodeURIComponent(code.trim())}&mobile=${encodeURIComponent(mobile.trim())}`,
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || t("trackNotFound"));
      setOrder(data.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("trackNotFound"));
    } finally {
      setLoading(false);
    }
  }

  const stepIndex = order ? STEPS.findIndex((s) => s.key === order.status) : -1;

  return (
    <div className="animate-rise px-4 pt-8 sm:px-5 md:px-8 md:pt-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-[32px] font-bold tracking-tight text-ink md:text-4xl">
          {t("trackTitle")}
        </h1>
        <p className="mt-1.5 text-muted">{t("trackSubtitle")}</p>

        <form
          onSubmit={onSubmit}
          className="mt-7 space-y-5 rounded-[28px] border border-white/80 bg-white/85 p-5 shadow-card backdrop-blur md:p-7"
        >
          <div>
            <label className="label" htmlFor="code">{t("orderCode")}</label>
            <input
              id="code"
              className="input text-center text-lg font-bold uppercase tracking-[0.18em]"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="ORD-XXXXXX"
              required
            />
          </div>
          <div>
            <label className="label" htmlFor="mobile">{t("mobile")}</label>
            <input
              id="mobile"
              className="input text-center text-lg font-semibold"
              inputMode="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="01XXXXXXXXX"
              required
            />
          </div>
          {error && (
            <p className="rounded-2xl bg-red-50 px-4 py-3.5 font-semibold text-red-600">{error}</p>
          )}
          <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-[16px]">
            {loading ? t("searching") : t("seeStatus")}
          </button>
          <p className="text-center text-sm text-muted">
            {t("trackHint")}
          </p>
        </form>

        {order && (
          <div className="animate-pop mt-4 rounded-[28px] border border-white/80 bg-white/85 p-5 shadow-card backdrop-blur md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xl font-bold tracking-wide text-ink">{order.code}</span>
              <StatusPill status={order.status} />
            </div>

            {order.status === "READY" && (
              <p className="mt-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3.5 text-center text-[16px] font-bold text-white shadow-card">
                {t("readyMsg")}
              </p>
            )}
            {order.status === "CANCELLED" && (
              <p className="mt-5 rounded-2xl bg-red-50 px-4 py-3.5 text-center font-semibold text-red-600">
                {t("cancelledMsg")}
              </p>
            )}

            <dl className="mt-5">
              {[
                [t("serviceWord"), `${order.serviceName} × ${order.quantity}`],
                [t("total"), taka(order.total)],
                [
                  t("paymentWord"),
                  `${PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod} — ${
                    order.paymentConfirmed ? t("confirmed") : t("confirmPending")
                  }`,
                ],
                [
                  t("receiveType"),
                  order.deliveryType === "delivery" ? t("willDeliver") : t("pickupFromShop"),
                ],
              ].map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex justify-between gap-4 py-3 ${i > 0 ? "border-t border-line" : ""}`}
                >
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>

            {order.status !== "CANCELLED" && (
              <ol className="mt-7">
                {STEPS.map((s, i) => {
                  const doneStep = i < stepIndex;
                  const current = i === stepIndex;
                  return (
                    <li key={s.key} className="relative flex gap-4 pb-7 last:pb-0">
                      {i < STEPS.length - 1 && (
                        <span
                          className={`absolute left-[13px] top-8 h-[calc(100%-28px)] w-px ${
                            doneStep ? "bg-gradient-to-b from-emerald-500 to-teal-500" : "bg-line"
                          }`}
                          aria-hidden
                        />
                      )}
                      <span
                        className={`relative flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                          doneStep
                            ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-card"
                            : current
                              ? "border-2 border-primary bg-white text-primary"
                              : "border border-line bg-white text-faint"
                        }`}
                      >
                        {doneStep ? <Check size={15} strokeWidth={3} /> : num(lang, i + 1)}
                      </span>
                      <span
                        className={`pt-0.5 text-[16px] ${
                          current
                            ? "font-bold text-ink"
                            : doneStep
                              ? "font-medium text-body"
                              : "font-medium text-faint"
                        }`}
                      >
                        {s.label}
                        {current && (
                          <span className="ml-2 text-sm font-semibold text-primary">
                            {t("nowHere")}
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        )}

        <p className="mt-8 text-center text-muted">
          {t("newOrderQ")}{" "}
          <Link href="/order" className="font-bold text-primary hover:text-violet2">
            {t("tapHere")}
          </Link>
        </p>
      </div>
    </div>
  );
}
