"use client";
import { statusLabel } from "@/lib/format";
import { useApp } from "./AppProvider";

// Colourful status pill.
const PILLS: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700",
  PROCESSING: "bg-indigo-100 text-indigo-700",
  READY: "bg-emerald-100 text-emerald-700",
  DELIVERED: "bg-violet-100 text-violet-700",
  CANCELLED: "bg-rose-100 text-rose-700",
};

export default function StatusPill({ status }: { status: string }) {
  const { lang } = useApp();
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-[13px] font-bold ${PILLS[status] || "bg-surface text-body"}`}>
      {statusLabel(status, lang)}
    </span>
  );
}
