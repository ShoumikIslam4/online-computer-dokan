"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import FileDrop from "./FileDrop";
import { useApp } from "../AppProvider";
import { formatBytes, resizedHeight, savingsPercent } from "@/lib/tools";

type Format = "image/jpeg" | "image/png" | "image/webp";

const FORMATS: { value: Format; label: string; ext: string }[] = [
  { value: "image/jpeg", label: "JPG", ext: "jpg" },
  { value: "image/png", label: "PNG", ext: "png" },
  { value: "image/webp", label: "WebP", ext: "webp" },
];

const WIDTH_PRESETS = [600, 800, 1200, 1600];

export default function ResizeTool() {
  const { t } = useApp();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [origSize, setOrigSize] = useState(0);
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [width, setWidth] = useState(0);
  const [quality, setQuality] = useState(80);
  const [format, setFormat] = useState<Format>("image/jpeg");
  const [outBlob, setOutBlob] = useState<Blob | null>(null);
  const [error, setError] = useState("");

  function loadFile(file: File) {
    setError("");
    if (!file.type.startsWith("image/")) {
      setError(t("imageFileError"));
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setFileName(file.name);
      setOrigSize(file.size);
      setOrigW(img.naturalWidth);
      setOrigH(img.naturalHeight);
      setWidth(Math.min(img.naturalWidth, 1200));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError(t("imageOpenError"));
    };
    img.src = url;
  }

  // Width / quality / format bodlale notun size hisab kore dekhao
  useEffect(() => {
    const img = imgRef.current;
    if (!img || width < 1) {
      setOutBlob(null);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(() => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = resizedHeight(origW, origH, width);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      if (format === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          if (!cancelled) setOutBlob(blob);
        },
        format,
        quality / 100,
      );
    }, 180);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [width, quality, format, origW, origH, previewUrl]);

  function download() {
    if (!outBlob) return;
    const ext = FORMATS.find((f) => f.value === format)?.ext ?? "jpg";
    const base = fileName.replace(/\.[^.]+$/, "") || "chobi";
    const url = URL.createObjectURL(outBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${base}-${width}px.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  if (!previewUrl) {
    return (
      <div>
        <FileDrop onFile={loadFile} label={t("choosePhoto")} hint={t("resizeHint")} />
        {error && <p className="mt-3 font-semibold text-red-600">{error}</p>}
      </div>
    );
  }

  const outH = resizedHeight(origW, origH, width);
  const saved = outBlob ? savingsPercent(origSize, outBlob.size) : null;

  return (
    <div className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-10">
      <div className="mx-auto w-full max-w-[280px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={previewUrl}
          alt={t("yourPhoto")}
          className="max-h-[320px] w-full rounded-2xl border border-line object-contain bg-surface"
        />
        <p className="mt-2.5 truncate text-center text-sm text-muted">{fileName}</p>
        <button
          type="button"
          onClick={() => {
            setPreviewUrl("");
            imgRef.current = null;
            setOutBlob(null);
          }}
          className="mt-2 block w-full text-center font-semibold text-primary transition hover:text-primary-dark"
        >
          {t("otherPhoto")}
        </button>
      </div>

      <div>
        <dl className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-indigo-50 p-4">
            <dt className="text-sm font-medium text-muted">{t("beforeSize")}</dt>
            <dd className="mt-0.5 text-lg font-bold text-ink">{formatBytes(origSize)}</dd>
            <dd className="text-sm text-muted">
              {origW} × {origH} px
            </dd>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-4">
            <dt className="text-sm font-medium text-muted">{t("newSize")}</dt>
            <dd className="mt-0.5 text-lg font-bold text-ink">
              {outBlob ? formatBytes(outBlob.size) : "…"}
            </dd>
            <dd className="text-sm text-muted">
              {width} × {outH} px
              {saved !== null && saved > 0 ? ` · ${saved}% ${t("smaller")}` : ""}
            </dd>
          </div>
        </dl>

        <label className="label mt-6" htmlFor="resize-width">
          {t("widthLabel")}: {width} px
        </label>
        <input
          id="resize-width"
          type="range"
          min={100}
          max={Math.max(100, origW)}
          step={10}
          value={width}
          onChange={(e) => setWidth(parseInt(e.target.value, 10))}
          className="w-full accent-[#4F46E5]"
        />
        <div className="mt-2.5 flex flex-wrap gap-2">
          {WIDTH_PRESETS.filter((w) => w < origW).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWidth(w)}
              aria-pressed={width === w}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition active:scale-95 ${
                width === w ? "border-transparent bg-gradient-to-r from-primary to-violet2 text-white shadow-card" : "border-line bg-white/80 text-body hover:border-primary/40"
              }`}
            >
              {w} px
            </button>
          ))}
          <button
            type="button"
            onClick={() => setWidth(origW)}
            aria-pressed={width === origW}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition active:scale-95 ${
              width === origW ? "border-transparent bg-gradient-to-r from-primary to-violet2 text-white shadow-card" : "border-line bg-white/80 text-body hover:border-primary/40"
            }`}
          >
            {t("original")} ({origW} px)
          </button>
        </div>

        <label className="label mt-6" htmlFor="resize-quality">
          Quality: {quality}%
        </label>
        <input
          id="resize-quality"
          type="range"
          min={10}
          max={100}
          step={1}
          value={quality}
          onChange={(e) => setQuality(parseInt(e.target.value, 10))}
          className="w-full accent-[#4F46E5]"
          disabled={format === "image/png"}
        />
        {format === "image/png" && (
          <p className="mt-1 text-sm text-muted">{t("pngQualityNote")}</p>
        )}

        <span className="label mt-6">Format</span>
        <div className="flex gap-2">
          {FORMATS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFormat(f.value)}
              aria-pressed={format === f.value}
              className={`min-h-[46px] rounded-full border px-5 font-semibold transition active:scale-95 ${
                format === f.value
                  ? "border-transparent bg-gradient-to-r from-primary to-violet2 text-white shadow-card"
                  : "border-line bg-white/80 text-body hover:border-primary/40"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={download}
          disabled={!outBlob}
          className="btn-primary mt-7 min-h-[52px] px-6"
        >
          <Download size={19} /> {t("downloadSmall")}
        </button>
        {error && <p className="mt-3 font-semibold text-red-600">{error}</p>}
      </div>
    </div>
  );
}
