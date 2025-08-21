/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4A2C6E', // Deep plum/indigo
        secondary: '#E0D8C0', // Soft cream
        accent: '#D4AF37', // Muted gold
        dark: '#333333',
        light: '#F8F8F8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Georgia', 'serif'], // Optional, for headings
      },
    },
  },
  plugins: [],
}