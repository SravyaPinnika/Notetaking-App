/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        tertiary: "var(--tertiary)",

        surface: "var(--surface)",
        "surface-soft": "var(--surface-soft)",
        border: "var(--border)",

        "text-main": "var(--text-main)",
        "text-sub": "var(--text-sub)",
      },
    },
  },
  plugins: [],
};