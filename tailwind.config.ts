import type { Config } from "tailwindcss";

// Easy Store design system — simple, premium, restrained.
// White background, near-black text, ONE accent (royal blue), neutral greys,
// hairline borders. Colour is used only for primary buttons, active states,
// prices/links and tiny status dots. No gradients, no pastel tiles.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        body: "#4B5563",
        muted: "#6B7280",
        faint: "#9CA3AF",
        line: "#E5E7EB",
        surface: "#F9FAFB",
        primary: {
          DEFAULT: "#1D4ED8",
          dark: "#1E40AF",
          soft: "#EFF6FF",
        },
      },
      fontFamily: {
        sans: ["var(--font-hind)", "Hind Siliguri", "Noto Sans Bengali", "system-ui", "sans-serif"],
      },
      boxShadow: {
        // Barely-there shadows only; hairline borders do the separation.
        soft: "0 1px 2px rgba(17,24,39,0.04)",
        bar: "0 8px 30px rgba(17,24,39,0.10)",
      },
      animation: {
        rise: "rise .5s ease both",
        pop: "pop .3s ease both",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "none" } },
        pop: { from: { opacity: "0", transform: "scale(.99)" }, to: { opacity: "1", transform: "none" } },
      },
    },
  },
  plugins: [],
};
export default config;
