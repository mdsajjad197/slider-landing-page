/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        product: {
          orange: "#E26E40",
          purple: "#AFA5D9",
          yellow: "#F4C430",
          green: "#8BC34A"
        },
        bg: {
          orange: "#D87A5E",
          purple: "#9C92CE",
          yellow: "#EABC4B",
          green: "#7CB342"
        }
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
