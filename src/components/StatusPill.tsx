import { STATUS_LABELS } from "@/lib/format";

const STYLES: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  PROCESSING: "bg-sky-100 text-sky-800",
  READY: "bg-emerald-100 text-emerald-800",
  DELIVERED: "bg-emerald2 text-white",
  CANCELLED: "bg-red-100 text-red-700",
};

export default function StatusPill({ status }: { status: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-[13px] font-extrabold ${STYLES[status] || "bg-gray-100 text-gray-700"}`}>
      {STATUS_LABELS[status] || status}
    </span>
  );
}
