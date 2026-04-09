/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          900: '#0a0a0f',
          800: '#14141a',
          700: '#1d1d24',
        },
        gold: {
          400: '#d4af37',
          500: '#aa8c2c',
        },
        violet: {
          neon: '#8a2be2',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Geist', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
