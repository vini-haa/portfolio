import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#fdfcfa",
          secondary: "#f9f8f5",
          tertiary: "#f3f2ef",
        },
        accent: {
          DEFAULT: "#6366f1",
          light: "#818cf8",
          glow: "rgba(99, 102, 241, 0.08)",
          border: "rgba(99, 102, 241, 0.25)",
        },
        text: {
          primary: "#1a1a1a",
          secondary: "#555555",
          muted: "#9ca3af",
        },
        border: {
          DEFAULT: "#e5e7eb",
          hover: "rgba(99, 102, 241, 0.25)",
        },
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["var(--font-geist-sans)", "-apple-system", "sans-serif"],
        code: ["var(--font-geist-mono)", "'Fira Code'", "monospace"],
      },
      animation: {
        pulse: "pulse 2s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite",
        shimmer: "shimmer 3s infinite",
        ticker: "ticker 30s linear infinite",
      },
      keyframes: {
        glow: {
          "0%, 100%": { boxShadow: "0 0 4px rgba(34,197,94,0.3)" },
          "50%": { boxShadow: "0 0 14px rgba(34,197,94,0.6)" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
