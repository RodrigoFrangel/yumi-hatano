/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sinopia: {
          50:  '#fff4f0',
          100: '#ffe4db',
          200: '#ffc3b0',
          300: '#ffa385',
          400: '#f57a4f',
          500: '#cc320b', // cor principal
          600: '#b02b0a',
          700: '#8c2308',
          800: '#681a06',
          900: '#441104',
        },
      },
    },
  },
  plugins: [],
}