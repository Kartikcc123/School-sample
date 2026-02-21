// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          light: '#1a365d',
          DEFAULT: '#0B2046', // Deep premium navy
          dark: '#0f172a',
        },
        gold: {
          light: '#fde047',
          DEFAULT: '#D4AF37', // Classic metallic gold
          dark: '#ca8a04',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'], // For premium headings
      }
    },
  },
  plugins: [],
}