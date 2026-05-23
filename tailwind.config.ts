import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ao: {
          bg:           "var(--ao-bg)",
          surface:      "var(--ao-surface)",
          card:         "var(--ao-card)",
          "card-hover": "var(--ao-card-hover)",
          border:       "var(--ao-border)",
          "border-h":   "var(--ao-border-h)",
          red:          "var(--ao-red)",
          "red-soft":   "var(--ao-red-soft)",
          "red-dim":    "var(--ao-red-dim)",
          text:         "var(--ao-text)",
          muted:        "var(--ao-muted)",
          subtle:       "var(--ao-subtle)",
        },
      },
      fontFamily: {
        heading: ["Lexend", "system-ui", "sans-serif"],
        sans:    ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "var(--ao-shadow-card)",
        "card-hover": "var(--ao-shadow-hover)",
        glow: "0 0 24px -4px var(--ao-red)",
      },
    },
  },
  plugins: [],
};

export default config;
