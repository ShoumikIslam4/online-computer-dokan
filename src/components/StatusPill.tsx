"use client";
import { statusLabel } from "@/lib/format";
import { useApp } from "./AppProvider";

// Quiet bordered pill. Only Ready gets the green accent.
const PILLS: Record<string, string> = {
  PENDING: "border-line bg-surface text-body",
  PROCESSING: "border-line bg-white text-ink",
  READY: "border-primary bg-primary-soft text-primary-dark",
  DELIVERED: "border-line bg-white text-muted",
  CANCELLED: "border-red-200 bg-red-50 text-red-600",
};

export default function StatusPill({ status }: { status: string }) {
  const { lang } = useApp();
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full border px-3 py-1 text-[13px] font-bold ${PILLS[status] || "border-line bg-surface text-body"}`}>
      {statusLabel(status, lang)}
    </span>
  );
}
