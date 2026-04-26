/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0a0a0f",
          secondary: "#0d1117",
          card: "#111827",
          elevated: "#1a1f2e",
        },
        accent: {
          purple: "#7c3aed",
          violet: "#a855f7",
          cyan: "#06b6d4",
          green: "#10b981",
          amber: "#f59e0b",
          rose: "#f43f5e",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideUp: { "0%": { opacity: 0, transform: "translateY(20px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        glow: { "0%": { boxShadow: "0 0 5px #7c3aed" }, "100%": { boxShadow: "0 0 20px #a855f7, 0 0 40px #7c3aed30" } },
      },
      backdropBlur: { xs: "2px" },
    },
  },
  plugins: [],
}
