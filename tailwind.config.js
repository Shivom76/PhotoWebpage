/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Our custom Champagne Gold
        champagne: {
          DEFAULT: '#D4AF37',
          light: '#e1c466',
          dark: '#b08d2c',
        },
      },
      fontFamily: {
        // Mapping the sophisticated serif and clean sans
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.25em',
        editorial: '.5em',
      }
    },
  },
  plugins: [],
}