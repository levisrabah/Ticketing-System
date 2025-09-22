/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kusda-green': {
          '600': '#047857',
          '700': '#065f46',
          '800': '#064e3b',
        },
      },
    },
  },
  plugins: [],
}
