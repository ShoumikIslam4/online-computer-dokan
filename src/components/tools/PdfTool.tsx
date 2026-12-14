"use client";

import { useRef, useState } from "react";
import { Download, FileImage, Trash2, X } from "lucide-react";
import { buildImagesPdf, type PdfImage } from "@/lib/pdf";
import { useApp } from "../AppProvider";

type Picked = { file: File; url: string };

async function fileToPdfImage(file: File): Promise<PdfImage> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = url;
    });
    const maxSide = 1600;
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.85),
    );
    if (!blob) throw new Error("jpeg");
    return { jpeg: new Uint8Array(await blob.arrayBuffer()), width: w, height: h };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function PdfTool() {
  const { t } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);
  const [picked, setPicked] = useState<Picked[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);

  function addFiles(files: FileList | File[]) {
    const images = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (images.length === 0) {
      setError(t("imageFileError"));
      return;
    }
    setError("");
    setPicked((prev) => [
      ...prev,
      ...images.slice(0, 30 - prev.length).map((file) => ({ file, url: URL.createObjectURL(file) })),
    ]);
  }

  function removeAt(i: number) {
    setPicked((prev) => {
      URL.revokeObjectURL(prev[i].url);
      return prev.filter((_, j) => j !== i);
    });
  }

  function clearAll() {
    picked.forEach((p) => URL.revokeObjectURL(p.url));
    setPicked([]);
  }

  async function makePdf() {
    if (picked.length === 0 || busy) return;
    setBusy(true);
    setError("");
    try {
      const images: PdfImage[] = [];
      for (const p of picked) images.push(await fileToPdfImage(p.file));
      const pdf = buildImagesPdf(images);
      const blob = new Blob([pdf.buffer as ArrayBuffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "easy-store-photos.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch {
      setError(t("pdfError"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        aria-label={t("pdfChoose")}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); addFiles(e.dataTransfer.files); }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed px-5 py-9 text-center transition ${
          dragOver ? "border-primary bg-primary-soft" : "border-primary/30 bg-indigo-50/50 hover:border-primary/60"
        }`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-red-500 text-white shadow-card">
          <FileImage size={22} />
        </span>
        <span className="mt-3 text-[16px] font-bold text-ink">{t("pdfChoose")}</span>
        <span className="mt-0.5 text-sm text-muted">{t("pdfHint")}</span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {picked.length > 0 && (
        <>
          <div className="mt-5 grid grid-cols-4 gap-2.5 sm:grid-cols-6">
            {picked.map((p, i) => (
              <div key={p.url} className="group relative overflow-hidden rounded-2xl shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt="" className="aspect-square w-full object-cover" />
                <span className="absolute left-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-ink/70 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <button
                  type="button"
                  aria-label={t("removeFile")}
                  onClick={() => removeAt(i)}
                  className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-ink shadow transition active:scale-90"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={makePdf} disabled={busy} className="btn-primary min-h-[52px] px-6">
              <Download size={19} /> {busy ? t("pdfMaking") : `${t("pdfMake")} (${picked.length}${t("pdfPages")})`}
            </button>
            <button type="button" onClick={clearAll} className="btn-ghost min-h-[52px] px-5">
              <Trash2 size={18} /> {t("pdfClear")}
            </button>
          </div>
        </>
      )}
      {error && <p className="mt-3 font-semibold text-red-600">{error}</p>}
    </div>
  );
}
