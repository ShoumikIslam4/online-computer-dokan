import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#FF5722",
        navy: "#131B2B",
        ink: "#1F2937",
      },
    },
  },
  plugins: [],
};
export default config;
