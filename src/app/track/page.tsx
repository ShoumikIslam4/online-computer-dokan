"use client";

import { useState } from "react";
import { STATUS_LABELS, taka } from "@/lib/format";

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

const STEPS = ["PENDING", "PROCESSING", "READY", "DELIVERED"];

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
      const res = await fetch(`/api/track?code=${encodeURIComponent(code)}&mobile=${encodeURIComponent(mobile)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "পাওয়া যায়নি");
      setOrder(data.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : "পাওয়া যায়নি");
    } finally {
      setLoading(false);
    }
  }

  const stepIndex = order ? STEPS.indexOf(order.status) : -1;

  return (
    <div className="px-4 pt-6">
      <h1 className="mb-4 text-xl font-extrabold text-navy">Order Tracking</h1>
      <form onSubmit={onSubmit} className="card space-y-4">
        <div>
          <label className="label">Order code</label>
          <input className="input uppercase" value={code} onChange={(e) => setCode(e.target.value)} placeholder="ORD-XXXXXX" required />
        </div>
        <div>
          <label className="label">মোবাইল নম্বর</label>
          <input className="input" inputMode="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="01XXXXXXXXX" required />
        </div>
        {error && <p className="rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-600">{error}</p>}
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "খুঁজছি..." : "Status দেখুন"}
        </button>
      </form>

      {order && (
        <div className="card mt-4">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-navy">{order.code}</span>
            <span className={`rounded-full px-3 py-1 text-sm font-bold ${order.status === "CANCELLED" ? "bg-red-100 text-red-700" : order.status === "READY" || order.status === "DELIVERED" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
              {STATUS_LABELS[order.status] || order.status}
            </span>
          </div>
          <div className="mt-3 space-y-1 text-gray-700">
            <p>Service: <b>{order.serviceName}</b> × {order.quantity}</p>
            <p>মোট: <b>{taka(order.total)}</b></p>
            <p>
              Payment: {{ cash: "Cash", bkash: "bKash", nagad: "Nagad", rocket: "Rocket", bank: "Bank" }[order.paymentMethod] || order.paymentMethod}
              {" — "}{order.paymentConfirmed ? "Confirm হয়েছে" : "Confirm বাকি"}
            </p>
            <p>{order.deliveryType === "delivery" ? "Delivery হবে" : "দোকান থেকে নিতে হবে"}</p>
          </div>
          {order.status !== "CANCELLED" && (
            <div className="mt-5 flex items-center">
              {STEPS.map((s, i) => (
                <div key={s} className="flex flex-1 items-center last:flex-none">
                  <div className={`h-4 w-4 shrink-0 rounded-full ${i <= stepIndex ? "bg-brand" : "bg-gray-300"}`} />
                  {i < STEPS.length - 1 && <div className={`h-1 flex-1 ${i < stepIndex ? "bg-brand" : "bg-gray-300"}`} />}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
