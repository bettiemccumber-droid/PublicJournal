import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#121110",
          50: "#f7f6f4",
          100: "#eceae6",
          200: "#d8d4cc",
          300: "#b8b0a3",
          400: "#948a7a",
          500: "#776c5d",
          600: "#5f564a",
          700: "#4d463d",
          800: "#3f3a34",
          900: "#2a2723",
          950: "#121110",
        },
        cream: {
          DEFAULT: "#faf7f2",
          50: "#fefdfb",
          100: "#faf7f2",
          200: "#f3ede3",
        },
        accent: {
          DEFAULT: "#e8614d",
          50: "#fef3f1",
          100: "#fde4df",
          200: "#fbc9c0",
          300: "#f7a094",
          400: "#f0705e",
          500: "#e8614d",
          600: "#d4432f",
          700: "#b23524",
          800: "#932f22",
          900: "#7a2c22",
        },
        sage: {
          DEFAULT: "#3d6b59",
          50: "#f2f7f5",
          100: "#dfece6",
          500: "#3d6b59",
          600: "#2f5547",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 20px -4px rgba(18, 17, 16, 0.08)",
        lift: "0 12px 40px -12px rgba(18, 17, 16, 0.18)",
        glow: "0 0 0 1px rgba(18, 17, 16, 0.04), 0 20px 50px -20px rgba(232, 97, 77, 0.25)",
      },
      animation: {
        "fade-in": "fadeIn 0.7s ease-out forwards",
        "fade-in-up": "fadeInUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "slide-in": "slideIn 0.5s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-12px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
