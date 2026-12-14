"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { useApp } from "./AppProvider";

/** Web Share API, na thakle link copy. */
export default function ShareButton({
  title = "Easy Store, Rangpur",
  text,
  url,
  className = "",
  label,
}: {
  title?: string;
  text?: string;
  url?: string;
  className?: string;
  label?: string;
}) {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);

  async function share() {
    const shareUrl = url || window.location.href;
    const shareText = text || t("shareText");
    if (navigator.share) {
      try {
        await navigator.share({ title, text: shareText, url: shareUrl });
        return;
      } catch {
        /* user cancel korle copy-te jabo na */
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* ignore */
    }
  }

  return (
    <button type="button" onClick={share} className={className || "btn-ghost min-h-[50px] px-6"}>
      {copied ? <Check size={18} className="text-primary" /> : <Share2 size={18} />}
      {copied ? t("shareCopied") : label || t("share")}
    </button>
  );
}
