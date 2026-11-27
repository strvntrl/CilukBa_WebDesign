/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ink: {
          950: "#050409",
          900: "#0A0714",
          800: "#110C22",
          700: "#191231",
        },
        brand: {
          50: "#F4EEFF",
          100: "#E9DDFF",
          200: "#D3BCFF",
          300: "#B593FF",
          400: "#9C6BFF",
          500: "#8B5CF6",
          600: "#7335E8",
          700: "#5A22BE",
          800: "#3F1789",
          900: "#260D57",
        },
        glow: {
          rose: "#FB7185",
          amber: "#F5B36B",
          mint: "#5EEAD4",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(0,0,0,0.6)",
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 20px 80px -30px rgba(139,92,246,0.65)",
        card: "0 30px 80px -40px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.06)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -14px, 0)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(0, -22px, 0) rotate(2deg)" },
        },
        aurora: {
          "0%, 100%": { transform: "translate3d(-4%, -2%, 0) scale(1)" },
          "33%": { transform: "translate3d(6%, 4%, 0) scale(1.12)" },
          "66%": { transform: "translate3d(-2%, 6%, 0) scale(0.95)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "floatSlow 12s ease-in-out infinite",
        aurora: "aurora 22s ease-in-out infinite",
        shimmer: "shimmer 2.6s ease-in-out infinite",
        "pulse-ring": "pulseRing 3s cubic-bezier(0.2, 0.6, 0.3, 1) infinite",
        marquee: "marquee 32s linear infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
      },
    },
  },
  plugins: [],
};
