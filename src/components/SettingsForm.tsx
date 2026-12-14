"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ShopSettings } from "@/lib/format";

export default function SettingsForm({ initial }: { initial: ShopSettings }) {
  const router = useRouter();
  const [form, setForm] = useState({
    shopName: initial.shopName,
    phone: initial.phone || "",
    whatsapp: initial.whatsapp || "",
    address: initial.address || "",
    openingHours: initial.openingHours,
    bkashNumber: initial.bkashNumber || "",
    nagadNumber: initial.nagadNumber || "",
    rocketNumber: initial.rocketNumber || "",
    bankName: initial.bankName || "",
    bankAccountName: initial.bankAccountName || "",
    bankAccountNumber: initial.bankAccountNumber || "",
    bankBranch: initial.bankBranch || "",
    deliveryCharge: String(initial.deliveryCharge),
  });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  function set(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Save হয়নি, আবার চেষ্টা করুন");
      setMsg("Settings save হয়েছে");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Save হয়নি");
    } finally {
      setLoading(false);
    }
  }

  const fields: { key: keyof typeof form; label: string; placeholder?: string; type?: string }[] = [
    { key: "shopName", label: "দোকানের নাম" },
    { key: "phone", label: "Call নম্বর", placeholder: "01XXXXXXXXX", type: "tel" },
    { key: "whatsapp", label: "WhatsApp নম্বর", placeholder: "01XXXXXXXXX", type: "tel" },
    { key: "address", label: "ঠিকানা", placeholder: "এলাকা, রোড" },
    { key: "openingHours", label: "খোলার সময়", placeholder: "সকাল ৯টা থেকে রাত ১০টা" },
    { key: "bkashNumber", label: "bKash নম্বর (payment নেওয়ার)", placeholder: "01XXXXXXXXX", type: "tel" },
    { key: "nagadNumber", label: "Nagad নম্বর (payment নেওয়ার)", placeholder: "01XXXXXXXXX", type: "tel" },
    { key: "rocketNumber", label: "Rocket নম্বর (payment নেওয়ার)", placeholder: "01XXXXXXXXX", type: "tel" },
    { key: "bankName", label: "Bank-এর নাম", placeholder: "যেমন: Dutch-Bangla Bank" },
    { key: "bankAccountName", label: "Bank account-এর নাম" },
    { key: "bankAccountNumber", label: "Bank account নম্বর" },
    { key: "bankBranch", label: "Bank branch", placeholder: "যেমন: Rangpur Branch" },
    { key: "deliveryCharge", label: "Delivery charge (৳)", type: "number" },
  ];

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl border border-line bg-white p-5 md:p-7"
    >
      <p className="rounded-2xl bg-surface px-4 py-3.5 leading-relaxed text-body">
        Payment নম্বর বসালে customer order-এর সময় সেই নম্বরে টাকা পাঠিয়ে
        Transaction ID দিতে পারবে। নম্বর না বসালে শুধু Cash order হবে।
      </p>
      {fields.map((f) => (
        <div key={f.key}>
          <label className="label" htmlFor={`settings-${f.key}`}>{f.label}</label>
          <input
            id={`settings-${f.key}`}
            className="input"
            type={f.type || "text"}
            placeholder={f.placeholder}
            value={form[f.key]}
            onChange={set(f.key)}
          />
        </div>
      ))}
      {msg && (
        <p
          className={`rounded-2xl px-4 py-3.5 font-semibold ${
            msg.includes("হয়েছে") ? "bg-primary-soft text-primary-dark" : "bg-red-50 text-red-600"
          }`}
        >
          {msg}
        </p>
      )}
      <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-[16px]">
        {loading ? "Save হচ্ছে…" : "Save করুন"}
      </button>
    </form>
  );
}
