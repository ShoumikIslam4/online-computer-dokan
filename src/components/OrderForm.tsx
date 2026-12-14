"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Upload } from "lucide-react";
import { quantityLabel, taka, unitLabel, type ShopSettings } from "@/lib/format";

export type ServiceOption = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
};

export default function OrderForm({
  services,
  settings,
  initialServiceId,
}: {
  services: ServiceOption[];
  settings: ShopSettings;
  initialServiceId?: string;
}) {
  const [serviceId, setServiceId] = useState(
    services.some((s) => s.id === initialServiceId) ? initialServiceId! : services[0]?.id || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [deliveryType, setDeliveryType] = useState<"pickup" | "delivery">("pickup");
  const [paymentMethod, setPaymentMethod] = useState<"bkash" | "nagad" | "rocket" | "bank" | "cash">("cash");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<{ code: string; total: number } | null>(null);

  const service = services.find((s) => s.id === serviceId);
  const total = useMemo(() => {
    if (!service) return 0;
    return service.price * quantity + (deliveryType === "delivery" ? settings.deliveryCharge : 0);
  }, [service, quantity, deliveryType, settings.deliveryCharge]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const form = new FormData(e.currentTarget);
      form.set("serviceId", serviceId);
      form.set("quantity", String(quantity));
      form.set("deliveryType", deliveryType);
      form.set("paymentMethod", paymentMethod);
      const res = await fetch("/api/orders", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order হয়নি");
      setDone({ code: data.code, total: data.total });
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order হয়নি, আবার চেষ্টা করুন");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="px-4 pt-10">
        <div className="card text-center">
          <CheckCircle2 size={56} className="mx-auto text-green-600" />
          <h1 className="mt-3 text-xl font-extrabold text-navy">Order হয়ে গেছে!</h1>
          <p className="mt-2 text-gray-600">আপনার order code:</p>
          <p className="my-2 text-3xl font-extrabold tracking-wide text-brand">{done.code}</p>
          <p className="text-gray-600">মোট: <b>{taka(done.total)}</b></p>
          <p className="mt-3 text-sm text-gray-500">Code টা মনে রাখুন / screenshot নিন। Tracking page-এ code আর মোবাইল নম্বর দিয়ে status দেখতে পারবেন।</p>
          <Link href="/track" className="btn-primary mt-5 block text-center">Tracking দেখুন</Link>
          <Link href="/" className="mt-3 block font-semibold text-navy">হোমে যান</Link>
        </div>
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className="px-4 pt-10">
        <div className="card text-center text-gray-600">Service এখনো যোগ করা হয়নি।</div>
      </div>
    );
  }

  const payNumber =
    paymentMethod === "bkash" ? settings.bkashNumber
    : paymentMethod === "nagad" ? settings.nagadNumber
    : paymentMethod === "rocket" ? settings.rocketNumber
    : null;
  const payReady =
    paymentMethod === "cash" ? true
    : paymentMethod === "bank" ? Boolean(settings.bankAccountNumber)
    : Boolean(payNumber);
  const payLabel = { bkash: "bKash", nagad: "Nagad", rocket: "Rocket", bank: "Bank", cash: "Cash" }[paymentMethod];

  return (
    <div className="px-4 pt-6">
      <h1 className="mb-4 text-xl font-extrabold text-navy">Order করুন</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="label">Service</label>
          <select className="input" value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} — {taka(s.price)}{unitLabel(s.unit) ? ` ${unitLabel(s.unit)}` : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">{service ? quantityLabel(service.unit) : "কয়টা?"}</label>
          <input
            type="number" min={1} max={10000} className="input" value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
          />
        </div>

        <div>
          <label className="label">আপনার নাম</label>
          <input name="customerName" required className="input" placeholder="নাম লিখুন" />
        </div>
        <div>
          <label className="label">মোবাইল নম্বর</label>
          <input name="mobile" required inputMode="tel" className="input" placeholder="01XXXXXXXXX" />
        </div>

        <div>
          <label className="label">File / ছবি (যদি লাগে)</label>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-gray-400 bg-white px-4 py-3.5">
            <Upload size={20} className="text-brand" />
            <span className="truncate text-sm">{fileName || "PDF / ছবি / Word file বেছে নিন (সর্বোচ্চ 8MB)"}</span>
            <input
              type="file" name="file" className="hidden"
              accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
              onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
            />
          </label>
        </div>

        <div>
          <label className="label">কী করতে হবে, লিখুন</label>
          <textarea name="note" rows={3} className="input" placeholder="যেমন: color print, ২ কপি, কাল সকালে লাগবে" />
        </div>

        <div>
          <label className="label">কীভাবে নেবেন?</label>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setDeliveryType("pickup")}
              className={`rounded-xl border px-4 py-3 font-bold ${deliveryType === "pickup" ? "border-brand bg-orange-50 text-brand" : "border-gray-300 bg-white text-gray-600"}`}>
              দোকান থেকে নেব
            </button>
            <button type="button" onClick={() => setDeliveryType("delivery")}
              className={`rounded-xl border px-4 py-3 font-bold ${deliveryType === "delivery" ? "border-brand bg-orange-50 text-brand" : "border-gray-300 bg-white text-gray-600"}`}>
              Delivery ({taka(settings.deliveryCharge)})
            </button>
          </div>
        </div>
        {deliveryType === "delivery" && (
          <div>
            <label className="label">Delivery-র ঠিকানা</label>
            <textarea name="address" required rows={2} className="input" placeholder="বাসা/রোড/এলাকা" />
          </div>
        )}

        <div>
          <label className="label">Payment</label>
          <div className="flex flex-wrap gap-2">
            {(["bkash", "nagad", "rocket", "bank", "cash"] as const).map((m) => (
              <button key={m} type="button" onClick={() => setPaymentMethod(m)}
                className={`rounded-xl border px-4 py-3 font-bold ${paymentMethod === m ? "border-brand bg-orange-50 text-brand" : "border-gray-300 bg-white text-gray-600"}`}>
                {{ bkash: "bKash", nagad: "Nagad", rocket: "Rocket", bank: "Bank", cash: "Cash" }[m]}
              </button>
            ))}
          </div>
        </div>

        {paymentMethod !== "cash" && (
          <div className="card !bg-orange-50">
            {payReady ? (
              <>
                {paymentMethod === "bank" ? (
                  <>
                    <p className="text-sm text-gray-700">এই bank account-এ <b>{taka(total)}</b> পাঠান:</p>
                    <div className="my-2 space-y-0.5 font-semibold text-navy">
                      {settings.bankName && <p>Bank: {settings.bankName}</p>}
                      {settings.bankAccountName && <p>নাম: {settings.bankAccountName}</p>}
                      <p className="text-lg font-extrabold tracking-wide">Account: {settings.bankAccountNumber}</p>
                      {settings.bankBranch && <p>Branch: {settings.bankBranch}</p>}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-700">
                      এই {payLabel} নম্বরে <b>{taka(total)}</b> পাঠান:
                    </p>
                    <p className="my-1 text-xl font-extrabold tracking-wide text-navy">{payNumber}</p>
                  </>
                )}
                <label className="label mt-2">Transaction ID / Reference</label>
                <input name="trxId" required className="input" placeholder="যেমন: 9HX7K2LMNP" />
              </>
            ) : (
              <p className="font-semibold text-red-600">
                {payLabel} payment এখনো set করা হয়নি। Cash select করুন অথবা দোকানে call করুন।
              </p>
            )}
          </div>
        )}

        <div className="card flex items-center justify-between">
          <span className="font-semibold text-gray-600">মোট</span>
          <span className="text-2xl font-extrabold text-navy">{taka(total)}</span>
        </div>
        {service?.unit === "starting" && (
          <p className="-mt-2 text-sm text-gray-500">এটা শুরুর দাম — কাজ অনুযায়ী final দাম দোকান থেকে জানানো হবে।</p>
        )}

        {error && <p className="rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-600">{error}</p>}
        <button type="submit" disabled={loading || !payReady} className="btn-primary">
          {loading ? "Order হচ্ছে..." : "Order Confirm করুন"}
        </button>
      </form>
    </div>
  );
}
