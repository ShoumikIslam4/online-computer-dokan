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
    <div className="card space-y-4">
      <div>
        <label className="label">Order status</label>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button key={s} type="button" disabled={busy} onClick={() => update({ status: s })}
              className={`rounded-full px-3.5 py-2 text-sm font-bold disabled:opacity-50 ${status === s ? "bg-brand text-white" : "bg-gray-100 text-gray-600"}`}>
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>
      </div>
      <button type="button" disabled={busy} onClick={() => update({ paymentConfirmed: !paid })}
        className={`w-full rounded-xl px-4 py-3 font-bold disabled:opacity-50 ${paid ? "bg-green-600 text-white" : "bg-gray-100 text-gray-700"}`}>
        {paid ? "Payment Confirm হয়েছে ✓ (বাতিল করতে চাপুন)" : "Payment Confirm করুন"}
      </button>
      {error && <p className="font-semibold text-red-600">{error}</p>}
    </div>
  );
}
