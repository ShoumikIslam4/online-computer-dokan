import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Easy Store premium palette: deep emerald + warm gold + warm cream
        deep: "#052E22",
        emerald2: "#0B6B4F",
        brand: "#0B6B4F",
        gold: "#C9A227",
        goldsoft: "#F3E3B3",
        cream: "#FFF8EC",
        sand: "#F7EDD8",
        ink: "#21312B",
        navy: "#052E22",
      },
      fontFamily: {
        sans: ["var(--font-hind)", "Hind Siliguri", "Noto Sans Bengali", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(5,46,34,0.08)",
        lift: "0 16px 40px rgba(5,46,34,0.14)",
        gold: "0 10px 24px rgba(201,162,39,0.35)",
      },
      borderRadius: { "4xl": "2rem" },
      animation: { rise: "rise .55s ease both", pop: "pop .35s ease both" },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
        pop: { from: { opacity: "0", transform: "scale(.97)" }, to: { opacity: "1", transform: "none" } },
      },
    },
  },
  plugins: [],
};
export default config;
