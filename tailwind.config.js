/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05101F",
          900: "#0B1F3A",
          800: "#12294A",
          700: "#1B3A63",
          600: "#2C4E7E",
          500: "#4A6285",
          400: "#6C82A3",
          300: "#9AAAC2",
          200: "#C3CDDD",
          100: "#DBE5F4",
        },
        paper: {
          DEFAULT: "#F8FAFC",
          100: "#EDF1F6",
          200: "#DFE6EE",
          300: "#C9D4E2",
        },
        signal: { DEFAULT: "#2563EB", ink: "#1D4ED8", deep: "#1B4ACB", lift: "#7FA8FF" },
        oxide: "#A8391A",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.035em",
        drafting: "0.14em",
      },
      maxWidth: { measure: "68ch" },
      screens: { xs: "480px" },
    },
  },
  plugins: [],
};
