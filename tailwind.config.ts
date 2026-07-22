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
        // Deep Tide ocean blue, deepened toward a near-black indigo - primary
        // brand color (headings, dark backgrounds, nav chrome)
        navy: {
          DEFAULT: "#1D4066",
          50: "#EEF2F7",
          100: "#D7E1EC",
          200: "#AFC3D9",
          300: "#7FA0BF",
          400: "#4F79A0",
          500: "#2F5980",
          600: "#1D4066",
          700: "#142E4A",
          800: "#0C1D30",
          900: "#060F1B",
        },
        // Contemporary cyan-teal - icons, links, secondary CTAs
        teal: {
          DEFAULT: "#128488",
          50: "#E7F6F5",
          100: "#C3EAE8",
          200: "#8FD9D5",
          300: "#57C1BC",
          400: "#2AA6A1",
          500: "#128488",
          600: "#0D6A6D",
          700: "#0A5254",
          800: "#073B3D",
          900: "#052729",
        },
        // Bright teal-tinted highlight - dark-mode accent text, sea-foam highlights
        seafoam: {
          DEFAULT: "#4EC0B9",
          50: "#EDFBFA",
          100: "#CFF4F0",
          200: "#9EE8E1",
          300: "#6DD8CE",
          400: "#47C2B7",
          500: "#2E9E95",
          600: "#217E77",
          700: "#1A625D",
        },
        // Warm ivory/linen - light-mode page background, dark-mode text
        ice: {
          DEFAULT: "#FAF6F0",
          100: "#FFFFFF",
          200: "#FAF6F0",
          300: "#F1E7DA",
        },
        // Burnt terracotta - the single warm accent for CTAs, paired with ocean blue
        maroon: {
          DEFAULT: "#B04A26",
          50: "#FBF0EA",
          100: "#F5DBCB",
          200: "#E9B393",
          300: "#DB8A5C",
          400: "#C6642F",
          500: "#B04A26",
          600: "#8C3A1E",
          700: "#6D2D18",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        "8xl": "90rem",
      },
      boxShadow: {
        card: "0 2px 8px 0 rgba(29, 64, 102, 0.08), 0 1px 2px 0 rgba(29, 64, 102, 0.05)",
        "card-hover": "0 12px 32px -8px rgba(29, 64, 102, 0.22)",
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
        "wave-gradient": "linear-gradient(135deg, #B04A26 0%, #C6642F 25%, #128488 60%, #1D4066 100%)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
