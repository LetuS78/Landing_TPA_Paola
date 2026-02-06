import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          blue: "#1e3a5f",
          blueDark: "#162c4a",
          accent: "#f39c2d",
          whatsapp: "#22c55e",
        },
      },
    },
  },
  plugins: [],
};

export default config;
