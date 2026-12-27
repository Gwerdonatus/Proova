import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-accent)", "ui-serif", "Georgia", "serif"],
      },
      colors: {
        app: {
          // One neutral, slightly warm family. The ribbon gradient is the only colour.
          bg: "#fafaf9",
          card: "#ffffff",
          ink: "#0c0a09",
          muted: "#6f6a66",
          border: "#e7e5e4",
          accent: "#0c0a09",
          accent2: "#a8a29e"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)"
      }
    },
  },
  plugins: [],
};

export default config;
