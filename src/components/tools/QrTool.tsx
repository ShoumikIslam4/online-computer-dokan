"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import QRCode from "qrcode";
import { useApp } from "../AppProvider";

export default function QrTool() {
  const { t } = useApp();
  const [text, setText] = useState("");
  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const value = text.trim();
    if (!value) {
      setDataUrl("");
      setError("");
      return;
    }
    let cancelled = false;
    const timer = setTimeout(() => {
      QRCode.toDataURL(value, {
        width: 720,
        margin: 2,
        errorCorrectionLevel: "M",
        color: { dark: "#1E1B4B", light: "#FFFFFF" },
      })
        .then((url) => {
          if (!cancelled) {
            setDataUrl(url);
            setError("");
          }
        })
        .catch(() => {
          if (!cancelled) {
            setDataUrl("");
            setError(t("qrError"));
          }
        });
    }, 200);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [text, t]);

  return (
    <div className="grid items-start gap-6 md:grid-cols-[1fr_auto] md:gap-10">
      <div>
        <label className="label" htmlFor="qr-text">{t("qrLabel")}</label>
        <textarea
          id="qr-text"
          rows={3}
          className="input"
          placeholder={t("qrPlaceholder")}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {error && <p className="mt-2 font-semibold text-red-600">{error}</p>}
        {dataUrl ? (
          <a
            href={dataUrl}
            download="easy-store-qr.png"
            className="btn-primary mt-5 min-h-[52px] px-6"
          >
            <Download size={19} /> {t("qrDownload")}
          </a>
        ) : (
          <p className="mt-4 text-muted">{t("qrEmpty")}</p>
        )}
      </div>
      <div className="mx-auto w-full max-w-[260px]">
        {dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={dataUrl}
            alt="QR code"
            className="animate-pop w-full rounded-3xl border border-line bg-white p-3 shadow-card"
          />
        ) : (
          <div className="skeleton aspect-square w-full !rounded-3xl" aria-hidden />
        )}
      </div>
    </div>
  );
}
