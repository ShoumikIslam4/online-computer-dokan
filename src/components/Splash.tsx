"use client";

import { useEffect, useState } from "react";
import { useApp } from "./AppProvider";

const SPLASH_KEY = "easy-store-splash-seen";

/**
 * Website-e dhokar somoy branded loading page — session-e ekbar.
 * Fail-safe: jekono obosthay 1.6s-e sore jabe, content atkabe na.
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
      className={`splash-failsafe fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#1E1B4B] via-[#4338CA] to-[#7C3AED] transition-opacity duration-500 ${
        phase === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-amber-400/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="animate-splashlogo relative flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-amber-400 to-orange-500 text-5xl font-bold text-white shadow-glow">
        E
        <span className="absolute -bottom-1.5 left-1/2 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/90" />
      </div>
      <p className="mt-6 text-3xl font-bold tracking-tight text-white">Easy Store</p>
      <p className="mt-1.5 px-6 text-center text-[15px] font-medium text-indigo-200">
        {t("splashTagline")}
      </p>
      <div className="mt-8 h-1.5 w-44 overflow-hidden rounded-full bg-white/20">
        <div className="animate-splashbar h-full rounded-full bg-gradient-to-r from-amber-300 to-orange-400" />
      </div>
    </div>
  );
}
