// tailwind.config.js
/** @type {import('tailwindcss').Config} */



module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
        color:{
             'primary': '#14D9E5',
             'secondary': '#9DFE00',
        },
        fontFamily:{
            // poppins: ["var(--font-poppins)", "sans-serif"],
            // tt: ["var(--font-ttTravels)", "sans-serif"],
             primary: ["Poppins", "sans-serif"],
             secondary: ["TT Travels", "sans-serif"],
            
        }
    },
  },
  plugins: [],
};
