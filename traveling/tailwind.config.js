/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4d7c85",
        secondary: "#081c15",
        text: "#d0dce1",
        button: "#001233",
        buttontext: "#ffffff",
        background: "#dee2e6",
      },
      fontFamily: {
        roboto: ["Roboto Slab", "serif"],
      },
    },
  },
  plugins: [],
};