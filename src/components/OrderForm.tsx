"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2, Copy, FileUp, HeartHandshake, Minus, Plus, ShieldCheck, Store, Truck,
} from "lucide-react";
import { quantityLabel, taka, unitLabel, type ShopSettings } from "@/lib/format";
import { calcTotal, isValidMobile, PAYMENT_LABELS } from "@/lib/validate";

export type ServiceOption = {
  id: string;
  name: string;
  category: string;
  description?: string | null;
  price: number;
  unit: string;
};

type PayMethod = "bkash" | "nagad" | "rocket" | "bank" | "cash";

function Section({ step, title, children }: { step: string; title: string; children: React.ReactNode }) {
  return (
    <section className="card !p-5 md:!p-6">
      <h2 className="mb-4 flex items-center gap-3 text-lg font-extrabold text-deep">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-deep text-base text-goldsoft">{step}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function OrderForm({
  services,
  settings,
  initialServiceId,
  dbReady,
}: {
  services: ServiceOption[];
  settings: ShopSettings;
  initialServiceId?: string;
  dbReady: boolean;
}) {
  const [serviceId, setServiceId] = useState(
    services.some((s) => s.id === initialServiceId) ? initialServiceId! : services[0]?.id || "",
  );
  const [quantity, setQuantity] = useState(1);
  const [deliveryType, setDeliveryType] = useState<"pickup" | "delivery">("pickup");
  const [paymentMethod, setPaymentMethod] = useState<PayMethod>("cash");
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<{ code: string; total: number } | null>(null);

  const service = services.find((s) => s.id === serviceId);
  const total = useMemo(
    () => (service ? calcTotal(service.price, quantity, settings.deliveryCharge, deliveryType === "delivery") : 0),
    [service, quantity, deliveryType, settings.deliveryCharge],
  );

  const payNumber =
    paymentMethod === "bkash" ? settings.bkashNumber
    : paymentMethod === "nagad" ? settings.nagadNumber
    : paymentMethod === "rocket" ? settings.rocketNumber
    : null;
  const payReady =
    paymentMethod === "cash" ? true
    : paymentMethod === "bank" ? Boolean(settings.bankAccountNumber)
    : Boolean(payNumber);
  const payLabel = PAYMENT_LABELS[paymentMethod];

  async function copyNumber(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* copy na holeo number dekha jacche */ }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const mobile = String(form.get("mobile") || "");
    if (!isValidMobile(mobile)) {
      setError("সঠিক মোবাইল নম্বর দিন — যেমন 01XXXXXXXXX");
      return;
    }
    if (fileError) { setError(fileError); return; }
    setLoading(true);
    try {
      form.set("serviceId", serviceId);
      form.set("quantity", String(quantity));
      form.set("deliveryType", deliveryType);
      form.set("paymentMethod", paymentMethod);
      const res = await fetch("/api/orders", { method: "POST", body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Order হয়নি, আবার চেষ্টা করুন");
      setDone({ code: data.code, total: data.total });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order হয়নি, আবার চেষ্টা করুন");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="animate-pop px-4 pt-10">
        <div className="card mx-auto max-w-lg text-center !p-8">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald2/10">
            <CheckCircle2 size={46} className="text-emerald2" />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-deep">ধন্যবাদ! Order হয়ে গেছে 🎉</h1>
          <p className="mt-2 text-gray-600">আপনার order code:</p>
          <p className="my-2 rounded-2xl bg-cream px-4 py-3 text-3xl font-extrabold tracking-widest text-emerald2">{done.code}</p>
          <p className="text-lg text-gray-700">মোট: <b className="text-deep">{taka(done.total)}</b></p>
          <p className="mt-3 leading-relaxed text-gray-500">
            Code টা মনে রাখুন বা screenshot নিন। Tracking page-এ code আর মোবাইল নম্বর
            দিলেই দেখতে পারবেন কাজ কতদূর এগিয়েছে।
          </p>
          <Link href="/track" className="btn-primary mt-6 block text-center">Tracking দেখুন</Link>
          <Link href="/" className="mt-4 block font-extrabold text-emerald2">হোমে যান</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-rise px-4 pt-6 md:pt-10">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <p className="text-4xl">🛎️</p>
          <h1 className="mt-2 text-3xl font-extrabold text-deep">Order করুন</h1>
          <p className="mt-1 text-gray-600">ধাপে ধাপে পূরণ করুন — মাত্র ১ মিনিট লাগবে।</p>
        </div>

        {!dbReady && (
          <div className="mt-5 flex gap-3 rounded-3xl border border-gold/60 bg-goldsoft/40 p-5 text-deep shadow-soft">
            <HeartHandshake className="mt-0.5 shrink-0 text-emerald2" size={26} />
            <div>
              <p className="font-extrabold">Online order শীঘ্রই চালু হচ্ছে</p>
              <p className="mt-0.5 leading-relaxed text-ink/80">
                এখন service ও দাম দেখে নিন। Online order চালু হলেই এখান থেকে সরাসরি
                order করতে পারবেন। ততক্ষণ দোকানে এসে কাজ করিয়ে নিতে পারবেন।
              </p>
            </div>
          </div>
        )}

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <Section step="১" title="কোন service লাগবে?">
            <label className="label" htmlFor="service">Service বেছে নিন</label>
            <select id="service" className="input text-[16px] font-semibold" value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {taka(s.price)}{unitLabel(s.unit) ? ` ${unitLabel(s.unit)}` : ""}
                </option>
              ))}
            </select>
            {service?.description && <p className="mt-2 text-sm text-gray-500">{service.description}</p>}

            <label className="label mt-5">{service ? quantityLabel(service.unit) : "কয়টা?"}</label>
            <div className="flex items-center gap-3">
              <button type="button" aria-label="কমান" onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E4D8BE] bg-cream text-deep active:scale-95">
                <Minus size={22} />
              </button>
              <input
                type="number" min={1} max={10000} inputMode="numeric"
                className="input !py-3.5 text-center text-xl font-extrabold" value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(10000, parseInt(e.target.value, 10) || 1)))}
                aria-label="পরিমাণ"
              />
              <button type="button" aria-label="বাড়ান" onClick={() => setQuantity((q) => Math.min(10000, q + 1))}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-deep text-goldsoft active:scale-95">
                <Plus size={22} />
              </button>
            </div>
            {service && (
              <p className="mt-2 text-sm font-semibold text-gray-500">
                {taka(service.price)} × {quantity} = {taka(service.price * quantity)}
                {service.unit === "starting" ? " (শুরুর দাম, final দাম দোকান থেকে জানানো হবে)" : ""}
              </p>
            )}
          </Section>

          <Section step="২" title="আপনার তথ্য দিন">
            <div className="space-y-4">
              <div>
                <label className="label" htmlFor="customerName">আপনার নাম</label>
                <input id="customerName" name="customerName" required className="input" placeholder="নাম লিখুন" autoComplete="name" />
              </div>
              <div>
                <label className="label" htmlFor="mobile">মোবাইল নম্বর</label>
                <input id="mobile" name="mobile" required inputMode="tel" className="input" placeholder="01XXXXXXXXX" autoComplete="tel" />
                <p className="mt-1 text-sm text-gray-500">এই নম্বর দিয়েই পরে tracking দেখতে পারবেন।</p>
              </div>
              <div>
                <label className="label">File / ছবি (যদি লাগে)</label>
                <label className="flex min-h-[64px] cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-gold bg-cream px-4 py-3 transition hover:bg-sand/60">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-emerald2 shadow-sm">
                    <FileUp size={22} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-bold text-deep">{fileName || "PDF / ছবি / Word file বেছে নিন"}</span>
                    <span className="block text-sm text-gray-500">সর্বোচ্চ 8MB • আপনার file শুধু দোকানই দেখতে পাবে</span>
                  </span>
                  <input
                    type="file" name="file" className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      setFileName(f?.name || "");
                      setFileError(f && f.size > 8 * 1024 * 1024 ? "File টা 8MB-এর বেশি। ছোট file দিন।" : "");
                    }}
                  />
                </label>
                {fileError && <p className="mt-1.5 font-semibold text-red-600">{fileError}</p>}
              </div>
              <div>
                <label className="label" htmlFor="note">কী করতে হবে, সহজ করে লিখুন</label>
                <textarea id="note" name="note" rows={3} className="input" placeholder="যেমন: color print, ২ কপি, কাল সকালে লাগবে" />
              </div>
            </div>
          </Section>

          <Section step="৩" title="কীভাবে নেবেন?">
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setDeliveryType("pickup")}
                className={`min-h-[76px] rounded-3xl border-2 px-3 py-3 font-extrabold transition active:scale-[0.98] ${deliveryType === "pickup" ? "border-emerald2 bg-emerald2/10 text-deep" : "border-[#E4D8BE] bg-white text-gray-500"}`}>
                <Store className="mx-auto mb-1" size={24} />
                দোকান থেকে নেব
              </button>
              <button type="button" onClick={() => setDeliveryType("delivery")}
                className={`min-h-[76px] rounded-3xl border-2 px-3 py-3 font-extrabold transition active:scale-[0.98] ${deliveryType === "delivery" ? "border-emerald2 bg-emerald2/10 text-deep" : "border-[#E4D8BE] bg-white text-gray-500"}`}>
                <Truck className="mx-auto mb-1" size={24} />
                Delivery ({taka(settings.deliveryCharge)})
              </button>
            </div>
            {deliveryType === "delivery" && (
              <div className="mt-4">
                <label className="label" htmlFor="address">Delivery-র ঠিকানা</label>
                <textarea id="address" name="address" required rows={2} className="input" placeholder="বাসা / রোড / এলাকা" />
              </div>
            )}
          </Section>

          <Section step="৪" title="Payment কীভাবে করবেন?">
            <div className="flex flex-wrap gap-2">
              {(["bkash", "nagad", "rocket", "bank", "cash"] as PayMethod[]).map((m) => (
                <button key={m} type="button" onClick={() => setPaymentMethod(m)}
                  className={`min-h-[52px] rounded-2xl border-2 px-5 py-3 font-extrabold transition active:scale-95 ${paymentMethod === m ? "border-deep bg-deep text-goldsoft" : "border-[#E4D8BE] bg-white text-gray-600"}`}>
                  {PAYMENT_LABELS[m]}
                </button>
              ))}
            </div>

            {paymentMethod === "cash" ? (
              <p className="mt-4 rounded-2xl bg-cream px-4 py-3.5 font-semibold text-deep">
                ঠিক আছে — কাজ নেওয়ার সময় দোকানে cash দিয়ে দেবেন। 🙂
              </p>
            ) : (
              <div className="mt-4 rounded-3xl bg-cream p-4">
                {payReady ? (
                  <>
                    {paymentMethod === "bank" ? (
                      <>
                        <p className="text-gray-700">এই bank account-এ <b className="text-deep">{taka(total)}</b> পাঠান:</p>
                        <div className="my-2 space-y-0.5 font-semibold text-deep">
                          {settings.bankName && <p>Bank: {settings.bankName}</p>}
                          {settings.bankAccountName && <p>নাম: {settings.bankAccountName}</p>}
                          <p className="flex flex-wrap items-center gap-2 text-lg font-extrabold tracking-wide">
                            Account: {settings.bankAccountNumber}
                            <button type="button" onClick={() => copyNumber(settings.bankAccountNumber!)}
                              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm font-extrabold text-emerald2 shadow-sm">
                              <Copy size={15} /> {copied ? "Copy হয়েছে ✓" : "Copy"}
                            </button>
                          </p>
                          {settings.bankBranch && <p>Branch: {settings.bankBranch}</p>}
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-gray-700">এই {payLabel} নম্বরে <b className="text-deep">{taka(total)}</b> পাঠান:</p>
                        <p className="my-2 flex flex-wrap items-center gap-2 text-2xl font-extrabold tracking-widest text-deep">
                          {payNumber}
                          <button type="button" onClick={() => copyNumber(payNumber!)}
                            className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm font-extrabold tracking-normal text-emerald2 shadow-sm">
                            <Copy size={15} /> {copied ? "Copy হয়েছে ✓" : "Copy"}
                          </button>
                        </p>
                      </>
                    )}
                    <label className="label mt-3" htmlFor="trxId">Payment-এর Transaction ID / Reference</label>
                    <input id="trxId" name="trxId" required className="input uppercase" placeholder="যেমন: 9HX7K2LMNP" />
                    <p className="mt-2 flex items-start gap-1.5 text-sm leading-relaxed text-gray-500">
                      <ShieldCheck size={17} className="mt-0.5 shrink-0 text-emerald2" />
                      শুধু Transaction ID টাই লাগবে। আপনার PIN বা OTP কখনোই চাওয়া হবে না — কাউকে দেবেন না।
                    </p>
                  </>
                ) : (
                  <p className="font-bold leading-relaxed text-red-600">
                    {payLabel} payment এখনো set করা হয়নি। Cash select করুন, অথবা দোকানে এসে payment করুন।
                  </p>
                )}
              </div>
            )}
          </Section>

          <div className="pattern-dots rounded-4xl bg-deep p-5 text-cream shadow-lift">
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-cream/85">সর্বমোট</span>
              <span className="text-3xl font-extrabold text-goldsoft">{taka(total)}</span>
            </div>
            {deliveryType === "delivery" && (
              <p className="mt-1 text-right text-sm text-cream/70">Delivery charge {taka(settings.deliveryCharge)} সহ</p>
            )}
            {error && (
              <p className="mt-4 rounded-2xl bg-red-500/15 px-4 py-3 font-bold text-red-200 ring-1 ring-red-400/40">{error}</p>
            )}
            <button type="submit" disabled={loading || !payReady || !dbReady}
              className="btn-gold mt-4 w-full !py-4 text-lg disabled:cursor-not-allowed disabled:opacity-50">
              {!dbReady ? "Online order শীঘ্রই চালু হচ্ছে" : loading ? "Order হচ্ছে, একটু অপেক্ষা করুন…" : "Order Confirm করুন ✓"}
            </button>
            <p className="mt-3 text-center text-sm text-cream/70">
              Order করলেই code পাবেন — সেই code দিয়ে tracking দেখা যাবে।
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
