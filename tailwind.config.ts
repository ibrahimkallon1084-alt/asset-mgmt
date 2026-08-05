import type { Config } from "tailwindcss";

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
        ink: {
          50: "#f4f5f7",
          100: "#e5e7eb",
          200: "#c8ccd4",
          300: "#a2a9b6",
          400: "#767f90",
          500: "#5a6274",
          600: "#454b5c",
          700: "#33384a",
          800: "#20232f",
          900: "#15171f",
          950: "#0b0c11",
        },
        brass: {
          50: "#fbf6e9",
          100: "#f5e9c3",
          200: "#ecd48c",
          300: "#e2bd57",
          400: "#d5a730",
          500: "#bd8c22",
          600: "#96701c",
          700: "#73551a",
          800: "#544017",
          900: "#3a2c12",
        },
        teal: {
          50: "#eafaf7",
          100: "#c8f0e8",
          300: "#6ecfbd",
          500: "#2a9d8a",
          600: "#1f7e6f",
          700: "#1a6459",
        },
        rust: {
          50: "#fdf1ec",
          100: "#f8dccc",
          300: "#e5977a",
          500: "#c85a37",
          600: "#a3452a",
          700: "#7d3521",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      borderRadius: {
        card: "0.875rem",
        tag: "0.375rem",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgb(0 0 0 / 0.04), 0 4px 16px -4px rgb(0 0 0 / 0.08)",
        "card-dark": "0 1px 2px 0 rgb(0 0 0 / 0.3), 0 4px 20px -4px rgb(0 0 0 / 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
