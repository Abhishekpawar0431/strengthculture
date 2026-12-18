import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px" },
    extend: {
      colors: {
        ink: "#080808",
        coal: "#141414",
        iron: "#1E1E1E",
        rule: "#2A2A2A",
        mute: "#A1A1AA",
        dim: "#5C5C63",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "Arial Narrow", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        label: ["0.72rem", { lineHeight: "1rem", letterSpacing: "0.16em" }],
      },
      maxWidth: { site: "88rem" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};

export default config;
