"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { taka } from "@/lib/format";
import { PAYMENT_LABELS } from "@/lib/validate";
import StatusPill from "@/components/StatusPill";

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

const STEPS = [
  { key: "PENDING", label: "Order পেয়েছি" },
  { key: "PROCESSING", label: "কাজ চলছে" },
  { key: "READY", label: "Ready" },
  { key: "DELIVERED", label: "Delivery হয়ে গেছে" },
];

export default function TrackPage() {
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
      if (!res.ok) throw new Error(data.error || "পাওয়া যায়নি, আবার চেষ্টা করুন");
      setOrder(data.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : "পাওয়া যায়নি, আবার চেষ্টা করুন");
    } finally {
      setLoading(false);
    }
  }

  const stepIndex = order ? STEPS.findIndex((s) => s.key === order.status) : -1;

  return (
    <div className="animate-rise px-5 pt-8 md:px-8 md:pt-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-[32px] font-bold tracking-tight text-ink md:text-4xl">
          Order Tracking
        </h1>
        <p className="mt-1.5 text-muted">আপনার কাজ কতদূর এগিয়েছে, এখানেই দেখুন।</p>

        <form
          onSubmit={onSubmit}
          className="mt-7 space-y-5 rounded-3xl border border-line bg-white p-5 md:p-7"
        >
          <div>
            <label className="label" htmlFor="code">Order code</label>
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
            <label className="label" htmlFor="mobile">মোবাইল নম্বর</label>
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
            {loading ? "খুঁজছি, একটু অপেক্ষা করুন…" : "Status দেখুন"}
          </button>
          <p className="text-center text-sm text-muted">
            Order করার পর যে code টা পেয়েছিলেন, সেটাই এখানে দিন।
          </p>
        </form>

        {order && (
          <div className="animate-pop mt-4 rounded-3xl border border-line bg-white p-5 md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xl font-bold tracking-wide text-ink">{order.code}</span>
              <StatusPill status={order.status} />
            </div>

            {order.status === "READY" && (
              <p className="mt-5 rounded-2xl bg-primary-soft px-4 py-3.5 text-center text-[16px] font-bold text-primary-dark">
                আপনার কাজ Ready — দোকান থেকে নিতে পারবেন।
              </p>
            )}
            {order.status === "CANCELLED" && (
              <p className="mt-5 rounded-2xl bg-red-50 px-4 py-3.5 text-center font-semibold text-red-600">
                এই order টা বাতিল করা হয়েছে। দরকার হলে দোকানে যোগাযোগ করুন।
              </p>
            )}

            <dl className="mt-5">
              {[
                ["Service", `${order.serviceName} × ${order.quantity}`],
                ["মোট", taka(order.total)],
                [
                  "Payment",
                  `${PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod} — ${
                    order.paymentConfirmed ? "Confirm হয়েছে" : "Confirm বাকি"
                  }`,
                ],
                [
                  "নেওয়ার ধরন",
                  order.deliveryType === "delivery" ? "Delivery হবে" : "দোকান থেকে নিতে হবে",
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
                            doneStep ? "bg-primary" : "bg-line"
                          }`}
                          aria-hidden
                        />
                      )}
                      <span
                        className={`relative flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                          doneStep
                            ? "bg-primary text-white"
                            : current
                              ? "border-2 border-primary bg-white text-primary"
                              : "border border-line bg-white text-faint"
                        }`}
                      >
                        {doneStep ? <Check size={15} strokeWidth={3} /> : i + 1}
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
                            এখন এখানে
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
          নতুন order করতে চান?{" "}
          <Link href="/order" className="font-semibold text-primary hover:text-primary-dark">
            এখানে চাপুন
          </Link>
        </p>
      </div>
    </div>
  );
}
