/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        card: "#FFFFFF",
        primary: "#2563EB",
        text: "#0F172A",
        secondary: "#64748B",
        border: "#E2E8F0",
      },
    },
  },
  plugins: [],
}