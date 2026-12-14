import { STATUS_LABELS } from "@/lib/format";

// Muted pill + tiny status dot — rong sudhu dot-e.
const DOTS: Record<string, string> = {
  PENDING: "bg-[#D97706]",
  PROCESSING: "bg-primary",
  READY: "bg-[#16A34A]",
  DELIVERED: "bg-ink",
  CANCELLED: "bg-[#DC2626]",
};

export default function StatusPill({ status }: { status: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[13px] font-semibold text-body">
      <span className={`h-1.5 w-1.5 rounded-full ${DOTS[status] || "bg-faint"}`} aria-hidden />
      {STATUS_LABELS[status] || status}
    </span>
  );
}
