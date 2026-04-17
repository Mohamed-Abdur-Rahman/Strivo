/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC", // soft gray/white background
        surface: "#FFFFFF",
        primary: "#2563EB", // clean medical blue
      }
    },
  },
  plugins: [],
}
