import type { Config } from "tailwindcss";

// Easy Store design system — colourful, modern, premium app feel.
// Deep indigo→violet gradients, warm amber accents, mint touches,
// soft tinted backgrounds (never plain white everywhere), glass surfaces.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1E1B4B",
        body: "#3F3D63",
        muted: "#6D6A8F",
        faint: "#9C99BC",
        line: "#E3E0F5",
        surface: "#F1EFFF",
        primary: {
          DEFAULT: "#4F46E5",
          dark: "#3730A3",
          soft: "#EEECFF",
        },
        violet2: "#7C3AED",
        amber2: "#F59E0B",
        mint: "#10B981",
      },
      fontFamily: {
        sans: ["var(--font-hind)", "Hind Siliguri", "Noto Sans Bengali", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 10px rgba(79,70,229,0.08)",
        card: "0 10px 30px -12px rgba(55,48,163,0.25)",
        lift: "0 18px 40px -14px rgba(55,48,163,0.35)",
        bar: "0 12px 36px -8px rgba(30,27,75,0.35)",
        glow: "0 10px 28px -8px rgba(245,158,11,0.65)",
      },
      animation: {
        rise: "rise .55s cubic-bezier(.22,.9,.3,1) both",
        pop: "pop .35s cubic-bezier(.22,.9,.3,1) both",
        floaty: "floaty 5s ease-in-out infinite",
        shimmer: "shimmer 1.4s linear infinite",
        splashbar: "splashbar 1s cubic-bezier(.4,0,.2,1) both",
        splashlogo: "splashlogo .7s cubic-bezier(.22,1.4,.36,1) both",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "none" } },
        pop: { from: { opacity: "0", transform: "scale(.97)" }, to: { opacity: "1", transform: "none" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        shimmer: { from: { backgroundPosition: "-400px 0" }, to: { backgroundPosition: "400px 0" } },
        splashbar: { from: { width: "4%" }, to: { width: "100%" } },
        splashlogo: {
          from: { opacity: "0", transform: "scale(.7) rotate(-6deg)" },
          to: { opacity: "1", transform: "scale(1) rotate(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
