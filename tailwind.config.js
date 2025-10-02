/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",               // include main HTML
    "./src/**/*.{js,ts,jsx,tsx}", // include all React components
  ],
  darkMode: "class",             // enables dark mode via a 'dark' class
  theme: {
    extend: {
      colors: {
        nasaBlue: "#0B3D91",      // optional: add NASA-like primary color
        nasaGreen: "#22c55e",     // for healthy vegetation
        nasaRed: "#ef4444",       // for stressed vegetation
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"], // optional clean font
      },
    },
  },
  plugins: [],
}
