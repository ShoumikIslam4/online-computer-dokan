"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, PackageSearch } from "lucide-react";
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
    <div className="animate-rise px-4 pt-6 md:pt-10">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-deep text-goldsoft shadow-lift">
            <PackageSearch size={31} />
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-deep">Order Tracking</h1>
          <p className="mt-1 text-gray-600">আপনার কাজ কতদূর এগিয়েছে, এখানেই দেখুন।</p>
        </div>

        <form onSubmit={onSubmit} className="card mt-6 space-y-4 !p-5 md:!p-6">
          <div>
            <label className="label" htmlFor="code">Order code</label>
            <input id="code" className="input text-center text-lg font-extrabold uppercase tracking-widest"
              value={code} onChange={(e) => setCode(e.target.value)} placeholder="ORD-XXXXXX" required />
          </div>
          <div>
            <label className="label" htmlFor="mobile">মোবাইল নম্বর</label>
            <input id="mobile" className="input text-center text-lg font-bold" inputMode="tel"
              value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="01XXXXXXXXX" required />
          </div>
          {error && <p className="rounded-2xl bg-red-50 px-4 py-3.5 font-bold text-red-600">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary !py-4 text-lg">
            {loading ? "খুঁজছি, একটু অপেক্ষা করুন…" : "Status দেখুন"}
          </button>
          <p className="text-center text-sm text-gray-500">
            Order করার পর যে code টা পেয়েছিলেন, সেটাই এখানে দিন।
          </p>
        </form>

        {order && (
          <div className="card animate-pop mt-4 !p-5 md:!p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xl font-extrabold tracking-wide text-deep">{order.code}</span>
              <StatusPill status={order.status} />
            </div>

            {order.status === "READY" && (
              <p className="mt-4 rounded-2xl bg-emerald2/10 px-4 py-3.5 text-center text-lg font-extrabold text-emerald2">
                🎉 আপনার কাজ Ready! দোকান থেকে নিতে পারবেন।
              </p>
            )}
            {order.status === "CANCELLED" && (
              <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3.5 text-center font-bold text-red-600">
                এই order টা বাতিল করা হয়েছে। দরকার হলে দোকানে যোগাযোগ করুন।
              </p>
            )}

            <dl className="mt-4 space-y-2.5 text-[16px]">
              <div className="flex justify-between gap-4"><dt className="text-gray-500">Service</dt><dd className="text-right font-bold text-deep">{order.serviceName} × {order.quantity}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-gray-500">মোট</dt><dd className="font-extrabold text-emerald2">{taka(order.total)}</dd></div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Payment</dt>
                <dd className="text-right font-bold text-deep">
                  {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}
                  {" — "}{order.paymentConfirmed ? "Confirm হয়েছে ✓" : "Confirm বাকি"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">নেওয়ার ধরন</dt>
                <dd className="font-bold text-deep">{order.deliveryType === "delivery" ? "Delivery হবে" : "দোকান থেকে নিতে হবে"}</dd>
              </div>
            </dl>

            {order.status !== "CANCELLED" && (
              <ol className="mt-7 space-y-0">
                {STEPS.map((s, i) => {
                  const doneStep = i < stepIndex;
                  const current = i === stepIndex;
                  return (
                    <li key={s.key} className="relative flex gap-4 pb-6 last:pb-0">
                      {i < STEPS.length - 1 && (
                        <span className={`absolute left-[17px] top-10 h-[calc(100%-36px)] w-1 rounded-full ${doneStep ? "bg-emerald2" : "bg-sand"}`} />
                      )}
                      <span className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-extrabold ${
                        doneStep ? "bg-emerald2 text-white"
                        : current ? "bg-gold text-white shadow-gold ring-4 ring-goldsoft/60"
                        : "bg-sand text-gray-400"
                      }`}>
                        {doneStep ? <Check size={18} strokeWidth={3} /> : i + 1}
                      </span>
                      <span className={`pt-1.5 text-[16px] ${current ? "font-extrabold text-deep" : doneStep ? "font-bold text-emerald2" : "font-semibold text-gray-400"}`}>
                        {s.label}{current ? "  ← এখন এখানে" : ""}
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        )}

        <p className="mt-6 text-center text-gray-600">
          নতুন order করতে চান?{" "}
          <Link href="/order" className="font-extrabold text-emerald2 underline-offset-4 hover:underline">এখানে চাপুন</Link>
        </p>
      </div>
    </div>
  );
}
