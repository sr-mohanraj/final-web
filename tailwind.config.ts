import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./data/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep ocean blue - primary brand color (headings, dark backgrounds, nav)
        navy: {
          DEFAULT: "#0B4C7A",
          50: "#EAF3F9",
          100: "#CDE4F2",
          200: "#9BC8E3",
          300: "#63A8D0",
          400: "#3488B8",
          500: "#146FA0",
          600: "#0B4C7A",
          700: "#083A5E",
          800: "#062A45",
          900: "#031A2C",
        },
        // Bright mid-tone ocean blue - icons, links, secondary CTAs
        teal: {
          DEFAULT: "#0F7FB3",
          50: "#E9F5FA",
          100: "#C7E7F3",
          200: "#96D0E8",
          300: "#5FB6DA",
          400: "#2F9AC7",
          500: "#0F7FB3",
          600: "#0C6591",
          700: "#094D70",
          800: "#063850",
          900: "#04263A",
        },
        // Light sky/ocean tint - dark-mode accent text, sea-foam highlights
        seafoam: {
          DEFAULT: "#54B7E6",
          50: "#EFFAFF",
          100: "#D6F1FC",
          200: "#AEE1F7",
          300: "#82CEF0",
          400: "#54B7E6",
          500: "#2E9BCB",
          600: "#1F7CA6",
          700: "#185F80",
        },
        ice: {
          DEFAULT: "#F6FAFA",
          100: "#FFFFFF",
          200: "#F6FAFA",
          300: "#EAF2F2",
        },
        // Deep maroon - the warm accent for CTAs, paired with ocean blue
        maroon: {
          DEFAULT: "#8C1D2B",
          50: "#FBEAEC",
          100: "#F4C9CF",
          200: "#E79AA5",
          300: "#D96B7A",
          400: "#B8384C",
          500: "#8C1D2B",
          600: "#6E1622",
          700: "#551019",
        },
        // Bright banner colors reserved for the header and footer
        bannerblue: {
          DEFAULT: "#0072B5",
          dark: "#00558A",
        },
      },
      fontFamily: {
        sans: ['"Times New Roman"', "Times", "Georgia", "serif"],
        display: ['"Times New Roman"', "Times", "Georgia", "serif"],
      },
      maxWidth: {
        "8xl": "90rem",
      },
      boxShadow: {
        card: "0 2px 8px 0 rgba(11, 76, 122, 0.08), 0 1px 2px 0 rgba(11, 76, 122, 0.05)",
        "card-hover": "0 12px 32px -8px rgba(11, 76, 122, 0.22)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-700px 0" },
          "100%": { backgroundPosition: "700px 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        shimmer: "shimmer 2s infinite linear",
      },
      backgroundImage: {
        "wave-gradient": "linear-gradient(135deg, #8C1D2B 0%, #B8384C 25%, #0F7FB3 60%, #0B4C7A 100%)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
