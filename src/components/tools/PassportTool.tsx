"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import FileDrop from "./FileDrop";
import {
  clampOffset,
  coverDrawRect,
  PASSPORT_COPY_H,
  PASSPORT_COPY_W,
  passportSheetLayout,
  SHEET_H,
  SHEET_W,
} from "@/lib/tools";

const BG_OPTIONS = [
  { label: "সাদা", value: "#ffffff" },
  { label: "নীল", value: "#2f6fd0" },
] as const;

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export default function PassportTool() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startY: number; ox: number; oy: number } | null>(null);
  const [hasImage, setHasImage] = useState(false);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [bg, setBg] = useState<string>("#ffffff");
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, PASSPORT_COPY_W, PASSPORT_COPY_H);
    if (img) {
      const r = coverDrawRect(
        img.naturalWidth,
        img.naturalHeight,
        PASSPORT_COPY_W,
        PASSPORT_COPY_H,
        zoom,
        offset.x,
        offset.y,
      );
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, r.dx, r.dy, r.dw, r.dh);
    }
  }, [bg, zoom, offset]);

  useEffect(() => {
    draw();
  }, [draw, hasImage]);

  function loadFile(file: File) {
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("ছবির file দিন — JPG বা PNG।");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      setFileName(file.name);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      setHasImage(true);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("এই ছবিটা খোলা যায়নি। অন্য ছবি দিয়ে চেষ্টা করুন।");
    };
    img.src = url;
  }

  function reset() {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }

  function onPointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!hasImage) return;
    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  }

  function onPointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    const drag = dragRef.current;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!drag || !img || !canvas || drag.pointerId !== e.pointerId) return;
    // Screen pixel -> canvas pixel
    const scale = PASSPORT_COPY_W / canvas.getBoundingClientRect().width;
    const next = clampOffset(
      img.naturalWidth,
      img.naturalHeight,
      PASSPORT_COPY_W,
      PASSPORT_COPY_H,
      zoom,
      drag.ox + (e.clientX - drag.startX) * scale,
      drag.oy + (e.clientY - drag.startY) * scale,
    );
    setOffset(next);
  }

  function onPointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    if (dragRef.current?.pointerId === e.pointerId) dragRef.current = null;
  }

  function downloadSheet() {
    const source = canvasRef.current;
    if (!source || !hasImage) return;
    const sheet = document.createElement("canvas");
    sheet.width = SHEET_W;
    sheet.height = SHEET_H;
    const ctx = sheet.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, SHEET_W, SHEET_H);
    for (const slot of passportSheetLayout()) {
      ctx.drawImage(source, slot.x, slot.y, slot.w, slot.h);
      // Cut guide — halka rekha, kete neyar subidhar jonno
      ctx.save();
      ctx.strokeStyle = "#c9ced6";
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 8]);
      ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
      ctx.restore();
    }
    sheet.toBlob(
      (blob) => blob && downloadBlob(blob, "passport-photo-4-copy.jpg"),
      "image/jpeg",
      0.92,
    );
  }

  function downloadSingle() {
    const source = canvasRef.current;
    if (!source || !hasImage) return;
    source.toBlob(
      (blob) => blob && downloadBlob(blob, "passport-photo.jpg"),
      "image/jpeg",
      0.92,
    );
  }

  return (
    <div>
      {!hasImage ? (
        <FileDrop onFile={loadFile} label="আপনার ছবি বেছে নিন" hint="সামনে থেকে তোলা, মুখ পরিষ্কার দেখা যায় এমন ছবি" />
      ) : (
        <div className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-10">
          <div className="mx-auto w-full max-w-[280px]">
            <div className="relative overflow-hidden rounded-2xl border border-line">
              <canvas
                ref={canvasRef}
                width={PASSPORT_COPY_W}
                height={PASSPORT_COPY_H}
                className="block aspect-[4/5] w-full cursor-grab touch-none active:cursor-grabbing"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                aria-label="Passport ছবির preview — টেনে মুখ ঠিক জায়গায় বসান"
              />
              {/* Face guide */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 480 600"
                aria-hidden
              >
                <ellipse
                  cx="240"
                  cy="240"
                  rx="118"
                  ry="148"
                  fill="none"
                  stroke="#1D4ED8"
                  strokeOpacity="0.45"
                  strokeWidth="3"
                  strokeDasharray="12 10"
                />
                <line
                  x1="60"
                  y1="500"
                  x2="420"
                  y2="500"
                  stroke="#1D4ED8"
                  strokeOpacity="0.35"
                  strokeWidth="3"
                  strokeDasharray="12 10"
                />
              </svg>
            </div>
            <p className="mt-2.5 text-center text-sm text-muted">
              ছবিটা টেনে মুখ গোল দাগের ভেতরে বসান
            </p>
          </div>

          <div>
            <p className="truncate text-sm font-medium text-muted">{fileName}</p>

            <label className="label mt-4" htmlFor="passport-zoom">
              বড় / ছোট করুন
            </label>
            <input
              id="passport-zoom"
              type="range"
              min={0.5}
              max={3}
              step={0.01}
              value={zoom}
              onChange={(e) => {
                const z = parseFloat(e.target.value);
                setZoom(z);
                const img = imgRef.current;
                if (img) {
                  setOffset((o) =>
                    clampOffset(img.naturalWidth, img.naturalHeight, PASSPORT_COPY_W, PASSPORT_COPY_H, z, o.x, o.y),
                  );
                }
              }}
              className="w-full accent-[#1D4ED8]"
            />

            <span className="label mt-5">পেছনের রঙ</span>
            <div className="flex gap-2">
              {BG_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setBg(opt.value)}
                  aria-pressed={bg === opt.value}
                  className={`flex min-h-[48px] items-center gap-2.5 rounded-full border px-5 font-semibold transition active:scale-95 ${
                    bg === opt.value
                      ? "border-ink text-ink"
                      : "border-line text-body hover:border-faint"
                  }`}
                >
                  <span
                    className="h-5 w-5 rounded-full border border-line"
                    style={{ backgroundColor: opt.value }}
                    aria-hidden
                  />
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              সত্যি কথা: ছবির background নিজে থেকে বদলাবে না। বেছে নেওয়া রঙটা ছবির
              চারপাশে বসবে — তাই সাদা বা নীল দেয়ালের সামনে তোলা ছবি হলে সবচেয়ে
              ভালো হবে। Zoom কমালে রঙটা বেশি দেখা যাবে।
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={downloadSheet} className="btn-primary min-h-[52px] px-6">
                <Download size={19} /> ৪ copy-র sheet download
              </button>
              <button type="button" onClick={downloadSingle} className="btn-ghost min-h-[52px] px-6">
                একটা ছবি
              </button>
              <button type="button" onClick={reset} className="btn-ghost min-h-[52px] px-5">
                <RotateCcw size={18} /> আবার সাজান
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Sheet টা 4×6 inch (4R) print size-এ তৈরি — যেকোনো studio বা আমাদের
              দোকানে print করলেই ৪টা passport size ছবি পাবেন, কাটার দাগসহ।
            </p>
            <button
              type="button"
              onClick={() => {
                setHasImage(false);
                imgRef.current = null;
                setFileName("");
              }}
              className="mt-4 font-semibold text-primary transition hover:text-primary-dark"
            >
              অন্য ছবি নিন
            </button>
          </div>
        </div>
      )}
      {/* Canvas thakuk jate prothom draw hoy; chobi na thakle lukano */}
      {!hasImage && (
        <canvas ref={canvasRef} width={PASSPORT_COPY_W} height={PASSPORT_COPY_H} className="hidden" />
      )}
      {error && <p className="mt-3 font-semibold text-red-600">{error}</p>}
    </div>
  );
}
