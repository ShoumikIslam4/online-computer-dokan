"use client";
import Link from "next/link";
import { useApp } from "@/components/AppProvider";

export default function NotFound() {
  const { t } = useApp();
  return (
    <div className="px-5 pt-20 md:px-8">
      <div className="mx-auto max-w-lg rounded-[28px] border border-white/80 bg-white/85 p-8 text-center shadow-card backdrop-blur">
        <p className="bg-gradient-to-r from-primary to-violet2 bg-clip-text text-5xl font-bold tracking-tight text-transparent">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">{t("notFoundPage")}</h1>
        <p className="mt-3 text-muted">{t("notFoundPageText")}</p>
        <Link href="/" className="btn-primary mt-7 px-8">{t("goHome")}</Link>
      </div>
    </div>
  );
}
