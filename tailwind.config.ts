import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#07070d", 900: "#0c0c16", 800: "#12121f", 700: "#1b1b2e" },
        violet: { nexa: "#8b5cf6" },
        azure: { nexa: "#3b82f6" },
        line: "rgba(148,150,255,0.14)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "nexa-gradient": "linear-gradient(120deg,#8b5cf6 0%,#3b82f6 100%)",
      },
      boxShadow: { glow: "0 0 0 1px rgba(139,92,246,.35), 0 10px 40px -10px rgba(99,102,241,.55)" },
    },
  },
  plugins: [],
};
export default config;
