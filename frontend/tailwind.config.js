/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // 👈 This line tells Tailwind to look inside pages and components!
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}