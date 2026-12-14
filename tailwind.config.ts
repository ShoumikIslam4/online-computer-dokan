import type { Config } from "tailwindcss";

// Print design system, masthead and rounded card style.
// Warm paper background, charcoal ink, one deep green accent used only
// for order buttons, prices, active nav and important highlights.
// No gradients, no glass, no per-category colours.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF8F5",
        ink: "#26221D",
        body: "#4C4740",
        muted: "#7C766C",
        faint: "#A79E92",
        line: "#E3DCD1",
        surface: "#F3EFE7",
        primary: {
          DEFAULT: "#1E5B3F",
          dark: "#16452F",
          soft: "#E9F0EB",
        },
      },
      fontFamily: {
        sans: ["var(--font-hind)", "Hind Siliguri", "Noto Sans Bengali", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Noto Serif Bengali", "Georgia", "serif"],
      },
      animation: {
        rise: "rise .5s ease both",
        pop: "pop .3s ease both",
        shimmer: "shimmer 1.4s linear infinite",
        splashbar: "splashbar 1s ease both",
        drop: "drop .25s ease both",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "none" } },
        pop: { from: { opacity: "0", transform: "scale(.98)" }, to: { opacity: "1", transform: "none" } },
        shimmer: { from: { backgroundPosition: "-400px 0" }, to: { backgroundPosition: "400px 0" } },
        splashbar: { from: { width: "4%" }, to: { width: "100%" } },
        drop: { from: { opacity: "0", transform: "translateY(-8px)" }, to: { opacity: "1", transform: "none" } },
      },
    },
  },
  plugins: [],
};
export default config;
