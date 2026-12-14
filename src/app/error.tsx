"use client";
import { useApp } from "@/components/AppProvider";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { t } = useApp();
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-20 md:px-10">
      <div className="mx-auto max-w-lg rounded-3xl border border-line bg-white p-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-ink">{t("errorTitle")}</h1>
        <p className="mt-3 leading-relaxed text-muted">{t("errorText")}</p>
        <button onClick={reset} className="btn-primary mt-7 px-8">{t("retry")}</button>
      </div>
    </div>
  );
}
