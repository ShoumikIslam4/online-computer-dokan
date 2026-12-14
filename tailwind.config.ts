import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Easy Store clean service-app palette: white/grey + teal-cyan + coral.
        // (Legacy token names kept so every page recolours consistently.)
        deep: "#0F172A",
        emerald2: "#0891B2",
        brand: "#0891B2",
        gold: "#FF6B4A",
        goldsoft: "#FFE4DC",
        cream: "#FFFFFF",
        sand: "#EEF2F7",
        ink: "#1E293B",
        navy: "#0F172A",
      },
      fontFamily: {
        sans: ["var(--font-hind)", "Hind Siliguri", "Noto Sans Bengali", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 18px rgba(15,23,42,0.07)",
        lift: "0 14px 34px rgba(15,23,42,0.13)",
        gold: "0 10px 22px rgba(255,107,74,0.35)",
      },
      borderRadius: { "4xl": "2rem" },
      animation: { rise: "rise .45s ease both", pop: "pop .3s ease both" },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "none" } },
        pop: { from: { opacity: "0", transform: "scale(.98)" }, to: { opacity: "1", transform: "none" } },
      },
    },
  },
  plugins: [],
};
export default config;
