"use client";
import Link from "next/link";
import { useApp } from "@/components/AppProvider";

export default function NotFound() {
  const { t } = useApp();
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-20 md:px-10">
      <div className="mx-auto max-w-lg rounded-3xl border border-line bg-white p-8 text-center">
        <p className="font-serif text-6xl font-bold text-primary">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">{t("notFoundPage")}</h1>
        <p className="mt-3 text-muted">{t("notFoundPageText")}</p>
        <Link href="/" className="btn-primary mt-7 px-8">{t("goHome")}</Link>
      </div>
    </div>
  );
}
