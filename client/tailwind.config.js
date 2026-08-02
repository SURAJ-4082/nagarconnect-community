/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",

  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        navyDark: "#1a2c5b",
        navyMid: "#1e3a7b",
        blueLight: "#d0e4f7",
        bluePale: "#e8f1fb",
        greenMain: "#2db67d",
        greenDark: "#1a9463",
        textDark: "#111827",
        textMuted: "#6b7280",
      },
    },
  },

  plugins: [],
};
