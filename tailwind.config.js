/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Teko', 'sans-serif'],
      },
      colors: {
        armoury: {
          accent: '#F58220',
          darkaccent: '#D0600C',
          black: '#09090b',
          panel: '#18181b',
          border: '#27272a'
        }
      }
    }
  },
  plugins: [],
}
