"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATUS_LABELS } from "@/lib/format";

const STATUSES = ["PENDING", "PROCESSING", "READY", "DELIVERED", "CANCELLED"];

export default function OrderActions({
  orderId,
  initialStatus,
  initialPaymentConfirmed,
}: {
  orderId: string;
  initialStatus: string;
  initialPaymentConfirmed: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const [paid, setPaid] = useState(initialPaymentConfirmed);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function update(body: { status?: string; paymentConfirmed?: boolean }) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "হয়নি");
      setStatus(data.status);
      setPaid(data.paymentConfirmed);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "হয়নি");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card space-y-5 !p-5">
      <div>
        <label className="label">Order status</label>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button key={s} type="button" disabled={busy} onClick={() => update({ status: s })}
              className={`min-h-[48px] rounded-full px-4 py-2.5 font-extrabold transition active:scale-95 disabled:opacity-50 ${status === s ? "bg-deep text-goldsoft shadow-soft" : "bg-cream text-gray-600 ring-1 ring-[#E2E8F0]"}`}>
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>
      </div>
      <button type="button" disabled={busy} onClick={() => update({ paymentConfirmed: !paid })}
        className={`min-h-[56px] w-full rounded-2xl px-4 py-3.5 text-lg font-extrabold transition active:scale-[0.99] disabled:opacity-50 ${paid ? "bg-emerald2 text-white shadow-soft" : "bg-gold text-white shadow-gold"}`}>
        {paid ? "Payment Confirm হয়েছে ✓ (বাতিল করতে চাপুন)" : "Payment Confirm করুন"}
      </button>
      {error && <p className="rounded-2xl bg-red-50 px-4 py-3 font-bold text-red-600">{error}</p>}
    </div>
  );
}
