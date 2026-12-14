"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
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
    <div className="rounded-3xl border border-line bg-white p-5 md:p-6">
      <div>
        <span className="label">Order status</span>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              disabled={busy}
              onClick={() => update({ status: s })}
              aria-pressed={status === s}
              className={`min-h-[46px] rounded-full border px-4 py-2.5 font-semibold transition active:scale-95 disabled:opacity-50 ${
                status === s
                  ? "border-ink bg-ink text-white"
                  : "border-line text-body hover:border-faint hover:text-ink"
              }`}
            >
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>
      </div>
      <button
        type="button"
        disabled={busy}
        onClick={() => update({ paymentConfirmed: !paid })}
        className={`mt-5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full px-4 py-3.5 text-[16px] font-bold transition active:scale-[0.99] disabled:opacity-50 ${
          paid
            ? "border border-line bg-white text-ink hover:border-faint"
            : "bg-primary text-white hover:bg-primary-dark"
        }`}
      >
        {paid && <Check size={19} strokeWidth={3} />}
        {paid ? "Payment Confirm হয়েছে (বাতিল করতে চাপুন)" : "Payment Confirm করুন"}
      </button>
      {error && (
        <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 font-semibold text-red-600">{error}</p>
      )}
    </div>
  );
}
