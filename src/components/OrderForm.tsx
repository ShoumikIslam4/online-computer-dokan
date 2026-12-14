"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Check, CheckCircle2, Copy, FileUp, Minus, Plus, ShieldCheck, Store, Truck, X,
} from "lucide-react";
import { quantityLabel, taka, unitLabel, type ShopSettings } from "@/lib/format";
import { useApp } from "./AppProvider";
import { serviceDisplayDesc, serviceDisplayName } from "./ServiceCard";
import { formatBytes } from "@/lib/tools";
import { calcTotal, isValidMobile, PAYMENT_LABELS } from "@/lib/validate";

export type ServiceOption = {
  id: string;
  name: string;
  nameBn?: string;
  nameEn?: string;
  category: string;
  description?: string | null;
  descriptionEn?: string | null;
  price: number;
  unit: string;
};

type PayMethod = "bkash" | "nagad" | "rocket" | "bank" | "cash";

const MAX_FILE = 8 * 1024 * 1024;
const ACCEPT = ".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx";

function Section({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[28px] border border-white/80 bg-white/85 p-5 shadow-card backdrop-blur md:p-7">
      <h2 className="mb-5 flex items-center gap-3 text-lg font-bold tracking-tight text-ink">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-violet2 text-[15px] font-bold text-white shadow-card">{step}</span>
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
  initialQuantity,
  dbReady,
}: {
  services: ServiceOption[];
  settings: ShopSettings;
  initialServiceId?: string;
  initialQuantity?: number;
  dbReady: boolean;
}) {
  const { lang, t, markRecent } = useApp();
  const [serviceId, setServiceId] = useState(
    services.some((s) => s.id === initialServiceId) ? initialServiceId! : services[0]?.id || "",
  );
  const [quantity, setQuantity] = useState(Math.max(1, Math.min(10000, initialQuantity || 1)));
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [touched, setTouched] = useState<{ name?: boolean; mobile?: boolean }>({});
  const [deliveryType, setDeliveryType] = useState<"pickup" | "delivery">("pickup");
  const [paymentMethod, setPaymentMethod] = useState<PayMethod>("cash");
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState("");
  const [fileError, setFileError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<{ code: string; total: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const service = services.find((s) => s.id === serviceId);
  const total = useMemo(
    () =>
      service
        ? calcTotal(service.price, quantity, settings.deliveryCharge, deliveryType === "delivery")
        : 0,
    [service, quantity, deliveryType, settings.deliveryCharge],
  );

  const payNumber =
    paymentMethod === "bkash"
      ? settings.bkashNumber
      : paymentMethod === "nagad"
        ? settings.nagadNumber
        : paymentMethod === "rocket"
          ? settings.rocketNumber
          : null;
  const payReady =
    paymentMethod === "cash"
      ? true
      : paymentMethod === "bank"
        ? Boolean(settings.bankAccountNumber)
        : Boolean(payNumber);
  const payLabel = PAYMENT_LABELS[paymentMethod];

  const nameError =
    touched.name && customerName.trim().length < 2 ? t("nameError") : "";
  const mobileError =
    touched.mobile && mobile && !isValidMobile(mobile)
      ? t("mobileError")
      : touched.mobile && !mobile
        ? t("mobileEmpty")
        : "";
  const infoDone = customerName.trim().length >= 2 && isValidMobile(mobile);

  useEffect(() => {
    if (!file || !file.type.startsWith("image/")) {
      setFilePreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setFilePreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function pickFile(f: File | null) {
    if (!f) {
      setFile(null);
      setFileError("");
      return;
    }
    if (f.size > MAX_FILE) {
      setFile(null);
      setFileError(t("fileTooBig"));
      return;
    }
    setFile(f);
    setFileError("");
  }

  async function copyNumber(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* copy na holeo number dekha jacche */
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setTouched({ name: true, mobile: true });
    if (customerName.trim().length < 2) {
      setError(t("nameError"));
      document.getElementById("customerName")?.focus();
      return;
    }
    if (!isValidMobile(mobile)) {
      setError(t("mobileError"));
      document.getElementById("mobile")?.focus();
      return;
    }
    if (fileError) {
      setError(fileError);
      return;
    }
    setLoading(true);
    try {
      const form = new FormData(e.currentTarget);
      form.set("customerName", customerName.trim());
      form.set("mobile", mobile.trim());
      form.set("serviceId", serviceId);
      form.set("quantity", String(quantity));
      form.set("deliveryType", deliveryType);
      form.set("paymentMethod", paymentMethod);
      if (file) form.set("file", file);
      else form.delete("file");
      const res = await fetch("/api/orders", { method: "POST", body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || t("orderFailed"));
      setDone({ code: data.code, total: data.total });
      markRecent(serviceId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : t("orderFailed"));
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="animate-pop px-5 pt-14 md:px-8">
        <div className="mx-auto max-w-lg text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 shadow-card">
            <CheckCircle2 size={34} className="text-white" />
          </span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink">
            {t("thanksTitle")}
          </h1>
          <p className="mt-2 text-muted">{t("yourCode")}</p>
          <p className="mt-2 rounded-3xl bg-gradient-to-r from-[#1E1B4B] to-[#6D28D9] px-4 py-4 text-3xl font-bold tracking-[0.18em] text-white shadow-card">
            {done.code}
          </p>
          <p className="mt-4 text-lg text-body">
            {t("total")}: <b className="text-ink">{taka(done.total)}</b>
          </p>
          <p className="mt-2 leading-relaxed text-muted">
{t("codeHint")}
          </p>
          <Link href="/track" className="btn-primary mt-7 w-full py-4 text-[16px]">
            {t("seeTracking")}
          </Link>
          <Link href="/" className="mt-4 inline-block font-semibold text-primary">
            {t("goHome")}
          </Link>
        </div>
      </div>
    );
  }

  const steps = [
    { label: t("stepService"), done: infoDone },
    { label: t("stepInfo"), done: infoDone },
    { label: t("stepPayment"), done: infoDone && payReady },
  ];

  return (
    <div className="animate-rise px-5 pt-8 md:px-8 md:pt-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-[32px] font-bold tracking-tight text-ink md:text-4xl">{t("orderTitle")}</h1>
        <p className="mt-1.5 text-muted">{t("orderSubtitle")}</p>

        {/* Progress */}
        <ol className="mt-7 flex items-center" aria-label={t("orderTitle")}>
          {steps.map((s, i) => (
            <li key={s.label} className={`flex items-center ${i < steps.length - 1 ? "flex-1" : ""}`}>
              <span className="flex items-center gap-2">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                    s.done ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white" : "border border-line bg-white/80 text-faint"
                  }`}
                >
                  {s.done ? <Check size={15} strokeWidth={3} /> : i + 1}
                </span>
                <span
                  className={`text-[15px] font-semibold ${s.done ? "text-ink" : "text-faint"}`}
                >
                  {s.label}
                </span>
              </span>
              {i < steps.length - 1 && <span className="mx-3 h-px flex-1 bg-line" aria-hidden />}
            </li>
          ))}
        </ol>

        {!dbReady && (
          <div className="mt-6 flex gap-3 rounded-[28px] border border-amber-200/80 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-soft">
            <span className="mt-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-glow" aria-hidden>
              <ShieldCheck size={17} />
            </span>
            <div>
              <p className="font-bold text-ink">{t("soonTitle")}</p>
              <p className="mt-0.5 leading-relaxed text-body">{t("soonText")}</p>
            </div>
          </div>
        )}

        <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
          <Section step={lang === "bn" ? "১" : "1"} title={t("whichService")}>
            <label className="label" htmlFor="service">{t("chooseService")}</label>
            <select
              id="service"
              className="input text-[16px] font-medium"
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
            >
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {serviceDisplayName(s as never, lang)} — {taka(s.price)}
                  {unitLabel(s.unit, lang) ? ` ${unitLabel(s.unit, lang)}` : ""}
                </option>
              ))}
            </select>
            {service && serviceDisplayDesc(service as never, lang) && (
              <p className="mt-2 text-sm text-muted">{serviceDisplayDesc(service as never, lang)}</p>
            )}

            <label className="label mt-6">{service ? quantityLabel(service.unit, lang) : t("howMany")}</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={t("decrease")}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex shrink-0 items-center justify-center rounded-full border border-line p-3.5 text-ink transition hover:border-faint active:scale-95"
              >
                <Minus size={20} />
              </button>
              <input
                type="number"
                min={1}
                max={10000}
                inputMode="numeric"
                className="input text-center text-xl font-bold"
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, Math.min(10000, parseInt(e.target.value, 10) || 1)))
                }
                aria-label={t("quantity")}
              />
              <button
                type="button"
                aria-label={t("increase")}
                onClick={() => setQuantity((q) => Math.min(10000, q + 1))}
                className="flex shrink-0 items-center justify-center rounded-full border border-line p-3.5 text-ink transition hover:border-faint active:scale-95"
              >
                <Plus size={20} />
              </button>
            </div>
            {service && (
              <p className="mt-2.5 text-sm font-medium text-muted">
                {taka(service.price)} × {quantity} ={" "}
                <span className="font-bold text-ink">{taka(service.price * quantity)}</span>
                {service.unit === "starting"
                  ? ` ${t("startingNote")}`
                  : ""}
              </p>
            )}
          </Section>

          <Section step={lang === "bn" ? "২" : "2"} title={t("yourInfo")}>
            <div className="space-y-5">
              <div>
                <label className="label" htmlFor="customerName">{t("yourName")}</label>
                <input
                  id="customerName"
                  name="customerName"
                  className={`input ${nameError ? "!border-red-400" : ""}`}
                  placeholder={t("namePlaceholder")}
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  aria-invalid={Boolean(nameError)}
                />
                {nameError && <p className="mt-1.5 text-sm font-medium text-red-600">{nameError}</p>}
              </div>
              <div>
                <label className="label" htmlFor="mobile">{t("mobile")}</label>
                <input
                  id="mobile"
                  name="mobile"
                  inputMode="tel"
                  className={`input ${mobileError ? "!border-red-400" : ""}`}
                  placeholder="01XXXXXXXXX"
                  autoComplete="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, mobile: true }))}
                  aria-invalid={Boolean(mobileError)}
                />
                {mobileError ? (
                  <p className="mt-1.5 text-sm font-medium text-red-600">{mobileError}</p>
                ) : (
                  <p className="mt-1.5 text-sm text-muted">
                    {t("mobileHint")}
                  </p>
                )}
              </div>

              <div>
                <span className="label">{t("fileLabel")}</span>
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={t("chooseFile")}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click();
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                    pickFile(e.dataTransfer.files?.[0] ?? null);
                  }}
                  className={`flex min-h-[72px] cursor-pointer items-center gap-3.5 rounded-2xl border border-dashed px-4 py-3.5 transition ${
                    dragOver ? "border-primary bg-primary-soft" : "border-primary/30 bg-indigo-50/50 hover:border-primary/60"
                  }`}
                >
                  {filePreview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={filePreview}
                      alt=""
                      className="h-12 w-12 shrink-0 rounded-xl border border-line object-cover"
                    />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-card">
                      <FileUp size={20} />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-ink">
                      {file ? file.name : t("filePlaceholder")}
                    </span>
                    <span className="block text-sm text-muted">
                      {file
                        ? `${formatBytes(file.size)} · ${t("fileChange")}`
                        : t("fileHint")}
                    </span>
                  </span>
                  {file && (
                    <button
                      type="button"
                      aria-label={t("removeFile")}
                      onClick={(e) => {
                        e.stopPropagation();
                        pickFile(null);
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-ink active:scale-95"
                    >
                      <X size={18} />
                    </button>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept={ACCEPT}
                    onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
                  />
                </div>
                {fileError ? (
                  <p className="mt-1.5 text-sm font-medium text-red-600">{fileError}</p>
                ) : (
                  <p className="mt-1.5 text-sm text-muted">
                    {t("filePrivate")}
                  </p>
                )}
              </div>

              <div>
                <label className="label" htmlFor="note">{t("noteLabel")}</label>
                <textarea
                  id="note"
                  name="note"
                  rows={3}
                  className="input"
                  placeholder={t("notePlaceholder")}
                />
              </div>

              <div>
                <span className="label">{t("howToReceive")}</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryType("pickup")}
                    aria-pressed={deliveryType === "pickup"}
                    className={`min-h-[72px] rounded-2xl border px-3 py-3 font-semibold transition active:scale-[0.98] ${
                      deliveryType === "pickup"
                        ? "border-transparent bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-card"
                        : "border-line bg-white/80 text-muted hover:border-primary/40"
                    }`}
                  >
                    <Store className="mx-auto mb-1" size={22} />
                    {t("pickup")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType("delivery")}
                    aria-pressed={deliveryType === "delivery"}
                    className={`min-h-[72px] rounded-2xl border px-3 py-3 font-semibold transition active:scale-[0.98] ${
                      deliveryType === "delivery"
                        ? "border-transparent bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-glow"
                        : "border-line bg-white/80 text-muted hover:border-primary/40"
                    }`}
                  >
                    <Truck className="mx-auto mb-1" size={22} />
                    {t("delivery")} ({taka(settings.deliveryCharge)})
                  </button>
                </div>
                {deliveryType === "delivery" && (
                  <div className="mt-4">
                    <label className="label" htmlFor="address">{t("deliveryAddress")}</label>
                    <textarea
                      id="address"
                      name="address"
                      required
                      rows={2}
                      className="input"
                      placeholder={t("addressPlaceholder")}
                    />
                  </div>
                )}
              </div>
            </div>
          </Section>

          <Section step={lang === "bn" ? "৩" : "3"} title={t("stepPayment")}>
            <div className="flex flex-wrap gap-2">
              {(["bkash", "nagad", "rocket", "bank", "cash"] as PayMethod[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPaymentMethod(m)}
                  aria-pressed={paymentMethod === m}
                  className={`min-h-[48px] rounded-full border px-5 py-2.5 font-semibold transition active:scale-95 ${
                    paymentMethod === m
                      ? "border-transparent bg-gradient-to-r from-primary to-violet2 text-white shadow-card"
                      : "border-line bg-white/80 text-body hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  {PAYMENT_LABELS[m]}
                </button>
              ))}
            </div>

            {paymentMethod === "cash" ? (
              <p className="mt-5 rounded-2xl bg-emerald-50 px-4 py-3.5 font-medium text-emerald-800">
                {t("cashNote")}
              </p>
            ) : (
              <div className="mt-5 rounded-2xl bg-indigo-50/80 p-4 md:p-5">
                {payReady ? (
                  <>
                    {paymentMethod === "bank" ? (
                      <>
                        <p className="text-body">
                          {t("sendToBank")} <b className="text-ink">{taka(total)}</b> {t("sendAmount")}
                        </p>
                        <div className="my-2 space-y-0.5 font-medium text-ink">
                          {settings.bankName && <p>{t("bankName")}: {settings.bankName}</p>}
                          {settings.bankAccountName && <p>{t("accountName")}: {settings.bankAccountName}</p>}
                          <p className="flex flex-wrap items-center gap-2 text-lg font-bold tracking-wide">
                            {t("account")}: {settings.bankAccountNumber}
                            <button
                              type="button"
                              onClick={() => copyNumber(settings.bankAccountNumber!)}
                              className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-semibold text-primary transition active:scale-95"
                            >
                              <Copy size={15} /> {copied ? t("copied") : t("copy")}
                            </button>
                          </p>
                          {settings.bankBranch && <p>{t("branch")}: {settings.bankBranch}</p>}
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-body">
                          {t("sendToNumber")} ({payLabel}) <b className="text-ink">{taka(total)}</b> {t("sendAmount")}
                        </p>
                        <p className="my-2 flex flex-wrap items-center gap-2.5 text-2xl font-bold tracking-widest text-ink">
                          {payNumber}
                          <button
                            type="button"
                            onClick={() => copyNumber(payNumber!)}
                            className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-semibold tracking-normal text-primary transition active:scale-95"
                          >
                            <Copy size={15} /> {copied ? t("copied") : t("copy")}
                          </button>
                        </p>
                      </>
                    )}
                    <label className="label mt-4" htmlFor="trxId">
                      {t("trxLabel")}
                    </label>
                    <input
                      id="trxId"
                      name="trxId"
                      required
                      className="input uppercase"
                      placeholder={t("trxPlaceholder")}
                    />
                    <p className="mt-2.5 flex items-start gap-1.5 text-sm leading-relaxed text-muted">
                      <ShieldCheck size={17} className="mt-0.5 shrink-0 text-primary" />
{t("trxHint")}
                    </p>
                  </>
                ) : (
                  <p className="font-semibold leading-relaxed text-red-600">
{payLabel} {t("payNotSet")}
                  </p>
                )}
              </div>
            )}
          </Section>

          {/* Sticky live total bar */}
          <div className="sticky bottom-[100px] z-30 rounded-[28px] border border-white/80 bg-white/92 p-4 shadow-bar backdrop-blur-xl md:bottom-6 md:p-5">
            {error && (
              <p className="mb-3 rounded-2xl bg-red-50 px-4 py-3 font-semibold text-red-600">
                {error}
              </p>
            )}
            <div className="flex items-center gap-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-muted">
                  {t("total")}
                  {deliveryType === "delivery"
                    ? ` · ${taka(settings.deliveryCharge)} ${t("withDelivery")}`
                    : ""}
                </p>
                <p className="text-[26px] font-bold leading-tight tracking-tight text-ink">
                  {taka(total)}
                </p>
              </div>
              <button
                type="submit"
                disabled={loading || !payReady || !dbReady}
                className="btn-primary min-h-[54px] shrink-0 px-6 text-[16px] md:px-8"
              >
                {!dbReady
                  ? t("comingSoon")
                  : loading
                    ? t("ordering")
                    : t("confirmOrder")}
              </button>
            </div>
            <p className="mt-2.5 text-sm text-muted">
              {t("orderCodeHint")}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
