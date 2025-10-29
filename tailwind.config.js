/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a",
        background: "#f8fafc",
        accent: {
          light: "#a78bfa", // violet-400
          DEFAULT: "#7c3aed", // violet-600
          dark: "#5b21b6" // violet-800
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
    },
  },
  plugins: [],
}
