import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Manrope", "sans-serif"],
      },
      colors: {
        ink: "#17151c",
        purple: {
          50: "#f7f3ff",
          100: "#eee5ff",
          200: "#dfccff",
          300: "#c9a7ff",
          400: "#ad7cf7",
          500: "#8d55e7",
          600: "#7740cf",
          700: "#6333ad",
          800: "#522e8c",
          900: "#452870"
        }
      },
      boxShadow: {
        soft: "0 24px 70px rgba(49, 34, 78, 0.12)",
        card: "0 14px 40px rgba(34, 25, 49, 0.08)"
      }
    },
  },
  plugins: [],
} satisfies Config;
