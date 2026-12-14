"use client";

import { useEffect, useState } from "react";
import { useApp } from "./AppProvider";
import LogoMark from "./Logo";

const SPLASH_KEY = "print-splash-seen";

/**
 * Website-e dhokar somoy simple loading page, session-e ekbar.
 * Paper background, serif wordmark, thin progress line.
 * Fail-safe: jekono obosthay 2.2s-e sore jabe, content atkabe na.
 */
export default function Splash() {
  const { t } = useApp();
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SPLASH_KEY) === "1";
      window.sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      seen = false;
    }
    if (seen) {
      setPhase("gone");
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fadeAt = reduced ? 150 : 1050;
    const t1 = window.setTimeout(() => setPhase("fade"), fadeAt);
    const t2 = window.setTimeout(() => setPhase("gone"), fadeAt + 450);
    const failsafe = window.setTimeout(() => setPhase("gone"), 2200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(failsafe);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden
      className={`splash-failsafe fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper transition-opacity duration-500 ${
        phase === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="splash-logo">
        <LogoMark className="h-28 w-28" />
      </div>
      <p className="splash-name mt-6 font-serif text-[52px] font-bold leading-none text-ink">
        Print<span className="text-primary">.</span>
      </p>
      <p className="splash-tag mt-3 px-6 text-center text-[15px] font-medium text-muted">
        {t("splashTagline")}
      </p>
      <div className="splash-tag mt-9 h-[5px] w-44 overflow-hidden rounded-full bg-line">
        <div className="animate-splashbar h-full rounded-full bg-primary" style={{ animationDelay: "0.3s" }} />
      </div>
    </div>
  );
}
