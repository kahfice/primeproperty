import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        heading: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      colors: {
        "primary-black": {
          DEFAULT: "#1A1A1A",
          light: "#2A2A2A",
          dark: "#111111",
        },
        "accent-gold": {
          DEFAULT: "#C9A961",
          light: "#D4BB7E",
          dark: "#B89845",
        },
        "accent-red": {
          DEFAULT: "#B33A3A",
          light: "#C95555",
          dark: "#8B2E2E",
        },
        "soft-gray": "#F5F5F5",
        "medium-gray": "#E5E5E5",
        "dark-gray": "#888888",
        border: "#E0E0E0",
        background: "#FFFFFF",
        foreground: "#1A1A1A",
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#1A1A1A",
        },
        muted: {
          DEFAULT: "#F5F5F5",
          foreground: "#6B7280",
        },
        status: {
          "in-stock": {
            DEFAULT: "#16A34A",
            bg: "#DCFCE7",
          },
          "sold-out": {
            DEFAULT: "#B33A3A",
            bg: "#FEE2E2",
          },
          "siap-huni": {
            DEFAULT: "#C9A961",
            bg: "#FEF9E7",
          },
          "siap-kosong": {
            DEFAULT: "#7C3AED",
            bg: "#EDE9FE",
          },
        },
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
      },
      boxShadow: {
        sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
        lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
        xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201, 169, 97, 0.4)" },
          "50%": { boxShadow: "0 0 0 10px rgba(201, 169, 97, 0)" },
        },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-left": "slideInLeft 0.5s ease-out forwards",
        "slide-right": "slideInRight 0.5s ease-out forwards",
        "scale-in": "scaleIn 0.3s ease-out forwards",
        shimmer: "shimmer 1.5s infinite",
        "pulse-gold": "pulse-gold 2s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
