/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#07AB5F",   // Green Haze
          secondary: "#5FDD96", // Pastel Green
          accent: "#10B981",    // Mint
          darkest: "#0B0F19",   // Deep Charcoal slate
          dark: "#1E293B",      // Slate 800
          surface: "#0f172a",   // Slate 900
          lightSurface: "#f8fafc", // Slate 50
        }
      },
      fontFamily: {
        heading: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        'glow': '0 0 20px 0 rgba(7, 171, 95, 0.15)',
        'glow-vibrant': '0 0 30px 0 rgba(95, 221, 150, 0.3)',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}

