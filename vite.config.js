import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#4F46E5",
          darkblue: "#4338CA",
          gold: "#F59E0B",
          textdark: "#111827",
          textmedium: "#374151",
          textlight: "#6B7280",
          bg: "#F9FAFB",
          footer: "#111827",
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
      },
    },
  },
  plugins: [
    tailwindcss(),
  ],

})