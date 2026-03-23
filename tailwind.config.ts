import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#080808",
          secondary: "#0f0f0f",
          tertiary: "#141414",
          card: "#1a1a1a",
        },
        accent: {
          amber: "#e8a020",
          "amber-dim": "#a06010",
          "amber-glow": "#ffb84d",
          green: "#1DB954",
          "green-glow": "#1ed760",
          red: "#c0392b",
          blue: "#1a3a5c",
        },
        text: {
          primary: "#ededed",
          secondary: "#888888",
          muted: "#444444",
          dim: "#2a2a2a",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      animation: {
        "pan-slow": "pan 30s ease-in-out infinite alternate",
        "breathe": "breathe 8s ease-in-out infinite",
        "breathe-delay": "breathe 8s ease-in-out 4s infinite",
        "slide-up": "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 1s ease-out forwards",
        "ticker": "ticker 40s linear infinite",
        "grain": "grain 0.5s steps(1) infinite",
      },
      keyframes: {
        pan: {
          "0%": { transform: "scale(1.1) translateX(0%) translateY(0%)" },
          "33%": { transform: "scale(1.15) translateX(-2%) translateY(-1%)" },
          "66%": { transform: "scale(1.12) translateX(2%) translateY(-2%)" },
          "100%": { transform: "scale(1.1) translateX(-1%) translateY(1%)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        grain: {
          "0%, 100%": { backgroundPosition: "0% 0%" },
          "10%": { backgroundPosition: "20% 80%" },
          "20%": { backgroundPosition: "40% 20%" },
          "30%": { backgroundPosition: "80% 60%" },
          "40%": { backgroundPosition: "60% 40%" },
          "50%": { backgroundPosition: "10% 90%" },
          "60%": { backgroundPosition: "90% 10%" },
          "70%": { backgroundPosition: "30% 70%" },
          "80%": { backgroundPosition: "70% 30%" },
          "90%": { backgroundPosition: "50% 50%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
