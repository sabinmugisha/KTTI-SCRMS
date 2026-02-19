/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This tells Tailwind to look at your React files
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0f172a',
        emerald_accent: '#10b981',
      }
    },
  },
  plugins: [],
}